import sizes from "./photo-sizes.json";

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });

export type PhotoName = keyof typeof sizes;

export const photo = (name: PhotoName) => {
  const [width, height] = sizes[name];
  const full = files[`../assets/img/${name}.webp`];
  return { full, small: files[`../assets/img/${name}-640.webp`] ?? full, width, height };
};

/** Photos whose main object sits away from the middle and would be cut by a narrow or low frame. */
export const focus: Partial<Record<PhotoName, string>> = {
  "portrait-mika": "50% 0%",
  "strip-run": "50% 0%",
  "coach-jun": "50% 12%",
  "coach-maricel": "50% 10%",
  "coach-alt2": "50% 5%",
  "coach-nestor": "50% 10%",
  "coach-lorna": "35% 10%",
  "coach-ina": "50% 0%",
  "coach-tala": "50% 25%",
  "coach-dodong": "50% 20%",
  "coach-ramil": "45% 10%",
  "story-daniel": "50% 10%",
  "story-paddle": "52% 30%",
  sunscreen: "50% 0%",
  "tiny-surfer": "50% 100%",
};
