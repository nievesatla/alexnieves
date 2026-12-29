// Checks src/data/linkedin-posts.json (or the file given as the first argument).
// Usage: npm run check:linkedin [-- path/to/file.json]
import { readPosts, DATA_FILE } from '../src/lib/linkedin-posts.mjs';

const file = process.argv[2] || DATA_FILE;
try {
  const posts = readPosts(process.cwd(), file);
  console.log(`${file}: OK, ${posts.length} post(s).`);
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
