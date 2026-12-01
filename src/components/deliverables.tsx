"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Screen } from "./screen";
import { screens, type ScreenId } from "@/lib/screens";

/*
 * Solutions, "Ce que vous recevez" (v14, 1 Dec 2026): the four documents as a
 * ledger on the left; the one chosen shows its real screen in the platform on
 * the right (demonstration data). Replaces the fan of drawn documents.
 * A real tablist: arrows, Home and End move between the documents.
 */
const docs: { name: string; text: string; screen: ScreenId }[] = [
  {
    name: "Rapport de bilan carbone",
    text: "Synthèse pour la direction, résultats par scope, par site et par source, avec la part estimée clairement indiquée.",
    screen: "rapport-iso",
  },
  {
    name: "Annexe méthodologique",
    text: "Périmètre, facteurs d’émission, sources, versions, hypothèses et limites : tout ce qu’un vérificateur demandera.",
    screen: "facteurs-emission",
  },
  {
    name: "Plan de réduction",
    text: "Les actions prioritaires, leurs responsables, leurs échéances et l’effet attendu, à suivre d’une année sur l’autre.",
    screen: "plan-reduction",
  },
  {
    name: "Fiche produit MACF",
    text: "Pour les exportateurs concernés : données de production et émissions intrinsèques à transmettre au client européen.",
    screen: "macf-cbam",
  },
];

export function Deliverables() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const doc = docs[active];

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const last = docs.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : event.key === "ArrowUp" || event.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="deliv">
      <div className="deliv-list" role="tablist" aria-label="Les documents remis" aria-orientation="vertical" onKeyDown={onKey}>
        {docs.map((item, n) => (
          <button
            key={item.name}
            ref={(element) => {
              tabs.current[n] = element;
            }}
            type="button"
            role="tab"
            id={`deliv-tab-${n}`}
            aria-selected={active === n}
            aria-controls="deliv-panel"
            tabIndex={active === n ? 0 : -1}
            className="deliv-item"
            onClick={() => setActive(n)}
          >
            <span className="deliv-n" aria-hidden="true">
              {String(n + 1).padStart(2, "0")}
            </span>
            <strong>{item.name}</strong>
            <span>{item.text}</span>
          </button>
        ))}
      </div>
      <figure className="deliv-figure" role="tabpanel" id="deliv-panel" aria-labelledby={`deliv-tab-${active}`}>
        <div className="deliv-frame" key={doc.screen}>
          <Screen id={doc.screen} sizes="(max-width: 1000px) 100vw, 720px" />
        </div>
        <figcaption>
          {screens[doc.screen].label} · capture de la plateforme, entreprise fictive de la démonstration
        </figcaption>
      </figure>
    </div>
  );
}
