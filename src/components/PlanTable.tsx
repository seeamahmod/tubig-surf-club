import { useState } from "react";
import { planRows, plans } from "../data/pricing";
import { bookPath } from "../data/programs";
import { EXAMPLE_RATE, money, useCurrency, type Currency } from "../lib/currency";
import { CheckIcon } from "./icons";
import { ButtonLink, Chip } from "./ui";

/** Peso or dollar. The choice holds for every price table on the site. */
export function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency();
  const options: readonly [Currency, string][] = [["PHP", "PHP ₱"], ["USD", "USD $"]];
  return (
    <div role="group" aria-label={`Currency. Dollar prices use an example rate of ${EXAMPLE_RATE} pesos.`} className="relative inline-flex gap-1 self-start rounded-full bg-white p-1 lg:self-end">
      {options.map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-pressed={currency === value}
          onClick={() => setCurrency(value)}
          className={`t-small h-10 rounded-full px-[18px] font-medium transition-colors duration-300 max-md:h-11 ${currency === value ? "bg-navy text-white" : "hover:bg-foam"}`}
        >
          {label}
        </button>
      ))}
      {currency === "USD" && <p className="t-tiny absolute top-full right-0 mt-2 whitespace-nowrap text-slate max-lg:right-auto max-lg:left-0">Example rate: $1 = ₱{EXAMPLE_RATE}</p>}
    </div>
  );
}

/** Three plans side by side; on phones one plan at a time. */
export function PlanTable() {
  const { currency } = useCurrency();
  const [shown, setShown] = useState(1);
  const col = (i: number) => (i === shown ? "" : "max-md:hidden");
  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label="Plan" className="flex gap-1 rounded-full bg-white p-1 md:hidden">
        {plans.map((p, i) => (
          <button key={p.slug} type="button" aria-pressed={shown === i} onClick={() => setShown(i)} className={`t-tiny h-11 grow rounded-full px-1 font-medium whitespace-nowrap ${shown === i ? "bg-aqua text-teal" : ""}`}>
            {p.name}
          </button>
        ))}
      </div>
      <div className="rounded-photo bg-white p-3">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">What each plan includes</caption>
          <colgroup>
            <col className="w-[42%] md:w-[24.54%]" />
            {plans.map((p, i) => (
              <col key={p.slug} className={`${col(i)} ${i < 2 ? "md:w-[24.54%]" : ""}`} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="t-small pl-3 font-medium text-slate md:pl-6">What you get</th>
              {plans.map((p, i) => (
                <th key={p.slug} scope="col" className={`py-2 align-middle ${col(i)} ${i === 2 ? "md:pr-6" : ""}`}>
                  <div className={`flex flex-col items-start gap-1.5 rounded-[20px] py-5 pl-4 lg:pl-6 ${p.popular ? "bg-aqua" : ""}`}>
                    {p.popular && <Chip tone="coral">Most popular</Chip>}
                    <span className="leading-[1.4] font-semibold">{p.name}</span>
                    <span className="text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] leading-[1.12] font-semibold tracking-[-0.04em]">{money(p.price, currency)}</span>
                    <span className="t-small font-normal text-slate">{p.length}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {planRows.map((row) => (
              <tr key={row.label} className="border-t border-line">
                <th scope="row" className="py-5 pr-3 pl-3 font-normal md:pl-6">{row.label}</th>
                {row.values.map((v, i) => (
                  <td key={plans[i].slug} className={`pl-4 lg:pl-6 ${col(i)}`}>
                    {v === true && (
                      <>
                        <CheckIcon size={14} strokeWidth={2} className="text-teal" />
                        <span className="sr-only">Included</span>
                      </>
                    )}
                    {v === false && <span className="t-small text-pebble">Not included</span>}
                    {typeof v === "string" && <span className="font-medium">{v}</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="h-[132px] max-md:h-24">
              <td />
              {plans.map((p, i) => (
                <td key={p.slug} className={`pl-4 lg:pl-6 ${col(i)}`}>
                  <ButtonLink to={bookPath(p.slug)} tone={p.popular ? "coral" : "outline"} aria-label={`${p.popular ? "Book now" : "Choose"}: ${p.name}`} className={p.popular ? "" : "pl-[23px]"}>
                    {p.popular ? "Book now" : "Choose"}
                  </ButtonLink>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
