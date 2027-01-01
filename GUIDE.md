# তোমার Website চালানোর Guide

এই guide-এ যা আছে: website কীভাবে নিজে চালাবে, নিজের growth-এর সাথে কীভাবে বাড়াবে, Google-এ নতুন পাতা কীভাবে index করাবে, contact form-এর email কীভাবে চালু করবে, লেখা আর learning log কীভাবে যোগ করবে।

একটা নিয়ম সবকিছুর ওপরে: **শুধু যা সত্যিই হয়েছে তা-ই site-এ লেখো।** যা শিখেছ, যা বানিয়েছ, যা এখনো হয়নি সেটা "In progress" বা "Coming soon" লেখো। এই site-এর শক্তি এটাই, কারণ তুমি সৎ।

---

## ১. সবকিছু কোথায় আছে

Website-এর বেশিরভাগ কাজ তুমি **কোনো design না ছুঁয়েই** করতে পারবে। শুধু নিচের ফাইলগুলো বদলাও:

| কী বদলাবে | কোন ফাইল |
|---|---|
| নতুন project, project-এর তথ্য | `lib/projects.ts` |
| নতুন লেখা (article) | `lib/posts.ts` |
| Learning log, "এখন কী শিখছি", checkpoint, বই | `lib/learning.ts` |
| Email, social link, menu | `lib/site.ts` |
| Home-এর "Right now" লাইনগুলো | `app/page.tsx` |
| About-এর লেখা | `app/about/page.tsx` |
| TAISU পাতার লেখা | `app/taisu/page.tsx` |
| রং, font, spacing | `app/globals.css` (একদম ওপরে) |
| AI-এর জন্য site-এর সারসংক্ষেপ | নিজে তৈরি হয় (`app/llms.txt/route.ts`), হাতে বদলাতে হয় না |
| ছবি | `public/` ফোল্ডার |

Projects পাতা, Home, case study, Writing, আর sitemap, সব একই ফাইল থেকে পড়ে। তাই `lib/projects.ts`-এ একটা project যোগ করলে সব জায়গায় আসবে, আবার আলাদা করে কিছু করতে হবে না।

### বদলানোর পর কীভাবে live করবে

```bash
npm install            # শুধু প্রথমবার
npm run dev            # http://localhost:3000 এ দেখো
npm run build          # push করার আগে অবশ্যই চালাও; error থাকলে এখানেই ধরা পড়বে
git add .
git commit -m "Add first article"
git push
```

`git push` করলে Vercel নিজে নতুন version live করে দেয়। কয়েক মিনিট লাগে।

---

## ২. Contact form থেকে email পাওয়া (একবারের setup)

Form তৈরি আছে, শুধু message তোমার email-এ পৌঁছানোর জন্য একটা বিনামূল্যের key লাগবে। **Form সরাসরি ভিজিটরের browser থেকে Web3Forms-এ message পাঠায়।** (আগে আমি এটা server দিয়ে পাঠানোর ব্যবস্থা করেছিলাম, কিন্তু Web3Forms-এর free plan server থেকে পাঠানো বন্ধ রাখে, তাই বদলে দিয়েছি।)

1. **web3forms.com**-এ যাও।
2. `susmitodatta@gmail.com` দাও। তারা ওই email-এ একটা **access key** পাঠাবে।
3. **Laptop-এ test করতে:** project-এর root-এ (যেখানে `package.json` আছে) `.env.local` নামে ফাইল বানাও। ভেতরে একটাই লাইন:
   ```
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=তোমার_key
   ```
   তারপর **`npm run dev` বন্ধ করে আবার চালাও।** ফাইল বদলালে dev server নিজে থেকে নতুন মান পড়ে না।
