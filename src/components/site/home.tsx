import Link from "next/link";
import { TonneScene } from "../nature/tonne-scene";
import { Brief } from "./brief";
import { DemoRequest } from "./demo-request";
import { Firm } from "./firm";
import { Tiers } from "./tiers";

/*
 * Home, rebuilt from scratch (20 Dec 2026, the user and the note of the
 * direction): one short page. A real landscape and one tonne of CO2 at true
 * scale, the platform in one sheet, three offers, the firm, the request.
 */
export function Home() {
  return (
    <main id="main">
      <TonneScene
        copy={
          <>
            <h1>Mesurez les émissions&nbsp;carbone de votre entreprise</h1>
            <p>
              SPS-CARBON évalue vos émissions à partir de vos données, avec les consultants du cabinet SAFEPERFORM SOLUTIONS.
            </p>
            <div className="scene-actions">
              <Link href="/#demo" className="action">
                Demander une démo
              </Link>
              <Link href="/#plateforme" className="quiet">
                Découvrir la plateforme
              </Link>
            </div>
          </>
        }
        tag={
          <p>
            <span className="scene-tag-name">Une tonne de CO₂</span>
            <span>à taille réelle</span>
          </p>
        }
        fact={
          <>
            <p className="scene-fact-lead">Voici une tonne de CO₂</p>
            <dl className="scene-measures">
              <div>
                <dt>Hauteur</dt>
                <dd>10 m</dd>
              </div>
              <div>
                <dt>Profondeur</dt>
                <dd>11,3 m</dd>
              </div>
              <div>
                <dt>Volume</dt>
                <dd>535 m³</dd>
              </div>
            </dl>
            <p className="scene-fact-note">Du gaz à 15 °C, à la pression du niveau de la mer.</p>
            <p>Dans l’air, personne ne la voit. Dans votre bilan, elle a une source, une facture et un responsable.</p>
          </>
        }
      />
      <Brief />
      <Tiers />
      <Firm />
      <DemoRequest />
    </main>
  );
}
