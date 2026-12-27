---
name: Salman Ahmed Ansari — Portfolio
description: An engineer's portfolio set like a technical monograph: green-tinted paper, forest ink, one lime signal.
colors:
  ink: "#0e1a13"
  ink-soft: "#1a2b21"
  ink-muted: "#46584c"
  ink-faint: "#5d6e62"
  paper: "#f1f3ea"
  paper-raised: "#fafbf5"
  paper-sunk: "#e6e9dc"
  line: "#d6dccb"
  line-strong: "#bcc5ae"
  line-dark: "#203a2b"
  panel: "#0b1a12"
  panel-raised: "#12261b"
  accent: "#b9ea1f"
  accent-soft: "#c9f53b"
  accent-deep: "#3f5f0a"
  accent-tint: "#e3efbd"
  terminal: "oklch(80% 0.16 160)"
  terminal-bright: "oklch(88% 0.15 160)"
  terminal-pale: "oklch(93% 0.08 160)"
  terminal-dim: "oklch(68% 0.13 160)"
  terminal-bg: "#07120c"
  alert: "oklch(71.2% 0.194 13.428)"
typography:
  display:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "5.75rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  display-mobile:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline-mobile:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  accent-italic:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontWeight: 400
  lead:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.625
  body-lg:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
  label:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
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
  section-y-tablet: "96px"
  section-y-desktop: "128px"
  container: "1180px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "44px"
  button-solid-hover:
    backgroundColor: "{colors.ink-soft}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "44px"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.paper}"
    rounded: "{rounded.2xl}"
---

# Design System: Salman Ahmed Ansari — Portfolio

## Overview

**Creative North Star: "The Working Model"**

The site does not describe the architecture, it runs a small version of it. The hero is a benefits portal rendered from a config the visitor can switch; the case study lights up the part of that same screen each layer owns; build times are drawn to scale and replay at 100× speed. Everything around these figures is quiet: green-tinted paper, forest ink, one lime signal, large plain headings.

**Key Characteristics:**
- Figures do the persuading. Each one is driven by data in `content.ts` and can be operated.
- One grotesque (Schibsted Grotesk) for everything; one Instrument Serif italic word per headline at most.
- Monospace only for real code.
- Hairlines and space separate things. No card grids, no kickers above headings, no section numbers.

## Colors

- **Lime** (accent): the signal. The highlighter behind the italic word, the active nav underline, the progress bar, the ring around a lit layer. Never text on paper.
- **Deep Lime** (accent-deep): the readable accent. Olive on light, lime on dark, so it works for marks and focus rings on any surface.
- **Neutrals**: `ink`, `ink-muted` (body copy), `ink-faint` (captions; 4.5:1 on `paper` and `paper-raised` but not on `paper-sunk`), `paper`, `paper-raised`, `paper-sunk`, `line`, `line-strong`.
- **Client accents** (`DEMO.clients[].theme.accent`): indigo, coral and teal exist only inside `.portal`, because they are tenant config, not site palette.
- **Terminal** colors are for `/play` only.

### Surfaces
Tokens mean the same thing everywhere; scopes change what they resolve to.
- `:root` is light, `[data-theme='dark']` is dark (chosen in the nav, applied before paint by the inline script in `index.html`).
- `.on-dark` marks a dark section or figure. Add `data-dark` to a dark section so the nav switches with it.
- `.on-light` pins a light UI inside a dark one (the portal).

**The One Signal Rule.** If two lime things compete in one viewport, one of them is wrong.

## Typography

- **Hero** (`.headline-xl`, 2.75rem → 5.75rem): the home page h1 only.
- **Section opener** (`.headline-section`, 2.5rem → 4.75rem): case study, experience, contact.
- **Headline** (`.headline-lg`, 2.125rem → 3.75rem): other sections and page titles.
- **Subheads**: `text-2xl` → `text-3xl`; list titles `text-xl`.
- **Body**: `body-lg` for intros, `text-lead` for prose, `text-body` for lists, `text-small` and `text-ui` for captions and controls. Running prose stays under 68ch.
- Weight 500 for headings, 400 for text. Tracking never tighter than -0.04em.

**The One Italic Rule.** A headline gets at most one Instrument Serif italic word (`.mark`).

## Layout

One column, `container-page` (1180px max), on a 12-column grid with a 56px gutter. Section headings put the title in 7 columns and the intro in the other 5, aligned to the title's last line. Rows inside sections use the 4/8 split (label left, content right). Depth is opt-in: long lists sit in a `<details>`, so their text is still in the HTML.

## Elevation & Depth

Flat. Depth is tone (paper, paper-raised, panel) and 1px hairlines. No resting shadows.

## Shapes

Buttons and inputs 6px (`rounded-md`), code files 8px, screenshots 12px, the demo figure 16px. Inside `.portal` the radius comes from the client config.

## Components

- **Buttons**: `.btn-solid` (one per group) and `.btn-ghost`, 44px tall. Segmented controls fill the selected option with ink.
- **Icon**: one drawn set in `Icon.tsx` at 1.5 stroke. Arrows nudge in their direction when the parent `group` is hovered. No arrow characters in markup.
- **ClientPortal**: renders any `DemoClient` config. It has no per-client branches and must stay that way.
- **TenantDemo**: portal plus its config; lines that differ from the previous selection are tinted.
- **Navigation**: transparent at the top, then paper at 90% with a hairline. Takes the dark surface while over a `data-dark` section.

## Motion

Expo-out (`--ease-out-expo`), and only where something changes: the hero figure settles in once, the portal morphs between clients, the build bars run at 100× real time. Sections do not animate on scroll. Everything is still under `prefers-reduced-motion`.

## Do's and Don'ts

- **Do** explain with a figure that can be operated, backed by real data. Say so when an example is invented.
- **Do** use tokens inside `on-dark` sections instead of `text-white/NN`.
- **Don't** add a label above a heading, number sections, or build a section out of equal cards.
- **Don't** use monospace for anything that is not code.
- **Don't** screenshot or imitate internal FynTune products.
