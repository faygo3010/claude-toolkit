"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";
import { PixelArrow } from "@/components/ui-bits";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);

  // Lock the page behind the overlay while it's up.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The overlay is mounted only while open, so nothing has to fight over its
  // visibility. GSAP is left to do the one thing it's good for here: the
  // staggered entrance of the links.
  useGSAP(
    () => {
      if (!open || !overlay.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced) return;

      gsap.fromTo(
        overlay.current.querySelectorAll("[data-nav-item]"),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.05,
        },
      );
    },
    { dependencies: [open], scope: overlay },
  );

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-5">
        <div className="pointer-events-auto flex w-full max-w-3xl items-center justify-between gap-6 rounded-[var(--round-bar)] border-2 border-hairline-strong bg-paper/80 py-1.5 pl-2 pr-1.5 shadow-[6px_6px_0_0_rgba(7,8,11,0.6)] backdrop-blur-xl">
          <Link
            href="/"
            className="min-w-0 shrink"
            onClick={() => setOpen(false)}
          >
            <Logo
              size={26}
              textClassName="text-[15px] sm:text-lg text-ink truncate"
            />
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {siteConfig.nav.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-pixel text-[11px] uppercase text-ink/60 transition-colors duration-150 hover:text-signal"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="btn-pixel group hidden items-center gap-2.5 bg-snow py-1.5 pl-4 pr-1.5 text-[13px] font-semibold text-night md:inline-flex"
            >
              Start a project
              <span className="flex size-6 items-center justify-center rounded-[var(--round-inner)] bg-night/10 transition-transform duration-150 [transition-timing-function:steps(2)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <PixelArrow />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative flex size-10 items-center justify-center rounded-[var(--round-btn)] border-2 border-hairline md:hidden"
            >
              <span
                className={cn(
                  "absolute h-0.5 w-4 bg-ink transition-transform duration-150 [transition-timing-function:steps(2)]",
                  open ? "translate-y-0 rotate-45" : "-translate-y-1",
                )}
              />
              <span
                className={cn(
                  "absolute h-0.5 w-4 bg-ink transition-transform duration-150 [transition-timing-function:steps(2)]",
                  open ? "translate-y-0 -rotate-45" : "translate-y-1",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-bleed overlay, mounted only while open */}
      {open && (
        <div
          ref={overlay}
          className="pixel-grid fixed inset-0 z-40 bg-paper/95 backdrop-blur-2xl md:hidden"
        >
          <nav className="flex h-full flex-col justify-center gap-1 px-8">
            {siteConfig.nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                data-nav-item
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-4 border-b-2 border-hairline py-4"
              >
                <span className="font-pixel text-[11px] tabular-nums text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-4xl text-ink transition-transform duration-150 [transition-timing-function:steps(2)] group-hover:translate-x-1">
                  {item.label}
                </span>
              </Link>
            ))}
            <Link
              href="/contact"
              data-nav-item
              onClick={() => setOpen(false)}
              className="btn-pixel mt-8 inline-flex items-center justify-center bg-snow px-6 py-4 text-sm font-semibold text-night"
            >
              Start a project
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
