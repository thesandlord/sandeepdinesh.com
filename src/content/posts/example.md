---
title: Drafting posts in this repo
description: Markdown files in src/content/posts show up on the homepage next to the Medium links. This draft only appears while you are running the site locally.
date: 2026-12-03
draft: true
---

Posts are Markdown files in `src/content/posts`. The filename is the URL, so this file is served at `/posts/example` while you are developing.

## Publish a post

Each file starts with frontmatter:

- `title` and `description` are required. The description is the summary on the homepage.
- `date` controls the order. Newest posts are listed first.
- `image` is optional. Use a full URL or a path to a file in `public/`.
- `draft` defaults to false. Set it to true to keep a post out of the production build. Drafts still show up locally, with a Draft label.

Set `draft` to false when the post should go live. The Medium posts stay on the homepage underneath anything written here. Delete this file when you no longer need the sample.

## A sample

The post page styles the usual Markdown:

- Lists
- A link back to the [homepage](/)
- Inline `code`

```js
const posts = './src/content/posts';
```

> Drafts stay on your machine until you publish them.
