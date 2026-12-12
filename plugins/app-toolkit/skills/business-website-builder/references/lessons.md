# Lessons from client builds

Read before phase 5 (design) and again before launch. Each item cost a
round of fixes on a real site (a care-agency site, Nov–Dec 2026). The
template already includes the code fixes; the rest are rules.

## Launch and hosting

- **Never redirect `*.vercel.app` until the domain points at Vercel.**
  `siteConfig.url` is the client's domain, which still serves their OLD
  site until DNS moves. `src/proxy.ts` only redirects vercel.app when
  `REDIRECT_TO_DOMAIN=true`; tell the client to set it after the domain
  shows the new site. The www/bare redirect works whichever form
  `siteConfig.url` uses (it used to loop when the URL had no `www.`).
- **Vercel Storage appears only after the first deploy** (project →
  Storage tab), not on the import screen. Deploy first, add Upstash Redis
  and Blob, then redeploy.
- **New Blob stores are private.** `saveImage` tries public, falls back
  to private, and serves private photos through `/api/photo/<folder>/<file>`
  (images in the photo folder only). Don't paste Vercel's sample snippets
  into the project; the template already does this.
- **Explain `ADMIN_SESSION_SECRET` in plain words:** a long random string
  that signs the admin login; generate it (`openssl rand -hex 32` or a
  password generator) and paste it straight into Vercel. Never in chat.
- **`gh` may not be logged in** in cloud sessions. Commit locally, send a
  zip backup, ask the client to create an empty private repo, then attach
  it and push.

## Hero

- **One continuous scene.** Clients notice when the hero cuts or morphs
  between different rooms. Make it a single camera move through one
  place. For a longer move, generate a 10s clip from the first keyframe,
  then extend from that clip's exact last frame (upload it with
  `media_upload`; the session must allow `upload.higgsfield.ai`) and join
  the two dropping the duplicate frame. Check the seam frame by frame.
- **Scrub feel:** `scrub: 0.4` (1s felt laggy) and only seek once the
  previous seek finished (template does both). Encode the desktop video at
  crf 28, keyframe every 8 frames: ~5 MB for 15 s at 1080p, visually the
  same as 11 MB.
- **Captions along the journey** work well: short lines timed to where the
  camera is, one at a time, bigger on desktop (lg 72px, xl 88px, 2xl 104px)
  and ~30px on phones.

## Performance (test on a phone-sized, CPU-throttled browser)

These all looked fine on a fast desktop and lagged on real devices:
- **Never use `steps()` easing for reveals.** Stepped motion reads as lag.
  Use `power3.out`, transform/opacity only, `clearProps` when done.
- **No full-screen animated canvas backgrounds** (e.g. particle/star
  fields), especially with glow (`shadowBlur`). If a client insists: behind
  content, paused while the hero is on screen, no glow on phones, DPR ≤ 1.5.
- **No fixed full-screen grain/noise overlay**, no large `blur-3xl` blobs
  (use `radial-gradient` instead) and no `backdrop-blur` on fixed bars.
- Measure: scroll the page at 4× CPU slowdown and count frames over 50 ms;
  aim for zero.

## Text effects

- **Animated phrases go on their own line with `whitespace-nowrap`**, so
  the heading never reflows between line counts mid-animation (phones).
- **Don't split phrases into single letters.** Letter-rolling components
  bunch into clumps at phone size and can stack one letter per line in
  some browsers. Use `assets/components/PhraseSwap.tsx` (whole words rise
  in one after another, works everywhere, copies as normal text).
- Typing cursors need a visible size: `w-[0.06em] min-w-[3px] h-[0.82em]`.

## CSS gotchas

- A utility that sets the `background` shorthand (e.g. a gradient wash)
  wipes out any `bg-*` colour on the same element. Use `background-image`.
  This made a phone menu see-through.

## Design taste (this client; ask the next one)

- The small pill labels above headings ("ABOUT US") read as template-made
  to this owner; they asked for them removed everywhere.
- "Flat" was fixed with real photos inside sections, a floating card over
  a photo corner, one dark full-width band, deeper layered shadows and
  hover lift.
