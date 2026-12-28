import { Accordion } from "../components/Accordion";
import { ButtonLink, Eyebrow } from "../components/ui";
import { homeFaq } from "../data/faq";

export const Faq = () => (
  <section data-section="10" className="section-y bg-white">
    <div className="wrap grid gap-12 lg:grid-cols-[440fr_800fr] lg:gap-20">
      <div className="flex flex-col gap-8">
        <Eyebrow tone="foam">(07) FAQ</Eyebrow>
        <h2 className="t-h2-sm">
          Before you
          <br />
          fly to Siargao.
        </h2>
        <div className="flex flex-col items-start gap-4 rounded-card bg-foam p-6">
          <p>Still unsure? Ask Coach Jun on WhatsApp. He replies before the first boat.</p>
          <ButtonLink to="/contact">Message Jun</ButtonLink>
        </div>
      </div>
      <Accordion items={homeFaq} />
    </div>
  </section>
);