4. **Live site-এর জন্য:** Vercel-এ project খুলে *Settings → Environment Variables*। Name: `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, Value: তোমার key, সব environment টিক দাও।
5. *Deployments → সবচেয়ে ওপরেরটা → Redeploy*। Variable বদলালে redeploy না করলে কাজ করে না, কারণ মানটা build-এর সময় ঢোকে।
6. `/contact` থেকে একটা test message পাঠাও। Inbox আর **Spam** দুটোই দেখো।

**কাজ না করলে এই ক্রমে দেখো:**
- ফাইলের নাম হুবহু `.env.local` কিনা। Windows-এ ভুল করে `.env.local.txt` হয়ে যায় (file extension লুকোনো থাকলে চোখে পড়ে না)।
- ফাইল project-এর root-এ আছে কিনা (`app` ফোল্ডারের ভেতরে নয়)।
- লাইনে `=`-এর দুই পাশে ফাঁকা জায়গা বা উদ্ধৃতি চিহ্ন (`"`) নেই তো।
- Variable-এর নাম হুবহু `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` কিনা (`NEXT_PUBLIC_` সহ)।
- Dev server আবার চালিয়েছ কিনা।
- Browser-এ F12 চেপে *Console* tab খোলো, তারপর form পাঠাও। আমি error-এর কারণ ওখানে লিখে রাখি। যেমন "key is missing" বা Web3Forms কেন ফিরিয়ে দিল।

**মনে রাখো:**
- Web3Forms-এর access key **গোপন নয়**, ওটা তোমার email-এর একটা ছদ্মনাম, সবার সামনে থাকলেও সমস্যা নেই। তাই `NEXT_PUBLIC_` নামে রাখা ঠিক।
- Free plan-এ মাসে ২৫০টা message পর্যন্ত। বেশি হলে paid plan লাগবে।
- **Live site নিয়ে একটা সতর্কতা:** Web3Forms-এর নিজের docs-এ লেখা আছে, কিছু বিনামূল্যের subdomain (যেমন `*.vercel.app`) তাদের free plan-এ আটকে যেতে পারে, তখন নিজের domain বা paid plan লাগে। আমি সেটা নিজে পরীক্ষা করতে পারিনি। তাই live site-এ test message পাঠিয়ে দেখো। না এলে আমাকে console-এর লেখাটা দাও, আমি অন্য পথ (যেমন Resend) দেখিয়ে দেব।
- Key না থাকলে বা পাঠানো ব্যর্থ হলে form ভিজিটরকে "Open my email app" button দেখায়, আগে থেকে লেখা message সহ। তাই কোনো message হারাবে না।
- Spam আটকাতে hidden honeypot আছে, আর Web3Forms নিজেও spam ছাঁকে।

---

## ৩. Google-এ index করানো

### তোমার অবস্থা
Site-টা Google Search Console-এ verify করা আছে (`public/`-এ verification ফাইল আছে, **সেটা কখনো মুছো না**)। `sitemap.xml` আর `robots.txt` আপনা-আপনি তৈরি হয়, তাই নতুন পাতা sitemap-এ নিজে থেকেই ঢোকে।

### নতুন পাতা যোগ হলে
1. Search Console খোলো।
2. ওপরের search bar-এ নতুন পাতার পুরো URL বসাও (যেমন `https://susmito-portfolio.vercel.app/blog/learning-linux`)।
3. **URL Inspection** result এলে "Request indexing" চাপো।
4. একই URL বারবার request কোরো না। একবারই যথেষ্ট, আর Google-এর দৈনিক সীমা আছে।

### এখন যে পাতাগুলো request করবে (এই ক্রমে)
1. `/` (Home)
2. `/about`
3. `/work/aeon-shield`
4. `/work`
5. `/learning`
6. `/taisu`
7. `/contact`
8. `/blog`

প্রথম দুটো সবচেয়ে জরুরি, কারণ ওখানেই তোমার পুরো নাম আর পরিচয় আছে।

### কত সময় লাগবে
সাধারণত কয়েক দিন থেকে কয়েক সপ্তাহ। কোনো নিশ্চয়তা নেই। Index হয়েছে কিনা দেখতে: Google-এ `site:susmito-portfolio.vercel.app` লিখে search করো, অথবা Search Console-এর *Pages* রিপোর্ট দেখো।

