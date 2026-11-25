import React, { useEffect, useRef } from 'react';
import still from '../../assets/glass-emblem.webp';
import compactStill from '../../assets/glass-emblem-compact.webp';
import { emblemPose, inFramePose } from '../../motion/emblemPose.js';

function GlassStill() {
  return (
    <picture>
      <source media="(max-width: 639px)" srcSet={compactStill} />
      <img src={still} width={800} height={800} alt="" decoding="async" loading="lazy" />
    </picture>
  );
}

export function EmblemSlot({ name }) {
  return (
    <div className={'emblem-slot emblem-slot--' + name} data-emblem-slot={name} aria-hidden="true">
      <GlassStill />
    </div>
  );
}

export default function EmblemRun() {
  const layer = useRef(null);
  const figure = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const overlay = layer.current;
    const art = figure.current;
    const surface = canvas.current;
    const main = overlay.parentElement;
    const header = document.querySelector('.site-header');
    const services = main.querySelector('#services');
    const products = main.querySelector('#products');
    const hero = main.querySelector('.home-hero-media');
    const railSlot = services.querySelector('[data-emblem-slot="services"]');
    const slots = [...main.querySelectorAll('[data-emblem-slot]')];
    const desktop = window.matchMedia('(min-width: 1024px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    let frame = 0;
    let timer = 0;
    let mounted = true;
    let pending = false;
    let failed = false;
    let renderer;
    let activeSlot;
    let lastYaw = Infinity;
    let lastRise = Infinity;
    let lastLight = Infinity;
    const suspended = () => reduced.matches || connection?.saveData || document.hidden;

    function hide() {
      overlay.dataset.active = 'false';
      delete main.dataset.emblemMode;
      if (activeSlot) delete activeSlot.dataset.live;
      activeSlot = undefined;
    }

    function enqueue() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function loadRenderer() {
      if (renderer || pending || failed || timer || document.readyState !== 'complete') return;
      timer = window.setTimeout(async () => {
        timer = 0;
        if (!mounted || suspended() || overlay.dataset.active !== 'true') return;
        pending = true;
        try {
          const { makeGlassEmblem } = await import('../../motion/renderGlassEmblem.js');
          if (mounted && !suspended() && overlay.dataset.active === 'true') {
            renderer = makeGlassEmblem(surface, !desktop.matches);
            enqueue();
          }
        } catch (error) {
          overlay.dataset.graphicsStatus = error instanceof Error ? error.name : 'unavailable';
          failed = true; // The same artwork stays visible on devices without WebGL.
        } finally {
          pending = false;
        }
      }, 140);
    }

    function update() {
      frame = 0;
      if (suspended()) {
        lastYaw = Infinity;
        hide();
        return;
      }
      const y = Math.max(window.scrollY, 0);
      const height = window.innerHeight;
      const safeTop = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
      const homeBox = hero.getBoundingClientRect();
      // The Home film or optional emblem owns the opening panel, not the scroll renderer.
      if (homeBox.bottom > safeTop + 1) { hide(); return; }
      const view = Math.max(0, height - safeTop);
      const serviceBox = services.getBoundingClientRect();
      const productBox = products.getBoundingClientRect();
      const pose = emblemPose({
        scrollY: y, viewportHeight: height, headerHeight: safeTop,
        servicesTop: y + serviceBox.top, productsTop: y + productBox.top, productsEnd: y + productBox.bottom,
      });
      let left, top, side, slot, name;
      let { yaw, rise, opacity } = pose;

      if (desktop.matches) {
        if (opacity < .01 || view < 100) { hide(); return; }
        const rail = railSlot.getBoundingClientRect();
        const heroSize = Math.min(homeBox.width * .98, view * .88, 660);
        const railSize = Math.min(rail.width * 1.12, view * .66);
        side = heroSize + (railSize - heroSize) * pose.recede;
        const centerX = rail.right - rail.width / 2 - (side - rail.width) * .28;
        left = centerX - side / 2;
        const centerY = safeTop + view * pose.height;
        top = Math.max(safeTop + 4, Math.min(height - side - 4, centerY - side / 2));
        name = pose.chapter;
      } else {
        let best = -Infinity;
        for (const candidate of slots) {
          const bounds = candidate.getBoundingClientRect();
          const angle = inFramePose(bounds, height, safeTop);
          const visible = Math.min(bounds.bottom, height) - Math.max(bounds.top, safeTop);
          if (angle === null || visible < 16) continue;
          const score = visible - Math.abs((bounds.top + bounds.bottom) / 2 - (safeTop + view * .58)) * .35;
          if (score <= best) continue;
          best = score;
          slot = candidate;
          name = candidate.dataset.emblemSlot;
          side = Math.min(bounds.width, bounds.height);
          left = bounds.left + (bounds.width - side) / 2;
          top = bounds.top + (bounds.height - side) / 2;
          yaw = (name === 'services' ? -.65 : .12) + angle;
          rise = angle * .8;
          opacity = 1;
        }
        if (!slot) { hide(); return; }
      }

      if (activeSlot !== slot) {
        if (activeSlot) delete activeSlot.dataset.live;
        if (slot) slot.dataset.live = 'true';
        activeSlot = slot;
      }
      main.dataset.emblemMode = desktop.matches ? 'rail' : 'frames';
      overlay.dataset.active = 'true';
      overlay.dataset.chapter = name;
      overlay.dataset.yaw = yaw.toFixed(4);
      art.style.setProperty('--art-x', Math.round(left) + 'px');
      art.style.setProperty('--art-y', Math.round(top) + 'px');
      art.style.setProperty('--art-size', Math.round(side) + 'px');
      art.style.setProperty('--art-opacity', opacity.toFixed(3));
      art.style.setProperty('--art-tilt', (yaw * 11 - 4.7).toFixed(2) + 'deg');
      overlay.style.setProperty('--art-mask-top', safeTop + 'px');
      overlay.style.setProperty('--art-mask-bottom', Math.max(0, height - productBox.bottom) + 'px');

      if (renderer && (Math.abs(yaw - lastYaw) > .004 || Math.abs(rise - lastRise) > .003 ||
        Math.abs(pose.light - lastLight) > .004)) {
        try {
          renderer.draw(yaw, rise, pose.light);
          lastYaw = yaw;
          lastRise = rise;
          lastLight = pose.light;
          overlay.dataset.light = pose.light.toFixed(4);
          overlay.dataset.rendered = 'true';
        } catch {
          onLoss();
        }
      }
      loadRenderer();
    }

    function onLoss(event) {
      event?.preventDefault();
      delete overlay.dataset.rendered;
      renderer?.dispose();
      renderer = undefined;
      failed = true;
    }

    const observer = new ResizeObserver(enqueue);
    [hero, services, products, ...slots].forEach(node => observer.observe(node));
    const events = ['scroll', 'resize', 'load', 'pageshow'];
    events.forEach(type => window.addEventListener(type, enqueue, { passive: true }));
    document.addEventListener('visibilitychange', enqueue);
    [desktop, reduced].forEach(query => query.addEventListener('change', enqueue));
    connection?.addEventListener?.('change', enqueue);
    surface.addEventListener('webglcontextlost', onLoss);
    enqueue();
    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      observer.disconnect();
      events.forEach(type => window.removeEventListener(type, enqueue));
      [desktop, reduced].forEach(query => query.removeEventListener('change', enqueue));
      connection?.removeEventListener?.('change', enqueue);
      document.removeEventListener('visibilitychange', enqueue);
      surface.removeEventListener('webglcontextlost', onLoss);
      renderer?.dispose();
      delete overlay.dataset.rendered;
      hide();
    };
  }, []);

  return (
    <div className="emblem-run" ref={layer} data-active="false" aria-hidden="true">
      <div className="emblem-run-figure" ref={figure}>
        <GlassStill />
        <canvas ref={canvas} />
      </div>
    </div>
  );
}
