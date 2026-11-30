import Link from "next/link";
import { plans } from "@/lib/offers";

/*
 * The three formulas, side by side, the same on the home page and on /offres
 * (one way to present the offer). Each column answers, in order, the three
 * questions a buyer asks: is it for me, what do I get, what happens next.
 * Equal columns on one panel: the most complete formula is named, not raised.
 * No price is published; the proposition follows the scoping call.
 */
export function PlanColumns({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Title = headingLevel === 2 ? "h2" : "h3";
  return (
    <ol className="plans" aria-label="Les trois formules">
      {plans.map((plan) => (
        <li key={plan.id} className={`plan ${plan.featured ? "is-featured" : ""}`}>
          <article className="plan-inner" aria-labelledby={`plan-${plan.id}`}>
            <header className="plan-head">
              <p className="plan-scope">
                {plan.scope}
                {plan.badge && <span className="plan-badge">{plan.badge}</span>}
              </p>
              <Title className="plan-name" id={`plan-${plan.id}`}>
                {plan.name}
              </Title>
              <p className="plan-for">
                <span>Pour vous si</span> {plan.forYou.charAt(0).toLowerCase() + plan.forYou.slice(1)}
              </p>
            </header>
            <p className="plan-label">Vous recevez</p>
            <ul className="plan-list">
              {plan.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <footer className="plan-foot">
              <p className="plan-price">Proposition écrite après le cadrage</p>
              <Link href={`/contact?sujet=${plan.subject}`} className={`btn ${plan.featured ? "" : "btn-quiet"}`}>
                Demander un cadrage
                <span className="sr-only"> : {plan.name}</span>
              </Link>
              <Link href={plan.href} className="link plan-more">
                Le détail de la formule
              </Link>
            </footer>
          </article>
        </li>
      ))}
    </ol>
  );
}
