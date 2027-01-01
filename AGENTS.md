<!-- BEGIN:project-notes -->

## Project notes for AI assistants

This is Susmito Datta's personal portfolio (Next.js App Router, TypeScript, plain CSS). He plans the design, structure and content; assistants help with code. Please keep to these rules.

**Content is honest.** The site only says what he has actually done. Unfinished work is labelled "In progress" or "Coming soon". Do not invent experience, results, dates or quotes. TAISU is a name, not a registered company, and he is not presented as a founder or CEO. Case studies describe how a project was built; they mention AI help only where he has chosen to.

**Where things live.** Content is data, not markup:
- `lib/projects.ts` for projects, `lib/posts.ts` for articles, `lib/learning.ts` for the learning log, phases, links, checkpoints and books, `lib/site.ts` for email, socials and navigation.
- Phases and the plan's three parts are worked out from dates and the `part` field in `lib/learning.ts`. `lib/learning-utils.ts` holds that logic.
- `/llms.txt` is generated from those data files (`app/llms.txt/route.ts`). Do not hand-edit a static copy.

**Keep the change small.**
- Do not edit `app/globals.css` unless he asks. New styles go in a CSS Module next to the component.
- Keep the public URLs (`/work`, `/blog`, `/learning`, ...). They are already indexed by Google.
- Keep the visual style: flat surfaces, hairline borders, two typefaces, no gradients, glows or glass effects.
- Dynamic route `params` is a Promise in this Next.js version: use `const { slug } = await params`.
- Run `npm run build` before finishing. It must pass.

**Do not commit secrets.** The contact form key lives in `.env.local` and in Vercel's environment variables.

<!-- END:project-notes -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
