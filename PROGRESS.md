# Progress

Running log for the portfolio rebuild (Vite + React SPA → static Astro), deployed at rajeevkrishna.pages.dev. Newest entries on top.

## Status

| Area | State |
| --- | --- |
| Astro + Tailwind v4 scaffold | Done |
| Supply-chain hardening (`.npmrc`, pinned deps, audit) | Done |
| Home page: hero, Now, work, experience, contact | Done; projects + Now are placeholders |
| Project detail pages `/projects/<slug>/` | Done, dummy content |
| Appearance toggle (light/dark, animated) | Done |
| Motion system (entrance, hover, page transitions) | Done |
| Visual theme: graph paper, pixel sky, stickers, tape cards | Done |
| Fonts: Bricolage Grotesque, Geist, Geist Mono, Instrument Serif (self-hosted) | Done |
| SEO: meta, OG/Twitter, JSON-LD, sitemap, robots, llms.txt, OG image, icons | Done |
| Security headers + strict CSP (`public/_headers`) | Done |
| Real project content + "Now" text + trait stickers | Waiting on Rajeev |
| Confirm generalised job titles in `src/site.ts` | Waiting on Rajeev |
| Project rules `.md` file | Waiting on Rajeev |
| `/gallery`, `/clicks`, `/machine` | Todo |
| GitHub contribution graph (build-time fetch) | Todo |
| Deploy to Cloudflare Pages | Todo |

## Log

### 2026-12-22: Fix Cloudflare Pages build (EBADENGINE)
- Cloudflare's build image ships npm 10.9.2 (Node 24.22.1). `engines.npm >=11.10.0` plus `engine-strict=true` made `npm clean-install` fail with EBADENGINE.
- Lowered `engines.npm` to `>=10.9.0` (package.json + lockfile root). Node stays `>=22.12.0`.
- Safe because CI only runs `npm ci` from the lockfile: exact versions, integrity-checked, install scripts still off. `min-release-age` only matters when adding or updating packages; do that locally with npm 11.10+ (noted in README).

### 2026-12-22: Wider hero, new site address
- Removed every mention of radzhiv.dev. The site address is now **https://rajeevkrishna.pages.dev** (astro.config `site`, `site.url`, robots.txt, docs). It will be a new Cloudflare Pages project built from this repo, not the old radzhivkrishna project, which builds from the infected repo.
  - The "radzhiv.dev (v1)" credit became "My first portfolio", with no link to the old deployment.
  - `alternateName` no longer lists the domain.
  - `og.png` re-rendered with the new address.
- Hero headline is wider:
  - Dropped `text-balance`, which was shortening every line, in favour of `text-pretty`.
  - It now extends right past the text column on large screens (`lg:-mr-20`, `xl:-mr-40`) and grows to 3.8–4rem.
  - Four full lines at 1024 and 1440 px, with 0 px horizontal overflow at both.
- Malware check re-run: clean (see checklist).

### 2026-12-22: Engineer hero, bento work, Gear + Credits
- **Hero** rewritten in the reference's serif-meets-sans style: "I'm Rajeev. An engineer who brings *clarity to fuzzy problems*, works across *product, data and code*, and *ships what matters.*"
  - Each word rises in turn (`.words`). Punctuation rides with the previous word, so lines never start with a comma.
  - `site.role` is now "Engineer" (description, JSON-LD and OG image follow). The "software engineer" keyword is kept for search.
- `public/og.png` re-rendered with "Engineer".
- **Now**: Building = PaperCue; Curious = new tech (AI agents, MCP, local models).
- **Selected work** is a bento grid (`BentoCard.astro`, cycles big 4×2 / tall 2×2 / wide 3×1 on a 6-col grid). Icon stickers straighten on hover, with an accent wash on the dotted panel. `CaseCard.astro` deleted.
- **Gear** section (`site.gear` + hand-drawn `GearIcon.astro`): MacBook Air M2, Galaxy S24 Ultra, Samsung Essential S3 24", AirPods (3rd gen). Icons wiggle on hover.
- **Credits** section (`site.credits`): Kathyaini Chirrareddigari (design inspiration), Wall of Portfolios, my first portfolio, llms.txt, the font authors, Astro & Tailwind.
- Side nav now covers Now, Work, Experience, Gear, Contact, Credits. Gear + credits are also in /llms-full.txt and /portfolio.json.
- Checks: no risky APIs, no loader markers, no unexpected root files, scripts are plain `astro …`, no long-whitespace hiding, 0 inline styles/scripts, no external scripts, npm audit 0, 214 signatures verified. No dependency changes.

