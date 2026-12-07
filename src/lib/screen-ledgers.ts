/*
 * The platform's screens, drawn as ledgers (7 Dec 2026). The site shows no
 * fictitious data any more (the user's decision): the 4K captures of the
 * demonstration company are gone. Each panel now shows what a screen holds —
 * its named columns, the kinds of rows it lists and the states it gives them —
 * with no company, no person and no figure. Every line describes the product
 * or the method, in the words the rest of the site already uses.
 */
import { editorialPages } from "./editorial";
import { plans } from "./offers";

/** A state's meaning: done (green), to check (amber), waiting (no colour). */
export type LedgerTone = "ok" | "check" | "wait";

export type LedgerRow = {
  cells: string[];
  state?: { label: string; tone: LedgerTone };
};

export type ScreenLedger = {
  /** The screen's or document's name, in its top bar and its caption. */
  title: string;
  /** "screen": a screen of the platform; "document": a document it produces. */
  kind: "screen" | "document";
  columns: string[];
  rows: LedgerRow[];
};

const ok = (label: string) => ({ label, tone: "ok" as const });
const check = (label: string) => ({ label, tone: "check" as const });
const wait = (label: string) => ({ label, tone: "wait" as const });

/* The six steps of the method page, read from its own sections ("01 · Définir…"). */
const methodSteps = (editorialPages.find((page) => page.slug === "methodologie")?.sections ?? [])
  .map((section) => section.title.split(" · "))
  .filter((parts) => parts.length === 2)
  .map((cells) => ({ cells }));

