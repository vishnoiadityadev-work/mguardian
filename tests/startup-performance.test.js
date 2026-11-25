import assert from 'node:assert/strict';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';
import { build } from 'vite';

const envOverrides = {
  VITE_API_BASE_URL: 'https://example.invalid/api',
  VITE_FORM_SUBMIT_SECRET: 'test-value',
};
const previousEnv = Object.fromEntries(
  Object.keys(envOverrides).map((key) => [key, process.env[key]]),
);

let output;
try {
  Object.assign(process.env, envOverrides);
  ({ output } = await build({
    configLoader: 'runner',
    logLevel: 'warn',
    build: { write: false, emptyOutDir: false },
  }));
} finally {
  for (const [key, value] of Object.entries(previousEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

const scripts = output.filter((file) => file.type === 'chunk');
const byName = new Map(scripts.map((file) => [file.fileName, file]));
const initial = new Set();
const pending = scripts.filter((file) => file.isEntry);
while (pending.length > 0) {
  const file = pending.pop();
  if (!file || initial.has(file)) continue;
  initial.add(file);
  pending.push(...file.imports.map((name) => byName.get(name)));
}

test('initial JavaScript stays within a 125 KiB gzip budget', () => {
  assert.ok(initial.size > 0, 'No browser entry chunk was emitted');
  const initialKiB = [...initial].reduce(
    (total, file) => total + gzipSync(file.code).length,
    0,
  ) / 1024;

  assert.ok(initialKiB <= 125, 'Startup JavaScript: ' + initialKiB.toFixed(1) + ' KiB gzipped');
});

test('the blueprint page does not ship the old crest renderer', () => {
  const webgl = scripts.filter((file) => file.moduleIds.some((id) =>
    /\/node_modules\/(?:three|@react-three)\//.test(id.replaceAll('\\', '/')),
  ));
  assert.equal(webgl.length, 0, 'The removed crest must not ship with the blueprint build');
});

test('the 3D hero does not require a remote HDR lighting download', () => {
  assert.ok(
    scripts.every((file) => !/https?:\/\/[^\s"'<>]+\/hdri\//i.test(file.code)),
    'Bundled JavaScript still points at hosted HDR lighting',
  );
});
