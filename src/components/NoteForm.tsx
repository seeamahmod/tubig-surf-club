import { useId, useRef, useState, type FormEvent } from "react";
import { checkEmail } from "../lib/validate";
import { Button } from "./ui";

/** One field and an answer on the page. Nothing is sent. */
export function NoteForm() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const problem = checkEmail(email);
    setError(problem);
    if (problem) return input.current?.focus();
    setDone(true);
  };

  return (
    <form noValidate onSubmit={submit} className="relative">
      <div className="flex flex-col gap-2 sm:h-16 sm:flex-row sm:rounded-full sm:bg-white sm:p-1.5 sm:pl-6">
        <label htmlFor={id} className="sr-only">
          Your email address
        </label>
        <input
          ref={input}
          id={id}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(undefined);
            setDone(false);
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-note`}
          className="min-w-0 grow bg-transparent text-navy outline-none placeholder:text-slate placeholder:opacity-100 max-sm:h-13 max-sm:rounded-full max-sm:bg-white max-sm:px-6"
        />
        <Button type="submit" className="max-sm:justify-between">
          Get the note
        </Button>
      </div>
      <p id={`${id}-note`} role="status" className="t-small mt-2.5 font-medium text-navy empty:hidden sm:absolute sm:top-full sm:left-6">
        {error ?? (done ? "Looks good. Demo form: nothing was sent." : "")}
      </p>
    </form>
  );
}
