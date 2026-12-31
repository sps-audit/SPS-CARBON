"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { offers, offersNote } from "@/lib/home";
import { pickOffer } from "./choice";
import { Rings } from "./mark";

/** Three terraces: each offer holds the previous one, as its hexagons do. */
export function Tiers() {
  const root = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        watcher.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    watcher.observe(section);
    return () => watcher.disconnect();
  }, []);

  return (
    <section className={`tiers ${seen ? "is-seen" : ""}`} id="offres" ref={root} aria-labelledby="tiers-title">
      <div className="tiers-head">
        <h2 className="headline" id="tiers-title">
          Trois offres, l’une dans l’autre
        </h2>
        <p>Commencez simple, ajoutez le reste quand vous en avez besoin. Le prix dépend de vos sites et de vos données : vous recevez un devis avant tout engagement.</p>
      </div>
      <div className="tiers-row">
        {offers.map((offer, index) => (
          <article key={offer.id} className="tier" data-offer={offer.id}>
            <Rings count={(index + 1) as 1 | 2 | 3} />
            <h3 className="headline">{offer.name}</h3>
            <p className="tier-line">{offer.line}</p>
            <div className="tier-list">
              {offer.base && <p>{offer.base}</p>}
              <ul>
                {offer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="tier-calls">
              <Link className="action" href={`/souscrire?offre=${offer.id}`}>
                {offer.call}
              </Link>
              <Link className="quiet" href="/#demo" onClick={() => pickOffer(offer.id)}>
                Demander une démo
              </Link>
            </div>
          </article>
        ))}
      </div>
      <p className="tiers-note">
        <strong>{offersNote.lead}</strong>
        {offersNote.text}
      </p>
    </section>
  );
}