export const screenLedgers = {
  /* ---------- The five modules (home) ---------- */
  collecte: {
    title: "Collecte guidée",
    kind: "screen",
    columns: ["Source", "Responsable", "Pièce attendue", "État"],
    rows: [
      { cells: ["Électricité", "Services généraux", "Factures du fournisseur"], state: ok("Reçue") },
      { cells: ["Gazole des véhicules", "Logistique", "Relevés des cartes carburant"], state: wait("En attente") },
      { cells: ["Gaz et GPL", "Maintenance", "Bons de livraison"], state: check("À compléter") },
      { cells: ["Fluides frigorigènes", "Maintenance", "Rapports de recharge"], state: wait("En attente") },
    ],
  },
  controle: {
    title: "Contrôle qualité",
    kind: "screen",
    columns: ["Contrôle", "Ce qui est relevé", "Suite"],
    rows: [
      { cells: ["Unités", "Une unité incompatible avec la source"], state: check("À corriger") },
      { cells: ["Périodes", "Deux relevés qui se chevauchent"], state: check("À vérifier") },
      { cells: ["Doublons", "Une même pièce saisie deux fois"], state: ok("Corrigé") },
      { cells: ["Écarts", "Une consommation inhabituelle"], state: check("À justifier") },
    ],
  },
  calcul: {
    title: "Calcul traçable",
    kind: "screen",
    columns: ["Donnée d’activité", "Facteur d’émission", "Unité", "Pièce"],
    rows: [
      { cells: ["Électricité achetée", "Électricité du réseau, FM6E v17", "kWh", "Facture"] },
      { cells: ["Gazole", "Combustion du gazole, FM6E v17", "litre", "Relevé"] },
      { cells: ["Gaz naturel", "Combustion et amont, FM6E v17", "kWh PCI", "Facture"] },
      { cells: ["Fluide frigorigène", "PRG du fluide, GIEC", "kg", "Rapport"] },
    ],
  },
  plan: {
    title: "Plan de réduction",
    kind: "screen",
    columns: ["Action", "Poste visé", "Porteur", "Suivi"],
    rows: [
      { cells: ["Variateurs sur les moteurs", "Électricité", "Maintenance"], state: ok("Engagée") },
      { cells: ["Fluides à faible PRG", "Froid", "Maintenance"], state: wait("Planifiée") },
      { cells: ["Électricité renouvelable", "Scope 2", "Direction"], state: wait("À l’étude") },
      { cells: ["Tournées optimisées", "Transport", "Logistique"], state: wait("À l’étude") },
    ],
  },
  macf: {
    title: "MACF / CBAM",
    kind: "screen",
    columns: ["Catégorie MACF", "Ce qui est réuni", "État"],
    rows: [
      { cells: ["Fer et acier", "Production, intrants et énergie de l’installation"], state: ok("Prête à transmettre") },
      { cells: ["Aluminium", "Production et intrants"], state: check("À compléter") },
      { cells: ["Engrais", "Production et énergie"], state: wait("En attente") },
      { cells: ["Ciment", "Production et combustibles"], state: wait("En attente") },
    ],
  },

  /* ---------- Page heads and the access block ---------- */
  tableau: {
    title: "Tableau de bord",
    kind: "screen",
    columns: ["Bloc", "Ce qu’il montre"],
    rows: [
      { cells: ["Total et trois scopes", "Recalculés à chaque saisie, comparés à l’année de référence"] },
      { cells: ["Fiabilité", "La part des tonnes appuyée par une pièce"] },
      { cells: ["Trajectoire", "L’objectif de réduction et ce qu’il reste à réduire"] },
      { cells: ["Étapes du bilan", "De la collecte à la revue par la consultante"] },
    ],
  },
  etapes: {
    title: "Étapes du bilan",
    kind: "screen",
    columns: ["Étape", "Qui s’en charge", "Ce qui en sort"],
    rows: [
      { cells: ["Collecte", "Votre équipe", "Les données et leurs pièces"] },
      { cells: ["Contrôle qualité", "Votre équipe", "Les anomalies corrigées ou justifiées"] },
      { cells: ["Revue", "Consultante SafePerform", "Les commentaires, puis la validation"] },
      { cells: ["Vérification", "Vérificateur indépendant", "Un avis sur un échantillon de lignes"] },
      { cells: ["Rapport", "La plateforme", "Le rapport ISO 14064-1 et son attestation"] },
    ],
  },
  parcours: {
    title: "Parcours",
    kind: "screen",
    columns: ["Parcours", "Périmètre", "Pour qui"],
    /* The scope never breaks inside its cell ("Scopes 1 et 2" on one line). */
    rows: plans.map((plan) => ({ cells: [plan.name, plan.scope.replace(/ /g, "\u00a0"), plan.forWho] })),
  },
  methode: {
    title: "Méthode de calcul",
    kind: "screen",
    columns: ["Étape", "Ce qui est fait"],
    rows: methodSteps,
  },

  /* ---------- Pourquoi SPS-CARBON: the ISO bridge ---------- */
  iso: {
    title: "Rapport ISO 14064-1",
    kind: "document",
    columns: ["Dans le rapport", "Dans votre système ISO"],
    rows: [
      { cells: ["Périmètre du bilan", "ISO 14001, § 4.3 : domaine d’application"] },
      { cells: ["Usages de l’énergie", "ISO 50001, § 6.3 : revue énergétique"] },
      { cells: ["Objectifs de réduction", "ISO 14001, § 6.2 : objectifs environnementaux"] },
      { cells: ["Résultats et suivi", "§ 9.3 : revue de direction"] },
    ],
  },

  /* ---------- Solutions: the four documents, as their contents ---------- */
  rapport: {
    title: "Rapport de bilan carbone",
    kind: "document",
    columns: ["Chapitre", "Ce qu’il contient"],
    rows: [
      { cells: ["Synthèse", "Les résultats, écrits pour la direction"] },
      { cells: ["Périmètre", "Les sites, la période et les sources retenues"] },
      { cells: ["Résultats", "Par scope, par site et par source"] },
      { cells: ["Fiabilité", "La part estimée, clairement indiquée"] },
      { cells: ["Priorités", "Les postes sur lesquels agir d’abord"] },
    ],
  },
  annexe: {
    title: "Annexe méthodologique",
    kind: "document",
    columns: ["Chapitre", "Ce qu’il contient"],
    rows: [
      { cells: ["Périmètre", "L’organisation, les sites et la période"] },
      { cells: ["Facteurs", "La source, la version et l’unité de chaque facteur"] },
      { cells: ["Hypothèses", "Les estimations et les règles de conversion"] },
      { cells: ["Exclusions", "Ce qui est exclu, et pourquoi"] },
      { cells: ["Limites", "Ce que le bilan ne permet pas de conclure"] },
    ],
  },
  "plan-document": {
    title: "Plan de réduction",
    kind: "document",
    columns: ["Chapitre", "Ce qu’il contient"],
    rows: [
      { cells: ["Actions", "Les actions prioritaires, par poste"] },
      { cells: ["Porteurs", "Un responsable pour chaque action"] },
      { cells: ["Échéances", "Le calendrier de mise en œuvre"] },
      { cells: ["Effet attendu", "Une hypothèse, séparée des émissions constatées"] },
      { cells: ["Suivi", "L’avancement, d’une année sur l’autre"] },
    ],
  },
  "fiche-macf": {
    title: "Fiche produit MACF",
    kind: "document",
    columns: ["Chapitre", "Ce qu’il contient"],
    rows: [
      { cells: ["Produits", "Les produits concernés, par code douanier"] },
      { cells: ["Production", "Les données de production et d’intrants, contrôlées"] },
      { cells: ["Émissions", "Les émissions de chaque produit, calculées à l’installation"] },
      { cells: ["Dossier", "Le dossier technique à remettre au client européen"] },
    ],
  },
} satisfies Record<string, ScreenLedger>;

export type LedgerId = keyof typeof screenLedgers;

/* The ledger at the head of each inner page (the firm and contact pages keep their own figure). */
export const pageLedgers: Partial<Record<string, LedgerId>> = {
  plateforme: "tableau",
  solutions: "parcours",
  methodologie: "methode",
};

/** The quiet line under a drawn ledger: says what it is, never a capture. */
export function ledgerCaption(id: LedgerId) {
  const ledger: ScreenLedger = screenLedgers[id];
  return `${ledger.title} · ${ledger.kind === "document" ? "sommaire du document" : "schéma de l’écran"}`;
}
