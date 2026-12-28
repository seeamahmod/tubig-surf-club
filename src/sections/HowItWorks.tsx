import { useRef } from "react";
import { SailboatIcon } from "../components/icons";
import { Chip, SectionHead } from "../components/ui";
import { gsap, prefersReducedMotion, useBrowserLayoutEffect } from "../lib/motion";

const steps = [
  { title: "Pick your days", text: "Choose a program and dates. A ₱1,000 deposit holds your spot, the rest is paid on the island.", mock: <PickDays /> },
  { title: "Meet your coach", text: "Coach Jun messages you the night before with the tide, the break and what to bring.", mock: <Chat /> },
  { title: "Boat to the break", text: "06:15 at the General Luna pier. Back by 10:00 for breakfast and your video.", mock: <BoatPass /> },
];

/** The boat crosses from step to step: with the page on wide screens, with the swipe on small ones. */
function useCrossing() {
  const scroller = useRef<HTMLDivElement>(null);
  useBrowserLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = scroller.current!;
    const media = gsap.matchMedia(el);
    const crossing = () => {
      const nodes = gsap.utils.toArray<HTMLElement>("[data-node]");
      const line = gsap.timeline({ paused: true, defaults: { ease: "none" } });
      line.set("[data-boat]", { autoAlpha: 1 }, 0);
      line.fromTo("[data-boat]", { left: "0%" }, { left: "100%", duration: 1 }, 0);
      line.to("[data-hull]", { rotation: 3, yoyo: true, repeat: 9, duration: 0.1, ease: "sine.inOut" }, 0);
      nodes.slice(1).forEach((node, i) => line.to(node, { backgroundColor: "#ff7a45", color: "#ffffff", duration: 0.03 }, i ? 0.95 : 0.47));
      return line;
    };
    media.add("(width >= 1024px)", () => {
      const line = crossing();
      gsap.to(line, { progress: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 72%", scrub: 0.8 } });
    });
    media.add("(width < 1024px)", () => {
      const line = crossing();
      const follow = () => gsap.to(line, { progress: el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth), duration: 0.5, ease: "power2.out", overwrite: true });
      follow();
      el.addEventListener("scroll", follow, { passive: true });
      return () => el.removeEventListener("scroll", follow);
    });
    return () => media.revert();
  }, []);
  return scroller;
}

