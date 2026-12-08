import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

// Title, description and share card come from the layout.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <HomePage />;
}
