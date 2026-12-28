import { useState } from "react";
import { Link } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Chip, ConceptNote } from "../components/ui";
import { levelGroups, programPath, programs } from "../data/programs";
import { money } from "../lib/currency";

export function ProgramsPage() {
  const [group, setGroup] = useState(0);
  const { has } = levelGroups[group];
  const shown = programs.filter((p) => !has.length || has.includes(p.audience));
  return (
    <>
      <PageHead label="Programs" title="Surf programs, from first wave to first barrel." lead="Nine ways to spend a morning, or a week. Boards, rash guards, booties and the boat ride are in every price." />
      <section aria-label="All programs" className="pt-12 pb-18 md:pb-24 lg:pt-16 lg:pb-30">
        <div className="wrap flex flex-col gap-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div role="group" aria-label="Show programs for" className="-mx-5 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:self-start md:rounded-full md:bg-white md:p-1.5">
              {levelGroups.map((g, i) => (
                <button
                  key={g.label}
                  type="button"
                  aria-pressed={group === i}
                  onClick={() => setGroup(i)}
                  className={`t-small h-11 shrink-0 rounded-full px-[18px] font-medium transition-colors duration-300 ${group === i ? "bg-navy text-white" : "bg-white hover:bg-foam"}`}
                >
                  {g.label}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="t-small text-slate">
              {shown.length} of {programs.length} programs
            </p>
          </div>
          <ul className="border-b border-navy/10">
            {shown.map((p) => (
              <li key={p.slug} className="group relative grid grid-cols-[104px_1fr] gap-x-5 gap-y-4 border-t border-navy/10 py-6 md:grid-cols-[220px_1fr] md:gap-x-8 lg:grid-cols-[280px_1fr_200px] lg:items-center lg:gap-x-14 lg:py-8">
                <div className="relative aspect-square overflow-hidden rounded-card bg-mist md:aspect-[4/3]">
                  <Photo
                    name={p.photo}
                    alt={p.alt}
                    sizes="(width >= 1024px) 280px, (width >= 768px) 220px, 104px"
                    className={`transition-transform duration-700 ease-out-soft group-hover:scale-104 ${{ "wahine-week": "object-[50%_8%]", "grom-mornings": "object-top", "longboard-days": "object-[50%_25%]", "cloud-9-barrel-clinic": "object-[50%_45%]", "reef-progression": "object-[50%_20%]", "single-lesson": "object-[50%_30%]", "dawn-boat-trip": "object-[50%_10%]" }[p.slug] ?? ""}`}
                  />
                </div>
                <div className="flex min-w-0 flex-col items-start gap-3">
                  <p className="flex flex-wrap gap-2">
                    <Chip>{p.length}</Chip>
                    <Chip tone="aqua">{p.audience}</Chip>
                  </p>
                  <h2 className="t-row">
                    <Link to={programPath(p)} className="transition-colors duration-300 group-hover:text-teal after:absolute after:inset-0">
                      {p.name}
                    </Link>
                  </h2>
                  <p className="max-w-[580px] text-slate max-md:hidden">{p.intro}</p>
                </div>
                <p className="flex items-baseline justify-between gap-3 max-lg:col-start-2 max-md:col-span-2 max-md:col-start-1 lg:flex-col lg:items-end lg:gap-1 lg:text-right">
                  <span className="t-number">{money(p.price)}</span>
                  <span className="t-small text-slate">{p.unit}</span>
                </p>
              </li>
            ))}
          </ul>
          <ConceptNote>Tubig Surf Club is a concept brand. Programs and prices are examples, and nothing here can be bought.</ConceptNote>
        </div>
      </section>
      <CallBand title="Not sure which one?" text="Tell Jun what you have done before and how many mornings you have. He is good at this." to="/contact" action="Ask Jun" />
    </>
  );
}
