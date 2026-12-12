---
version: alpha
name: <client>-design
description: <2–4 sentences: light/dark, paper + ink + the ONE action colour and what it's always used for, display + body fonts and how they're weighted, shape language (pill/soft/square), photography style, motion.>

colors:
  paper: "#......"        # page background
  paper-deep: "#......"   # alternate section / card tray
  chalk: "#......"        # card plate
  ink: "#......"          # text
  ink-soft: "#......"     # tinted panel
  signal: "#......"       # primary actions, links, ticks
  glow: "#......"         # accent on dark
  night: "#......"        # dark panels, footer, video scrim (never swaps)
  snow: "#......"         # text on dark / on video (never swaps)

typography:
  display: { fontFamily: "...", sizes: "hero · h1 · h2 · card h3", lineHeight: ..., letterSpacing: ... }
  body:    { fontFamily: "...", sizes: "lede · body · small (≥ 13px)", lineHeight: 1.6 }
  label:   { fontFamily: "...", note: "uppercase? tracking?" }

rounded:
  button: ...
  card: ...
  field: ...

contrast:
  rule: "<lowest ink opacity allowed for small text on each surface, from scripts/contrast.mjs>"
---

## Overview
Who the site must reassure or persuade, and the feeling the design gives.
The primary action (e.g. "Call 0…", "Get a quote").

## Colors
What each token is for. Which colour is the only action colour. Rules for
dark panels.

## Typography
Heading style (case, italics, one idea per line). Body voice.

## Layout
Max width, gutters, section rhythm. Page section order.

## Elevation
Cards, shadows, hover lift.

## Components
Buttons, navbar, cards, forms, and every library piece with its source
and author (VengeanceUI / Uiverse.io), plus what was changed.

## Responsive Behavior
Touch targets, nav collapse, hero on phones, overflow checks.

## Known Gaps
Missing photos, reviews, ratings, prices: anything still TO CONFIRM.
