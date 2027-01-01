# Susmito Datta · Portfolio

My personal and engineering portfolio: what I build, what I am learning, and what I write.

**Live site:** https://susmito-portfolio.vercel.app

## What is on the site

- **Projects**: a case study for each project, describing how it was built.
- **Learning**: a public, dated learning log for my self-taught AI engineering plan, with phases, six-month checkpoints, the courses and links I learn from, and a list of things I still need to revisit.
- **Writing**: articles on programming, Linux and learning, with categories, search and a table of contents.
- **Contact**: a short step-by-step form that sends me a message.
- Light and dark themes, a sitemap, structured data and an `llms.txt` file.

## How it is built

Next.js (App Router), React, TypeScript and plain CSS, deployed on Vercel. Fonts are self-hosted with Fontsource (Geist and Newsreader). The contact form uses Web3Forms.

There is no database or CMS. The content lives in a few data files in `lib/`, so adding a project, an article or a log entry means editing one file and needs no design work.

The design, structure, plan and content are mine. I used an AI coding assistant to help write the code, and the text is in my own words, refined with AI.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

The contact form needs a free access key from [web3forms.com](https://web3forms.com). Put it in a `.env.local` file in the project root:

```
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_key
```

Without a key the form still works: it offers to open the visitor's email app with the message filled in.

## Project structure

| Path | What it holds |
| --- | --- |
| `app/` | The pages and routes |
| `components/` | Shared interface pieces |
| `lib/projects.ts` | Projects and their case studies |
| `lib/posts.ts` | Articles |
| `lib/learning.ts` | Learning log, phases, links, checkpoints and books |
| `lib/site.ts` | Email, social links and navigation |
| `public/` | Images, logos and the search verification file |
