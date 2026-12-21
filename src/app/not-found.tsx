import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable | SPS-CARBON",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="lost">
      <h1 className="headline">Cette page n’existe pas</h1>
      <p>Le lien est peut-être incomplet, ou la page a été déplacée.</p>
      <Link className="action" href="/">
        Revenir à l’accueil
      </Link>
    </main>
  );
}
