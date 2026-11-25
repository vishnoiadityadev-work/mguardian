import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from 'vite';

test('the standalone form resolves its bundled files inside its deployment subfolder', async () => {
  const base = process.env.VITE_FORM_BASE_PATH;
  delete process.env.VITE_FORM_BASE_PATH;
  try {
    const { output } = await build({
      root: 'form/external-form',
      configLoader: 'runner',
      envFile: false,
      logLevel: 'error',
      build: { write: false },
    });
    const html = output.find((file) => file.fileName === 'index.html').source.toString();
    const references = [...html.matchAll(/(?:src|href)="([^"]*assets\/[^"]+)"/g)].map(([, ref]) => ref);
    assert.ok(references.length >= 2, 'Expected the bundled script and stylesheet');
    for (const ref of references) {
      const url = new URL(ref, 'https://example.invalid/demo/');
      assert.ok(url.pathname.startsWith('/demo/assets/'), ref + ' points outside the demo subfolder');
    }
  } finally {
    if (base !== undefined) process.env.VITE_FORM_BASE_PATH = base;
  }
});
