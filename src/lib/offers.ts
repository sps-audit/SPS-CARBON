/*
 * The three formulas, what each one includes, and the options that can be added.
 * Shared by the home page (summary cards) and /offres (comparison and builder).
 * No price is published: every mission is quoted after a scoping call.
 */

export type PlanId = "essentiel" | "complet" | "macf";

export type Plan = {
  id: PlanId;
  name: string;
  /** The name on the phone switch of the comparison (one word). */
  short: string;
  scope: string;
  forWho: string;
  /** "Pour vous si…": the situation in the client's words. */
  forYou: string;
  text: string;
  items: string[];
  /** What the client receives, in concrete terms (the plan columns). */
  deliverables: string[];
  href: string;
  featured?: boolean;
  badge?: string;
  /** Index in the contact form's subject list (see contact-form.tsx). */
  subject: number;
};

export const plans: Plan[] = [
  {
    id: "essentiel",
    name: "Bilan essentiel",
    short: "Essentiel",
    scope: "Scopes 1 et 2",
    forWho: "Un premier bilan, sans équipe environnement dédiée.",
    forYou: "C’est votre premier bilan, ou vous voulez d’abord mesurer vos sites et votre énergie.",
    text: "Vos opérations et votre énergie : combustibles, véhicules, procédés, électricité. La base de toute démarche carbone.",
    items: ["Périmètre et collecte guidée", "Calculs et hypothèses documentés", "Restitution à la direction"],
    deliverables: [
      "Vos émissions directes et celles de votre électricité, site par site",
      "Chaque tonne reliée à sa facture et à son facteur",
      "Vos premières priorités de réduction",
      "Le rapport et sa présentation à la direction",
    ],
    href: "/solutions#inventaire-essentiel",
    subject: 0,
  },
  {
    id: "complet",
    name: "Bilan complet",
    short: "Complet",
    scope: "Scopes 1, 2 et 3",
    forWho: "Répondre à vos clients et agir sur toute la chaîne de valeur.",
    forYou: "Un client, une banque ou votre direction vous demande l’empreinte complète, achats et transports compris.",
    text: "Toute la chaîne de valeur : achats, transport, déchets, déplacements. Avec les catégories qui comptent vraiment pour vous.",
    items: ["Examen des quinze catégories", "Collecte auprès des contributeurs", "Plan de réduction priorisé"],
    deliverables: [
      "Tout le bilan essentiel",
      "Les quinze catégories du Scope 3 examinées, les significatives calculées",
      "La collecte auprès de vos fournisseurs et sous-traitants",
      "Un plan de réduction priorisé",
      "Des réponses argumentées aux questionnaires de vos clients",
    ],
    href: "/solutions#chaine-de-valeur",
    featured: true,
    badge: "Le plus complet",
    subject: 1,
  },
  {
    id: "macf",
    name: "Accompagnement MACF",
    short: "MACF",
    scope: "Export vers l’UE",
    forWho: "Transmettre des données fiables à votre client européen.",
    forYou: "Vous exportez vers l’Union européenne des produits concernés par le MACF, et votre importateur vous demande vos données.",
    text: "Pour les marchandises concernées par le CBAM : les données de production à transmettre à votre client européen.",
    items: ["Analyse des produits concernés", "Données de production et intrants", "Dossier technique"],
    deliverables: [
      "La liste de vos produits concernés, par code douanier",
      "Les émissions de chaque produit, calculées à l’installation",
      "Vos données de production et d’intrants, contrôlées",
      "Le dossier technique à remettre à votre client européen",
    ],
    href: "/solutions#cbam",
    subject: 2,
  },
];

/* true = included, false = not included, string = included with a precision. */
export type Cell = boolean | string;

