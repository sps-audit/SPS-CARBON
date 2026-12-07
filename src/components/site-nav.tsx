"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SafeperformLogo } from "./safeperform-logo";

/*
 * Desktop navigation: a gliding indicator and a panel that drops from the
 * header bar for each section (the user asked for it back on 1 Dec 2026), with
 * its contents and a featured entry under the product's or the firm's logo
 * (no screen of fictitious data since 7 Dec 2026). Keyboard: focusing a top link opens its panel;
 * Tab continues into the panel; Escape closes.
 */

type Entry = { label: string; href: string; note?: string };
type Section = {
  href: string;
  label: string;
  short: string;
  intro: string;
  numbered?: boolean;
  entries: Entry[];
  /** The featured entry, under the product's logo or the firm's. */
  feature: { kicker: string; title: string; href: string; cta: string; visual: "produit" | "cabinet" };
};

export const navSections: Section[] = [
  {
    href: "/plateforme",
    label: "La plateforme",
    short: "Collecte, contrôle, calcul traçable et pilotage",
    intro: "De la donnée de terrain à une décision éclairée : collecte, contrôle, calcul traçable et pilotage.",
    entries: [
      { label: "Collecte guidée", href: "/plateforme#collecte", note: "Chaque contributeur sait quoi fournir" },
      { label: "Contrôle qualité", href: "/plateforme#revue", note: "Les anomalies remontent avant le calcul" },
      { label: "Calcul traçable", href: "/plateforme#tracabilite", note: "Chaque tonne remonte à sa preuve" },
      { label: "Pilotage et plan d’action", href: "/plateforme#pilotage", note: "Des priorités, pas seulement un total" },
      { label: "Méthodologie", href: "/methodologie", note: "Six étapes, GHG Protocol et ISO 14064-1" },
    ],
    feature: { kicker: "Accès sur invitation", title: "Un espace ouvert par notre équipe, après un premier échange", href: "/inscription", cta: "Demander un accès", visual: "produit" },
  },
  {
    href: "/solutions",
    label: "Solutions",
    short: "Bilan essentiel, bilan complet, accompagnement MACF",
    intro: "Trois parcours selon votre besoin, toujours précédés d’un cadrage clair.",
    entries: [
      { label: "Bilan essentiel, Scopes 1 et 2", href: "/solutions#inventaire-essentiel", note: "Vos opérations et votre énergie" },
      { label: "Bilan complet, Scope 3", href: "/solutions#chaine-de-valeur", note: "Toute la chaîne de valeur" },
      { label: "Accompagnement MACF / CBAM", href: "/solutions#cbam", note: "Données produit pour l’export vers l’UE" },
      { label: "Selon votre secteur", href: "/solutions#entreprises", note: "Industrie, services, commerce, export" },
      { label: "Livrables et cadrage", href: "/solutions#livrables", note: "Ce que vous recevez, et quand" },
    ],
    feature: { kicker: "Livrables", title: "Un rapport, un plan d’action, un dossier prêt à être relu", href: "/solutions#livrables", cta: "Voir les livrables", visual: "produit" },
  },
  {
    href: "/offres",
    label: "Offres",
    short: "Formules, comparatif, options et prix",
    intro: "Trois formules, des options selon votre besoin, une proposition chiffrée après le cadrage.",
    entries: [
      { label: "Les trois formules", href: "/offres#formules", note: "Essentiel, complet, MACF" },
      { label: "Comparer les formules", href: "/offres#comparer", note: "Ce que chacune inclut" },
      { label: "Options", href: "/offres#options", note: "Sites, formation, vérification…" },
      { label: "Comment est fixé le prix", href: "/offres#prix", note: "Quatre éléments, aucun abonnement" },
    ],
    feature: { kicker: "Configurateur", title: "Composez votre périmètre en trois questions", href: "/offres#composer", cta: "Composer mon périmètre", visual: "produit" },
  },
  {
    href: "/cabinet",
    label: "Le cabinet",
    short: "SAFEPERFORM SOLUTIONS, QHSE et RSE à El Jadida",
    intro: "SAFEPERFORM SOLUTIONS : audit, conseil et formation en management QHSE et RSE, à El Jadida.",
    entries: [
      { label: "À l’origine du projet", href: "/cabinet#identite" },
      { label: "Notre conviction", href: "/cabinet#conviction" },
      { label: "Carbone, QHSE et RSE", href: "/cabinet#qhse-rse" },
      { label: "Travailler avec vos équipes", href: "/cabinet#collaboration" },
      { label: "Nos engagements", href: "/cabinet#engagements" },
    ],
    feature: { kicker: "El Jadida, Maroc", title: "Un cabinet marocain, au plus près de vos sites", href: "/contact", cta: "Nous contacter", visual: "cabinet" },
  },
];

