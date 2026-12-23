import Link from "next/link";
import { cabinetContact } from "@/lib/cabinet";
import { company } from "@/lib/company";
import { SafeperformLogo } from "../safeperform-logo";
import { sections } from "./header";

const legal = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/cookies", label: "Cookies" },
  { href: "/conditions-utilisation", label: "Conditions d’utilisation" },
];

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <img src="/brand/logo-dark.svg" width="208" height="26" alt="SPS-CARBON" />
        <nav aria-label="Pages du site">
          {[...sections, { href: "/contact", label: "Contact" }].map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <a href={company.appUrl}>Espace client</a>
        </nav>
        <p className="foot-firm">
          <span>Une plateforme du cabinet</span>
          <SafeperformLogo />
        </p>
      </div>
      <div className="foot-base">
        <p>
          © 2026 SAFEPERFORM SOLUTIONS
          <a href={cabinetContact.phoneHref}>{cabinetContact.phone}</a>
          <a href={`mailto:${cabinetContact.email}`}>{cabinetContact.email}</a>
        </p>
        <nav aria-label="Informations légales">
          {legal.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
