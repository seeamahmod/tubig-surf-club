import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { articlePath, articles, longDate } from "../data/journal";

const topics = ["All", ...new Set(articles.map((a) => a.topic))];

export function JournalPage() {
  const [topic, setTopic] = useState("All");
  const shown = articles.filter((a) => topic === "All" || a.topic === topic);
  const [first, ...rest] = shown;
  return (
    <>
      <PageHead label="Journal" title="Notes from the pier.">
        <div role="group" aria-label="Topic" className="flex flex-wrap gap-1 self-start rounded-photo bg-white p-1.5 lg:self-end">
          {topics.map((t) => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`t-small h-11 rounded-full px-4 font-medium transition-colors duration-300 ${topic === t ? "bg-aqua text-teal" : "hover:bg-foam"}`}>
              {t}
            </button>
          ))}
        </div>
      </PageHead>
      <section aria-label="Articles" className="pt-12 pb-18 md:pb-24 lg:pt-16 lg:pb-30">
        <div className="wrap">
          <article className="group relative grid overflow-hidden rounded-photo bg-white lg:grid-cols-[3fr_2fr]">
            <div className="relative aspect-[3/2] bg-mist max-lg:aspect-[4/3] md:max-lg:aspect-[2/1]">
              <Photo name={first.photo} alt={first.alt} sizes="(width >= 1024px) 790px, 92vw" priority className="transition-transform duration-700 ease-out-soft group-hover:scale-103" />
            </div>
            <div className="flex flex-col justify-end gap-4 p-6 md:p-10">
              <p className="t-small text-slate">
                {first.topic} · {longDate(first.date)}
              </p>
              <h2 className="t-h2-sm">
                <Link to={articlePath(first)} className="transition-colors duration-300 group-hover:text-teal after:absolute after:inset-0">
                  {first.title}
                </Link>
              </h2>
              <p className="text-slate">{first.lead}</p>
            </div>
          </article>
          <ul className="mt-14 border-b border-navy/10">
            {rest.map((a) => (
              <li key={a.slug} className="group relative grid grid-cols-[1fr_96px] items-center gap-x-6 gap-y-2 border-t border-navy/10 py-6 md:grid-cols-[180px_1fr_180px] md:gap-x-10">
                <p className="t-small text-slate max-md:col-span-2">
                  {a.topic}
                  <span className="md:hidden"> · </span>
                  <br className="max-md:hidden" />
                  {longDate(a.date)}
                </p>
                <div className="flex flex-col gap-2 max-md:self-start">
                  <h2 className="t-row text-[clamp(1.375rem,1.1rem+1.1vw,2rem)]">
                    <Link to={articlePath(a)} className="transition-colors duration-300 group-hover:text-teal after:absolute after:inset-0">
                      {a.title}
                    </Link>
                  </h2>
                  <p className="max-w-[640px] text-slate max-md:hidden">{a.lead}</p>
                </div>
                <div className="relative aspect-square overflow-hidden rounded-tile bg-mist md:aspect-[4/3] md:rounded-card">
                  <Photo name={a.photo} alt={a.alt} sizes="180px" className={`transition-transform duration-700 ease-out-soft group-hover:scale-104 ${a.photo === "hero-boards" ? "object-[50%_40%]" : a.photo === "board-row" ? "object-[50%_85%]" : ""}`} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
