import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Icons are drawn from pixel maps (# = filled) so the source shows exactly
// what renders, and they stay crisp at any size.
function pixelRects(map: string[]) {
  return map.flatMap((row, y) =>
    [...row].flatMap((ch, x) =>
      ch === "#" ? [<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />] : [],
    ),
  );
}

const ARROW = [
  "..#####",
  "....###",
  "...##.#",
  "..##..#",
  ".##....",
  "##.....",
  "#......",
];

const TICK = [
  "......#",
  ".....##",
  "#...##.",
  "##.##..",
  ".###...",
  "..#....",
];

/** Pixel arrow (↗). */
export function PixelArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
      fill="currentColor"
      aria-hidden="true"
      className={cn("size-3", className)}
    >
      {pixelRects(ARROW)}
    </svg>
  );
}

/** Pixel tick, for feature lists. */
export function PixelTick({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 7 6"
      shapeRendering="crispEdges"
      fill="currentColor"
      aria-hidden="true"
      className={cn("mt-1 h-2.5 w-3 shrink-0 text-signal", className)}
    >
      {pixelRects(TICK)}
    </svg>
  );
}

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-pixel inline-flex items-center gap-2 border-2 px-2.5 py-1 text-[10px] uppercase",
        tone === "light"
          ? "border-hairline text-ink/60"
          : "border-snow/20 text-snow/75",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 bg-signal" />
      {children}
    </span>
  );
}

/** Pixel CTA: square, hard-shadowed, presses in two steps. */
export function ArrowLink({
  href,
  children,
  tone = "dark",
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light" | "glow";
  className?: string;
}) {
  const tones = {
    dark: "bg-snow text-night",
    light: "bg-chalk text-ink",
    glow: "bg-signal text-night",
  };
  const wells = {
    dark: "bg-night/10",
    light: "bg-ink/10",
    glow: "bg-night/15",
  };

  return (
    <Link
      href={href}
      className={cn(
        "btn-pixel group inline-flex items-center gap-3 py-2 pl-5 pr-2 text-sm font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
      <span
        className={cn(
          "flex size-7 items-center justify-center rounded-[var(--round-inner)] transition-transform duration-150 [transition-timing-function:steps(2)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
          wells[tone],
        )}
      >
        <PixelArrow />
      </span>
    </Link>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="pixel-grid px-4 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl border-b-2 border-hairline pb-14">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display mt-6 max-w-3xl text-balance text-5xl leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {lede && (
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink/65">
            {lede}
          </p>
        )}
      </div>
    </section>
  );
}
