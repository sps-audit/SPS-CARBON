"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { Plate, Bezel } from "./plate";
import { Screen } from "./screen";
import { plateModules, showcaseLabel, plateEdge } from "@/lib/plates";

/*
 * Home, the five modules: on the left, a squared sheet with one keycap per
 * module (1 to 5) and the question the module answers; on the right, the
 * module's plate, its image chosen for its character, holding the module's
 * real 4K screen under the glass bezel (v12, 30 Nov 2026: the CEO asked for
 * real images instead of drawn fragments; screens in src/lib/screens.ts).
 *
 * A real tablist: arrows, Home and End move between the keycaps, and the
 * digits 1 to 5 select a module while the focus is on the keycaps. No key is
 * listened to anywhere else on the page.
 */

export function PlateShowcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const m = plateModules[active];
  const count = plateModules.length;

  const go = (n: number) => {
    const next = (n + count) % count;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const digit = Number.parseInt(event.key, 10);
    if (digit >= 1 && digit <= count) {
      event.preventDefault();
      go(digit - 1);
      return;
    }
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: count - 1 };
    if (event.key in moves) {
      event.preventDefault();
      go(moves[event.key]);
    }
  };

  return (
    <div className="showcase" data-reveal="rise">
      <div className="showcase-sheet">
        <div className="showcase-keys" role="tablist" aria-label={showcaseLabel} aria-orientation="horizontal" onKeyDown={onKey}>
          {plateModules.map((mod, n) => (
            <button
              key={mod.id}
              ref={(el) => {
                tabs.current[n] = el;
              }}
              type="button"
              role="tab"
              id={`module-tab-${mod.id}`}
              aria-selected={n === active}
              aria-controls="module-panel"
              tabIndex={n === active ? 0 : -1}
              className="key"
              onClick={() => setActive(n)}
            >
              <kbd>{n + 1}</kbd>
              <span>{mod.verb}</span>
            </button>
          ))}
        </div>
        <div className="showcase-caption" key={m.id}>
          <p className="showcase-count" aria-hidden="true">
            {String(active + 1).padStart(2, "0")} <span>/ {String(count).padStart(2, "0")}</span>
          </p>
          <h3 className="t-h3">{m.title}</h3>
          <p>{m.text}</p>
          <Link href={m.link.href} className="link">
            {m.link.label}
          </Link>
        </div>
      </div>
      <div className="showcase-stage" role="tabpanel" id="module-panel" aria-labelledby={`module-tab-${m.id}`}>
        <Plate
          key={m.id}
          ambiance={m.ambiance}
          sizes="(max-width: 1000px) 100vw, 820px"
          number={active + 1}
          demo
          demoLabel={plateEdge.demoCase}
          grid={m.grid}
          night={m.night}
          className={`showcase-plate is-${m.id}`}
        >
          <Bezel className="showcase-screen capture-bezel">
            <Screen id={m.screen} sizes="(max-width: 1000px) 92vw, 760px" />
          </Bezel>
        </Plate>
      </div>
    </div>
  );
}
