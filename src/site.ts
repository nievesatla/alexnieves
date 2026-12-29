import fs from 'node:fs';
import path from 'node:path';

export const SITE = {
  name: 'Alex Nieves',
  fullName: 'Alexander Nieves',
  title: 'Forward-Deployed AI Engineer',
  employer: 'SEI (Systems Evolution Inc.)',
  location: 'New York City',
  description:
    'Alex Nieves is a forward-deployed AI engineer in New York City who builds agentic workflows, RAG pipelines, and cloud data systems for enterprise clients.',
  email: 'alexanderEnieves@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alexanderenieves',
  github: 'https://github.com/nievesatla',
};

/** True when a file exists in public/, so pages can hide links to assets not yet added. */
export function publicFileExists(rel: string): boolean {
  return fs.existsSync(path.join(process.cwd(), 'public', rel));
}

/** Site base path ('' at a domain root, '/alexnieves' on github.io). */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefix a root-relative path ('/about/') with the base path. */
export const url = (p: string) => BASE + p;
/** Drop the base path from a pathname so pages can compare against '/about/' etc. */
export const stripBase = (p: string) => (BASE && p.startsWith(BASE) ? p.slice(BASE.length) || '/' : p);

export const HEADSHOT = '/images/headshot.jpg';
/** Home page header photo: Alex's film shot of the Manhattan skyline from Queens. */
export const SKYLINE = '/images/queens-skyline-1800.jpg';
export const SKYLINE_WEBP = [1200, 1800, 2576].map((w) => `/images/queens-skyline-${w}.webp ${w}w`);
export const RESUME_PDF = '/Alex-Nieves-Resume.pdf';

/** How many LinkedIn posts the home page carousel shows (newest first). Data: src/data/linkedin-posts.json */
export const LINKEDIN_POSTS_SHOWN = 6;
