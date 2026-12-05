# Adding content to the website

The website is designed so that poems and personal reflections can be added as ordinary Markdown files. You do not need to edit Astro or CSS for these additions.

## Where each kind of writing goes

| Section | Folder in GitHub |
| --- | --- |
| Poems | \`src/content/poems/\` |
| Philosophy / personal notebook | \`src/content/philosophy/\` |

The Philosophy section is also the personal journal: travel notes, life experiences, relationship reflections, essays and questions all belong there. There is no separate Journal section.

Use one file per piece. The filename becomes part of its web address, so use a short lowercase name with hyphens, for example \`a-small-observation.md\`.

## Add a poem

1. Open the repository on GitHub.
2. Open \`src/content/poems/\`.
3. Choose **Add file → Create new file**.
4. Name it, for example, \`first-poem.md\`.
5. Paste a header and your poem in the format below, then commit the change.

\`\`\`markdown
---
title: "A title for the poem"
date: 2026-12-05
description: "Optional one-line introduction."
language: hi
script: Devanagari
form: kavita
draft: false
---

यहाँ पहली पंक्ति लिखें।  
यहाँ दूसरी पंक्ति लिखें।

यहाँ दूसरा अंतरा शुरू होता है।  
और अगली पंक्ति यहाँ।
\`\`\`

For verse, put **two spaces at the end of each line** to preserve line breaks. Leave a blank line between stanzas. The poem is published in the script you enter; it is not transliterated.

Use \`language: hi\` for Hindi, \`mr\` for Marathi, \`ur\` for Urdu or \`en\` for English. The \`script\` value must be one of \`Latin\`, \`Devanagari\`, \`Arabic\` or \`Other\`. The Devanagari option applies the literary Devanagari font. For poem form, use `sher` for a standalone couplet / two-liner, `ghazal` for a ghazal, or `kavita` for longer poems and nazms. If omitted, the form defaults to `kavita`.

## Add a philosophy reflection

1. Open \`src/content/philosophy/\` in GitHub.
2. Choose **Add file → Create new file**.
3. Give the file a short descriptive name, such as \`a-question-about-belonging.md\`.
4. Add the frontmatter and writing below, then commit it.

\`\`\`markdown
---
title: "An ordinary question"
originalTitle: "Optional original note title"
date: 2026-12-05
description: "A short introduction to the reflection."
language: en
script: Latin
tags:
  - reflection
draft: false
---

Begin writing here.

Use headings, paragraphs, quotations and lists as needed.
\`\`\`

The \`title\` can be an editorial title, while \`originalTitle\` preserves the name from your notebook. Use \`contentNote\` for a discreet reader advisory where a piece needs one. The \`date\` field is required and should represent the original note date where known. Set \`draft: true\` to keep an entry off the public site until it is ready; change it to \`false\` when you want to publish.

## Adding images and changing profile details

Images used by the site live in `public/images/`. To add an original photograph at its best available quality:

1. Open the repository on GitHub and enter `public/images/`.
2. Choose **Add file → Upload files**.
3. Upload the original photo file from your phone or computer (full-resolution JPG, PNG or WebP). Do not upload a screenshot of the photo, and avoid sending it through an app that compresses it first.
4. Give it a simple name such as `hrishi-sea-original.jpg` or `hrishi-reading-stage.jpg`.
5. Commit the upload to `main`, then tell me the exact filename so I can place it on the site.

The site should preserve each photo's natural aspect ratio. It should not stretch or crop it to fill a card. Some older images currently in the site are small web-optimised copies; replace those with the original files when available.

For video, upload it to YouTube (public or unlisted) and share the video URL and its exact title. Avoid committing large video files to this repository; the site can link to YouTube and use its thumbnail.

The site's existing profile, academic record, profile links and CV download are maintained in the relevant Astro page files; you can give me updated information and I can make those changes directly.

## What happens after you commit?

A commit to \`main\` starts the GitHub Pages deployment workflow. Once that workflow finishes successfully, the updated content appears on the public website.

https://hrishis0218.github.io/hrishikesh-website/