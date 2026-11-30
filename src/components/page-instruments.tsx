import type { CSSProperties, ReactNode } from "react";
import { CoastMap } from "./coast-map";
import { Bezel } from "./plate";
import { company } from "@/lib/company";

/*
 * The fragment at the head of the firm and contact pages, held by the
 * double-rim bezel on the page's plate (page-head.tsx). The other inner pages
 * show a real screen of the platform there instead (v12, 30 Nov 2026).
 * Decorative (aria-hidden): every fact it shows is also in the page text.
 */

export type InstrumentName =
  | "plateforme"
  | "solutions"
  | "methodologie"
  | "cabinet"
  | "offres"
  | "contact";

const i = (n: number) => ({ ["--i" as string]: n }) as CSSProperties;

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

function Contact() {
  const steps = company.formKey ? ["Votre besoin", "Vos coordonnées", "Envoi"] : ["Votre besoin", "Vos informations", "Relecture"];
  return (
    <Frame title="Premier échange">
      <ol className="pi-steps">
        {steps.map((step, n) => (
          <li key={step} style={i(n)}>
            <span>{n + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      <p className="pi-note">
        {company.formKey
          ? "Votre demande nous parvient directement, avec une confirmation à l’écran."
          : "Le message est préparé ici, puis envoyé depuis votre messagerie."}
      </p>
    </Frame>
  );
}

/* Pages whose header shows a real screen (src/lib/screens.ts) have no fragment here. */
const instruments: Partial<Record<InstrumentName, () => ReactNode>> = {
  cabinet: Cabinet,
  contact: Contact,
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
