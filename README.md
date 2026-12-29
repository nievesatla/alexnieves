# alexnieves

Source for Alex Nieves's personal site, live at https://nievesatla.github.io/alexnieves/ until the alexnieves.com domain is set up. Astro static site, deployed to GitHub Pages on push to `main`.

## Develop

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # must pass before opening a PR
```

## Content

- Blog posts: `src/content/blog/*.md` (frontmatter: `title`, `description`, `pubDate`, optional `draft: true`). The Blog nav link appears only when at least one non-draft post exists.
- Work projects: the `projects` array in `src/pages/work.astro`.
- Profile links and title: `src/site.ts`.
- LinkedIn posts carousel on the home page: `src/data/linkedin-posts.json`. Format, rules and a hand-off message for automation are in `docs/linkedin-posts.md`. Check it with `npm run check:linkedin`.

## Assets in `public/`

Pages show these automatically once the files exist:

- `public/images/headshot.jpg` (square, about 800x800); otherwise an "AN" placeholder shows
- `public/images/nyc-skyline.jpg` (wide banner on the home page)
- `public/Alex-Nieves-Resume.pdf` (no phone number); otherwise Resume links go to the `/resume/` page
