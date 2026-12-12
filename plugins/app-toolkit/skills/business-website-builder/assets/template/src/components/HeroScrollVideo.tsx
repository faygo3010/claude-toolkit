"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { siteConfig } from "@/lib/site-config";
import type { Offer } from "@/lib/content";
import { ArrowLink, Eyebrow } from "@/components/ui-bits";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DESKTOP_QUERY = "(min-width: 1024px)";

// Desktop: a wide two-beat clip (sketch slides aside, MacBook opens as the
// camera comes round), scrubbed as a video.
const DESKTOP = {
  video: "/hero/hero-scrub-1080.mp4",
  poster: "/hero/start.jpg",
  end: "/hero/end.jpg",
  scrollLength: 4, // viewport-heights the pin lasts
  zoomScale: 1.45,
  zoomOrigin: "53% 40%", // centre of the MacBook screen in the last frame
};

// Phones: a portrait shot (sketch slides off the closed MacBook onto the
// desk, then the lid opens), played as an image sequence on a canvas.
// Phones, iOS especially, seek video slowly while scrolling; drawing
// pre-decoded stills is what keeps it smooth.
const MOBILE = {
  frames: { dir: "/hero/m", count: 121, ext: "webp" },
  end: "/hero/mobile-end.jpg",
  scrollLength: 4,
  zoomScale: 1.5,
  // Origin above the frame, so the push-in carries the screen down and it
  // settles fully below the floating menu.
  zoomOrigin: "50% -10%",
};

const frameSrc = (i: number) =>
  `${MOBILE.frames.dir}/${String(i + 1).padStart(3, "0")}.${MOBILE.frames.ext}`;

/**
 * Full-screen, pinned, scroll-scrubbed hero, then a smooth push-in on the
 * finished screen. Desktop scrubs a video and zooms it. Phones scrub an
 * image sequence, then crossfade to the sharp final still and zoom that,
 * so the website text on the screen is pixel-perfect at full size.
 *
 * Reduced motion gets the finished frame as a still, with the copy in place.
 */
