// Run from the project root with: node scripts/package-guardian-preview.mjs
// The offline review document includes the actual production entry and lazy chunks.
import { readFile, writeFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const mimeTypes = { jpg: 'image/jpeg', mp4: 'video/mp4', png: 'image/png', svg: 'image/svg+xml', webp: 'image/webp' };

export async function createGuardianPreview() {
  const { output } = await build({
    configLoader: 'runner', envDir: false, logLevel: 'error',
    build: { write: false, modulePreload: false },
  });
  return inlineGuardianOutput(output);
}

export async function inlineGuardianOutput(output, template) {
  const chunks = output.filter((file) => file.type === 'chunk');
  const entry = chunks.find((file) => file.isEntry);
  const document = output.find((file) => file.fileName === 'index.html');
  if (!entry || !document) throw new Error('The site preview is missing its entry');
  const media = output.filter((file) => file.type === 'asset' && mimeTypes[file.fileName.split('.').at(-1)]);
  const dataURL = (mime, data) => `data:${mime};base64,${Buffer.from(data).toString('base64')}`;
  const embedMedia = (source) => media.reduce((content, asset) => content.replaceAll('/' + asset.fileName,
    dataURL(mimeTypes[asset.fileName.split('.').at(-1)], asset.source)), String(source));
  const marker = (chunk) => '@guardian-preview/' + basename(chunk.fileName);
  const embedChunk = (source) => chunks.reduce((code, chunk) => ['"', "'", '`'].reduce((content, quote) =>
    content.replaceAll(quote + './' + basename(chunk.fileName) + quote, quote + marker(chunk) + quote), code), embedMedia(source));
  // A lazy Vite chunk can import shared React exports from the entry itself.
  // Give every chunk, including the entry, a single resolvable module identity.
  const imports = Object.fromEntries(chunks
    .map((chunk) => [marker(chunk), dataURL('text/javascript', embedChunk(chunk.code))]));
  const css = output.filter((file) => file.type === 'asset' && file.fileName.endsWith('.css'))
    .map((file) => embedMedia(file.source)).join('\n');
  const favicon = dataURL('image/svg+xml', await readFile('public/favicon.svg'));
  const notice = await readFile('public/LICENSE-vengeanceui.txt', 'utf8');
  const bootstrap = 'import ' + JSON.stringify(marker(entry)) + ';';
  return String(template ?? document.source)
    .replace(/<!doctype html>/i, match => match + '\n<!-- VengeanceUI / Scroll Dissolve Reveal\n' + notice.trim() + '\n-->')
    .replace('href="/favicon.svg"', () => 'href="' + favicon + '"')
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow" />')
    .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
    .replace(/<script type="module"[^>]*\bsrc="[^"]+"[^>]*><\/script>/,
      () => '<script type="importmap">' + JSON.stringify({ imports }) + '</script>\n<script type="module">' + bootstrap + '</script>');
}

if (pathToFileURL(resolve(process.argv[1] ?? '')).href === import.meta.url) {
  const destination = resolve(process.argv[2] ?? 'OPEN_GUARDIAN_PREVIEW.html');
  await writeFile(destination, await createGuardianPreview());
  console.log('Created ' + destination);
}
