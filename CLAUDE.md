# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # dev server on localhost:3000
npm run build    # production build (run before pushing)
npm run lint     # ESLint
```

No test suite yet. Visual verification via Playwright MCP (`browser_navigate` + `browser_take_screenshot`) is the primary way to confirm UI changes.

## Stack gotchas

**Tailwind v4** — CSS-first, no `tailwind.config.js`. All theme tokens live in `src/app/globals.css` inside `@theme inline`. Custom tokens follow the pattern `--color-gold: var(--gold)` (Tailwind token → CSS var). Use canonical spacing values like `max-w-107.5` (not `max-w-[430px]`).

**shadcn uses Base UI, not Radix** — `src/components/ui/tabs.tsx` wraps `@base-ui/react/tabs`. The active tab state attribute is `data-active`, not `data-[state=active]`. Active tab styles in `DhikrTabs.tsx` must use `data-active:` prefix.

**Always dark** — the app forces `.dark` on `<html>` and has no light-mode UI. Only the `.dark {}` block in `globals.css` matters for the actual palette. The `:root {}` block holds shadcn defaults that are never rendered.

**SSR-safe localStorage** — `useCounter` reads counts through `useSyncExternalStore`: the server snapshot is `0` and the client snapshot comes from an in-memory cache loaded lazily from `localStorage`. Never read `localStorage` at module scope, and don't call `setState` in an effect to sync it (lint rule `react-hooks/set-state-in-effect`).

## Architecture

```
src/
  app/
    globals.css      ← all design tokens + keyframe animations (bead-light, strand-bloom)
    layout.tsx       ← fonts (Inter + Amiri), viewport, PWA meta; forces dark class on <html>
    page.tsx         ← phone-frame card shell (max-w-107.5); renders <DhikrTabs>
  lib/
    data/dhikr.ts    ← static array of 3 dhikr items (id, arabic, transliteration, translation, target, source)
    hooks/useCounter.ts ← localStorage-backed counter; storage key "munajat_counts" (JSON object keyed by dhikr id)
  components/
    DhikrTabs.tsx    ← tab shell + DhikrPanel; one panel per dhikr (Arabic text block, TapZone, footer)
    TapZone.tsx      ← tap/keyboard increment handler; filters button/link clicks; wraps BeadStrand
    BeadStrand.tsx   ← SVG prayer-bead ring; beads light amber radial-gradient as counted; bloom on completion
    ui/tabs.tsx      ← shadcn Tabs built on @base-ui/react/tabs (do not edit)
```

Data flows strictly down: `dhikrList` → `DhikrPanel` → `useCounter` → `TapZone` → `BeadStrand`.

## Design system

Palette is warm-velvet (no blue anywhere):
- Background: `#0C0805` (velvet)
- Foreground: `#EDE0C4` (warm cream)
- Gold: `#C9A84C` (`--gold`), bright: `#E7B84E` (`--gold-bright`)
- Bead unlit: `#241A11`, cord: `#3A2A16`

Fonts: **Amiri** (`font-arabic`) for all Arabic text, **Inter** (`font-sans`) for Latin/numerals. Counters use `tabular-nums`. Arabic elements always get `dir="rtl" lang="ar"`.

## Deployment

Vercel Hobby (free). Every push to `main` auto-deploys. Live URL: `https://munajat-eight.vercel.app/`
