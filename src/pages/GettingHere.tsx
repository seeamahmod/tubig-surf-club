import { useState } from "react";
import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { WholePhoto } from "../components/Photo";
import { TravelIcon } from "../components/TravelIcon";
import { ConceptNote } from "../components/ui";
import { routes, travelNotes } from "../data/travel";

export function GettingHerePage() {
  const [index, setIndex] = useState(0);
  const route = routes[index];
  return (
    <>
      <PageHead label="Getting here" title="How to get to Siargao with sand still ahead." lead="One small airport, one ferry port, and a road with a lot of coconut trees. Choose where you start." />
      <section aria-label="Routes to Siargao" className="pt-12 pb-18 md:pb-24 lg:pt-16 lg:pb-30">
        <div className="wrap grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-8 rounded-photo bg-white p-6 md:p-10">
            <div role="group" aria-label="Where do you start?" className="flex flex-wrap gap-2">
              {routes.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                  className={`h-12 rounded-full border px-5 font-medium transition-colors duration-300 ${i === index ? "border-teal bg-teal text-white" : "border-line hover:border-navy/40"}`}
                >
                  {r.from}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="flex grow flex-col gap-6">
              <h2 className="t-h4 max-w-[480px] md:min-h-[60px]">{route.short}</h2>
              <ol className="flex flex-col">
                {route.legs.map((leg) => (
                  <li key={leg.title} className="group relative grid grid-cols-[48px_1fr] gap-5 pb-8 last:pb-0">
                    <span className="grid size-12 place-items-center rounded-full bg-aqua text-teal">
                      <TravelIcon name={leg.icon} />
                    </span>
                    <span aria-hidden="true" className="absolute top-14 bottom-2 left-[23px] w-0.5 bg-[repeating-linear-gradient(180deg,var(--color-mist)_0_6px,transparent_6px_12px)] group-last:hidden" />
                    <div className="flex flex-col gap-1">
                      <h3 className="t-h5">{leg.title}</h3>
                      <p className="t-small font-medium text-teal">{leg.time}</p>
                      <p className="text-slate">{leg.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-auto rounded-tile bg-foam px-5 py-4">{route.tip}</p>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <WholePhoto name="island" alt="Green island with white beaches and reef, seen from the air" sizes="(width >= 1024px) 650px, 92vw" priority />
            <dl className="grid grow content-between gap-6 rounded-photo bg-white p-6 sm:grid-cols-2 md:p-10">
              {travelNotes.map((n) => (
                <div key={n.title} className="flex flex-col gap-1.5">
                  <dt className="t-h5">{n.title}</dt>
                  <dd className="text-slate">{n.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ConceptNote className="lg:col-span-2">
            Checked in December 2026. Airlines changed their Siargao routes several times in 2025 and 2026, and ferry times move with the weather. Look at the operator's own page before you book. The photo shows a tropical island, not Siargao itself.
          </ConceptNote>
        </div>
      </section>
      <CallBand title="Landed? We know the road." text="Tell us your flight and a van waits at the arrivals door, with space for boards." to="/contact" action="Ask for a pick up" />
    </>
  );
}
