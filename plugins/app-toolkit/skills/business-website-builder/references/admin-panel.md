# Admin panel (required on every site)

Every site ships with a private admin panel at `/admin`. It is part of the
offer, not an extra: clients can see their enquiries and change the simple
things themselves instead of emailing for every edit.

## What it does

| Page | Lets the client |
|---|---|
| `/admin` Enquiries | See every contact-form message (also still emailed), set a status (new / contacted / won / lost), keep notes, call / email / WhatsApp in one tap, delete |
| `/admin/content` Offer & prices | Turn the offer on/off and edit its wording and slashed price; edit each service's price line; edit opening hours |
| `/admin/work` Portfolio | Add, edit, reorder and remove projects/gallery items with an uploaded image |

Rename labels to the trade (e.g. "Portfolio" → "Gallery" for a bakery,
"Offer" → "This month's deal"), but keep all three pages.

## How it's built (already in the template)

- `src/lib/site-config.ts`: the **defaults**. Admin edits override them.
- `src/lib/content.ts`: `getContent()` merges saved edits over the defaults
  (`unstable_cache`, tag `content`). Public pages call it; anything new the
  client should edit goes into `StoredContent` + `getContent()` + a form.
- `src/lib/store.ts`: Upstash Redis over REST (`KV_REST_API_URL` /
  `KV_REST_API_TOKEN`). Local dev without them: `.data/store.json`
  (gitignored). Live without them: the site shows the defaults and the
  panel shows a "storage isn't connected" banner.
- `src/lib/uploads.ts`: Vercel Blob (`BLOB_READ_WRITE_TOKEN`); local dev
  falls back to `public/uploads/` (gitignored). JPG/PNG/WebP, 4MB max.
- `src/lib/enquiries.ts`: enquiries saved by `send-quote.ts` before the
  email is sent, so a Resend failure never loses a lead.
- Login: one password. `ADMIN_PASSWORD` + `ADMIN_SESSION_SECRET` env vars,
  HMAC-signed httpOnly cookie (`src/lib/admin-token.ts`). `src/proxy.ts`
  bounces logged-out visitors; every page and server action re-checks
  (`requireAdmin()`), because server actions can be called directly.
- Saves call `updateTag("content")` + `revalidatePath("/", "layout")`, so
  public pages stay static and fast but update immediately.
- Public pages live in `src/app/(site)/` (navbar + footer); the admin lives
  in `src/app/admin/` with its own chrome. `/admin` is `noindex` and
  disallowed in `robots.ts`.

## Adding a new editable field

1. Default in `site-config.ts`.
2. Add it to `StoredContent` and the object `getContent()` returns.
3. Read it from `getContent()` in the page/component (server components;
   pass it as a prop into client components like the hero).
4. Add a field to an admin form and a server action that starts with
   `await requireAdmin()` and ends with `publish()`.

Keep the editable set small and plain: prices, hours, offers, photos,
announcements. Layout and design stay in code.

## Local testing

The dev server must run with the project folder as its working directory
(local storage writes to `<cwd>/.data`). Add a local-only
`ADMIN_PASSWORD` to `.env.local`, log in, and test: change the offer label
and check the homepage, add a project with an image and check `/work`,
seed an enquiry and change its status. Delete `.data/` and
`public/uploads/` afterwards.

## Launch steps (Vercel)

1. Project → Storage → **Upstash for Redis** (free plan) → connect to the
   project. This sets `KV_REST_API_URL` / `KV_REST_API_TOKEN`.
2. Project → Storage → **Blob** → connect. Sets `BLOB_READ_WRITE_TOKEN`.
3. Settings → Environment Variables: `ADMIN_PASSWORD` (long, unique; the
   client chooses it or you send it privately) and `ADMIN_SESSION_SECRET`
   (any long random string).
4. Redeploy, log in at `/admin`, and check the banner is gone.
5. Show the client the panel on a call. Tell them: enquiries still arrive by
   email too; changing the password logs everyone out.

Never type or paste the client's password or tokens yourself; they (or
Jeffrey) add them in Vercel.
