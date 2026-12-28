import { Link } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ConceptNote } from "../components/ui";
import { coaches } from "../data/coaches";
import { programBySlug, programPath } from "../data/programs";

export const CoachesPage = () => (
  <>
    <PageHead label="Coaches" title="Island coaches who learned here first." lead="Fourteen people work in the water and on the boats. These are the eight you will meet most." />
    <section aria-label="Our team" className="pt-12 pb-18 md:pb-24 lg:pt-20 lg:pb-30">
      <div className="wrap flex flex-col gap-12">
        <ul className="grid gap-x-10 gap-y-14 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-20">
          {coaches.map((c, i) => {
            const program = programBySlug(c.program)!;
            return (
              <li key={c.slug} id={c.slug} className={`grid content-start gap-6 md:grid-cols-[260px_1fr] md:gap-8 ${i % 2 ? "lg:translate-y-24" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-photo bg-mist max-md:aspect-square md:self-start">
                  <Photo name={c.photo} alt={c.alt} sizes="(width >= 768px) 260px, 92vw" />
                </div>
                <div className="flex flex-col gap-3">
                  <h2 className="t-h4">{c.name}</h2>
                  <p className="t-small font-medium text-teal">
                    {c.role} · since {c.since}
                  </p>
                  <p className="text-slate">{c.text}</p>
                  <p className="font-medium">“{c.says}”</p>
                  <p className="t-small text-slate">Speaks {c.speaks}</p>
                  <Link to={programPath(program)} className="t-small inline-flex min-h-9 items-center self-start font-medium text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal">
                    {program.name}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
        <ConceptNote className="lg:pt-24">The people on this page are invented for a concept website. The photos show models, not real coaches.</ConceptNote>
      </div>
    </section>
    <CallBand title="Pick a day, get a coach." text="We match you by level and by language. You get a message from your coach the night before." to="/book" action="Book a lesson" />
  </>
);
