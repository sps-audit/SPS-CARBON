/* The words of the home page: the platform in four steps, the three offers, the firm's references. */

export const steps = [
  {
    title: "Vous ajoutez vos factures",
    text: "Électricité, carburant, transport : en PDF, en photo ou depuis Excel. Avec Plus et Max, SPS IA lit le document et prépare la saisie ; vous validez.",
  },
  {
    title: "Les données se rangent",
    text: "Chaque ligne trouve son poste, son unité et son mois. Le document reste attaché comme preuve.",
  },
  {
    title: "Le calcul s’écrit devant vous",
    text: "Quantité, facteur, résultat : rien n’est caché, la source du facteur non plus. Un consultant SafePerform relit.",
  },
  {
    title: "Vous décidez",
    text: "Les plus gros postes d’abord, un plan de réduction suivi, un rapport prêt en Excel, Word ou PowerPoint.",
  },
];

export type OfferId = "go" | "plus" | "max";

/*
 * The three offers (note of the direction, 20 Dec 2026): Go, a simple
 * calculation without AI; Plus, with SPS IA; Max, the advanced one. No price is
 * published. What each one holds is to be confirmed by the direction.
 */
export const offers: { id: OfferId; name: string; line: string; ia: string; forYou: string; base?: string; items: string[] }[] = [
  {
    id: "go",
    name: "Go",
    line: "Le calcul simple",
    ia: "0 IA",
    forYou: "C’est votre premier bilan",
    items: [
      "Vos factures ajoutées et rangées",
      "Saisie automatique : unités converties, facteurs proposés",
      "Calcul des Scopes 1 et 2",
      "Rapport Excel et Word",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    line: "Le bilan avec SPS IA",
    ia: "Avec SPS IA",
    forYou: "Plusieurs sites ou équipes participent",
    base: "Tout Go, et",
    items: [
      "SPS IA lit vos factures et prépare la saisie",
      "SPS IA répond à vos questions",
      "Un lien de collecte pour chaque équipe",
      "Plan de réduction, suivi d’une année à l’autre",
    ],
  },
  {
    id: "max",
    name: "Max",
    line: "La démarche avancée",
    ia: "Avec SPS IA",
    forYou: "Un client ou l’Europe vous demande vos chiffres",
    base: "Tout Plus, et",
    items: [
      "Scope 3 et fournisseurs",
      "Empreinte produit et MACF",
      "Lien avec ISO 14001 et ISO 50001",
      "Dossier prêt pour la vérification",
    ],
  },
];

/** Companies named on the firm's own site, safe-perform.com (« Ils nous font confiance »). */
export const clients = [
  { file: "bank-al-maghrib", name: "Bank Al-Maghrib", width: 274, height: 160 },
  { file: "savola", name: "Savola", width: 174, height: 75 },
  { file: "azura", name: "Azura", width: 306, height: 129 },
  { file: "dalia", name: "Dalia", width: 203, height: 146 },
  { file: "zalar", name: "Zalar Holding", width: 344, height: 146 },
  { file: "fromital", name: "Fromital", width: 326, height: 138 },
  { file: "agence-urbaine", name: "Agence urbaine de Rabat-Salé", width: 160, height: 160 },
  { file: "sofalim", name: "Sofalim", width: 262, height: 102 },
  { file: "proxirest", name: "Proxirest", width: 420, height: 118 },
  { file: "rio-engineering", name: "Rio Engineering", width: 420, height: 100 },
];

/** The photographs of the site: free to use under the Unsplash licence, credited in the legal notice. */
export const photoCredits = [
  "Plateau et montagnes : Matthew Stephenson, Unsplash.",
  "Brume sur la vallée : Bradley Pritchard Jones, Unsplash.",
];
