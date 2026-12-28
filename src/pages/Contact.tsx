import { useState, type FormEvent } from "react";
import { FormResult, SelectField, TextArea, TextField } from "../components/Field";
import { InstagramIcon, MusicIcon, RouteIcon, YoutubeIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, ConceptNote } from "../components/ui";
import { coachBySlug } from "../data/coaches";
import { contact } from "../data/nav";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

const topics = ["Which program fits me", "Dates and groups", "Rooms", "Pick up from the airport", "Something else"].map((t) => ({ value: t, label: t }));

const follow = [
  { name: "Instagram", icon: InstagramIcon, text: "Photos from the morning boat, posted while the rice cooks." },
  { name: "YouTube", icon: YoutubeIcon, text: "Ramil's slow motion lessons, five minutes each." },
  { name: "TikTok", icon: MusicIcon, text: "Falls. Mostly falls. With permission." },
  { name: "Strava", icon: RouteIcon, text: "Paddle routes and one very long swim to Daku." },
];

type Values = { name: string; email: string; topic: string; message: string };
const empty: Values = { name: "", email: "", topic: "", message: "" };

export function ContactPage() {
  const jun = coachBySlug("jun");
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<Values>>({});
  const [done, setDone] = useState(false);
  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = clean<Values>({
      name: checkName(values.name),
      email: checkEmail(values.email),
      topic: need(values.topic, "Please choose a topic."),
      message: values.message.trim().length < 10 ? "A sentence or two helps Jun to answer well." : undefined,
    });
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(e.currentTarget);
    setDone(true);
  };

  return (
    <>
      <PageHead label="Contact" title="Ask Jun. He is up before you." lead="He reads messages with his first coffee and answers before the first boat." />
      <section aria-label="Write to us" className="pt-12 pb-18 md:pb-24 lg:pt-16 lg:pb-30">
        <div className="wrap grid gap-5 lg:grid-cols-[520px_1fr]">
          <div className="relative flex flex-col overflow-hidden rounded-photo bg-teal text-white">
            <div className="relative aspect-square bg-mist">
              <Photo name={jun.photo} alt={jun.alt} sizes="(width >= 1024px) 520px, 92vw" priority />
            </div>
            <dl className="flex grow flex-col justify-end gap-5 p-6 md:p-10">
              {[
                ["Write", contact.email],
                ["Call", contact.phone],
                ["Come by", contact.address],
              ].map(([term, value]) => (
                <div key={term}>
                  <dt className="t-small text-lagoon">{term}</dt>
                  <dd className="text-[18px] font-semibold tracking-[-0.01em]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-photo bg-white p-6 md:p-10 lg:p-14">
            {done ? (
              <FormResult
                title={`Thanks, ${values.name.trim().split(" ")[0]}. That is a clear question.`}
                resetLabel="Write another message"
                onReset={() => {
                  setDone(false);
                  setValues(empty);
                }}
              >
                <p>At a real surf school, Jun would answer at {values.email.trim()} before the first boat.</p>
              </FormResult>
            ) : (
              <form noValidate onSubmit={submit} className="flex flex-col gap-6">
                <h2 className="t-h4">Send a message</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField label="Name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="name" />
                  <TextField label="Email" type="email" value={values.email} onChange={set("email")} error={errors.email} autoComplete="email" />
                </div>
                <SelectField label="What is it about?" value={values.topic} onChange={set("topic")} error={errors.topic} options={topics} placeholder="Choose a topic" />
                <TextArea label="Message" value={values.message} onChange={set("message")} error={errors.message} placeholder="I can swim, I have never surfed, and I have four free mornings in May." />
                <Button type="submit" tone="coral" className="self-start">
                  Check my message
                </Button>
                <ConceptNote>Demo form on a concept website. The address and number are examples, please do not use them.</ConceptNote>
              </form>
            )}
          </div>
        </div>
      </section>
      <section id="follow" aria-labelledby="follow-title" className="section-y bg-white">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h2 id="follow-title" className="t-h2">Follow the club</h2>
            <p className="t-lead max-w-[600px] text-slate">What we would post, and where. The club is a concept, so these channels do not exist yet.</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {follow.map((f) => (
              <li key={f.name} className="flex flex-col gap-4 rounded-card bg-foam p-6">
                <f.icon size={22} className="text-teal" />
                <h3 className="t-h4 mt-4">{f.name}</h3>
                <p className="text-slate">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
