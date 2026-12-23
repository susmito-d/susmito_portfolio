# Susmito: portfolio

Personal and engineering portfolio of Susmito Datta, founder of TAISU.
Next.js 14 (App Router), TypeScript, Tailwind, self-hosted fonts (Geist, Newsreader).

Live: https://susmito-portfolio.vercel.app

Full guide (adding posts, logs, projects, Google indexing, contact form setup): see [GUIDE.md](GUIDE.md).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| To change              | Edit                          |
| ---------------------- | ----------------------------- |
| Add or edit a project  | `lib/projects.ts`             |
| Add a blog post        | `lib/posts.ts`                |
| Learning log, plan     | `lib/learning.ts`             |
| Email, socials, nav    | `lib/site.ts`                 |
| Colours, type, spacing | `app/globals.css` (top)       |

The Projects page, Home, case studies, Writing pages and `sitemap.ts` all read from those files,
so adding an entry updates everything, including the sitemap.

### Add a project
Add an object to `projects` in `lib/projects.ts`. Set `category` to `original`, `ai-assisted` or `challenge`.
Optional fields (`aiAssistance`, `learned`, `next`, `github`, `demo`) each add a section to the case study
when filled in, and stay hidden when empty.

### Add a post
Add an object to `posts` in `lib/posts.ts`. The body is a list of blocks: `p`, `h2`, `h3`, `ul`, `ol`,
`quote`, `code`, `img`. Optional: `learned`, `references`, `relatedProjects`, `cover`.

### Update the learning log
Add an entry at the top of `log` in `lib/learning.ts`, and update `now` when the focus changes.
Only add what has actually happened.

## Contact form
The form at `/contact` sends messages straight from the visitor's browser to [Web3Forms](https://web3forms.com),
which emails them to you. (Web3Forms' free plan blocks calls made from a server, so there is no API route.)
One-time setup:
1. Go to web3forms.com, enter `susmitodatta@gmail.com`, and copy the access key they email you.
2. Locally: create `.env.local` in the project root with `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_key`, then restart `npm run dev`.
3. In Vercel: Project, Settings, Environment Variables, add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, then redeploy.

Until the key works, the form shows a fallback that opens the visitor's email app with the message filled in.

## SEO (unchanged setup)
`app/sitemap.ts`, `app/robots.ts`, per-page metadata and JSON-LD. URLs `/work` and `/blog` are kept
so existing Google results keep working. Keep the Search Console verification file in `public/`.
