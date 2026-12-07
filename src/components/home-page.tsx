import type { ReactNode } from "react";
import Link from "next/link";
import { HeroInstrument } from "./hero-instrument";
import { PlateShowcase } from "./plate-showcase";
import { AccessPath } from "./access-path";
import { PlanColumns } from "./plan-columns";
import { PhasePlate } from "./phase-plate";
import { WhyUs } from "./why-us";
import { offerPlate, phasePlate } from "@/lib/plates";

/*
 * Home (v12, 30 Nov 2026): the "planches" design of v9, with what the
 * direction and the CEO asked for in their reviews: petrol as the dominant
 * surface (hero, access, mission, close), headlines in Archivo, the
 * product's screens drawn as ledgers (no fictitious data since 7 Dec 2026),
 * fewer words, still headings, questions as Q./R. instead of an accordion,
 * nothing given away for free.
 * Map: docs/design/website-v12-planches-revues.md.
 */

/* The questions heard at the first call. Answers describe the service, never a free how-to. */
const questions: { q: string; a: ReactNode }[] = [
  {
    q: "Quelles données faut-il pour commencer ?",
    a: "Vos factures d’énergie et de carburant, la liste de vos sites et de vos véhicules. La liste exacte est fixée au cadrage.",
  },
  {
    q: "Comment le prix est-il fixé ?",
    a: (
      <>
        Selon vos sites, vos sources, l’état de vos données et les livrables attendus. Proposition écrite après le cadrage,{" "}
        <Link href="/offres" className="link">
          formules détaillées ici
        </Link>
        .
      </>
    ),
  },
  {
    q: "Les résultats sont-ils certifiés ?",
    a: "Non : la traçabilité facilite la revue, la vérification indépendante relève d’un organisme distinct. Nous préparons un dossier qui s’y prête.",
  },
  {
    q: "Que deviennent nos données ?",
    a: "Elles vous appartiennent, servent à votre bilan et à rien d’autre, et restent exportables. Les accès suivent les rôles.",
  },
];

export function HomePage() {
  return (
    <main id="main" className="home">
      <HeroInstrument />

      <section className="chapter s-tint bento-chapter" id="plateforme" aria-labelledby="bento-title">
        <div className="wrap">
          <div className="head is-split">
            <h2 className="t-h2" id="bento-title">
              Cinq modules, de la collecte à l’envoi du bilan
            </h2>
            <p className="t-lead">Chaque module tient sur un écran : ce qu’il range, ce qu’il signale, ce qu’il reste à faire.</p>
          </div>
          <PlateShowcase />
        </div>
      </section>

      <AccessPath />

      <WhyUs />

      <section className="chapter s-tint" id="offres" aria-labelledby="offers-title">
        <div className="wrap">
          <div className="head is-split">
            <h2 className="t-h2" id="offers-title">
              {offerPlate.title}
            </h2>
            <p className="t-lead">{offerPlate.lead}</p>
          </div>
          <PlanColumns />
          <div className="offers-more">
            <Link href="/offres#inclus" className="link">
              Ce qui est inclus partout, et ce qui change d’une formule à l’autre
            </Link>
          </div>
        </div>
      </section>

      <section className="chapter s-tint phase-chapter" id="deroulement" aria-labelledby="process-title">
        <div className="wrap">
          <div className="head is-split">
            <h2 className="t-h2" id="process-title">
              {phasePlate.title}
            </h2>
            <p className="t-lead">{phasePlate.lead}</p>
          </div>
          <PhasePlate />
        </div>
      </section>

      <section className="chapter" id="questions" aria-labelledby="qa-title">
        <div className="wrap qa-grid">
          <div className="qa-side">
            <h2 className="t-h2" id="qa-title">
              Les questions du premier appel
            </h2>
            <div className="faq-ask">
              <p className="faq-ask-title">Une autre question ?</p>
              <p>Posez-la directement à l’équipe.</p>
              <Link href="/contact" className="btn btn-small">
                Poser ma question
              </Link>
            </div>
          </div>
          <dl className="qa">
            {questions.map((item) => (
              <div key={item.q} className="qa-item">
                <dt>
                  <span aria-hidden="true">Q.</span>
                  {item.q}
                </dt>
                <dd>
                  <span aria-hidden="true">R.</span>
                  <span>{item.a}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
