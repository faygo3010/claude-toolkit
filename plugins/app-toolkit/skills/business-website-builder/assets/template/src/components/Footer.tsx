import Link from "next/link";
import { siteConfig, services } from "@/lib/site-config";
import { getContent } from "@/lib/content";
import Logo from "@/components/Logo";

export default async function Footer() {
  const { details } = await getContent();
  return (
    <footer className="pixel-grid border-t-2 border-hairline px-4 pb-10 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo
              size={34}
              textClassName="text-2xl sm:text-3xl text-ink text-balance"
            />
            <p className="font-pixel mt-3 text-[11px] uppercase text-signal">
              {siteConfig.tagline}
            </p>
            <p className="mt-5 max-w-xs text-pretty text-[14px] leading-relaxed text-ink/55">
              {siteConfig.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-pixel text-[10px] uppercase text-ink/55">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href="/services"
                    className="text-[14px] text-ink/65 transition-colors duration-300 hover:text-ink"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-pixel text-[10px] uppercase text-ink/55">
              Pages
            </p>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-ink/65 transition-colors duration-300 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-pixel text-[10px] uppercase text-ink/55">
              Get in touch
            </p>
            <ul className="mt-5 space-y-3 text-[14px] text-ink/65">
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="break-all transition-colors duration-300 hover:text-ink"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors duration-300 hover:text-ink"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="text-ink/55">{siteConfig.serviceArea}</li>
              <li className="text-ink/55">{details.hoursShort}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 space-y-2 border-t-2 border-hairline pt-6 text-[11px] leading-relaxed text-ink/55">
          {/* Companies Act 2006: required if trading as a limited company. */}
          {siteConfig.companyNumber && (
            <p>
              {siteConfig.legalName} is a company registered in England and
              Wales. Company number {siteConfig.companyNumber}. Registered
              office: {siteConfig.registeredOffice}.
            </p>
          )}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.legalName}. All
              rights reserved.
            </p>
            <Link
              href="/privacy"
              className="underline underline-offset-4 transition-colors duration-300 hover:text-ink"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
