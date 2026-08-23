---
name: testing-portfolio-page
description: How to run and browser-test the static portfolio page (Index.html + script.js ES module) in this repo
---

# Testing the portfolio page

- The site is a single static page: `Index.html` (capital I) + `script.js` loaded as `<script type="module">`.
- Because it's an ES module, opening via `file://` fails with CORS — always serve it: `python3 -m http.server 8000` (or `npx serve`) in the repo root, then browse to `http://localhost:8000/Index.html` (must include `Index.html` explicitly; there is no lowercase index).
- Unit tests: `npm install` then `npm test` (Vitest + jsdom); coverage via `npm run test:coverage`.
- Key UI behaviors to verify after JS changes: nav buttons (Home/About/Work/Contact) toggle `section.active` and `.nav-btn.active`; About renders 6 skill bars (92/90/88/85/84/86%); Work renders All/Prompts/Content filters and 6 project cards (3 prompt, 3 content); Contact renders 3 items; hero "View my portfolio →" jumps to Work.
- Handlers are attached to `window` in `script.js` for the inline `onclick` attributes — if the module fails to load, all buttons silently do nothing, so check the browser console first.
- The Tabler icons CSS comes from a CDN; the page may render blank for a few seconds while it loads.

## Devin Secrets Needed
None — everything runs locally with no credentials.
