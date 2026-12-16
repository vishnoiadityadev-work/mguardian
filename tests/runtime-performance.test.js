import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const { output } = await build({
  configLoader: 'runner',
  logLevel: 'error',
  build: { ssr: 'src/App.jsx', write: false, emptyOutDir: false },
});
const { code } = output.find((file) => file.type === 'chunk' && file.isEntry);
const linked = code.replace(/\bfrom\s+["']([^"'\n]+)["']/g, (source, name) =>
  name.startsWith('.') ? source : 'from ' + JSON.stringify(import.meta.resolve(name)),
);
const { default: App } = await import('data:text/javascript;base64,' + Buffer.from(linked).toString('base64'));
const markup = renderToStaticMarkup(React.createElement(App));

test('initial text markup avoids hundreds of animated character elements', () => {
  const spanCount = (markup.match(/<span\b/g) ?? []).length;
  assert.ok(spanCount < 175, 'Initial render created ' + spanCount + ' text spans');
});

test('Services renders a single-card carousel and homepage excludes duplicate standalone product body', () => {
  const headings = [...markup.matchAll(/<h[2-4]\b[^>]*>([\s\S]*?)<\/h[2-4]>/g)]
    .map(([, title]) => title.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim());
  assert.equal(headings.filter((heading) => heading === 'Our Core Services').length, 1);
  assert.equal(headings.filter((heading) => heading === 'Business Consultation & Assessment').length, 1);
  assert.equal(headings.filter((heading) => heading === 'Meta-Morphosys').length, 0,
    'Standalone Meta-Morphosys section should be removed from homepage body');
});

test('the navigation targets the six direct page destinations in reading order', () => {
  const destinations = ['/', '/services', '/products/meta-morphosys', '/about', '/careers', '/contact'];
  const nav = markup.match(/<div\b[^>]*\bid="site-nav-links"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  assert.ok(nav, 'Expected a primary nav menu');
  const linkedPaths = [...nav.matchAll(/\bhref="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(linkedPaths, destinations);
});

