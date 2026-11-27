"use client";

import Link from "next/link";
import { FeatureTour } from "./feature-tour";
import { PlatformCapture } from "./platform-capture";
import { Deliverables } from "./deliverables";
import { ScopeChain } from "./scope-chain";
import { Focus } from "./focus";
import { ImportDemo } from "./import-demo";
import { demoSteps } from "@/lib/ambiance";
import { demoCase, platformDemo } from "@/lib/demo-case";

/*
 * Each inner page opens with something to look at before the reading:
 * the demonstration for the platform, the deliverables for the solutions.
 */
function Head({ id, title, lead, split = true }: { id: string; title: string; lead: string; split?: boolean }) {
  return (
    <div className={`head ${split ? "is-split" : ""}`}>
      <Focus className="t-h2" id={id}>
        {title}
      </Focus>
      <p className="t-lead" data-reveal="rise">
        {lead}
      </p>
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
              title="Voyez-la fonctionner."
              lead={`Voici la plateforme elle-même, pas une maquette : trois écrans du bilan 2025 de ${demoCase.name}, une entreprise fictive. Ouvrez la démonstration pour aller plus loin.`}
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
                <a href={platformDemo.url} className="btn" target="_blank" rel="noopener">
                  {platformDemo.cta}
                </a>
                <span className="t-meta">{platformDemo.note}</span>
              </div>
            </div>
          </div>
        </section>
        <section className="chapter page-import" id="import" aria-labelledby="import-title">
          <div className="wrap">
            <Head
              id="import-title"
              title="Déposez, la collecte démarre."
              lead="Glissez une facture ou un export : il rejoint la collecte et attend le contrôle qualité. Dans cette démonstration, votre fichier reste dans votre navigateur."
            />
            <div data-reveal="rise">
              <ImportDemo />
            </div>
          </div>
        </section>
        <section className="chapter s-tint" id="modules" aria-labelledby="modules-title">
          <div className="wrap">
            <Head
              id="modules-title"
              title="Six modules, un seul fil."
              lead="De la demande de données au dossier partagé : chaque module reprend ce que le précédent a produit, sans ressaisie."
            />
            <FeatureTour />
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
              title="Ce que vous recevez."
              lead="Des documents que votre direction lit, que vos clients comprennent et qu’un vérificateur peut relire."
            />
            <Deliverables />
            <div className="section-cta" data-reveal="rise">
              <Link href="/offres" className="btn">
                Comparer les offres
              </Link>
              <span className="t-meta">Ce que chaque formule inclut, et les options pour composer votre périmètre.</span>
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
            title="Tout part des trois scopes."
            lead="Le GHG Protocol range chaque émission dans un scope, selon sa relation avec votre organisation. Choisissez-en un : c’est la base du périmètre que la méthode construit ensuite."
          />
          <ScopeChain />
        </div>
      </section>
    );

  return null;
}
