import { NoteForm } from "../components/NoteForm";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";

export const SwellNote = () => (
  <section data-section="11" className="section-y">
    <div className="wrap">
      <div className="grid overflow-hidden rounded-panel bg-coral text-white lg:min-h-[560px] lg:grid-cols-[700fr_620fr]">
        <div className="flex flex-col justify-between gap-10 px-6 py-10 md:p-12 lg:p-16">
          <div className="flex flex-col gap-5">
            <Eyebrow tone="coral">Weekly swell note</Eyebrow>
            <h2 className="t-h2-sm">
              The next good swell <br className="max-sm:hidden" />
              hits on a Tuesday.
            </h2>
            <p className="max-w-[440px] text-shell">One short email every Sunday: forecast, open spots and a coach tip. No spam, ever.</p>
          </div>
          <NoteForm />
        </div>
        <div data-scale className="relative aspect-square overflow-hidden bg-mist lg:aspect-auto">
          <Photo name="cta-walk" alt="Surfer walks along the beach with a longboard on his head" sizes="(width >= 1024px) 620px, 100vw" />
        </div>
      </div>
    </div>
  </section>
);
