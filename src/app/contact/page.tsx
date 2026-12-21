import type { Metadata } from "next";
import { DemoRequest } from "@/components/site/demo-request";
import { shareMetadata } from "@/lib/share";

const title = "Demander une démo | SPS-CARBON";
const description =
  "Écrivez au cabinet SafePerform : votre activité, vos sites, votre échéance. Un consultant vous rappelle et précise le périmètre avec vous.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  ...shareMetadata(title, description),
};

export default function ContactPage() {
  return (
    <main id="main" className="alone">
      <DemoRequest first />
    </main>
  );
}
