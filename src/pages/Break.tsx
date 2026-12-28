import { Link, useParams } from "react-router-dom";
import { Crumb } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ButtonLink, Chip, ConceptNote } from "../components/ui";
import { breakBySlug, breakPath, breaks, type SurfBreak } from "../data/breaks";
import { programPath, programs } from "../data/programs";
import { heightAt, tidePath, tideY } from "../lib/tide";
import { NotFound } from "./NotFound";

export function BreakPage() {
  const b = breakBySlug(useParams().slug);
  if (!b) return <NotFound />;
  const index = breaks.indexOf(b);
  const near = [1, 2, 3].map((n) => breaks[(index + n) % breaks.length]);
  const taught = programs.filter((p) => p.breaks.includes(b.slug));
  const facts = [
    ["Wave", b.wave],
    ["Bottom", b.bottom],
    ["Season", b.season],
    ["Way there", b.access],
  ];
  return (
    <article>
      <div className="wrap flex flex-col gap-6 pt-6 lg:pt-8">
        <Crumb to="/breaks">All nine breaks</Crumb>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h1 className="t-page">{b.name}</h1>
          <p className="flex flex-wrap gap-2 md:pb-3">
            <Chip tone="coral">{b.level}</Chip>
            <Chip tone="white">{b.kind}</Chip>
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-photo bg-mist md:aspect-[2/1] lg:aspect-[1320/620]">
          <Photo name={b.photo} alt={b.alt} sizes="(width >= 1366px) 1320px, 94vw" priority className={{ pacifico: "object-[50%_72%]", cemetery: "object-[50%_45%]", quiksilver: "object-[50%_28%]", "jacking-horse": "object-[50%_35%]", "cloud-9": "object-[50%_45%]" }[b.slug] ?? ""} />
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 pt-2 lg:grid-cols-4">
          {facts.map(([term, value]) => (
            <div key={term} className="flex flex-col gap-1 border-t border-navy/10 pt-4">
              <dt className="t-small text-slate">{term}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="wrap grid gap-12 py-18 md:py-24 lg:grid-cols-[1fr_560px] lg:gap-20 lg:py-30">
        <div className="flex flex-col gap-5">
          <h2 className="t-h2-sm">What it is like</h2>
          {b.about.map((text) => (
            <p key={text} className="t-lead max-w-[620px] text-slate">{text}</p>
          ))}
        </div>
        <TideWindow surfBreak={b} />
      </div>

      <section aria-label="Safety and coaching" className="section-y bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="t-h2-sm mb-6">Watch out for</h2>
            <ul className="border-b border-line">
              {b.hazards.map((h) => (
                <li key={h} className="t-lead flex gap-4 border-t border-line py-5">
                  <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-coral" />
                  {h}
                </li>
              ))}
            </ul>
            <Link to="/reef-and-safety" className="mt-5 inline-flex min-h-9 items-center font-medium text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal">
              All reef and safety rules
            </Link>
          </div>
          <div>
            <h2 className="t-h2-sm mb-6">How we take you</h2>
            <p className="t-lead text-slate">{b.howWeGo}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {taught.map((p) => (
                <li key={p.slug}>
                  <Link to={programPath(p)} className="flex min-h-11 items-center rounded-full border border-line px-5 font-medium transition-colors duration-300 hover:border-teal hover:text-teal">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink to="/book" tone="coral" className="mt-8">
              Book a session
            </ButtonLink>
          </div>
        </div>
      </section>

      <section aria-label="More breaks" className="section-y">
        <div className="wrap flex flex-col gap-8">
          <h2 className="t-h2-sm">Three more on the list</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {near.map((n) => (
              <li key={n.slug}>
                <Link to={breakPath(n)} className="group flex flex-col gap-4">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-photo bg-mist">
                    <Photo name={n.photo} alt={n.alt} sizes="(width >= 768px) 420px, 92vw" className="transition-transform duration-700 ease-out-soft group-hover:scale-104" />
                  </span>
                  <span className="flex items-center justify-between gap-4">
                    <span className="t-h4 transition-colors duration-300 group-hover:text-teal">{n.name}</span>
                    <Chip tone="aqua">{n.level}</Chip>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ConceptNote>Photos show the kind of wave, not always the place itself. Boat times are examples from our pier.</ConceptNote>
        </div>
      </section>
    </article>
  );
}

const W = 520;
const H = 150;

/** The sample tide with the band of water in which this break works. */
function TideWindow({ surfBreak: b }: { surfBreak: SurfBreak }) {
  const [low, high] = b.window;
  const top = tideY(high, H);
  const minutes = Array.from({ length: 57 }, (_, i) => 300 + i * 15);
  const first = minutes.find((m) => heightAt(m) >= low && heightAt(m) <= high);
  return (
    <figure className="self-start rounded-photo bg-white p-6 md:p-8">
      <h2 className="t-h4">When the water is right</h2>
      <svg viewBox={`0 -12 ${W} ${H + 40}`} role="img" aria-label={`Sample tide curve. ${b.name} works between ${low.toFixed(1)} and ${high.toFixed(1)} metres of water.`} className="mt-6 block w-full" fill="none">
        <rect x="0" y={top} width={W} height={tideY(low, H) - top} rx="10" className="fill-aqua" />
        <path d={tidePath(300, 1140, W, H)} className="stroke-teal" strokeWidth="2.5" strokeLinecap="round" />
        {first !== undefined && <circle cx={((first - 300) / 840) * W} cy={tideY(heightAt(first), H)} r="6" className="fill-coral" />}
        {["05:00", "12:00", "19:00"].map((t, i) => (
          <text key={t} x={(W * i) / 2} y={H + 24} textAnchor={["start", "middle", "end"][i] as "start"} className="fill-slate text-[14px]">
            {t}
          </text>
        ))}
      </svg>
      <figcaption className="mt-4 text-slate">
        <span className="font-medium text-navy">{b.tide}</span> The light band is the water we look for on a sample day: {low.toFixed(1)} to {high.toFixed(1)} m on the tide table.
      </figcaption>
    </figure>
  );
}
