"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company } from "@/lib/company";
import { onScrollFrame } from "../scroll-store";

export const sections = [
  { href: "/#plateforme", label: "Plateforme" },
  { href: "/#offres", label: "Offres" },
  { href: "/#cabinet", label: "Le cabinet" },
];

/*
 * One line over the page. It takes the ink of what lies under it: white over
 * the opening photograph, petrol on the white pages.
 */
export function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const bar = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const header = bar.current;
    if (!header) return;
    return onScrollFrame((y, vh) => {
      const scene = document.querySelector<HTMLElement>(".scene");
      const end = scene ? scene.offsetTop + (scene.offsetHeight - vh) * 0.84 : -1;
      const over = home && scene !== null && (scene.offsetHeight > vh * 1.5 ? y < end : y < vh * 0.8);
      header.dataset.over = over ? "photo" : "page";
      header.dataset.moved = String(y > 12);
    });
  }, [home]);

  useEffect(() => {
    if (!open) return;
    document.querySelector<HTMLElement>("#menu a")?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      document.getElementById("menu-button")?.focus();
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="bar" ref={bar} data-over={home ? "photo" : "page"} data-open={open}
      onBlur={(event) => {
        // Tabbing out of the open menu closes it.
        const next = event.relatedTarget;
        if (open && next instanceof Node && !event.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <Link href="/" className="bar-brand" aria-label="SPS-CARBON, accueil">
        <img className="on-photo" src="/brand/logo-light.svg" width="184" height="23" alt="" />
        <img className="on-page" src="/brand/logo-dark.svg" width="184" height="23" alt="" />
      </Link>
      <nav id="menu" className="bar-nav" aria-label="Navigation principale">
        {sections.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
        <a href={company.appUrl} className="bar-space" onClick={() => setOpen(false)}>
          Espace client
        </a>
      </nav>
      <Link href={home ? "/#demo" : "/contact"} className="action bar-action">
        <span className="is-long">Demander une démo</span>
        <span className="is-short" aria-hidden="true">
          Démo
        </span>
      </Link>
      <button
        id="menu-button"
        type="button"
        className="bar-menu"
        aria-expanded={open}
        aria-controls="menu"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
      </button>
    </header>
  );
}
