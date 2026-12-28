import { PageHead } from "../components/PageHead";
import type { LegalDoc } from "../data/legal";

export const LegalPage = ({ doc }: { doc: LegalDoc }) => (
  <>
    <PageHead label="Small print" title={doc.title} lead={doc.lead} />
    <div className="wrap pt-12 pb-18 md:pb-24 lg:pt-16 lg:pb-30">
      <dl className="border-b border-navy/10">
        {doc.parts.map((p) => (
          <div key={p.h} className="grid gap-2 border-t border-navy/10 py-7 md:grid-cols-[1fr_2fr] md:gap-10">
            <dt>
              <h2 className="t-h4">{p.h}</h2>
            </dt>
            <dd className="max-w-[720px] text-slate">{p.p}</dd>
          </div>
        ))}
      </dl>
    </div>
  </>
);
