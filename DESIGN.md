---
name: Munajat
description: A warm-velvet digital tasbih where every count lights a prayer bead to amber.
colors:
  velvet: "#0C0805"
  card: "#17100A"
  cream: "#EDE0C4"
  gold: "#C9A84C"
  gold-bright: "#E7B84E"
  bead-unlit: "#241A11"
  cord: "#3A2A16"
  muted-warm: "#9A8A6E"
  bead-lit-highlight: "#FBE39B"
  bead-lit-deep: "#A9791A"
  gold-hairline: "rgba(199, 168, 76, 0.14)"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "normal"
  arabic:
    fontFamily: "Amiri, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.01em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.2em"
rounded:
  base: "0.625rem"
  frame: "2.25rem"
  full: "9999px"
spacing:
  sm: "0.5rem"
  md: "1rem"
  lg: "1.75rem"
components:
  pill-tab:
    backgroundColor: "transparent"
    textColor: "{colors.muted-warm}"
    rounded: "{rounded.full}"
    padding: "0.375rem 0.5rem"
  pill-tab-active:
    backgroundColor: "rgba(201, 168, 76, 0.15)"
    textColor: "{colors.gold-bright}"
    rounded: "{rounded.full}"
    padding: "0.375rem 0.5rem"
  button-reset:
    backgroundColor: "transparent"
    textColor: "{colors.muted-warm}"
    rounded: "{rounded.full}"
    padding: "0.375rem 1rem"
  card-frame:
    backgroundColor: "rgba(10, 6, 4, 0.6)"
    textColor: "{colors.cream}"
    rounded: "{rounded.frame}"
    padding: "0 1rem"
---

# Design System: Munajat

## Overview

**Creative North Star: "The Velvet Misbaha"**

Munajat is a single lit strand of prayer beads laid on warm velvet dark. The whole interface is one gesture: a loop of dark bead circles that light to amber, one per count, until the strand blooms at its target. Nothing here is a dashboard or a productivity counter — the surface recedes so the ritual leads. Warmth is the entire mood: a near-black velvet ground with the faintest amber bloom overhead, cream text the color of aged paper, and gold that behaves like candlelight rather than a brand color.

The system is always dark (there is no light mode in the shipped build) and mobile-first, sized to a single hand. It is emphatically warm-toned and refuses cold color: there is no blue and no cool gray anywhere a user can see, and completion is celebrated in gold, not the green a generic counter would reach for. Depth is atmospheric, not stacked — glow and radial gradient do the work that drop-shadows would do elsewhere. The one hard shadow in the system exists only to float the phone-frame card on desktop.

Typography splits cleanly by voice: Amiri carries every word of Arabic, Inter carries every number and label, and the two never trade jobs. The count is large and thin; the labels are small, tracked-out, and quiet.

