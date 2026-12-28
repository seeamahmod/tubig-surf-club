import { useRef } from "react";
import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { ButtonLink, Chip } from "../components/ui";
import type { PhotoName } from "../data/photos";
import { gsap, prefersReducedMotion, ScrollTrigger, useBrowserLayoutEffect } from "../lib/motion";

/** The skyline. Heights step up to the middle and down again; on small screens the tallest photo leads a swipeable row. */
const skyline: readonly { photo: PhotoName; alt: string; size: string; order: string; drift: number; session?: boolean }[] = [
  { photo: "hero-barrel", alt: "Surfer in a turquoise barrel above a coral reef", size: "aspect-[248/300]", order: "max-lg:order-4", drift: 0.7 },
  { photo: "hero-paddle", alt: "Surfer paddling out over clear reef water, seen from above", size: "aspect-[248/400]", order: "max-lg:order-2", drift: 0.9 },
  { photo: "hero-popup", alt: "Smiling surfer popping up on a wave in front of palm trees", size: "aspect-[248/500]", order: "max-lg:order-1", drift: 1.1, session: true },
  { photo: "hero-wipeout", alt: "Surfer laughing as he falls off his board", size: "aspect-[248/400]", order: "max-lg:order-3", drift: 0.9 },
  { photo: "hero-boards", alt: "Row of colourful surfboards on a bamboo rack at the beach", size: "aspect-[248/300]", order: "max-lg:order-5", drift: 0.7 },
];

/** One swell passes through the photos from left to right: once on load, then a small one now and then while they are on screen. */
function useSwell() {
  const list = useRef<HTMLUListElement>(null);
  useBrowserLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = list.current!;
    const frames = Array.from(el.querySelectorAll("[data-swell]"));
    // Left to right as seen, also where the order is changed on small screens.
    frames.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    const context = gsap.context(() => {
      const pass = (lift: number, time: number) =>
        gsap
          .timeline()
          .to(frames, { y: lift * 0.25, duration: time * 0.3, ease: "sine.inOut", stagger: 0.13 }, 0)
          .to(frames, { y: -lift, duration: time * 0.45, ease: "sine.inOut", stagger: 0.13 }, time * 0.3)
          .to(frames, { y: 0, duration: time * 0.7, ease: "sine.inOut", stagger: 0.13 }, time * 0.75);
      let wait: gsap.core.Tween | undefined;
      const later = () => {
        pass(9, 1.7);
        wait = gsap.delayedCall(13, later);
      };
      pass(44, 1.15);
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom 20%",
        onToggle: (self) => {
          wait?.kill();
          if (self.isActive) wait = gsap.delayedCall(10, later);
        },
      });
    }, el);
    return () => context.revert();
  }, []);
  return list;
}

export function Hero() {
  const list = useSwell();
  return (
    <section data-section="02" className="flex flex-col gap-10 overflow-x-clip pt-6 pb-18 md:pb-24 lg:gap-14 lg:pt-14 lg:pb-30">
      <div className="@container wrap">
        <div className="grid gap-y-5 lg:gap-y-0">
          <h1 className="contents text-[14.6cqw] leading-[1.06] font-medium tracking-[-0.06em] lg:text-[min(148px,11.21cqw)] lg:leading-[1.12]">
            <span className="lg:col-start-1 lg:row-start-1 lg:justify-self-start">Surf like</span>{" "}
            <span className="whitespace-nowrap max-lg:-mt-5 lg:col-start-1 lg:row-start-2 lg:mr-[9px] lg:justify-self-end">
              the <span className="text-teal">island</span> does.
            </span>
          </h1>
          <Link
            to="/surf-report"
            aria-label="Cloud 9 right now: 1.4 metres, offshore, 28 degree water. Sample data, see the surf report."
            className="flex flex-col items-start gap-2.5 justify-self-start rounded-[20px] border border-line bg-white px-5 py-[18px] transition-colors duration-300 hover:border-teal max-lg:order-last lg:col-start-1 lg:row-start-1 lg:mt-[31px] lg:self-start lg:justify-self-end"
          >
            <span className="t-small flex items-center gap-2 font-medium text-slate">
              <span className="size-2 rounded-full bg-coral" />
              Cloud 9 right now
            </span>
            <span className="flex items-end gap-2.5">
              <span className="t-number">1.4 m</span>
              <span className="t-small pb-px text-slate">offshore, 28°C water</span>
            </span>
          </Link>
          <div className="flex flex-col gap-3.5 lg:col-start-1 lg:row-start-2 lg:mt-[30px] lg:w-[min(260px,22cqw)] lg:self-start lg:justify-self-start">
            <p className="t-small flex items-center gap-2 font-medium text-teal">
              <span className="size-1.5 rounded-full bg-teal" />
              (Siargao, since 2016)
            </p>
            <p className="max-w-[420px] text-slate">Lessons, camps and boat trips to nine reef breaks around General Luna.</p>
          </div>
        </div>
      </div>

      <div className="wrap">
        <ul ref={list} className="swipe items-end gap-3 pt-5 md:gap-5 lg:pt-0">
          {skyline.map((p) => (
            <li key={p.photo} data-drift={p.drift} className={`w-[56vw] max-w-[260px] shrink-0 snap-start lg:w-auto lg:max-w-none lg:flex-1 ${p.order}`}>
              <div data-swell className={`relative overflow-hidden rounded-photo bg-mist ${p.size}`}>
                <Photo name={p.photo} alt={p.alt} sizes="(width >= 1024px) 380px, 60vw" priority={p.session} eager />
                {p.session && (
                  <Link to="/book?program=single-lesson" className="absolute bottom-3 left-3 flex flex-col items-start gap-1.5 rounded-[18px] bg-white/86 px-4 py-3.5 backdrop-blur-[20px] transition-colors duration-300 hover:bg-white lg:max-desk:left-2">
                    <span className="t-tiny font-medium text-slate">Next session · 06:30</span>
                    <span className="t-h5">Jacking Horse</span>
                    <Chip tone="coral">4 spots left</Chip>
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
        <p className="t-lead max-w-[520px] text-slate">Surf lessons and surf trips in Siargao, Philippines. Reef breaks for every level, taught by island coaches.</p>
        <div className="flex flex-wrap gap-3 lg:shrink-0">
          <ButtonLink to="/book" tone="coral">
            Book a lesson
          </ButtonLink>
          <ButtonLink to="/programs" tone="white">
            View programs
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
