import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon, ArrowRightIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";
import { stories } from "../data/stories";

const round = "grid size-13 place-items-center rounded-full transition-colors duration-300";

export function Testimonial() {
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((index + by + stories.length) % stories.length);
  return (
    <section data-section="08" aria-roledescription="carousel" aria-label="Stories from our guests" className="section-y bg-white">
      <div className="wrap grid gap-10 md:grid-cols-[2fr_3fr] md:items-center lg:grid-cols-[480px_1fr] lg:gap-20">
        <div data-scale className="relative aspect-[480/560] overflow-hidden rounded-photo bg-mist">
          {stories.map((s, i) => (
            <Photo
              key={s.slug}
              name={s.photo}
              alt={i === index ? s.alt : ""}
              sizes="(width >= 1024px) 480px, (width >= 768px) 40vw, 92vw"
              className={`transition-opacity duration-700 ${i === index ? "" : "opacity-0"}`}
            />
          ))}
        </div>
        <div className="flex flex-col gap-8 lg:gap-10">
          <Eyebrow tone="foam">(05) Stories</Eyebrow>
          {/* All quotes share one cell, so the longest sets the height and nothing jumps. */}
          <div aria-live="polite" className="grid">
            {stories.map((s, i) => (
              <figure
                key={s.slug}
                aria-hidden={i !== index}
                inert={i !== index}
                className={`col-start-1 row-start-1 flex flex-col justify-between gap-8 transition-[opacity,visibility] duration-500 lg:gap-10 ${i === index ? "delay-150" : "invisible opacity-0"}`}
              >
                <blockquote className="t-quote">“{s.quote}”</blockquote>
                <figcaption className="flex min-h-[52px] flex-col justify-center gap-1 lg:pr-48">
                  <Link to={`/stories#${s.slug}`} className="text-[18px] leading-[1.4] font-semibold tracking-[-0.01em] hover:text-teal">
                    {s.name}
                  </Link>
                  <span className="t-small text-slate">{s.from}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="flex items-center gap-3 lg:-mt-[92px] lg:self-end">
            <p className="t-small font-medium text-slate tabular-nums">
              0{index + 1} / 0{stories.length}
            </p>
            <button type="button" aria-label="Previous story" onClick={() => step(-1)} className={`${round} bg-foam hover:bg-aqua`}>
              <ArrowLeftIcon size={14} strokeWidth={1.9} />
            </button>
            <button type="button" aria-label="Next story" onClick={() => step(1)} className={`${round} bg-navy text-white hover:bg-teal`}>
              <ArrowRightIcon size={14} strokeWidth={1.9} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
