import { useState } from "react";
import { Link } from "react-router-dom";
import { WaterWaveIcon, WindIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { breakPath, breaks } from "../data/breaks";
import { sampleWeek } from "../data/report";
import { clock, heightAt, inRange, tidePath } from "../lib/tide";

const W = 1240;
const H = 130;
const FROM = 300;
const TO = 1140;
const HOURS = Array.from({ length: 8 }, (_, i) => FROM + i * 120);

/** Stretches of the day in which a break has the right water. */
function windows(range: readonly [number, number], low: number) {
  const list: [number, number][] = [];
  for (let m = FROM; m <= TO; m += 10) {
    if (!inRange(heightAt(m, low), range)) continue;
    const last = list[list.length - 1];
    if (last && m - last[1] <= 10) last[1] = m;
    else list.push([m, m]);
  }
  return list.filter(([a, b]) => b - a >= 40);
}

const percent = (m: number) => `${((m - FROM) / (TO - FROM)) * 100}%`;

export function SurfReportPage() {
  const [index, setIndex] = useState(0);
  const day = sampleWeek[index];
  return (
    <>
      <PageHead label="Surf report" title="Surf report for a sample week." lead="How our morning report would look. It is written before the first boat and says where we go, not only how big it is.">
        <p className="t-small max-w-[380px] rounded-card bg-coral px-6 py-5 font-medium text-navy">
          Sample data, not live. Every number on this page is invented, also “Cloud 9 right now 1.4 m” on the home page. Never use it to decide whether to go into the sea.
        </p>
      </PageHead>
      <section aria-label="Sample report" className="pt-12 pb-18 md:pb-24 lg:pt-16 lg:pb-30">
        <div className="wrap flex flex-col gap-5">
          <div role="group" aria-label="Day of the sample week" className="grid grid-cols-7 gap-1.5 md:gap-3">
            {sampleWeek.map((d, i) => (
              <button
                key={d.day}
                type="button"
                aria-pressed={i === index}
                aria-label={`${d.day}, ${d.wave} metres`}
                onClick={() => setIndex(i)}
                className={`flex h-32 flex-col items-center justify-end gap-2 rounded-tile pb-3 transition-colors duration-300 md:h-40 md:rounded-card md:pb-5 ${i === index ? "bg-navy text-white" : "bg-white hover:bg-aqua"}`}
              >
                <span aria-hidden="true" className={`w-2 rounded-full md:w-3 ${i === index ? "bg-coral" : "bg-teal"}`} style={{ height: `${d.wave * 26}px` }} />
                <span className="text-[15px] font-semibold tabular-nums md:text-[18px]">{d.wave.toFixed(1)}</span>
                <span className={`t-tiny ${i === index ? "text-lagoon" : "text-slate"}`}>{d.day}</span>
              </button>
            ))}
          </div>

          <div aria-live="polite" className="on-dark grid gap-8 rounded-photo bg-teal p-6 text-white md:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <p className="t-quote max-w-[720px]">{day.call}</p>
            <dl className="grid grid-cols-2 gap-x-10 gap-y-5">
              {[
                { term: "Waves", value: `${day.wave.toFixed(1)} m`, icon: WaterWaveIcon },
                { term: "Wind", value: day.wind, icon: WindIcon },
                { term: "Period", value: `${day.period} s` },
                { term: "Water", value: `${day.water}°C` },
              ].map((f) => (
                <div key={f.term} className="flex flex-col gap-1">
                  <dt className="t-small flex items-center gap-2 text-lagoon">
                    {f.icon && <f.icon size={16} />}
                    {f.term}
                  </dt>
                  <dd className="text-[20px] leading-[1.3] font-semibold tracking-[-0.01em]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="rounded-photo bg-white p-5 md:p-10">
            <h2 className="t-h4">Which break, and when</h2>
            <p className="mt-2 max-w-[640px] text-slate">The line is the tide on {day.day}. The bars show when each break has the water we like. Swell and wind have the last word.</p>
            <div className="mt-8 grid md:grid-cols-[150px_1fr]">
              <div className="relative md:col-start-2">
                <svg viewBox={`0 -6 ${W} ${H + 12}`} preserveAspectRatio="none" aria-hidden="true" className="block h-24 w-full md:h-32" fill="none">
                  <path d={`${tidePath(FROM, TO, W, H, day.low)}V${H + 6}H0Z`} className="fill-aqua/60" />
                  <path d={tidePath(FROM, TO, W, H, day.low)} className="stroke-teal" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                </svg>
                <div aria-hidden="true" className="t-tiny flex justify-between pt-2 pb-4 text-slate tabular-nums">
                  {HOURS.map((h, i) => (
                    <span key={h} className={i % 2 ? "max-md:hidden" : ""}>{clock(h)}</span>
                  ))}
                </div>
              </div>
            </div>
            <ul>
              {breaks.map((b) => {
                const slots = windows(b.window, day.low);
                return (
                  <li key={b.slug} className="grid gap-y-1 border-t border-line py-3 md:grid-cols-[150px_1fr] md:items-center">
                    <Link to={breakPath(b)} className="flex min-h-8 items-center font-medium hover:text-teal">
                      {b.name}
                    </Link>
                    <div className="relative h-7">
                      <span className="sr-only">{slots.length ? slots.map(([a, z]) => `${clock(a)} to ${clock(z)}`).join(", ") : "Not on this day"}</span>
                      {slots.map(([a, z]) => (
                        <span
                          key={a}
                          aria-hidden="true"
                          className="t-tiny absolute inset-y-0 flex items-center overflow-hidden rounded-full bg-aqua px-3 font-medium whitespace-nowrap text-teal transition-[left,right] duration-700 ease-out-soft"
                          style={{ left: percent(a), right: `calc(100% - ${percent(z)})` }}
                        >
                          <span className={z - a < 200 ? "max-md:hidden" : ""}>{clock(a)} to {clock(z)}</span>
                        </span>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </figure>
          <p className="text-slate">
            For real conditions ask on the pier, and check{" "}
            <a href="https://www.pagasa.dost.gov.ph" target="_blank" rel="noopener noreferrer" className="font-medium text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal">
              PAGASA, the Philippine weather agency
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
