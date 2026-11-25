import assert from 'node:assert/strict';
import { test } from 'node:test';

const page = { viewportHeight: 900, headerHeight: 80, servicesTop: 1320, productsTop: 2350, productsEnd: 3340 };

test('the same emblem changes pose as Services and Metamorphosys come into view', async () => {
  const { emblemPose } = await import('../src/motion/emblemPose.js');
  const sample = scrollY => emblemPose({ ...page, scrollY });
  const home = sample(0);
  const services = sample(1110);
  const product = sample(2270);
  assert.deepEqual([home.chapter, services.chapter, product.chapter], ['home', 'services', 'products']);
  assert.ok(home.yaw > .3 && services.yaw < -.5 && product.yaw > 0);
  assert.ok(Math.abs(sample(800).yaw - sample(801).yaw) < .02, 'No jump during the handoff');
  assert.notEqual(product.yaw, services.yaw);
  assert.deepEqual(sample(1110), services, 'The same scroll position must reverse to the same pose');
});

test('the scene clears the next section without changing document scroll', async () => {
  const { emblemPose } = await import('../src/motion/emblemPose.js');
  assert.equal(emblemPose({ ...page, scrollY: 2270 }).opacity, 1);
  assert.equal(emblemPose({ ...page, scrollY: 3400 }).opacity, 0);
  const first = emblemPose({ ...page, scrollY: 0 });
  assert.deepEqual(emblemPose({ ...page, scrollY: -50 }), first, 'Overscroll must not jump to a different frame');
});

test('both lighting handoffs follow scroll and land on stable studio colors', async () => {
  const { emblemPose } = await import('../src/motion/emblemPose.js');
  const lighting = scrollY => emblemPose({ ...page, scrollY }).light;
  assert.deepEqual([lighting(0), lighting(1110), lighting(2270)], [0, 1, 2]);
  assert.ok(lighting(770) > .25 && lighting(770) < .75);
  assert.ok(lighting(1870) > 1 && lighting(1870) < 2);
  assert.equal(lighting(1110), 1);
});

test('compact layout frames respond to their own visible portion', async () => {
  const { inFramePose } = await import('../src/motion/emblemPose.js');
  const frame = { top: 690, bottom: 860, height: 170 };
  const a = inFramePose(frame, 844, 64);
  const b = inFramePose({ top: 390, bottom: 560, height: 170 }, 844, 64);
  assert.ok(a < -.05 && b > a + .13);
  assert.equal(inFramePose({ top: 845, bottom: 1015, height: 170 }, 844, 64), null);
  assert.equal(inFramePose({ top: -120, bottom: 50, height: 170 }, 844, 64), null);
});
