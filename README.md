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
- [Thoughts](src/pages/writing/index.astro) contains the introduction. [Inspiration](src/content/inspiration.md) holds your bookmarks. Add a line like `- [Title](https://example.org) — Author` between `</summary>` and `</details>` in the section you want. Leave a blank line above and below the list.
- Edit [questions](src/data/questions.json) in the order you want them to appear. To show a small timestamp under a question, add `"timestamp": "dec 23, 2026 · 10:42 pm",` on a new line above `"notes"`. Omit the line or leave the value empty to hide it. Keep `"notes": []` to hide the toggle. Add one quoted string per note, separated by commas. Use `[name](https://example.org)` inside the question or a note for a link.
- To add a [quote](src/data/quotes.json), copy an entry and edit `text`, `author`, `source` (the work or publication), and `url`. Leave `url` as `""` for print sources. The page adds the outer quotation marks and follows the file order.

## Favorite words

Fill in [words.json](src/data/words.json) to edit [favorite words](http://localhost:4321/writing/words/). Repeat the object inside the outer brackets for each word, with a comma between objects. Each note gets its own line under the +. Links work just like they do in question notes.

```json
[
  { "word": "logophile", "notes": ["a lover of words", "from my [intro](/)"] },
  { "word": "margin", "notes": [] }
]
```

Add entries in any order. Include `"language": "Latin"` in an entry to put it under “Latin”. Other multiword entries automatically appear under “phrases & idioms” below the word columns. Each section sorts alphabetically, ignoring case, accents, and punctuation. Empty notes hide the +.

## Photos and places

Drop a JPG, PNG, WebP, AVIF or GIF directly into [src/photos](src/photos). Every photo in that folder appears on [Photos](http://localhost:4321/photos/) and becomes public when you publish. The sample drawings hide as soon as you add your first photo.

For captions, add an entry to [photos.json](src/data/photos.json) inside the square brackets. Use the exact filename, including its extension. Separate entries with commas. You can replace the whole sample list with this example and change the values.

```json
[
  {
    "file": "picnic.jpg",
    "alt": "Two friends sharing strawberries on a picnic blanket",
    "caption": "the first warm day",
    "place": "New York City, NY",
    "date": "5/12/26"
  }
]
```

Only `file` is required. Use `alt` to describe the photo for screen readers. The date appears as typed. Listed pictures come first in file order, followed by pictures without entries.

Edit [places.json](src/data/places.json) for the list on [Places](http://localhost:4321/travel/). Use a name like `Kyoto, Japan` or `New York City, NY`. The page automatically alphabetizes countries and places. U.S. places sort by state or territory first, then by name. Leave `"notes": []` to hide the place’s note toggle, or add one quoted line per note. Each note can include links.

```json
{
  "name": "New York City, NY",
  "notes": [
    "a memory from this trip",
    "a [favorite spot](https://example.org)"
  ]
}
```

Photo locations are added automatically and link back to the first matching picture. To give one of those places notes, use the same name in both files. Leave out `place` to omit a photo’s location.

## Publishing an essay or poem

Duplicate a file in [essays](src/content/essays) or [poems](src/content/poems). Rename it using lowercase words and hyphens, for example `first-walk.md`. The filename determines the URL. Edit the fields between the two lines of dashes, then write below them.

```md
---
title: "First walk"
date: "2026-12-22"
timestamp: "10:42 pm"
summary: "One sentence for the feed."
draft: true
margin: ""
related: []
---

Your first paragraph.
```

Essays always show the day, month, and year. The feeds abbreviate the month. An optional `timestamp` adds the time on the individual essay or poem page. Type it the way you want it to appear. Poems show the month and year unless you add a timestamp.

Poems omit the summary. Paste the poem as plain text below the second `---`. Press Enter once for each new line and leave as many blank lines between stanzas as you want. Indentation and repeated spaces are preserved. Long lines wrap on narrow screens. Only numbered footnotes get special formatting in the verse.

For related links, follow [notebook.md](src/content/essays/notebook.md) and use up to three. Change draft to false when ready. Essays automatically appear in both feeds, newest first. Reading time is calculated for you.

### Essay and poem footnotes

For a specific word, type `[^1]` right after it. Leave a blank line after the essay or poem and add a matching `[^1]:` followed by your note. Use one line per note. For example, in the body of a poem you could write

```md
bountiful groves of spicy cinnamon[^1] tantalize every part of my tongue
fill me with the pungent scent of nutmeg[^2]

[^1]: Your note about cinnamon.
[^2]: Your note about nutmeg with an optional [link](https://example.org).
```

Click a superscript to jump to the note. Click its number to return. Reusing the same marker adds another return link. The numbers you type are the ones readers see. A marker without a matching note stays visible as typed.

For general notes, use the star format below. Both kinds can appear together.

At the top of an essay or poem, write `margin: |` and indent each note below it with two spaces. Each nonempty line gets its own star below the main text. Leave `margin: ""` to hide the general notes.

Use `[words to link](https://example.org)` anywhere in a poem or essay margin. You can include several links in one note.

```yaml
margin: |
  inspired by [rudy francisco](https://www.iamrudyfrancisco.com/)
  wrote this in my junior honors english class
```

### Poem publications and awards

Use the same format as footnotes. Below `draft`, indent each publication or award by two spaces on its own line. Leave the field empty if you have nothing to add.

```yaml
publication: |
  [Magazine name](https://example.org/poem)
  [Anthology name](https://example.org/anthology)
award: |
  [Award name, 2026](https://example.org/award)
  Another award without a link
```

Each publication gets “as seen in” and each award gets a small star under your name and date. Use plain text for any entry without a link.

## Styling and contact

Colors and fonts are at the top of [global.css](src/styles/global.css). The ML drawing and toolbar are in [Navigation.astro](src/components/Navigation.astro).

The note opens a draft in the visitor's email app. To enable direct sending, create a Formspree form, verify your recipient and paste its public form URL into `formEndpoint` in profile.json. Save, send a test note to yourself and check your inbox. Leave the setting empty for email drafts.

## Before going live

Run `npm run samples` to locate sample flags, placeholders and example links. Remove sample markers after editing. They do not hide content. Run `npm run build` and `npm run preview` to check the production site. For static hosting on a free plan, connect the repository to Cloudflare Pages, choose the folder containing package.json, set the build command to `npm run build` and the output folder to `dist`. Publish at the domain root.
