# Weon Yuan's personal site

Built with [Next.js](https://nextjs.org), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Writing a blog post

Each post is one file in `content/blog`. The file name becomes the address, so
`my-post.md` is served at `/blog/my-post`.

**In the browser:** [start a new post](https://github.com/weonyuan/weonyuan.github.io/new/main/content/blog?filename=my-post.md&value=---%0Atitle%3A%20%22%22%0Adate%3A%202026-01-31%0Asummary%3A%20%22%22%0A---%0A%0A),
change the file name, fill in the top lines, write, and commit to `main`.

**On your computer:** run `npm run new-post "My post"`, which creates a draft.
Delete its `draft: true` line and push when it is ready.

```md
---
title: "My post"
date: 2026-01-31
summary: "One sentence for the blog list and link previews."
---

Write in Markdown. Tables, task lists and footnotes work too.
```

- Drafts appear while running locally and on preview deployments, never on the live site.
- Put images in `public/blog` and use them as `![What it shows](/blog/picture.jpg)`.
- For something interactive, name the file `.mdx`, add a React component to
  `src/components/blog/mdx-components.tsx`, and use it in the post by name.
- If a post has a mistake in its top lines, the build stops and names the file and
  the fix. The live site stays as it was.

## Hosting

The site is a standard Next.js app, so it can use server features such as API
routes. On Vercel it needs no settings. It also runs anywhere Node.js does, with
`npm run build` and `npm start`.

GitHub Pages can only serve files. Its workflow sets `STATIC_EXPORT=true`, which
builds plain HTML and rules out server features.