### "Susmito" খুঁজলে তোমাকে পাওয়ার জন্য
এটা একদিনে হয় না, তবে এগুলো সাহায্য করে:
- সব জায়গায় একই নাম ব্যবহার করো: **Susmito Datta**।
- GitHub, LinkedIn, X, Instagram আর Facebook-এর bio-তে নিজের website-এর link দাও। Site-এ আগেই এই profile-গুলোর link আছে, দুই দিক থেকে link থাকলে Google বুঝতে পারে এগুলো একই মানুষের।
- LinkedIn বা X-এ নতুন লেখা share করার সময় সেই লেখার link দাও।
- নিয়মিত নতুন content (লেখা, learning log) যোগ করো। Google সক্রিয় site বেশি গুরুত্ব দেয়।
- "Susmita" নামের মানুষের সাথে গুলিয়ে ফেলা পুরোপুরি আটকানো আমার হাতে নেই। আমি title, structured data আর পুরো নাম শক্ত করেছি।

### Search Console দেখার অভ্যাস (মাসে একবার)
- *Performance*: কোন শব্দে মানুষ তোমাকে খুঁজছে আর কতবার দেখেছে।
- *Pages*: কোন পাতা index হয়নি আর কেন।
- *Sitemaps*: `sitemap.xml` "Success" আছে কিনা।

### ঐচ্ছিক, পরে
- **Bing Webmaster Tools** (bing.com/webmasters): একবার site যোগ করলে Bing-এও আসবে।
- **নিজের domain:** এখন site-এর ঠিকানা `susmito-portfolio.vercel.app`। নাম মনে রাখা সহজ হয় এমন domain (যেমন তোমার নামে) কিনলে ভালো, কিন্তু domain বদলালে `lib/site.ts`-এর `BASE_URL` বদলাতে হবে আর Search Console-এ নতুন property করে আবার sitemap দিতে হবে। তাড়া নেই। যেদিন করবে, আমাকে বললে ধাপগুলো সাজিয়ে দেব।
- Vercel-এর *Analytics* tab চালু করলে কত মানুষ আসছে দেখা যায় (site-এ কোড আগে থেকেই আছে)। Local-এ চালালে console-এ একটা 404 দেখলে চিন্তা কোরো না, ওটা শুধু local-এ হয়।

---

## ৪. লেখা (Writing) যোগ করা

লেখা মানে `lib/posts.ts`-এর `posts` তালিকায় একটা object যোগ করা। Design কিছু বদলাতে হবে না। যোগ করার পর আপনা-আপনি আসবে: Writing পাতার featured জায়গা বা grid, নিজের আলাদা URL, "No. 001"-এর মতো ক্রমিক নম্বর, reading time, sitemap-এ জায়গা।

### উদাহরণ

```ts
export const posts: Post[] = [
  {
    slug: "learning-linux-first-week",        // URL হবে /blog/learning-linux-first-week
    title: "My first week learning Linux",
    subtitle: "What I tried, what broke, and what I understood",   // ঐচ্ছিক
    date: "2026-12-28",                        // YYYY-MM-DD
    category: "Learning journal",
    summary: "Two sentences that say what this post is about.",   // card আর Google-এ দেখায়
    body: [
      { type: "p", text: "First paragraph." },
      { type: "h2", text: "A section heading" },
      { type: "ul", items: ["First point", "Second point"] },
      { type: "code", code: "ls -la\ncd projects" },
      { type: "img", src: "/blog/terminal.png", alt: "My terminal", caption: "Optional caption" },
      { type: "quote", text: "A line worth remembering" },
    ],
    authorNote: "What this made me think, in my own words.",       // ঐচ্ছিক, "From me"
    learned: ["One thing I learned", "Another thing"],            // ঐচ্ছিক
    references: [{ title: "Ubuntu docs", url: "https://ubuntu.com/tutorials" }],  // ঐচ্ছিক
    relatedProjects: ["aeon-shield"],                              // ঐচ্ছিক
  },
];
```

