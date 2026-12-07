"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Link from "next/link";
import { Focus } from "./focus";
import { Reading } from "./reading";

/*
 * Home hero, "Instrument de précision": the product is the hero. A glass
 * dashboard is read by a scan line as the page opens, then settles flat as the
 * page scrolls (--hp). Three glass cards float above it and drift with the
 * pointer (fine pointers only, never under reduced motion). The reduction goal
 * is a real control: the 2030 index and the curve follow it, and the figure
 * settles like a meter needle. Hovering the chart reads any year.
 * No company and no tonnes (7 Dec 2026, no fictitious data on the site): the
 * trajectory is an index, the reference year counting for 100, so every
 * figure on it is the visitor's own goal and nothing else.
 */

/* The reference year counts for 100; the curve goes from there to the 2030 goal. */
const BASE = 100;
const YEARS = [2025, 2026, 2027, 2028, 2029, 2030];

const y = (v: number) => 22 + ((105 - v) / 55) * 176;
const line = (pts: number[][]) => pts.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1].toFixed(1)}`).join(" ");
const XS = [12, 167, 322, 477, 632, 788];

export function HeroInstrument() {
  const [goal, setGoal] = useState(30);
  const [read, setRead] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  // Pointer drift, written to CSS variables (no re-render per frame).
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let nx = 0;
    let ny = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--mx", nx.toFixed(3));
      el.style.setProperty("--my", ny.toFixed(3));
    };
    const onMove = (event: globalThis.PointerEvent) => {
      if (!fine.matches || calm.matches) return;
      nx = (event.clientX / window.innerWidth - 0.5) * 2;
      ny = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const target = BASE - goal;
  const value = (i: number) => BASE + (target - BASE) * Math.pow(i / 5, 1.25);
  const plan = XS.map((x, i) => [x, y(value(i))]);
  const planD = line(plan);
  const progress = { ["--p" as string]: `${((goal / 45) * 100).toFixed(1)}%` } as CSSProperties;

  function onChart(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 800;
    let best = 0;
    XS.forEach((px, i) => {
      if (Math.abs(px - x) < Math.abs(XS[best] - x)) best = i;
    });
    setRead(best);
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* v12: the title set on the left, never centred (the direction's review, 27 Nov 2026). */}
      <div className="wrap hero-head">
        <Focus as="h1" id="hero-title" className="t-display hero-title">
          Votre bilan carbone, enfin pilotable
        </Focus>
        <div className="hero-side">
          <p className="t-lead hero-lead">
            Collecte, contrôle, calcul et plan d’action dans un seul espace, avec un cabinet QHSE et RSE marocain à vos côtés.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-signal" href="/contact">
              Parlons de votre projet
            </Link>
            <Link className="btn btn-quiet" href="/inscription">
              Demander un accès
            </Link>
          </div>
        </div>
        <div
          className="hero-calib"
          role="note"
          aria-label="Référentiels de la méthode : GHG Protocol, ISO 14064-1, MACF / CBAM et loi 09-08."
        >
          <span className="hero-calib-label">Référentiels</span>
          {["GHG Protocol", "ISO 14064-1", "MACF / CBAM", "Loi 09-08"].map((name) => (
            <span key={name} className="hero-calib-item">
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="hero-stage" ref={stage}>
        {/* The dashboard and its cards sit on a calm panel (v13: no photograph). */}
        <div className="hero-backdrop" />
        <div className="hero-deck" aria-hidden="true">
          <div className="hero-deck-glass" data-reveal="scan" style={{ ["--scan-delay" as string]: "380ms" }}>
            <div className="hd-side">
              <p className="hd-org">SPS-CARBON</p>
              <span className="is-on">Tableau de bord</span>
              <span>Saisir mes données</span>
              <span>Contrôle qualité</span>
              <span>Plan de réduction</span>
              <span>Rapports</span>
            </div>
            <div className="hd-main">
              <div className="hd-top">
                <div>
                  <p className="hd-k">Trajectoire 2030, objectif −{goal} %</p>
                  <p className="hd-total readout">
                    <Reading value={target} from={BASE} />
                    <small>en 2030</small>
                  </p>
                </div>
                <span className="hd-chip">Indice, 2025 = 100</span>
              </div>
              <div className="hd-chart-wrap">
                <svg
                  className="hd-chart"
                  viewBox="0 0 800 220"
                  preserveAspectRatio="none"
                  onPointerMove={onChart}
                  onPointerLeave={() => setRead(null)}
                >
                  <defs>
                    <linearGradient id="hdArea" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="#25c691" stopOpacity="0.3" />
                      <stop offset="1" stopColor="#25c691" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path className="hd-grid" d="M0 44 H800 M0 110 H800 M0 176 H800" />
                  <path className="hd-area" d={`${planD} L 788 220 L 12 220 Z`} fill="url(#hdArea)" />
                  <path className="hd-plan" d={planD} />
                  {/* Dots are zero-length round strokes: they stay round in a stretched chart. */}
                  <path className="hd-end" d={`M788 ${plan[5][1].toFixed(1)} l0.001 0`} />
                  <path className="hd-end-core" d={`M788 ${plan[5][1].toFixed(1)} l0.001 0`} />
                  {read !== null && (
                    <g className="hd-cross">
                      <line x1={XS[read]} x2={XS[read]} y1="0" y2="220" />
                      <path className="hd-cross-ring" d={`M${XS[read]} ${plan[read][1].toFixed(1)} l0.001 0`} />
                      <path className="hd-cross-dot" d={`M${XS[read]} ${plan[read][1].toFixed(1)} l0.001 0`} />
                    </g>
                  )}
                </svg>
                {read !== null && (
                  <p
                    className="hd-read"
                    style={{ left: `${(XS[read] / 800) * 100}%`, ["--side" as string]: read > 3 ? "-100%" : "0%" }}
                  >
                    <strong>{YEARS[read]}</strong>
                    <span>Indice : {Math.round(value(read))}</span>
                  </p>
                )}
              </div>
              <div className="hd-years">
                {YEARS.map((year) => (
                  <span key={year}>{year}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hero-float hf-quality" aria-hidden="true">
          <p className="hf-title">
            <i className="hf-dot is-check" />
            Contrôle qualité
          </p>
          <p className="hf-sub">Relevé avant la revue</p>
          <span className="hf-alert">Mois manquant dans une série</span>
          <span className="hf-alert">Hausse inhabituelle à justifier</span>
        </div>

        <div className="hero-float hf-goal">
          <label htmlFor="hero-goal" className="hf-title">
            Objectif de réduction 2030
          </label>
          <p className="hf-value" aria-live="polite">
            <strong className="readout">−{goal} %</strong>
            <span>par rapport à 2025</span>
          </p>
          <input
            id="hero-goal"
            className="range"
            type="range"
            min={0}
            max={45}
            step={1}
            value={goal}
            style={progress}
            onChange={(event) => setGoal(Number(event.target.value))}
            aria-valuetext={`Réduction de ${goal} % en 2030 par rapport à 2025`}
          />
          <p className="hf-foot">Les actions et leur effet se chiffrent avec vous, au cadrage.</p>
        </div>

        <div className="hero-float hf-proof" aria-hidden="true">
          <p className="hf-title">Chaque ligne du bilan</p>
          <p className="hf-eq">
            <span>Quantité</span>
            <b>×</b>
            <span>Facteur</span>
            <b>=</b>
            <strong>tCO₂e</strong>
          </p>
          <p className="hf-sub">Pièce jointe, facteur FM6E v17 avec sa source</p>
        </div>
      </div>
    </section>
  );
}
