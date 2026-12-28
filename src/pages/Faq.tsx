import { Accordion } from "../components/Accordion";
import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { faqGroups } from "../data/faq";

export const FaqPage = () => (
  <>
    <PageHead label="FAQ" title="Questions people ask before they fly." lead="Short answers about lessons, weather, money and getting here. Anything else, ask Jun." />
    <div className="wrap flex flex-col gap-16 pt-12 pb-18 md:pb-24 lg:gap-24 lg:pt-20 lg:pb-30">
      {faqGroups.map((g) => (
        <section key={g.title} className="grid gap-4 lg:grid-cols-[440px_1fr] lg:gap-20">
          <h2 className="t-h4 lg:pt-8">{g.title}</h2>
          <div className="rounded-photo bg-white px-6 md:px-8">
            <Accordion items={g.items} />
          </div>
        </section>
      ))}
    </div>
    <CallBand title="Still unsure?" text="Coach Jun answers before the first boat leaves." to="/contact" action="Message Jun" />
  </>
);
