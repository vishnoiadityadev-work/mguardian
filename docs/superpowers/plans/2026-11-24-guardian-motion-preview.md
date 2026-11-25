# Guardian Motion Preview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Make a local, scroll-controlled Guardian homepage preview with a single original sequence: concept, delivery, and an illustrated Metamorphosys reveal.

**Architecture:** Render one deterministic isometric scene to silent, frame-seekable MP4s and matching WebP posters in two framings. React keeps the existing headline, links and emblem control above a progressively enhanced sticky track; the track only extends the page after a playable video is ready while the hero is in view.

**Tech Stack:** Existing React/Vite site, Canvas 2D for offline rendering, FFmpeg with H.264, native video seeking, CSS sticky.

**Spec:** User-approved Guardian-first storyline in the conversation. Local preview only; preserve logo, page copy, forms, links and the emblem switch; no fabricated product screen, claims or metrics.

## Global Constraints

- No new runtime dependency, third-party video host, publication, or change to the independent VELA file.
- Use a single 10s master at 24 fps per framing, a 1.5s intro, and three chapters starting at scroll progress 0, .28 and .68.
- Reduced motion or Save-Data gets the poster, no video request and no extended scroll track.
- Tag the final product visual as illustrative and keep the existing Metamorphosys link.
- No Git checkout is available in this workspace; test and compare files locally instead of creating commits or pushing.

## Review Focus

- Late asset load cannot add length above a visitor already reading a different section.
- Rapid reverse scrolling must select the latest desired frame after a pending seek.
- Site navigation, skip and replay must remain operable at 320/390px.
- Video unavailable, reduced motion and saving data must keep the normal page usable.
- Layout checks must exercise both the static and animated experience.

### Task 1: Motion timing and deliverable media

**Files:** src/motion/filmTimeline.js, tests/guardian-motion.test.js, scripts/guardian-motion-scene.mjs, scripts/render-guardian-motion.mjs, src/assets/guardian-motion/.

**Interfaces:** motionPosition(offset, travel, duration) produces progress, time and chapter. filmVariant(options) returns desktop, mobile or null. The offline scene draws one deterministic frame for a supplied time and framing; both outputs consume the same durations.

- [x] Verify focused tests fail with the timeline and media missing.
- [x] Implement timeline and eligibility; render the same scene to desktop and mobile video/poster files.
- [x] Verify frame range, reversibility, media container and size using tests and an FFmpeg probe.

### Task 2: Homepage integration and review

**Files:** src/motion/useHeroFilm.js, src/components/sections/HeroUI.jsx, src/styles/hero-motion.css, tests/page-browser-check.mjs.

**Interfaces:** HeroUI supplies refs and existing showEmblem state; useHeroFilm provides source, active, chapter and replay. Embedded QA exercises the actual encoded MP4s.

- [x] Add a browser check for chapter switching both ways, replay, skip, navigation and reduced-motion fallback.
- [x] Mount poster and film behind the unchanged copy; preserve emblem, add keyboard-operable replay/skip, size the track only on playable home.
- [x] Run the project tests, browser motion/hero/navigation checks, and a local production build.
- [x] Compare the untouched logo and sections, review poster frames, and package the offline preview with source and assets. Do not publish.
