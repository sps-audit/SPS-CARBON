/*
 * Ambiance images: five green textures chosen by SAFEPERFORM (Nov 2026). They
 * are never wallpaper alone: each one is a stage that carries something, the
 * product under glass, a caption, an explanation or an analysis. Each image
 * has one role across the site:
 * - voile, lumiere: soft blurs, the stages under glass (hero, demonstration,
 *   page headers, sign-in);
 * - feuille: leaf veins, traceability (the invoice story, method, norms);
 * - champ: a field in motion, the terrain (one site and its three scopes, the
 *   firm, the 404);
 * - vagues: lime waves, the explanation of a tonne, the dossier sent.
 *
 * Added on 23 Nov 2026 for the "planches" (src/lib/plates.ts), placed by
 * character (full map: docs/design/website-v9-planches.md):
 * - nervure: the leaf in sharp detail, the calculation traced to its source;
 *   only behind a small opaque card, never under running text;
 * - elan: dark grass in motion, the trajectory toward 2030 (a night plate);
 * - eclaircie: a white bloom on green, the light behind the featured offer;
 * - clairiere: the palest grain, the calm ground for the longest text (the
 *   mission phases).
 *
 * Added on 24 Nov 2026:
 * - jade: the calm jade blur (its baked grid melted away), the close of every
 *   page (components/closing.tsx): the calmest ground for a list and a call.
 *
 * Files: public/images/ambiance/{name}-{large|haut}-{width}.{avif,webp},
 * encoded from the originals (abstract blurs turned a quarter for the wide
 * versions, so they keep their full resolution). Self-hosted (CSP img-src 'self').
 */
import type { InstrumentName } from "@/components/page-instruments";

export type AmbianceName = "feuille" | "vagues" | "champ" | "voile" | "lumiere" | "nervure" | "elan" | "eclaircie" | "clairiere" | "jade";
export type AmbianceShape = "large" | "haut";

type Shape = { widths: readonly [number, number]; width: number; height: number };

export const ambiances: Record<AmbianceName, Record<AmbianceShape, Shape>> = {
  feuille: {
    large: { widths: [1600, 900], width: 1600, height: 1000 },
    haut: { widths: [896, 600], width: 896, height: 1194 },
  },
  vagues: {
    large: { widths: [1376, 800], width: 1376, height: 768 },
    haut: { widths: [768, 480], width: 768, height: 1376 },
  },
  champ: {
    large: { widths: [1600, 900], width: 1600, height: 1000 },
    haut: { widths: [896, 600], width: 896, height: 1200 },
  },
  voile: {
    large: { widths: [1920, 1000], width: 1920, height: 1072 },
    haut: { widths: [768, 480], width: 768, height: 1376 },
  },
  lumiere: {
    large: { widths: [1920, 1000], width: 1920, height: 1081 },
    haut: { widths: [768, 480], width: 768, height: 1364 },
  },
  nervure: {
    large: { widths: [1440, 900], width: 1440, height: 1000 },
    haut: { widths: [1000, 640], width: 1000, height: 1330 },
  },
  elan: {
    large: { widths: [1200, 735], width: 1200, height: 800 },
    haut: { widths: [600, 400], width: 600, height: 800 },
  },
  eclaircie: {
    large: { widths: [1600, 900], width: 1600, height: 1000 },
    haut: { widths: [676, 480], width: 676, height: 1200 },
  },
  clairiere: {
    large: { widths: [1600, 900], width: 1600, height: 900 },
    haut: { widths: [736, 480], width: 736, height: 1308 },
  },
  jade: {
    large: { widths: [1600, 900], width: 1600, height: 900 },
    haut: { widths: [736, 480], width: 736, height: 1308 },
  },
};

/* Inner page headers: the plate under each page's instrument, and the line written under the plate. */
export const pageAmbiance: Record<InstrumentName, { name: AmbianceName; note: string }> = {
  plateforme: { name: "voile", note: "Collecte, contrôle et calcul dans un seul espace" },
  solutions: { name: "lumiere", note: "Trois parcours, toujours précédés d’un cadrage" },
  methodologie: { name: "feuille", note: "Chaque tonne remonte à sa source" },
  cabinet: { name: "champ", note: "El Jadida, au plus près de vos sites" },
  contact: { name: "vagues", note: "Un premier échange, sans engagement" },
  offres: { name: "vagues", note: "Une proposition chiffrée après le cadrage" },
};

/* Demonstration on /plateforme: the three things to try, listed above the demo's plate. */
export const demoSteps = ["Choisissez un rôle : cliente, consultante ou vérificateur", "Ouvrez le bilan 2025", "Suivez une donnée de la saisie au rapport"];

