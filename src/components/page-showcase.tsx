"use client";

import Link from "next/link";
import { PlatformCapture } from "./platform-capture";
import { Deliverables } from "./deliverables";
import { ScopeChain } from "./scope-chain";
import { Screen } from "./screen";
import { demoSteps } from "@/lib/ambiance";
import { demoCase, platformDemo } from "@/lib/demo-case";
import { gallery, screens } from "@/lib/screens";

/*
 * Each inner page opens with something to look at before the reading:
 * the demonstration and the real screens for the platform, the deliverables
 * for the solutions, the three scopes for the method. Few words: one line
 * under each title, or none (v12, the CEO's review).
 */
function Head({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className={`head ${lead ? "is-split" : ""}`}>
      <h2 className="t-h2" id={id}>
        {title}
      </h2>
      {lead && <p className="t-lead">{lead}</p>}
    </div>
  );
}

export function PageShowcase({ slug }: { slug: string }) {
  if (slug === "plateforme")
    return (
      <>
        <section className="chapter page-showcase" id="demonstration" aria-labelledby="showcase-title">
          <div className="wrap">
            <Head
              id="showcase-title"
              title="Voyez-la fonctionner"
              lead={`La plateforme elle-même, pas une maquette : le bilan ${demoCase.current.year} de ${demoCase.name}, une entreprise fictive.`}
            />
            {/* What to do in the demonstration, then three real screens on their plate (soft light). */}
            <div className="demo-stage" data-reveal="rise">
              <ol className="demo-steps">
                {demoSteps.map((step, n) => (
                  <li key={step}>
                    <span aria-hidden="true">{n + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
              <PlatformCapture tabs ambiance="lumiere" sizes="(max-width: 1360px) 100vw, 1320px" />
              <div className="section-cta">
                <a href={platformDemo.url} className="btn btn-signal" target="_blank" rel="noopener">
                  {platformDemo.cta}
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
                <span className="t-meta">{platformDemo.note}</span>
              </div>
            </div>
          </div>
        </section>
        <section className="chapter s-tint" id="ecrans" aria-labelledby="gallery-title">
          <div className="wrap">
            <Head id="gallery-title" title="Le bilan, écran par écran" />
            <ul className="gallery">
              {gallery.map((id) => (
                <li key={id}>
                  <figure>
                    <div className="gallery-frame">
                      <Screen id={id} sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 640px" />
                    </div>
                    <figcaption>{screens[id].label}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </>
    );

  if (slug === "solutions")
    return (
      <>
        <section className="chapter s-tint" id="livrables" aria-labelledby="deliverables-title">
          <div className="wrap">
            <Head
              id="deliverables-title"
              title="Ce que vous recevez"
              lead="Des documents que votre direction lit et qu’un vérificateur peut relire."
            />
            <Deliverables />
            <div className="section-cta" data-reveal="rise">
              <Link href="/offres" className="btn">
                Comparer les offres
              </Link>
            </div>
          </div>
        </section>
      </>
    );

  if (slug === "methodologie")
    return (
      <section className="chapter page-showcase" id="trois-scopes" aria-labelledby="showcase-title">
        <div className="wrap">
          <Head
            id="showcase-title"
            title="Tout part des trois scopes"
            lead="Le GHG Protocol range chaque émission dans un scope. Choisissez-en un."
          />
          <ScopeChain />
        </div>
      </section>
    );

  return null;
}
