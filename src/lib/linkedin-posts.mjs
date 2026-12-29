// LinkedIn posts for the home page carousel.
// The data lives in src/data/linkedin-posts.json; the format is documented in
// docs/linkedin-posts.md. This module is plain JavaScript so that both the site
// build and `npm run check:linkedin` can use the same rules.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'astro/zod';

export const DATA_FILE = 'src/data/linkedin-posts.json';
export const IMAGE_DIR = '/images/linkedin/';

const isRealDate = (s) => {
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
};

const postSchema = z
  .object({
    url: z
      .string()
      .regex(/^https:\/\/(www\.)?linkedin\.com\/\S+$/, 'must be a https://www.linkedin.com/... link to the post'),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'must be a date written YYYY-MM-DD')
      .refine(isRealDate, 'is not a real calendar date'),
    text: z.string().trim().min(1, 'must not be empty').max(3000, 'must be 3000 characters or fewer'),
    image: z
      .object({
        src: z
          .string()
          .regex(
            /^\/images\/linkedin\/[A-Za-z0-9._-]+\.(jpg|jpeg|png|webp)$/,
            `must be a file in public${IMAGE_DIR}, written like ${IMAGE_DIR}2027-01-05-post.jpg`,
          ),
        alt: z.string().trim().min(1, 'must describe the image'),
      })
      .strict()
      .optional(),
  })
  .strict();

/**
 * Check a parsed data file. Returns a list of plain-English problems; an empty
 * list means the file is valid. `root` is the repository root.
 */
export function validatePosts(data, root = process.cwd()) {
  if (!Array.isArray(data)) return ['The file must hold a JSON array ([] when there are no posts).'];
  const problems = [];
  const seen = new Map();
  data.forEach((entry, i) => {
    const where = `Entry ${i + 1}`;
    const result = postSchema.safeParse(entry);
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path.length ? issue.path.join('.') : '(entry)';
        problems.push(`${where}, ${field}: ${issue.message}`);
      }
      return;
    }
    const post = result.data;
    if (seen.has(post.url)) problems.push(`${where}, url: same post as entry ${seen.get(post.url)}`);
    else seen.set(post.url, i + 1);
    if (post.image && !fs.existsSync(path.join(root, 'public', post.image.src))) {
      problems.push(`${where}, image.src: public${post.image.src} does not exist`);
    }
  });
  return problems;
}

/** Read the file, or throw an error that lists every problem. */
export function readPosts(root = process.cwd(), file = DATA_FILE) {
  const full = path.resolve(root, file);
  let raw;
  try {
    raw = fs.readFileSync(full, 'utf8');
  } catch (err) {
    throw new Error(`Could not read ${file}: ${err.message}`);
  }
  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    throw new Error(`${file} is not valid JSON: ${err.message}`);
  }
  const problems = validatePosts(data, root);
  if (problems.length) {
    throw new Error(`${file} has ${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  }
  return data.map((p) => postSchema.parse(p));
}

/** Newest first by date (posts on the same day keep their file order), first `limit` only. */
export function latestPosts(posts, limit) {
  return posts
    .map((p, i) => ({ p, i }))
    .sort((a, b) => (a.p.date === b.p.date ? a.i - b.i : a.p.date < b.p.date ? 1 : -1))
    .slice(0, limit)
    .map(({ p }) => p);
}
