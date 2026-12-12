import { readStoredContent } from "@/lib/content";
import { offer as defaultOffer, services, siteConfig } from "@/lib/site-config";
import { saveDetails, saveOffer, savePrices } from "@/app/admin/actions";
import { Button, Field, Notice, Panel, TextArea, type AdminSearchParams } from "@/components/admin/ui";

export default async function ContentPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const { saved, error } = await searchParams;
  const stored = await readStoredContent();
  const offer = { ...defaultOffer, ...stored.offer };

  return (
    <>
      <h1 className="font-display text-4xl text-ink">Offer &amp; prices</h1>
      <Notice saved={saved} error={error} />

      <Panel title="Free build offer">
        <form action={saveOffer} className="grid gap-5">
          <label className="flex items-center gap-3 border-2 border-hairline px-4 py-3">
            <input type="checkbox" name="active" defaultChecked={offer.active} className="size-4 accent-[var(--signal)]" />
            <span className="text-[14px] text-ink">
              Offer is live
              <span className="block text-[12px] text-ink/55">
                Untick to hide it everywhere (hero label, offer box, slashed price).
              </span>
            </span>
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="label" title="Hero label" defaultValue={offer.label} required />
            <Field name="headline" title="Headline" defaultValue={offer.headline} required />
          </div>
          <Field
            name="standardPrice"
            title="Standard price (shown slashed)"
            defaultValue={offer.standardPrice}
            hint="Must be a price you genuinely charge (UK advertising rules)."
          />
          <TextArea name="summary" title="Summary" rows={3} defaultValue={offer.summary} />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextArea
              name="included"
              title="What's free (one per line)"
              rows={5}
              defaultValue={offer.included.join("\n")}
            />
            <TextArea
              name="youPay"
              title="What they pay for (one per line)"
              rows={5}
              defaultValue={offer.youPay.join("\n")}
            />
          </div>
          <TextArea
            name="terms"
            title="Terms (small print)"
            rows={2}
            defaultValue={offer.terms}
            hint="Keep the conditions of 'free' stated here."
          />
          <div>
            <Button type="submit">Save offer</Button>
          </div>
        </form>
      </Panel>

      <Panel title="Service prices">
        <form action={savePrices} className="grid gap-5">
          {services.map((s) => (
            <Field
              key={s.slug}
              name={`price-${s.slug}`}
              title={s.title}
              defaultValue={stored.prices?.[s.slug] ?? s.from}
              placeholder={s.from}
              hint={s.slug === "build" ? "Hidden behind the free offer while it's live." : undefined}
            />
          ))}
          <p className="text-[12px] text-ink/50">Clear a box to go back to the default price.</p>
          <div>
            <Button type="submit">Save prices</Button>
          </div>
        </form>
      </Panel>
      <Panel title="Business details">
        <form action={saveDetails} className="grid gap-5">
          <Field
            name="hoursShort"
            title="Opening hours"
            defaultValue={stored.details?.hoursShort ?? siteConfig.hoursShort}
            placeholder={siteConfig.hoursShort}
            hint="Shown in the footer. Clear it to go back to the default."
          />
          <div>
            <Button type="submit">Save details</Button>
          </div>
        </form>
      </Panel>
    </>
  );
}