### 2026-12-22: Floating mode switch, project icons, expandable experience
- **SECURITY: github.com/radzhiv25/paper-generator is also infected.** `frontend/init` is 17,238 chars, identical in size to the old portfolio's. It's the same Ethereum-RPC loader (eval, child_process, `node -i`) and runs via `"dev": "node init && vite"` / `"build": "node init && tsc -b && vite build"`. `frontend/vite.config.ts` is clean. Read remotely only. The same loader in two repos suggests the account or a machine that pushes to it is compromised.
- Projects:
  - Removed the 3 Appwrite projects (Finboard, CodeCache, StackMeme).
  - Added **PaperCue** (paper-generator), featured #2, from its README. **No Source link** until the repo is cleaned; no live URL exists.
  - Featured is now Shrtnr, PaperCue, PennWise, NewsX; 17 projects total.
- New `icon` field + `ProjectIcon.astro`: 17 hand-drawn line icons, no icon library. Shown as sticker tiles on featured cards, archive cards and project headers; unknown names fall back to the first letter.
- "View case study" → "Read more".
- The Human/Machine switch is now a **floating pill at the bottom centre** (like the old site):
  - Sticker style with an ink thumb. It slides up on the first page of a visit only (`data-nav`, set by `theme-init.js` via sessionStorage).
  - It has its own view-transition name, so it stays put while pages change. An "M" key hint shows on desktop.
  - The footer got bottom padding so it never covers content.
- Side-nav scroll-spy rewritten: the last section whose top passed 30% of the viewport wins, and the last section wins at page bottom. Clicking a link highlights it immediately. This fixes Contact and Now never lighting up.
- Now: Building (Campusbite) and Learning (dependable LLM features, from PaperCue) filled from project facts. Curious is still a placeholder.
- Experience: each role has a native `<details>` "Read more" (works with no JS and from the keyboard), one open at a time.
  - Height animates via `::details-content` + `interpolate-size` (Chrome/Edge 131+; others open instantly).
  - Highlights cascade in; the +/− icon morphs; stack shows as stickers.
- `robots.txt` now points to llms.txt, llms-full.txt and portfolio.json.
- Checks: 20 pages; 0 inline styles; no external scripts; npm audit 0; no dependency changes.

### 2026-12-22: Machine view + real projects from the old repo
- **SECURITY: the old repo github.com/radzhiv25/radzhivkrishna is compromised.**
  - `init` (run by `npm run dev` and `npm run build` via `node init && vite`) and `vite.config.js` each end with an obfuscated loader hidden after a long run of spaces.
  - The loader reads Ethereum JSON-RPC to find a transaction holding C2 IPs, downloads code, runs it with `eval`, and spawns a hidden detached `node -i`.
  - Last commit touching `init`: 9db8234 ("fix: add missing FaSquareArrowUpRight import…", Sep 4 2026), whose message is unrelated to the change.
  - It was read remotely only. Nothing was cloned, downloaded or run.
  - This machine: no loader markers anywhere under ~/Development, no `init` files, no hidden `node -i` process.
- **Human ⇄ Machine switch** (`ModeSwitch.astro`) in the header on every page.
  - Two real links (crawlable, work without JS), styled as a sticker-style segmented control.
  - The thumb has `view-transition-name`, so it morphs across pages. It moves on click before navigation, and the M key toggles views.
  - Like the old site, it remembers the page you left (sessionStorage), so Human returns there. Only same-origin paths are accepted.
- **Machine outputs**, all generated from the same data as the human site (`src/lib/machine.ts`):
  - `/llms.txt` (index), `/llms-full.txt` (everything incl. case studies, experience highlights), `/portfolio.json`
  - `/machine/` page: endpoint list, a tabbed Markdown/JSON viewer with build-time syntax highlighting, line numbers, a "printing" reveal, a caret, Copy and Raw.
  - `<link rel="alternate">` tags for Markdown and JSON in every page head.
- **Projects:** the 4 dummy entries were replaced with the 19 from the old repo's `src/projectData.js`, transcribed as data only.
  - Same names, descriptions, skills, links and featured flags. Slug `Med Inc` became `med-inc`.
  - Categories reworded for the generalist positioning: Frontend → Web app, UI/UX → Product design, Micro Interactions → Interaction design, ML/AI → Machine learning.
  - Case-study bodies are short Overview + What I built sections based on the old summaries.
  - Schema: `year` is now optional (Med Inc, Amazon Product Roaster and Campusbite have none). New `wip` flag; Campusbite shows "In progress".
