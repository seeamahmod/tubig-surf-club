import { CallBand } from "../components/CallBand";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Checklist } from "../components/ui";
import { onBoard, reefRules, waterRules } from "../data/safety";

export const SafetyPage = () => (
  <>
    <PageHead label="Reef and safety" title="Respect the reef. It was here first." lead="Everything on this page is said out loud on the pier before your first session. Reading it now saves you five minutes." />
    <div className="wrap pt-12 lg:pt-16">
      <div className="relative aspect-[4/3] overflow-hidden rounded-photo bg-mist md:aspect-[2/1] lg:aspect-[1320/520]">
        <Photo name="reef-light" alt="Coral reef below clear green water with light falling from the surface" sizes="(width >= 1366px) 1320px, 94vw" priority className="object-bottom" />
      </div>
    </div>
    <section aria-labelledby="reef" className="section-y">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <h2 id="reef" className="t-h2">For the coral</h2>
        <ul data-stagger className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {reefRules.map((r) => (
            <li key={r.title} className="flex flex-col gap-2 border-t-2 border-teal pt-5">
              <h3 className="t-h4">{r.title}</h3>
              <p className="text-slate">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <section aria-labelledby="people" className="on-dark section-y bg-teal text-white">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_760px] lg:gap-20">
        <h2 id="people" className="t-h2 lg:sticky lg:top-28 lg:self-start">For you</h2>
        <ol className="border-b border-white/20">
          {waterRules.map((r) => (
            <li key={r.title} className="grid gap-2 border-t border-white/20 py-7 md:grid-cols-[240px_1fr] md:gap-8">
              <h3 className="t-h4">{r.title}</h3>
              <p className="text-lagoon">{r.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
    <section aria-label="First aid" className="section-y">
      <div className="wrap grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col gap-5 rounded-photo bg-white p-6 md:p-10">
          <h2 className="t-h2-sm">On every boat</h2>
          <Checklist items={onBoard} />
        </div>
        <div className="flex flex-col gap-4 rounded-photo bg-white p-6 md:p-10">
          <h2 className="t-h2-sm">If something happens</h2>
          <p className="text-slate">Small reef cuts are washed on the boat with clean water and soap and then covered. Anything deep, dirty or on the face goes to a clinic in General Luna.</p>
          <p className="text-slate">For serious injuries the island's main hospital is the Siargao Island Medical Center in Dapa. Some cases are taken to the mainland or to Cebu, which is why we ask for travel insurance that covers it.</p>
          <p className="t-small mt-auto pt-3 font-medium">
            General information, not medical advice. In an emergency in the Philippines, call 911.
          </p>
        </div>
      </div>
    </section>
    <CallBand title="Good questions are welcome." text="Bad knee, new glasses, deep respect for jellyfish? Tell us before you come and we plan around it." to="/contact" action="Ask us first" />
  </>
);
