---
name: Family Hub
description: The household's money, deadlines and papers, kept like a squared school notebook.
colors:
  ballpoint-blue: "#1f43a8"
  ballpoint-wash: "#e4ebfb"
  cover-blue: "#1b3a8f"
  cover-ink: "#e9efff"
  cover-graphite: "#b5c4ec"
  paper: "#f4f7fb"
  grid-square: "#dde6f3"
  sheet: "#ffffff"
  edge: "#d3ddeb"
  rule: "#9fb0c8"
  ink: "#18223a"
  graphite: "#4d5873"
  red-pen: "#c42a1f"
  red-pen-wash: "#fbe8e5"
  highlighter: "#ffe24d"
  highlighter-wash: "#fff3b0"
  highlighter-ink: "#8a5d00"
  margin-red: "#e9a3a0"
  ok-green: "#1f7a4a"
  blackboard: "#17221e"
  blackboard-sheet: "#1d2a25"
  chalk: "#edf2ec"
  chalk-blue: "#9dbbff"
  chalk-red: "#ff8f80"
typography:
  heading:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "2.35rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
  countdown:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    letterSpacing: "-0.02em"
rounded:
  mark: "0px"
  chip: "4px"
  control: "6px"
  sheet: "6px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  grid: "20px"
components:
  button-primary:
    backgroundColor: "{colors.ballpoint-blue}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.control}"
    padding: "8px 16px"
  button-ghost:
    textColor: "{colors.ballpoint-blue}"
    rounded: "{rounded.control}"
    padding: "8px 16px"
  sheet:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.sheet}"
    padding: "16px 18px"
  nav-active:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.cover-blue}"
    rounded: "{rounded.chip}"
---

# Design System: Family Hub

## Overview

A working notebook, not a dashboard. The page is squared school paper (20px squares) with a red
double margin down the left; content sits on plain white sheets. The cover of the notebook, a
ballpoint-ish blue, is the sidebar on desktop and the top bar on a phone. Status is written as pen
marks: overdue in red pen with a hand-drawn underline, due soon run over with a yellow highlighter.
The dark theme is the same notebook's blackboard: green-black ground, chalk text, blue chalk.

Mode: Operate. Familiar controls and layout; the world lends only type, palette, density and the
pen-mark signature. Implemented as the "Notebook layer" at the end of `public/styles.css`.

## Colors

### Primary
- **Ballpoint blue** `#1f43a8` (dark: chalk blue `#9dbbff`): primary buttons, links, selection, active tab, today in the month strip.
- **Cover blue** `#1b3a8f` (dark `#0f1714`): sidebar and phone top bar; also the PWA theme colour.

### Status
- **Red pen** `#c42a1f` (dark `#ff8f80`): overdue and negative only.
- **Highlighter** `#ffe24d` band with ink text: due within 14 days. Text on light highlighter wash uses `#8a5d00`.
- **Ok green** `#1f7a4a`: positive deltas and paid states.

### Neutral
- Paper `#f4f7fb`, grid squares `#dde6f3`, sheets `#ffffff`, edges `#d3ddeb`, visible rules `#9fb0c8`, ink `#18223a`, graphite `#4d5873`.

### Named Rules
- **Yellow means soon.** Highlighter is reserved for due-soon; "neplătit" alone is graphite outline.
- **Red means late.** Red pen never decorates.

## Typography

One family, Public Sans (self-hosted, 400–600), tabular figures everywhere. Weight and size carry
hierarchy; no display face, no monospace. Labels and table heads in sentence case, no tracking.

## Layout

Unchanged app structure: 232px sidebar + main column on desktop, top bar + bottom tab bar + floating
+ on phone (≤860px). The red double margin sits in the main column's left gutter (22px desktop, 4px
phone). Phone page-header controls form a two-column grid with the month picker on its own row.

## Elevation & Depth

Paper is flat. Sheets carry a 1px edge and a hairline `0 1px 0` shadow; only hover lifts
(`0 2px 4px / 0 8px 18px`, ink-tinted). No glows, no edge lights.

## Shapes

Small, square-ish radii: 6px sheets and controls, 4px chips and nav items, 0 on pen marks.

## Components

### Deadline stubs (signature)
White sheet, 1px edge tinted red-pen (late) or highlighter (soon). The countdown is the mark:
late → red text over `--pen-underline` (an inline SVG stroke with uneven waves); soon → skewed
highlighter band painted behind ink text. Painted, not animated.

### Badges and deadline chips
Same marks as the stubs: `.badge.late`/`.dchip.late` red pen underline, `.badge.warn`/`.dchip.warn` highlighter band.

### Navigation
Cover-blue rail; links in cover ink; the open page is a white bookmark tab with cover-blue text.
Phone tab bar: white, active tab in ballpoint blue with a 3px underline.

### Inputs
1px edge, 6px radius; hover to rule colour; focus ballpoint border plus 3px wash ring.

## Do's and Don'ts

### Do:
- **Do** keep the squared paper on the page ground only; sheets stay plain.
- **Do** write every deadline state with the two marks, plus the words ("întârziat 2z", "în 3z").
- **Do** keep amounts in ink, tabular, never grey.

### Don't:
- **Don't** add side stripes to boxes; status lives in the marks and full borders.
- **Don't** use highlighter yellow for anything that is not due soon.
- **Don't** add a second typeface or monospace for numbers.
