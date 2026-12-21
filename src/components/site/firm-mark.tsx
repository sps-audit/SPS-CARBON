"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { SAFEPERFORM_MARK as mark } from "@/lib/safeperform-mark";

const order = (n: number) => ({ "--n": n }) as CSSProperties;

/**
 * The firm's mark, alone on the page. Seen once, it grows as it is drawn: the ground lines open,
 * the hands rise, the tree grows from them, the stars light up outwards and the name follows its arc.
 */
export function FirmMark() {
  const root = useRef<SVGSVGElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const logo = root.current;
    if (!logo) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        watcher.disconnect();
      },
      { threshold: 0.35 },
    );
    watcher.observe(logo);
    return () => watcher.disconnect();
  }, []);

  return (
    <svg
      ref={root}
      className={`firm-mark ${seen ? "is-seen" : ""}`}
      viewBox={mark.viewBox}
      fillRule="evenodd"
      role="img"
      aria-labelledby="firm-mark-name"
    >
      <title id="firm-mark-name">Safe Perform Solutions</title>
      <g className="mark-bars" fill="#fccc09">
        {mark.bars.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <path className="mark-hands" d={mark.hands} fill="#bd4201" />
      <path className="mark-branches" d={mark.branches} fill="#0c9209" />
      <g className="mark-stars" fill="#fccc09">
        {mark.stars.map((d, i) => (
          <path key={i} d={d} style={order(i)} />
        ))}
      </g>
      <g className="mark-name" fill="#063192">
        {mark.letters.map((d, i) => (
          <path key={i} d={d} style={order(i)} />
        ))}
      </g>
    </svg>
  );
}
