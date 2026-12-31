import { offers } from "@/lib/home";
import { HEXAGON_PATH, SYMBOL_PATH } from "@/lib/symbol";

/** The symbol alone, in the ink of its text. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="6 0 116 128" aria-hidden="true" focusable="false">
      <path d={SYMBOL_PATH} fill="currentColor" />
    </svg>
  );
}

/** Three hexagons, one inside the other: an offer lights as many as it holds, each in the colour of its own offer. */
export function Rings({ count }: { count: 1 | 2 | 3 }) {
  return (
    <svg className="rings" viewBox="4 -2 120 132" aria-hidden="true" focusable="false">
      {[0.42, 0.71, 1].map((scale, i) => (
        <g key={scale} className={i < count ? (i === count - 1 ? "is-new" : "is-on") : "is-off"} data-offer={offers[i].id} style={{ ["--n" as string]: i }}>
          <path d={HEXAGON_PATH} transform={`translate(64 64) scale(${scale}) translate(-64 -64)`} vectorEffect="non-scaling-stroke" />
        </g>
      ))}
    </svg>
  );
}
