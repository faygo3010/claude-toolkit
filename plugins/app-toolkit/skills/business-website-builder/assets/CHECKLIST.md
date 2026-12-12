# Build checklist: {{BUSINESS NAME}}

Legend: `[ ]` to do · `[x]` done and verified · `[!]` needs the client

## 1. Brief
- [ ] Interview rounds 1–7 done (`references/questionnaire.md`)
- [ ] `BRIEF.md` written and confirmed by the client
- [ ] Name checks done (only if choosing/changing a name)

## 2. Setup
- [ ] Template copied into a new folder (never inside another client's repo)
- [ ] `package.json` name changed, `npm install` done, dev server on a free port
- [ ] `git init` on branch `main`
- [ ] `.gitignore` present (lists `.env*`) before `.env.local` exists

## 3. Content
- [ ] `site-config.ts`: name, legal name, contact, domain, hours, area
- [ ] Services in sales order, real prices or "quote only"
- [ ] Process steps are the client's real process
- [ ] Work section shows only real work (or is replaced by promises)
- [ ] Company number + registered office (if Ltd)
- [ ] Privacy page: processors, retention, contact
- [ ] Every unknown fact marked `TO CONFIRM`; none invented

## 4. Design
- [ ] Preset chosen; tokens set; fonts loaded via next/font
- [ ] Logo mark replaced (client's logo or a simple mark)
- [ ] `scripts/contrast.mjs` run, all text ≥ 4.5:1
- [ ] Custom cursor kept or removed on purpose
- [ ] `DESIGN.md` written (tokens, type, components + sources, known gaps)
- [ ] Library pieces (VengeanceUI / Uiverse) restyled to tokens, a11y +
      reduced motion checked, authors credited; FAQ answers are facts only

## 5. Hero
- [ ] Concept confirmed; exact on-image words agreed
- [ ] Credit cost quoted and approved before generating
- [ ] Keyframes checked by eye (no gibberish text, consistent props)
- [ ] Clips checked with a contact sheet; glitches reported
- [ ] 1080p desktop + 720p mobile encodes; poster + end still saved
- [ ] `ZOOM_ORIGIN` measured on the last frame

## 5b. Admin panel (required)
- [ ] Labels renamed to the trade (Portfolio → Gallery etc.)
- [ ] Everything the client wants to change themselves is editable
- [ ] Tested locally: offer edit shows on the homepage, project + image
      shows on the work page, enquiry status/notes save
- [ ] `.data/` and `public/uploads/` deleted after testing

## 6. Verify
- [ ] `npx tsc --noEmit`, `npx eslint .`, `npx next build` clean
- [ ] Every route returns 200; `/admin` redirects to login when logged out
- [ ] Headless screenshots at 1440px and 390px (`scripts/shoot.mjs`), no
      horizontal overflow
- [ ] Hero plays end to end; zoom lands centred
- [ ] Contact form shows a sensible error without `RESEND_API_KEY`
- [ ] No console errors on a fresh load

## 7. Hand-over
- [ ] Summary of what was built + `TO CONFIRM` list
- [ ] Credits spent reported
- [ ] Commit / push only when the client or Jeffrey asks (private repo by default)
- [ ] Launch steps: domain, Resend domain verification, `.env.local`, Vercel
- [ ] Admin live: Upstash Redis + Blob connected, `ADMIN_PASSWORD` and
      `ADMIN_SESSION_SECRET` set by the client/Jeffrey, login checked,
      client shown the panel
