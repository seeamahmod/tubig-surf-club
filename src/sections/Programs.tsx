import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { MinusIcon, PlusIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { ButtonLink, Checklist, Chip, SectionHead } from "../components/ui";
import { bookPath, programPath, programs, type Program } from "../data/programs";
import { money } from "../lib/currency";
import { ScrollTrigger } from "../lib/motion";

export function Programs() {
  const [open, setOpen] = useState(0);
  return (
    <section data-section="04" className="section-y">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <SectionHead label="(02) Programs" title={"Four ways\ninto the water."}>
          <p className="t-lead text-slate lg:w-[380px]">Every program includes boards, rash guards, reef booties and the boat ride out.</p>
        </SectionHead>
        <ul className="border-b border-navy/10">
          {programs.slice(0, 4).map((p, i) => (
            <Row key={p.slug} program={p} number={i + 1} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Row({ program: p, number, open, onToggle }: { program: Program; number: number; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="border-t border-navy/10">
      {/* The row you are reading stays at the top while its text scrolls past. */}
      <h3 className={open ? "z-10 bg-foam lg:sticky lg:top-0" : undefined}>
        <button type="button" id={`${id}-head`} aria-expanded={open} aria-controls={id} onClick={onToggle} className="group flex w-full items-center justify-between gap-4 py-6 text-left lg:py-8">
          <span className="flex min-w-0 items-center gap-4 md:gap-10">
            <span className="w-[22px] shrink-0 leading-[1.4] font-medium text-coral">{String(number).padStart(2, "0")}</span>
            <span className={`t-row transition-colors duration-300 group-hover:text-teal ${number === 1 ? "md:-ml-[3px]" : "md:-ml-px"}`}>{p.name}</span>
          </span>
          <span className="flex shrink-0 items-center gap-3">
            <Chip className="max-md:hidden">{p.length}</Chip>
            <Chip tone={open ? "aqua" : "line"} className="max-md:hidden">
              {p.audience}
            </Chip>
            <span className={`grid size-11 place-items-center rounded-full transition-colors duration-300 ${open ? "bg-navy text-white" : "bg-white text-navy"}`}>
              {open ? <MinusIcon size={14} strokeWidth={1.9} /> : <PlusIcon size={14} strokeWidth={1.9} />}
            </span>
          </span>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        aria-labelledby={`${id}-head`}
        inert={!open}
        onTransitionEnd={(e) => e.target === e.currentTarget && ScrollTrigger.refresh()}
        className={`grid transition-[grid-template-rows,visibility] duration-700 ease-out-soft ${open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="grid gap-8 pb-8 md:pl-[62px] lg:grid-cols-[1fr_560px] lg:gap-20 lg:pl-19">
            <div className="flex flex-col items-start gap-6">
              <p className="flex gap-2 md:hidden">
                <Chip>{p.length}</Chip>
                <Chip tone="aqua">{p.audience}</Chip>
              </p>
              <p className="t-lead text-slate">{p.intro}</p>
              <Checklist items={p.includes} />
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <p className="flex flex-col gap-0.5">
                  <span className="t-number">{money(p.price)}</span>
                  <span className="t-small text-slate">{p.unit}</span>
                </p>
                <ButtonLink to={bookPath(p.slug)}>Book {p.name}</ButtonLink>
              </div>
              <p className="t-small -mt-2 flex flex-wrap gap-x-6">
                {[
                  { to: programPath(p), label: `${p.name}, day by day` },
                  { to: "/programs", label: "All nine programs" },
                ].map((l) => (
                  <Link key={l.to} to={l.to} className="inline-flex min-h-8 items-center font-medium text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal">
                    {l.label}
                  </Link>
                ))}
              </p>
            </div>
            <Link to={programPath(p)} tabIndex={-1} aria-hidden="true" data-scale className="relative aspect-[560/360] overflow-hidden rounded-card bg-mist">
              <Photo name={p.photo} alt="" sizes="(width >= 1024px) 560px, 92vw" className={p.slug === "wahine-week" ? "object-[50%_12%]" : p.slug === "cloud-9-barrel-clinic" ? "object-[50%_45%]" : ""} />
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}
