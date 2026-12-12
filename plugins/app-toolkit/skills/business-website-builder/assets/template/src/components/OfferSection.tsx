import type { Offer } from "@/lib/content";
import Reveal from "@/components/Reveal";
import OfferPrice from "@/components/OfferPrice";
import { ArrowLink, Eyebrow, PixelTick } from "@/components/ui-bits";

/** Homepage promotion box: what's free, what you pay, and the terms. */
export default function OfferSection({ offer }: { offer: Offer }) {
  if (!offer.active) return null;

  return (
    <section id="offer" className="scroll-mt-28 px-4 pt-16 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-6xl">
        <div className="bezel bezel-dark">
          <div className="bezel-core bezel-core-dark pixel-grid grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Eyebrow>{offer.label}</Eyebrow>
              <h2 className="font-display mt-6 text-5xl leading-none text-ink sm:text-6xl">
                {offer.headline}
              </h2>
              <OfferPrice price={offer.standardPrice} size="lg" className="mt-5" />
              <p className="mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-ink/75">
                {offer.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ArrowLink href="/contact" tone="glow">
                  Claim your free build
                </ArrowLink>
                <ArrowLink href="/work" tone="light">
                  See a site we built
                </ArrowLink>
              </div>
            </div>

            <div className="grid gap-4 lg:col-span-6">
              <div className="bezel">
                <div className="bezel-core p-6">
                  <p className="font-pixel text-[10px] uppercase text-signal">Free</p>
                  <ul className="mt-4 grid gap-2.5">
                    {offer.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/80">
                        <PixelTick />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="bezel">
                <div className="bezel-core p-6">
                  <p className="font-pixel text-[10px] uppercase text-ink/60">You only pay for</p>
                  <ul className="mt-4 grid gap-2.5">
                    {offer.youPay.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/80">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-ink/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-[12px] leading-relaxed text-ink/55">{offer.terms}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
