import Link from "next/link";
import type { ReactNode } from "react";
import { PageInstrument, type InstrumentName } from "./page-instruments";
import { SafeperformLogo } from "./safeperform-logo";
import { Plate, Bezel } from "./plate";
import { Screen } from "./screen";
import { pageAmbiance } from "@/lib/ambiance";
import { pageScreens, screens } from "@/lib/screens";
import { plateEdge } from "@/lib/plates";

/*
 * One header for every inner page: breadcrumb, a still title, the lead,
 * optional actions or a status line, and the page's plate (the "planches"
 * method of the home page, docs/design/website-v9-planches.md). Since v12
 * (30 Nov 2026) the header stands on petrol, and the platform, solutions,
 * offers and method pages show a real screen of the platform on their plate
 * (src/lib/screens.ts); the firm and contact pages keep their own fragment.
 * Legal pages pass no instrument and get a quieter, text-only header on paper.
 */
export function PageHead({
  crumb,
  title,
  lead,
  instrument,
  children,
}: {
  crumb: string;
  title: string;
  lead: string;
  instrument?: InstrumentName;
  children?: ReactNode;
}) {
  const screen = instrument ? pageScreens[instrument] : undefined;
  return (
    <header className={`page-head ${instrument ? "" : "is-plain"}`}>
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
            {screen ? (
              /* The page's plate holding a real screen of the platform, under the bezel. */
              <Plate
                ambiance={pageAmbiance[instrument].name}
                sizes="(max-width: 1000px) 90vw, 640px"
                demo
                demoLabel={plateEdge.demoCase}
                className="head-plate is-screen"
              >
                <Bezel className="capture-bezel">
                  <Screen id={screen} sizes="(max-width: 1000px) 86vw, 600px" eager />
                </Bezel>
              </Plate>
            ) : (
              /* The page's plate: its image, the fragment under the bezel. */
              <Plate
                ambiance={pageAmbiance[instrument].name}
                shape="haut"
                sizes="(max-width: 1000px) 90vw, 560px"
                className="head-plate"
              >
                <PageInstrument name={instrument} />
              </Plate>
            )}
            <p className="plate-caption">{screen ? screens[screen].label : pageAmbiance[instrument].note}</p>
          </div>
        )}
      </div>
    </header>
  );
}
