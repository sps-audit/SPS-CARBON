"use client";

import Link from "next/link";
import { AccessPath } from "./access-path";
import { Deliverables } from "./deliverables";
import { ScopeChain } from "./scope-chain";

/*
 * Each inner page opens with something to look at before the reading:
 * the way into the platform (by invitation) for the platform, the
 * deliverables for the solutions, the three scopes for the method. Few words:
 * one line under each title, or none (v12, the CEO's review).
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
  if (slug === "plateforme") return <AccessPath />;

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
