import { ButtonLink } from "./ui";

/** Closing band of an inner page. Each page brings its own words. */
export const CallBand = ({ title, text, to, action }: { title: string; text: string; to: string; action: string }) => (
  <section className="pb-18 md:pb-24 lg:pb-30">
    <div className="wrap">
      <div className="flex flex-col items-start justify-between gap-8 rounded-panel bg-aqua px-6 py-10 md:p-12 lg:flex-row lg:items-center lg:px-16">
        <div className="flex max-w-[760px] flex-col gap-3">
          <h2 className="t-h2-sm text-balance">{title}</h2>
          <p className="t-lead text-slate">{text}</p>
        </div>
        <ButtonLink to={to} tone="navy">
          {action}
        </ButtonLink>
      </div>
    </div>
  </section>
);