### Cover ছবি (চার ধাপের ক্রম, নিজে থেকে বাছাই হয়)
1. **লেখার নিজের `cover`:** `lib/posts.ts`-এ `cover: "/blog/linux-first-week.jpg"` লিখলে সেটাই আসে।
2. **লেখার নম্বর ধরে ছবি:** `public/blog/article-001-cover.png`। নম্বরটা লেখার ক্রমিক নম্বর ("No. 001" = সবচেয়ে পুরোনো লেখা)। ফাইলটা রাখলেই কাজ করে, কোডে কিছু লিখতে হয় না।
3. **Category-র ছবি:** `cover-technical.png`, `cover-learning-journal.png`, `cover-project-stories.png`, `cover-research-ideas.png`, `cover-personal-reflections.png`।
4. **কিছু না থাকলে** typographic cover (category-র নাম আর "No. 003")।

প্রতিটার dark সংস্করণের জন্য নামের শেষে `-dark` বসাও (`article-001-cover-dark.png`)। dark ছবি না থাকলে dark theme-এও light ছবিটাই দেখায়।
ফাইল `.jpg`, `.png` বা `.webp` হতে পারে। ছবির মাপ 16:10 (যেমন 1200×750), আর বড় ফাইলকে ছোট করে নাও।

### Category (এই পাঁচটার একটা বেছে নাও)
`Technical`, `Learning journal`, `Project stories`, `Research & ideas`, `Personal reflections`

### ছোট ছোট নিয়ম
- `slug` ছোট হাতের ইংরেজি, শব্দের মাঝে `-`। কখনো বদলিয়ো না, কারণ বদলালে Google-এর পুরোনো লিংক ভেঙে যাবে।
- লেখায় `"` চিহ্ন বসাতে হলে সামনে `\` দাও, নয়তো লেখাটা backtick `` ` `` দিয়ে ঘিরে দাও।
- `h2` তিনটা বা তার বেশি হলে article-এ আপনা-আপনি "On this page" সূচি আসে।
- নতুনতম লেখা নিজে থেকে featured হয়। অন্যটাকে ওপরে রাখতে চাইলে সেটায় `featured: true` দাও।
- ছবি দিলে `public/blog/` ফোল্ডারে রাখো, path শুরু হবে `/blog/...` দিয়ে। Cover ছবির জন্য `cover: "/blog/linux-cover.jpg"` দাও (প্রায় 1200×750, 300KB-এর নিচে)। Cover না দিলে typographic cover আসে। ছবি থাকলে শুধু ছবি আসে, তার ওপর লেখা বসে না।
- ছবি ছোট করে নাও (squoosh.app বা `convert`), নয়তো site ধীর হবে।
- লেখা পরে বদলালে `updated: "2027-01-05"` যোগ করো।

### কীভাবে লিখবে (আমার সৎ পরামর্শ)
- পাঠক আগে নিজে তুমি। কয়েক বছর পরে তুমি যেন বুঝতে পারো তখন কী ভেবেছিলে।
- যা সত্যিই করেছ সেটা লেখো, যা জানো না সেটা "জানি না" লেখো। এতে বিশ্বাসযোগ্যতা বাড়ে।
- একটা ভালো কাঠামো: **কী করতে চেয়েছিলাম → কী করলাম → কোথায় আটকালাম → কী বুঝলাম → এরপর কী।**
- নিখুঁত হওয়ার জন্য অপেক্ষা কোরো না। ছোট একটা সৎ লেখা ভালো, সম্পূর্ণ একটা লেখা যা কখনো ছাপা হয়নি তার চেয়ে।
- প্রথম লেখা Linux নিয়েই হোক, তুমি এটাই শিখছ। কয়েকটা command, কয়েকটা ভুল আর শেষে তুমি কী বুঝলে।

