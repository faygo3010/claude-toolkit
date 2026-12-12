import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";
import { PageHeader } from "@/components/ui-bits";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses and protects your personal data.`,
  alternates: { canonical: "/privacy" },
};

const { privacy } = siteConfig;
const linkClass =
  "text-ink underline underline-offset-4 transition-colors duration-300 hover:text-signal";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        lede={`How we collect, use and protect your personal data. Last updated ${privacy.lastUpdated}.`}
      />

      <section className="px-4 py-16 pb-28 sm:px-6 lg:px-8 lg:pb-36">
        <div className="mx-auto max-w-2xl space-y-12">
          <Section title="Who we are">
            <p>
              {siteConfig.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is the
              data controller for personal data collected through this
              website. Questions about this policy go to{" "}
              <a className={linkClass} href={siteConfig.emailHref}>
                {siteConfig.email}
              </a>
              .
            </p>
          </Section>

          <Section title="What we collect">
            <p>
              When you send an enquiry, we collect what you choose to give us:
              your name, email address, phone number if provided, the service
              you&apos;re interested in, and anything you write in the message.
            </p>
          </Section>

          <Section title="How we use it">
            <p>
              Only to reply to your enquiry, prepare a quote, and, if you
              become a client, deliver and invoice the work. Our lawful basis is
              taking steps at your request before entering into a contract. We
              never sell your data or use it for third-party marketing.
            </p>
          </Section>

          <Section title="How long we keep it">
            <p>
              Enquiries that don&apos;t become projects are deleted after{" "}
              {privacy.retentionEnquiries}. Client records are kept for{" "}
              {privacy.retentionClients} to meet HMRC record-keeping rules.
            </p>
          </Section>

          <Section title="Who processes it">
            <p>
              Form submissions are delivered by email through Resend, and the
              site is hosted by Vercel. Both act only on our instructions.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              You can ask to see, correct or delete the data we hold about you
              at any time by emailing us. If you&apos;re unhappy with how we
              handle your data, you can complain to the Information
              Commissioner&apos;s Office at{" "}
              <a
                className={linkClass}
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
              >
                ico.org.uk
              </a>
              .
            </p>
          </Section>
        </div>
      </section>
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-ink">{title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink/65">
        {children}
      </div>
    </div>
  );
}
