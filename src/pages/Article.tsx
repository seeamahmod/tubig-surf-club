import { Link, useParams } from "react-router-dom";
import { Crumb } from "../components/PageHead";
import { WholePhoto } from "../components/Photo";
import { ButtonLink, ConceptNote } from "../components/ui";
import { articleBySlug, articlePath, articles, longDate } from "../data/journal";
import { NotFound } from "./NotFound";

export function ArticlePage() {
  const article = articleBySlug(useParams().slug);
  if (!article) return <NotFound />;
  const index = articles.indexOf(article);
  const more = [1, 2].map((n) => articles[(index + n) % articles.length]);
  return (
    <article>
      <header className="wrap flex flex-col gap-6 pt-6 lg:pt-8">
        <Crumb to="/journal">Journal</Crumb>
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-6 pt-4 text-center lg:pt-10">
          <p className="t-small font-medium text-teal">{article.topic}</p>
          <h1 className="t-h2 text-balance lg:text-[72px] lg:leading-[1.05]">{article.title}</h1>
          <p className="t-lead max-w-[640px] text-slate">{article.lead}</p>
          <p className="t-small text-slate">
            {article.by} · <time dateTime={article.date}>{longDate(article.date)}</time> · {article.minutes} min
          </p>
        </div>
      </header>
      <div className="wrap grid gap-12 pt-12 pb-18 md:pb-24 lg:grid-cols-[1fr_640px] lg:gap-20 lg:pt-20 lg:pb-30">
        <WholePhoto name={article.photo} alt={article.alt} sizes="(width >= 1024px) 600px, 92vw" priority className="self-start lg:sticky lg:top-28" />
        <div className="flex flex-col gap-10">
          {article.body.map((part) => (
            <section key={part.h} className="flex flex-col gap-4">
              <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.03em]">{part.h}</h2>
              {part.p.map((text) => (
                <p key={text} className="t-lead text-slate">{text}</p>
              ))}
            </section>
          ))}
          <ButtonLink to={article.next.to} className="self-start">
            {article.next.label}
          </ButtonLink>
          <ConceptNote>The writer is an invented person on a concept website. Facts about the island were checked in December 2026.</ConceptNote>
        </div>
      </div>
      <aside aria-label="Read next" className="bg-white py-14">
        <ul className="wrap grid gap-x-20 gap-y-8 md:grid-cols-2">
          {more.map((a) => (
            <li key={a.slug} className="border-t border-line pt-6">
              <p className="t-small text-slate">{a.topic}</p>
              <Link to={articlePath(a)} className="t-h4 mt-2 block hover:text-teal">
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  );
}
