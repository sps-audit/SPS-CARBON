import type { Metadata } from "next";
import { SubscribeRequest } from "@/components/site/subscribe-request";
import { shareMetadata } from "@/lib/share";

const title = "Souscrire | SPS-CARBON";
const description = "Choisissez votre offre, Go, Plus ou Max, et décrivez votre entreprise : le cabinet SafePerform vous envoie votre devis.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/souscrire" },
  ...shareMetadata(title, description),
};

export default function SubscribePage() {
  return (
    <main id="main" className="alone">
      <SubscribeRequest />
    </main>
  );
}
