import type { Metadata } from "next";
import { Home as HomePage } from "@/components/site/home";
import { JsonLd } from "@/components/json-ld";
import { homeStructuredData } from "@/lib/structured-data";

// Title, description and share card come from the layout.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <JsonLd data={homeStructuredData} />
      <HomePage />
    </>
  );
}