---

## ৫. Learning log আর "এখন কী শিখছি"

সব `lib/learning.ts`-এ।

### নতুন log entry (সবসময় **ওপরে** বসাও, নতুনতম আগে)
```ts
export const log: LogEntry[] = [
  {
    date: "2026-12-20",
    label: "20 Dec 2026",
    text: "Finished the Linux file system and permissions chapters.",
  },
  // পুরোনো entry নিচে থাকবে
];
```

### Phase বদলালে বা নতুন বিষয় ধরলে
```ts
export const now = {
  phase: "Phase 0 · Foundation and development environment",
  focus: "Linux fundamentals: Ubuntu, the terminal and Bash",
  short: "Learning Linux, the first step of my AI engineering plan",
};
```
`focus` বদলালে Home-এর "Right now", About-এর facts আর Learning পাতা একসাথে বদলায়। `short` Home-এর ওপরের ছোট লাইন।

### Course আর link (resources)
`lib/learning.ts`-এর `resources` তালিকায় নতুন course বা link যোগ করো:
```ts
{ topic: "uv", title: "ঠিক নামটা এখানে লেখো", note: "এক লাইনে কী এটা", url: "https://...", added: "2027-01-05" },
```
- **প্রতিটা link-এর একটা নাম দাও** (`title`)। শুধু URL দেখালে পাতা কুৎসিত দেখায়। YouTube link থেকে `?si=...` অংশটা বাদ দিও।
- `added` হলো যেদিন থেকে link-টা ব্যবহার শুরু করেছ। পাতায় "Added 5 Jan 2027 · Phase 2"-এর মতো দেখায়, Phase তারিখ থেকে নিজে ঠিক হয়।
- **সাম্প্রতিক ১০টা link** খোলা থাকে। পুরোনোগুলো যে Phase-এ যোগ হয়েছিল সেই Phase অনুযায়ী ভাঁজ হয়ে থাকে।
- লেখার ভেতরের `references`-এও একই নিয়ম: `{ title: "নাম", url: "..." }`।

### Log বড় হলে (নিজে নিজেই সামলায়)
- **সাম্প্রতিক ১০টা entry** খোলা থাকে। বাকিগুলো **মাস অনুযায়ী ভাঁজ** হয় ("January 2027 · 22 entries")। Log একটাই, সব Part-এর entry এক জায়গায়।
- প্রতিটা entry-র তারিখের পাশে তার Phase দেখায় ("20 Dec 2026 · Phase 0")। Phase তারিখ থেকে নিজে ঠিক হয়। দুটো Phase একসাথে চললে কোনটা হবে বাছতে entry-তে `phase: "phase-3"` লিখতে পারো, নইলে লাগে না।
- `label` লেখা এখন ঐচ্ছিক। না লিখলে `date` থেকে তৈরি হয়।

### Plan-এর তিনটা Part আর Phase
Plan তিন ভাগে: **Core Track, Supporting skills, Advanced specialization**। মোট ১৯টা Phase (`TOTAL_PHASES`)। কোনো Part-এ Phase না থাকলে সেটা "Not started yet" দেখায়, Phase যোগ করলেই চালু হয়।

নতুন Phase শুরু করতে `phases` তালিকার শেষে একটা object যোগ করো, **কোন Part-এর** সেটাসহ:
```ts
{ id: "phase-1", title: "Phase 1 · Python and mathematics", part: "core", start: "2027-01-05" },
```
- একই Part-এ পরের Phase শুরু হলে আগেরটা নিজে "Completed" হয়। আলাদা Part-এ Phase একসাথে চলতে পারে।
- Part বদলে গেলে বা হাতে শেষ করতে চাইলে আগের Phase-এ `end: "2027-01-04"` দাও।
- আগের Phase-এ এক লাইনের `summary` (কী শেষ করলে) দিলে সেটা Completed অবস্থায় দেখায়।
- শেষ হওয়া Phase বাদ যায় না, পাতায় থেকে যায়, আর "N of 19 phases completed" নিজে গোনে।
- Phase শুরুর দিন `now` (`phase`, `focus`, `short`) হালনাগাদ করতে ভুলো না।

