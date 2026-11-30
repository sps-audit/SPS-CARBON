/*
 * How the home page presents the platform: the five modules, each on its
 * panel with its real 4K screen, taken from the platform's demonstration
 * (Conserverie Atlas, src/lib/screens.ts), with the chip that says the company
 * is fictional. Since v13 (30 Nov 2026) panels are calm surfaces, no photograph.
 */
import type { ScreenId } from "./screens";
import { demoCase } from "./demo-case";

export type ModuleId = "collecter" | "controler" | "calculer" | "piloter" | "transmettre";

export type PlateModule = {
  id: ModuleId;
  /** The verb on the keycap tab. */
  verb: string;
  /** The question the module answers, as the caption title. */
  title: string;
  text: string;
  link: { href: string; label: string };
  /** The module's real screen, held by the plate. */
  screen: ScreenId;
};

/* The keycap tablist's name for assistive technologies. */
export const showcaseLabel = "Modules de la plateforme";

export const plateModules: PlateModule[] = [
  {
    id: "collecter",
    verb: "Collecter",
    title: "Qui doit encore fournir quoi ?",
    text: "Chaque source a son responsable et son échéance. Ce qui manque se voit tout de suite.",
    link: { href: "/plateforme#collecte", label: "La collecte guidée" },
    screen: "collecte-guidee",
  },
  {
    id: "controler",
    verb: "Contrôler",
    title: "Peut-on se fier aux chiffres ?",
    text: "Doublons, unités, hausses inhabituelles : chaque anomalie est relevée avant le calcul.",
    link: { href: "/plateforme#revue", label: "Le contrôle qualité" },
    screen: "controle-qualite",
  },
  {
    id: "calculer",
    verb: "Calculer",
    title: "Chaque tonne remonte à sa source",
    text: "Des sites aux sources, puis aux scopes : le calcul reste ouvert, pour vos équipes comme pour un vérificateur.",
    link: { href: "/plateforme#tracabilite", label: "Le calcul traçable" },
    screen: "flux-emissions",
  },
  {
    id: "piloter",
    verb: "Piloter",
    title: "Où allons-nous d’ici 2030 ?",
    text: "L’objectif, la trajectoire et le coût de chaque tonne évitée.",
    link: { href: "/plateforme#pilotage", label: "Le plan d’action" },
    screen: "plan-reduction",
  },
  {
    id: "transmettre",
    verb: "Transmettre",
    title: "Que répondre au client européen ?",
    text: "Les émissions de chaque produit exporté, calculées depuis le bilan, prêtes pour le MACF.",
    link: { href: "/solutions#cbam", label: "L’accompagnement MACF" },
    screen: "macf-cbam",
  },
];

/* The plate's top edge. The chip goes on fictional data only, never on the real offers or steps. */
export const plateEdge = {
  demo: "Données d’exemple",
  /** On the plates that show the demonstration's own company (showcase, captures). */
  demoCase: demoCase.chip,
};

/* The offers section of the home page (the columns themselves: components/plan-columns.tsx). */
export const offerPlate = {
  title: "Trois façons de commencer",
  lead: "Chaque mission démarre par un cadrage. Le prix suit vos sites, vos données et les livrables attendus.",
};

/*
 * The closing plate of every page (footer, page ends): what to prepare for the
 * first exchange, the same list as the contact page. Real content: no chip.
 */
export const firstExchange = {
  kicker: "Pour préparer notre échange",
  aside: "Sans engagement",
  items: [
    "Votre secteur d’activité et les sites concernés.",
    "L’objectif de la démarche et son destinataire.",
    "La période étudiée et les éventuelles échéances.",
    "Les données déjà disponibles dans votre entreprise.",
  ],
  note: "Quelques lignes suffisent pour ce premier contact.",
};

/* The mission as stacked phase cards. */
export const phasePlate = {
  title: "Comment se déroule une mission",
  lead: "Du premier échange au suivi annuel : à chaque étape, ce que vous apportez et ce que vous recevez.",
  step: (n: number, total: number) => `Étape ${n} sur ${total}`,
  give: "Vous apportez",
  get: "Vous recevez",
  next: "Ensuite",
  last: "Le bilan suivant reprend la même méthode.",
};
