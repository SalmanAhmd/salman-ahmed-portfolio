---
name: Salman Ahmed Ansari — Portfolio
description: An engineer's portfolio set like a technical monograph: warm paper, ink, one burnt-orange signal.
colors:
  ink: "#111110"
  ink-soft: "#1a1a18"
  ink-muted: "#55554f"
  ink-faint: "#6f6f67"
  paper: "#f7f7f4"
  paper-raised: "#ffffff"
  paper-sunk: "#efefea"
  line: "#e3e3dc"
  line-strong: "#cfcfc6"
  line-dark: "#26262a"
  panel: "#0b0b0d"
  panel-raised: "#131316"
  accent: "#d4541e"
  accent-soft: "#e8703c"
  accent-deep: "#a63c12"
  accent-tint: "#fbede6"
  panel-wire: "#2c2c33"
  panel-node: "#4a4a55"
  panel-caption: "#82828c"
  terminal: "oklch(76.5% 0.177 163.223)"
  terminal-bright: "oklch(84.5% 0.143 164.978)"
  terminal-pale: "oklch(90.5% 0.093 164.15)"
  terminal-dim: "oklch(69.6% 0.17 162.48)"
  terminal-bg: "#101113"
  alert: "oklch(71.2% 0.194 13.428)"
typography:
  display:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.4rem"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.045em"
  display-mobile:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.045em"
  headline-mobile:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.045em"
  accent-italic:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontWeight: 400
  quote:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.15rem + 0.6vw, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.375
  lead:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.625
  body-lg:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
  mono-link:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.14em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.14em"
rounded:
  xs: "2px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  page-x-mobile: "20px"
  page-x-tablet: "32px"
  page-x-desktop: "48px"
  section-y-mobile: "80px"
  section-y-tablet: "112px"
  section-y-desktop: "144px"
  container: "1180px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "44px"
  button-solid-hover:
    backgroundColor: "{colors.ink-soft}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "44px"
  card:
    backgroundColor: "{colors.paper-raised}"
    rounded: "{rounded.xl}"
  code-chip:
    backgroundColor: "{colors.paper-sunk}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 8px"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.paper}"
    rounded: "{rounded.2xl}"
---

# Design System: Salman Ahmed Ansari — Portfolio

## Overview

**Creative North Star: "The Annotated Blueprint"**

The site reads like a well-made technical monograph: a warm off-white page, near-black ink, hairline rules, and figures labelled the way an engineer labels a diagram ("fig. 01 — application topology"). Architecture is shown, not just described: layered diagrams, numbered sections and dark instrument panels carry the case study. Craft shows in restraint: tight display tracking, one serif italic word per headline, and motion that settles in rather than performs.

Density is editorial: generous section spacing, a 1180px column, running prose held to `.measure` (60ch, about 75–80 Inter characters). Color is almost absent; the burnt-orange accent is a signal used for the one thing on a screen that should catch the eye (an active nav underline, the italic word, a section number).

**Key Characteristics:**
- Paper-and-ink neutrals with a single warm accent.
- Inter for structure, Instrument Serif italic for a single emphasized word, JetBrains Mono for labels and metadata.
- Numbered sections with a mono eyebrow and a hairline rule running to the edge.
- Dark `panel` surfaces as "instrument" moments inside the light page.
- Flat surfaces separated by hairlines; shadows are rare and soft.

## Colors

Warm neutrals do almost all the work; one burnt orange marks what matters.

### Primary
- **Kiln Orange** (accent): the signal. Active nav underline, scroll-progress bar, the serif italic emphasis word, focus outlines. Use at display sizes or as a non-text mark.
- **Fired Clay** (accent-deep): accent for small text (section numbers, inline links in labels) where Kiln Orange would fail contrast.
- **Ember** (accent-soft): accent on dark panels, where it needs more luminance.
- **Clay Wash** (accent-tint): faint accent background for highlights and selected states.

