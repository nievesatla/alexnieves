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

export const HEADSHOT = '/images/headshot.jpg';
export const SKYLINE = '/images/nyc-skyline.jpg';
export const RESUME_PDF = '/Alex-Nieves-Resume.pdf';
