# Agent Handbook — Hrishikesh Kamble Personal Website

This file is the durable project memory for AI coding agents and contributors. Read it before making changes and update it whenever a new project convention or verified command is established.

## Project identity

- Repository: `hrishis0218/hrishikesh-website`
- Default branch: `main`
- Framework: Astro 7, static output.
- Hosting: GitHub Pages via `.github/workflows/deploy.yml`.
- Configured site: `https://hrishis0218.github.io`
- Astro base path: `/hrishikesh-website`.
- Package manager: npm; lockfile is committed.
- Node engine: >=22.12.0.

## Product and design intent

Personal website combining academic/research work and creative writing. The owner describes the desired identity as: “A researcher, a writer and a curious mind.”

Planned sections: Home, About, Physics / Research, Poetry, Philosophy and Contact. Philosophy doubles as the personal journal.

Design direction: expressive editorial identity rather than a monochrome book template. Use a confident palette (teal, coral, saffron, plum, lavender, sky blue), original photographs supplied by the owner, and distinct visual languages for physics, poetry and philosophy. Put signature content and navigation high on each page; avoid oversized name-only intros, long preambles, repetitive text-only layouts, generic media blocks and speculative scientific illustrations. Keep typography literary and readable, preserve Devanagari/Urdu script fidelity and stanza structure, support RTL, remain responsive and accessible, and respect reduced-motion preferences. The owner is the final design decision-maker.

## Existing architecture

- `src/pages/`: Astro routes.
- `src/components/`: reusable UI components (Header, Footer, PageIntro, BookSpread).
- `src/layouts/Layout.astro`: document shell, SEO metadata, theme bootstrap.
- `src/styles/global.css`: design tokens and global styles.
- `src/styles/content.css`: content-specific presentation for academic profiles, media galleries and Markdown entries.
- `src/content.config.ts`: Astro content collection schemas and loaders.
- `src/content/poems/`, `src/content/philosophy/`: Markdown writing archives.
- `public/images/`: optimized website photographs.
- `public/files/`: downloadable documents.
- `.github/workflows/deploy.yml`: GitHub Pages build/deploy.
- `astro.config.mjs`: static output, site URL and base path.

Use `import.meta.env.BASE_URL` for internal route construction and public assets. Do not hard-code root-relative links that break on the current GitHub Pages project base.

## Existing conventions and features

- Light/dark theme uses `document.documentElement.dataset.theme`, CSS custom properties, and localStorage key `hrishikesh-theme`. Preserve behaviour and accessible labels.
- Responsive mobile navigation and a skip-to-content link are present.
- CSS is organised in cascade layers: reset, base, components, pages, utilities.
- Reduced-motion preferences are respected.
- Routes include Home, About, Physics, Poetry, Philosophy, Contact and the legacy `/research/` route. The former `/journal/` path redirects to Philosophy.
- The homepage uses a photo-led identity collage and five colourful section-cover links visible near the top, plus a visible Instagram invitation. Some older sections may still use the reusable two-page reading layout; redesign pages when the owner requests a stronger visual identity.
- Keep the books as ordinary semantic links; direct URLs and crawlable content are important.
- Devanagari poetry typography is supported with Noto Serif Devanagari; Noto Nastaliq Urdu is loaded for Urdu/Arabic script where appropriate. Preserve original lines, stanzas and right-to-left direction.

## Content and factuality rules

- Do not invent academic affiliations, titles, publication metadata, project claims, awards, profile URLs or contact details. Use the supplied academic CV as the source of truth unless the owner supplies an update.
- Public-facing name: Hrishi Camble. Keep the official name Hrishikesh Kamble only on Physics and inside the About name-origin anecdote. Academic source metadata (publication author strings, institutional account identifiers, email address) must remain as supplied where needed.
- Do not publish a phone number unless the owner explicitly requests it. Email and online academic profile URLs from the supplied CV are used on Contact and Physics.
- Poetry must support Devanagari Unicode. Do not transliterate or alter the poem's language/script unless requested.
- Keep poems distraction-free and readable. Avoid justified alignment; preserve authored line breaks and stanza breaks.
- The CV states PhD thesis submitted, with defence expected February–March 2027. Do not silently change this status.
- Videos supplied by the owner are embedded on Poetry. Only label a video with a confirmed title; unknown titles should use a neutral label.

## Adding writing

