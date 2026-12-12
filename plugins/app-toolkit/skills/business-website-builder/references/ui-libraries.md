# Design references and component libraries

Three MIT-licensed sources ship with this skill. Use them to raise the
quality of each build, never to copy another company's identity onto a
client's site.

| Source | What it is | Bundled here |
|---|---|---|
| **awesome-design-md** (VoltAgent) | 84 `DESIGN.md` files: written design systems analysed from real sites (Airbnb, Stripe, Notion, Wise, Intercom...) | `assets/design-md/<site>.md` (all 84) + licence |
| **VengeanceUI** (Ashutoshx7) | 139 animated React/Tailwind components, installed with the shadcn CLI | `assets/vengeanceui-index.tsv` (name, deps, description) |
| **Uiverse Galaxy** (uiverse.io) | ~3,800 HTML/CSS elements: buttons, cards, loaders, toggles, inputs, patterns | `assets/galaxy-index.tsv` (category, id, author, tags) |

Ready-adapted pieces from earlier builds live in `assets/components/`
(`FaqAccordion.tsx`, `FloatingCall.tsx`, `HeartLoader.tsx`, `extras.css`).
Copy them in before reaching for anything new.

## 1. DESIGN.md: every project gets one

Write `DESIGN.md` in the project root during phase 5, from
`assets/DESIGN.template.md`. It records the client's own system: tokens,
type, radii, contrast rules, components (with their source and
attribution), layout order, responsive rules, known gaps. Future edits,
and any AI tool the client uses later, read it to stay on-brand.

Using the bundled examples:
- Pick 2–3 whose *feel* matches the brief (warm and human: `airbnb`,
  `intercom`, `wise`, `notion`; calm premium: `apple`, `stripe`,
  `linear.app`; bold: `nike`, `spotify`). Read their Overview, Colors and
  Components sections for **structure and principles**: how many accent
  colours, how type is weighted, how cards and buttons behave.
- Then write the client's own values. **Never** reuse another brand's
  palette, logo treatment, signature shapes or product names, and never
  say a client site "looks like Stripe". It misleads customers and
  infringes trade dress. Inspiration, not imitation.
- Grep across them for a pattern: `grep -il "pill" assets/design-md/*.md`.

## 2. VengeanceUI components

Search the index first:
```bash
grep -iE "faq|accordion|testimonial|pricing" <skill>/assets/vengeanceui-index.tsv
```
Install into the project with the shadcn CLI. Add the registry once to
`components.json`:
```json
"registries": {
  "@vengeanceui": "https://raw.githubusercontent.com/Ashutoshx7/VengeanceUI/main/public/r/{name}.json"
}
```
then `npx shadcn@latest add @vengeanceui/<name>`. If the CLI or that host
is blocked, read the same JSON (`files[].content`) from a clone of
`github.com/Ashutoshx7/VengeanceUI` (`public/r/<name>.json`) and write the
file by hand.

After installing, always:
- Replace neutral-*/dark: colours with the site tokens (`ink`, `signal`,
  `hairline`, `chalk`...). Most components ship dark-mode-first.
- Remove the demo defaults (sample text like "What is Vengeance UI?").
- Check accessibility: `aria-expanded`/`aria-controls`, focusable hidden
  content (`inert` on closed panels), keyboard use, reduced motion.
- Prefer components with no or light dependencies. `framer-motion` is
  fine; avoid `three`, heavy charts or anything that fights GSAP
  ScrollTrigger in the hero.
- Add a one-line attribution comment at the top of the file.

Good fits for small-business sites: `faq-accordion`, `accordion`,
`testimonials-card` (real reviews only), `pricing-tiers`/`pricing-section`
(real prices only), `line-hover-link`, `interactive-hover-button`,
`morph-text`/`flip-fade-text` (sparingly), `staggered-grid`,
`image-collage`. Skip novelty pieces (glitch text, keyboards, solar
systems) unless the brand truly wants them.

## 3. Uiverse Galaxy elements

Search by tag, then fetch only the file you need:
```bash
grep -iE "loader.*(simple|minimal)|heart" <skill>/assets/galaxy-index.tsv | head
# category/id from the index, e.g. loaders/FWDJc_empty-fish-42
curl -sL https://raw.githubusercontent.com/uiverse-io/galaxy/main/loaders/FWDJc_empty-fish-42.html
```
(If raw.githubusercontent.com is blocked: `git clone --depth 1
--filter=blob:none --sparse https://github.com/uiverse-io/galaxy` then
`git sparse-checkout set loaders`.)

Each file is plain HTML + a `<style>` block with generic class names
(`.button`, `.loader`). To use one:
1. Convert to a small React component; rename classes with a prefix
   (`.call-fab`, `.heart-loader`) and move the CSS into `globals.css`
   (`@layer utilities`, keyframes at top level).
2. Swap hard-coded colours for tokens (`var(--signal)` etc.) and px sizes
   to fit the design.
3. Add a reduced-motion fallback for anything animated.
4. Credit the author and Uiverse.io in a comment (MIT; attribution
   appreciated), and in `DESIGN.md`.

Good fits: tasteful loaders for form submits, a phone/WhatsApp floating
button, toggles and checkboxes for forms, subtle background `Patterns`.

## 4. Restraint

One or two library pieces per site is usually right. Each must earn its
place: help the visitor decide, contact or trust the business. Then
re-run contrast, the 390px overflow check, and `tsc`/`eslint`/`build`.
