import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon } from "./icons";
import { Eyebrow } from "./ui";

/** Way back to the overview page. */
export const Crumb = ({ to, children }: { to: string; children: string }) => (
  <nav aria-label="Breadcrumb">
    <Link to={to} className="group t-small inline-flex min-h-9 items-center gap-2.5 font-medium text-slate transition-colors duration-300 hover:text-navy">
      <ArrowLeftIcon size={14} strokeWidth={1.8} className="transition-transform duration-500 ease-out-soft group-hover:-translate-x-1" />
      {children}
    </Link>
  </nav>
);

type TextProps = { label: string; title: string; lead?: string };

export const HeadText = ({ label, title, lead }: TextProps) => (
  <div className="flex max-w-[900px] flex-col gap-6">
    <Eyebrow>{label}</Eyebrow>
    <h1 className="t-page">{title}</h1>
    {lead && <p className="t-lead max-w-[600px] text-slate">{lead}</p>}
  </div>
);

/** Opening of an inner page: label, one h1, a paragraph, and an optional right side. */
export const PageHead = ({ children, ...text }: TextProps & { children?: ReactNode }) => (
  <div className="wrap flex flex-col justify-between gap-8 pt-10 lg:flex-row lg:items-end lg:pt-14">
    <HeadText {...text} />
    {children}
  </div>
);
