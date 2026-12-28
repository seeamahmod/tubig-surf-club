import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { TideGauge } from "../components/TideGauge";
import { Chip, ConceptNote } from "../components/ui";
import { breakPath, breaks } from "../data/breaks";
import { clock, heightAt, inRange } from "../lib/tide";

export function BreaksPage() {
  const id = useId();
  const [minute, setMinute] = useState(540);
  const height = heightAt(minute);
  const open = breaks.filter((b) => inRange(height, b.window)).length;
  return (
    <>
      <PageHead label="Breaks" title="Nine surf breaks around General Luna." lead="Same reef, same swell, and a different wave every two hours. Move the tide and see where we would go." />
      <section aria-label="Breaks by tide" className="pt-12 pb-18 md:pb-24 lg:pt-16 lg:pb-30">
        <div className="wrap flex flex-col gap-5">
          <div className="under-header sticky z-20 grid [--gap:12px] gap-x-12 gap-y-1 rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(5_33_56/.08)] md:grid-cols-[1fr_380px] md:items-center md:px-8 md:py-6">
            <div className="flex flex-col gap-1 md:gap-2">
              <label htmlFor={id} className="flex justify-between gap-4 font-semibold">
                <span>Time of day</span>
                <output htmlFor={id} aria-live="polite" className="font-medium text-teal tabular-nums">
                  {open} of 9 breaks
                </output>
              </label>
              <input
                id={id}
                type="range"
                min={300}
                max={1140}
                step={15}
                value={minute}
                aria-valuetext={`${clock(minute)}, water at ${height.toFixed(1)} metres`}
                onChange={(e) => setMinute(Number(e.target.value))}
                className="h-11 w-full cursor-pointer accent-teal"
              />
            </div>
            <TideGauge minute={minute} note="Sample day" />
          </div>
          <ul className="grid gap-5 pt-3 md:grid-cols-2 lg:grid-cols-3">
            {breaks.map((b) => {
              const works = inRange(height, b.window);
              return (
                <li key={b.slug} className="group relative flex flex-col overflow-hidden rounded-photo bg-white md:max-lg:last:col-span-2 md:max-lg:last:grid md:max-lg:last:grid-cols-2">
                  <div className={`relative aspect-[4/3] overflow-hidden bg-mist transition-[opacity,filter] duration-700 ${works ? "" : "opacity-45 saturate-50"}`}>
                    <Photo name={b.photo} alt={b.alt} sizes="(width >= 1024px) 430px, (width >= 768px) 48vw, 92vw" className={`transition-transform duration-700 ease-out-soft group-hover:scale-104 ${b.crop}`} />
                  </div>
                  <div className="flex grow flex-col items-start gap-2 p-6">
                    <p className="flex flex-wrap gap-2">
                      <Chip tone="aqua">{b.level}</Chip>
                      <Chip className="gap-1.5">
                        <span className={`size-1.5 rounded-full ${works ? "bg-online" : "bg-pebble"}`} />
                        {works ? "Works at this tide" : "Not at this tide"}
                      </Chip>
                    </p>
                    <h2 className="mt-1 text-[22px] leading-[1.24] font-semibold tracking-[-0.01em]">
                      <Link to={breakPath(b)} className="transition-colors duration-300 group-hover:text-teal after:absolute after:inset-0">
                        {b.name}
                      </Link>
                    </h2>
                    <p className="text-slate">{b.card}</p>
                    <p className="t-small mt-auto pt-2 font-medium">{b.access}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <ConceptNote className="mt-3">
            The tide here is a sample day, not a forecast. Levels are our own grading. Surf guides do not always agree about these waves, so ask someone on the island before you paddle out.
          </ConceptNote>
        </div>
      </section>
      <CallBand title="Prefer a captain?" text="The Dawn Boat Trip visits two breaks in one morning. Nestor chooses, you surf." to="/programs/dawn-boat-trip" action="See the boat trip" />
    </>
  );
}
