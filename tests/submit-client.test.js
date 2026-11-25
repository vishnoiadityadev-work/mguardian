import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from 'vite';

async function loadSubmit(entry, baseUrl = 'https://example.invalid/api///') {
  const { output } = await build({
    configFile: false,
    envFile: false,
    logLevel: 'error',
    define: {
      'import.meta.env.VITE_API_BASE_URL': JSON.stringify(baseUrl),
      'import.meta.env.VITE_FORM_SUBMIT_SECRET': '"test-configuration"',
    },
    build: { ssr: entry, write: false },
  });
  const { code } = output.find((part) => part.type === 'chunk' && part.isEntry);
  const module = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
  return module.submitClientCapture;
}

for (const [name, entry] of Object.entries({
  website: 'src/services/submit.js',
  standalone: 'form/external-form/src/submit.js',
})) {
  const submit = await loadSubmit(entry);

  test(name + ' submits a multipart request to the configured endpoint', async (t) => {
    const form = new FormData();
    form.set('company_name', 'Test Company');
    t.mock.method(globalThis, 'fetch', async (url, options) => {
      assert.equal(url, 'https://example.invalid/api/clients/submit');
      assert.equal(options.method, 'POST');
      assert.equal(options.body.get('company_name'), 'Test Company');
      assert.equal(options.headers['X-Form-Secret'], 'test-configuration');
      assert.equal(options.headers['Content-Type'], undefined);
      return Response.json({ message: 'Received' }, { status: 201 });
    });
    assert.deepEqual(await submit(form), { message: 'Received' });
  });

  test(name + ' does not confirm failed or non-API responses', async (t) => {
    const outcomes = [
      [new Response('<html>Not the API</html>'), /could not confirm/i],
      [Response.json(null), /could not confirm/i],
      [Response.json({ success: false, error: 'Request was not saved' }), /not saved/i],
      [new Response('Gateway unavailable', { status: 502 }), /502/],
    ];
    t.mock.method(globalThis, 'fetch', async () => outcomes.shift()[0]);
    for (const [, message] of [...outcomes]) {
      await assert.rejects(submit(new FormData()), message);
    }
  });

  test(name + ' reports a bounded network wait and lets users retry', async (t) => {
    t.mock.method(AbortSignal, 'timeout', () => AbortSignal.abort(new DOMException('Timed out', 'TimeoutError')));
    t.mock.method(globalThis, 'fetch', async (_url, options) => {
      if (options.signal?.aborted) throw options.signal.reason;
      throw new Error('No request timeout was configured');
    });
    await assert.rejects(submit(new FormData()), /timed out.+try again/i);
  });

  test(name + ' preserves an explicit HTTP 204 success', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 204 }));
    assert.deepEqual(await submit(new FormData()), {});
  });

  test(name + ' does not contact localhost when the production API is unconfigured', async (t) => {
    const unconfigured = await loadSubmit(entry, '');
    const fetchSpy = t.mock.method(globalThis, 'fetch', async () => Response.json({}));
    await assert.rejects(unconfigured(new FormData()), /not configured/i);
    assert.equal(fetchSpy.mock.callCount(), 0);
  });
}
