export type Plan = { slug: string; name: string; price: number; length: string; popular?: boolean };

export const plans: readonly Plan[] = [
  { slug: "single-lesson", name: "Single lesson", price: 2400, length: "2 hours" },
  { slug: "learn-to-surf", name: "Learn to Surf", price: 7900, length: "3 days", popular: true },
  { slug: "surf-and-stay", name: "Surf + Stay", price: 21500, length: "7 nights" },
];

/** One value per plan: true is a tick, false is not included. */
export const planRows: readonly { label: string; values: readonly (boolean | string)[] }[] = [
  { label: "Board, rash guard, booties", values: [true, true, true] },
  { label: "Boat to the break", values: [true, true, true] },
  { label: "Coach to surfer ratio", values: ["1:3", "1:3", "1:2"] },
  { label: "Video review", values: [false, true, true] },
  { label: "Room by the beach", values: [false, false, true] },
  { label: "Breakfast every day", values: [false, false, true] },
];

export const DEPOSIT = 1000;

export const extras: readonly { name: string; note: string; price: number }[] = [
  { name: "Board hire", note: "Per day, any board on the rack", price: 500 },
  { name: "Extra video review", note: "30 minutes with Ramil", price: 800 },
  { name: "Airport van", note: "One way, whole van, up to 6 people", price: 2200 },
  { name: "Private coach", note: "On top of any lesson, per session", price: 1600 },
];