- **Experience:** 6 roles (added JoinDevOps, Freelance, Impetus), month-level dates, and `stack` and `highlights` (verbatim bullets) per role. The timeline shows summary + stack; the machine view shows everything. The top three titles are still generalised and await confirmation.
- `knowsAbout` gained the real stack (PostgreSQL, Redis, Supabase, Appwrite, Python, TensorFlow, Figma…).
- Checks: 22 pages build; 0 inline styles/scripts; no external scripts; npm audit 0; no dependency changes.

### 2026-12-22: Content brief
- Added `docs/CONTENT-CONTEXT.md`: a self-contained brief to paste into a personal Claude chat. It covers positioning, the section-to-field map, current placeholder content, interview questions and a strict `CONTENT.md` output template with character limits. The returned `CONTENT.md` maps 1:1 onto `src/site.ts` and `src/content/projects/*.md`.
- `docs/` sits outside `src/`, so it isn't part of the built site.

### 2026-12-22: Static header + back-to-top
- The header no longer sticks: removed `sticky` and the scroll-frost effect (`.header-scroll` / `header-frost`). `scroll-padding-top` dropped from 5rem to 2rem. The header now has `id="top"`.
- New `BackToTop.astro`, styled as a sticker to match the "R" monogram: card fill, ink border, accent offset shadow, a −3° tilt that straightens on hover, and an arrow that nudges up.
  - It's a real `<a href="#top">`, so it works without JS.
  - An IntersectionObserver on the header shows it once the header scrolls away. Click scrolls smoothly (instantly under reduced motion) and moves focus to the home link.
  - `theme-init.js` now adds an `html.js` class, so the button is hidden only when JS can bring it back.
  - A reading-progress hairline along its bottom edge, scroll-driven in CSS. Two gotchas:
    1. lightningcss folds `animation-timeline` into the `animation` shorthand, which browsers reject. Keep it in a separate, more specific rule.
    2. `overflow:hidden` makes the button the nearest scroller, so use `scroll(root)`.
- CSP still clean: the script ships as an external `/_astro` module, with no inline styles or scripts. No dependency changes.

### 2026-12-22: Translucent sky
- The graph-paper grid moved from the `body` background to a `body::before` overlay that sits above the sky band, so the grid lines now show through the sky the way they do on the reference site.
- The pixel-dither squares are now 70% paper over transparent instead of solid paper, so the sky tint shows through them.
- Checked in both themes. No dependency changes.

### 2026-12-22: Malware audit + cleanup
- Full audit:
  - 0 vulnerabilities; 214/214 registry signatures verified (93 with build provenance); all tarballs from registry.npmjs.org with integrity hashes.
  - No install scripts ran (only `fsevents` asks for one, and it was blocked); no npm-worm artifacts; no rogue workflows.
  - Native binaries are only known build tools; our own code makes no network calls and has no eval.
- Removed: unused `--ease-in-out-quart` token, unused `--color-accent-soft` mapping, unused `Site` type export, the generated `repomix-output.xml`, and the scratch files (reference-site HTML, screenshots).
- Kept on purpose: `@tailwindcss/oxide-wasm32-wasi` (Tailwind's official fallback, unused on Mac; `npm ci` would reinstall it anyway) and `satteri` (Astro's Markdown engine, renders the project pages).

### 2026-12-22: Generalist redesign + SEO
- **Positioning:** generalist software engineer for software, product and analyst roles. `src/site.ts` holds the new intro, about, traits, Now items, `knowsAbout` and keywords. Frontend wording removed.
  - Experience titles were generalised (e.g. Frontend Developer → Software Engineer). Rajeev needs to confirm them (see the NOTE in `site.ts`).
- **Visual theme** (inspired by kathyainicreddy.com, own palette: paper, ink and teal accent):
  - Graph-paper body background (CSS gradients, 24px grid).
  - Sky band: gradient plus a generated pixel-dither mask (`public/pixel-dither.svg`) that drifts slowly and fades into the grid.
  - Sticker chips: tilted, with a hard accent shadow; they straighten and lift on hover.
  - "Paper" cards with a tape strip; featured case-study cards plus a "More work" archive grid.
  - Mono section labels with a diamond and a hairline rule; experience timeline with diamond markers.
  - Time-of-day greeting; letter-by-letter rise on the hero name; scroll-spy side nav (xl screens).
  - Header frosts on scroll via a CSS scroll-driven animation (no JS).
