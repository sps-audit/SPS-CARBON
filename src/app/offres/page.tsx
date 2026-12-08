import type { Metadata } from "next";
import Link from "next/link";
import { OfferBuilder } from "@/components/offer-builder";
import { PageHead } from "@/components/page-head";
import { PlanColumns } from "@/components/plan-columns";
import { PlanCompare } from "@/components/plan-compare";
import { differences, included, options, plans, priceDrivers, start, type Cell } from "@/lib/offers";
import { steps } from "@/lib/steps";
import { shareMetadata } from "@/lib/share";
import { JsonLd } from "@/components/json-ld";
import { offersStructuredData } from "@/lib/structured-data";

const title = "Offres | SPS-CARBON";
const description =
  "Bilan essentiel (Scopes 1 et 2), bilan complet (Scopes 1, 2 et 3) ou accompagnement MACF : ce que chaque formule vous apporte, ce qui est inclus partout, et comment se fixe le prix.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/offres" },
  ...shareMetadata(title, description, "offres"),
};

/*
 * /offres (v13, 30 Nov 2026): the page answers a buyer's questions in the
 * order they come. Which formula is for me (the three columns), what comes
 * with every formula (said once), where they differ (only the rows that
 * differ), what can be added, how a mission starts and how the price is set,
 * then a short guide for the undecided and the last questions.
 */

/* Questions on the offers, as Q./R., all open (never an accordion). Answers describe the service. */
const questions = [
  {
    q: "Pourquoi les prix ne sont-ils pas affichés ?",
    a: "Un site ou dix, des factures réunies ou à rechercher, un rapport interne ou un dossier client : la proposition chiffrée suit le cadrage.",
  },
  {
    q: "Peut-on commencer par les Scopes 1 et 2, puis élargir ?",
    a: "Oui. Le Scope 3 s’ajoute ensuite catégorie par catégorie, sur le même périmètre et les mêmes données.",
  },
  {
    q: "Le MACF demande-t-il un bilan complet de l’entreprise ?",
    a: "Non. Il porte sur les émissions des produits exportés, à l’échelle de l’installation : un travail distinct du bilan, qui en partage une partie des données.",
  },
  {
    q: "Que se passe-t-il après le premier bilan ?",
    a: "Les actions sont suivies avec leurs responsables, et la mise à jour annuelle reprend le même périmètre.",
  },
];

function Mark({ cell }: { cell: Cell }) {
  if (cell === true)
    return (
      <span className="pt-yes">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m5 12 4 4L19 6" />
        </svg>
        <span className="sr-only">Inclus</span>
      </span>
    );
  if (cell === false)
    return (
      <span className="pt-no">
        <span aria-hidden="true" />
        <span className="sr-only">Non inclus</span>
      </span>
    );
  return <span className="pt-note">{cell}</span>;
}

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

export default function OffresPage() {
  return (
    <>
      <JsonLd data={offersStructuredData} />
      <main id="main" className="page offers-page">
        <PageHead
          crumb="Offres"
          title="Trois formules, selon ce que vous devez mesurer"
          lead="Chacune commence par un cadrage, est menée avec nos consultants et se termine par un bilan que votre direction peut présenter et défendre."
          wide
        >
          <div className="page-head-actions">
            <Link className="btn" href="/contact">
              Demander un cadrage
            </Link>
            <Link className="link" href="#composer">
              Trouver ma formule en trois questions
            </Link>
          </div>
        </PageHead>

        <section className="chapter is-tight offers-plans" id="formules" aria-label="Les formules">
          <div className="wrap">
            <PlanColumns />
          </div>
        </section>

        <section className="chapter s-tint" id="inclus" aria-labelledby="included-title">
          <div className="wrap">
            <Head id="included-title" title="Dans chaque formule" lead="Ce socle ne change pas d’une formule à l’autre." />
            <ul className="included">
              {included.map((item) => (
                <li key={item.title}>
                  <span className="included-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </span>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="chapter" id="comparer" aria-labelledby="compare-plans-title">
          <div className="wrap">
            <Head id="compare-plans-title" title="Ce qui change d’une formule à l’autre" />
            <PlanCompare names={plans.map((plan) => plan.short)} featured={Math.max(0, plans.findIndex((plan) => plan.featured))}>
              <div className="plan-table-wrap">
                <table className="plan-table">
                  <caption className="sr-only">Différences entre les trois formules SPS-CARBON</caption>
                  <thead>
                    <tr>
                      <td />
                      {plans.map((plan) => (
                        <th scope="col" key={plan.id} className={plan.featured ? "is-featured" : ""}>
                          <strong>{plan.name}</strong>
                          <small>{plan.scope}</small>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  {differences.map((group) => (
                    <tbody key={group.title}>
                      <tr className="pt-group">
                        <th scope="colgroup" colSpan={4}>
                          {group.title}
                        </th>
                      </tr>
                      {group.rows.map((row) => (
                        <tr key={row.label}>
                          <th scope="row">{row.label}</th>
                          {row.cells.map((cell, n) => (
                            <td key={n} className={plans[n].featured ? "is-featured" : ""}>
                              <Mark cell={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  ))}
                </table>
              </div>
            </PlanCompare>
          </div>
        </section>

        <section className="chapter s-tint" id="options" aria-labelledby="options-title">
          <div className="wrap">
            <Head id="options-title" title="Des options, à ajouter à n’importe quelle formule" />
            <ul className="option-list">
              {options.map((option) => (
                <li key={option.id}>
                  <h3>{option.name}</h3>
                  <p>{option.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="chapter" id="prix" aria-labelledby="price-title">
          <div className="wrap start-grid">
            <div>
              <Head id="price-title" title={start.title} lead={start.lead} />
              <ol className="start-steps">
                {steps.slice(0, 2).map((step, n) => (
                  <li key={step.title}>
                    <span className="start-n" aria-hidden="true">
                      {n + 1}
                    </span>
                    <strong>{step.title}</strong>
                    <span>{step.get}</span>
                  </li>
                ))}
                <li>
                  <span className="start-n" aria-hidden="true">
                    3
                  </span>
                  <strong>La mission démarre</strong>
                  <span>Sur la plateforme, avec vos contributeurs et votre consultant.</span>
                </li>
              </ol>
            </div>
            <div className="price-panel">
              <p className="price-panel-title">La proposition dépend de quatre éléments</p>
              <dl>
                {priceDrivers.map((driver) => (
                  <div key={driver.title}>
                    <dt>{driver.title}</dt>
                    <dd>{driver.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="price-panel-note">Aucun abonnement n’est vendu sur ce site.</p>
            </div>
          </div>
        </section>

        <section className="chapter s-tint" id="composer" aria-labelledby="builder-title">
          <div className="wrap">
            <Head
              id="builder-title"
              title="Vous hésitez ? Trois questions suffisent"
              lead="La formule adaptée s’affiche, avec une demande déjà rédigée pour notre équipe."
            />
            <OfferBuilder />
          </div>
        </section>

        <section className="chapter" id="questions" aria-labelledby="offres-qa-title">
          <div className="wrap qa-grid">
            <div className="qa-side">
              <h2 className="t-h2" id="offres-qa-title">
                Questions sur les offres
              </h2>
              <div className="faq-ask">
                <p className="faq-ask-title">Un besoin particulier ?</p>
                <p>Plusieurs filiales, un appel d’offres, une échéance proche : nous adaptons le cadrage.</p>
                <Link href="/contact" className="btn btn-small">
                  Décrire mon besoin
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
    </>
  );
}
