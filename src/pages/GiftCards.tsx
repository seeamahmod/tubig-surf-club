import { useState, type FormEvent } from "react";
import { Choices, FormResult, TextArea, TextField } from "../components/Field";
import { Logo } from "../components/Logo";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, ConceptNote } from "../components/ui";
import type { PhotoName } from "../data/photos";
import { programBySlug } from "../data/programs";
import { money } from "../lib/currency";
import { checkName, clean, focusFirstError, type Errors } from "../lib/validate";

const gifts = ["single-lesson", "learn-to-surf", "wahine-week", "surf-and-stay"].map((slug) => programBySlug(slug)!);
const looks: readonly { value: PhotoName; label: string }[] = [
  { value: "gift-board", label: "Board" },
  { value: "break-daku", label: "Island" },
  { value: "coconut", label: "Coconut" },
];

type Values = { to: string; from: string; message: string };
const empty: Values = { to: "", from: "", message: "" };

export function GiftCardsPage() {
  const [gift, setGift] = useState(gifts[1].slug);
  const [look, setLook] = useState<PhotoName>("gift-board");
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<Values>>({});
  const [done, setDone] = useState(false);
  const program = programBySlug(gift)!;
  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = clean<Values>({ to: values.to.trim() ? undefined : "Who is it for?", from: checkName(values.from) });
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(e.currentTarget);
    setDone(true);
  };

  return (
    <>
      <PageHead label="Gift cards" title="Give someone a Tuesday morning in the sea." lead="Choose a program and a picture, write a line, and see the card at once. This is a demo, so there is no payment." />
      <section aria-label="Make a gift card" className="pt-12 pb-18 md:pb-24 lg:pt-16 lg:pb-30">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_600px] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-photo bg-white shadow-[0_16px_40px_rgb(5_33_56/.1)]">
              <div className="relative aspect-[16/9] bg-mist">
                <Photo name={look} alt="" sizes="(width >= 1024px) 640px, 92vw" className={look === "gift-board" ? "object-[50%_42%]" : ""} />
              </div>
              <div className="flex flex-col gap-5 p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="t-small text-slate">For {values.to.trim() || "your favourite person"}</p>
                    <p className="t-row mt-1">{program.name}</p>
                  </div>
                  <p className="t-number">{money(program.price)}</p>
                </div>
                <p className="min-h-12 break-words text-slate">{values.message.trim() || "Your message appears here."}</p>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                  <Logo className="text-[16px]" />
                  <p className="t-small text-slate">From {values.from.trim() || "you"}</p>
                </div>
              </div>
            </div>
            <ConceptNote className="mt-6">Sample card without any value. It cannot be bought or used.</ConceptNote>
          </div>

          <div className="rounded-photo bg-white p-6 md:p-10">
            {done ? (
              <FormResult
                title={`The card for ${values.to.trim()} is ready.`}
                resetLabel="Make another card"
                onReset={() => {
                  setDone(false);
                  setValues(empty);
                }}
              >
                <p>
                  {program.name}, {money(program.price)}, from {values.from.trim()}. In a real shop you would now pay and get it as a file to print or send.
                </p>
              </FormResult>
            ) : (
              <form noValidate onSubmit={submit} className="flex flex-col gap-7">
                <Choices label="Program" value={gift} onChange={setGift} options={gifts.map((g) => ({ value: g.slug, label: g.name }))} />
                <Choices label="Picture" value={look} onChange={(v) => setLook(v as PhotoName)} options={looks} />
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField label="Who is it for?" value={values.to} onChange={set("to")} error={errors.to} maxLength={40} autoComplete="off" />
                  <TextField label="Your name" value={values.from} onChange={set("from")} error={errors.from} maxLength={40} autoComplete="name" />
                </div>
                <TextArea label="Message" hint={`${140 - values.message.length} characters left`} value={values.message} onChange={set("message")} maxLength={140} placeholder="Bring sun cream. I mean it." />
                <Button type="submit" tone="coral" className="self-start">
                  Finish the card
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
