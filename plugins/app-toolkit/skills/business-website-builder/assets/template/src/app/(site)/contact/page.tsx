import type { Metadata } from "next";
import { siteConfig, process } from "@/lib/site-config";
import Reveal from "@/components/Reveal";
import QuoteForm from "@/components/QuoteForm";
import { PageHeader, Eyebrow } from "@/components/ui-bits";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a website project with ${siteConfig.name}. Free discovery call, fixed quote, replies within the hour.`,
  alternates: { canonical: "/contact" },
};

const contactRows = [
  { label: "Email", value: siteConfig.email, href: siteConfig.emailHref },
  { label: "Phone", value: siteConfig.phone, href: siteConfig.phoneHref },
  {
    label: "WhatsApp",
    value: "Message us",
    href: siteConfig.whatsappHref,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us about your business"
        lede={`Free discovery call, fixed quote, no obligation. ${siteConfig.replyTime}`}
      />

      <section className="px-4 py-16 pb-28 sm:px-6 lg:px-8 lg:pb-36">
        <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="bezel">
              <div className="bezel-core divide-y divide-hairline">
                {contactRows.map((row) => (
                  <div key={row.label} className="px-7 py-5">
                    <p className="font-pixel text-[10px] uppercase text-ink/55">
                      {row.label}
                    </p>
                    <a
                      href={row.href}
                      {...(row.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="mt-1.5 block break-all text-[15px] text-ink transition-colors duration-300 hover:text-signal"
                    >
                      {row.value}
                    </a>
                  </div>
                ))}
                <div className="px-7 py-5">
                  <p className="font-pixel text-[10px] uppercase text-ink/55">
                    Working with
                  </p>
                  <p className="mt-1.5 text-[15px] text-ink">
                    {siteConfig.serviceArea}
                  </p>
                </div>
              </div>
            </div>

            <div className="bezel mt-4">
              <div className="bezel-core p-7">
                <Eyebrow>What happens next</Eyebrow>
                <ol className="mt-5 space-y-4">
                  {process.map((step, i) => (
                    <li key={step.title} className="flex gap-3">
                      <span className="font-pixel text-[11px] tabular-nums leading-6 text-signal">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[14px] leading-6 text-ink/70">
                        {step.title}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.1}>
            <QuoteForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
