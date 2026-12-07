/*
 * How a company enters the platform (7 Dec 2026): the site no longer opens a
 * demonstration. Accounts exist only by invitation, after a request and a
 * scoping exchange; the same path as the « Créer un espace entreprise » form.
 */
export const accessPath = {
  title: "Un espace ouvert sur invitation",
  steps: [
    {
      title: "Vous demandez un accès",
      text: "Quelques lignes sur votre entreprise : la demande arrive directement chez notre équipe.",
    },
    {
      title: "Nous cadrons avec vous",
      text: "Un consultant fait le point : sites, données disponibles, échéances.",
    },
    {
      title: "Vous recevez votre invitation",
      text: "Une invitation personnelle par e-mail, valable sept jours : vous créez votre propre mot de passe.",
    },
  ],
  note: "Programme pilote 2026 : les espaces entreprise sont ouverts par notre équipe.",
  roles: [
    { name: "Cliente", text: "Saisir, contrôler, suivre le plan" },
    { name: "Consultante SafePerform", text: "Revoir, commenter, valider" },
    { name: "Vérificateur indépendant", text: "Échantillonner, rendre un avis" },
  ],
};