export const comparisonGroups: { title: string; rows: { label: string; cells: [Cell, Cell, Cell] }[] }[] = [
  {
    title: "Ce que nous mesurons",
    rows: [
      { label: "Scope 1 : combustibles, véhicules, procédés, fluides frigorigènes", cells: [true, true, "Installations concernées"] },
      { label: "Scope 2 : électricité achetée", cells: [true, true, "Électricité des procédés"] },
      { label: "Scope 3 : examen des quinze catégories", cells: [false, true, false] },
      { label: "Émissions intrinsèques par produit", cells: [false, false, true] },
    ],
  },
  {
    title: "La méthode",
    rows: [
      { label: "Cadrage du périmètre et de la période", cells: [true, true, true] },
      { label: "Collecte guidée, site par site", cells: [true, true, true] },
      { label: "Contrôle de la qualité des données avant calcul", cells: [true, true, true] },
      { label: "Calcul traçable : facteurs, sources, hypothèses", cells: [true, true, true] },
      { label: "Collecte auprès des fournisseurs et sous-traitants", cells: [false, true, "Fournisseurs d’intrants"] },
    ],
  },
  {
    title: "Ce que vous recevez",
    rows: [
      { label: "Rapport de bilan carbone", cells: [true, true, false] },
      { label: "Annexe méthodologique", cells: [true, true, true] },
      { label: "Plan de réduction", cells: ["Premières priorités", "Plan priorisé", false] },
      { label: "Dossier technique pour le client européen", cells: [false, false, true] },
    ],
  },
  {
    title: "L’accompagnement",
    rows: [
      { label: "Appui de nos consultants à chaque étape", cells: [true, true, true] },
      { label: "Restitution des résultats à la direction", cells: [true, true, true] },
      { label: "Réponse argumentée aux questionnaires de vos clients", cells: [false, true, "Volet produit"] },
    ],
  },
];

/* What every formula includes: said once, not repeated in each column. */
export const included = [
  { title: "Un cadrage", text: "Le périmètre, la période et les données à réunir, fixés avec vous avant de commencer." },
  { title: "Une collecte guidée", text: "Site par site, chaque contributeur sait quoi fournir et pour quand." },
  { title: "Un contrôle avant calcul", text: "Doublons, unités, écarts : les données sont vérifiées avant d’entrer dans le bilan." },
  { title: "Un calcul traçable", text: "Facteurs, sources et hypothèses écrits noir sur blanc, prêts pour une relecture." },
  { title: "Un consultant à chaque étape", text: "Un consultant SafePerform suit votre mission, de la collecte à la restitution." },
  { title: "Une restitution à la direction", text: "Les résultats, leurs limites et les priorités, présentés à ceux qui décident." },
];

/* The comparison keeps only the rows where the formulas differ; the rest is in `included`. */
export const differences = comparisonGroups
  .map((group) => ({ ...group, rows: group.rows.filter((row) => !row.cells.every((cell) => cell === true)) }))
  .filter((group) => group.rows.length > 0);

/* How a mission starts: from the first call to the written proposal (steps 1 and 2 of lib/steps.ts). */
export const start = {
  title: "Du premier appel à la proposition",
  lead: "Vous savez ce que vous payez avant de vous engager.",
};

export type Option = { id: string; name: string; text: string };

export const options: Option[] = [
  { id: "sites", name: "Sites supplémentaires", text: "Chaque site ajouté au périmètre, avec ses compteurs, ses véhicules et ses équipements." },
  { id: "update", name: "Mise à jour annuelle", text: "Le bilan de l’année suivante, comparable au premier, avec l’explication des écarts." },
  { id: "workshop", name: "Atelier plan d’action", text: "Une séance de travail avec vos équipes pour choisir, chiffrer et attribuer les actions." },
  { id: "training", name: "Formation de vos équipes", text: "Les bases du bilan carbone et de l’ISO 14064-1 pour les personnes qui collectent et pilotent." },
  { id: "verification", name: "Préparation à la vérification", text: "Un dossier organisé pour l’organisme indépendant qui vérifiera votre déclaration." },
  { id: "iso", name: "Lien avec vos systèmes ISO", text: "Le carbone intégré à vos démarches ISO 14001, 9001 ou 45001 et à la revue de direction." },
];

export const priceDrivers = [
  { title: "Le nombre de sites", text: "Usines, entrepôts, agences : chaque site apporte ses compteurs, ses véhicules et ses équipements." },
  { title: "Les sources à examiner", text: "Scopes 1 et 2 seulement, ou toute la chaîne de valeur avec les catégories du Scope 3." },
  { title: "L’état de vos données", text: "Factures réunies et tableaux à jour, ou documents à rassembler auprès de plusieurs services." },
  { title: "Les livrables attendus", text: "Rapport, plan d’action, réponse à un client, dossier technique MACF ou préparation à une vérification." },
];
