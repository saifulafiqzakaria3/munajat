# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui + Vercel Hobby (free). PWA via service worker. No database — localStorage only.

## Users

Muslims performing post-prayer dhikr (remembrance of Allah). Used immediately after salah, phone in hand, in quiet personal moments. Low-traffic personal and small-community app.

## Product Purpose

A digital tasbih (prayer bead) counter that lets users track their post-prayer recitations (Subhanallah × 33, Alhamdulillah × 33, Allahu Akbar × 34) from Sahih Bukhari 3113. Counts persist across sessions via localStorage. Built as a learning project to practice full-stack deployment.

## Positioning

Sunnah-sourced dhikr with hadith attribution, offline-capable as a PWA, always free, no account required. Extends to du'a (Phase 2) and prayer times (Phase 3).

## Operating Context

Used on mobile in portrait orientation, usually right after salah. Low ambient light common (evening prayer). One-handed use while seated. The act is meditative — interruptions and cognitive load must be minimal.

## Capabilities and Constraints

- 3 dhikr items (hardcoded), tab-switched
- Circular SVG progress ring (gold → green on completion)
- Tap-anywhere counter zone with haptic feedback
- localStorage persistence (no account, no sync)
- PWA: installable, standalone, dark theme, Apple PWA meta
- Max-width 430px mobile-first container
- All free services only (no paid APIs, hosting, or DB)

## Brand Commitments

- App name: Munajat (منـاجـات) — Arabic for "intimate supplication"
- Always dark UI (no light mode)
- Arabic text displayed with Amiri typeface, `dir="rtl"`, `lang="ar"`
- Hadith sources attributed on-screen (e.g. "Sahih Bukhari 3113")
- Respectful, calm, spiritual tone — no gamification language

## Evidence on Hand

- Design spec: `docs/superpowers/specs/2026-08-03-munajat-rebuild-design.md`
- Inspiration reference: ZIkirDigital by Rio Studio
- Current colors: background #0B0F1A, text #F5F0E8, accent #C9A84C (gold), success #22c55e

## Product Principles

1. **Presence over performance** — the counter recedes into the ritual; it must not compete with the act of dhikr.
2. **Sunnah integrity** — every displayed text carries its source; nothing is fabricated or embellished.
3. **Zero friction** — installable, offline-capable, no login, opens instantly.
4. **Extensible quietly** — du'a and prayer times will join without disrupting the dhikr focus.
5. **Free and accessible** — no paywalls, no accounts, works on any modern mobile browser.

## Accessibility & Inclusion

Keyboard accessible (Space/Enter to count). Arabic text properly attributed with `lang="ar"` and `dir="rtl"`. Haptic feedback optional (navigator.vibrate). Low-light legibility required.
