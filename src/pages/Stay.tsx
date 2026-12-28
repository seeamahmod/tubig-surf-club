import { CurrencyToggle } from "../components/PlanTable";
import { PageHead } from "../components/PageHead";
import { Photo, WholePhoto } from "../components/Photo";
import { ButtonLink, Checklist, Chip, ConceptNote } from "../components/ui";
import { rooms } from "../data/rooms";
import { money, useCurrency } from "../lib/currency";

const days = [
  { time: "05:45", text: "Coffee is ready. Lorna has already looked at the sea." },
  { time: "06:15", text: "Boat. Your wet things from yesterday are dry, because she thought of that too." },
  { time: "10:00", text: "Breakfast on the porch: garlic rice, eggs, mango, and everybody's best wave." },
  { time: "14:00", text: "Hammock, lagoon, or a scooter north. Nobody checks." },
  { time: "18:00", text: "Sunset, video review, and a list of places for dinner." },
];

export function StayPage() {
  const { currency } = useCurrency();
  return (
    <>
      <div className="wrap grid gap-10 pt-10 lg:grid-cols-[1fr_700px] lg:items-end lg:gap-16 lg:pt-14">
        <PageHead label="Stay" title="A surf house a few steps from the pier." lead="Nine rooms of four kinds, one long porch, and a garden full of drying rash guards." className="px-0! pt-0! lg:pt-0!" />
        <WholePhoto name="house-porch" alt="Wooden porch with chairs and plants, open to a white beach" sizes="(width >= 1024px) 700px, 92vw" priority />
      </div>

      <section aria-labelledby="rooms" className="section-y">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-4">
              <h2 id="rooms" className="t-h2">Four kinds of room</h2>
              <p className="t-lead max-w-[600px] text-slate">Take the room alone, or with seven nights of Surf + Stay: five coached mornings, breakfast and video.</p>
            </div>
            <CurrencyToggle />
          </div>
          <ul className="grid gap-5 lg:grid-cols-2">
            {rooms.map((r) => (
              <li key={r.slug} id={r.slug} className="grid overflow-hidden rounded-photo bg-white sm:grid-cols-[2fr_3fr]">
                <div className="relative min-h-[280px] bg-mist max-sm:aspect-[4/3]">
                  <Photo name={r.photo} alt={r.alt} sizes="(width >= 1024px) 260px, (width >= 640px) 40vw, 92vw" className={r.slug === "sea" ? "object-[85%_50%]" : "object-[50%_75%]"} />
                </div>
                <div className="flex flex-col gap-4 p-6 lg:p-7">
                  <div className="flex flex-col gap-2">
                    <h3 className="t-h4">{r.name}</h3>
                    <p className="flex flex-wrap gap-2">
                      <Chip>{r.sleeps}</Chip>
                      <Chip>{r.beds}</Chip>
                    </p>
                  </div>
                  <p className="text-slate">{r.text}</p>
                  <Checklist items={r.has} />
                  <dl className="mt-auto grid gap-2 border-t border-line pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="t-small text-slate">Room only, per night</dt>
                      <dd className="font-semibold">{money(r.night, currency)}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="t-small text-slate">Surf + Stay, per person{r.slug === "loft" ? ", 3 or more" : ""}</dt>
                      <dd className="text-[20px] font-semibold tracking-[-0.01em]">{money(r.week, currency)}</dd>
                    </div>
                  </dl>
                  <ButtonLink to={`/book?program=surf-and-stay&room=${r.slug}`} tone="outline" className="justify-between self-start">
                    Choose {r.name}
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ul>
          <ConceptNote>The house, its rooms and prices are examples on a concept website. No room can be booked here.</ConceptNote>
        </div>
      </section>

      <section aria-labelledby="day" className="section-y bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="grid grid-cols-2 items-start gap-5">
            <WholePhoto name="house-path" alt="White garden path between large green leaves, leading to the sea" sizes="(width >= 1024px) 310px, 45vw" />
            <WholePhoto name="breakfast" alt="Breakfast table in the sun with fried eggs, coffee and fruit" sizes="(width >= 1024px) 310px, 45vw" className="mt-16" />
          </div>
          <div>
            <h2 id="day" className="t-h2-sm mb-8">One day at the house</h2>
            <ol className="border-b border-line">
              {days.map((d) => (
                <li key={d.time} className="grid grid-cols-[72px_1fr] gap-4 border-t border-line py-5">
                  <span className="font-semibold text-teal tabular-nums">{d.time}</span>
                  <span className="text-slate">{d.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
