# Editing your portfolio

Open the **personal-website** folder in your editor. In VS Code, choose File → Open Folder, then Terminal → New Terminal. If the preview is already running, just open http://localhost:4321 and start editing.

To start the site again, run these commands from the project folder. Use Node 24. You only need npm ci on a fresh checkout or after dependencies change.

```sh
npm ci
npm run dev
```

Open the local address the terminal prints. Keep the terminal running. Save with **Command + S** to see changes. Press Control + C in the terminal to stop the preview. Editing locally does not publish changes.

## Publish changes from VS Code

Save your files, open a terminal in **personal-website**, and run

```sh
npm run push
```

Review the file list and diff. Type a commit message and press Return, or press Return for `Update website`. Press Control + C at the prompt to cancel. This includes all saved, non-ignored changes in this repository, including new files and deletions.

The command builds the site, commits the reviewed changes, then pushes to GitHub. If the push fails after the commit, run the same command again to retry. Vercel builds from `main`. Check [deployment progress](https://vercel.com/ryanmarklin-7880/portfolio/deployments) and [the live site](https://morganlin.vercel.app).

## Start with the homepage

1. Open [profile.json](src/data/profile.json). Change the words inside the quotes after `name`, `intro` and `second`. Keep the commas and double quotes. The name also appears on essays and in the note greeting.
2. Open [about.md](src/content/about.md). Replace the paragraph with your own and write after the currently and previously labels. Leave a blank line between paragraphs. A link looks like `[my reading list](/writing/inspiration)`. The words in brackets are visible, and the address goes in parentheses.
3. Edit the links in [profile.json](src/data/profile.json). Change their visible labels in the footer at the bottom of [index.astro](src/pages/index.astro). Replace [resume.pdf](public/resume.pdf) with your own PDF using the same filename.

## Add your own images

Drag files into [public/images/uploads](public/images/uploads). Use short filenames like `monolith.png`. Leave `public` out of the URL. Files in this folder are public when deployed.

- In projects.json or advocacy.json, set `"image": "/images/uploads/monolith.png"` and update the adjacent `alt` description.
- In Markdown, display the image with `![Monolith screenshot](/images/uploads/monolith.png)` or link to it with `[View screenshot](/images/uploads/monolith.png)`.

## Editing sections

In advocacy.json, each key in inlineLinks must match the words in the note exactly. Its URL becomes the destination for the first occurrence of those words.

Change the seven star labels in [curiosities.json](src/data/curiosities.json). Keep three short phrases in above and four in below. Their order follows the stars from left to right in each row. The middle expands automatically when you edit the introduction.

Edit [Villanova](src/content/villanova.md) to change the expandable campus notes under About. The text is publicly accessible even when collapsed.

- [Projects](src/data/projects.json) and [advocacy](src/data/advocacy.json) work the same way. Duplicate a whole entry from its opening brace to its closing brace. Put a comma between entries. The list follows file order. The short description is always visible. The note, image and links appear when the flower opens. Put pictures in public/images and use paths like `/images/map.svg`. Update the alt text too.
- [Thoughts](src/pages/writing/index.astro) contains the introduction. [Inspiration](src/content/inspiration.md) holds your bookmarks. Add a line like `- [Title](https://example.org) — Author` under any heading.
- Edit [questions](src/data/questions.json) directly. Leave a question's URL empty if it has no link.
- To add a [quote](src/data/quotes.json), copy an entry and edit `text`, `author`, `source` (the work or publication), and `url`. Leave `url` as `""` for print sources. The page adds the outer quotation marks and follows the file order.
- Put a photo in [src/photos](src/photos) and add its exact filename, alt text and caption to [photos.json](src/data/photos.json). Remove the sample entry when replacing a photo.

## Publishing an essay or poem

Duplicate a file in [essays](src/content/essays) or [poems](src/content/poems). Rename it using lowercase words and hyphens, for example `first-walk.md`. The filename determines the URL. Edit the fields between the two lines of dashes, then write below them.

```md
---
title: "First walk"
date: "2026-12-22"
summary: "One sentence for the feed."
draft: true
margin: ""
related: []
---

Your first paragraph.
```

Poems omit the summary. Paste the poem as plain text below the second `---`. Press Enter once for each new line and leave as many blank lines between stanzas as you want. Indentation and repeated spaces are preserved. Long lines wrap on narrow screens. Markdown symbols in poems appear literally.

For related links, follow [notebook.md](src/content/essays/notebook.md) and use up to three. Change draft to false when ready. Essays automatically appear in both feeds, newest first. Reading time is calculated for you.

## Styling and contact

Colors and fonts are at the top of [global.css](src/styles/global.css). The ML drawing and toolbar are in [Navigation.astro](src/components/Navigation.astro).

The note opens a draft in the visitor's email app. To enable direct sending, create a Formspree form, verify your recipient and paste its public form URL into `formEndpoint` in profile.json. Save, send a test note to yourself and check your inbox. Leave the setting empty for email drafts.

## Before going live

Run `npm run samples` to locate sample flags, placeholders and example links. Remove sample markers after editing. They do not hide content. Run `npm run build` and `npm run preview` to check the production site. For static hosting on a free plan, connect the repository to Cloudflare Pages, choose the folder containing package.json, set the build command to `npm run build` and the output folder to `dist`. Publish at the domain root.
