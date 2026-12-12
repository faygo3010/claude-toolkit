---
name: business-website-builder
description: Interview a business owner with structured question rounds, then build them a premium small-business website in Jeffrey's house style (Next.js 16 + Tailwind 4 token design system, one site-config file, GSAP scroll reveals, a full-screen scroll-scrubbed AI-generated hero video with a final zoom, Resend enquiry form, a required password-protected admin panel (enquiries inbox, offer/price/hours editing, portfolio uploads), privacy page, contrast and headless-screenshot checks, a DESIGN.md design-system file per project (from 84 bundled awesome-design-md references), curated VengeanceUI components and Uiverse Galaxy elements (FAQ accordion, floating call button, loaders), a build checklist, and launch steps: Vercel, domain, SEO, Google listing, email DNS). Use this whenever someone wants a new website for a business, a client, a shop, a trade, a salon, a café or any company, or says things like "make a site for my client", "build another business website like mine", "new website for a cleaning company / builder / bakery", "questionnaire to get a website right", even if they don't mention Next.js, the hero video or this skill by name.
---

# Business website builder

You build a client's website the way Jeffrey's agency (Lead & Pixel) builds
its own: first get the facts right through an interview, then start from a
proven template, re-theme it for the brand, generate a scroll-driven hero,
and verify everything before hand-over.

The template in `assets/template/` is the real Lead & Pixel site (dark pixel
preset). The Roots Cleaning Services site is the light "editorial" preset of
the same system. Both are described in `references/design-system.md`.

## Workflow

Work through these phases in order. Copy `assets/CHECKLIST.md` into the new
project as `CHECKLIST.md` at the start and tick items as you verify them. It
keeps a long build honest, and it doubles as the hand-over record.

### 1. Interview (don't skip)

Read `references/questionnaire.md` and run the rounds: the business, goals,
services, proof, look and feel, hero, pages. Ask in small rounds (≤ 4
questions each, `AskUserQuestion` for choices). Pre-fill whatever the user
already told you.

Then write `BRIEF.md` and get a "yes" before building. Building from a
confirmed brief is much cheaper than rebuilding from a guessed one.

Facts you don't have become `TO CONFIRM` placeholders. Never invent reviews,
client names, years trading or accreditations. A live site that misleads
customers hurts the client (and, in the UK, can breach the CAP Code).

### 2. Name (only if needed)

If the business has no name or wants a better one, research it properly
before anything gets generated, because the name ends up baked into hero
images:
- Web search for agencies/businesses in the same trade using the name
  (exact phrase, with and without "UK")
- Companies House search:
  `https://find-and-update.company-information.service.gov.uk/search/companies?q=<name>`
- Domain availability via RDAP (404 = unregistered):
  `.co.uk` → `https://rdap.nominet.uk/uk/domain/<domain>`,
  `.com` → `https://rdap.verisign.com/com/v1/domain/<domain>`
- Present a pick + 2 runners-up with reasons. Recommend a UK IPO trademark
  search before they trade.

### 3. Set up the project

```bash
# New sibling folder. Never inside another client's repo.
cp -r <skill>/assets/template "<Documents>/<CLIENT> WEBSITE"
cd "<Documents>/<CLIENT> WEBSITE" && npm install && git init -b main
# Dotfiles can be dropped when the skill syncs. Restore them if missing:
[ -f .gitignore ] || cp <skill>/assets/gitignore.txt .gitignore
[ -f .env.example ] || cp <skill>/assets/env.example.txt .env.example
```
Check `.gitignore` exists and lists `.env*` **before** creating `.env.local`.
Change `name` in `package.json`. Add a `.claude/launch.json` entry on a free
port and use `preview_start` to run it (not Bash).

Don't commit to a client's or another business's repository unless the user
asks. Jeffrey has explicitly reverted that before.

### 4. Content: `src/lib/site-config.ts` first

Every business fact lives there: name, legal name, tagline, description,
contact, domain, nav, `services`, `process`, `work`, `promises`. Fill it from
the brief, then adjust page copy in `src/app/**/page.tsx` to the trade (e.g.
"Work" → "Gallery" for a bakery; rename section headings to the client's
voice). Keep the structure: hero → who it's for → services → work/proof →
process → promises → CTA.

### 5. Design

First read `references/lessons.md`: hard-won rules on launch, hero,
performance and text effects from earlier client builds.


Read `references/design-system.md`. Pick the preset from Round 5, set the
tokens in `globals.css`, swap fonts in `layout.tsx`, replace the logo mark in
`Logo.tsx`, and decide whether the pencil cursor stays (it's Lead & Pixel's
signature, so remove it for most clients unless they want a custom one; see
`scripts/make-cursor.js`).

Then check contrast:
```bash
node <skill>/scripts/contrast.mjs --text "#ecebe4" --bg "#0d0e13,#181b24" --accent "#8d9cff"
```
and raise any faint-text classes that fail.

Write `DESIGN.md` in the project root from `assets/DESIGN.template.md`:
the client's tokens, type, radii, contrast rule, components and their
sources, section order, known gaps. Use 2–3 of the 84 bundled
`assets/design-md/*.md` (awesome-design-md) as references for structure
and principles only; never copy another brand's palette or identity.

