import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { Choices, FormResult, SelectField, Stepper, TextField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { Button, ConceptNote, PlainButton } from "../components/ui";
import { longDate } from "../data/journal";
import { DEPOSIT } from "../data/pricing";
import { programBySlug, programs } from "../data/programs";
import { rooms } from "../data/rooms";
import { money } from "../lib/currency";
import { startTimes } from "../lib/tide";
import { useBookingDates } from "../lib/useToday";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

type Values = { program: string; room: string; date: string; time: string; level: string; name: string; email: string };
const empty: Values = { program: "", room: "garden", date: "", time: "", level: "", name: "", email: "" };

const levels = [
  { value: "first", label: "First time" },
  { value: "white", label: "White water" },
  { value: "green", label: "Green waves" },
  { value: "reef", label: "Reef breaks" },
];

/** Lowest level for programs that are not for everyone. */
const minimum: Record<string, number> = { "reef-progression": 1, "dawn-boat-trip": 2, "longboard-days": 2, "cloud-9-barrel-clinic": 3 };

const steps = ["Program", "Day and tide", "You"];

export function BookPage() {
  const { search } = useLocation();
  const { min, max } = useBookingDates();
  const form = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(empty);
  const [surfers, setSurfers] = useState(1);
  const [errors, setErrors] = useState<Errors<Values>>({});
  const [done, setDone] = useState(false);

  // Links such as /book?program=wahine-week choose for you. Read after mount, because the built page knows no query.
  useEffect(() => {
    const query = new URLSearchParams(search);
    const program = programBySlug(query.get("program") ?? "")?.slug;
    const room = rooms.find((r) => r.slug === query.get("room"))?.slug;
    setValues((v) => ({ ...v, program: program ?? v.program, room: room ?? v.room }));
  }, [search]);

  const program = programBySlug(values.program);
  const stay = values.program === "surf-and-stay";
  const room = rooms.find((r) => r.slug === values.room)!;
  const dateOk = Boolean(min) && values.date >= min && values.date <= max;
  const times = dateOk ? startTimes(values.date) : [];
  const each = program ? (stay ? room.week : program.price) : 0;

  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value, ...(key === "date" && { time: "" }) }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const check = (): Errors<Values> => {
    if (step === 0) return clean<Values>({ program: need(values.program, "Please choose a program."), room: stay && room.slug === "loft" && surfers < 3 ? "The Family Loft price is for 3 or 4 people. Choose another room or add people." : undefined });
    if (step === 1)
      return clean<Values>({
        date: need(values.date, "Please choose your first day.") ?? (dateOk ? undefined : "Please choose a day from tomorrow, up to one year ahead."),
        time: dateOk ? need(values.time, "Please choose a start time.") : undefined,
      });
    const level = levels.findIndex((l) => l.value === values.level);
    return clean<Values>({
      level: need(values.level, "Please tell us your level.") ?? (level < (minimum[values.program] ?? 0) ? `${program!.name} needs more experience. ${program!.before} Go back and choose Learn to Surf or a single lesson.` : undefined),
      name: checkName(values.name),
      email: checkEmail(values.email),
    });
  };

  const go = (to: number) => {
    setStep(to);
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[data-step-title]")?.focus());
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = check();
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(form.current);
    if (step < 2) go(step + 1);
    else setDone(true);
  };

  const rows: [string, string][] = [
    ["Program", program?.name ?? "Not chosen yet"],
    ...(stay ? ([["Room", room.name]] as [string, string][]) : []),
    ["First day", dateOk ? longDate(values.date) : "Not chosen yet"],
    ["Start", values.time || "Follows the tide"],
    ["Surfers", String(surfers)],
  ];

  return (
    <>
      <PageHead label="Book a lesson" title="Pick a program. The tide picks the time." />
      <section aria-label="Booking" className="pt-10 pb-18 md:pb-24 lg:pt-14 lg:pb-30">
        <div className="wrap grid gap-5 lg:grid-cols-[1fr_440px] lg:items-start">
          <div className="rounded-photo bg-white p-6 md:p-10 lg:p-14">
            {done && program ? (
              <FormResult
                title={`See you on the pier, ${values.name.trim().split(" ")[0]}.`}
                resetLabel="Start again"
                onReset={() => {
                  setDone(false);
                  setStep(0);
                  setSurfers(1);
                  setValues(empty);
                }}
              >
                <p>
                  {program.name} for {surfers}, from {longDate(values.date)} at {values.time}. In real life we would now hold {surfers === 1 ? "one spot" : `${surfers} spots`} and ask for the {money(DEPOSIT * surfers)} deposit.
                </p>
              </FormResult>
            ) : (
              <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-8">
                <ol aria-label="Steps" className="flex gap-2">
                  {steps.map((s, i) => (
                    <li key={s} aria-current={i === step ? "step" : undefined} className={`t-small flex grow flex-col gap-2 font-medium ${i <= step ? "text-teal" : "text-slate"}`}>
                      <span className={`h-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-teal" : "bg-line"}`} />
                      {s}
                    </li>
                  ))}
                </ol>
                <h2 data-step-title tabIndex={-1} className="t-h4 outline-none">
                  {["What would you like to do?", "When do you want to start?", "Who is coming?"][step]}
                </h2>

                {step === 0 && (
                  <>
                    <SelectField label="Program" value={values.program} onChange={set("program")} error={errors.program} placeholder="Choose a program" options={programs.map((p) => ({ value: p.slug, label: `${p.name}, ${p.length}` }))} hint={program?.before} />
                    {stay && <Choices label="Room" value={values.room} onChange={set("room")} error={errors.room} options={rooms.map((r) => ({ value: r.slug, label: r.name }))} hint={`${money(room.week)} per person for 7 nights`} />}
                    <Stepper
                      label="Surfers"
                      value={surfers}
                      min={1}
                      max={6}
                      onChange={(n) => {
                        setSurfers(n);
                        setErrors({});
                      }}
                    />
                  </>
                )}

                {step === 1 && (
                  <>
                    <TextField label="First day" type="date" min={min || undefined} max={max || undefined} value={values.date} onChange={set("date")} error={errors.date} className="sm:max-w-[280px]" />
                    {dateOk && (
                      <Choices label="Start at the pier" value={values.time} onChange={set("time")} error={errors.time} options={times.map((t) => ({ value: t.value, label: `${t.value} · ${t.water.toFixed(1)} m` }))} hint="Times with rising water on our sample tide. Your coach confirms the night before." />
                    )}
                  </>
                )}

                {step === 2 && (
                  <>
                    <Choices label="Your level" value={values.level} onChange={set("level")} error={errors.level} options={levels} hint={surfers > 1 ? "Choose the level of the least experienced surfer." : undefined} />
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField label="Name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="name" />
                      <TextField label="Email" type="email" value={values.email} onChange={set("email")} error={errors.email} autoComplete="email" />
                    </div>
                  </>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  {step > 0 && <PlainButton onClick={() => go(step - 1)}>Back</PlainButton>}
                  <Button type="submit" tone={step === 2 ? "coral" : "navy"}>
                    {["Choose a day", "Your details", "Check my booking"][step]}
                  </Button>
                </div>
              </form>
            )}
          </div>

          <aside aria-label="Your booking" className="flex flex-col gap-6 rounded-photo bg-aqua p-6 md:p-10 lg:sticky lg:top-28">
            <h2 className="t-h4">Your booking</h2>
            <dl>
              {rows.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 border-t border-navy/10 py-3">
                  <dt className="text-slate">{term}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 border-t border-navy/10 py-3">
                <dt className="text-slate">Total</dt>
                <dd className="t-number">{money(each * surfers)}</dd>
              </div>
              <div className="flex justify-between gap-4 rounded-tile bg-white px-4 py-3">
                <dt>Deposit to hold it</dt>
                <dd className="font-semibold">{money(DEPOSIT * surfers)}</dd>
              </div>
            </dl>
            <ConceptNote>Demo booking on a concept website. There is no payment, and nothing is reserved.</ConceptNote>
          </aside>
        </div>
      </section>
    </>
  );
}