- Use Astro content collections for poems and philosophy reflections.
- One Markdown file per item, in its matching `src/content/` folder.
- Every item requires `title` and `date`; `originalTitle`, `description`, `contentNote`, `language`, `script`, `tags` and `draft` are optional (draft defaults to false).
- Philosophy is the personal journal: travel notes, life experiences, relationship reflections, essays and questions all belong in `src/content/philosophy/`.
- Poems also use `language` (defaults to `en`), `script` (Latin, Devanagari, Arabic or Other) and `form` (sher, ghazal or kavita; defaults to kavita).
- Set `draft: true` to keep content out of the public build.
- For poems, use Markdown hard line breaks (two spaces at the end of each verse line) and blank lines between stanzas.
- See `CONTENT_GUIDE.md` for the step-by-step GitHub editing guide and examples.

## UI/UX quality checklist — every change

1. Inspect affected components, styles, routes and existing patterns before editing.
2. Check desktop and narrow mobile layouts; avoid horizontal overflow.
3. Check keyboard navigation, visible focus, semantic HTML, labels and contrast.
4. Check light and dark themes for all affected elements.
5. Check hover, focus and active states where applicable.
6. Check images, fonts, links, route base paths and empty/placeholder states. Preserve owner photos' native aspect ratios, never crop or stretch them, and avoid upscaling small originals.
7. Respect `prefers-reduced-motion`; interactions must not depend on animation.
8. Avoid regressions to navigation, theme persistence, SEO metadata and footer.
9. Run a production build and inspect the relevant GitHub Actions run after push.
10. Report exactly what was tested and what could not be tested; do not claim visual/browser testing unless it happened.

## Development commands

Run from the repository root:

```bash
npm install
npm run dev
npm run build
npm run preview
```

Do not claim these commands were run unless an execution environment actually ran them.

## GitHub change workflow

- GitHub repository is the source of truth; do not send ZIPs for routine iterations.
- Inspect current file contents and current blob SHA before every file update.
- Prefer small, logically grouped commits with descriptive messages.
- Avoid overwriting user changes; re-fetch before updating if the file may have changed.
- For multi-file updates, stage a Git tree and create one atomic commit where practical.
- Push to `main` only for changes intended to publish immediately.
- Never edit unrelated repositories (for example the separate Navyug Infra site).
- After a push to `main`, check the matching GitHub Actions workflow run and deployment result.

## Current development state (2026-12-05)

- The photo-led homepage and interior reading components are implemented.
- Physics is presented as a visual research portfolio: animated thin-film schematic, three research themes, one featured paper, methods, project status and academic profile links. Full career history is reserved for the downloadable CV.
- Academic profile details and links have been transcribed from the supplied two-page CV. A structured CV page provides a Print / Save as PDF option; the original uploaded PDF is not yet hosted as a direct file.
- Poetry includes the three owner-supplied YouTube videos and selected event photographs from the owner's ZIP archive.
- About uses one supplied portrait and retains the Camble/Kamble spelling story.
- Poems and philosophy reflections are file-based Astro content collections with static detail routes. The poetry archive has seven published pieces after the owner asked to remove “समंदर” from public view; the two title-only notes remain drafts. “औरत” is classified as a ghazal, with Sher and Kavita filters ready for new work. Philosophy is the personal journal.
- `CONTENT_GUIDE.md` explains how to add and publish Markdown entries through GitHub's web interface.
- The existing theme switch remains the only theme control. Do not add a duplicate.
- The current GitHub Pages deployment succeeded for commit `73ce0f868461e1a5561c83d0c0afde4729377f37`; a build and deploy check for the new content commit is still required.

## Change log

### 2026-12-05 — Add owner-supplied academic and creative material; introduce writing collections

- Added the academic record and verified CV links from the supplied two-page academic CV.
- Added academic profile details and professional links, selected YouTube performances and optimized event photographs. The original CV PDF is not hosted as a direct file; the CV page can be printed or saved to PDF.
- Added file-based Astro collections for poems, philosophy writings and journal entries, with archive pages and static detail routes.
- Added `CONTENT_GUIDE.md` with GitHub browser steps, frontmatter fields, Devanagari guidance and publishing rules.
- Updated About and Contact with supplied material. Did not publish the CV phone number.
- Added an explicit note to use neutral video labels where YouTube titles could not be confirmed.
- GitHub Actions build/deployment verification is pending for this commit.

### 2026-12-05 — Redesign Physics as a visual research portfolio

