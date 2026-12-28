import { Link } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ConceptNote } from "../components/ui";
import { programBySlug, programPath } from "../data/programs";
import { stories } from "../data/stories";

export const StoriesPage = () => (
  <>
    <PageHead label="Stories" title="Three people, one reef." lead="What happened after the first lesson, told by the people it happened to." />
    <div className="flex flex-col pt-12 lg:pt-16">
      {stories.map((s, i) => {
        const program = programBySlug(s.program)!;
        return (
          <article key={s.slug} id={s.slug} className={i % 2 ? "" : "bg-white"}>
            <div className={`wrap grid gap-10 py-18 md:py-24 lg:items-center lg:gap-20 lg:py-30 ${i % 2 ? "lg:grid-cols-[1fr_480px]" : "lg:grid-cols-[480px_1fr]"}`}>
              <div className={`relative aspect-[480/560] overflow-hidden rounded-photo bg-mist md:max-lg:max-w-[480px] ${i % 2 ? "lg:order-last" : ""}`}>
                <Photo name={s.photo} alt={s.alt} sizes="(width >= 768px) 480px, 92vw" priority={i === 0} />
              </div>
              <div className="flex flex-col gap-6">
                <h2 className="t-small font-medium text-teal">{s.title}</h2>
                <blockquote className="t-quote">“{s.quote}”</blockquote>
                <div className="flex max-w-[640px] flex-col gap-4 text-slate">
                  {s.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
                <p>
                  <span className="block font-semibold">{s.name}</span>
                  <span className="t-small text-slate">{s.from}</span>
                </p>
                <Link to={programPath(program)} className="inline-flex min-h-9 items-center self-start font-medium text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal">
                  About {program.name}
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
    <div className="wrap pt-14 pb-14">
      <ConceptNote>These guests and their stories are invented for a concept website, and so are the rating of 4.9 and the numbers on the home page. The photos show models.</ConceptNote>
    </div>
    <CallBand title="Yours starts on the pier." text="06:15, booties on, coffee optional." to="/book" action="Book a lesson" />
  </>
);
