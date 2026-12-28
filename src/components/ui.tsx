import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { ArrowRightIcon, CheckIcon } from "./icons";

/* Pill button with a round arrow at its end, as in the design. */
const tones = {
  navy: ["bg-navy text-white", "bg-coral text-white"],
  coral: ["bg-coral text-white", "bg-white text-coral"],
  white: ["bg-white text-navy", "bg-navy text-white"],
  outline: ["border border-line bg-white text-navy", "bg-navy text-white"],
} as const;
type Tone = keyof typeof tones;

const shape = "group/btn inline-flex h-13 items-center justify-center gap-4 rounded-full pr-1.5 pl-6 leading-[1.2] font-semibold whitespace-nowrap";

const Inside = ({ tone, children }: { tone: Tone; children: ReactNode }) => (
  <>
    {children}
    <span className={`grid size-10 shrink-0 place-items-center overflow-hidden rounded-full ${tones[tone][1]}`}>
      <ArrowRightIcon size={13} strokeWidth={2} className="transition-transform duration-500 ease-out-soft group-hover/btn:translate-x-1" />
    </span>
  </>
);

export const ButtonLink = ({ tone = "navy", className = "", children, ...rest }: Omit<LinkProps, "children"> & { tone?: Tone; children: ReactNode }) => (
  <Link className={`${shape} ${tones[tone][0]} ${className}`} {...rest}>
    <Inside tone={tone}>{children}</Inside>
  </Link>
);

export const Button = ({ tone = "navy", className = "", children, type = "button", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone }) => (
  <button type={type} className={`${shape} ${tones[tone][0]} ${className}`} {...rest}>
    <Inside tone={tone}>{children}</Inside>
  </button>
);

/** Quiet button without an arrow, for "start again" and "back". */
export const PlainButton = ({ className = "", ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type="button" className={`h-12 rounded-full border border-line bg-white px-6 font-semibold transition-colors duration-300 hover:border-navy/40 ${className}`} {...rest} />
);

const eyebrows = { white: "bg-white text-navy", foam: "bg-foam text-navy", teal: "bg-white/12 text-white", coral: "bg-white/16 text-white" };
export type EyebrowTone = keyof typeof eyebrows;

export const Eyebrow = ({ children, tone = "white" }: { children: ReactNode; tone?: EyebrowTone }) => (
  <p className={`t-small inline-flex h-9 items-center gap-2 self-start rounded-full px-3.5 font-medium ${eyebrows[tone]}`}>
    <span className="size-1.5 rounded-full bg-coral" />
    {children}
  </p>
);

const chips = { line: "border border-line px-[11px] text-navy", aqua: "bg-aqua text-teal", coral: "bg-coral text-white", white: "bg-white text-navy" };

export const Chip = ({ children, tone = "line", className = "" }: { children: ReactNode; tone?: keyof typeof chips; className?: string }) => (
  <span className={`t-tiny inline-flex items-center rounded-full px-3 py-1.5 font-medium whitespace-nowrap ${chips[tone]} ${className}`}>{children}</span>
);

export const Checklist = ({ items, className = "" }: { items: readonly string[]; className?: string }) => (
  <ul className={`flex flex-col gap-3 ${className}`}>
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <CheckIcon size={15} strokeWidth={1.8} className="mt-1 shrink-0 text-teal" />
        {item}
      </li>
    ))}
  </ul>
);

/** Section heading with the small label, and room for a paragraph or control on the right. */
export const SectionHead = ({ label, title, tone, children }: { label: string; title: ReactNode; tone?: EyebrowTone; children?: ReactNode }) => (
  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
    <div className="flex flex-col gap-5">
      <Eyebrow tone={tone}>{label}</Eyebrow>
      <h2 className="t-h2 whitespace-pre-line">{title}</h2>
    </div>
    {children}
  </div>
);

/** Says plainly that people, prices or figures here are invented. */
export const ConceptNote = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`t-small flex gap-2.5 text-slate ${className}`}>
    <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full border border-coral" />
    <span>{children}</span>
  </p>
);
