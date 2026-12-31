/* The words of the home page: the platform in four steps, the three offers, the firm's references. */

/** `stage` is the step of the platform each one belongs to: it gives its colour (tokens.css), never its place in the list. */
export const steps: { stage: "collecter" | "calculer" | "agir"; title: string; text: string }[] = [
  {
    stage: "collecter",
    title: "Vous ajoutez vos factures",
    text: "Électricité, carburant, transport : en PDF, en photo ou depuis Excel. Avec Max, SPS IA lit le document et prépare la saisie ; vous validez.",
  },
  {
    stage: "collecter",
    title: "Les données se rangent",
    text: "Chaque ligne trouve son poste, son unité et son mois. Le document reste attaché comme preuve.",
  },
  {
    stage: "calculer",
    title: "Votre bilan s’établit",
    text: "Chaque poste reçoit ses émissions. Un cabinet d’audit répond de la plateforme ; avec Plus et Max, un consultant SPS relit le bilan.",
  },
  {
    stage: "agir",
    title: "Vous décidez",
    text: "Les plus gros postes d’abord, un rapport prêt en Excel et en PDF. Avec Plus et Max, un plan d’action suivi.",
  },
];

export type OfferId = "go" | "plus" | "max";

/*
 * The three offers (30 Dec 2026, the user's board): Go, one site; Plus, several
 * sites; Max, groups and exporters. Each one holds the previous one. No price
 * and no slogan. A line stands here only if the platform, or a consultant of
 * the firm, does it under that offer (platform, src/app/plans.js). `call` is
 * the button; `sites` and `users` are the limits the last line of each list
 * says, for the subscription form; null = no limit.
 */
export const offers: {
  id: OfferId;
  name: string;
  line: string;
  base?: string;
  items: string[];
  call: string;
  sites: number | null;
  users: number | null;
}[] = [
  {
    id: "go",
    name: "Go",
    line: "Pour 1 site",
    items: [
      "Ajoutez vos données et vos factures",
      "Scopes 1 et 2\u00a0: électricité, gasoil, essence, gaz",
      "Tableau de bord mensuel",
      "Rapport Excel et PDF",
      "1 site, 2 utilisateurs",
    ],
    call: "Souscrire à Go",
    sites: 1,
    users: 2,
  },
  {
    id: "plus",
    name: "Plus",
    line: "Pour plusieurs sites",
    base: "Tout Go, et\u00a0:",
    items: [
      "Scope 3 essentiel\u00a0: achats, transport, déplacements, déchets",
      "Présentation prête pour votre CODIR",
      "Plan d’action\u00a0: responsables, délais et avancement",
      "Alertes réglementaires avec SPS-REGLO",
      "Bilan relu et expliqué en réunion par un consultant SPS",
      "5 sites, 10 utilisateurs",
    ],
    call: "Souscrire à Plus",
    sites: 5,
    users: 10,
  },
  {
    id: "max",
    name: "Max",
    line: "Pour les groupes et les exportateurs",
    base: "Tout Plus, et\u00a0:",
    items: [
      "Scope 3 complet, avec vos fournisseurs",
      "SPS IA complète\u00a0: elle lit, répond, repère les erreurs et rédige",
      "Plan d’action chiffré sur 24 mois\u00a0: CO₂ évité, coût et priorité",
      "Empreinte produit et données MACF\u00a0: acier, aluminium, ciment, engrais",
      "Dossier prêt pour la vérification par un organisme tiers",
      "Données utiles pour vos certifications ISO 14001 et ISO 50001",
      "Consultant SPS dédié, revue chaque semestre",
      "Sites et utilisateurs selon vos besoins",
    ],
    call: "Demander un devis",
    sites: null,
    users: null,
  },
];

/** Under the three offers. */
export const offersNote = {
  lead: "Premier échange gratuit de 30\u00a0minutes, sans engagement.",
  text: "Calculs basés sur l’ISO\u00a014064-1 et le GHG Protocol.",
};

/*
 * The request that closes the page (27 Dec 2026, the user): one sheet, two
 * positions, each named by where the visitor stands. A demo, to see before
 * choosing; a subscription, once the offer is chosen. `steps` is what happens
 * next, in the order it happens; the subscription page shows the same three.
 * `title` names the section for screen readers only: nothing is printed above
 * the lead (31 Dec 2026, the user).
 */
export type WayId = "demo" | "souscrire";

export const wayIds: WayId[] = ["demo", "souscrire"];

export const request: {
  title: string;
  lead: string;
  ways: Record<WayId, { situation: string; name: string; intro: string; steps: { title: string; text: string }[] }>;
} = {
  title: "Demander une démo ou souscrire",
  lead: "Deux demandes sont possibles\u00a0: voir la plateforme avec un consultant avant de choisir, ou souscrire à l’offre que vous avez retenue.",
  ways: {
    demo: {
      situation: "Je veux voir d’abord",
      name: "Demander une démo",
      intro: "Une demande courte, pour en savoir plus avant de choisir.",
      steps: [
        { title: "Un consultant SafePerform vous contacte", text: "Vous convenez ensemble d’un moment." },
        { title: "Il vous montre la plateforme", text: "Il répond à vos questions au fil de la démonstration." },
        { title: "Vous comparez les trois offres", text: "Go, Plus et Max, avec lui, avant de choisir." },
      ],
    },
    souscrire: {
      situation: "J’ai choisi mon offre",
      name: "Souscrire",
      intro: "Indiquez votre offre. La demande se poursuit sur la page suivante.",
      steps: [
        { title: "Vous décrivez votre entreprise", text: "L’offre choisie, votre activité, vos sites et votre ICE." },
        { title: "Vous recevez votre devis", text: "Nous l’établissons pour votre entreprise et vous l’envoyons par e-mail." },
        { title: "Nous ouvrons votre espace", text: "Une fois le devis accepté, votre invitation arrive par e-mail." },
      ],
    },
  },
};

/**
 * The film shown after a demo request (the user, 31 Dec 2026): how the platform is used with Go, Plus and Max. Two cuts of
 * the same film, wide and upright for phones. It names no price and no figure. The subscription page opens at its end.
 */
export const film = {
  title: "Votre demande est arrivée",
  lead: "En attendant, voici la plateforme en 82 secondes. La page Souscrire s’ouvre à la fin.",
  label: "Vidéo de 82 secondes, en musique et sans voix : comment utiliser SPS-CARBON avec les offres Go, Plus et Max",
  failed: "La vidéo ne se charge pas ici. Votre demande, elle, est bien arrivée.",
  wide: { src: "/video/mode-d-emploi.mp4", poster: "/video/mode-d-emploi.webp", width: 1920, height: 1080 },
  tall: { src: "/video/mode-d-emploi-vertical.mp4", poster: "/video/mode-d-emploi-vertical.webp", width: 864, height: 1408 },
};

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
      name: "Exigence",
      text: "Nous adoptons une démarche rigoureuse et traçable, adaptée aux réalités marocaines et aux attentes des experts.",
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
