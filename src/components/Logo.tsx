import { Link } from "react-router-dom";

export const Logo = ({ className = "" }: { className?: string }) => (
  <Link to="/" className={`flex shrink-0 items-center gap-2.5 text-[20px] leading-[1.2] font-semibold tracking-[-0.01em] whitespace-nowrap ${className}`}>
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="18" className="fill-teal" />
      <path d="M12 20c2-2.5 4-2.5 6 0s4 2.5 6 0M12 16c2-2.5 4-2.5 6 0s4 2.5 6 0" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    Tubig Surf Club
  </Link>
);
