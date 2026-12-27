---
name: add-blog-post
description: Add a new blog post to the portfolio's Notes/blog. Use when the user wants to publish, draft or add a post or note to the site.
---

Blog posts live in the `ALL_POSTS` array in `src/data/source/posts.ts` (type `BlogPostSource`); `POSTS` from `src/data/content.ts` is the published subset, filtered at build time so drafts never ship. They are rendered by `src/pages/Blog.tsx` and `src/pages/BlogPost.tsx` at `/blog/<slug>/`. Don't create new files or components for a post.

Steps:
1. Get the title, topic and content from the user (`$ARGUMENTS` if given). Ask if you're missing anything you need.
2. Insert a new object at the **top** of `ALL_POSTS` (the array is newest first):
   - `slug`: kebab-case, unique among existing slugs, short
   - `title`, `summary` (1–2 sentences, matching the tone of existing summaries)
   - `date`: ISO `YYYY-MM-DD` (today unless told otherwise). `formatPostDate` parses it as a local date.
   - `tags`: 2–4 Title Case tags. Reuse existing tags where they fit.
   - `body`: an array of plain-text paragraph strings, with no markdown or HTML. Reading time is computed from it; don't add one.
   - `draft: true` keeps a post unpublished (no page, list entry or sitemap URL).
3. Match the voice of the strongest posts (`deleting-513-files-safely`, `migrating-react-hook-form-behind-a-wrapper`): first person, real tools, specific numbers and trade-offs, no hype. Never invent incidents or metrics; ask the user for them. Use American spelling.
4. Run `npm run build` (it prerenders the new page). Then tell the user the post's URL: `/blog/<slug>/`.
