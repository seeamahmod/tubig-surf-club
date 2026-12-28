import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon, ArrowRightIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { TideGauge } from "../components/TideGauge";
import { Chip, SectionHead } from "../components/ui";
import { breakPath, breaks, type SurfBreak } from "../data/breaks";
import { gsap, prefersReducedMotion, useBrowserLayoutEffect } from "../lib/motion";
import { heightAt, inRange } from "../lib/tide";

const START = 540;
const DAWN = 300;
const DUSK = 1140;

/** The page scrolls through one sample day, from first light to dusk. */
function useDay() {
  const section = useRef<HTMLElement>(null);
  const [minute, setMinute] = useState(START);
  const [live, setLive] = useState(false);
  useBrowserLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const context = gsap.context(() => {
      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: section.current,
            start: "top 60%",
            end: "bottom 45%",
            onToggle: (self) => setLive(self.isActive),
            onUpdate: (self) => setMinute(Math.round((DAWN + (DUSK - DAWN) * self.progress) / 5) * 5),
          },
        },
      );
    });
    return () => context.revert();
  }, []);
  return { section, minute, live };
}

const [, jacking, ...rest] = breaks;

export function Breaks() {
  const { section, minute, live } = useDay();
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const height = heightAt(minute);
  const works = (b: SurfBreak) => !live || inRange(height, b.window);
  const fade = (b: SurfBreak) => `transition-opacity duration-700 ${works(b) ? "" : "opacity-55"}`;
  const current = breaks[index];
  const step = (by: number) => {
    setTouched(true);
    setIndex((index + by + breaks.length) % breaks.length);
  };

  return (
    <section ref={section} data-section="06" className="section-y">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <SectionHead label="(04) Breaks" title={"Nine breaks.\nWe pick by the tide."}>
          <TideGauge minute={minute} note={`Sample day, ${breaks.filter((b) => inRange(height, b.window)).length} of 9 work`} />
        </SectionHead>

        <div className="grid gap-5 lg:grid-cols-[760fr_540fr]">
          <article className="relative aspect-[4/5] overflow-hidden rounded-photo bg-mist sm:aspect-[760/600] lg:aspect-auto lg:h-[600px]">
            <div key={current.slug} data-scale={touched ? undefined : ""} className={`absolute inset-0 ${touched ? "animate-[break-in_.7s_ease-out]" : ""}`}>
              <Photo name={current.photo} alt={current.alt} sizes="(width >= 1024px) 760px, 92vw" className={index ? current.crop : ""} />
            </div>
            <div className="absolute inset-x-4 bottom-4 flex flex-col-reverse items-start gap-4 sm:inset-x-6 sm:bottom-6 sm:flex-row sm:items-end sm:justify-between">
              <div aria-live="polite" className="relative flex min-w-0 max-w-[348px] flex-col items-start gap-2 rounded-[20px] bg-white px-6 py-5">
                <Chip tone="coral">
                  {current.level} · {current.kind}
                </Chip>
                <h3 className="t-number">
                  <Link to={breakPath(current)} className="after:absolute after:inset-0 hover:text-teal">
                    {current.name}
                  </Link>
                </h3>
                <p className="t-small min-h-[42px] text-slate leading-[1.5]">{current.card}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2 rounded-full bg-white/86 p-1.5 pl-4 backdrop-blur-[20px]">
                <span className="t-small mr-1 font-medium tabular-nums">
                  {index + 1} / {breaks.length}
                </span>
                {[
                  { by: -1, label: "Previous break", icon: ArrowLeftIcon },
                  { by: 1, label: "Next break", icon: ArrowRightIcon },
                ].map((a) => (
                  <button key={a.by} type="button" aria-label={a.label} onClick={() => step(a.by)} className="grid size-11 place-items-center rounded-full bg-white transition-colors duration-300 hover:bg-navy hover:text-white">
                    <a.icon size={14} strokeWidth={1.9} />
                  </button>
                ))}
              </div>
            </div>
          </article>

          <div className="flex flex-col gap-5">
            <Link to={breakPath(jacking)} data-scale className={`relative block aspect-[540/260] overflow-hidden rounded-photo bg-mist lg:aspect-auto lg:h-[260px] ${fade(jacking)}`}>
              <Photo name={jacking.photo} alt={jacking.alt} sizes="(width >= 1024px) 540px, 92vw" />
              <Chip tone="white" className="absolute top-5 left-5">
                {jacking.level} · {jacking.name}
              </Chip>
            </Link>
            <ul className="group/list relative">
              {rest.slice(0, 3).map((b, i) => (
                <li key={b.slug} className="group/row relative">
                  {/* The white card rests on the first row and moves to the one you point at. */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[11px] rounded-photo bg-white transition-opacity duration-300 ${i === 0 ? "top-0 -bottom-px group-hover/list:opacity-0 group-has-focus-visible/list:opacity-0" : "-top-px opacity-0"} group-hover/row:opacity-100! group-has-focus-visible/row:opacity-100!`}
                  />
                  <Link to={breakPath(b)} className={`relative mx-5 flex items-center justify-between gap-4 pb-5 md:mx-7 ${i === 0 ? "pt-8" : "border-t border-line pt-5"}`}>
                    <span className={`flex w-full items-center justify-between gap-4 ${fade(b)}`}>
                      <span className="flex flex-col gap-0.5">
                        <span className="text-[22px] leading-[1.24] font-semibold tracking-[-0.01em]">{b.name}</span>
                        <span className="t-small text-slate">{b.access}</span>
                      </span>
                      <Chip tone="aqua">{b.level}</Chip>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
