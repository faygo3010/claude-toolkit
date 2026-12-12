# Client questionnaire

Ask in rounds, not all at once. A wall of 30 questions gets skipped answers;
four at a time gets real ones. Before each round, pre-fill anything the
person has already told you and just ask them to confirm it.

Use the `AskUserQuestion` tool for choices (max 4 questions per call, 2–4
options each; the user can always type "Other"). Ask plain chat questions for
facts that need typing (names, numbers, addresses). Put a recommended option
first and label it "(Recommended)" when you have a genuine view.

If they don't know an answer, don't stall: record it as `TO CONFIRM` in
`site-config.ts` and move on. Never invent facts about a real business:
reviews, years trading, team size, accreditations, client names. A made-up
claim on a live site misleads customers and can breach advertising rules
(in the UK, the CAP Code). Leave a clear placeholder instead.

---

## Round 1: the business (chat, free text)

Ask as one short message with a numbered list:

1. Business name, and the legal name if different (e.g. "Ltd")
2. What you do, in one sentence, as you'd say it to a customer
3. Where you work: town/city and how far you travel (or "online / UK-wide")
4. Who your best customers are (homeowners? offices? landlords? brides?)
5. Phone, email, WhatsApp (if used), opening hours
6. Do you already own a domain? Do you have a logo? (files welcome)

Why: everything in `siteConfig` comes from here. The one-sentence answer
usually becomes the meta description and the hero sub-line.

If they're a limited company, also ask for the **company number** and
**registered office address**. UK law (Companies Act 2006) requires these on
the website. The footer template shows them automatically when filled in.

## Round 2: goals (AskUserQuestion)

- **Main job of the site?** Get enquiries / Take bookings / Get phone calls /
  Show a portfolio
- **The one button you most want people to press?** Get a quote / Book now /
  Call us / WhatsApp us
- **Current website?** None / Have one, replacing it / Have one, keep the domain
- **When do you need it live?** ASAP / Within a month / No rush

Why: the main goal decides the primary CTA, which appears in the navbar, the
hero, and the closing section. Replacing an old site means planning redirects
so Google rankings carry over.

## Round 3: services and prices (chat)

Ask them to list each service with:
- a short name
- one line on what it is
- what's included (bullet points are fine)
- price, "from" price, minimum, or "quote only"
- which service they most want more of (it leads the page)

Also: any add-ons or extras.

Why: this fills `services[]`. The first service gets the big card, so order
by what they want to sell most, not alphabetically.

## Round 4: proof (chat + AskUserQuestion)

- **Real photos of your work?** (before/after, finished jobs, products, team)
  Yes, I'll send them / A few / None yet
- **Real customer reviews we can quote?** (with first name + town, with
  permission). Paste them, or say none yet
- Accreditations, insurance, DBS checks, trade bodies, guarantees
- Years trading / jobs done, *only if true and checkable*
- Past clients or projects they're happy to name

Why: proof sells a service business. If they have none yet, lean on honest
promises (fixed quotes, guarantees, process) like the "Why us" cards in the
template, and say so in the brief.

## Round 5: look and feel (AskUserQuestion)

- **Light or dark site?** Light / Dark / Not sure, suggest one
- **Overall style?** (pick the presets from `design-system.md` that suit the
  trade). Editorial & calm / Bold & modern / Warm & natural / Playful pixel
- **Brand colours?** Use my logo's colours / Pick for me / I'll give hex codes
- **Any websites you like the look of?** (chat: links welcome, including
  competitors, and what they like about them)

Why: these pick the preset, palette and fonts. If they like a competitor's
site, note what to match *and* what to do differently, so the site stands
apart in its local search results.

## Round 6: the hero (AskUserQuestion)

Offer 2–3 hero concepts written for *their* trade (see `hero-video.md` for
concept patterns) plus a "simple photo hero" option. Then ask:

- **Hero type?** Scroll-driven video (Recommended) / Still photo with scroll
  wipe / Simple photo
- **Use your own footage/photos or generate them?** Mine / Generate with AI /
  Mix

Tell them the rough credit cost of generating before they choose (image
≈0.25–1 credit, 5s video clip ≈5–7.5 credits each, typically 2 clips).

## Round 7: pages and features (AskUserQuestion, multiSelect)

- **Pages?** Services / About / Work or Gallery / Contact (+ Privacy always)
- **Extras?** FAQ / Before-after slider / WhatsApp button / Booking link
- **Contact form fields beyond name/email/phone/message?** e.g. postcode,
  property size, budget, date needed
- **What do you want to change yourself in the admin panel?** (multiSelect;
  the panel is always included) Prices / Opening hours / Offers or deals /
  Gallery or portfolio photos / Something else. Note the answers in the
  brief so each one gets an admin field (`references/admin-panel.md`).

## Round 8: only if they have no name (or want a better one)

Offer to research names. Follow the naming checks in `SKILL.md`: competitor
clash search, Companies House, domain availability, 3 options with reasons.

---

## After the interview: write the brief

Write `BRIEF.md` in the project with:
- Business facts (Round 1), goal and primary CTA (Round 2)
- Services table (Round 3), proof available (Round 4)
- Chosen preset, palette, fonts, references (Round 5)
- Hero concept, exact words that will appear in generated images, credit
  estimate (Round 6)
- Pages and features (Round 7), including what the admin panel must let
  the client edit
- A `TO CONFIRM` list of every missing fact

Show a short summary in chat and ask "Anything to change before I build?"
Building from a confirmed brief avoids rebuilding later.
