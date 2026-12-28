/** A sample tide in metres above chart datum: two highs and two lows a day, about 50 minutes later each day. Not a forecast. */
const CYCLE = 745;
const MIDDLE = 1;
const RANGE = 0.7;

const DAY = 24 * 60;

/** Water height at a minute of the day. The first low of the day is at `low`. */
export const heightAt = (minute: number, low = 360) => MIDDLE - RANGE * Math.cos(((minute - low) / CYCLE) * 2 * Math.PI);

export const isRising = (minute: number, low = 360) => heightAt(minute + 1, low) > heightAt(minute, low);

export const clock = (minute: number) => {
  const m = Math.round(((minute % DAY) + DAY) % DAY);
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

/** Minute of the first low tide on a date (yyyy-mm-dd) in the sample cycle. */
export function firstLow(date: string) {
  const days = Math.round(Date.parse(`${date}T00:00:00Z`) / 86400000);
  return Math.round((days * 50) % CYCLE);
}

export type Range = readonly [number, number];
export const inRange = (height: number, [low, high]: Range) => height >= low - 0.001 && height <= high + 0.001;

/** SVG path of the tide between two minutes, drawn in a box of the given size. */
export function tidePath(from: number, to: number, width: number, height: number, low?: number) {
  const steps = 48;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const minute = from + ((to - from) * i) / steps;
    return `${i ? "L" : "M"}${((width * i) / steps).toFixed(1)} ${tideY(heightAt(minute, low), height).toFixed(1)}`;
  }).join("");
}

/** 0.3 m sits on the bottom edge, 1.7 m on the top edge. */
export const tideY = (metres: number, height: number) => height * (1 - (metres - (MIDDLE - RANGE)) / (2 * RANGE));

/** Start times on a date when the water is coming in, in daylight, for the booking form. */
export function startTimes(date: string) {
  const low = firstLow(date);
  return [-1, 0, 1, 2]
    .map((n) => Math.round((low + 60 + n * CYCLE) / 15) * 15)
    .flatMap((t) => [t, t + 150])
    .filter((t) => t >= 5 * 60 + 45 && t <= 15 * 60 + 30)
    .map((t) => ({ value: clock(t), water: heightAt(t, low) }));
}
