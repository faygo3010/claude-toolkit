# Design system: how the template works and how to re-theme it

## Stack (as shipped in `assets/template`)

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS 4 (`@theme inline` tokens in `src/app/globals.css`), shadcn base
- GSAP + ScrollTrigger + `@gsap/react` for reveals and the scroll hero
- Resend for the enquiry form (server action), honeypot spam trap
- `next/font/google` for fonts, `next/image` for photos

Next 16 differs from older versions: middleware is `src/proxy.ts`
(`export function proxy`), and the project `AGENTS.md` may say to read
`node_modules/next/dist/docs/` before writing code. Do that when touching
routing, config or anything framework-level.

## File map

| File | What it holds |
|---|---|
| `src/lib/site-config.ts` | **Every business fact**: name, contact, domain, nav, services, process steps, work/case studies, promises. Rebrand = edit this file first. |
| `src/app/globals.css` | Colour tokens, fonts, card/button utilities, cursor, grain |
| `src/app/layout.tsx` | Font loading, metadata, viewport theme colour |
| `src/components/HeroScrollVideo.tsx` | Pinned full-screen scroll-scrubbed hero video + zoom |
| `src/components/ui-bits.tsx` | `Eyebrow` label, `ArrowLink` CTA button, `PageHeader`, pixel icons |
| `src/components/Logo.tsx` | Logo mark + wordmark (currently a pixel pencil; replace per client) |
| `src/components/Reveal.tsx` | Scroll-in animation wrapper (`stagger` + `data-reveal-item`) |
| `src/components/CaseStudy.tsx` | Work/portfolio card with screenshot fallback |
| `src/components/QuoteForm.tsx` + `src/app/actions/send-quote.ts` | Enquiry form → email via Resend |
| `src/app/{services,work,contact,privacy}/page.tsx` | Inner pages |

## Tokens are roles, not colours

`--paper` is the page background, `--ink` is the text colour, `--chalk` is a
card surface, `--signal` is the accent, `--glow` a lighter accent, and
`--ink-soft` a tinted panel. Switching light/dark means swapping the values,
and every component follows. `--night` and `--snow` never swap: use them for
text over video/photos and text on a light button, where the colour must not
change with the theme.

After any palette change, run:
```bash
node <skill>/scripts/contrast.mjs --text "<ink>" --bg "<paper>,<chalk>,<paper-deep>" --accent "<signal>"
```
Raise any text opacity class (`text-ink/45` etc.) that prints ✗. Small text
needs ≥ 4.5:1.

## Style presets

Pick one per client in Round 5 and adjust. All keep the same component
structure; only tokens, fonts and a few utilities change.

### A. Editorial (light), the Roots Cleaning look
- Paper `#f7f9f6`, ink `#13241a`, accent in the brand colour (e.g. moss
  `#3f6b4e`), light accent for dark panels
- Display: **Fraunces** (variable, `axes: ["SOFT","WONK","opsz"]`) or
  **Instrument Serif** (weight 400 only, has italic). Body: **Geist**
- Soft "double-bezel" cards: rounded 1.75rem tray + plate, soft shadows
- Reveal: fade-up with a light blur, `power3.out`
- Good for: cleaning, trades, clinics, consultants, hospitality

### B. Dark pixel, the Lead & Pixel look
- Paper `#0d0e13`, chalk `#181b24`, ink `#ecebe4`, signal `#8d9cff`
- Display: **Pixelify Sans** (`weight: "variable"`), labels **Silkscreen**,
  body **Geist**, mono **Geist Mono**
- Radius 0, 2px frames, hard offset shadows (`.bezel`), `.btn-pixel` press
- Pixel grid backgrounds, blinking block caret, `steps()` reveals
- Optional pixel-art cursor (`scripts/make-cursor.js`)
- Good for: tech, gaming, creative studios, anything wanting "built for the web"

### C. Modern minimal (light or dark)
- Neutral greys, one strong accent; Display **Geist** heavy or **Inter Tight**
- Radius 0.5–0.75rem, hairline borders, no grain
- Good for: SaaS, finance, professional services

### D. Warm and natural
- Cream paper `#f6f1e7`, deep brown or olive ink, terracotta accent
- Display **Fraunces** or **DM Serif Display**; body **Geist** or **Inter**
- Generous radius, photo-led sections
- Good for: food, wellness, florists, interiors, wedding

To convert the shipped template (preset B) to a light preset: swap token
values, set `color-scheme: light` and the viewport `themeColor`, change the
`.bezel` / `.btn-pixel` utilities to the softer versions above, set
`--radius` back to `0.75rem`, and swap fonts in `layout.tsx` and `globals.css`.

## Font pitfalls (learned the hard way)

- Pixel fonts can turn "fi" into a single odd glyph ("first" → "Arst").
  Set `font-variant-ligatures: none; font-feature-settings: normal;` on
  display/label classes so the body's stylistic sets don't leak in.
- Instrument Serif has only weight 400 (pass `weight: "400"`).
- Pixel fonts have no italic. Use colour for emphasis, not `<em>`.
- Check with `await document.fonts.ready` that the faces actually loaded.

## Content rules

- Real work only in the Work section. If a client is new, show promises and
  process instead of fake case studies.
- Companies Act details in the footer for Ltd companies (template handles it).
- Privacy page is always included; update processors (Resend, Vercel) and
  retention periods.
- Process steps should be a real sequence. The numbering means something.

## Optional pixel cursor

`node <skill>/scripts/make-cursor.js <project>/public/cursors` draws a 16×16
pencil to 32px PNGs (`pencil.png`, `pencil-active.png`). Edit the colours in
`draw()` to match the brand. CSS lives in `globals.css` (`html { cursor: … }`,
hotspot `2 29` = the tip). Remove that CSS for clients who don't want it.