**Key Characteristics:**
- Warm velvet ground (#0C0805) with an overhead amber bloom; no blue, no cool gray on any visible surface.
- A signature SVG prayer-bead loop where each count lights one bead from dark to amber.
- Gold as candlelight: hairline borders, glow filters, and the completion bloom, never flat fills.
- Amiri for Arabic, Inter for numerals and labels — a strict two-voice split.
- Depth by glow and gradient, not by stacked shadows; flat and tonal at rest.

## Colors

A warm, single-accent palette: velvet darks, aged-cream text, and a two-tone gold that ranges from candle-highlight to deep bronze.

### Primary
- **Candle Gold** (#C9A84C): The resting accent. Used for the Arabic wordmark, the transliteration label, hairline borders and focus rings, the caret, and the scrollbar hover. This is gold at rest — legible but not luminous.
- **Bright Gold** (#E7B84E): The active/luminous accent. Used for the current-bead and completion glow, the active tab pill text, the completed count, and selection highlight. Where Candle Gold is present, Bright Gold is lit.

### Neutral
- **Velvet** (#0C0805): The app ground and PWA theme color. The whole world sits on it.
- **Card** (#17100A): The raised surface tone for the tab bar and popover-class surfaces — one warm step up from velvet.
- **Cream** (#EDE0C4): Primary text. Aged-paper warmth, never pure white.
- **Muted Warm** (#9A8A6E): Secondary text — the "of N" caption, remaining count, source attribution, resting labels and pill text.
- **Cord** (#3A2A16): The bead-strand cord stroke and the scrollbar thumb — a dark warm brown that reads as thread.
- **Bead Unlit** (#241A11): The unlit bead fill, and the secondary/muted/accent surface tone. The dark a bead sits in before it is touched.
- **Gold Hairline** (rgba(199, 168, 76, 0.14)): All borders in the world — gold at 14% alpha, so edges are felt more than seen. Inputs use the same hue at 20%.

### Bead Gradient (special)
- **Bead Lit Highlight** (#FBE39B) → **Bright Gold** (#E7B84E) → **Bead Lit Deep** (#A9791A): The radial fill of a lit bead (`litBead` gradient, highlight offset 38%/32%). A single flat gold is never used for a bead; the bead is always a small sphere of light.

### Named Rules
**The No-Blue Rule.** Nothing a user sees is blue or cool-gray. Every neutral is warm-biased toward brown; the only accent is gold. A cool value in a visible surface is a defect, not a variant.

**The Gold-Bloom Completion Rule.** Completion is signalled in Bright Gold — a strand bloom and a glowing count — never in green. The success/green token in the sheet is dead scaffold; do not wire completion to it.

**The Lit-vs-Resting Rule.** Candle Gold (#C9A84C) is the resting state of the accent; Bright Gold (#E7B84E) is its lit state. Escalate from one to the other on activity (current bead, active tab, completed count); do not use Bright Gold as a resting fill.

## Typography

**Display / Body / Label Font:** Inter (with system-ui, sans-serif) — all numerals, labels, and Latin UI text.
**Arabic Font:** Amiri (with serif fallback), weights 400 and 700 — every word of Arabic, always with `dir="rtl"` and `lang="ar"`.

**Character:** A strict two-voice pairing. Amiri gives the dhikr and the wordmark a calligraphic, devotional weight; Inter keeps numbers and chrome neutral and quiet. The interface leans on thin large numerals and small, widely-tracked uppercase labels.

### Hierarchy
- **Display / Count** (Inter, 300, 3.75rem / `text-6xl`, line-height 1, tabular-nums): The running count at the center of the strand. Thin and large; shifts from Cream to Bright Gold on completion.
- **Arabic Word** (Amiri, 400, 3rem / `text-5xl`, line-height 1.5, rtl): The dhikr word, the architectural centerpiece of each panel.
- **Arabic Wordmark** (Amiri, 400, 2.25rem / `text-4xl`, line-height 1, Candle Gold): The "مُنَاجَاة" header mark.
- **Title / Transliteration** (Inter, 500, 1rem / `text-base`, tracking-wide, Candle Gold): The romanized dhikr name under the Arabic.
- **Body** (Inter, 400, 0.875rem / `text-sm`, Muted Warm): Translation line, "remaining" count, "of N" caption.
- **Label** (Inter, 400, 0.6875rem / `text-[11px]`, uppercase, letter-spacing 0.2em–0.35em, Muted Warm): The "Munajat" latin wordmark and the hadith source attribution — small, uppercase, widely tracked.
- **Pill Label** (Inter, 500, 0.75rem / `text-xs`, tracking-wide): Tab selector text.

### Named Rules
**The Two-Voice Rule.** Amiri renders Arabic; Inter renders numerals and Latin chrome. Neither font ever does the other's job — no Latin in Amiri, no Arabic in Inter.

**The Tabular Numerals Rule.** Every number that changes in place (the count, "of N", remaining) uses `tabular-nums` so digits never reflow as they tick.

## Layout

Mobile-first, single-column, sized to one hand. The content lives in a centered column capped at **430px** (`max-w-107.5`), padded `1rem` (`px-4`) on the sides. The body is a full-viewport-height flex column (`min-h-dvh`) with `overscroll-none` and horizontal overflow hidden — it behaves like an app, not a scrolling page.

On mobile the column fills the viewport edge-to-edge and respects safe-area insets top and bottom (`env(safe-area-inset-*)`), so the header clears the notch and the footer clears the home indicator. At the `sm` breakpoint (640px) the same column detaches into a floating **phone-frame card**: a fixed `min-h-195` (780px) surface with a 36px radius, a gold hairline border, a translucent near-black fill, and a single deep drop shadow, vertically centered in the viewport.

Vertical rhythm inside a panel flows top-down: header, tab pills, Arabic word block (`pt-7`), the bead strand (`pt-6`), then the status/source/reset footer pinned to the bottom with `mt-auto`. Spacing is loose and calm — generous top padding on the word block, tight leading on the count.

## Elevation & Depth

Depth is atmospheric, not stacked. At rest, surfaces are flat and separated only by tone (velvet → card → bead-unlit). There is no shadow vocabulary on interactive elements — no button shadows, no card lift on hover.

Two mechanisms carry all depth:
1. **Radial glow on the ground** — the body paints a soft amber bloom from the top (`radial-gradient` of gold at ~9% fading out) and a deep vignette from the bottom, both `background-attachment: fixed`. This is the light in the room.
2. **SVG glow filters** — the current bead and the completion ring use a Gaussian-blur merge filter (`beadGlow`, stdDeviation 2.2) so lit gold appears to emit light rather than sit on the surface.

### Shadow Vocabulary
- **Frame Float** (`box-shadow: 0 30px 80px -20px rgba(0,0,0,0.8)`): The single hard shadow in the system. Used only on the desktop phone-frame card to float it above the vignette. Never applied to in-app elements.

### Named Rules
**The Glow-Not-Shadow Rule.** Depth inside the app is conveyed by warm glow and tonal layering, never by drop shadows. The only box-shadow permitted is the desktop frame float; interactive elements stay flat and respond with color and glow instead.

## Shapes

The form language is circular and pill-shaped — there are almost no sharp rectangles in the visible interface.

- **Circles** dominate: the bead strand is a ring (cord circle, viewBox radius 41 of 100) studded with bead circles positioned by angle, starting at 12 o'clock. Bead radius scales with the target so 33–34 beads never crowd (`max(1.9, min(3.4, 150/target/1.4))`); the current bead swells to 1.15×.
- **Pills** (`rounded-full`, 9999px): the tab selector bar and its triggers, and the reset button.
- **Base radius** is 10px (`--radius: 0.625rem`), used for standard shadcn surfaces; a full soft scale (sm→4xl) is derived from it but the shipped surfaces mostly use `full` or the large frame radius.
- **Frame radius** is 36px (`2.25rem`): the desktop phone-frame card only.
- **Borders** are always the gold hairline (14% alpha) at hairline width — edges are suggested, not drawn.

## Components

### Bead Strand (signature)
The defining component. An SVG loop (`viewBox 0 0 100 100`) rendering a target-count ring of bead circles with the count centered inside.
- **Cord:** a stroked circle (radius 41, `stroke: var(--cord)`, width 0.6) — the thread the beads sit on.
- **Unlit bead:** fill Bead Unlit (#241A11), gold hairline stroke (12% alpha, width 0.3).
- **Lit bead:** filled with the `litBead` radial gradient (highlight #FBE39B → #E7B84E → #A9791A), so each reads as a small lit sphere.
- **Current bead:** swelled to 1.15× radius, wrapped in the `beadGlow` filter, and animated in with `bead-light`.
- **Completion bloom:** when count ≥ target, a Bright Gold ring (width 1.4) with `beadGlow` plays the `strand-bloom` animation once and holds.
- Beads light clockwise from 12 o'clock, one per count.

### Tap Zone
The entire strand area is the counter. A full-width `role="button"` region that is `cursor-pointer select-none`; taps anywhere increment (except on nested `button`/`a`), and Space/Enter increment via keyboard. Each successful count fires a 30ms haptic (`navigator.vibrate`). Focus is shown by raising the SVG opacity, not by an outline ring on the zone. The centered count is `text-6xl` thin and shifts Cream → Bright Gold on completion.

### Tabs (pills)
- **Bar:** a `rounded-full` track, gold-hairline border, translucent Card fill (`bg-card/60`), `backdrop-blur-sm`, 4px inner padding.
- **Trigger (resting):** `flex-1`, `rounded-full`, `text-xs` medium tracking-wide, Muted Warm text, transparent background.
- **Hover:** text lifts to Cream.
- **Active:** background gold at 15% alpha, text Bright Gold, no shadow (`data-active:shadow-none`).

### Buttons (Reset)
- **Shape:** pill (`rounded-full`).
- **Style:** transparent fill, gold-hairline border, `text-xs` Muted Warm, padding `0.375rem 1rem`.
- **Hover:** text lifts to Cream, border warms to gold at 40% alpha.
- **Focus:** a 2px Candle Gold outline (`focus-visible:outline-gold`).

### Cards / Containers
- **Phone-frame card (desktop only):** 36px radius, gold-hairline border, translucent near-black fill (`#0A0604/60`), and the single Frame Float shadow. On mobile it is not a card at all — just the full-bleed column.

### Browser-surface theming
The warm world extends past the DOM into the browser chrome:
- **PWA theme color** and Apple status bar: Velvet (#0C0805), `black-translucent`, standalone-capable.
- **Text selection:** Bright Gold at 28% alpha background, `#fff6df` text.
- **Caret:** Bright Gold.
- **Scrollbar:** 8px, transparent track, Cord thumb, warmer brown (`#4a3620`) on hover.

## Do's and Don'ts

### Do:
- **Do** keep every visible surface warm — velvet/card/bead-unlit neutrals and gold accent only.
- **Do** escalate the accent from Candle Gold (resting) to Bright Gold (lit) on activity, and signal completion with the gold bloom.
- **Do** render depth with the ground's amber radial glow and SVG glow filters, keeping interactive elements flat.
- **Do** render all Arabic in Amiri with `dir="rtl"` `lang="ar"`, and all numerals in Inter with `tabular-nums`.
- **Do** carry the hadith source attribution on-screen as a small uppercase widely-tracked label.
- **Do** use pill (`rounded-full`) and circle geometry; borders as gold hairlines.

### Don't:
- **Don't** introduce blue or cool-gray anywhere a user can see it, and don't use green for completion.
- **Don't** add drop shadows to in-app elements; the only box-shadow is the desktop frame float.
- **Don't** fill a bead with flat gold — a lit bead is always the radial `litBead` sphere.
- **Don't** let Inter render Arabic or Amiri render the numerals/labels.
- **Don't** introduce gamification chrome (streaks, badges, scores); the counter recedes into the ritual.
