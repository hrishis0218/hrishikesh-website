# Agent Handbook — Hrishikesh Kamble Personal Website

This file is the durable project memory for AI coding agents and contributors. Read it before making changes and update it whenever a new project convention or verified command is established.

## Project identity

- Repository: `hrishis0218/hrishikesh-website`
- Default branch: `main`
- Framework: Astro 7, static output.
- Hosting: GitHub Pages via `.github/workflows/deploy.yml`.
- Current configured site: `https://hrishis0218.github.io`
- Astro base path: `/hrishikesh-website` (important for all internal links and assets).
- Package manager: npm; lockfile is committed.
- Node engine: >=22.12.0.

## Product and design intent

Personal website combining academic/research work and creative writing. The owner describes the desired identity as: “A researcher, a writer and a curious mind.”

Planned sections:
- Home
- About
- Physics / Research
- Poetry
- Philosophy
- Journal
- Contact

Design direction:
- Editorial, literary, minimalist; warm ivory, charcoal and muted accent colours.
- Fast, lightweight, mobile-first and readable on desktop and phones.
- Avoid heavy graphics, gratuitous animation, visual clutter and unnecessary dependencies.
- The owner is the final design decision-maker. Discuss material changes in information architecture or visual direction before implementing them.

## Existing architecture

- `src/pages/`: Astro route pages.
- `src/components/`: reusable UI components (Header, Footer, PageIntro).
- `src/layouts/Layout.astro`: document shell, SEO metadata, theme bootstrap.
- `src/styles/global.css`: design tokens, global components, page styles, responsive breakpoints.
- `public/`: static assets.
- `.github/workflows/deploy.yml`: GitHub Pages build/deploy.
- `astro.config.mjs`: static output, site URL and base path.

Use `import.meta.env.BASE_URL` for internal route construction. Do not hard-code root-relative links that break on the current GitHub Pages project base. Revisit base configuration when a custom domain is connected.

## Existing conventions and features

- Light/dark theme is already implemented using `document.documentElement.dataset.theme`, CSS custom properties, and localStorage key `hrishikesh-theme`. Preserve the existing behaviour and accessible labels.
- Responsive mobile navigation and a skip-to-content link are present.
- CSS is organised in cascade layers: reset, base, components, pages, utilities.
- Existing CSS variables define colour, typography, spacing and layout tokens. Prefer these over one-off values.
- Reduced-motion preferences are respected in global CSS.
- Current page routes include `/`, `/about/`, `/research/`, `/poetry/`, and `/contact/`.

## Content and typography rules

- Do not invent academic affiliations, titles, publication metadata, project claims, awards, profile URLs, or contact details. Ask for source details or leave a clearly marked placeholder.
- Poetry must support Devanagari Unicode. Use a suitable Devanagari font (preferred family: Noto Serif Devanagari for literary poem text; Noto Sans Devanagari for UI where appropriate) with generous line height and preserved stanza breaks.
- Do not transliterate or alter a poem's language/script unless explicitly requested.
- Keep poems distraction-free and readable. Avoid justified alignment for verse; preserve authored line breaks.
- Philosophy and Journal entries should be easy to add and archive. Prefer Astro content collections or Markdown/MDX if/when that architecture is introduced.

## UI/UX quality checklist — perform for every change

1. Inspect affected components, styles, routes and existing patterns before editing.
2. Check desktop and narrow mobile layouts; avoid horizontal overflow.
3. Check keyboard navigation, visible focus, semantic HTML, labels and contrast.
4. Check light and dark themes for all affected elements.
5. Check hover, focus, active and disabled states where applicable.
6. Check images, fonts, links, route base paths and empty/placeholder states.
7. Respect `prefers-reduced-motion`; interactions must not depend on animation.
8. Avoid regressions to navigation, theme persistence, SEO metadata and footer.
9. Run a production build and inspect the relevant GitHub Actions run after push.
10. Report exactly what was tested and what could not be tested; do not claim visual/browser testing unless it was actually performed.

