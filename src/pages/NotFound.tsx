import { Photo } from "../components/Photo";
import { ButtonLink } from "../components/ui";

export const NotFound = () => (
  <section className="pt-6 pb-18 lg:pb-30">
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_560px] lg:items-center lg:gap-20">
      <div className="flex flex-col items-start gap-6">
        <p className="t-small font-medium text-teal">Page not found (404)</p>
        <h1 className="t-page">Long walk, no wave.</h1>
        <p className="t-lead max-w-[480px] text-slate">This page has moved or never existed. The boat still leaves at 06:15.</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/">Back to the start</ButtonLink>
          <ButtonLink to="/programs" tone="white">
            View programs
          </ButtonLink>
        </div>
      </div>
      <div className="relative aspect-square overflow-hidden rounded-photo bg-mist lg:aspect-[560/640]">
        <Photo name="tiny-surfer" alt="A tiny surfer walks across a wide empty beach under a blue sky" sizes="(width >= 1024px) 560px, 92vw" priority />
      </div>
    </div>
  </section>
);
