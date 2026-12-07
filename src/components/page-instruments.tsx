import type { ReactNode } from "react";
import { CoastMap } from "./coast-map";
import { Bezel } from "./plate";

/*
 * The fragment at the head of the firm's page (its map), held by the
 * double-rim bezel on the page's plate (page-head.tsx). The platform,
 * solutions and method pages show a screen drawn as a ledger there instead.
 * Decorative (aria-hidden): every fact it shows is also in the page text.
 */

export type InstrumentName =
  | "plateforme"
  | "solutions"
  | "methodologie"
  | "cabinet"
  | "offres"
  | "contact";

function Frame({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <Bezel className={`pi ${className}`}>
      <p className="pf-kicker pi-head">{title}</p>
      <div className="pi-body">{children}</div>
    </Bezel>
  );
}

function Cabinet() {
  return (
    <Frame title="SAFEPERFORM SOLUTIONS" className="pi-map">
      <CoastMap mode="load" />
    </Frame>
  );
}

/* Pages whose header shows a drawn screen (src/lib/screen-ledgers.ts) have no fragment here. */
const instruments: Partial<Record<InstrumentName, () => ReactNode>> = {
  cabinet: Cabinet,
};

export function PageInstrument({ name }: { name: InstrumentName }) {
  const Instrument = instruments[name];
  if (!Instrument) return null;
  return (
    <div className="page-instrument" aria-hidden="true">
      <Instrument />
    </div>
  );
}
