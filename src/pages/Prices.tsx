import { Link } from "react-router-dom";
import { CurrencyToggle, PlanTable } from "../components/PlanTable";
import { PageHead } from "../components/PageHead";
import { ConceptNote } from "../components/ui";
import { DEPOSIT, extras } from "../data/pricing";
import { programPath, programs } from "../data/programs";
import { rooms } from "../data/rooms";
import { EXAMPLE_RATE, money, useCurrency } from "../lib/currency";

export function PricesPage() {
  const { currency } = useCurrency();
  const lists = [
    { title: "All programs", rows: programs.map((p) => ({ name: p.name, note: p.unit, price: p.price, to: programPath(p) })) },
    { title: "Rooms, per night", rows: rooms.map((r) => ({ name: r.name, note: r.sleeps, price: r.night, to: `/stay#${r.slug}` })) },
    { title: "Extras", rows: extras.map((x) => ({ ...x, to: undefined })) },
  ];
  return (
    <>
      <PageHead label="Prices" title="Surf lesson prices in Siargao, all on one page." lead="Per person, tax included, boat and gear always in. What you see is what you pay on the island.">
        <CurrencyToggle />
      </PageHead>
      <section aria-label="Compare plans" className="wrap pt-12 lg:pt-16">
        <PlanTable />
      </section>
      <section aria-label="Full price list" className="section-y">
        <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-2">
          {lists.map((list, i) => (
            <div key={list.title} className={i === 0 ? "lg:row-span-2" : ""}>
              <h2 className="t-h4 mb-4">{list.title}</h2>
              <ul className="border-b border-navy/10">
                {list.rows.map((row) => (
                  <li key={row.name} className="flex items-center justify-between gap-6 border-t border-navy/10 py-4">
                    <div>
                      {row.to ? (
                        <Link to={row.to} className="inline-block py-0.5 font-medium transition-colors duration-300 hover:text-teal">
                          {row.name}
                        </Link>
                      ) : (
                        <p className="font-medium">{row.name}</p>
                      )}
                      <p className="t-small text-slate">{row.note}</p>
                    </div>
                    <p className="text-[20px] font-semibold tracking-[-0.01em] tabular-nums">{money(row.price, currency)}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section aria-labelledby="deposit" className="section-y bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <h2 id="deposit" className="t-h2-sm">{money(DEPOSIT, currency)} holds your spot.</h2>
          <div className="t-lead flex flex-col gap-4 text-slate">
            <p>That is the deposit for each person. The rest is paid on the island, in pesos, on your first day.</p>
            <p>Free cancellation up to 7 days before you start. One free change of dates after that. If we cancel a session, you get that part back.</p>
            <ConceptNote className="mt-2">
              Example prices on a concept website. Dollar amounts use one fixed example rate of ₱{EXAMPLE_RATE} for $1 and are rounded. Your bank will use its own.
            </ConceptNote>
          </div>
        </div>
      </section>
    </>
  );
}
