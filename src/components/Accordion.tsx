import { useId, useState } from "react";
import { MinusIcon, PlusIcon } from "./icons";

export type Question = { q: string; a: string };

/** Questions that open one at a time; the first is open. `heading` keeps the page outline right. */
export function Accordion({ items, heading: Heading = "h3" }: { items: readonly Question[]; heading?: "h2" | "h3" }) {
  const id = useId();
  const [open, setOpen] = useState(0);
  return (
    <ul>
      {items.map((item, i) => {
        const on = open === i;
        return (
          <li key={item.q} className="border-line not-first:border-t">
            <Heading>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={on}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-[18px] leading-[1.3] font-medium tracking-[-0.01em] md:py-7 md:text-[22px]"
              >
                {item.q}
                <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${on ? "bg-coral text-white" : "bg-foam text-navy"}`}>
                  {on ? <MinusIcon size={14} /> : <PlusIcon size={14} />}
                </span>
              </button>
            </Heading>
            <div
              id={`${id}-a${i}`}
              role="region"
              aria-labelledby={`${id}-q${i}`}
              inert={!on}
              className={`grid transition-[grid-template-rows,margin,visibility] duration-500 ease-out-soft ${on ? "-mt-2 grid-rows-[1fr] md:-mt-4" : "invisible grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[800px] pb-7 text-slate">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
