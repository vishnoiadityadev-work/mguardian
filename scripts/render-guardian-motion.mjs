// node scripts/render-guardian-motion.mjs [path-to-chromium] [path-to-ffmpeg]
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { copyFile, mkdir, mkdtemp, readFile, realpath, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FILM_FRAME_RATE as fps, FILM_SECONDS, INTRO_SECONDS } from '../src/motion/filmTimeline.js';
import { guardianScene } from './guardian-motion-scene.mjs';

const browser = process.argv[2] ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const ffmpeg = process.argv[3] ?? 'ffmpeg';
const assets = fileURLToPath(new URL('../src/assets/guardian-motion/', import.meta.url));
const temp = await realpath(tmpdir());
const prefix = 'mguardian-render-';
const scratch = await mkdtemp(join(temp, prefix));
const profile = join(scratch, 'profile');
const chromium = spawn(browser, [
  '--headless', '--disable-gpu', '--disable-background-networking', '--no-first-run',
  '--remote-debugging-port=0', '--remote-debugging-address=127.0.0.1', '--user-data-dir=' + profile, 'about:blank',
], { stdio: 'ignore', windowsHide: true });
let browserError;
chromium.on('error', (error) => { browserError = error; });
let socket;

async function renderFrames(call, sessionId, name, width, height, crf) {
  const evaluate = async (expression) => {
    const reply = await call('Runtime.evaluate', { expression, returnByValue: true }, sessionId);
    if (reply.exceptionDetails) throw new Error(reply.result.description ?? reply.exceptionDetails.text);
    return reply.result.value;
  };
  await evaluate(`window.canvas = document.createElement('canvas'); window.paint = (${guardianScene})(canvas, ${width}, ${height}, ${name === 'mobile'});`);
  const video = join(scratch, name + '.mp4');
  const q = (x) => join(scratch, name + x);
  const encoder = spawn(ffmpeg, [
    '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps),
    '-vcodec', 'mjpeg', '-i', 'pipe:0', '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(crf),
    // Frequent keyframes keep seeking cheap without encoding the same grid 24 times a second.
    '-g', '4', '-keyint_min', '4', '-sc_threshold', '0', '-bf', '0', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', video,
  ], { stdio: ['pipe', 'ignore', 'inherit'], windowsHide: true });
  let encoderInputError;
  encoder.stdin.on('error', (error) => { encoderInputError = error; });
  const encoded = once(encoder, 'exit').then(([code]) => code, (error) => error);
  try {
    for (let offset = 0; offset < fps * FILM_SECONDS; offset += 10) {
      const count = Math.min(10, fps * FILM_SECONDS - offset);
      const frames = await evaluate(`Array.from({length:${count}}, (_, i) => { paint((${offset} + i) / ${fps}); return canvas.toDataURL('image/jpeg', .92).split(',')[1]; });`);
      for (const frame of frames) {
        await new Promise((resolve, reject) => encoder.stdin.write(Buffer.from(frame, 'base64'), (error) => error ? reject(error) : resolve()));
      }
    }
    encoder.stdin.end();
    const result = await encoded;
    if (result !== 0 || encoderInputError) throw encoderInputError ?? new Error('FFmpeg encode failed: ' + result);
  } finally {
    if (encoder.exitCode === null) encoder.kill();
  }
  // Sample the actual encoded movie so the poster and first scroll frame match.
  const poster = spawn(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(INTRO_SECONDS),
    '-i', video, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '83', q('.webp')],
  { stdio: 'inherit', windowsHide: true });
  if ((await once(poster, 'exit'))[0] !== 0) throw new Error('FFmpeg poster failed');
  console.log(`Rendered ${name}: ${width}×${height}, ${fps * FILM_SECONDS} frames`);
}

try {
  let target;
  for (let i = 0; i < 120; i++) {
    if (browserError) throw browserError;
    const record = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '');
    const [port, path] = record.trim().split(/\r?\n/);
    if (/^\d+$/.test(port) && path?.startsWith('/devtools/browser/')) {
      target = `ws://127.0.0.1:${port}${path}`;
      break;
    }
    await new Promise((done) => setTimeout(done, 60));
  }
  if (!target) throw new Error('Chromium did not start its local renderer');
  socket = new WebSocket(target);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  const pending = new Map();
  let sequence = 0;
  socket.addEventListener('message', ({ data }) => {
    const reply = JSON.parse(data);
    pending.get(reply.id)?.(reply);
  });
  const call = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error('Chromium timed out: ' + method)); }, 20000);
    pending.set(id, (reply) => {
      pending.delete(id);
      clearTimeout(timer);
      if (reply.error) reject(new Error(method + ': ' + reply.error.message));
      else resolve(reply.result);
    });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });
  const { targetId } = await call('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await call('Target.attachToTarget', { targetId, flatten: true });
  await renderFrames(call, sessionId, 'desktop', 1152, 864, 23);
  await renderFrames(call, sessionId, 'mobile', 640, 480, 23);
  await mkdir(assets, { recursive: true });
  for (const name of ['desktop.mp4', 'desktop.webp', 'mobile.mp4', 'mobile.webp']) {
    await copyFile(join(scratch, name), join(assets, name));
  }
} finally {
  socket?.close();
  if (chromium.exitCode === null) chromium.kill();
  const resolved = await realpath(scratch);
  if (dirname(resolved) === temp && basename(resolved).startsWith(prefix)) {
    await rm(resolved, { recursive: true, force: true, maxRetries: 6 });
  }
}
