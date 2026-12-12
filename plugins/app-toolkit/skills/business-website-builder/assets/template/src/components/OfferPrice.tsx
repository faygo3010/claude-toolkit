import { cn } from "@/lib/utils";

/** The standard build price struck through, with "Free now" beside it. */
export default function OfferPrice({
  price,
  size = "md",
  className,
}: {
  price: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: { was: "text-[12px]", now: "text-[11px] px-2 py-0.5" },
    md: { was: "text-2xl", now: "text-[12px] px-2.5 py-1" },
    lg: { was: "text-4xl sm:text-5xl", now: "text-[14px] px-3 py-2" },
  }[size];

  return (
    <span className={cn("inline-flex flex-wrap items-center gap-x-3 gap-y-1", className)}>
      <span className="font-pixel basis-full text-[11px] uppercase text-ink/65">Standard price</span>
      {/* A diagonal slash rather than a flat strike: a line through the
          middle of the pixel font turns the 5 into a 9. */}
      <s className={cn("font-display relative px-1 text-ink/80 no-underline", sizes.was)}>
        {price}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-[3px] -rotate-12 bg-signal"
        />
      </s>
      <span
        className={cn(
          "font-pixel bg-signal uppercase text-night",
          sizes.now,
        )}
      >
        Free now
      </span>
    </span>
  );
}