## Development commands

Run from the repository root:

```bash
npm install
npm run dev
npm run build
npm run preview
```

The previous project workflow notes an optional background dev server:
```bash
astro dev --background
astro dev status
astro dev logs
astro dev stop
```

Do not claim these commands were run unless an execution environment actually ran them.

## GitHub change workflow

- GitHub repository is the source of truth; do not send ZIPs for routine iterations.
- Inspect current file contents and current blob SHA before every file update.
- Prefer small, logically grouped commits with descriptive messages.
- Avoid overwriting user changes; re-fetch before updating if the file may have changed.
- For multi-file updates, update files sequentially when they depend on fresh SHAs; do not update the same path concurrently.
- Push to `main` only for changes intended to publish immediately. Use a feature branch and pull request for risky or broad changes.
- Never edit unrelated repositories (for example the separate Navyug Infra site).
- After a push to `main`, check the matching GitHub Actions workflow run and deployment result.

## Current development state (2026-12-05)

- The repository is an existing Astro site, not a blank starter.
- GitHub Pages workflow exists and the latest observed run (2026-08-04) completed successfully.
- Home page now presents six CSS-drawn book spines linking to About, Physics, Poetry, Philosophy, Journal and Contact. Interior destinations use a reusable two-page reading layout.
- Existing dark mode toggle is present in the shared header and theme implementation. Keep it as the single theme control; its visible label now switches between Dark and Light.
- Owner's new design idea: make the homepage an interactive bookshelf. Books should represent About, Physics/Research, Poetry, Philosophy, Journal and Contact. Clicking a book should open its section. Design the experience to remain light, responsive and accessible; a book-opening transition may be used, but the content must remain normal, crawlable page content with direct URLs/fallback navigation.
- Devanagari poetry typography is a confirmed requirement.
- Philosophy and Journal routes/navigation are now present. Physics is the preferred section name; /research/ remains as a legacy explainer linking to /physics/.

## Change log

Append a dated entry after each meaningful implementation. Include files touched, design/technical decisions, tests performed and known limitations.

### 2026-12-05 — Establish durable project handbook

- Updated `AGENTS.md` with repository identity, Astro architecture, established commands, design direction, Devanagari poetry requirements, UI/UX review checklist, and GitHub change workflow.
- Confirmed the repository is `hrishis0218/hrishikesh-website`, default branch `main`, and GitHub Pages deployment is configured.
- No application source files were changed.
- GitHub Actions workflow was triggered by the documentation commit; its status was still in progress at the time of the check.
- No local production build or visual browser test was performed during this documentation-only change.


### 2026-12-05 — First personal-library implementation

- Replaced the homepage's old hero/diagram/pathway layout with six interactive, responsive book spines.
- Added a brief lift/pull interaction before ordinary navigation; links remain semantic, direct and crawlable.
- Added reusable BookSpread.astro for two-page reading layouts on interior pages; mobile stacks the pages vertically for readability.
- Added Physics, Philosophy and Journal routes; updated About, Poetry and Contact; kept /research/ as a legacy explainer linking to /physics/.
- Updated public branding to Hrishikesh Camble while explaining the official Kamble spelling on About.
- Added the supplied Camble or Kamble origin story to About without inventing additional biographical details.
- Added Noto Serif Devanagari and Noto Sans Devanagari font loading and a language-tagged Devanagari placeholder.
- Updated header/footer navigation and made the existing theme toggle label explicitly show Dark or Light. No duplicate theme control was added.
- Preserved the existing Astro/GitHub Pages setup and BASE_URL-aware internal links.
- Source review covered semantic links, accessible labels, focus styles, reduced-motion fallback, desktop/mobile breakpoints, theme persistence and deployment configuration.
- GitHub Actions run 47522163280 completed successfully: both the Astro production build and GitHub Pages deployment jobs passed.
- A live visual/browser inspection was not performed in this environment; the owner should review the deployed version at desktop and mobile widths and report any visual adjustments.