function Visual({ kind }: { kind: Section["feature"]["visual"] }) {
  if (kind === "cabinet")
    return (
      <span className="mega-visual is-logo" aria-hidden="true">
        <SafeperformLogo full />
      </span>
    );
  return (
    <span className="mega-visual is-logo" aria-hidden="true">
      <img className="logo-on-dark" src="/brand/logo-light.svg" width="200" height="25" alt="" />
      <img className="logo-on-light" src="/brand/logo-dark.svg" width="200" height="25" alt="" />
    </span>
  );
}

export function SiteNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [previous, setPrevious] = useState<number | null>(null);
  const [panelHeight, setPanelHeight] = useState(0);
  const [mark, setMark] = useState<{ x: number; w: number } | null>(null);
  // The mark glides only once the visitor has pointed at a link (never on load).
  const [glide, setGlide] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const closeTimer = useRef(0);
  const quietFocus = useRef(false);

  function show(index: number) {
    window.clearTimeout(closeTimer.current);
    setGlide(true);
    setPrevious(open);
    setOpen(index);
  }
  function hide(delay = 160) {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), delay);
  }

  // Indicator follows the open item, rests on the current page. Measured again
  // whenever the links or the bar change size (a web font arriving late widens
  // the links after the first measure), and once the fonts are ready.
  useEffect(() => {
    const measure = () => {
      // Only while a panel is open: at rest the current page is marked by CSS, with no measure to go stale.
      const index = open;
      const link = index !== null ? links.current[index] : null;
      // Measured against the header bar, which also positions the panels.
      const host = nav.current?.closest<HTMLElement>(".site-header-inner") ?? null;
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
    const watched = [nav.current, nav.current?.closest(".site-header-inner")].filter((el): el is HTMLElement => el instanceof HTMLElement);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => measure());
    watched.forEach((el) => observer?.observe(el));
    window.addEventListener("resize", measure);
    return () => {
      alive = false;
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const panel = panels.current[open];
    if (panel) setPanelHeight(panel.offsetHeight);
  }, [open]);

  useEffect(() => {
    setOpen(null);
  }, [pathname]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const index = open;
        setOpen(null);
        quietFocus.current = true;
        links.current[index]?.focus();
        quietFocus.current = false;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const direction = open !== null && previous !== null ? Math.sign(open - previous) : 0;

  return (
    <>
      <nav
        ref={nav}
        className={`mega-nav ${open !== null ? "is-open" : ""}`}
        aria-label="Navigation principale"
        onMouseLeave={() => hide()}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) hide(0);
        }}
      >
        {navSections.map((section, index) => (
          <div className="mega-item" key={section.href} onMouseEnter={() => show(index)}>
            <Link
              href={section.href}
              ref={(element) => {
                links.current[index] = element;
              }}
              aria-current={pathname === section.href ? "page" : undefined}
              aria-expanded={open === index}
              aria-controls={`mega-${index}`}
              onFocus={() => {
                if (!quietFocus.current) show(index);
              }}
              className={open === index ? "is-hot" : ""}
            >
              {section.label}
            </Link>
            <div
              id={`mega-${index}`}
              ref={(element) => {
                panels.current[index] = element;
              }}
              className={`mega-panel ${open === index ? "is-active" : ""}`}
              style={{ ["--dir" as string]: direction }}
              onMouseEnter={() => show(index)}
            >
              <div className="mega-intro">
                <p className="mega-kicker">{section.label}</p>
                <p className="mega-lead">{section.intro}</p>
                <Link href={section.href} className="link" tabIndex={open === index ? 0 : -1}>
                  Voir la page
                </Link>
              </div>
              <ul className={`mega-list ${section.numbered ? "is-numbered" : ""}`}>
                {section.entries.map((entry, n) => (
                  <li key={entry.href} style={{ ["--i" as string]: n }}>
                    <Link href={entry.href} tabIndex={open === index ? 0 : -1}>
                      {section.numbered && <span className="mega-n">{n + 1}</span>}
                      <span>
                        <strong>{entry.label}</strong>
                        {entry.note && <small>{entry.note}</small>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={section.feature.href} className="mega-feature" tabIndex={open === index ? 0 : -1}>
                <Visual kind={section.feature.visual} />
                <span className="mega-feature-kicker">{section.feature.kicker}</span>
                <strong>{section.feature.title}</strong>
                <span className="mega-feature-cta">{section.feature.cta}</span>
              </Link>
            </div>
          </div>
        ))}
        {/* Shown while a panel is open; it glides from one link to the next. */}
        <span
          className={`mega-mark ${glide && previous !== null ? "is-gliding" : ""}`}
          aria-hidden="true"
          style={mark && open !== null ? { transform: `translateX(${mark.x}px)`, width: `${mark.w}px`, opacity: 1 } : { opacity: 0 }}
        />
      </nav>
      <div className="mega-backdrop" aria-hidden="true" style={{ ["--ph" as string]: `${panelHeight}px` }} />
    </>
  );
}
