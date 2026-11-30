/*
 * Real screens of SPS-CARBON (v11, 28 Nov 2026): 4K captures of the platform's
 * demonstration (Conserverie Atlas, fictional company, FM6E v17 factors),
 * from SPS-CARBON-ressources/Captures, encoded to public/images/ecrans at
 * 1280 and 2400 px (AVIF, WebP). Never redrawn: these are the product.
 */
export type ScreenId =
  | "tableau-de-bord"
  | "collecte-guidee"
  | "facteurs-emission"
  | "controle-qualite"
  | "justificatifs"
  | "flux-emissions"
  | "ecarts"
  | "plan-reduction"
  | "verification"
  | "rapport-iso"
  | "macf-cbam"
  | "attestation";

export const screens: Record<ScreenId, { label: string; alt: string }> = {
  "tableau-de-bord": {
    label: "Tableau de bord",
    alt: "Tableau de bord du bilan 2025 de Conserverie Atlas dans SPS-CARBON : 9 146 tCO₂e, les étapes du bilan, la répartition par scope.",
  },
  "collecte-guidee": {
    label: "Collecte guidée",
    alt: "Collecte guidée dans SPS-CARBON : chaque source du bilan avec son responsable, son échéance et son état.",
  },
  "facteurs-emission": {
    label: "Facteurs d’émission",
    alt: "Bibliothèque des facteurs d’émission de SPS-CARBON, avec leur source, leur unité et leur incertitude.",
  },
  "controle-qualite": {
    label: "Contrôle qualité",
    alt: "Contrôle qualité dans SPS-CARBON : les anomalies relevées avant le calcul, à corriger ou à justifier.",
  },
  justificatifs: {
    label: "Justificatifs",
    alt: "Justificatifs dans SPS-CARBON : la part des tonnes appuyées par une pièce, ligne par ligne.",
  },
  "flux-emissions": {
    label: "D’où viennent les émissions",
    alt: "Diagramme de flux de SPS-CARBON : les émissions de Conserverie Atlas, des sites aux sources puis aux scopes.",
  },
  ecarts: {
    label: "Analyse des écarts",
    alt: "Analyse des écarts dans SPS-CARBON : ce qui explique le passage de 9 104 à 9 146 tCO₂e entre 2024 et 2025.",
  },
  "plan-reduction": {
    label: "Plan de réduction",
    alt: "Plan de réduction dans SPS-CARBON : l’objectif de −30 % en 2030, la trajectoire et le coût par tonne évitée.",
  },
  verification: {
    label: "Vérification",
    alt: "Espace de vérification de SPS-CARBON : l’échantillon de lignes contrôlées par un vérificateur indépendant.",
  },
  "rapport-iso": {
    label: "Rapport ISO 14064-1",
    alt: "Rapport de bilan généré par SPS-CARBON selon l’ISO 14064-1, prêt pour la direction.",
  },
  "macf-cbam": {
    label: "MACF / CBAM",
    alt: "Module MACF de SPS-CARBON : les émissions intrinsèques des produits exportés vers l’Union européenne.",
  },
  attestation: {
    label: "Attestation",
    alt: "Attestation de bilan émise par SPS-CARBON, avec son code de vérification.",
  },
};

/* The real screen at the head of each inner page (the firm and contact pages keep their own figure). */
export const pageScreens: Partial<Record<string, ScreenId>> = {
  plateforme: "flux-emissions",
  solutions: "rapport-iso",
  offres: "plan-reduction",
  methodologie: "facteurs-emission",
};

/* The platform page's gallery: the bilan, screen by screen. */
export const gallery: ScreenId[] = ["tableau-de-bord", "justificatifs", "ecarts", "verification", "macf-cbam", "attestation"];
