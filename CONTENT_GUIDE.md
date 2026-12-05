# Adding content to the website

The website is designed so that poems, philosophy pieces and journal entries can be added as ordinary Markdown files. You do not need to edit Astro or CSS for these additions.

## Where each kind of writing goes

| Section | Folder in GitHub |
| --- | --- |
| Poems | `src/content/poems/` |
| Philosophy essays and reflections | `src/content/philosophy/` |
| Journal entries | `src/content/journal/` |

Use one file per piece. The filename becomes part of its web address, so use a short lowercase name with hyphens, for example `a-small-observation.md`.

## Add a poem

1. Open the repository on GitHub.
2. Open `src/content/poems/`.
3. Choose **Add file → Create new file**.
4. Name it, for example, `first-poem.md`.
5. Paste a header and your poem in the format below, then commit the change.

```markdown
---
title: "A title for the poem"
date: 2026-12-05
description: "Optional one-line introduction."
language: hi
script: Devanagari
draft: false
---

यहाँ पहली पंक्ति लिखें।  
यहाँ दूसरी पंक्ति लिखें।

यहाँ दूसरा अंतरा शुरू होता है।  
और अगली पंक्ति यहाँ।
```

For verse, put **two spaces at the end of each line** to preserve line breaks. Leave a blank line between stanzas. The poem is published in the script you enter; it is not transliterated.

Use `language: hi` for Hindi, `mr` for Marathi, `ur` for Urdu or `en` for English. The `script` value must be one of `Latin`, `Devanagari`, `Arabic` or `Other`. The Devanagari option applies the literary Devanagari font.

## Add a philosophy essay or journal entry

Use the relevant folder and the same Markdown approach. For example:

```markdown
---
title: "An ordinary question"
date: 2026-12-05
description: "A short note about a question that stayed with me."
tags:
  - reflection
draft: false
---

Begin writing here.

Use headings, paragraphs, quotations and lists as needed.
```

The `date` field is required. Set `draft: true` to keep an entry off the public site until it is ready; change it to `false` when you want to publish.

## Adding images and changing profile details

Images used by the site live in `public/images/`. To add an image through GitHub, open that folder and use **Add file → Upload files**. Keep image filenames short and descriptive. The site's existing profile, academic record, profile links and CV download are maintained in the relevant Astro page files; you can give me updated information and I can make those changes directly.

## What happens after you commit?

A commit to `main` starts the GitHub Pages deployment workflow. Once that workflow finishes successfully, the updated content appears on the public website. The published site is:

https://hrishis0218.github.io/hrishikesh-website/
