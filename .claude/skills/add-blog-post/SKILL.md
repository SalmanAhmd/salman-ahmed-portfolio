---
name: add-blog-post
description: Add a new blog post to the portfolio's Notes/blog. Use when the user wants to publish, draft or add a post or note to the site.
---

Blog posts live in the `POSTS` array in `src/data/content.ts` (type `BlogPost`). They are rendered by `src/pages/Blog.tsx` and `src/pages/BlogPost.tsx` at `#/blog/<slug>`. Don't create new files or components for a post.

Steps:
1. Get the title, topic and content from the user (`$ARGUMENTS` if given). Ask if you're missing anything you need.
2. Insert a new object at the **top** of `POSTS` (the array is newest first):
   - `slug`: kebab-case, unique among existing slugs, short
   - `title`, `summary` (1–2 sentences, matching the tone of existing summaries)
   - `date`: ISO `YYYY-MM-DD` (today unless told otherwise). `formatPostDate` parses it as a local date.
   - `readingTime`: `'<n> min read'`, about 200 words per minute of the body
   - `tags`: 2–4 Title Case tags. Reuse existing tags where they fit.
   - `body`: an array of plain-text paragraph strings, with no markdown or HTML
3. Match the voice of existing posts: first person, concrete, specific numbers, no hype.
4. Run `npm run typecheck`. Then tell the user the post's URL path: `/#/blog/<slug>`.
