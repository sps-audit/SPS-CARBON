import Link from "next/link";
import { Plate } from "./plate";
import { ScreenLedger } from "./screen-ledger";
import { accessPath } from "@/lib/access";
import { ledgerCaption } from "@/lib/screen-ledgers";

/*
 * « Un espace ouvert sur invitation » (home and /plateforme, 7 Dec 2026): the
 * real way into the platform, where the demonstration used to be. The path as
 * a numbered ledger, the two calls, and the bilan's steps on their panel.
 */
export function AccessPath({ className = "" }: { className?: string }) {
  return (
    <section className={`chapter board-chapter ${className}`} id="acces" aria-labelledby="access-title">
      <div className="wrap board-grid">
        <div className="board-copy">
          <h2 className="t-h2" id="access-title">
            {accessPath.title}
          </h2>
          <ol className="board-legend">
            {accessPath.steps.map((step, n) => (
              <li key={step.title}>
                <span className="board-legend-n" aria-hidden="true">
                  {n + 1}
                </span>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
          <div className="section-cta">
            <Link href="/inscription" className="btn btn-signal">
              Demander un accès
            </Link>
            <Link href="/contact" className="link">
              Demander un cadrage
            </Link>
          </div>
          <p className="t-meta">{accessPath.note}</p>
        </div>
        <div>
          <Plate className="board-plate">
            <ScreenLedger id="etapes" />
          </Plate>
          <p className="plate-caption">{ledgerCaption("etapes")}</p>
        </div>
      </div>
      <ul className="wrap board-roles">
        {accessPath.roles.map((role) => (
          <li key={role.name}>
            <strong>{role.name}</strong>
            {role.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
