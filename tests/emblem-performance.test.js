import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, test } from 'node:test';
import * as THREE from 'three';
import { createEmblemGeometry } from '../src/components/3d/Shield/emblemGeometry.js';

const svg = readFileSync(new URL('../src/assets/guardian-emblem.svg', import.meta.url), 'utf8');

// Node does not have the browser's XML DOM. The asset is one path; give the
// real SVGLoader its actual XML attributes without mocking geometry work.
function tag(name, source, children = []) {
  const attributes = new Map([...source.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
  return {
    nodeName: name,
    nodeType: 1,
    childNodes: children,
    hasAttribute: (key) => attributes.has(key),
    getAttribute: (key) => attributes.get(key) ?? null,
  };
}

const previousParser = globalThis.DOMParser;
let geometry;
try {
  globalThis.DOMParser = class {
    parseFromString(source) {
      const path = tag('path', source.match(/<path\b[^>]+>/)[0]);
      return {
        documentElement: tag('svg', source.match(/<svg\b[^>]+>/)[0], [path]),
        getElementsByTagName: () => [],
        querySelectorAll: () => [],
      };
    }
  };
  geometry = createEmblemGeometry(svg);
} finally {
  if (previousParser === undefined) delete globalThis.DOMParser;
  else globalThis.DOMParser = previousParser;
}
after(() => geometry.dispose());

test('the real emblem extrusion stays under a 60,000 triangle budget', () => {
  const triangles = (geometry.index?.count ?? geometry.attributes.position.count) / 3;
  assert.ok(triangles > 10000 && triangles <= 60000, 'Emblem contains ' + triangles + ' triangles');
});

test('the lighter emblem keeps the original model dimensions', () => {
  geometry.computeBoundingBox();
  const size = geometry.boundingBox.getSize(new THREE.Vector3());
  assert.ok(Math.abs(size.x - 3.178) < 0.005);
  assert.ok(Math.abs(size.y - 3.284) < 0.005);
  assert.ok(Math.abs(size.z - 0.265) < 0.005);
});