### "To revisit" pointer (আবার শেখার চিহ্ন)
কোনো log entry-তে এই দুটো লাইন যোগ করলে সেটা পাতার "To revisit" তালিকায় ওঠে:
```ts
revisit: "partial",          // "partial" = অল্প বুঝেছি, "again" = ভালো করে শিখতে হবে
revisitTopic: "systemd",     // তালিকায় যে ছোট নামে দেখাবে
```
আবার শিখে নিলে `revisited: "2027-01-20"` যোগ করো। তখন তালিকা থেকে সরে যায়, আর log-এ "Revisited 20 Jan 2027" দেখায়।

### নিয়ম
- Log-এ শুধু শেষ করা কাজ। "শিখব" বা "শিখছি" এখানে নয়, ওটা `now`-এ।
- সপ্তাহে একবার ৫ মিনিট দাও। একটা ছোট লাইনই যথেষ্ট।
- Checkpoint (Month 6, 12…) পার হলে ওই তারিখের log-এ লেখো কী পাওয়া গেল। চাইলে সেটা নিয়ে একটা লেখাও দাও।
- `exercises` তালিকায় কিছু দিলে Learning পাতায় "Practice" অংশ নিজে দেখা যাবে। খালি থাকলে অংশটাই লুকোনো থাকে।
- `books` তালিকায় বই যোগ বা বাদ দাও।

---

## ৬. Project যোগ করা বা বদলানো

`lib/projects.ts`-এ AEON SHIELD-এর পাশে আরেকটা object যোগ করো। সবচেয়ে ছোট রূপ:

```ts
{
  slug: "my-next-project",
  name: "My Next Project",
  category: "original",          // "original" | "ai-assisted" | "challenge"
  status: "In progress",         // "Shipped" | "In progress" | "Prototype"
  tag: "Python",
  blurb: "One line on what it is.",
  image: "/projects/my-next-project.jpg",   // 1216×719 এর কাছাকাছি, public/projects/ এ রাখো
  role: "What I did on it.",
  challenge: "The problem and what was hard.",
  approach: "How I went about it.",
  whatBuilt: "What exists now.",
  tech: ["Python", "Pygame"],
  result: "What happened.",
}
```

### ঐচ্ছিক অংশ (ভরলে case study-তে নিজে থেকে section আসে, খালি থাকলে লুকোনো)
`background` (কোথা থেকে শুরু), `aiAssistance` (AI কোথায় সাহায্য করেছে), `learned`, `next`, `github`, `demo`, `features` (বুলেট তালিকা)।

- **AEON SHIELD GitHub-এ public করলে:** `github: "https://github.com/susmito-d/aeon-shield"` লিখে দাও, "GitHub" link নিজে আসবে। এরপর `next` আর `status` হালনাগাদ করো।
- **AI সাহায্যের কথা লেখা বা না লেখা তোমার সিদ্ধান্ত।** লিখতে চাইলে `aiAssistance`-এ এক-দুই লাইন লিখলেই "How I used AI" অংশ আসে। কেউ project নিয়ে প্রশ্ন করলে যা সত্যি সেটাই বলতে পারা সবচেয়ে নিরাপদ।
- তিনটা group আছে: Original, AI-assisted, Real-world challenges। যেটা খালি সেখানে "None yet" দেখায়।
- Hackathon বা বাস্তব কোনো কাজ করলে `category: "challenge"` দিয়ে লেখো।

---

## ৭. Growth-এর সাথে site কীভাবে বাড়াবে

### সাপ্তাহিক (১৫ মিনিট)
- Learning log-এ এই সপ্তাহের কাজ যোগ করো।
- `now.focus` এখনো ঠিক আছে কিনা দেখো।

