# Launch, SEO and email setup

How leadandpixel.co.uk went live. Do the same for every site, in this order.
The code side (sitemap, robots, structured data, www redirect, analytics)
is already in the template; this file is the checklist around it.

## 1. Before deploying: code checks

- `siteConfig.url` is the final `https://www.<domain>` address. It feeds
  `metadataBase`, the sitemap, robots, canonical links and the JSON-LD.
- `src/proxy.ts` redirects the other www/bare form to `siteConfig.url`.
  `*.vercel.app` is only redirected when `REDIRECT_TO_DOMAIN=true`: set
  that in Vercel **after** the domain's DNS points at Vercel, never before
  (until then the domain still serves the client's old site).
- JSON-LD in `layout.tsx`: change `ProfessionalService` to the closest
  schema.org type (`HomeAndConstructionBusiness`, `BeautySalon`,
  `AutoRepair`, `Restaurant`, `CleaningService`...) and `areaServed` to the
  town or county the business really covers. Add `telephone`, `address`
  (only if customers visit) and `openingHours` when known.
- `robots.ts` disallows `/admin`; `sitemap.ts` lists every public route.
- Every page has its own `title` and `description` with trade + town in
  it ("Dog groomer in Blackburn | Name"), one `h1`.

## 2. Icons and share image

Put these in `src/app/` (Next picks them up by file name):

| File | Size | Notes |
|---|---|---|
| `favicon.ico` | 48×48 | Google Search needs a multiple of 48px |
| `icon.png` | 192×192 | |
| `apple-icon.png` | 180 or 192 | |
| `opengraph-image.jpg` | 1200×630 | the preview on WhatsApp, Facebook, iMessage |
| `opengraph-image.alt.txt` | one line | alt text for the share image |

Remove the template's icons first so no Lead & Pixel branding ships.

## 3. Deploy on Vercel

1. Private GitHub repo (`gh repo create <name> --private --source . --push`),
   only after the owner says yes.
2. Vercel → Add New Project → import the repo. Every push to `main`
   deploys from then on.
3. Environment variables (owner adds them; never type real keys yourself):
   `RESEND_API_KEY`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, and connect
   Upstash Redis + Blob under Storage (see `admin-panel.md`).
4. Domains → add `www.<domain>` and `<domain>`, set the bare one to
   redirect to www. Vercel shows the exact DNS records; the owner adds
   them at their registrar (GoDaddy, Namecheap, 123-reg...).
5. Vercel Analytics: enable it in the project (the `<Analytics />`
   component is already in the layout).

## 4. Email that doesn't land in spam

Lead & Pixel's own outreach got zero replies partly because the domain had
no SPF, no MX and DMARC `p=quarantine`. Set this up on day one:

- **Resend:** add the domain in Resend, add the DNS records it gives
  (SPF and DKIM on its `send.` subdomain), wait for "Verified", then change
  the form's `from` to `enquiries@<domain>`. Until then the form sends
  from `onboarding@resend.dev`, which only reaches the account owner.
- **Mailbox:** if the business wants to receive `@<domain>` email, set up
  Google Workspace / Microsoft 365 / the registrar's mail and add its MX
  and SPF records. Only one SPF TXT record per name; merge `include:`s.
- **DMARC:** `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:<their inbox>`
  to start; tighten to `quarantine` once SPF and DKIM pass.
- **Check it:** `nslookup -type=txt <domain>`, `nslookup -type=mx <domain>`,
  then send a test to a Gmail account and open "Show original": SPF, DKIM
  and DMARC must all say PASS.

## 5. Get it on Google

1. **Google Search Console:** add a Domain property, verify with the TXT
   record it gives, submit `https://www.<domain>/sitemap.xml`, and request
   indexing for the home page.
2. **Google Business Profile:** create or claim it, add the website link,
   the same phone number and hours as the site, photos and services. For
   local trades this brings more calls than the site's SEO does.
3. Ask the owner for 5 Google reviews from past customers in week one.
4. Check after a week: `site:<domain>` on Google shows the pages, and
   Search Console has no coverage errors.

## 6. Offers and prices (UK)

- A "free" offer must be genuinely free; state any conditions next to it
  (CAP Code). A slashed "was" price must be a real price the business has
  charged, not an invented one.
- Prices shown should match what the admin panel holds, so the owner can
  change them without a developer.

## 7. After launch

- Run the screenshots and route checks again against the live URL.
- Give the owner: the live link, the `/admin` link, how to log in, what
  they can change themselves, and the `TO CONFIRM` list.
- Note the launch date, domain registrar and Vercel project name in the
  client's folder.
