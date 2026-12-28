import { Photo } from "../components/Photo";
import type { PhotoName } from "../data/photos";

const photos: readonly { name: PhotoName; alt: string; tall: boolean }[] = [
  { name: "strip-boat", alt: "Three students sit on the edge of a bangka with their feet in the water", tall: true },
  { name: "strip-spray", alt: "Surfer kicks spray off the top of a wave", tall: false },
  { name: "strip-highfive", alt: "Coach and student high five in the water", tall: true },
  { name: "strip-sunset", alt: "Surfer in a barrel at sunset", tall: false },
  { name: "strip-boards", alt: "Two friends run into the sea with boards under their arms", tall: true },
  { name: "strip-run", alt: "Girl balancing on a soft board with her arms wide", tall: false },
];

/** Student photos that pass by slowly. They stop on hover and focus, and become a normal swipe row when motion is reduced. */
export const Strip = () => (
  <section data-section="07" aria-label="Photos from our students" tabIndex={0} className="strip overflow-hidden pb-18 md:pb-24 lg:pb-30">
    <div className="strip-track flex w-max">
      {[0, 1, 2].map((copy) => (
        <ul key={copy} aria-hidden={copy > 0} className={`flex items-center gap-4 pr-4 md:gap-5 md:pr-5 ${copy ? "strip-copy" : ""}`}>
          {photos.map((p) => (
            <li key={p.name} className={`relative overflow-hidden rounded-card bg-mist ${p.tall ? "h-[330px] w-[220px] md:h-[420px] md:w-[280px]" : "h-[281px] w-[250px] md:h-[360px] md:w-[320px]"}`}>
              <Photo name={p.name} alt={copy ? "" : p.alt} sizes="320px" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);