- **Fonts:** self-hosted latin WOFF2 in `public/fonts/` (148 KB total, SIL OFL; see its LICENSE.md), and the 3 above-the-fold fonts are preloaded. The Astro Fonts API was skipped because it injects an inline `<style>`, which would break the strict CSP.
- **Content schema:** projects gained `tagline`, `year`, `cover` (optimised image), `coverAlt`; `featured` splits case studies from the archive.
- **SEO:**
  - Per-page title, description, canonical (omitted on 404), robots (`noindex` on 404), author and keywords.
  - Full Open Graph and Twitter cards, plus `public/og.png` (1200×630, rendered from the site's own fonts and textures).
  - JSON-LD `@graph`: Person + WebSite on every page; ProfilePage + ItemList on home; CreativeWork + BreadcrumbList on project pages.
  - Sitemap, `robots.txt`, `/llms.txt` (generated from content), web manifest, apple-touch and 32px icons.
  - Accessibility helps SEO too: a single h1 per page (screen-reader text "Rajeev Krishna, Software Engineer"), skip link, aria-current in the side nav.
- **Page weight (home, gzipped):** HTML 5 KB, CSS 7 KB, JS 1.6 KB (toggle + greeting + scroll-spy + theme-init), fonts 148 KB (cached a year).
- **Verified:** build OK; 0 inline styles/scripts (CSP intact); JSON-LD parses; desktop, mobile (375px), light, dark and reduced-motion screenshots checked; `npm audit` 0 vulnerabilities; 214 signatures verified; no new npm packages.

### 2026-12-22: Motion + appearance toggle
- Replaced the old projects with 4 placeholder entries (`src/content/projects/project-1..4.md`).
- **Appearance toggle** (`src/components/ThemeToggle.astro`):
  - Follows the OS setting until the user picks a theme; the choice is saved in `localStorage`.
  - `/public/theme-init.js` runs before first paint, so the page never flashes the wrong theme.
  - The new theme spreads out from the click point as a circle (View Transitions API); the sun/moon icon rotates and scales with a spring curve.
  - Browsers without View Transitions, and users with reduced motion, get an instant switch.
- **Motion tokens** in `src/styles/global.css`: `ease-out-quart`, `ease-out-expo`, `ease-in-out-quart`, `ease-spring`.
- **Micro-interactions:**
  - Staggered blur-and-fade entrance (`.stagger`).
  - Nav and contact underlines draw in on hover (`.link-draw`).
  - Project cards lift on hover, and an arrow slides in.
  - Pressed buttons scale down slightly; the Back arrow nudges left on hover.
  - "Open to opportunities" dot pulses.
- **Page transitions:** native cross-document view transitions (`@view-transition`), with zero JS.
- Everything respects `prefers-reduced-motion`.
- **CSP stays strict:** Astro is set to never inline scripts or styles (`assetsInlineLimit: 0`, `inlineStylesheets: 'never'`), and the staggered delays use `nth-child` instead of inline style attributes.
- Client JS shipped: `theme-init.js` (0.4 KB) + toggle module (1.1 KB). No new npm packages.
- Verified: build passes, `npm audit` reports 0 vulnerabilities, signatures verified, light/dark/project pages checked in headless Chrome.

### 2026-12-22: Scaffold
- Astro 7.5.1, `@astrojs/sitemap`, `tailwindcss` + `@tailwindcss/vite` 4.3.5 (exact pins).
- `.npmrc`: `ignore-scripts`, `min-release-age=7`, `save-exact`, `engine-strict`.
- `overrides.css-what = 8.1.0` to patch GHSA-4x64-245j-54h4 (pulled in by Astro → svgo).
- Content collection for projects, SEO layout (OG, Twitter, JSON-LD), sitemap, robots, 404.
- `npm run security` (audit + signatures) and `npm run pack:repo` (repomix@1.19.0, pinned).

## Design references
- kathyainicreddy.com (via wallofportfolios.in), reviewed 2026-12-22. Hand-built single page with GSAP and canvas. Ideas noted: graph-paper background, time-aware greeting, mono labels + display headings, tilted "sticker" tags with hard offset shadows, "Now" section, scroll-spy side nav, case-study cards with tape detail, archive grid, pixel-art accents. **Inspiration only, don't copy its look.** Its cost: 1.6 MB HTML and ~20 Google Fonts.

## Security checklist (run on every dependency change)
1. `npm install <pkg>`: `.npmrc` enforces exact pins, no install scripts, and a 7-day release age.
2. `npm run security` → 0 vulnerabilities, all signatures verified.
3. Review the `package-lock.json` diff: no unexpected packages, no non-npmjs `resolved` URLs.
4. `grep -rnE "eval\(|new Function|innerHTML|document\.write" src public` → no hits.
5. Record the change in this file.
