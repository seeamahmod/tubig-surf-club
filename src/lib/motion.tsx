import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "expo.out", duration: 1.2 });

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Layout effect in the browser, nothing on the server. */
export const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Smooth scroll: Lenis runs on the GSAP ticker, so ScrollTrigger and the scroll position never drift apart. */

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({ duration: 1.1, smoothWheel: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* Scroll effects set in the markup. The names follow the hints on the Figma layers.
 *
 *  data-drift="0.7"   the element moves at this share of the scroll speed (hero skyline)
 *  data-parallax      photo drifts a little inside its frame; only for photos with room above every head
 *  data-scale         photo settles from slightly zoomed in to its real size, held at its top edge
 *  data-reveal        fades and rises once
 *  data-stagger       the same for each child, one after another
 *  data-count         number counts up once
 */

const each = (root: HTMLElement, name: string, run: (el: HTMLElement) => void) => root.querySelectorAll<HTMLElement>(`[${name}]`).forEach(run);

function setup(root: HTMLElement) {
  each(root, "data-drift", (el) => {
    gsap.to(el, { y: (1 - Number(el.dataset.drift)) * 110, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 45%", end: "bottom top", scrub: true } });
  });
  each(root, "data-parallax", (frame) => {
    gsap.fromTo(
      frame.querySelectorAll("img"),
      { yPercent: -4, scale: 1.08 },
      { yPercent: 4, scale: 1.08, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });
  each(root, "data-scale", (frame) => {
    gsap.fromTo(
      frame.querySelectorAll("img"),
      { scale: 1.08, transformOrigin: "50% 0%" },
      { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "center center", scrub: true } },
    );
  });
  each(root, "data-reveal", (el) => {
    gsap.from(el, { y: 32, opacity: 0, clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  });
  each(root, "data-stagger", (el) => {
    gsap.from(el.children, { y: 32, opacity: 0, stagger: 0.09, clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
  each(root, "data-count", (el) => {
    const text = el.textContent!;
    const [whole] = text.match(/[\d.]+/)!;
    const decimals = whole.split(".")[1]?.length ?? 0;
    const now = { value: 0 };
    gsap.to(now, {
      value: Number(whole),
      duration: 1.6,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = text.replace(whole, now.value.toFixed(decimals));
      },
    });
  });
}

/** Wires every effect inside `root`, again after each route change. */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useBrowserLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const context = gsap.context(() => setup(root), root);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => context.revert();
  }, [rootRef, key]);
}
