// Run from the project root: node tests/page-browser-check.mjs [browser] [--layout-only | --hero-only | --motion-only | --forms-only | --links-only | --entry-only] [--width=320]
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { createGuardianPreview, inlineGuardianOutput } from '../scripts/package-guardian-preview.mjs';

const args = process.argv.slice(2);
const layoutOnly = args.includes('--layout-only');
const heroOnly = args.includes('--hero-only');
const motionOnly = args.includes('--motion-only');
const formsOnly = args.includes('--forms-only');
const linksOnly = args.includes('--links-only');
const entryOnly = args.includes('--entry-only');
const browser = args.find((arg) => !arg.startsWith('--')) ??
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
if (!existsSync(browser)) throw new Error('Pass the path to a local Chromium browser.');

async function makeBrowserPage(root) {
  if (motionOnly) return createGuardianPreview();
  const { output } = await build({
    root,
    configLoader: 'runner',
    envFile: false,
    logLevel: 'error',
    define: {
      'import.meta.env.VITE_API_BASE_URL': '"https://example.invalid/api"',
      'import.meta.env.VITE_FORM_SUBMIT_SECRET': '"browser-test-only"',
    },
    build: { write: false, modulePreload: false },
  });
  if (!root) {
    const template = '<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<link rel="stylesheet" href="entry.css"><body><div id="root"></div><script type="module" src="entry.js"></script></body></html>';
    return inlineGuardianOutput(output, entryOnly ? undefined : template);
  }
  const assets = output.filter((file) => file.type === 'asset' && /\.(png|svg|webp)$/.test(file.fileName));
  const embed = (source) => assets.reduce((content, asset) => {
    const extension = asset.fileName.split('.').at(-1);
    const mime = 'image/' + (extension === 'svg' ? 'svg+xml' : extension);
    return content.replaceAll('/' + asset.fileName,
      'data:' + mime + ';base64,' + Buffer.from(asset.source).toString('base64'));
  }, String(source));
  const css = embed(output.filter((file) => file.type === 'asset' && file.fileName.endsWith('.css'))
    .map((file) => file.source).join('\n'));
  const js = embed(output.find((file) => file.type === 'chunk' && file.isEntry).code).replaceAll('</script', '<\\/script');
  return '<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>' +
    css + '</style><body><div id="root"></div><script type="module">' + js + '</script></body></html>';
}

async function devTools(profile) {
  let endpoint;
  for (let i = 0; i < 100 && !endpoint; i++) {
    const record = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '');
    const [port, path] = record.trim().split(/\r?\n/);
    if (/^\d+$/.test(port) && path?.startsWith('/devtools/browser/')) {
      endpoint = 'ws://127.0.0.1:' + port + path;
    } else {
      await new Promise((done) => setTimeout(done, 60));
    }
  }
  assert.ok(endpoint, 'No loopback browser endpoint');
  const socket = new WebSocket(endpoint);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', () => reject(new Error('Cannot connect to the loopback browser endpoint')), { once: true });
  });
  const pending = new Map();
  let id = 0;
  socket.addEventListener('message', (event) => {
    const response = JSON.parse(event.data);
    pending.get(response.id)?.(response);
  });
  const command = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const commandId = ++id;
    const timeout = setTimeout(() => {
      pending.delete(commandId);
      reject(new Error('No browser response to ' + method));
    }, motionOnly ? 22000 : 6000);
    pending.set(commandId, (response) => {
      clearTimeout(timeout);
      pending.delete(commandId);
      if (response.error) reject(new Error(method + ': ' + response.error.message));
      else resolve(response.result);
    });
    socket.send(JSON.stringify({ id: commandId, method, params, sessionId }));
  });
  return { command, close: () => socket.close() };
}

const temp = await realpath(tmpdir());
const prefix = 'mguardian-page-test-';
const scratch = await mkdtemp(join(temp, prefix));
const file = join(scratch, 'page.html');
const standaloneFile = join(scratch, 'standalone.html');
const ids = ['home', 'services', 'products', 'about', 'careers', 'contact'];
let child;
let send;
let closeBrowserConnection;

