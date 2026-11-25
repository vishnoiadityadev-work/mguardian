# React + Vite

## Guardian blueprint motion preview

Open `OPEN_GUARDIAN_VENGEANCE_PREVIEW.html` in Chrome or Edge to view the site offline, without a server or installation. This review copy does not submit live forms. To generate it from source, run `npm ci` and `node scripts/package-guardian-preview.mjs OPEN_GUARDIAN_VENGEANCE_PREVIEW.html`.

**Home** opens with the original purple-and-teal blueprint film. Scroll to reveal the delivery layers and the Metamorphosys workflow, then continue into the full-width content. Blueprint lines draw and reverse along the rest of the page as you scroll, with no separate graphic column. Site content and the header logo are unchanged.

Use **Replay** to restart the intro or **Skip motion** to go straight to the company story. Reduced-motion and data-saving visitors get a static blueprint poster without downloading the film. Run `node tests/page-browser-check.mjs --motion-only` to verify playback, full-width layout, wheel scrolling in both directions, controls, and the static fallback.

The studio lighting uses the radial mask from VengeanceUI's [Scroll Dissolve Reveal](https://www.vengenceui.com/components/scroll-dissolve-reveal), adapted to the same canvas and existing section boundaries. Upstream revision: `ca561b522e990c29521c243b77dc6649e8666e8d`. The MIT notice is in `public/LICENSE-vengeanceui.txt` and in the offline page.

## Guardian site checks

- From this directory, run `npm test` for the build, layout, and submission-client checks.
- With Edge installed, run `node tests/page-browser-check.mjs` for desktop and mobile navigation. Use `--entry-only` to check that entry and reload show the hero even with a main navigation fragment in the URL. Use `--links-only` for dedicated bookmarks such as `#open-roles`, or `--hero-only`, `--layout-only`, or `--forms-only` for the other flows. You can pass a Chromium executable as the first argument.
- The standalone form is in `form/external-form`. Run `npm run build` from that directory to build it separately. Its default bundled asset paths work at a domain root or in a subfolder.

The browser form tests use synthetic data and a simulated endpoint. They do not contact the live intake service.

**Before public deployment:** Both frontends still support the legacy direct-submit API. Vite puts `VITE_*` values used by the client into the browser bundle, so the current form token cannot be treated as a private credential. Move authentication behind a server-side submission endpoint, update the forms to use that endpoint, and rotate any token already deployed in a browser bundle. Do not distribute local `.env` files or credential-bearing builds.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
