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

/** The firm, in the words of the slides given on 22 Dec 2026. */
export const firm = {
  title: "Un cabinet d’expertise à vos côtés pour chaque bilan carbone",
  lead: "SPS-CARBON est une plateforme développée par le cabinet marocain SAFEPERFORM SOLUTIONS, fort de plus de 20 ans d’expérience dans le conseil, la formation et l’audit en management QHSE et RSE.",
  trades: [
    { name: "Audit", text: "Nous assurons la vérification et la fiabilité de vos données selon une approche professionnelle d’audit." },
    {
      name: "Conseil",
      text: "Nous accompagnons vos équipes dans la réalisation de votre bilan carbone, en tenant compte des spécificités de votre organisation.",
    },
    {
      name: "Formation",
      text: "Nous développons les compétences de vos équipes pour les rendre autonomes dans la réalisation de leur bilan carbone.",
    },
    {
      name: "Méthodologie",
      text: "Nous adoptons une démarche rigoureuse et traçable, adaptée aux réalités marocaines et aux exigences des experts.",
    },
  ],
  references: "Références du cabinet SAFEPERFORM SOLUTIONS",
};

/** The firm's references, as listed on the slides given on 22 Dec 2026: 40, so the wall stays full in 8, 5 or 4 columns. */
export const clients = [
  { file: "bank-al-maghrib", name: "Bank Al-Maghrib", width: 274, height: 160 },
  { file: "tanger-med", name: "Tanger Med Port Authority", width: 248, height: 59 },
  { file: "lesieur", name: "Lesieur", width: 121, height: 115 },
  { file: "bmci", name: "BMCI", width: 272, height: 78 },
  { file: "ofppt", name: "OFPPT", width: 244, height: 164 },
  { file: "afnor", name: "Groupe AFNOR", width: 316, height: 113 },
  { file: "azura", name: "Azura", width: 306, height: 129 },
  { file: "savola", name: "Savola", width: 174, height: 75 },
  { file: "onssa", name: "ONSSA", width: 192, height: 81 },
  { file: "copag", name: "Copag", width: 198, height: 199 },
  { file: "domaines-agricoles", name: "Les Domaines Agricoles", width: 271, height: 147 },
  { file: "dalia", name: "Dalia", width: 203, height: 146 },
  { file: "moov-africa", name: "Moov Africa", width: 244, height: 115 },
  { file: "oulmes", name: "Les Eaux Minérales d’Oulmès", width: 87, height: 102 },
  { file: "certitrust", name: "Certi-Trust", width: 345, height: 116 },
  { file: "sofalim", name: "Sofalim", width: 262, height: 102 },
  { file: "cmgp", name: "CMGP Group", width: 296, height: 86 },
  { file: "isem", name: "Institut Supérieur d’Études Maritimes", width: 201, height: 199 },
  { file: "zalar", name: "Zalar Holding", width: 344, height: 146 },
  { file: "agence-urbaine", name: "Agence urbaine de Rabat-Salé", width: 160, height: 160 },
  { file: "fromital", name: "Fromital", width: 326, height: 138 },
  { file: "alhanini", name: "Alhanini", width: 149, height: 112 },
  { file: "maymana", name: "Maymana", width: 321, height: 121 },
  { file: "excelo", name: "Excelo", width: 139, height: 124 },
  { file: "rio-engineering", name: "Rio Engineering", width: 420, height: 100 },
  { file: "geo-lambert", name: "Geo Lambert", width: 160, height: 152 },
  { file: "kamps", name: "Kamps", width: 200, height: 67 },
  { file: "fes-prune", name: "Fes Prune", width: 213, height: 187 },
  { file: "cumelt", name: "Cumelt Maroc", width: 279, height: 143 },
  { file: "ema-chocolate", name: "EMA Chocolate", width: 264, height: 151 },
  { file: "dallant", name: "Dallant", width: 342, height: 117 },
  { file: "laboratoire-qee", name: "Laboratoire QEE", width: 86, height: 164 },
  { file: "proxirest", name: "Proxirest", width: 420, height: 118 },
  { file: "yam-industries", name: "Yam Industries", width: 290, height: 143 },
  { file: "fun-fries", name: "Fun Fries", width: 303, height: 132 },
  { file: "wings", name: "Wings", width: 193, height: 207 },
  { file: "moulins-doukkarat", name: "Moulins Doukkarat", width: 346, height: 116 },
  { file: "auteleb", name: "Auteleb", width: 122, height: 115 },
  { file: "souss-agriproducts", name: "Souss Agriproducts", width: 280, height: 24 },
  { file: "ricamaroc", name: "Ricamaroc", width: 126, height: 168 },
];

/** The photographs of the site: free to use under the Unsplash licence, credited in the legal notice. */
export const photoCredits = [
  "Plateau et montagnes : Matthew Stephenson, Unsplash.",
  "Brume sur la vallée : Bradley Pritchard Jones, Unsplash.",
];
