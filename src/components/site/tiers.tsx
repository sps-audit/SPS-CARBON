"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { offers } from "@/lib/home";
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
        <p>Commencez simple, ajoutez le reste quand vous en avez besoin. Le prix dépend de vos sites et de vos données : nous le fixons ensemble.</p>
      </div>
      <div className="tiers-row">
        {offers.map((offer, index) => (
          <article key={offer.id} className="tier" data-tier={offer.id}>
            <Rings count={(index + 1) as 1 | 2 | 3} />
            <header>
              <h3 className="headline">{offer.name}</h3>
              <p className="tier-ia">{offer.ia}</p>
            </header>
            <p className="tier-line">{offer.line}</p>
            <p className="tier-for">
              <span>Pour vous si</span>
              {offer.forYou}
            </p>
            <div className="tier-list">
              {offer.base && <p>{offer.base}</p>}
              <ul>
                {offer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <Link className="action" href="/#demo" onClick={() => pickOffer(offer.id)}>
              Choisir {offer.name}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