async function auditLayout({ width, height, fontSize, evaluate, click, read, until, call }) {
  const issues = await evaluate((fontSize) => {
    const root = document.documentElement;
    if (fontSize) root.style.fontSize = fontSize;
    const nav = document.querySelector('.site-header');
    const issues = [];
    if (root.scrollWidth > innerWidth + 1) {
      issues.push('horizontal overflow: page is ' + root.scrollWidth + 'px wide, viewport is ' + innerWidth + 'px');
    }
    // Longer recovered copy must remain inside its cards at normal and enlarged text sizes.
    const closedDetails = [...document.querySelectorAll('.service-details:not([open])')];
    for (const details of closedDetails) details.open = true;
    const range = document.createRange();
    for (const card of document.querySelectorAll('.home-story, .home-service, .home-pillar, .home-flagship-copy, .home-cockpit-main')) {
      const { left, right } = card.getBoundingClientRect();
      for (const text of card.querySelectorAll('h2, h3, h4, p, li, dd, dt, strong')) {
        range.selectNodeContents(text);
        if ([...range.getClientRects()].some((rect) => rect.left < left - 1 || rect.right > right + 1)) {
          issues.push('text overflows its card: ' + text.textContent.trim().slice(0, 80));
        }
      }
    }
    for (const details of closedDetails) details.open = false;
    const controls = [...nav.querySelectorAll('.site-brand, .site-nav-cta, .site-menu-toggle, #site-nav-links a')]
      .filter((item) => item.getClientRects().length);
    const clipped = controls.find((item) => item.getBoundingClientRect().right > root.clientWidth + 1);
    if (clipped) issues.push('navigation control is offscreen: ' + clipped.textContent.trim());

    for (const section of document.querySelectorAll('main > section')) {
      const blocks = [section, ...section.querySelectorAll('h1, h2, .glass-card-final, .home-service, .mt-form')];
      let covered;
      for (const block of blocks) {
        const { top, height } = block.getBoundingClientRect();
        window.scrollTo(0, top + scrollY + Math.min(50, height / 2) - nav.offsetHeight / 2);
        const y = nav.getBoundingClientRect().bottom / 2;
        const samples = [.15, .35, .55, .75, .9].map((factor) => root.clientWidth * factor);
        for (const control of controls) {
          const bounds = control.getBoundingClientRect();
          samples.push(bounds.left + bounds.width / 2);
        }
        for (const x of samples) {
          if (x < 0 || x >= root.clientWidth) continue;
          const hit = document.elementFromPoint(x, y);
          if (hit?.closest('main')) {
            covered = '#'+ hit.closest('main > section')?.id + ' (' + hit.tagName.toLowerCase() + ')';
            break;
          }
        }
        if (covered) break;
      }
      if (covered) issues.push('header covered while scrolling through #' + section.id + ' by ' + covered);
    }
    return issues;
  }, fontSize);

  const compact = await evaluate(() => document.querySelector('.site-menu-toggle').getClientRects().length > 0);
  if (compact) {
    await evaluate(() => scrollTo(0, document.querySelector('#about').offsetTop + 96));
    await read();
    await click('.site-menu-toggle');
    const panel = await evaluate(() => {
      const menu = document.querySelector('#site-nav-links');
      const bounds = menu.getBoundingClientRect();
      const link = menu.querySelector('a[href="#about"]');
      const linkBounds = link.getBoundingClientRect();
      const hit = document.elementFromPoint(linkBounds.left + 16, linkBounds.top + linkBounds.height / 2);
      return { bottom: bounds.bottom, usable: link.contains(hit) };
    });
    if (!panel.usable) issues.push('the mobile About Us menu link is covered or clipped');
    const y = Math.round(Math.min(height - 5, panel.bottom + 15));
    for (const type of ['mousePressed', 'mouseReleased']) {
      await call('Input.dispatchMouseEvent', { type, x: width / 2, y, button: 'left', clickCount: 1 });
    }
    await read();
    if (await evaluate(() => document.querySelector('.site-menu-toggle').ariaExpanded === 'true')) {
      issues.push('the mobile menu still covers the page after a tap outside');
      await click('.site-menu-toggle');
    }
    await click('.site-menu-toggle');
    await evaluate(() => {
      document.querySelector('#site-nav-links a[href="#about"]').focus();
      document.querySelector('#about').focus({ preventScroll: true });
    });
    await read();
    if (await evaluate(() => document.querySelector('.site-menu-toggle').ariaExpanded === 'true')) {
      issues.push('the mobile menu remains open after keyboard focus leaves it');
      await click('.site-menu-toggle');
    }
  }

  // Move away from the navigation, then verify a fragment lands below the actual header.
  await evaluate(() => { location.hash = '#home'; });
  await read();
  await evaluate(() => { location.hash = '#services'; });
  await read();
  const landing = await evaluate(() => {
    const nav = document.querySelector('.site-header').getBoundingClientRect();
    const target = document.querySelector('#services').getBoundingClientRect();
    return { nav: nav.bottom, target: target.top };
  });
  if (landing.target < landing.nav - 1) {
    issues.push('the Services anchor stops behind the header (' + Math.round(landing.target) + 'px vs ' + Math.round(landing.nav) + 'px)');
  }

  if (height <= 500) {
    await evaluate(() => {
      const form = document.querySelector('.mt-form');
      const values = { fullName: 'Test Visitor', businessEmail: 'visitor@example.invalid', phoneNumber: '501234567' };
      const setInput = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      for (const [name, value] of Object.entries(values)) {
        const input = form.querySelector('[name="' + name + '"]');
        setInput.call(input, value);
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const role = form.querySelector('#jobRole');
      role.selectedIndex = 1;
      role.dispatchEvent(new Event('change', { bubbles: true }));
      window.scrollTo(0, document.documentElement.scrollHeight);
    });
    await read();
    await click('.mt-form .mt-primary-button');
    await until(() => evaluate(() => !document.querySelector('[data-form-step="1"]').hidden), 'Could not advance the browser test form with dummy details');
    await read();
    const wizard = await evaluate(() => {
      const nav = document.querySelector('.site-header').getBoundingClientRect().bottom;
      const title = document.activeElement.getBoundingClientRect();
      return { nav, title: title.top, end: title.bottom, visible: title.top >= nav && title.bottom <= innerHeight };
    });
    if (!wizard.visible) issues.push('the next demo form step starts outside the visible area (' + JSON.stringify(wizard) + ')');
  }
  assert.deepEqual(issues, [], 'Layout audit');
  console.log('PASS ' + width + '×' + height + (fontSize ? ' at ' + fontSize + ' text size' : '') + ': header layer, menu, and anchor clearance');
}

async function checkHeroFold(evaluate, read) {
  await evaluate(() => window.scrollTo(0, 0));
  await read();
  const fold = await evaluate(() => {
    const title = document.getElementById('home-title');
    const titleStyle = getComputedStyle(title);
    const brand = document.querySelector('.site-brand');
    const logo = brand.querySelector('img');
    const logoBounds = logo.getBoundingClientRect();
    function bounds(selector) {
      const { top, bottom, width, right } = document.querySelector(selector).getBoundingClientRect();
      return { top, bottom, width, right };
    }
    return {
      viewport: innerHeight,
      width: document.documentElement.clientWidth,
      header: bounds('.site-header').bottom,
      hero: bounds('.home-masthead'),
      typography: {
        color: titleStyle.color,
        accents: [...title.querySelectorAll('em')].map(element => getComputedStyle(element).color),
        eyebrow: getComputedStyle(document.querySelector('.home-intro .home-eyebrow')).color,
        size: parseFloat(titleStyle.fontSize),
        weight: Number(titleStyle.fontWeight),
        root: parseFloat(getComputedStyle(document.documentElement).fontSize),
      },
      logoVisible: logo.naturalWidth === 1024 && logoBounds.width > 0 && brand.contains(document.elementFromPoint(
        logoBounds.left + logoBounds.width / 2, logoBounds.top + logoBounds.height / 2)),
      media: bounds('.home-hero-media'),
      story: bounds('.home-story').top,
      services: bounds('#services').top,
      controls: [...document.querySelectorAll('.home-actions a, .home-film-controls button')]
        .filter(element => element.getClientRects().length)
        .map((element) => {
          const { left, top, width, height, bottom, right } = element.getBoundingClientRect();
          const hit = document.elementFromPoint(left + width / 2, top + height / 2);
          return { name: element.textContent.trim(), bottom, right, usable: element.contains(hit) };
        }),
    };
  });
  const mutedViolet = color => {
    const [r, g, b] = color.match(/\d+/g).map(Number);
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    return b > r && r > g && chroma >= 25 && chroma <= 75;
  };
  assert.equal(fold.typography.accents.length, 2, 'Keep both original highlighted words');
  assert.ok(fold.typography.accents.every(color => color !== fold.typography.color && mutedViolet(color)),
    'The hero words must retain a distinct but subdued purple highlight');
  assert.ok(mutedViolet(fold.typography.eyebrow), 'The original company eyebrow should use the softer purple highlight');
  assert.ok(fold.typography.size <= fold.typography.root * 3.75 + .5 && fold.typography.weight <= 500,
    'The headline must maintain the balanced type hierarchy');
  assert.ok(fold.logoVisible, 'The original header logo must be visible and unobstructed');
  assert.ok(Math.abs(fold.hero.top - fold.header) <= 1, 'The hero must start directly under the navigation');
  assert.ok(fold.hero.bottom >= fold.viewport - 1,
    'The hero ends at ' + Math.round(fold.hero.bottom) + 'px, before the ' + fold.viewport + 'px fold');
  assert.ok(fold.story >= fold.hero.bottom && fold.services >= fold.viewport,
    'The company story and service content must start after the hero');
  assert.ok(Math.abs(fold.media.bottom - fold.hero.bottom) <= 1 && Math.abs(fold.media.right - fold.width) <= 1,
    'The hero image must reach the bottom and right edges of the hero');
  for (const control of fold.controls) {
    assert.ok(control.usable && control.bottom <= fold.viewport && control.right <= fold.width,
      control.name + ' must remain visible and clickable: ' + JSON.stringify({ control, hero: fold.hero, media: fold.media }));
  }
  await evaluate(() => window.scrollBy(0, 140));
  await read();
  assert.ok(await evaluate(() => document.querySelector('.home-story').getBoundingClientRect().top < innerHeight),
    'The next block should be revealed by normal scrolling');
}

async function checkMotion({ width, height, evaluate, call, click, read, until, visit }) {
  await until(() => evaluate(() => document.querySelector('.site-brand img')?.complete), 'The header logo must finish loading');
  const layout = await evaluate(() => ({
    logo: document.querySelector('.site-brand img').naturalWidth,
    displayedCrest: Boolean(document.querySelector('main :is(.emblem-run, .emblem-slot, .home-emblem-toggle, .site-hero-visual)')),
    available: document.documentElement.clientWidth,
    widths: ['#guardian-story', '.home-service-grid', '.home-flagship'].map(selector =>
      document.querySelector(selector).getBoundingClientRect().width),
  }));
  assert.equal(layout.displayedCrest, false, 'No floating crest, control, or reserved crest slot should remain');
  assert.equal(layout.logo, 1024, 'The existing header logo must remain');
  assert.ok(layout.widths.every(value => value >= layout.available * .86), 'The main content must fill the page instead of reserving a crest column');

  const current = () => evaluate(() => {
    const movie = document.querySelector('.home-film');
    const media = document.querySelector('.home-hero-media');
    const story = document.querySelector('#guardian-story');
    const trace = selector => {
      const stroke = document.querySelector(selector + ' [data-blueprint-draw]');
      // Chromium serializes the computed SVG length as calc(68px) when it contains a variable.
      return stroke ? parseFloat(getComputedStyle(stroke).strokeDashoffset.replace(/^calc\(/, '')) : null;
    };
    return {
      film: movie && { time: movie.currentTime, paused: movie.paused, seeking: movie.seeking, shown: movie.dataset.shown,
        variant: movie.dataset.variant, ready: movie.readyState, code: movie.error?.code, videoWidth: movie.videoWidth },
      poster: media.querySelector('picture img').naturalWidth,
      filmChapter: media.querySelector('[data-chapter]')?.dataset.chapter,
      track: document.querySelector('.home-motion-track')?.dataset.motionActive,
      serviceInk: trace('#services'),
      productInk: trace('#products'),
      chartInk: trace('#products .home-cockpit-chart'),
      aboutInk: trace('#about'),
      careersInk: trace('#careers'),
      contactInk: trace('#contact'),
      mast: document.querySelector('.home-masthead').getBoundingClientRect().top,
      header: document.querySelector('.site-header').getBoundingClientRect().bottom,
      storyTop: story.getBoundingClientRect().top,
      pageHeight: document.documentElement.scrollHeight,
      w: document.documentElement.scrollWidth,
      y: scrollY,
      focus: document.activeElement.id,
      errors: window.__guardianMotionErrors,
    };
  });
  const waitFor = async (predicate, message, attempts = 150) => {
    try {
      await until(async () => predicate(await current()), message, attempts);
    } catch (error) {
      const trace = await evaluate(() => {
        const path = document.querySelector('#services [data-blueprint-draw]');
        return path && { offset: getComputedStyle(path).strokeDashoffset, progress: path.closest('svg').style.getPropertyValue('--blueprint-progress') };
      });
      throw new Error(error.message + ': ' + JSON.stringify({ ...await current(), trace }), { cause: error });
    }
  };
  await waitFor(s => s.film?.ready >= 2 && s.film.shown === 'true' && s.film.time >= .25,
    'Home must show the original blueprint film');
  const first = await current();
  assert.deepEqual([first.y, first.filmChapter], [0, 'concept']);
  assert.equal(first.film.variant, width < 640 || (width < 1024 && height > width) ? 'mobile' : 'desktop');
  assert.ok(first.w <= width, 'The intro must not overflow the phone viewport');
  assert.ok(await evaluate(() => {
    const controls = [...document.querySelectorAll('.home-actions a, .home-film-controls button')];
    return controls.length === 4 && controls.every(control => {
      const r = control.getBoundingClientRect();
      return r.width >= 40 && r.height >= 40 && r.left >= 0 && r.right <= innerWidth &&
        control.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
    });
  }), 'The blueprint must not cover the links or the Replay and Skip controls');
  const snapshot = async name => {
    if (!args.includes('--snapshots')) return;
    const { data } = await call('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
    const dir = join(process.cwd(), 'emblem-qa');
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, width + '-full-blueprint-' + name + '.jpg'), Buffer.from(data, 'base64'));
  };
  await waitFor(s => s.film.paused && !s.film.seeking && Math.abs(s.film.time - 1.5) < .055,
    'The intro must settle on its blueprint frame when not scrolling');
  await snapshot('home');

  async function wheel(target) {
    const { y } = await current();
    await call('Input.dispatchMouseEvent', {
      type: 'mouseWheel', x: width / 2, y: Math.round(height * .68), deltaX: 0, deltaY: target - y,
    });
    await waitFor(s => Math.abs(s.y - target) <= 2, 'Wheel did not reach ' + target);
  }
  async function scrub(progress, chapter, seconds) {
    const target = await evaluate(fraction => {
      const track = document.querySelector('.home-motion-track');
      const hero = document.querySelector('.home-masthead');
      return Math.round((track.offsetHeight - hero.offsetHeight) * fraction);
    }, progress);
    assert.ok(target > 0, 'The restored film needs a finite scroll track');
    await wheel(target);
    await waitFor(s => s.filmChapter === chapter && !s.film.seeking && Math.abs(s.film.time - seconds) < .09,
      'Wheel did not play the ' + chapter + ' frame');
    return current();
  }
  const concept = await scrub(.18, 'concept', 3.02);
  await scrub(.5, 'delivery', 5.73);
  await scrub(.86, 'outcome', 8.77);
  const back = await scrub(.18, 'concept', 3.02);
  assert.ok(Math.abs(back.film.time - concept.film.time) < .05, 'Scrolling back must return to the same frame');

  async function wheelToTrace(selector, viewportFraction) {
    const target = await evaluate((selector, fraction) => {
      const { top } = document.querySelector(selector + ' [data-blueprint-track]').getBoundingClientRect();
      return Math.min(document.documentElement.scrollHeight - innerHeight, Math.round(scrollY + top - innerHeight * fraction));
    }, selector, viewportFraction);
    await wheel(target);
  }
  await wheelToTrace('#services', .73);
  await waitFor(s => s.serviceInk >= 50 && s.serviceInk <= 80, 'Blueprint lines must begin to draw as Services enters');
  const service = await current();
  assert.ok(service.mast < service.header - 70 && service.film.paused, 'The intro must stop and release the page before Services');
  await wheelToTrace('#services', .34);
  await waitFor(s => s.serviceInk < 18, 'The Services blueprint must extend as you scroll');
  await snapshot('services');

  await wheelToTrace('#products', .36);
  await waitFor(s => s.productInk != null && s.productInk < 19, 'Metamorphosys must have its own blueprint trace');
  await wheelToTrace('#products .home-cockpit-chart', .36);
  await waitFor(s => s.chartInk != null && s.chartInk < 19, 'The workflow line must draw into the dashboard');
  await snapshot('products');

  for (const [selector, ink] of [['#about', 'aboutInk'], ['#careers', 'careersInk'], ['#contact', 'contactInk']]) {
    await wheelToTrace(selector, .45);
    await waitFor(s => s[ink] != null && s[ink] < 35, 'The blueprint must continue into ' + selector);
  }
  await wheelToTrace('#services', .73);
  await waitFor(s => Math.abs(service.serviceInk - s.serviceInk) <= 2, 'The Services blueprint must reverse when scrolling back');
  assert.equal((await current()).pageHeight, first.pageHeight, 'Motion must not change the document height after loading');

  await wheel(0);
  await waitFor(s => !s.film.seeking && s.film.time < 1.55, 'Returning Home must restore the blueprint');
  await click('.home-film-replay');
  await waitFor(s => !s.film.paused && s.film.time < 1.4, 'Replay must restart the original intro');
  await click('.home-film-skip');
  await waitFor(s => s.focus === 'guardian-story' && s.storyTop >= s.header - 2 && s.storyTop < height,
    'Skip motion must move focus and the page to the story');

  await wheel(0);
  await click('.home-actions a[href="#products"]');
  await visit('products');
  await click('.site-brand');
  await visit('home');

  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await waitFor(s => !s.film && s.track === 'false' && s.poster > 0 && s.serviceInk === 0,
    'Reduced motion must show the still and fully drawn lines without playing or pinning');
  await checkHeroFold(evaluate, read);
  console.log('PASS ' + width + 'x' + height + ': blueprint film and full-width scroll motion through Contact; no floating crest; header logo, controls, and reduced motion');
}

async function checkForm({ evaluate, call, click, read, until, height }) {
  const issues = [];
  const next = () => click('.mt-form .mt-primary-button');
  const step = () => evaluate(() => Number(document.querySelector('[data-form-step]:not([hidden])')?.dataset.formStep));
  const setFields = (values) => evaluate((data) => {
    for (const [name, value] of Object.entries(data)) {
      const element = document.querySelector('.mt-form [name="' + name + '"]');
      const set = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), 'value').set;
      set.call(element, value);
      element.dispatchEvent(new Event(element instanceof HTMLSelectElement ? 'change' : 'input', { bubbles: true }));
    }
  }, values);
  const pickFile = (name, type) => evaluate((filename, mimetype) => {
    const upload = document.querySelector('#idDocument');
    const file = new File(['Synthetic test data; not an identity document.'], filename, { type: mimetype });
    const transfer = new DataTransfer();
    transfer.items.add(file);
    upload.files = transfer.files;
    upload.dispatchEvent(new Event('change', { bubbles: true }));
  }, name, type);

  await evaluate(() => {
    const calls = [];
    const waiting = [];
    window.formTest = { calls, waiting };
    window.fetch = (url, options) => {
      if (url !== 'https://example.invalid/api/clients/submit') {
        return Promise.reject(new Error('Unexpected network call in the form test'));
      }
      const keys = ['contact_person', 'phone', 'websiteUrl', 'service_requested'];
      const fields = Object.fromEntries(keys.map((name) => [name, options.body.get(name)]));
      calls.push({ ...fields, fileName: options.body.get('idDocument')?.name });
      return new Promise((resolve) => waiting.push(resolve));
    };
  });

  await setFields({ fullName: 'Demo Tester', businessEmail: 'tester@example.invalid', jobRole: 'founder' });
  await evaluate(() => document.querySelector('#phoneNumber').focus());
  await call('Input.insertText', { text: '+971 50 123 4567' });
  await read();
  if (await evaluate(() => document.querySelector('#phoneNumber').value) !== '501234567') {
    issues.push('pasting a formatted UAE number drops digits or retains the dial code');
    await setFields({ phoneNumber: '501234567' });
  }
  if (height <= 500) {
    await evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await read();
  }
  const key = { key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 };
  await call('Input.dispatchKeyEvent', { ...key, type: 'keyDown', text: '\r' });
  await call('Input.dispatchKeyEvent', { ...key, type: 'keyUp' });
  await read();
  if (await step() !== 1) {
    issues.push('Enter does not continue to the company step');
    await next();
    await until(async () => await step() === 1, 'The Continue button did not advance the valid form');
  }
  if (height <= 500 && !await evaluate(() => {
    const header = document.querySelector('.site-header, .tgc-header').getBoundingClientRect().bottom;
    const title = document.querySelector('.mt-form__heading h2').getBoundingClientRect();
    return title.top >= header - 1 && title.bottom < innerHeight;
  })) {
    issues.push('the standalone form hides the new step heading on a short screen');
  }
  await setFields({
    companyName: 'Demo Company', websiteUrl: 'not a website', industry: 'technology', companySize: '1-10',
    billingAddress: '1 Fictional Avenue', city: 'Test City', state: 'Example State', zipCode: '12345',
  });
  await next();
  await read();
  if (await step() !== 1) {
    issues.push('the company step accepts an invalid website');
    await click('.mt-back-button');
  }
  await setFields({ websiteUrl: 'company.example', companyName: '   ' });
  await next();
  await read();
  if (await step() !== 1) {
    issues.push('the company step accepts a blank name made of spaces');
    await click('.mt-back-button');
  }
  await setFields({ companyName: 'Demo Company' });
  await next();
  await until(async () => await step() === 2, 'The corrected company details did not advance');
  await setFields({ idNumber: 'SYNTHETIC-TEST' });
  await pickFile('wrong.png', 'image/png');
  await read();
  if (await evaluate(() => document.querySelector('#idDocument').files.length !== 0 ||
    !document.querySelector('.mt-message [role="alert"]'))) {
    issues.push('the upload control shows an unsupported file as selected without warning');
  }
  await pickFile('synthetic.pdf', 'application/pdf');
  await click('.mt-progress button');
  await setFields({ country: 'usa' });
  await read();
  if (await evaluate(() => document.querySelector('#idNumber').value !== '' ||
    document.querySelector('#idDocument').files.length !== 0)) {
    issues.push('changing countries keeps the previous identity number and file');
  }
  await setFields({ country: 'uae', phoneNumber: '501234567' });
  await next();
  await until(async () => await step() === 1, 'The form did not return to company details');
  await next();
  await until(async () => await step() === 2, 'The form did not return to verification');
  await setFields({ idNumber: 'SYNTHETIC-TEST' });
  await pickFile('synthetic.pdf', 'application/pdf');

  await evaluate(() => {
    const form = document.querySelector('.mt-form form');
    form.requestSubmit();
    form.requestSubmit();
  });
  await until(() => evaluate(() => window.formTest.calls.length > 0), 'The valid submission did not reach the test endpoint');
  const pending = await evaluate(() => ({
    calls: window.formTest.calls.length,
    back: document.querySelector('.mt-back-button').disabled,
    stepLinks: [...document.querySelectorAll('.mt-progress button')].slice(0, 2).every((button) => button.disabled),
  }));
  if (pending.calls !== 1) issues.push('two quick form submits send duplicate requests');
  if (!pending.back || !pending.stepLinks) issues.push('the form allows editing earlier steps while the request is pending');
  await evaluate(() => window.formTest.waiting.splice(0).forEach((done) =>
    done(new Response('<html>Wrong endpoint</html>', { status: 200, headers: { 'Content-Type': 'text/html' } }))));
  await read();
  if (await evaluate(() => Boolean(document.querySelector('.mt-success')))) {
    issues.push('a 200 HTML response falsely confirms the demo request');
  } else {
    await until(() => evaluate(() => Boolean(document.querySelector('.mt-message [role="alert"]'))), 'Submission failure was not shown');
    assert.equal(await step(), 2);
    await next();
    await until(() => evaluate(() => window.formTest.waiting.length > 0), 'The form did not retry after an error');
    await evaluate(() => window.formTest.waiting.splice(0).forEach((done) =>
      done(Response.json({ success: true, message: 'Test request received.' }, { status: 201 }))));
    await until(() => evaluate(() => document.querySelector('.mt-success')?.textContent.includes('Test request received.')), 'API confirmation was not shown');
  }
  assert.deepEqual(issues, [], 'Form bugs');
  assert.deepEqual(await evaluate(() => window.formTest.calls[0]), {
    contact_person: 'Mr. Demo Tester', phone: '+971501234567', websiteUrl: 'https://company.example',
    service_requested: 'Metamorphosys Demo', fileName: 'synthetic.pdf',
  });
}

