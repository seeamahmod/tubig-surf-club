import { useMemo } from "react";
import { clock, heightAt, isRising, tidePath, tideY } from "../lib/tide";

const W = 380;
const H = 44;

/** A slim line of one sample day. The dot is the water right now on that line. */
export function TideGauge({ minute, from = 300, to = 1140, note }: { minute: number; from?: number; to?: number; note: string }) {
  const path = useMemo(() => tidePath(from, to, W, H), [from, to]);
  const height = heightAt(minute);
  const x = ((minute - from) / (to - from)) * W;
  const y = tideY(height, H);
  return (
    <div aria-hidden="true" className="w-full max-w-[380px]">
      <svg viewBox={`-6 -8 ${W + 12} ${H + 16}`} className="block w-full overflow-visible" fill="none">
        <path d={path} className="stroke-mist" strokeWidth="1.5" strokeLinecap="round" />
        <line x1={x} x2={x} y1={y} y2={H + 8} className="stroke-coral" strokeWidth="1.5" />
        <circle cx={x} cy={y} r="5" className="fill-coral" />
      </svg>
      <p className="t-small mt-1 flex justify-between gap-4 text-slate tabular-nums">
        <span>
          <span className="font-medium text-navy">{clock(minute)}</span> · {height.toFixed(1)} m, {isRising(minute) ? "rising" : "falling"}
        </span>
        <span className="text-right">{note}</span>
      </p>
    </div>
  );
}
