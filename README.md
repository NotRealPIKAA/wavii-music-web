# 🎵 Wavii Music — Next.js Website

A beautiful, production-ready multi-page Discord music bot website built with **Next.js 14 App Router**.

## 📁 Pages

| URL | Description |
|-----|-------------|
| `/` | Home — Hero, terminal, features, CTA |
| `/commands` | Commands — Tab UI with module cards |
| `/premium` | Premium — Plans, comparison table |
| `/about` | About — Story, values, tech stack |
| `/faq` | FAQ — Search + accordion |
| `/team` | Team — Roles, Discord profile links |

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm run start
```

### 4. Export as static site (for hosting on Vercel/Netlify/Cloudflare)
The `next.config.js` has `output: 'export'` — after `npm run build`, the `out/` folder is your deployable site.

## 🌐 Deployment

### Vercel (Recommended — 1 click)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Click Deploy ✅

### Netlify
1. Push to GitHub
2. Connect repo at [netlify.com](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `out`

### Cloudflare Pages
Same as Netlify. Build command `npm run build`, output `out`.

## 🎨 Customization

### Change bot name / links
- Edit team member names/Discord IDs in `src/app/team/page.tsx`
- Update invite/support links in `src/app/layout.tsx` (search `href="#"`)
- Update stats in `src/app/page.tsx` (the CountUp components)

### Colors
All colors are CSS variables in `src/app/globals.css` under `:root { }`.

Main accent is `--a: #7c3aed` (violet), secondary is `--p: #db2777` (magenta).

## 📦 Tech Stack

- **Next.js 14** — App Router, TypeScript
- **React 18** — Client components for interactivity
- **Space Mono** — Monospace font for terminal/code style
- **Outfit** — Clean sans-serif for body text
- **Pure CSS** — No Tailwind, no UI library, full custom design system