### কোনো বিষয় শেষ করলে
- একটা লেখা লেখো (এমনকি ছোট), আর Search Console-এ সেই URL-এ "Request indexing" দাও।
- LinkedIn বা X-এ link দিয়ে share করো।

### মাসিক (৩০ মিনিট)
- Search Console দেখো (কোন শব্দে তোমাকে খুঁজছে)।
- Project-এর status ঠিক আছে কিনা দেখো।
- Home-এর "Right now" লাইনগুলো (`app/page.tsx`) বর্তমান অবস্থার সাথে মিলছে কিনা দেখো।

### ছয় মাসে একবার (checkpoint)
- Checkpoint পাশে লেখা বদলাও (`checkpoints` তালিকা), যা হয়েছে সেটা log-এ লেখো।
- About-এর "What I'm doing now" আর "Where I'm headed" নতুন করে পড়ো, এখনো সত্যি কিনা দেখো।
- `app/layout.tsx`-এর description বর্তমান অবস্থার সাথে মেলাও। (`/llms.txt` নিজে হালনাগাদ হয়।)

### জীবনে বড় কিছু বদলালে যা যা হালনাগাদ করবে
| কী বদলাল | কোথায় বদলাবে |
|---|---|
| TAISU নাম বদলাল বা company হলো | `app/taisu/page.tsx`, `app/about/page.tsx` (FAQ আর "Where I'm headed"), `app/layout.tsx` |
| নতুন email বা social account | `lib/site.ts` |
| নতুন পরিচয় (কাজ, পড়াশোনা) | `app/page.tsx`, `app/about/page.tsx`, `app/layout.tsx`-এর description |
| নতুন ছবি | `public/me.jpg` ফাইল বদলাও (নাম একই রাখো) |

### Site ছোট থাকুক
- সব কিছু একসাথে যোগ কোরো না। প্রতি মাসে একটা ভালো project বা লেখা, দশটা অর্ধেক কাজের চেয়ে ভালো।
- যা ভবিষ্যতে করবে সেটা "শীঘ্রই" লিখে ফেলে রেখো না। করলেই লেখো।

---

## ৮. সমস্যা হলে

| সমস্যা | কী করবে |
|---|---|
| `npm run build` error দেয় | Error-এ যে ফাইল আর লাইন লেখা সেখানে দেখো। বেশিরভাগ সময় একটা কমা বা উদ্ধৃতি চিহ্ন বাদ গেছে। |
| লেখা Writing-এ আসছে না | `slug` আগের কোনোটার সাথে মিলে যাচ্ছে কিনা, `date` ঠিক `"2026-12-28"` ধরনের কিনা দেখো। |
| ছবি আসছে না | Path `/` দিয়ে শুরু হয়েছে কিনা, আর ফাইলটা `public/` ফোল্ডারের ভেতরে আছে কিনা দেখো। বড়-ছোট হাতের অক্ষরও মিলতে হবে। |
| Form থেকে email আসছে না | §২-এর "কাজ না করলে" তালিকা ক্রমে দেখো: `.env.local`-এর নাম, dev server আবার চালানো, আর F12 → Console-এ কারণ। |
| Google-এ পাতা আসছে না | কয়েক সপ্তাহ অপেক্ষা করো, Search Console-এ URL Inspection দিয়ে দেখো Google কী বলছে। |
| Dynamic পাতা (যেমন `/blog/[slug]`) 404 দেয় | তোমার Next.js 16-এ `params` একটা Promise। কোডে `const { slug } = await params;` লিখতে হয় (এই zip-এ করা আছে)। নতুন dynamic পাতা বানালে একই নিয়ম। |
| Push করলে site বদলাচ্ছে না | Vercel-এর *Deployments* tab-এ দেখো build ব্যর্থ হয়েছে কিনা। |

কিছু আটকে গেলে এই guide আর error-এর লেখাটা আমাকে দেখাও, ঠিক করে দেব।
