import { Link, useParams } from "react-router-dom";
import { Crumb } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ButtonLink, Checklist, Chip, ConceptNote } from "../components/ui";
import { photo } from "../data/photos";
import { breakBySlug, breakPath } from "../data/breaks";
import { coachBySlug } from "../data/coaches";
import { DEPOSIT } from "../data/pricing";
import { bookPath, programBySlug, programPath, programs } from "../data/programs";
import { money } from "../lib/currency";
import { NotFound } from "./NotFound";

/** Tall photos are framed from the top, so every head stays whole. */
const frame: Record<string, string> = { "reef-progression": "object-[50%_25%]", "cloud-9-barrel-clinic": "object-[50%_40%]", "learn-to-surf": "object-[60%_50%]", "surf-and-stay": "object-[50%_60%]", "longboard-days": "object-[50%_42%]" };

export function ProgramPage() {
  const program = programBySlug(useParams().slug);
  if (!program) return <NotFound />;
  const coach = coachBySlug(program.coach);
  // A wide photo keeps its shape, a tall one stands beside the text.
  const { width, height } = photo(program.photo);
  const wide = width > height;
  const next = programs[(programs.indexOf(program) + 1) % programs.length];
  return (
    <article>
      <div className={`wrap grid gap-8 pt-6 pb-18 md:pb-24 lg:gap-14 lg:pt-8 lg:pb-30 desk:gap-20 ${wide ? "lg:grid-cols-[1fr_460px] desk:grid-cols-[1fr_680px]" : "lg:grid-cols-[1fr_400px] desk:grid-cols-[1fr_520px]"}`}>
        <div className="flex flex-col gap-6 lg:py-6">
          <Crumb to="/programs">All programs</Crumb>
          <p className="flex flex-wrap gap-2 lg:mt-10">
            <Chip>{program.length}</Chip>
            <Chip tone="aqua">{program.audience}</Chip>
          </p>
          <h1 className="t-page">{program.name}</h1>
          <p className="t-lead max-w-[560px] text-slate">{program.intro}</p>
          <Checklist items={program.includes} className="mt-2" />
          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-5">
            <p className="flex flex-col gap-0.5">
              <span className="text-[40px] leading-[1.12] font-semibold tracking-[-0.04em]">{money(program.price)}</span>
              <span className="t-small text-slate">{program.unit}</span>
            </p>
            <ButtonLink to={bookPath(program.slug)} tone="coral">
              Book this program
            </ButtonLink>
          </div>
          <p className="t-small text-slate">{money(DEPOSIT)} deposit per person, the rest on the island. Concept website: no real booking is made.</p>
        </div>
        <div className={`relative aspect-[4/3] overflow-hidden rounded-photo bg-mist max-lg:order-first ${wide ? "lg:self-center" : "lg:aspect-auto lg:min-h-[640px]"}`}>
          <Photo name={program.photo} alt={program.alt} sizes="(width >= 1024px) 680px, 92vw" priority className={frame[program.slug] ?? "object-[50%_15%]"} />
        </div>
      </div>

      <section aria-labelledby="plan" className="section-y bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_640px] lg:gap-20">
          <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
            <h2 id="plan" className="t-h2-sm">How it goes</h2>
            {program.about.map((text) => (
              <p key={text} className="max-w-[520px] text-slate">{text}</p>
            ))}
          </div>
          <ol data-stagger>
            {program.plan.map((step) => (
              <li key={step.when} className="grid gap-2 border-t border-line py-7 md:grid-cols-[160px_1fr] md:gap-8">
                <p className="t-small pt-1 font-medium text-teal">{step.when}</p>
                <div className="flex flex-col gap-2">
                  <h3 className="t-h4">{step.title}</h3>
                  <p className="text-slate">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Good to know" className="section-y">
        <div className="wrap flex flex-col gap-10">
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="flex flex-col gap-3 rounded-photo bg-white p-7">
              <h2 className="t-h4">Before you book</h2>
              <p className="text-slate">{program.before}</p>
              <p className="t-small mt-auto pt-4 text-slate">
                <span className="font-medium text-navy">Not included:</span> {program.notIncluded}
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-photo bg-white p-7">
              <h2 className="t-h4">Where we surf</h2>
              <ul>
                {program.breaks.map((slug) => {
                  const b = breakBySlug(slug)!;
                  return (
                    <li key={slug} className="border-line not-first:border-t">
                      <Link to={breakPath(b)} className="group flex min-h-13 items-center justify-between gap-4 font-medium">
                        <span className="transition-colors duration-300 group-hover:text-teal">{b.name}</span>
                        <span className="t-small font-normal text-slate">{b.access}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <Link to={`/coaches#${coach.slug}`} className="group flex items-center gap-5 rounded-photo bg-white p-7">
              <span className="relative size-28 shrink-0 overflow-hidden rounded-card bg-mist">
                <Photo name={coach.photo} alt={coach.alt} sizes="112px" />
              </span>
              <span className="flex flex-col gap-1">
                <span className="t-small text-slate">Leads this program</span>
                <span className="t-h4 transition-colors duration-300 group-hover:text-teal">{coach.name}</span>
                <span className="t-small text-slate">{coach.role}</span>
              </span>
            </Link>
          </div>
          <div className="flex flex-col justify-between gap-6 border-t border-navy/10 pt-8 md:flex-row md:items-center">
            <ConceptNote>People and prices are invented for this concept website.</ConceptNote>
            <Link to={programPath(next)} className="group flex shrink-0 items-baseline gap-3">
              <span className="t-small text-slate">Next program</span>
              <span className="t-h4 transition-colors duration-300 group-hover:text-teal">{next.name}</span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