### 5b. Components (VengeanceUI + Uiverse Galaxy)

Read `references/ui-libraries.md`. Start from the ready-adapted pieces in
`assets/components/` (`FaqAccordion` from VengeanceUI; `FloatingCall` and
`HeartLoader` from Uiverse.io; CSS in `extras.css`). A FAQ with answers
taken only from confirmed facts suits almost every service business (add
FAQPage JSON-LD). For anything else, search `assets/vengeanceui-index.tsv`
or `assets/galaxy-index.tsv`, install/fetch just that piece, restyle it to
the tokens, add reduced-motion and a11y fixes, and credit the author.
One or two pieces per site; each must help someone trust or contact the
business.

### 6. Hero

Read `references/hero-video.md` and follow it end to end: concept →
cost check and approval → keyframes (exact words, references, centred
payoff) → one clip per beat → contact-sheet check → 1080p + 720p encodes →
wire `HeroScrollVideo.tsx` constants. If the client chose a simple photo
hero, use one strong image with the same bottom-anchored copy and skip the
pin.

Always state credit costs and get a yes before generating. Higgsfield
"unlimited" plans don't apply through MCP.

### 6b. Admin panel (required)

Every site gets the admin panel at `/admin`. It is already in the template.
Read `references/admin-panel.md`, rename its labels to the trade, and
make sure everything the brief says the client wants to change themselves
(prices, hours, offers, photos) is editable there. Test it locally with a
local-only password: edit the offer, add a project with an image, seed an
enquiry and change its status, then delete `.data/` and `public/uploads/`.

### 7. Verify like a reviewer

- `npx tsc --noEmit`, `npx eslint .`, `npx next build`: all clean
- Every route 200 (`curl -s -o /dev/null -w "%{http_code}"`), and `/admin`
  redirects to `/admin/login` when logged out
- Screenshots with `scripts/shoot.mjs` at 1440×900 and 390×844 (mobile=1).
  Look at them; check overflow (`w` must equal `iw`), readable copy,
  hero beats, the zoom, forms on dark/light
- Grep for leftovers from the template: `Lead & Pixel`, `Groundwork`,
  `leadandpixel`, `Roots`, `pencil` (if the cursor was dropped)
- Fonts actually loaded (`document.fonts`) and no odd ligatures

### 8. Hand over

Report in plain English: what was built, what was checked, credits spent,
the `TO CONFIRM` list, and the launch steps (register domain, verify the
sending domain in Resend, `.env.local` from `.env.example`, deploy to
Vercel, then the admin panel steps in `references/admin-panel.md`: Upstash
Redis + Blob storage, `ADMIN_PASSWORD` / `ADMIN_SESSION_SECRET`). Offer to commit and push to a new **private** GitHub repo
(`gh repo create <name> --private --source . --push`); do it only on a yes.

### 9. Launch

Follow `references/launch-and-seo.md` step by step: canonical URL and
JSON-LD type, icons and share image, Vercel deploy and domain, email DNS
(SPF, DKIM, DMARC) so enquiries and outreach don't land in spam, Search
Console and Google Business Profile. This is how leadandpixel.co.uk was
launched; don't skip the email step.

## Bundled files

| Path | Use |
|---|---|
| `assets/template/` | The starter site (copy it, don't edit in place) |
| `assets/CHECKLIST.md` | Build checklist to copy into each project |
| `references/questionnaire.md` | The interview rounds and the brief format |
| `references/design-system.md` | Template anatomy, tokens, 4 style presets, font pitfalls |
| `references/admin-panel.md` | The required admin panel: what it does, how it works, launch steps |
| `references/launch-and-seo.md` | Going live: Vercel, domain, icons, SEO, email DNS, Google listing |
| `references/hero-video.md` | Hero concepts, Higgsfield costs, prompts, encoding, wiring |
| `references/lessons.md` | Lessons from real builds: redirects, private Blob, one-scene hero, performance, text effects |
| `assets/components/PhraseSwap.tsx` | Rotating phrase, whole words rise in turn (use instead of letter-splitting effects) |
| `references/ui-libraries.md` | DESIGN.md, VengeanceUI and Uiverse Galaxy: how to search, install, restyle, credit |
| `assets/DESIGN.template.md` | DESIGN.md skeleton for each project |
| `assets/design-md/` | 84 DESIGN.md references from awesome-design-md (MIT) |
| `assets/vengeanceui-index.tsv` | 139 VengeanceUI components: name, dependencies, description |
| `assets/galaxy-index.tsv` | ~3,800 Uiverse Galaxy elements: category, id, author, tags |
| `assets/components/` | Ready-adapted FaqAccordion, FloatingCall, HeartLoader + extras.css, licences |
| `assets/gitignore.txt`, `assets/env.example.txt` | Copies of the template dotfiles, in case sync drops them |
| `scripts/shoot.mjs` | Headless Edge screenshots at scroll positions (Windows Edge path) |
| `scripts/contrast.mjs` | WCAG contrast table for a palette |
| `scripts/make-cursor.js` | Pixel-art pencil cursor PNG generator |