### Neutral
- **Press Ink** (ink): primary text, solid buttons, the text-selection background.
- **Soft Ink** (ink-soft): hover state of solid ink surfaces.
- **Graphite** (ink-muted): body copy and intros.
- **Pencil** (ink-faint): labels, metadata, captions.
- **Warm Paper** (paper): page background.
- **Bright Sheet** (paper-raised): cards lifted off the page.
- **Pressed Paper** (paper-sunk): code chips and recessed wells.
- **Hairline** (line) and **Rule** (line-strong): dividers, card borders, ghost-button outlines.
- **Instrument Black** (panel), **Instrument Raised** (panel-raised), **Panel Rule** (line-dark): dark diagram and terminal surfaces.
- **Wire** (panel-wire), **Node** (panel-node), **Caption Grey** (panel-caption): the hero architecture diagram's connectors, inactive markers and meta text. Caption Grey is the lightest of the three so diagram text clears 4.5:1 on the panel.

### Tertiary: the Terminal world
Used only on `/play` and its teaser card, where the site steps into a retro terminal. Never on the main evaluation path.
- **Phosphor** (terminal): status text, live dot, focus ring.
- **Bright Phosphor** (terminal-bright), **Pale Phosphor** (terminal-pale), **Dim Phosphor** (terminal-dim): snake head, button text, snake body.
- **CRT Black** (terminal-bg): the board and teaser surface.
- **Fault Red** (alert): the game-over dot. Snake food uses Ember (accent-soft) so the brand accent survives inside the game.

### Named Rules
**The One Signal Rule.** Kiln Orange appears on a small fraction of any screen. If two orange things compete in one viewport, one of them is wrong. Metric suffixes (M+, +) stay neutral so the active layer or italic word is the signal.

**The Small-Accent Rule.** Accent text under 18px uses Fired Clay (accent-deep), never Kiln Orange. White text on Kiln Orange is 4.1:1 and fails AA for body sizes: use ink text or Fired Clay as the fill.

## Typography

**Display Font:** Inter Variable (with system sans fallback)
**Accent Font:** Instrument Serif, italic only
**Label/Mono Font:** JetBrains Mono

**Character:** A precise grotesque set tight, interrupted by a single soft serif italic: engineering with a hand-written margin note.

### Hierarchy
- **Display** (500, 2.6rem → 4.4rem, 1.02): hero headline only.
- **Headline** (500, 2rem → 3.4rem, 1.06): section titles, max ~48rem wide, balanced wrap.
- **Body Large** (400, 17px → 18px, relaxed): section intros in Graphite, max ~42rem.
- **Body** (400, 14.5–15.5px): cards, lists, timeline entries.
- **Display mobile / Headline mobile** (2.6rem / 2rem): the same roles below `sm`.
- **Quote** (Instrument Serif 400, fluid 22px → 26px via `text-quote`, balanced wrap): the single pull quote in About.
- **Lead** (400, 17px): standalone intro paragraphs (`text-lead`).
- **Small** (400, 14.5px) and **UI** (400, 13.5px): secondary card copy and nav/button text (`text-small`, `text-ui`).
- **Label** (400, 11px, 0.14em tracking, uppercase, mono): section eyebrows, metadata, figure captions. Use the `.label` class and override only its color.
- **Mono link** (400, 12px, 0.14em tracking, uppercase, mono): back links and footer links. Use `.link-underline .link-mono`.

All body-scale sizes are `@theme` tokens (`text-label`, `text-ui`, `text-small`, `text-body`, `text-lead`). Don't write arbitrary `text-[Npx]` values.

### Named Rules
**The One Italic Rule.** A headline gets at most one Instrument Serif italic word, in accent. It is emphasis, never a second display face.

**The Readable Floor Rule.** Functional text (read times, captions, stat labels, CTA hints) stays at 11px or above. Nothing ships below 11px.

## Layout

