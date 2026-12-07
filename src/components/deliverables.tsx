"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ScreenLedger } from "./screen-ledger";
import { ledgerCaption, type LedgerId } from "@/lib/screen-ledgers";

/*
 * Solutions, "Ce que vous recevez" (v14, 1 Dec 2026): the four documents as a
 * ledger on the left; the one chosen shows its contents on the right, drawn
 * as a ledger (no fictitious data since 7 Dec 2026).
 * A real tablist: arrows, Home and End move between the documents.
 */
const docs: { name: string; text: string; ledger: LedgerId }[] = [
  {
    name: "Rapport de bilan carbone",
    text: "Synthèse pour la direction, résultats par scope, par site et par source, avec la part estimée clairement indiquée.",
    ledger: "rapport",
  },
  {
    name: "Annexe méthodologique",
    text: "Périmètre, facteurs d’émission, sources, versions, hypothèses et limites : tout ce qu’un vérificateur demandera.",
    ledger: "annexe",
  },
  {
    name: "Plan de réduction",
    text: "Les actions prioritaires, leurs responsables, leurs échéances et l’effet attendu, à suivre d’une année sur l’autre.",
    ledger: "plan-document",
  },
  {
    name: "Fiche produit MACF",
    text: "Pour les exportateurs concernés : données de production et émissions intrinsèques à transmettre au client européen.",
    ledger: "fiche-macf",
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
        <ScreenLedger key={doc.ledger} id={doc.ledger} />
        <figcaption>{ledgerCaption(doc.ledger)}</figcaption>
      </figure>
    </div>
  );
}
