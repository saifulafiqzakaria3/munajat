# Munajat — Project Design Spec & Implementation Plan

> **Portable doc:** This file captures all decisions made during brainstorming. Feed it to any AI tool on any device to get full context on what Munajat is, why the stack was chosen, and what needs to be built.

---

## What Is Munajat?

**Munajat** (منـاجـات, Arabic for "intimate prayer/supplication") is a digital Islamic dhikr counter Progressive Web App (PWA). It lets users count their post-prayer recitations (tasbih) on their phone, inspired by [ZIkirDigital by Rio Studio](https://riostudio.interactivelink.site/ZIkirDigital).

**Project goals (for the builder):**
1. Learn to build and deploy a real web app from scratch to public usage
2. Learn what tech stack fits what type of project
3. Practice practical UI/UX design
4. Use only free services — no paid hosting, no paid database, no paid APIs

**Target users:** Personal use + small Muslim community. Very low expected traffic.

---

## Why This Tech Stack

### Previous stack (being dropped)
The project was originally built in **SvelteKit + Cloudflare Pages**. SvelteKit is capable but less common than React in tutorials, community resources, and job-market demand. Cloudflare Pages also requires a special adapter (`@cloudflare/next-on-pages`) to run Next.js, which adds friction and limits which Next.js features work.

### New stack: Next.js + Tailwind v3 + shadcn/ui + Vercel

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15** (App Router) | Most widely used React framework. Every tutorial, YouTube video, and blog post assumes it. App Router is the modern recommended approach. |
| Language | **TypeScript** | Catches bugs early, better editor support, industry standard. |
| Styling | **Tailwind CSS v3** | Utility-first CSS, extremely popular. v3 chosen over v4 because v4 is very new with limited community resources — less friction for learning. |
| UI Components | **shadcn/ui** | Copy-paste accessible components that live in your codebase (not a black-box dependency). Used for Tabs (dhikr switcher) and future dialogs/modals. Pairs perfectly with Tailwind. |
| PWA | **serwist** | Actively maintained modern library for service workers in Next.js App Router. `next-pwa` is stale; `serwist` is the current community recommendation. |
| Hosting | **Vercel Hobby** (free) | The company that made Next.js. Zero-config deployment — connect GitHub and every push auto-deploys. Free tier is generous for personal/low-traffic projects. CDN included. |
| Database | **None** | localStorage is sufficient for dhikr counters. Counts persist per device, which is the correct UX for a personal counter. No backend needed for Phase 1 or 2. |

---

## Design Language (unchanged from Phase 1)

The visual identity stays the same — do not redesign, just rebuild correctly:

| Token | Value | Usage |
|---|---|---|
| Background | `#0B0F1A` | Dark navy, full-page |
| Text | `#F5F0E8` | Warm cream |
| Accent | `#C9A84C` | Gold — ring arc, active tab, highlights |
| Success | `#22c55e` | Green — ring + text when dhikr is complete |
| Max width | `430px` | Phone-width container, centered on desktop |
| Arabic font | Amiri (Google Fonts) | App name, Arabic dhikr text |
| Latin font | Inter (Google Fonts) | All UI text, transliterations |

---

## App Structure

```
src/
  app/
    layout.tsx           ← Root layout: fonts, theme color meta, PWA manifest link
    page.tsx             ← Main dhikr counter page
    globals.css          ← Tailwind base + CSS custom properties (colors above)
    manifest.ts          ← PWA manifest (Next.js route handler)
  components/
    DhikrTabs.tsx        ← shadcn Tabs: switches between the 3 dhikr items
    CircularRing.tsx     ← Custom SVG ring (gold arc → green on complete, animated)
    TapZone.tsx          ← Tap-anywhere-to-increment zone (filters button/link taps)
    CountDisplay.tsx     ← Current / target text centered inside the ring
  lib/
    data/dhikr.ts        ← Static dhikr data array (see schema below)
    hooks/useCounter.ts  ← localStorage-backed counter state (React custom hook)
  public/
    icon-192.png         ← PWA icon (needs to be created)
    icon-512.png         ← PWA icon (needs to be created)
    robots.txt
```

### Dhikr data schema (`lib/data/dhikr.ts`)
```ts
type Dhikr = {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  target: number;
  source: string; // e.g. "Sahih Bukhari 3113"
};
```

Current 3 dhikr items (post-prayer tasbih from Sahih Bukhari 3113):
1. سُبْحَانَ اللَّهِ — Subhanallah — "Glory be to Allah" — x33
2. الْحَمْدُ لِلَّهِ — Alhamdulillah — "All praise be to Allah" — x33
3. اللَّهُ أَكْبَرُ — Allahu Akbar — "Allah is the Greatest" — x34

### useCounter hook API
```ts
// Reads/writes localStorage key "munajat_counts"
const { count, increment, reset } = useCounter(dhikrId, target);
```

---

## Phase 1: Dhikr Counter Rebuild & Polish (current focus)

**Scope:** Port Phase 1 features from SvelteKit to Next.js, fixing the UI bugs in the process.

### Features
- [ ] Tab switcher for 3 dhikr items (shadcn Tabs)
- [ ] Tap-anywhere zone to increment count (keyboard accessible: Space/Enter)
- [ ] Circular SVG progress ring (gold → green on complete, smooth stroke animation)
- [ ] Count display inside ring (`current / target`)
- [ ] "X remaining" footer / "Alhamdulillah ✓" when complete
- [ ] Reset button per dhikr
- [ ] Haptic feedback via `navigator.vibrate(30)`
- [ ] localStorage persistence (survives page refresh)
- [ ] PWA: installable, standalone, dark theme, Apple PWA meta tags
- [ ] Mobile-first, safe-area insets for notch/home indicator

### UI bug fixes (key improvements over old SvelteKit version)
The centering issues were caused by mixing hardcoded heights with Tailwind utilities. Fix with:
- Layout: `min-h-dvh flex flex-col` on root
- Main area: `flex-1 flex items-center justify-center`
- Container: `max-w-[430px] w-full mx-auto px-4`
- Ring: `w-[75%] aspect-square` — scales to container, not hardcoded px

### Implementation Steps
1. Scaffold new Next.js project: `npx create-next-app@latest munajat --typescript --tailwind --app --src-dir`
2. Install shadcn/ui: `npx shadcn@latest init` → configure with dark theme, neutral base color
3. Add shadcn Tabs component: `npx shadcn@latest add tabs`
4. Install serwist for PWA support
5. Set up global CSS custom properties for the color tokens above
6. Add Google Fonts (Amiri + Inter) via `next/font/google`
7. Create `lib/data/dhikr.ts` with the 3 dhikr items
8. Build `useCounter` hook with localStorage
9. Build `CircularRing`, `TapZone`, `CountDisplay` components
10. Build `DhikrTabs` wrapping shadcn Tabs
11. Wire up `app/page.tsx`
12. Configure PWA manifest and serwist service worker
13. Create PWA icons (192px and 512px)
14. Test on mobile (install as PWA, verify haptics, verify localStorage)
15. Push to GitHub → connect to Vercel → deploy

---

## Phase 2: Du'a Section (future, not current focus)

A curated collection of du'a from the Sunnah, with Arabic text, transliteration, translation, and source reference.

- **Data:** Static JSON/TS file — no database needed
- **Route:** `/dua` page
- **Design:** List view → detail view per du'a

---

## Phase 3: Prayer Times (future, not current focus)

Simple static display of 5 daily prayer times based on user's location.

- **API:** [Aladhan API](https://aladhan.com/prayer-times-api) — completely free, no auth needed
- **Implementation:** Client-side fetch on page load using `navigator.geolocation`
- **Display:** Just the times (Fajr, Dhuhr, Asr, Maghrib, Isha) — no countdown, no notifications
- **Route:** `/prayer-times` page

No backend needed. Fetch directly from client.

---

## Deployment: Vercel Step-by-Step

1. Push code to a **GitHub repository** (public or private, both work)
2. Go to [vercel.com](https://vercel.com) → sign up with GitHub (free Hobby plan)
3. Click "Add New Project" → import the GitHub repo
4. Vercel auto-detects Next.js — no config needed. Click Deploy.
5. Every future `git push` to `main` auto-deploys. Done.

**Custom domain (optional, free via Vercel):** You get `<project-name>.vercel.app` for free. If you want a custom domain, buy one separately (not required).
