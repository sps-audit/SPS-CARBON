import Link from "next/link";
import type { ReactNode } from "react";
import { PageInstrument, type InstrumentName } from "./page-instruments";
import { SafeperformLogo } from "./safeperform-logo";
import { Plate } from "./plate";
import { ScreenLedger } from "./screen-ledger";
import { ledgerCaption, pageLedgers } from "@/lib/screen-ledgers";

/* The line written under each page's panel, never on it. */
const panelNotes: Record<InstrumentName, string> = {
  plateforme: "Collecte, contrôle et calcul dans un seul espace",
  solutions: "Trois parcours, toujours précédés d’un cadrage",
  methodologie: "Chaque tonne remonte à sa source",
  cabinet: "El Jadida, au plus près de vos sites",
  contact: "Un premier échange, sans engagement",
  offres: "Une proposition chiffrée après le cadrage",
};

/*
 * One header for every inner page: breadcrumb, a still title, the lead,
 * optional actions or a status line, and the page's panel. The platform,
 * solutions and method pages show a screen drawn as a ledger there
 * (src/lib/screen-ledgers.ts); the firm and contact pages keep their own fragment.
 * Pages that pass no instrument (offers, legal pages) get a text header:
 * `wide` gives it the full measure for a page that opens on its content.
 */
export function PageHead({
  crumb,
  title,
  lead,
  instrument,
  wide = false,
  children,
}: {
  crumb: string;
  title: string;
  lead: string;
  instrument?: InstrumentName;
  wide?: boolean;
  children?: ReactNode;
}) {
  const ledger = instrument ? pageLedgers[instrument] : undefined;
  return (
    <header className={`page-head ${instrument ? "" : "is-plain"} ${wide ? "is-wide" : ""}`}>
      <div className="wrap page-head-grid">
        <div className="page-head-copy">
          <nav className="crumbs" aria-label="Fil d’Ariane">
            <Link href="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{crumb}</span>
          </nav>
          {crumb === "Le cabinet" && (
            <div className="page-head-logo">
              <SafeperformLogo full loading="eager" />
            </div>
          )}
          <h1 className="t-h1 page-title">{title}</h1>
          <p className="t-lead">{lead}</p>
          {children && <div className="page-head-extra">{children}</div>}
        </div>
        {instrument && (
          <div className="page-head-visual">
            {ledger ? (
              <Plate className="head-plate is-screen">
                <ScreenLedger id={ledger} />
              </Plate>
            ) : (
              <Plate className="head-plate">
                <PageInstrument name={instrument} />
              </Plate>
            )}
            <p className="plate-caption">
              {ledger ? ledgerCaption(ledger) : panelNotes[instrument]}
            </p>
          </div>
        )}
      </div>
    </header>
  );
}
