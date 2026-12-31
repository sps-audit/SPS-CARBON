"use client";

import { useEffect, useRef, useState } from "react";
import { onScrollFrame, requestScrollFrame, trackBox } from "../scroll-store";
import { Haze } from "../nature/haze";
import { SYMBOL_PATH } from "@/lib/symbol";
import { steps } from "@/lib/home";
import { Sheet } from "./sheet";

/* The middle line of the symbol, drawn wide and cut by the symbol itself: the logo completes as the visitor advances. */
const SPINE = "M102 66 V43.5 L64 20.5 L25.5 42.5 V85.5 L64 107.5 L103 89.5 V70";

const LEAD = 0.2; // of the screen height: the steps come up while the glass turns white (--lead in parts.css)

/** The platform in four steps: the words on the page, the sheet on the living field. */
export function Brief() {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<SVGPathElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const section = root.current;
    const path = ring.current;
    if (!section || !path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      path.style.strokeDashoffset = "0";
      setStep(2);
      return;
    }
    const where = trackBox(section);
    const stop = onScrollFrame((y, vh) => {
      // Held back for the first third: by then the green is gone and the words read on white.
      const seen = Math.min(1, Math.max(0, ((y - where.top) / (vh * LEAD) - 0.35) / 0.65));
      section.style.setProperty("--seen", seen.toFixed(3));
      section.dataset.seen = String(seen > 0.5);
      const length = where.height - vh;
      if (length < vh) return;
      const p = Math.min(1, Math.max(0, (y - where.top) / length));
      // Each quarter of the symbol is one step; the last one is complete a little before the end.
      path.style.strokeDashoffset = (1 - Math.min(1, 0.06 + p * 1.02)).toFixed(4);
      setStep(Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999)));
    });
    requestScrollFrame();
    return () => {
      stop();
      where.stop();
    };
  }, []);

  function go(index: number) {
    const section = root.current;
    if (!section) return;
    const length = section.offsetHeight - window.innerHeight;
    if (length < window.innerHeight) return setStep(index);
    window.scrollTo({ top: section.offsetTop + (length * (index + 0.5)) / steps.length });
  }

  return (
    <section className="brief" id="plateforme" ref={root} aria-labelledby="brief-title">
      <h2 className="sr-only" id="brief-title">
        La plateforme en quatre étapes
      </h2>
      <div className="brief-stage">
        <div className="brief-text">
          <svg className="brief-ring" viewBox="6 0 116 128" aria-hidden="true">
            <clipPath id="symbol-cut">
              <path d={SYMBOL_PATH} />
            </clipPath>
            <path d={SYMBOL_PATH} className="brief-ring-ground" />
            <path ref={ring} d={SPINE} className="brief-ring-line" clipPath="url(#symbol-cut)" pathLength="1" />
          </svg>
          <ol className="brief-steps">
            {steps.map((item, index) => (
              <li key={item.title} data-on={index === step} data-stage={item.stage}>
                <h3>
                  <button type="button" onClick={() => go(index)} aria-current={index === step ? "step" : undefined}>
                    {item.title}
                  </button>
                </h3>
                <div className="brief-more">
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="brief-frame">
          <Haze />
          <Sheet step={step} />
        </div>
      </div>
    </section>
  );
}
