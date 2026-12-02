# Chess Quest 3D Website Agent Guide

## Project overview

This repository is the public Chess Quest 3D marketing site for `chessquest.anvik.studio`. It is a static GitHub Pages site with no build step or package manager.

- `index.html` contains the landing page, metadata, JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`), and CTA links.
- `privacy_policy.html` contains the family-focused Privacy Policy effective `2026-12-02`.
- `oss/index.html` contains the GPLv3 source offer, third-party notices, and links to the vendored Stockfish 11 source (`oss/stockfish-11/` and `oss/stockfish-11.tar.gz`).
- `css/site.css` contains the responsive Midnight Indigo / Cream / Sunburst design system.
- `js/site.js` owns the mobile navigation toggle, tablet screenshot viewer, hero video toggle, and footer year.
- `assets/fonts/` contains self-hosted Fredoka and Nunito WOFF2 fonts with their OFL license files.
- `assets/images/`, `assets/screenshots/`, and `assets/videos/` contain the app icon (`app-icon.svg` and `app-icon.png`), Google Play icon, OG image (`og-image.png`), piece-set renders, optimized WebP + PNG tablet-landscape screenshots, and the muted looping hero video (`hero-board.mp4`).
- `llms.txt` contains the public AI-readable site guide.

## Local development

Start a static server from the repository root:

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`. Stop the server with `Ctrl+C`.

## Validation

Run these checks after changes:

```bash
node --check js/site.js
git diff --check
```

Also verify in headless Chromium:

- Desktop (`1440x900`) and mobile (`390x844`) layouts have no document-level horizontal overflow.
- Zero console errors and zero broken images or links (internal links return HTTP 200).
- JSON-LD scripts parse cleanly and all HTML `id` attributes are unique.
- Total repository weight (excluding `.git`) stays reasonable (under ~8 MB).

## Product and content rules

- Sell what the player gets, never how the app was made. Do not mention `procedural`, `Blender`, `three.js`, or `Stockfish` in marketing copy (`index.html`, `llms.txt`). Stockfish belongs only on `/oss/`.
- Keep the CTA wording as `Get Chess Quest 3D on Google Play` and link to `https://play.google.com/store/apps/details?id=studio.anvik.chessquest`.
- Never claim "can't go online", "no internet permission", or "100% offline data". The game works offline (engine, puzzles, and progress stay on the device), while kid-safe Firebase Analytics and Crashlytics can be turned off in Settings ("Share anonymous usage data").
- Never claim features that do not exist, or unverified ratings, download counts, awards, or "teacher approved".
- Do not add accounts, ads, tracking scripts, or third-party font/CDN requests.

## Coding conventions

- Prefer small, clean, reusable CSS/JS helpers without build tooling.
- Use semantic HTML, visible focus states, and `prefers-reduced-motion` support.
- Preserve sentence-case typography using self-hosted Fredoka and Nunito.
- Keep `CNAME` (`chessquest.anvik.studio`) and `.nojekyll` intact.

## Deployment

Pushes to `main` are deployed by `.github/workflows/deploy.yml` using the repository root as the GitHub Pages artifact.
