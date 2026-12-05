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

test('Services and Metamorphosys each have one presentation in the page', () => {
  const headings = [...markup.matchAll(/<h[2-4]\b[^>]*>([\s\S]*?)<\/h[2-4]>/g)]
    .map(([, title]) => title.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim());
  assert.equal(headings.filter((title) => title === 'Project Management').length, 1,
    'Project Management is repeated in the home and service views');
  assert.equal(headings.filter((title) => title === 'Meta-Morphosys').length, 1,
    'Meta-Morphosys must have a single product section');
  for (const title of ['Our Core Services', 'Business Consultation & Assessment', 'IT Services', 'Project Finance']) {
    assert.equal(headings.filter((heading) => heading === title).length, 1);
  }
});

test('the navigation targets the six real sections in reading order', () => {
  const destinations = ['home', 'services', 'products', 'about', 'careers', 'contact'];
  const nav = markup.match(/<div\b[^>]*\bid="site-nav-links"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  assert.ok(nav, 'Expected a primary nav menu');
  const linkedIds = [...nav.matchAll(/\bhref="#([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(linkedIds, destinations);
  const sections = [...markup.matchAll(/<section\b[^>]*\bid="([^"]+)"[^>]*>/g)]
    .filter((m) => destinations.includes(m[1]));
  assert.deepEqual(sections.map((m) => m[1]), destinations);
  for (const [tag] of sections) assert.doesNotMatch(tag, /\b(inert|hidden)(?:[\s=>])/);
});

