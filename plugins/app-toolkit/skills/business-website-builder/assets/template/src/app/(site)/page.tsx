import {
  siteConfig,
  promises,
  process,
} from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import HeroScrollVideo from "@/components/HeroScrollVideo";
import { getContent } from "@/lib/content";
import OfferSection from "@/components/OfferSection";
import OfferPrice from "@/components/OfferPrice";
import CaseStudy from "@/components/CaseStudy";
import { PixelPencil } from "@/components/Logo";
import Reveal from "@/components/Reveal";
import { ArrowLink, Eyebrow, PixelTick } from "@/components/ui-bits";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Who this is for. Named plainly so the right visitors recognise themselves.
const sectors = [
  "Cleaning companies",
  "Trades & contractors",
  "Salons & clinics",
  "Cafés & restaurants",
  "Consultants",
  "Local shops",
  "Start-ups",
];

export default async function Home() {
  const { offer, services, work } = await getContent();

  return (
    <>
      {/* Hero: full-screen, scroll-scrubbed sketch-to-site footage */}
      <HeroScrollVideo offer={offer} />

      <OfferSection offer={offer} />

      <section className="px-4 pt-16 sm:px-6 lg:px-8">
        {/* Who it's for */}
        <Reveal className="mx-auto max-w-6xl border-y-2 border-hairline py-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-pixel text-[11px] uppercase text-ink/55">
              Built for
            </span>
            <ul className="flex flex-wrap gap-1.5">
              {sectors.map((s) => (
                <li
                  key={s}
                  className="border-2 border-hairline px-2.5 py-1 text-[12px] text-ink/70"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Services: the full build leads */}
      <section className="px-4 py-28 sm:px-6 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-6xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Services</Eyebrow>
              <h2 className="font-display mt-5 max-w-lg text-balance text-4xl leading-[1.02] text-ink sm:text-5xl">
                Everything a business site needs, in one place
              </h2>
            </div>
            <ArrowLink href="/services" tone="light">
              All services
            </ArrowLink>
          </Reveal>

          <Reveal className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6" stagger>
            {services.map((service, i) => (
              <div
                key={service.slug}
                data-reveal-item
                className={i === 0 ? "md:col-span-6" : "md:col-span-2"}
              >
                <div className="bezel h-full">
                  <div
                    className={
                      i === 0
                        ? "bezel-core flex h-full flex-col gap-6 p-7 sm:flex-row sm:items-start sm:p-10"
                        : "bezel-core flex h-full flex-col p-7 sm:p-8"
                    }
                  >
                    <div className={i === 0 ? "sm:w-1/2" : undefined}>
                      <span className="font-pixel text-[11px] tabular-nums text-signal">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className={
                          i === 0
                            ? "font-display mt-4 text-3xl text-ink"
                            : "font-display mt-4 text-xl text-ink"
                        }
                      >
                        {service.title}
                      </h3>
                      <p className="mt-3 text-pretty text-[14px] leading-relaxed text-ink/65">
                        {i === 0 ? service.description : service.lede}
                      </p>
                      {i === 0 && offer.active && (
                        <OfferPrice price={offer.standardPrice} size="md" className="mt-5" />
                      )}
                    </div>

                    {i === 0 ? (
                      <ul className="grid gap-2 sm:w-1/2">
                        {service.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink/70"
                          >
                            <PixelTick />
                            {f}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="font-pixel mt-auto pt-6 text-[10px] uppercase text-ink/55">
                        {service.from}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Selected work */}
      <section className="px-4 pb-28 sm:px-6 lg:px-8 lg:pb-36">
        <div className="mx-auto max-w-6xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Selected work</Eyebrow>
              <h2 className="font-display mt-5 max-w-lg text-balance text-4xl leading-[1.02] text-ink sm:text-5xl">
                Real businesses, live sites
              </h2>
            </div>
            <p className="max-w-xs text-[13px] leading-relaxed text-ink/55">
              Every project here is a working site you can visit today.
            </p>
          </Reveal>

          <Reveal className="mt-14 grid gap-4" stagger>
            {work.map((study) => (
              <div key={study.slug} data-reveal-item>
                <CaseStudy study={study} />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="pixel-grid border-y-2 border-hairline bg-paper-deep/60 px-4 py-28 sm:px-6 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="font-display mt-5 max-w-xl text-balance text-4xl leading-[1.02] text-ink sm:text-5xl">
              From first call to live site, in four steps
            </h2>
          </Reveal>

          <Reveal
            className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            stagger
          >
            {process.map((step, i) => (
              <div key={step.title} data-reveal-item className="bezel flex flex-col p-2">
                <div className="relative aspect-[4/3] overflow-hidden border-2 border-hairline bg-paper-deep">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 pt-5 sm:p-5">
                  <span className="font-pixel text-[11px] tabular-nums text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display mt-4 text-2xl text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-pretty text-[14px] leading-relaxed text-ink/65">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Promises */}
      <section className="px-4 py-28 sm:px-6 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>Why work with us</Eyebrow>
            <h2 className="font-display mt-5 max-w-xl text-balance text-4xl leading-[1.02] text-ink sm:text-5xl">
              No jargon, no lock-in, no surprises
            </h2>
          </Reveal>

          <Reveal className="mt-14 grid gap-4 sm:grid-cols-2" stagger>
            {promises.map((c) => (
              <div key={c.title} data-reveal-item>
                <div className="bezel h-full">
                  <div className="bezel-core h-full p-8">
                    <h3 className="font-display text-xl leading-snug text-ink">
                      {c.title}
                    </h3>
                    <p className="mt-3 text-pretty text-[14px] leading-relaxed text-ink/65">
                      {c.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-4 pb-28 sm:px-6 lg:px-8 lg:pb-36">
        <Reveal className="mx-auto max-w-6xl">
          <div className="bezel bezel-dark">
            <div className="bezel-core bezel-core-dark relative overflow-hidden px-8 py-20 text-center sm:px-14 sm:py-28">
              <div
                aria-hidden="true"
                className="pixel-grid absolute inset-0 bg-[radial-gradient(70%_120%_at_50%_0%,rgba(141,156,255,0.22),transparent_60%)]"
              />
              <div className="relative">
                <div className="mb-8 flex justify-center">
                  <span className="flex size-16 items-center justify-center border-2 border-signal/40 bg-paper">
                    <PixelPencil size={44} />
                  </span>
                </div>
                <Eyebrow>Free discovery call</Eyebrow>
                <h2 className="font-display mx-auto mt-6 max-w-2xl text-balance text-4xl leading-[1.05] text-ink sm:text-6xl">
                  Tell us about your business
                </h2>
                <p className="mx-auto mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-ink/70">
                  A few details is all it takes. We&apos;ll come back with ideas
                  and a fixed quote.
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  <ArrowLink href="/contact" tone="glow">
                    Start a project
                  </ArrowLink>
                  <a
                    href={siteConfig.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-[var(--round-btn)] border-2 border-ink/25 px-5 py-2 text-sm font-semibold text-ink transition-colors duration-150 hover:border-signal hover:text-signal"
                  >
                    WhatsApp us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

