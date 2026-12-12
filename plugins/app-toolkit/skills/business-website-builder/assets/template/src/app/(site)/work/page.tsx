import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import CaseStudy from "@/components/CaseStudy";
import Reveal from "@/components/Reveal";
import { ArrowLink, PageHeader } from "@/components/ui-bits";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Websites Lead & Pixel has designed and built for real UK businesses, including Roots Cleaning Services.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const { work } = await getContent();

  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Sites we've built"
        lede="No mock-ups or concept pieces. Every project here is live, and every client can be called for a reference."
      />

      <section className="px-4 py-16 pb-28 sm:px-6 lg:px-8 lg:pb-36">
        <div className="mx-auto grid max-w-6xl gap-4">
          {work.map((study) => (
            <Reveal key={study.slug}>
              <CaseStudy study={study} />
            </Reveal>
          ))}

          <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t-2 border-hairline pt-10">
            <p className="font-display max-w-md text-balance text-2xl text-ink">
              Your business could be next on this page.
            </p>
            <ArrowLink href="/contact">Start a project</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