async function checkWidth(width, height = 760, fontSize, standalone = false) {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const call = (method, params) => send(method, params, sessionId);
  const evaluate = async (fn, ...args) => {
    const expression = '(' + fn.toString() + ')(...' + JSON.stringify(args) + ')';
    const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    assert.ok(!result.exceptionDetails, result.exceptionDetails?.exception?.description);
    return result.result.value;
  };
  const click = (selector) => evaluate((s) => document.querySelector(s).click(), selector);
  let failed;
  const read = () => evaluate(() => new Promise((done) => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const current = document.querySelector('[aria-current="location"]')?.hash?.slice(1);
      done({ current, y: scrollY, atEnd: scrollY + innerHeight >= document.documentElement.scrollHeight - 2 });
    }));
  }));
  const until = async (predicate, message, attempts = 25) => {
    for (let i = 0; i < attempts; i++) {
      if (await predicate()) return;
      await new Promise((done) => setTimeout(done, 45));
    }
    assert.fail(message);
  };
  const visit = async (id) => {
    const measure = (target) => evaluate((targetId) => {
      const section = document.getElementById(targetId);
      const heading = document.getElementById(section.getAttribute('aria-labelledby'));
      const top = heading.getBoundingClientRect().top;
      const header = document.querySelector('.site-header').getBoundingClientRect().bottom;
      return { top, header, height: innerHeight, y: scrollY, hash: location.hash,
        active: document.querySelector('[aria-current="location"]')?.hash,
        targetTop: section.getBoundingClientRect().top, focus: document.activeElement?.id };
    }, target);
    let found;
    try {
      await until(async () => {
        found = await measure(id);
        return found.active === '#' + id && found.top >= found.header - 2 && found.top < found.height;
      }, id + ' did not become visible below the sticky header', motionOnly ? 90 : 25);
    } catch (error) {
      throw new Error(id + ' at ' + width + 'px: ' + JSON.stringify(found), { cause: error });
    }
  };
  try {
    await call('Emulation.setDeviceMetricsOverride', {
      width, height, deviceScaleFactor: 1, mobile: width < 500,
    });
    await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: motionOnly ? 'no-preference' : 'reduce' }] });
    if (entryOnly) {
      const entryUrl = pathToFileURL(file).href;
      const waitForHomepage = () => until(() => evaluate(() =>
        document.readyState === 'complete' && !!document.querySelector('#home-title')),
      'Homepage did not finish loading');
      const reload = async () => {
        await evaluate(() => { window.homepageReloadMarker = true; });
        await call('Page.reload');
        await until(() => evaluate(() => !window.homepageReloadMarker &&
          document.readyState === 'complete' && !!document.querySelector('#home-title')), 'Homepage did not reload');
        return read();
      };
      await call('Page.navigate', { url: entryUrl });
      await waitForHomepage();
      const fresh = await read();
      assert.equal(fresh.y, 0, 'A fresh homepage visit must start at the hero');
      assert.equal(fresh.current, 'home');

      await call('Page.navigate', { url: entryUrl + '?entry=services#services' });
      await waitForHomepage();
      const fromSectionLink = await read();
      assert.deepEqual([fromSectionLink.y, fromSectionLink.current], [0, 'home'],
        'Opening the homepage with #services already in the address must show the hero');
      assert.equal(await evaluate(() => location.search + location.hash), '?entry=services',
        'Homepage entry should clear the section without dropping the query');

      await evaluate(() => document.querySelector('#services').scrollIntoView({ block: 'start' }));
      await visit('services');
      assert.equal(await evaluate(() => location.hash), '', 'Scrolling must not turn the homepage into a Services link');
      const reloaded = await reload();
      assert.deepEqual([reloaded.y, reloaded.current], [0, 'home'],
        'Refreshing the plain homepage while at Services must return to the hero');

      await click('.home-actions a[href="#services"]');
      await visit('services');
      assert.equal(await evaluate(() => location.hash), '#services', 'Section links should still update the address');
      await evaluate(() => history.back());
      await visit('home');
      await evaluate(() => history.forward());
      await visit('services');
      const afterInternalJump = await reload();
      assert.deepEqual([afterInternalJump.y, afterInternalJump.current], [0, 'home'],
        'Refreshing after an in-page Services click must return to the hero');
      assert.equal(await evaluate(() => location.hash), '', 'Reload should clear the in-page section from the address');

      await evaluate(() => {
        // Simulate an already-open tab from before the site tracked anchor clicks.
        history.replaceState(null, '', '#services');
        document.getElementById('services').scrollIntoView({ block: 'start' });
      });
      await visit('services');
      const afterOldTabReload = await reload();
      assert.deepEqual([afterOldTabReload.y, afterOldTabReload.current], [0, 'home'],
        'Refreshing an old Services tab must return to the hero');
      await checkHeroFold(evaluate, read);
      console.log('PASS ' + width + 'px: full first-screen hero on entry and reload, including old Services URLs; in-page links and history');
      return;
    }
    if (formsOnly) {
      await call('Network.enable');
      await call('Network.setBlockedURLs', { urls: ['http://*', 'https://*'] });
    }
    const fragment = linksOnly ? '#open-roles' : '';
    if (motionOnly) {
      // Load the real packaged HTML in the existing software-renderer document.
      const { frameTree } = await call('Page.getFrameTree');
      const html = (await readFile(file, 'utf8')).replace('<head>', `<head><script>
        window.__guardianMotionErrors = [];
        addEventListener('error', event => window.__guardianMotionErrors.push(event.message?.slice(0, 300)));
      </script>`);
      await call('Page.setDocumentContent', { frameId: frameTree.frame.id, html });
    } else {
      await call('Page.navigate', { url: pathToFileURL(standalone ? standaloneFile : file).href + fragment });
    }
    if (formsOnly) {
      await until(() => evaluate(() => Boolean(document.querySelector('.mt-form form'))), 'Form did not load');
      if (!standalone) {
        await click('.site-nav-cta');
        await visit('contact');
      }
      assert.ok(await evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Form page overflows horizontally');
      await checkForm({ evaluate, call, click, read, until, height });
      console.log('PASS ' + (standalone ? 'standalone' : 'website') + ' ' + width + 'px: keyboard, inputs, uploads, and submission recovery');
      return;
    }
    await until(() => evaluate(() => Boolean(document.querySelector('#products-title'))), 'The app did not load');
    if (motionOnly) return await checkMotion({ width, height, evaluate, call, click, read, until, visit });
    if (linksOnly) {
      await read();
      const problems = await evaluate(() => {
        const roles = document.querySelector('#open-roles');
        const top = roles.getBoundingClientRect().top;
        const header = document.querySelector('.site-header').getBoundingClientRect().bottom;
        const problems = [];
        if (top < header - 1 || top >= innerHeight) problems.push('a bookmarked Open Roles link did not land on the roles');
        if ([...roles.querySelectorAll('a')].some((link) => !link.href.startsWith('mailto:contactus@theguardiancorp.com?subject='))) {
          problems.push('job applications point to the product demo form');
        }
        return problems;
      });
      assert.deepEqual(problems, [], 'Careers links');
      console.log('PASS ' + width + 'px: open roles deep link and career enquiries');
      return;
    }
    if (layoutOnly) return await auditLayout({ width, height, fontSize, evaluate, click, read, until, call });
    await click('.home-actions a[href="#products"]');
    await visit('products');
    await click('.site-brand');
    await visit('home');
    await checkHeroFold(evaluate, read);
    if (heroOnly) {
      console.log('PASS ' + width + '×' + height + ': full first-screen hero and normal scrolling');
      return;
    }
    const markup = await evaluate(() => ({
      width: innerWidth,
      horizontal: document.documentElement.scrollWidth - innerWidth,
      sections: [...document.querySelectorAll('main > section')].map((section) => section.id),
      logo: document.querySelector('.site-brand img').naturalWidth,
      heroReady: document.querySelector('.home-hero-media picture img').naturalWidth > 0,
      headings: [...document.querySelectorAll('h2, h3')].map((el) => el.textContent.trim()),
    }));
    assert.equal(markup.width, width);
    assert.ok(markup.horizontal <= 0, 'Horizontal overflow');
    assert.deepEqual(markup.sections, ids);
    assert.equal(markup.logo, 1024);
    assert.ok(markup.heroReady, 'The original fallback must be visible when motion is reduced');
    for (const title of ['Project Management', 'Meta-Morphosys', 'Our Core Services']) {
      assert.equal(markup.headings.filter((heading) => heading === title).length, 1, title + ' is missing or repeated');
    }

    if (width < 1024) {
      await click('.site-menu-toggle');
      assert.equal(await evaluate(() => document.querySelector('.site-menu-toggle').ariaExpanded), 'true');
    }
    await click('.site-nav-links a[href="#services"]');
    await visit('services');
    if (width < 1024) {
      assert.equal(await evaluate(() => document.querySelector('.site-menu-toggle').ariaExpanded), 'false');
    }
    await click('[aria-label="Learn more about IT Services"]');
    assert.ok(await evaluate(() => {
      const details = document.querySelector('[aria-label="Learn more about IT Services"]').parentElement;
      return details.open && details.textContent.includes('Custom Software Engineering');
    }));
    assert.ok(await evaluate(() => !!document.querySelector('#products a[href="https://meta.theguardiancorp.com/cockpit"]')));
    await click('.site-brand');
    await visit('home');
    if (width < 1024) await click('.site-menu-toggle');
    await click('.site-nav-links a[href="#contact"]');
    await visit('contact');
    const firstStep = await evaluate(() => {
      const field = document.querySelector('#fullName');
      const bounds = field.getBoundingClientRect();
      document.querySelector('.mt-form .mt-primary-button').click();
      return { fits: bounds.width > 0 && bounds.left >= 0 && bounds.right <= innerWidth,
        blocked: document.activeElement === field && document.querySelector('[data-form-step="1"]').hidden };
    });
    assert.deepEqual(firstStep, { fits: true, blocked: true }, 'Form must fit and retain required-field validation');

    // Run wheel traversal after link checks so pending wheel animation cannot move an anchor.
    await click('.site-brand');
    await visit('home');
    for (const direction of [1, -1]) {
      let position = await read();
      const visited = [position.current];
      for (let i = 0; i < 100 && (direction > 0 ? !position.atEnd : position.y > 0); i++) {
        await call('Input.dispatchMouseEvent', {
          type: 'mouseWheel', x: width / 2, y: 215, deltaX: 0, deltaY: direction * 175,
        });
        position = await read();
        if (position.current !== visited.at(-1)) visited.push(position.current);
      }
      assert.deepEqual(visited, direction === 1 ? ids : [...ids].reverse(), 'Wheel section order');
    }
    console.log('PASS ' + width + 'px: direct links, six unique sections by wheel in both directions, menu, and demo form');
  } catch (error) {
    failed = error;
    throw error;
  } finally {
    await send('Target.closeTarget', { targetId }).catch(error => { if (!failed) throw error; });
  }
}

