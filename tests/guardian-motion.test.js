import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test('chapter positions are continuous, bounded, and reversible', async () => {
  const { motionPosition } = await import('../src/motion/filmTimeline.js');
  const cases = [
    [-20, 0, 'concept'], [0, 0, 'concept'], [279, .279, 'concept'],
    [400, .4, 'delivery'], [830, .83, 'outcome'], [400, .4, 'delivery'], [1200, 1, 'outcome'],
  ];
  for (const [offset, expectedProgress, expectedChapter] of cases) {
    const at = motionPosition(offset, 1000, 10);
    assert.ok(Math.abs(at.progress - expectedProgress) < .00001);
    assert.equal(at.chapter, expectedChapter);
    assert.ok(at.time >= 1.5 && at.time < 10);
  }
  assert.equal(motionPosition(0, 1000, 10).time, 1.5);
  assert.ok(Math.abs(motionPosition(500, 1000, 10).time - 5.729166666) < .0001);
  assert.ok(motionPosition(401, 1000, 10).time > motionPosition(400, 1000, 10).time);
  assert.equal(motionPosition(0, 0, NaN).progress, 0);
});

test('reduced motion and data saving opt out before a film is selected', async () => {
  const { filmVariant } = await import('../src/motion/filmTimeline.js');
  assert.equal(filmVariant({ compact: false }), 'desktop');
  assert.equal(filmVariant({ compact: true }), 'mobile');
  assert.equal(filmVariant({ compact: true, reducedMotion: true }), null);
  assert.equal(filmVariant({ compact: false, saveData: true }), null);
});

test('the two original preview films are real local assets and mobile is smaller', async () => {
  const folder = new URL('../src/assets/guardian-motion/', import.meta.url);
  const [desktop, mobile, desktopPoster, mobilePoster] = await Promise.all(
    ['desktop.mp4', 'mobile.mp4', 'desktop.webp', 'mobile.webp'].map(name => readFile(new URL(name, folder))),
  );
  for (const video of [desktop, mobile]) {
    assert.equal(video.toString('ascii', 4, 8), 'ftyp');
    assert.ok(video.length > 50_000);
  }
  assert.ok(desktop.length < 5_000_000, 'desktop file exceeds its preview budget');
  assert.ok(mobile.length < 2_100_000 && mobile.length < desktop.length, 'mobile file must be smaller');
  for (const poster of [desktopPoster, mobilePoster]) {
    assert.equal(poster.toString('ascii', 8, 12), 'WEBP');
    assert.ok(poster.length < 110_000, 'poster should paint cheaply before video');
  }
});
