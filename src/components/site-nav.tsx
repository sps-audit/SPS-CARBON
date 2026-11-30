"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/*
 * Desktop navigation: four plain links and a soft mark that rests on the
 * current page and glides to the link pointed at. No drop-down panels: the
 * direction read the mega menu as the map every generated site uses
 * (27 Nov 2026). The phone menu (site-frame.tsx) still lists each section's
 * entries.
 */

type Entry = { label: string; href: string };
type Section = { href: string; label: string; short: string; entries: Entry[] };

export const navSections: Section[] = [
  {
    href: "/plateforme",
    label: "La plateforme",
    short: "Collecte, contrôle, calcul traçable et pilotage",
    entries: [
      { label: "Collecte guidée", href: "/plateforme#collecte" },
      { label: "Contrôle qualité", href: "/plateforme#revue" },
      { label: "Calcul traçable", href: "/plateforme#tracabilite" },
      { label: "Pilotage et plan d’action", href: "/plateforme#pilotage" },
      { label: "Méthodologie", href: "/methodologie" },
    ],
  },
  {
    href: "/solutions",
    label: "Solutions",
    short: "Bilan essentiel, bilan complet, accompagnement MACF",
    entries: [
      { label: "Bilan essentiel, Scopes 1 et 2", href: "/solutions#inventaire-essentiel" },
      { label: "Bilan complet, Scope 3", href: "/solutions#chaine-de-valeur" },
      { label: "Accompagnement MACF / CBAM", href: "/solutions#cbam" },
      { label: "Selon votre secteur", href: "/solutions#entreprises" },
      { label: "Livrables et cadrage", href: "/solutions#livrables" },
    ],
  },
  {
    href: "/offres",
    label: "Offres",
    short: "Formules, comparatif, options et prix",
    entries: [
      { label: "Les trois formules", href: "/offres#formules" },
      { label: "Comparer les formules", href: "/offres#comparer" },
      { label: "Options", href: "/offres#options" },
      { label: "Comment est fixé le prix", href: "/offres#prix" },
    ],
  },
  {
    href: "/cabinet",
    label: "Le cabinet",
    short: "SAFEPERFORM SOLUTIONS, QHSE et RSE à El Jadida",
    entries: [
      { label: "À l’origine du projet", href: "/cabinet#identite" },
      { label: "Notre conviction", href: "/cabinet#conviction" },
      { label: "Carbone, QHSE et RSE", href: "/cabinet#qhse-rse" },
      { label: "Travailler avec vos équipes", href: "/cabinet#collaboration" },
      { label: "Nos engagements", href: "/cabinet#engagements" },
    ],
  },
];

export function SiteNav({ pathname }: { pathname: string }) {
  const [hot, setHot] = useState<number | null>(null);
  const [mark, setMark] = useState<{ x: number; w: number } | null>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const currentIndex = navSections.findIndex((section) => section.href === pathname);

  // The mark follows the link pointed at and rests on the current page. Measured
  // again once the web fonts have loaded and whenever the window is resized.
  useEffect(() => {
    const measure = () => {
      const index = hot ?? (currentIndex >= 0 ? currentIndex : null);
      const link = index !== null ? links.current[index] : null;
      const host = link?.closest<HTMLElement>(".site-header-inner") ?? null;
      if (!link || !host) {
        setMark(null);
        return;
      }
      const a = link.getBoundingClientRect();
      const b = host.getBoundingClientRect();
      setMark({ x: a.left - b.left, w: a.width });
    };
    measure();
    let alive = true;
    document.fonts?.ready.then(() => alive && measure());
    window.addEventListener("resize", measure);
    return () => {
      alive = false;
      window.removeEventListener("resize", measure);
    };
  }, [hot, currentIndex]);

  return (
    <nav className="top-nav" aria-label="Navigation principale" onMouseLeave={() => setHot(null)}>
      {navSections.map((section, index) => (
        <div className="top-item" key={section.href}>
          <Link
            href={section.href}
            ref={(element) => {
              links.current[index] = element;
            }}
            aria-current={pathname === section.href ? "page" : undefined}
            onMouseEnter={() => setHot(index)}
            onFocus={() => setHot(index)}
            onBlur={() => setHot(null)}
          >
            {section.label}
          </Link>
        </div>
      ))}
      <span
        className="top-mark"
        aria-hidden="true"
        style={mark ? { transform: `translateX(${mark.x}px)`, width: `${mark.w}px`, opacity: 1 } : { opacity: 0 }}
      />
    </nav>
  );
}
