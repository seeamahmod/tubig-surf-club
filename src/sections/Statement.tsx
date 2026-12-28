import { Link } from "react-router-dom";
import { Eyebrow } from "../components/ui";

const proof = [
  { value: "4.9", label: "rated by 2,100 surfers", counts: true },
  { value: "92%", label: "stand up on day one", counts: true },
  { value: "1:3", label: "coach to surfer ratio", counts: false },
];

const mark = "text-teal transition-colors duration-300";

export const Statement = () => (
  <section data-section="03" className="section-y bg-white">
    <div className="wrap flex flex-col gap-10 lg:gap-12">
      <Eyebrow tone="foam">(01) Who we are</Eyebrow>
      <h2 className="t-statement">
        Since 2016 we have pushed <span className="text-teal">6,200</span> first timers into Siargao’s reef breaks.{" "}
        <Link to="/coaches" className={`${mark} hover:text-navy`}>
          14 island coaches
        </Link>
        ,{" "}
        <Link to="/breaks" className={`${mark} hover:text-navy`}>
          9 breaks
        </Link>{" "}
        by boat, and one rule we never bend:{" "}
        <Link to="/reef-and-safety" className={`${mark} hover:text-navy`}>
          respect the reef.
        </Link>
      </h2>
      <dl className="flex flex-col gap-x-10 gap-y-4 md:flex-row md:flex-wrap">
        {proof.map((p) => (
          <div key={p.value} className="flex flex-row-reverse items-center justify-end gap-3">
            <dt className="text-slate">{p.label}</dt>
            <dd data-count={p.counts || undefined} className="t-number text-coral tabular-nums">
              {p.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
