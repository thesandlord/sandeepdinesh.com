---
title: Drafting posts in this repo
description: Markdown files in src/content/posts show up on the homepage next to the Medium links. This draft is unlisted, so the homepage hides it until you publish.
date: 2026-12-03
draft: true
---

Posts are Markdown files in `src/content/posts`. The filename is the URL, so this draft is at `/posts/example` even before it is published.

## Publish a post

Each file starts with frontmatter:

- `title` and `description` are required. The description is the summary on the homepage.
- `date` controls the order. Newest posts are listed first.
- `image` is optional. Use a full URL or a path to a file in `public/`.
- `draft` defaults to false. Set it to true to hide a post from the homepage. The direct URL still works as an unlisted preview, and search engines are told not to index it.

Set `draft` to false when the post should go live. The Medium posts stay on the homepage underneath anything written here. Delete this file when you no longer need the sample.

## A sample

The post page styles the usual Markdown:

- Lists
- A link back to the [homepage](/)
- Inline `code`

```js
const posts = './src/content/posts';
```

> A draft stays off the homepage until you publish it.

## Margin comments

A public note hangs beside the paragraph it follows. On a narrow screen it sits under that paragraph. Put a label in brackets on the first line. Readers see the label and the note. They do not see a comment box, and there is nothing to submit.

The direct URL of a draft still works.

> [!2026]
> This note is part of the post. Anyone who can read the post can read it. `2026` is a good label for a later pass over something you already published.

The next paragraph goes back to the text column. The note does not become a new section.
