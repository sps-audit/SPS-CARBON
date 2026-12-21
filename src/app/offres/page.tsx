import type { Metadata } from "next";
import Link from "next/link";

/* The offers are on the home page now; the host redirects /offres there (vercel.json). This page only answers where it does not. */
export const metadata: Metadata = {
  title: "Offres | SPS-CARBON",
  robots: { index: false },
  alternates: { canonical: "/" },
};

export default function OffresPage() {
  return (
    <main id="main" className="lost">
      <h1 className="headline">Les offres Go, Plus et Max</h1>
      <p>Elles sont présentées sur la page d’accueil, avec la demande de démo.</p>
      <Link className="action" href="/#offres">
        Voir les offres
      </Link>
    </main>
  );
}
