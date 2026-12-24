# alexnieves.com

Personal site for Alexander (Alex) Nieves. Replaces the old Wix site at alexanderenieves.wixsite.com/alexnieves, which is unused and has no domain attached. Primary audience: recruiters and hiring managers at big tech / AI companies.

## Stack and hosting
- Astro, static output, Markdown content collections for the blog
- Hosted on GitHub Pages, deployed by a GitHub Actions workflow on push to `main`
- For now served at https://nievesatla.github.io/alexnieves/ (`site` and `base` in `astro.config.mjs`; build links with `url()` from `src/site.ts`). When the alexnieves.com domain is bought: set `site` to it, remove `base`, and add `public/CNAME`
- No backend. No contact form; use a mailto link and LinkedIn

## Workflow rules
- All changes go through a branch and a pull request. Never push directly to `main`; Alex approves PRs from his phone
- Keep each PR small and describe the visible change in one line in the PR title
- Run `npm run build` before opening a PR; it must pass
- No author or attribution notes in commits, merge commits or PR descriptions: no Co-Authored-By lines, no "Generated with Claude Code" footer

## Content rules
- No phone number anywhere, including the resume PDF
- No client names, internal SEI tools, or client data. Name the client's industry instead of a generic label: banking and capital markets (BCM), insurance, aviation, airports, supply chain, construction. Don't say "government contractor" or "financial services"
- Lead with the point, then detail. No em dashes. Never use the phrase "bottom line"
- Keep copy plain and specific; no buzzword stacking

## Pages
1. Home: name, title, one-paragraph summary, links (LinkedIn, GitHub, email, resume)
2. About: background, education, interests (music: sax and guitar; film photography; hiking; Puerto Rican roots)
3. Work: selected projects, written as problem / what I built / outcome
4. Blog: Markdown posts; may launch empty and hidden from nav until the first post exists
5. Resume: link to a current PDF in `public/`

## Profile facts
- Title: Forward-Deployed AI Engineer, SEI (Systems Evolution Inc.), NYC
- About 5 years across EY (Senior Technology Consultant) and SEI
- MBA, Business Analytics, Manhattan College; BS, Business Analytics and Computer Information Systems, Manhattan College
- Certifications: Microsoft Azure AZ-900, Certified ScrumMaster (CSM)
- Languages: English, Spanish
- Links: linkedin.com/in/alexanderenieves, github.com/nievesatla, alexanderEnieves@gmail.com

## Skills
- AI engineering: agentic workflows, MCP servers, RAG pipelines (chunking, embeddings, retrieval), Claude Code, prompt and context engineering, local LLM inference (Ollama, MLX)
- Cloud and data: Azure (Web Apps, Data Factory, Entra ID SSO), data modernization from on-prem to cloud, SQLite, SQL
- Enterprise platforms: Salesforce Service Cloud (AI case routing, automation, KPIs)
- Engineering: Python, JavaScript/TypeScript, React, Node, REST API integration, OAuth 2.0
- Delivery: technical program management for BCM, insurance, aviation, airport, supply chain and construction clients; client-facing solution design; Agile/Scrum
- Self-hosted infrastructure: Raspberry Pi, Linux, Tailscale

## Design
- Clean, fast, mostly text; light and dark mode
- Must work at phone width
- Reuse the existing headshot if Alex supplies it; otherwise leave a placeholder