try {
  await writeFile(file, await makeBrowserPage());
  if (formsOnly) await writeFile(standaloneFile, await makeBrowserPage(join(process.cwd(), 'form', 'external-form')));
  const profile = join(scratch, 'profile');
  child = spawn(browser, [
    '--headless', '--no-first-run', '--no-default-browser-check',
    '--disable-gpu',
    '--disable-background-networking', '--remote-debugging-port=0', '--remote-debugging-address=127.0.0.1',
    '--user-data-dir=' + profile, 'about:blank',
  ], { stdio: 'ignore', windowsHide: true });
  ({ command: send, close: closeBrowserConnection } = await devTools(profile));
  const cases = formsOnly ? [[390, 780, undefined, false], [390, 780, undefined, true], [1440, 440, undefined, true]]
    : motionOnly ? [[320, 568], [390, 844], [1440, 900], [1920, 1080]]
    : linksOnly || entryOnly ? [[390], [1440]]
    : heroOnly ? [[320, 568], [390, 844], [768, 1024], [1024, 600], [1440, 900], [1920, 1080]]
    : layoutOnly ? [[320, 600], [390], [768], [1024], [1100, 760, '150%'], [1100, 760, '200%'], [1440, 440], [1920, 856]]
    : [[320], [390], [768], [1024], [1440]];
  const widthFilter = Number(args.find((arg) => arg.startsWith('--width='))?.slice(8));
  for (const dimensions of cases.filter(([width]) => !widthFilter || width === widthFilter)) {
    try {
      await checkWidth(...dimensions);
    } catch (error) {
      console.error('FAIL ' + dimensions.join(' / ') + ': ' + error.message);
      process.exitCode = 1;
    }
  }
} finally {
  closeBrowserConnection?.();
  if (child && child.exitCode === null) child.kill();
  const resolved = await realpath(scratch);
  assert.equal(dirname(resolved), temp);
  assert.ok(basename(resolved).startsWith(prefix));
  await rm(resolved, { recursive: true, force: true, maxRetries: 6 });
}