- Replaced the long CV-like research page with an editorial hero, animated thin-film schematic, three concise research themes, featured first-author publication, compact methods, current project and academic links.
- Added responsive layouts and reduced-motion fallbacks for all decorative scientific animations.
- Added a structured CV page with a browser Print / Save as PDF action so the complete career record lives separately from the short Research portfolio.
- Retained factual details from the supplied CV; the full academic record is available on a separate print-ready CV page.
- Awaiting GitHub Actions build and deployment verification.


### 2026-12-05 — Import the first poetry collection

- Transcribed eight complete poems from the supplied HTML note exports into separate UTF-8 Markdown entries in `src/content/poems/`.
- Preserved Hindi and Marathi Unicode text, line breaks, stanza breaks and author signatures; no transliteration or editorial correction was intended.
- Used original note timestamps as archive dates and labels them as notebook dates, not publication dates.
- Retained two title-only notes (`यादों की बारात` and `मैं एक नज़्म हु`) as unpublished drafts because their source files contain no poem body.
- Updated the Poetry introduction and poem detail date label.
- Awaiting build and deployment verification.


### 2026-12-05 — Rebuild the visual identity around writing, physics and ideas

- Replaced the text-heavy homepage opening with a compact three-part identity, supplied photography, and six colourful section links near the top of the page.
- Rebuilt Poetry as a visible collection of individual poem cards, clear video features with meaningful titles, and a gallery using the owner's supplied photographs. Original poem text remains unchanged; archive dates are notebook timestamps, not publication dates.
- Reworked About and Philosophy with distinct photo-led and question-led visual systems, reducing long introductory copy.
- Rebuilt Journal and Contact with independent notebook and correspondence layouts so the full site no longer repeats a single book-spread template.
- Replaced the previous generic research graphic with a labelled conceptual cross-section: Ag silver film on top, TiO₂ dielectric beneath, and glass substrate below. The graphic is explicitly marked not to scale.
- Added Noto Nastaliq Urdu and RTL poem presentation alongside existing Devanagari support.
- Added responsive layouts and reduced-motion fallbacks for the new visual components.
- Build and deployment status: to be verified by the GitHub Actions run for this commit.


### 2026-12-05 — Make Philosophy the personal journal; add Instagram as a creative destination

- Replaced the generic Philosophy topics page with an archive of four personal essays/reflections from the owner-supplied PDFs.
- Gave the reflections editorial titles while retaining each source title alongside it.
- Added a content note to the older “Gifts” reflection because it includes candid writing about suicide and loneliness.
- Initially held “Mai haar nahi maan sakta” as a draft because the PDF came from someone else’s laptop. The owner confirmed it is his writing; it is now published as “To Become Love”, with the original title retained and the original writing date marked as unrecorded.
- Removed Journal from the homepage, header and footer. The old `/journal/` URL redirects to `/philosophy/`; the journal detail route was removed.
- Added a prominent link to the owner-provided Instagram profile (@hrishic_writes) on Home, Poetry and Contact.
- Updated the content guide so future personal/journal writing goes into Philosophy.
- The one-year Hindi reflection was transcribed from the rendered PDF because its embedded text layer garbled Devanagari matras. The owner should review the live text for any OCR/transcription corrections.
- Build and deployment status: to be verified for this commit.


### 2026-12-05 — Publish the new reflection, structure Poetry by form and correct the photo treatment

- Published “To Become Love” (original title: “Mai haar nahi maan sakta”) after the owner confirmed it is his writing. The PDF was written on someone else's laptop; the original writing date is not recorded.
- Replaced public-facing name references with “Hrishi Camble”, retaining “Hrishikesh Kamble” only on the Physics page and in the About name-origin anecdote. Academic account URLs and email address are not rewritten.
- Changed the homepage portrait to the red-shirt-by-the-sea image; moved the glasses/headphones courtyard portrait to About.
- Removed the red-shirt photo and the broken microphone thumbnail from the Poetry gallery.
- Removed “समंदर” from the public poem archive at the owner's request (retained privately as a draft).
- Added form-based Poetry filters for Sher, Ghazal and Kavita. The existing “औरत” piece is filed as Ghazal; other older pieces default to Kavita until reclassified. Sher is ready for new couplets.
- Adjusted home, About, Poetry hero, video thumbnails and gallery styling to preserve source proportions and avoid forced image crops or enlarging small portrait files.
- Updated the content guide with upload instructions for original full-resolution photos and YouTube video URLs.
- Deployment verification is recorded in the associated GitHub Actions run after push.