export default function HeroScrollVideo({
  offer,
}: {
  offer: Pick<Offer, "active" | "label">;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stillRef = useRef<HTMLImageElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const outroRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const still = stillRef.current;
      const copy = copyRef.current;
      const outro = outroRef.current;
      const hint = hintRef.current;
      if (!wrapper || !video || !canvas || !still || !copy || !outro) return;

      const isDesktop = window.matchMedia(DESKTOP_QUERY).matches;
      const cleanups: Array<() => void> = [];

      // ── Desktop: video ────────────────────────────────────────────────
      if (isDesktop) {
        // Some decoders won't seek an "untouched" video: a muted
        // play/pause unlocks it.
        const unlock = () => {
          const p = video.play();
          if (p) p.then(() => video.pause()).catch(() => {});
        };
        const refresh = () => ScrollTrigger.refresh();
        video.addEventListener("loadeddata", unlock, { once: true });
        video.addEventListener("loadedmetadata", refresh, { once: true });
        if (!video.getAttribute("src")) {
          video.poster = DESKTOP.poster;
          video.src = DESKTOP.video;
          video.load();
        }
        cleanups.push(() => {
          video.removeEventListener("loadeddata", unlock);
          video.removeEventListener("loadedmetadata", refresh);
        });
      }

      // ── Phones: image sequence on a canvas ────────────────────────────
      const frames: HTMLImageElement[] = [];
      let lastDrawn = -1;
      const ctx = canvas.getContext("2d");

      const draw = (target: number) => {
        if (!ctx) return;
        // Nearest frame that has finished loading, searching outwards, so
        // a slow connection shows a close frame rather than nothing.
        for (let d = 0; d < frames.length; d++) {
          for (const i of [target - d, target + d]) {
            const img = frames[i];
            if (img && img.complete && img.naturalWidth) {
              if (i === lastDrawn) return;
              if (canvas.width !== img.naturalWidth) {
                canvas.width = img.naturalWidth;
                canvas.height = img.naturalHeight;
              }
              ctx.drawImage(img, 0, 0);
              lastDrawn = i;
              return;
            }
          }
        }
      };

      const state = { frame: 0 };
      if (!isDesktop) {
        for (let i = 0; i < MOBILE.frames.count; i++) {
          const img = new Image();
          img.decoding = "async";
          img.src = frameSrc(i);
          if (i === 0) img.onload = () => draw(Math.round(state.frame));
          frames.push(img);
        }
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(outro, { opacity: 0, y: 26 });

        const cut = isDesktop ? DESKTOP : MOBILE;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: () => "+=" + window.innerHeight * cut.scrollLength,
            pin: true,
            // 0.4s smoothing: never snaps, but stays with the visitor's hand (1s felt laggy).
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });

        if (hint) tl.to(hint, { opacity: 0, duration: 0.04 }, 0.01);

        if (isDesktop) {
          const duration = () => (video.duration || 10) - 0.05;
          gsap.set(video, { scale: 1, transformOrigin: DESKTOP.zoomOrigin });
          // Beats 1–2: the footage (sketch slides aside, MacBook opens).
          // Seek only once the previous seek has finished: asking the decoder for a
          // new frame mid-decode is what makes scrubbing stutter.
          const seek = { t: 0 };
          let wanted = 0;
          const flush = () => {
            if (!video.seeking && Math.abs(video.currentTime - wanted) > 0.01) video.currentTime = wanted;
          };
          video.addEventListener("seeked", flush);
          cleanups.push(() => video.removeEventListener("seeked", flush));
          tl.fromTo(seek, { t: 0 }, { t: duration, duration: 0.7, onUpdate: () => { wanted = seek.t; flush(); } }, 0);
          // The pitch sits over the footage, so it clears before the paper moves.
          tl.to(copy, { opacity: 0, y: -30, duration: 0.1, ease: "power2.in" }, 0.04);
          // Beat 3: only once the clip has finished, push in on the screen.
          tl.to(video, { scale: DESKTOP.zoomScale, duration: 0.22, ease: "power1.inOut" }, 0.72);
          tl.to(outro, { opacity: 1, y: 0, duration: 0.08, ease: "power2.out" }, 0.9);
        } else {
          gsap.set(still, { opacity: 0, scale: 1, transformOrigin: MOBILE.zoomOrigin });
          // Beats 1–2: sketch slides off onto the desk, then the lid opens.
          // The pitch sits on the empty desk at the bottom, so it stays put.
          tl.to(
            state,
            {
              frame: MOBILE.frames.count - 1,
              duration: 0.62,
              onUpdate: () => draw(Math.round(state.frame)),
            },
            0,
          );
          // Beat 3: hand over to the sharp final still, then push in.
          tl.to(still, { opacity: 1, duration: 0.03 }, 0.62);
          tl.to(still, { scale: MOBILE.zoomScale, duration: 0.23, ease: "power1.inOut" }, 0.65);
          tl.to(copy, { opacity: 0, y: -20, duration: 0.08, ease: "power2.in" }, 0.8);
          tl.to(outro, { opacity: 1, y: 0, duration: 0.08, ease: "power2.out" }, 0.88);
        }

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(copy, { opacity: 1, y: 0 });
        gsap.set(outro, { opacity: 0 });
        if (hint) gsap.set(hint, { opacity: 0 });
      });

      return () => {
        mm.revert();
        cleanups.forEach((fn) => fn());
        frames.forEach((img) => (img.onload = null));
      };
    },
    { scope: wrapperRef },
  );

  return (
    <div ref={wrapperRef} className="relative h-[100svh] overflow-hidden bg-night">
      <div className="absolute inset-0 overflow-hidden">
        {/* Phones: a box with the portrait source's exact proportions, at
            least as wide and as tall as the screen, top-aligned and running
            up behind the floating menu. Desktop: plain full-bleed. */}
        <div className="absolute left-1/2 top-0 aspect-[752/1344] w-[max(100%,calc(100svh*0.5595))] -translate-x-1/2 lg:inset-0 lg:aspect-auto lg:h-full lg:w-full lg:translate-x-0">
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 hidden h-full w-full object-cover motion-reduce:hidden lg:block"
          />
          {/* Phones: the scroll-scrubbed image sequence. */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full motion-reduce:hidden lg:hidden"
          />
          {/* Phones only: the sharp final frame the zoom happens on. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={stillRef}
            src={MOBILE.end}
            loading="lazy"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-0 motion-reduce:hidden lg:hidden"
          />
          {/* Reduced motion: the finished frame for each layout. */}
          <picture className="hidden motion-reduce:block">
            <source media={DESKTOP_QUERY} srcSet={DESKTOP.end} />
            <img
              src={MOBILE.end}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-top lg:object-center"
            />
          </picture>
        </div>
      </div>

      {/* Scrim. Desktop: the sketch and laptop sit centre-frame, so the
          copy is seated along the bottom edge. Phones: only the empty desk
          at the bottom is darkened, behind the copy. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/85 via-night/55 via-25% to-transparent to-50% lg:from-night lg:via-night/50 lg:via-40% lg:to-night/15 lg:to-100%"
      />

      <div
        ref={copyRef}
        className="absolute inset-0 flex items-end px-5 pb-10 sm:px-8 lg:pb-14"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <Eyebrow
                tone="dark"
                className="bg-night/50 backdrop-blur-sm [@media(max-height:720px)_and_(max-width:1023px)]:hidden"
              >
                {offer.active ? (
                  <a href="#offer" className="hover:text-signal">
                    {offer.label}
                  </a>
                ) : (
                  "Web design for small businesses"
                )}
              </Eyebrow>
              <h1 className="font-display mt-5 text-balance text-[2.6rem] leading-[0.95] text-snow sm:text-6xl lg:mt-6 lg:text-[4.4rem] [@media(max-height:720px)_and_(max-width:1023px)]:mt-0 [@media(max-height:720px)_and_(max-width:1023px)]:text-[2.15rem]">
                Websites that <span className="caret text-signal">earn their keep</span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pb-2">
              {/* On phones the photo is the pitch; the paragraph would sit
                  over the sketch, so it's desktop-only. */}
              <p className="hidden max-w-md text-pretty text-base leading-relaxed text-snow/75 lg:block">
                {siteConfig.description}
              </p>
              <div className="flex flex-wrap gap-3 lg:mt-7">
                <ArrowLink href="/contact" tone="glow">
                  Start a project
                </ArrowLink>
                <a
                  href="/work"
                  className="inline-flex items-center rounded-[var(--round-btn)] border-2 border-snow/30 bg-night/40 px-5 py-2 text-sm font-semibold text-snow backdrop-blur-sm transition-colors duration-150 hover:border-signal hover:text-signal"
                >
                  See the work
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payoff, over the finished frame. The laptop screen already says
          "From sketch to live site", so this line doesn't repeat it. */}
      <div
        ref={outroRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-12 opacity-0 sm:px-8 lg:pb-16"
      >
        <div className="mx-auto max-w-6xl">
          <p className="font-display max-w-md text-balance text-4xl leading-[1.02] text-snow sm:text-5xl">
            Planned on paper. <span className="text-signal">Built properly.</span>
          </p>
          <p className="font-pixel mt-3 text-[11px] uppercase text-snow/60">
            Every site starts as a sketch
          </p>
        </div>
      </div>

      <div
        ref={hintRef}
        className="pointer-events-none absolute right-5 top-28 hidden items-center gap-2 font-pixel text-[10px] uppercase text-snow/60 sm:right-8 lg:flex"
      >
        Scroll
        <span className="h-0.5 w-8 bg-gradient-to-r from-snow/50 to-transparent" />
      </div>
    </div>
  );
}