export function HowItWorks() {
  const scroller = useCrossing();
  return (
    <section data-section="05" className="on-dark section-y overflow-x-clip bg-teal text-white">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <SectionHead label="(03) How it works" title={"From your inbox\nto the lineup."} tone="teal">
          <p className="t-lead text-lagoon lg:w-[380px]">No forms to print. A coach messages you the night before with the tide and the break.</p>
        </SectionHead>
        <div ref={scroller} tabIndex={0} role="group" aria-label="Three steps" className="swipe lg:outline-none">
          <div className="relative w-[930px] shrink-0 md:w-[1100px] lg:w-full">
            <div aria-hidden="true" className="absolute inset-x-[calc((100%-48px)/6)] top-0 h-14">
              <div className="absolute inset-x-0 top-[27px] h-0.5 bg-[repeating-linear-gradient(90deg,rgb(255_255_255/.4)_0_6px,transparent_6px_14px)]" />
              <div data-boat className="invisible absolute top-[29px] left-0">
                <Bangka />
              </div>
            </div>
            <ol data-stagger className="relative grid grid-cols-3 gap-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex snap-start flex-col gap-7">
                  <span data-node className={`mb-1 grid size-14 place-items-center self-center rounded-full leading-[1.2] font-semibold ${i ? "bg-white text-teal" : "bg-coral text-white"}`}>0{i + 1}</span>
                  <div aria-hidden="true" className="flex h-[296px] flex-col gap-4 rounded-card bg-white p-5 text-navy shadow-mock md:p-6">
                    {s.mock}
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <h3 className="t-h4">{s.title}</h3>
                    <p className="text-lagoon">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A bangka from the side, with its outrigger and a short wake. The hull sits on the dashed line. */
const Bangka = () => (
  <svg data-hull width="96" height="34" viewBox="0 0 96 34" fill="none" className="absolute -top-[25px] -left-[66px]" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 26c5-3 9-3 14 0s9 3 14 0" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" />
    <path d="M36 17h50c4 0 6-2 8-5-2 8-7 13-14 13H46c-5 0-8-3-10-8Z" fill="#fff" />
    <path d="M50 17V7h22v10M46 7h30" stroke="#fff" strokeWidth="2" />
    <path d="M42 29h44" stroke="#ff7a45" strokeWidth="2.5" />
  </svg>
);

function PickDays() {
  const days = [["Mon", 14], ["Tue", 15], ["Wed", 16], ["Thu", 17]] as const;
  return (
    <>
      <p className="flex items-center justify-between leading-[1.4] font-semibold">
        Learn to Surf
        <Chip tone="aqua" className="h-[33px]">3 days</Chip>
      </p>
      <p className="t-tiny font-medium text-slate">December</p>
      <p className="grid grid-cols-4 items-start gap-2 text-center">
        {days.map(([day, date]) => (
          <span key={day} className={`flex flex-col gap-0.5 rounded-tile ${date === 15 ? "bg-teal py-2.5 text-white" : "border border-line py-2.5"}`}>
            <span className={`t-tiny ${date === 15 ? "text-lagoon" : "text-slate"}`}>{day}</span>
            <span className="t-h5">{date}</span>
          </span>
        ))}
      </p>
      <p className="flex items-end justify-between border-t border-line pt-4">
        <span className="flex flex-col">
          <span className="t-tiny text-slate">Deposit today</span>
          <span className="text-[20px] leading-[1.2] font-semibold tracking-[-0.01em]">₱1,000</span>
        </span>
        <Chip tone="coral" className="h-[33px] font-semibold">Hold my spot</Chip>
      </p>
    </>
  );
}

function Chat() {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-teal leading-[1.2] font-semibold text-white">J</span>
        <div>
          <p className="leading-[1.4] font-semibold">Coach Jun</p>
          <p className="t-tiny flex items-center gap-1.5 text-slate">
            <span className="size-1.5 rounded-full bg-online" />
            online · 20:41
          </p>
        </div>
      </div>
      <p className="t-small w-[268px] max-w-[94%] rounded-2xl rounded-bl-[4px] bg-foam px-3.5 py-2.5">Low tide at 06:00, so we surf Jacking Horse tomorrow.</p>
      <p className="t-small w-[268px] max-w-[94%] rounded-2xl rounded-bl-[4px] bg-foam px-3.5 py-2.5">Bring reef booties and a hat. See you at the pier!</p>
      <p className="t-small w-[148px] self-end rounded-2xl rounded-br-[4px] bg-teal px-3.5 py-2.5 text-white">Can’t wait!</p>
    </>
  );
}

function BoatPass() {
  return (
    <>
      <p className="t-tiny flex items-center justify-between font-medium text-slate">
        Boat pass
        <Chip tone="aqua" className="h-[33px]">Confirmed</Chip>
      </p>
      <div className="flex items-center justify-between">
        <p>
          <span className="block text-[28px] leading-[1.12] font-semibold tracking-[-0.03em]">06:15</span>
          <span className="t-tiny block text-slate">GL pier</span>
        </p>
        <span className="grid size-10 place-items-center rounded-full bg-aqua text-teal">
          <SailboatIcon size={16} />
        </span>
        <p className="text-right">
          <span className="block text-[28px] leading-[1.12] font-semibold tracking-[-0.03em]">06:30</span>
          <span className="t-tiny block text-slate">Jacking Horse</span>
        </p>
      </div>
      <div className="-my-px h-0.5 bg-[repeating-linear-gradient(90deg,var(--color-line)_0_4px,transparent_4px_9.9px)]" />
      <div className="flex justify-between">
        {[["Boat", "Bangka 3"], ["Surfers", "2"], ["Back", "10:00"]].map(([label, value]) => (
          <p key={label} className="flex flex-col gap-0.5">
            <span className="t-tiny text-slate">{label}</span>
            <span className="leading-[1.4] font-semibold">{value}</span>
          </p>
        ))}
      </div>
    </>
  );
}
