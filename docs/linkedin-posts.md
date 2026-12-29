# LinkedIn posts carousel

The home page shows a sideways-scrolling row of Alex's latest LinkedIn posts, right after the "What I work on" band. Everything it shows comes from one file:

```
src/data/linkedin-posts.json
```

Nothing calls LinkedIn when the site builds or when someone visits. Each card is drawn by the site from this file and links out to the post on LinkedIn. That keeps the page fast (no LinkedIn embed frames, scripts or trackers) and lets the cards match the site's look in light and dark mode.

## File format

A JSON array. Each entry is one post:

| Field | Required | What it holds |
| --- | --- | --- |
| `url` | yes | The post's address, starting `https://www.linkedin.com/` (for example the `/posts/...` or `/feed/update/urn:li:activity:...` link) |
| `date` | yes | The day it was posted, `YYYY-MM-DD` |
| `text` | yes | The post's text, or its first part (up to 3000 characters). Line breaks (`\n`) are kept. The card shows the first 7 lines (4 when there is an image) |
| `image` | no | `{ "src": "/images/linkedin/<file>", "alt": "<what the image shows>" }`. The file goes in `public/images/linkedin/` as `.jpg`, `.jpeg`, `.png` or `.webp` |

No other fields are allowed. Images must be saved into the repo, not linked from LinkedIn, because LinkedIn's image links expire.

Example:

```json
[
  {
    "url": "https://www.linkedin.com/posts/alexanderenieves_example-activity-0000000000000000000-abcd",
    "date": "2027-01-12",
    "text": "First line of the post.\n\nSecond paragraph of the post.",
    "image": { "src": "/images/linkedin/2027-01-12.jpg", "alt": "Whiteboard sketch of an agent workflow" }
  },
  {
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:0000000000000000000/",
    "date": "2027-01-05",
    "text": "A post with no image."
  }
]
```

## How it behaves

- Newest first by `date`; posts on the same day keep their order in the file. Order in the file otherwise doesn't matter.
- Shows the newest 6. The number is `LINKEDIN_POSTS_SHOWN` in `src/site.ts`. Older entries can stay in the file; they just aren't shown.
- An empty array (`[]`) hides the whole section.
- A bad entry fails the build with a message that names the entry and field, so a broken file never reaches the live site.

## Check it locally

```bash
npm ci
npm run check:linkedin          # checks src/data/linkedin-posts.json in under a second
npm run check:linkedin -- other.json   # or check another file
npm run build                   # runs the same check, then builds the site
```

## Hand-off message for an automation agent

Copy this to whatever agent or workflow adds new posts:

<!-- linkedin-agent-message:start -->
```text
You update the LinkedIn posts carousel on Alex Nieves's personal site.

Repo: github.com/nievesatla/alexnieves (Astro static site). Default branch: main.
The only file you change: src/data/linkedin-posts.json
(plus, when a post has an image, one new file in public/images/linkedin/).

The file is a JSON array. Each entry:
  url    required  https://www.linkedin.com/... link to the post
  date   required  day posted, "YYYY-MM-DD"
  text   required  post text (or its start), up to 3000 characters, \n for line breaks
  image  optional  { "src": "/images/linkedin/<file>.jpg|.jpeg|.png|.webp", "alt": "<what it shows>" }
No other fields. The url must be unique in the file.

Example entry:
  {
    "url": "https://www.linkedin.com/posts/alexanderenieves_example-activity-0000000000000000000-abcd",
    "date": "2027-01-12",
    "text": "First line of the post.\n\nSecond paragraph.",
    "image": { "src": "/images/linkedin/2027-01-12.jpg", "alt": "Whiteboard sketch of an agent workflow" }
  }

How the site uses it: sorts newest first by date and shows the newest 6
(LINKEDIN_POSTS_SHOWN in src/site.ts). An empty array hides the section.
You may append new posts anywhere in the array; you don't need to delete old ones.

To add a post:
1. Branch from main, e.g. linkedin/2027-01-12.
2. Add one entry to src/data/linkedin-posts.json. Keep the file valid JSON, 2-space indent.
3. If the post has an image, download it and commit it to public/images/linkedin/
   (name it by date, e.g. 2027-01-12.jpg, under about 300 KB). Never link LinkedIn's
   image URLs directly; they expire.
4. Validate: npm ci && npm run check:linkedin   (then npm run build for a full check).
   A non-zero exit means the file is wrong; the message names the entry and field.
5. Open a pull request into main titled "Add LinkedIn post from <date>".
   Merging to main triggers the GitHub Pages deploy (.github/workflows/deploy.yml);
   the live site updates a minute or two later.

Rules:
- Don't push straight to main; Alex approves PRs.
- Don't change any other file (components, styles, pages, workflow, package files).
- No author or attribution lines in commits or PR descriptions
  (no Co-Authored-By, no "Generated with ..." footer).
- Copy post text as Alex wrote it; don't rewrite it.
```
<!-- linkedin-agent-message:end -->
