import { Link } from "react-router-dom";
import { contact, footerColumns } from "../data/nav";
import { useLenis } from "../lib/motion";
import { ArrowUpIcon } from "./icons";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const lenis = useLenis();
  const toTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo(0, 0);
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <footer data-section="12" className="flex flex-col gap-16 border-t border-line bg-foam pt-16 lg:pt-20">
      <div className="wrap flex flex-col justify-between gap-12 lg:flex-row">
        <address className="flex flex-col items-start gap-3 not-italic">
          <p className="t-small font-medium text-slate">Find us on the pier</p>
          <Link to="/contact" className="t-row text-[clamp(1.75rem,8.6vw,2.5rem)] transition-colors duration-300 hover:text-teal">
            {contact.email}
          </Link>
          <Link to="/contact" className="t-row text-[clamp(1.75rem,8.6vw,2.5rem)] text-teal transition-colors duration-300 hover:text-navy">
            {contact.phone}
          </Link>
          <p className="text-slate">{contact.address}</p>
        </address>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:flex lg:gap-20">
          {footerColumns.map((c) => (
            <div key={c.title} className="flex flex-col gap-3.5">
              <h2 className="t-small font-medium text-slate">{c.title}</h2>
              <ul className="flex flex-col gap-3.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="block transition-colors duration-300 hover:text-teal max-lg:py-1">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap t-small flex flex-col items-start justify-between gap-x-8 gap-y-4 text-slate lg:flex-row lg:items-center">
        <p>© 2026 Tubig Surf Club. Respect the reef.</p>
        <p>
          Concept website. Designed and developed by{" "}
          <a href="https://zynexlab.com" target="_blank" rel="noopener noreferrer" className="underline decoration-slate/40 underline-offset-4 hover:text-navy">
            ZynexLab
          </a>
        </p>
        <ul className="flex gap-6">
          <li>
            <Link to="/privacy" className="hover:text-navy max-lg:py-2">Privacy</Link>
          </li>
          <li>
            <Link to="/terms" className="hover:text-navy max-lg:py-2">Terms</Link>
          </li>
        </ul>
        <button type="button" onClick={toTop} className="group flex items-center gap-2.5 font-medium whitespace-nowrap text-navy max-lg:min-h-11">
          Back to top
          <ArrowUpIcon size={14} strokeWidth={1.9} className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-1" />
        </button>
      </div>
      <Wordmark />
    </footer>
  );
}
