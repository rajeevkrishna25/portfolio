# Portfolio

Minimal portfolio built with [Astro](https://astro.build) and Tailwind CSS v4. Static output, zero client JavaScript by default, deployed on Cloudflare Pages.

## Commands

| Command            | What it does                                  |
| ------------------ | --------------------------------------------- |
| `npm ci`           | Install exactly what's in `package-lock.json` |
| `npm run dev`      | Dev server at http://localhost:4321           |
| `npm run build`    | Build static site into `dist/`                |
| `npm run preview`  | Serve the built site locally                  |
| `npm run security` | `npm audit` + registry signature check        |
| `npm run pack:repo`| Pack the repo into `repomix-output.xml` for AI context (pinned repomix version, output is git-ignored) |

## Structure

```
src/
  site.ts                 profile data: intro, traits, Now, experience, links, SEO keywords
  content.config.ts       projects collection schema
  content/projects/*.md   one file per project → /projects/<slug>/
  layouts/Base.astro      HTML shell + SEO / Open Graph / JSON-LD
  components/             Header, Footer, ThemeToggle, Greeting, SideNav, SectionLabel, CaseCard, ArchiveCard
  pages/                  index, projects/[slug], 404, llms.txt
  styles/global.css       design tokens (colors, fonts, easing), background, stickers, tape, motion
public/
  _headers                Cloudflare Pages security headers (strict CSP)
  fonts/                  self-hosted WOFF2 (SIL OFL)
  og.png                  1200×630 social preview
  pixel-dither.svg        mask for the pixel sky band
```

Add a project: create `src/content/projects/<slug>.md` with the frontmatter fields from `content.config.ts`. `featured: true` makes it a big case-study card; otherwise it goes in "More work". For a cover image, put it next to the `.md` and set `cover: ./image.png` + `coverAlt`.

CSP rule: never add inline `<script>`/`<style>` or `style=""` attributes. Put scripts in component `<script>` tags (Astro bundles them to files) and styles in classes.

## Supply-chain rules

Enforced by `.npmrc`:

- `ignore-scripts=true`: dependency install scripts never run.
- `min-release-age=7`: no version younger than 7 days gets installed. Needs **npm 11.10+**: use it whenever you add or update a package. `engines` only asks for npm 10.9+ so Cloudflare Pages (npm 10.9.2) can run `npm ci`, which installs the exact lockfile and never resolves new versions.
- `save-exact=true`: exact versions only; `package-lock.json` is committed.

When adding a dependency:

1. Prefer official / first-party packages (`astro`, `@astrojs/*`, `tailwindcss`). Check the npm page for download counts, maintainers, and a linked repo.
2. Install with `npm install <pkg>`, never `npm i <pkg>@latest --ignore-scripts=false`.
3. Run `npm run security` and review the `package-lock.json` diff before committing.
4. Use `npm ci` (not `npm install`) in CI and on fresh clones.
5. Transitive fixes go in `overrides` in `package.json` (currently `css-what` for GHSA-4x64-245j-54h4).
