import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/content";
import OfferPrice from "@/components/OfferPrice";
import Reveal from "@/components/Reveal";
import { ArrowLink, PageHeader, PixelTick } from "@/components/ui-bits";

export const metadata: Metadata = {
  title: "Web Design Services & Prices",
  description:
    "Website design and build from £1,195, redesigns, local SEO, and hosting and care for small and service businesses across the UK. Fixed quotes, agreed up front.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const { offer, services } = await getContent();

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What we build, and what's included"
        lede="Every project gets a fixed quote before any work starts. Pick one service or combine them; most clients start with a full build and add care afterwards."
      />

      <section className="px-4 py-16 pb-28 sm:px-6 lg:px-8 lg:pb-36">
        <div className="mx-auto grid max-w-6xl gap-4">
          {services.map((service, i) => (
            <Reveal key={service.slug}>
              <div className="bezel">
                <div className="bezel-core grid gap-8 p-7 sm:p-10 md:grid-cols-12">
                  <div className="md:col-span-5">
                    <span className="font-pixel text-[11px] tabular-nums text-signal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display mt-4 text-3xl text-ink">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink/70">
                      {service.lede}
                    </p>
                    {service.slug === "build" && offer.active ? (
                      <div className="mt-6">
                        <OfferPrice price={offer.standardPrice} size="md" />
                        <p className="mt-2 text-[12px] leading-relaxed text-ink/55">
                          You pay only your domain and hosting.{" "}
                          <Link href="/#offer" className="underline underline-offset-2 hover:text-ink">
                            Offer details
                          </Link>
                        </p>
                      </div>
                    ) : (
                      <p className="font-pixel mt-6 inline-flex border-2 border-signal/40 bg-signal/10 px-3 py-1.5 text-[11px] uppercase text-ink/90">
                        {service.from}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-pretty text-[14px] leading-relaxed text-ink/60">
                      {service.description}
                    </p>
                    <ul className="mt-6 grid gap-2.5 border-t-2 border-hairline pt-6 sm:grid-cols-2">
                      {service.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink/60"
                        >
                          <PixelTick />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t-2 border-hairline pt-10">
            <p className="font-display max-w-md text-balance text-2xl text-ink">
              Not sure what you need? That&apos;s what the first call is for.
            </p>
            <ArrowLink href="/contact">Book a discovery call</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
