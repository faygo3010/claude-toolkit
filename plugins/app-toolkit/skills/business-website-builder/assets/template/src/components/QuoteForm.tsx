"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { services, siteConfig } from "@/lib/site-config";
import { sendQuote, type QuoteState } from "@/app/actions/send-quote";
import { PixelArrow, PixelTick } from "@/components/ui-bits";

const field =
  "mt-2 w-full border-2 border-hairline-strong bg-paper px-4 py-3 text-[14px] text-ink outline-none transition-colors duration-150 placeholder:text-ink/55 focus:border-signal [&>option]:bg-paper";
const label = "font-pixel text-[10px] uppercase text-ink/55";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-pixel group mt-7 inline-flex items-center gap-3 bg-snow py-2 pl-5 pr-2 text-sm font-semibold text-night disabled:opacity-60"
    >
      {pending ? "Sending..." : "Send enquiry"}
      <span className="flex size-7 items-center justify-center rounded-[var(--round-inner)] bg-night/10 transition-transform duration-150 [transition-timing-function:steps(2)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <PixelArrow />
      </span>
    </button>
  );
}

export default function QuoteForm() {
  const [state, action] = useActionState<QuoteState, FormData>(sendQuote, {
    status: "idle",
  });

  if (state.status === "success") {
    return (
      <div className="bezel">
        <div className="bezel-core flex flex-col items-start p-10 sm:p-12">
          <span className="flex size-11 items-center justify-center border-2 border-signal/40 bg-signal/15">
            <PixelTick className="mt-0 h-4 w-5" />
          </span>
          <h3 className="font-display mt-6 text-3xl text-ink">
            Enquiry received
          </h3>
          <p className="mt-3 max-w-sm text-pretty text-[14px] leading-relaxed text-ink/60">
            We&apos;ll reply within the hour (during working hours) to book a
            free discovery call. You get a fixed quote before anything starts,
            and nothing is booked until you approve it.
          </p>
          <p className="mt-4 text-[13px] text-ink/55">
            Need us sooner? Call{" "}
            <a className="text-signal" href={siteConfig.phoneHref}>
              {siteConfig.phone}
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bezel">
      <form action={action} className="bezel-core p-8 sm:p-10">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Jane Doe"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="email" className={label}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="jane@example.com"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="phone" className={label}>
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="07700 900000"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="service" className={label}>
              Service
            </label>
            <select id="service" name="service" defaultValue="" className={field}>
              <option value="" disabled>
                Choose one
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Not sure">Not sure yet</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className={label}>
              About your business
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="What you do, whether you have a site already, and roughly when you need it live."
              className={field}
            />
          </div>
        </div>

        {/* Honeypot, hidden from people and screen readers alike. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {state.status === "error" && state.message && (
          <p
            role="alert"
            className="mt-6 border-2 border-destructive/50 bg-paper px-4 py-3 text-[13px] leading-relaxed text-ink/80"
          >
            {state.message}
          </p>
        )}

        <SubmitButton />

        <p className="mt-4 text-[12px] leading-relaxed text-ink/50">
          We use these details only to reply to your enquiry and prepare a quote.
          We never share them for marketing. See our{" "}
          <Link
            href="/privacy"
            className="underline underline-offset-4 transition-colors duration-300 hover:text-ink"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
