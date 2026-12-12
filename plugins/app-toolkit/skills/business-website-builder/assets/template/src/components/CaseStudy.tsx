"use client";

import Image from "next/image";
import { useState } from "react";
import type { CaseStudy as CaseStudyType } from "@/lib/site-config";
import { PixelArrow } from "@/components/ui-bits";

/**
 * One project: a framed screenshot beside what was delivered. Falls back to
 * a labelled panel until the screenshot exists, never a broken-image icon.
 */
export default function CaseStudy({ study }: { study: CaseStudyType }) {
  const [missing, setMissing] = useState(!study.image);

  return (
    <article className="bezel">
      <div className="bezel-core grid overflow-hidden lg:grid-cols-12">
        <div className="relative aspect-[16/10] border-b-2 border-hairline bg-paper-deep/60 lg:border-b-0 lg:border-r-2 lg:col-span-7 lg:aspect-auto lg:min-h-[26rem]">
          {missing ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
              <p className="font-display text-2xl text-ink/55">{study.client}</p>
              <p className="font-pixel text-[11px] uppercase text-ink/55">
                Screenshot coming soon
              </p>
            </div>
          ) : (
            <Image
              src={study.image}
              alt={`The ${study.client} homepage`}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-top"
              onError={() => setMissing(true)}
            />
          )}
        </div>

        <div className="flex flex-col p-7 sm:p-10 lg:col-span-5">
          <span className="font-pixel text-[10px] uppercase text-signal">
            {study.sector} · {study.location}
          </span>
          <h3 className="font-display mt-4 text-3xl leading-tight text-ink">
            {study.client}
          </h3>
          <p className="mt-4 text-pretty text-[14px] leading-relaxed text-ink/65">
            {study.summary}
          </p>
          <ul className="mt-6 flex flex-wrap gap-1.5">
            {study.delivered.map((d) => (
              <li
                key={d}
                className="border-2 border-hairline px-2.5 py-1 text-[12px] text-ink/70"
              >
                {d}
              </li>
            ))}
          </ul>
          {study.url && (
            <a
              href={study.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-auto inline-flex items-center gap-2 pt-8 text-[13px] font-semibold text-ink transition-colors duration-150 hover:text-signal"
            >
              Visit the live site
              <PixelArrow className="transition-transform duration-150 [transition-timing-function:steps(2)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