A single centered column (`container-page`): 1180px max, 20 / 32 / 48px side padding at mobile / tablet / desktop. Sections come in two beats: lead sections (`.section`: case study, experience, work, GitHub, contact) breathe at 80 / 112 / 144px vertical padding, and supporting sections (`.section-compact`: about, engineering, notes) at 64 / 80 / 96px. Lead sections with the most weight (case study, experience) use the Display headline size via `SectionHeading size="xl"`. Section heads are left-aligned: mono index + label + hairline rule, then the headline, then an optional intro. Grids inside sections are 2–3 columns on desktop and collapse to one below `sm`; an extra `xs` breakpoint (460px) handles small phones. The fixed nav is 68px; anchor scrolling offsets by nav height + 24px.

## Elevation & Depth

Flat by default. Depth comes from tone (paper → paper-raised → panel) and hairline borders, not shadows. The few shadows that exist are long, soft and negative-spread (`0 18px 50px -32px` ink at 45%), used under the hero visual and dark panels to float them slightly. A 72px blueprint grid sits behind the hero (`.grid-bg`) and inside dark instrument panels (`.grid-bg-dark`); write it with those utilities, never inline. There are no decorative glows or halos: the only radial light is the hero figure's cursor spotlight, which follows the pointer and is off for reduced motion.

### Named Rules
**The Hairline-First Rule.** Separate with a 1px Hairline before reaching for a shadow or a fill.

## Shapes

Soft geometry on the Tailwind radius scale: pill buttons (`rounded-full`), 12px cards (`rounded-xl`), 16px dark panels (`rounded-2xl`), 6px chips (`rounded-md`). Pixel-scale marks (heatmap cells, snake segments, the nav logo square, which rotates 90° on hover) use `rounded-xs` (2px) or `rounded-sm` (4px). Lines are always 1px.

## Components

### Buttons
- **Shape:** fully rounded pills, 44px tall (36px in the nav), 24px side padding, 14px medium text.
- **Solid:** Press Ink fill, Warm Paper text; hover to Soft Ink.
- **Ghost:** transparent with a Rule outline; hover darkens the outline to ink and adds a 4% ink wash.
- **Affordance:** a trailing arrow glyph (→ or ↓) nudges 2px in its direction on hover.
- **Motion:** 300ms, expo-out easing (`cubic-bezier(0.16, 1, 0.3, 1)`).

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** Bright Sheet on Warm Paper.
- **Border:** 1px Hairline; no resting shadow.

### Code Chips
- Pressed Paper well, Hairline border, 6px radius, mono 11px Graphite text. Used for stack items and tech tags.

### Navigation
- Fixed, transparent at top; after 12px of scroll gains a Hairline bottom border and an 85% paper blur. Links are 13.5px Graphite and turn ink on hover; the active section gets a 1px Kiln Orange underline that scales in from the left. A 1px accent progress bar runs along the bottom edge. Mobile: full-screen paper sheet with 30px links, numbered in mono, staggered in.

### Section Eyebrow (signature)
- Mono uppercase label: section number in Fired Clay, label in Pencil, then a Hairline that fills the remaining width. Numbers come from `SECTION_NUMBERS`.

### Instrument Panel (signature)
- Instrument Black surface with Panel Rule borders, mono captions styled as figure labels, Ember accents and small status dots. Used for the case-study diagram, GitHub activity, hero visual and the Play terminal.

## Do's and Don'ts

### Do:
- **Do** use the `@theme` tokens (`ink`, `paper`, `line`, `panel`, `accent` families) for every color.
- **Do** wrap new sections in `<Reveal>` and lead them with the Section Eyebrow.
- **Do** keep motion on the expo-out curve and respect `prefers-reduced-motion`.
- **Do** caption diagrams like figures (`fig. NN — description`) in mono labels.

### Don't:
- **Don't** add arbitrary hex values or new accent hues.
- **Don't** put white text on Kiln Orange at body sizes, or use Kiln Orange for text under 18px.
- **Don't** set functional text below 11px.
- **Don't** use more than one serif italic word per headline.
- **Don't** add resting shadows to cards; use a Hairline border.
