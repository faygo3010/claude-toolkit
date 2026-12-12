import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

// The mark is the same 16×16 pixel pencil as the site's cursor, so the
// logo and the pointer are one object. Each character is one pixel:
// o outline · g graphite · w wood · b body · s body shade · f ferrule · e eraser
const PENCIL = [
  "............oeo.",
  "...........oeeeo",
  "..........ofeeee",
  ".........obffeeo",
  "........obbbffo.",
  ".......obbbsso..",
  "......obbbsso...",
  ".....obbbsso....",
  "....obbbsso.....",
  "...obbbsso......",
  "..obbbsso.......",
  "..owbsso........",
  ".owwwso.........",
  ".owwoo..........",
  "ogoo............",
  ".o..............",
];

const FILL: Record<string, string> = {
  o: "#07080b",
  g: "#2b2e3a",
  w: "#e9c99a",
  b: "#f2c94c",
  s: "#ae9137",
  f: "#b9bdc9",
  e: "#f08ca0",
};

// Precomputed once: one <rect> per pixel.
const PIXELS = PENCIL.flatMap((row, y) =>
  [...row].flatMap((ch, x) => (FILL[ch] ? [{ x, y, fill: FILL[ch] }] : [])),
);

export function PixelPencil({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {PIXELS.map((p) => (
        <rect
          key={`${p.x}-${p.y}`}
          x={p.x}
          y={p.y}
          width="1"
          height="1"
          fill={p.fill}
        />
      ))}
    </svg>
  );
}

/** Pixel pencil in a square tile, beside the wordmark set in the pixel face. */
export default function Logo({
  size = 28,
  textClassName,
}: {
  size?: number;
  textClassName?: string;
}) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5">
      <span
        className="flex shrink-0 items-center justify-center rounded-[var(--round-inner)] border-2 border-hairline bg-ink-soft"
        style={{ width: size + 6, height: size + 6 }}
      >
        <PixelPencil size={size - 6} />
      </span>
      <span className={cn("font-display min-w-0 overflow-hidden", textClassName)}>
        {siteConfig.shortName}
      </span>
    </span>
  );
}
