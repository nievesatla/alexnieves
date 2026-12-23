import { defineConfig } from 'astro/config';

export default defineConfig({
  // Served from GitHub's free address until the alexnieves.com domain is set up.
  site: 'https://nievesatla.github.io',
  base: '/alexnieves',
  trailingSlash: 'ignore',
});
