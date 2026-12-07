import Link from "next/link";
import { CoastMap } from "./coast-map";
import { ScreenLedger } from "./screen-ledger";
import { SafeperformLogo } from "@/components/safeperform-logo";

/*
 * "Pourquoi SPS-CARBON" (home page): the three differences the firm stands
 * on, each shown with the real thing rather than an icon card: what the
 * consultant's review checks, how the ISO report meets the firm's ISO
 * systems, the map of where the firm is. One sentence each.
 * Nothing is invented: no company, no person, no figure (7 Dec 2026).
 */

const review = [
  { label: "Une pièce par ligne", value: "Facture jointe", state: "Contrôlé", tone: "ok" },
  { label: "Écart avec l’année précédente", value: "Hausse inhabituelle", state: "À justifier", tone: "check" },
  { label: "Unité et facteur", value: "Cohérents avec la source", state: "Contrôlé", tone: "ok" },
] as const;

const anchors = [
  { k: "El Jadida", v: "Le siège du cabinet et de son équipe" },
  { k: "Loi 09-08", v: "Vos données protégées selon le droit marocain" },
  { k: "MACF", v: "Les données que vos clients européens demandent" },
];

export function WhyUs() {
  return (
    <section className="chapter why-chapter" id="pourquoi-nous" aria-labelledby="whyus-title">
      <div className="wrap">
        <div className="head">
          <h2 className="t-h2" id="whyus-title">
            Pourquoi <span className="nobr">SPS-CARBON</span>, et pas un autre
          </h2>
        </div>

        <div className="why-rows">
          <article className="why-row" data-reveal="rise">
            <div className="why-copy">
              <SafeperformLogo className="why-parent" />
              <h3 className="t-h3">Un cabinet d’audit derrière chaque chiffre</h3>
              <p>Nos consultants relisent votre bilan comme un audit : une pièce par ligne, chaque écart justifié avant le calcul.</p>
              <Link href="/cabinet" className="link">
                Découvrir le cabinet
              </Link>
            </div>
            <figure className="why-ui" data-ui>
              <figcaption className="why-ui-head">
                <span>Revue de la consultante</span>
                <span className="why-ui-note">Ce que la revue vérifie</span>
              </figcaption>
              <ul className="why-review">
                {review.map((row) => (
                  <li key={row.label} className={`is-${row.tone}`}>
                    <span className="why-review-label">{row.label}</span>
                    <span className="why-review-value">{row.value}</span>
                    <span className="why-review-state">{row.state}</span>
                  </li>
                ))}
              </ul>
              <p className="why-review-comment">
                <strong>Consultante SafePerform</strong>
                Hausse inhabituelle : justification demandée avant le calcul, pièce ajoutée au dossier.
              </p>
            </figure>
          </article>

          <article className="why-row is-flip" data-reveal="rise">
            <div className="why-copy">
              <h3 className="t-h3">Votre carbone, dans vos systèmes ISO</h3>
              <p>
                Le rapport suit l’ISO 14064-1 et se range dans les chapitres que vos équipes QHSE tiennent déjà, jusqu’à la revue
                de direction.
              </p>
              <Link href="/methodologie" className="link">
                Voir la méthode
              </Link>
            </div>
            <figure className="why-screen">
              <ScreenLedger id="iso" />
              <figcaption>Rapport ISO 14064-1 · correspondance avec vos systèmes ISO</figcaption>
            </figure>
          </article>

          <article className="why-row" data-reveal="rise">
            <div className="why-copy">
              <h3 className="t-h3">Une équipe ancrée au Maroc</h3>
              <p>Le cabinet est à El Jadida. Nous travaillons en français, avec vos factures et le droit marocain des données.</p>
              <dl className="why-anchors">
                {anchors.map((a) => (
                  <div key={a.k}>
                    <dt>{a.k}</dt>
                    <dd>{a.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="why-map">
              <CoastMap />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
