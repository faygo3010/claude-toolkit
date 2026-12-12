// Every business detail lives here, so the whole site rebrands from one file.
// Anything marked TO CONFIRM is a placeholder and needs your real details
// before launch.
export const siteConfig = {
  // Chosen Oct 2026 after a name search: pencil *lead* (every site starts
  // as a sketch), *pixels* (it ends on a screen), and sales *leads* (what
  // the site is for). No UK web agency trading under it. See
  // REDESIGN-CHECKLIST.md for the research.
  name: "Lead & Pixel",
  legalName: "Lead & Pixel", // Sole trader, so no "Ltd" and no company details
  shortName: "Lead & Pixel",
  // Other ways people type the name, so search engines connect them.
  alternateNames: ["Lead and Pixel", "Leads and Pixel", "LeadandPixel", "leadandpixel", "Lead & Pixel Web Design"],
  tagline: "Sketched in pencil. Built in pixels.",
  description:
    "Fast, hand-built websites for local and service businesses. Planned on paper around how your customers actually decide, written in plain English, and built to bring in leads.",

  phone: "07700 900000", // TO CONFIRM
  phoneHref: "tel:+447700900000", // TO CONFIRM
  whatsappHref: "https://wa.me/447700900000", // TO CONFIRM
  email: "hello@example.com", // TO CONFIRM
  emailHref: "mailto:hello@example.com", // TO CONFIRM

  domain: "leadandpixel.co.uk",
  url: "https://www.leadandpixel.co.uk",

  serviceArea: "UK-wide, remote first",
  hoursShort: "Mon–Fri 9am–6pm",
  replyTime: "We reply within an hour during working hours.",

  // Sole trader: the Companies Act footer details only apply to a Ltd.
  companyNumber: "",
  registeredOffice: "",

  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],

  privacy: {
    lastUpdated: "October 2026",
    retentionEnquiries: "12 months",
    retentionClients: "6 years",
  },
};

// The free-build promotion. Set `active: false` to switch every mention of
// it off (hero label, homepage offer box, Services price, Contact intro) and
// bring the normal build price back. Conditions are stated plainly wherever
// "free" appears, as UK advertising rules (CAP Code) require.
export const offer = {
  active: true,
  label: "Free website build · limited spaces",
  headline: "£0 website build",
  summary:
    "We design and build your website for free. You only pay for your domain and hosting, and we agree those costs with you before anything starts.",
  included: [
    "Custom design, built around your business",
    "Works properly on phones and computers",
    "Contact or quote form delivered to your inbox",
    "Core Google setup: titles, descriptions, Business Profile help",
  ],
  youPay: [
    "Your domain name (usually £10–£15 a year)",
    "Hosting & Care from £35 a month (hosting, updates, small changes)",
  ],
  terms:
    "Limited number of free builds each month. No obligation until you approve the plan and the hosting costs.",
  // Shown crossed out beside "Free now". Labelled "Standard price" (not
  // "was"): UK pricing rules expect a "was" price to have been charged.
  standardPrice: "£1,195",
};

// Ordered deliberately: the full build is the core offer, so it leads.
// Prices (Oct 2026) sit below UK market averages on purpose, to win early
// clients: freelance brochure sites typically £1,500–£3,000, local SEO
// £300–£800/mo, care plans £50–£150/mo (Whito, Mapletree, Lilach Bullock
// guides). Revisit once the portfolio grows.
export const services = [
  {
    slug: "build",
    title: "Website Design & Build",
    lede: "A complete site, designed and coded from scratch.",
    description:
      "Not a template with your logo dropped in. We plan the pages around what your customers need to see before they pick up the phone, then design and build every part of it.",
    features: [
      "Discovery call and written questionnaire",
      "Custom design, built for phones first",
      "Copywriting help in plain, confident English",
      "Contact and quote forms delivered to your inbox",
      "Core SEO: titles, descriptions, Google Business setup",
      "Privacy policy and the legal details your business must show",
    ],
    from: "£1,195 – £2,295 · fixed quote",
  },
  {
    slug: "redesign",
    title: "Redesigns",
    lede: "Your current site, rebuilt to actually convert.",
    description:
      "Keep what works, replace what doesn't, and move everything across without losing your Google rankings.",
    features: [
      "Audit of your current site and analytics",
      "Content carried across and rewritten",
      "Redirects set up so old links keep working",
    ],
    from: "£895 – £1,795 · fixed quote",
  },
  {
    slug: "seo",
    title: "Local SEO",
    lede: "Show up when people nearby search for what you do.",
    description:
      "The foundations that get a local business found: page structure, Google Business Profile, and reviews.",
    features: [
      "Google Business Profile optimised",
      "Service and area pages",
      "Speed and technical checks",
    ],
    from: "£195 setup or £225 – £395/mo",
  },
  {
    slug: "care",
    title: "Hosting & Care",
    lede: "Hosting, updates and changes, handled.",
    description:
      "Fast hosting, your domain and email set up properly, and small changes done for you whenever you need them.",
    features: [
      "Fast, secure hosting",
      "Domain and business email setup",
      "Small edits included each month",
    ],
    from: "£35 – £75/mo",
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  location: string;
  summary: string;
  delivered: string[];
  image: string;
  url?: string;
};

// Real work only. Add each new client here once the site is live.
export const work: CaseStudy[] = [
  {
    slug: "roots",
    client: "Roots Cleaning Services",
    sector: "Commercial & domestic cleaning",
    location: "London & Luton",
    summary:
      "A new cleaning company needed to look established from day one. We built a site that leads with proof: real before-and-after photos you can drag to compare, a written standard for every visit, and a quote form that lands straight in their inbox.",
    delivered: [
      "Brand palette and type",
      "Scroll-driven before & after",
      "Quote form with spam protection",
      "Companies Act details and privacy policy",
      "Domain, email and hosting setup",
    ],
    image: "/work/roots.png",
    url: "https://www.rootscleaningservices.co.uk",
  },
];

// What we genuinely stand on.
export const promises = [
  {
    title: "Fixed price, agreed up front",
    body: "You know the full cost before any work starts. No hourly creep, no surprise invoices.",
  },
  {
    title: "You own everything",
    body: "Your domain, your code, your content. If you ever leave, it all goes with you.",
  },
  {
    title: "Built to load fast",
    body: "Modern, hand-written code instead of heavy page builders, so pages open instantly on a phone.",
  },
  {
    title: "The boring bits, done properly",
    body: "Privacy policy, company details, spam-proof forms, redirects. The things DIY sites quietly get wrong.",
  },
];

// A real sequence, so the numbering carries information.
export const process = [
  {
    title: "Discovery call",
    body: "A free 30-minute call about your business, your customers, and what the site needs to do.",
    image: "/process/1-discovery.jpg",
    alt: "A notebook of call notes beside a phone and a coffee",
  },
  {
    title: "Questionnaire & quote",
    body: "A short written questionnaire, then a fixed quote and a timeline. Nothing starts until you approve it.",
    image: "/process/2-quote.jpg",
    alt: "A ticked questionnaire and a pen beside a folded quote",
  },
  {
    title: "Design & build",
    body: "You see the design early and give feedback in plain words. We handle every technical decision.",
    image: "/process/3-build.jpg",
    alt: "A laptop showing a site design beside its code, with the pencil sketch next to it",
  },
  {
    title: "Launch & care",
    body: "We run a launch checklist, connect your domain, and stay on hand for changes afterwards.",
    image: "/process/4-launch.jpg",
    alt: "A finished website shown on a phone and a laptop",
  },
];
