import type { ReactNode } from "react";
import Link from "next/link";
import { HeroInstrument } from "./hero-instrument";
import { PlateShowcase } from "./plate-showcase";
import { AnnotatedBoard, boardNotes } from "./annotated-board";
import { OfferPlate } from "./offer-plate";
import { PhasePlate } from "./phase-plate";
import { WhyUs } from "./why-us";
import { offerPlate, phasePlate } from "@/lib/plates";
import { demoCase, platformDemo } from "@/lib/demo-case";

/*
 * Home (v12, 30 Nov 2026): the "planches" design of v9, with what the
 * direction and the CEO asked for in their reviews: petrol as the dominant
 * surface (hero, demonstration, mission, close), headlines in Archivo, the
 * product on its real 4K screens, fewer words, still headings, questions as
 * Q./R. instead of an accordion, nothing given away for free.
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
            <p className="t-lead">
              Les vrais écrans de SPS-CARBON, sur le bilan {demoCase.current.year} de {demoCase.name}, l’entreprise fictive de la
              démonstration.
            </p>
          </div>
          <PlateShowcase />
        </div>
      </section>

      <section className="chapter board-chapter" id="demonstration" aria-labelledby="demo-title">
        <div className="wrap board-grid">
          <div className="board-copy">
            <h2 className="t-h2" id="demo-title">
              Ouvrez la vraie plateforme
            </h2>
            <ol className="board-legend">
              {boardNotes.map((note, n) => (
                <li key={note.title}>
                  <span className="board-legend-n" aria-hidden="true">
                    {n + 1}
                  </span>
                  <strong>{note.title}</strong>
                  <span>{note.text}</span>
                </li>
              ))}
            </ol>
            <div className="section-cta">
              <a href={platformDemo.url} className="btn btn-signal" target="_blank" rel="noopener">
                {platformDemo.cta}
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
              <span className="t-meta">{platformDemo.note}</span>
            </div>
          </div>
          <AnnotatedBoard />
        </div>
        <ul className="wrap board-roles">
          <li>
            <strong>Cliente</strong>
            Saisir, contrôler, suivre le plan
          </li>
          <li>
            <strong>Consultante SafePerform</strong>
            Revoir, commenter, valider
          </li>
          <li>
            <strong>Vérificateur indépendant</strong>
            Échantillonner, rendre un avis
          </li>
        </ul>
      </section>

      <WhyUs />

      <section className="chapter s-tint" id="offres" aria-labelledby="offers-title">
        <div className="wrap">
          <div className="head is-split">
            <h2 className="t-h2" id="offers-title">
              {offerPlate.title}
            </h2>
            <p className="t-lead">{offerPlate.lead}</p>
          </div>
          <div data-reveal="rise">
            <OfferPlate />
          </div>
          <div className="offers-more">
            <Link href="/offres" className="btn btn-quiet btn-small">
              Comparer les formules
            </Link>
          </div>
        </div>
      </section>

      <section className="chapter s-tint phase-chapter" id="deroulement" aria-labelledby="process-title">
        <div className="wrap phase-grid">
          <div className="phase-side">
            <h2 className="t-h2" id="process-title">
              {phasePlate.title}
            </h2>
            <p className="t-lead">{phasePlate.lead}</p>
          </div>
          <div data-reveal="rise">
            <PhasePlate />
          </div>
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
