import { cabinetContact } from "./cabinet";
import { company } from "./company";
import { canSend } from "./deliver";
import type { EditorialPage } from "./editorial";

const revised = "Dernière révision : 21 décembre 2026.";
// Confidentialité and Cookies: both describe how visits are counted.
const privacyRevised = "Dernière révision : 23 décembre 2026.";
const cookiesRevised = "Dernière révision : 22 décembre 2026.";
const host = "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis";
// The texts follow how the forms actually work (see company.requests), in general terms:
// no provider, place or mechanism is named beyond what the law asks visitors to be told.
const direct = canSend;
const abroad = "dans les conditions prévues par la loi n° 09-08 pour les transferts à l’étranger";

export const legalPages: EditorialPage[] = [
  {
    slug: "mentions-legales",
    kicker: "Informations légales",
    title: "Identifier l’entreprise derrière SPS-CARBON",
    description:
      "Les coordonnées de l’éditeur, l’objet du site et les informations utiles concernant ses contenus.",
    sections: [
      {
        id: "version",
        title: "Mise à jour de ces mentions",
        body: [
          `${revised} Ces mentions concernent le site de présentation ${company.brand}.`,
          "Les pages juridiques décrivent le périmètre actuellement prévu. Leur présence ne constitue pas une attestation de conformité ni une autorisation délivrée par une autorité.",
        ],
      },
      {
        id: "editeur",
        title: "Éditeur et coordonnées",
        body: [
          `${company.brand} est porté par ${company.name}. ${company.activity}.`,
          "Les informations ci-dessous proviennent du document d’entreprise de SAFEPERFORM SOLUTIONS.",
        ],
        bullets: [
          `Raison sociale : ${company.name}.`,
          `Contact : ${company.email}.`,
          `Registre de commerce : ${company.rc}.`,
          `Identifiant commun de l’entreprise : ${company.ice}.`,
          `Identifiant fiscal : ${company.fiscal}.`,
        ],
      },
      {
        id: "hebergement",
        title: "Hébergement du site",
        body: [
          `Le site est hébergé par ${host}.`,
          "L’hébergeur peut conserver les journaux techniques nécessaires à la diffusion et à la sécurité du site. La politique de confidentialité en précise le cadre.",
        ],
      },
      {
        id: "objet",
        title: "Objet du site",
        body: [
          "Le site présente la plateforme SPS-CARBON, ses offres et le cabinet qui la porte. Il permet d’envoyer une demande de contact ou une demande d’accès à la plateforme.",
          "Le site ne permet pas de créer un compte client, de souscrire un abonnement, de commander ou de payer en ligne. Le périmètre, les livrables, les délais et les conditions d’une mission sont à préciser dans une proposition adaptée au besoin exprimé.",
        ],
      },
      {
        id: "contenus",
        title: "Contenus et droits de réutilisation",
        body: [
          "Les textes, visuels, marques et autres éléments du site restent soumis aux droits de leurs titulaires respectifs. Les références à des méthodes ou à des organismes ne constituent pas une affiliation, une certification ou une approbation du projet.",
          `Pour signaler une erreur ou demander une autorisation de réutilisation, vous pouvez écrire à ${company.email}.`,
        ],
      },
    ],
  },
  {
    slug: "confidentialite",
    kicker: "Protection des données",
    title: "Comprendre l’utilisation de vos informations",
    description:
      "Le fonctionnement du contact, les finalités des échanges et les moyens d’exercer vos droits au titre de la loi marocaine n° 09-08.",
    sections: [
      {
        id: "version",
        title: "Le périmètre de cette information",
        body: [
          `${privacyRevised} Cette politique concerne le site de présentation ${company.brand} et les demandes envoyées depuis ses pages.`,
          "Pour la plateforme, elle présente seulement la photo de profil, l’option de connexion « Se souvenir de moi », la reconnaissance des appareils, les sessions ouvertes et l’avis donné après une demande d’assistance. Le reste de son utilisation par les entreprises clientes fait l’objet d’une information propre.",
        ],
      },
      {
        id: "responsable",
        title: "Votre interlocuteur",
        body: [
          `${company.name} est responsable du traitement des demandes qu’elle reçoit pour ${company.brand}. Vous pouvez lui écrire à ${company.email} ou appeler le ${cabinetContact.phone}.`,
          "Les informations contenues dans une demande servent à comprendre le besoin, à répondre et, si la personne le souhaite, à préparer un échange ou une proposition. Une prise de contact ne constitue pas une inscription à une newsletter.",
        ],
      },
      {
        id: "contact",
        title: direct ? "Votre demande, de la page de contact à notre équipe" : "De votre brouillon à l’envoi du courriel",
        body: direct
          ? [
              "Lorsque vous envoyez une demande, les informations saisies (nom, e-mail, entreprise et téléphone s’ils sont indiqués, offre choisie et message) sont transmises à SAFEPERFORM SOLUTIONS. Seules les personnes habilitées à traiter ces demandes peuvent les lire.",
              "La demande indique aussi la page du site d’où elle est envoyée, pour comprendre ce qui vous amène. Des données techniques de connexion servent brièvement à limiter les envois abusifs.",
              "Si l’envoi n’aboutit pas, votre message reste dans la page pour que vous puissiez réessayer un peu plus tard ; le numéro de téléphone du cabinet y est aussi indiqué.",
              `Les demandes sont conservées par un prestataire technique établi hors du Maroc, ${abroad}.`,
            ]
          : [
          "Les champs de la page de contact servent à composer un brouillon localement dans votre navigateur. Vous pouvez relire le message avant de choisir « Ouvrir ma messagerie ». Ce lien confie le brouillon à votre application de messagerie ; vous décidez ensuite de l’envoyer. Le site ne l’envoie pas automatiquement et ne peut pas confirmer sa réception.",
          "L’option de copie place le texte dans votre presse-papiers à votre demande. Elle vous permet de le coller dans une messagerie si le lien ne s’ouvre pas. La saisie n’est pas transmise à un formulaire serveur du site.",
          "Lorsque vous envoyez l’e-mail, l’entreprise reçoit votre adresse d’expédition, le contenu et les informations habituelles du message. Cet échange relève alors du fonctionnement des services de messagerie utilisés par vous et par l’entreprise.",
        ],
        bullets: [
          "Les champs nécessaires à la préparation du message sont indiqués dans le parcours ; les autres informations sont facultatives.",
          "Une adresse permettant de vous répondre et une description du besoin sont nécessaires au suivi de votre demande.",
          "Lors du premier contact, privilégiez une présentation générale du besoin et évitez les pièces confidentielles, les données de santé ou les numéros de pièces d’identité.",
        ],
      },
      {
        id: "espace-entreprise",
        title: "Demande d’espace entreprise",
        body: [
          "La page « Créer un espace entreprise » recueille les informations nécessaires à l’étude d’une demande d’ouverture d’espace pendant le programme pilote : raison sociale, ICE s’il est indiqué, secteur, nombre de sites et ville ; nom, fonction, e-mail professionnel et téléphone s’il est indiqué de la personne qui fait la demande ; objectif de la démarche et précisions éventuelles ; acceptation des conditions d’utilisation.",
          direct
            ? "La demande est transmise à SAFEPERFORM SOLUTIONS lorsque vous choisissez « Envoyer ma demande », dans les mêmes conditions que la page de contact. Si l’envoi n’aboutit pas, elle reste dans la page pour que vous puissiez réessayer, ou appeler le cabinet au numéro indiqué."
            : "La demande est rédigée dans la page, puis envoyée depuis votre messagerie lorsque vous le décidez ; le site ne la transmet pas lui-même.",
          "Elle sert à vérifier l’entreprise, à préparer un échange de cadrage et, si la demande est retenue, à ouvrir l’espace et à adresser une invitation. Aucun mot de passe n’est demandé sur le site : il est créé à partir du lien d’invitation.",
          "Pendant la saisie, vos réponses restent dans l’onglet de votre navigateur pour ne pas être perdues en cas de rechargement ; elles sont effacées après l’envoi ou à la fermeture de l’onglet. Les cases d’acceptation ne sont jamais conservées.",
        ],
      },
      {
        id: "photo-de-profil",
        title: "Photo de profil, connexion et assistance sur la plateforme",
        body: [
          "Les personnes qui ont un compte sur la plateforme peuvent y ajouter une photo de profil. Elle est facultative et sert uniquement à reconnaître les personnes avec qui l’on travaille.",
          "La photo d’une personne de l’entreprise est vue par celles qui ont accès à l’espace de cette entreprise : ses collègues, l’équipe de SAFEPERFORM SOLUTIONS et, si une vérification lui est confiée, le vérificateur. Elle n’est pas visible des autres entreprises. La photo d’un membre de l’équipe de SAFEPERFORM SOLUTIONS est visible des entreprises clientes.",
          "Chacun peut ajuster, changer ou retirer sa photo à tout moment, dans les paramètres de son compte. Pour permettre de la recadrer plus tard, une version plus large de la photo est conservée ; sur la plateforme, seule la personne concernée peut l’ouvrir. Les deux sont effacées lorsque la photo est retirée ou que l’accès de la personne est désactivé.",
          "À la connexion, l’option « Se souvenir de moi sur cet appareil » garde dans le navigateur le nom, l’adresse e-mail et la photo de la personne, jamais son mot de passe. Il est conseillé de la décocher sur un appareil partagé ; « Oublier ce compte » efface ces informations de l’appareil.",
          "Pour protéger les comptes, la plateforme retient le navigateur et le système avec lesquels chaque personne se connecte (par exemple « Chrome sur Windows ») et les oublie un an après la dernière connexion faite avec eux. Une connexion depuis un appareil nouveau déclenche un e-mail à la personne, qui en indique la date, l’appareil et l’adresse IP.",
          "Les personnes chargées des accès chez SAFEPERFORM SOLUTIONS voient les sessions ouvertes sur la plateforme : la personne, son appareil, l’heure de connexion et la dernière activité, sans l’adresse IP. Elles s’en servent uniquement pour protéger les comptes : fermer une session à distance, par exemple après la perte d’un téléphone, et retirer les accès qui ne servent plus.",
          "Une fois sa demande d’assistance résolue, la personne qui l’a faite peut dire si la réponse l’a satisfaite et ajouter une précision. C’est facultatif. Son avis est lu par l’équipe d’assistance de SAFEPERFORM SOLUTIONS et peut l’être par la personne responsable de l’espace dans son entreprise ; il sert à la recontacter si besoin et à améliorer nos réponses.",
        ],
      },
      {
        id: "destinataires",
        title: "Destinataires et services techniques",
        body: [
          "Les demandes sont destinées aux personnes habilitées à y répondre au sein de SAFEPERFORM SOLUTIONS. Nos prestataires techniques d’hébergement et de messagerie peuvent intervenir dans leur traitement, pour le seul fonctionnement du service.",
          `Les courriels échangés et les journaux techniques de l’hébergeur du site sont aussi concernés. Ces prestataires pouvant être établis hors du Maroc, les données peuvent y être traitées ${abroad}.`,
        ],
      },
      {
        id: "conservation",
        title: "Conservation et protection des échanges",
        body: [
          "Le principe retenu est de limiter les informations au besoin exprimé et de les conserver pendant la durée nécessaire au traitement et au suivi de la demande. Si l’échange aboutit à une mission, les informations nécessaires à cette relation relèvent de son cadre contractuel et des obligations applicables.",
          ...(direct
            ? [
                "Les demandes envoyées depuis le site sont conservées le temps de leur traitement et de leur suivi. Une demande close est supprimée 12 mois après sa clôture ; une demande qui n’a pas été close l’est 24 mois après son dernier changement de statut, ou après sa réception si son statut n’a pas changé.",
              ]
            : []),
          "L’accès à ces informations est réservé aux personnes habilitées.",
        ],
      },
      {
        id: "droits",
        title: "Exercer vos droits",
        body: [
          "La loi marocaine n° 09-08 prévoit notamment des droits d’accès et de rectification, ainsi qu’un droit d’opposition pour des motifs légitimes. Vous pouvez également vous opposer sans frais à l’utilisation de vos données à des fins de prospection.",
          "Dans les conditions de l’article 8, une demande de rectification peut porter sur l’actualisation, l’effacement ou le verrouillage de données dont le traitement n’est pas conforme. Les rectifications nécessaires doivent être réalisées sans frais dans le délai franc de dix jours prévu par cet article.",
          `Pour exercer vos droits, écrivez à ${company.email} en précisant votre demande et les éléments permettant de retrouver l’échange concerné. Une vérification de votre identité peut être nécessaire pour protéger vos informations. La CNDP présente sur son site officiel les démarches permettant de la saisir.`,
        ],
      },
      {
        id: "evolution",
        title: "Mesure de fréquentation et évolution du service",
        body: [
          "Le site compte ses visites pour savoir quelles pages sont utiles : page lue, site d’où vient le visiteur et type d’appareil. Ce comptage sert au seul cabinet ; il se fait sans cookie, sans publicité et sans suivre une personne d’un jour à l’autre ou d’un site à l’autre.",
          "Les données techniques de connexion servent à ne pas compter deux fois une même visite dans la journée. L’adresse IP n’est pas conservée, et ce qui en est tiré est effacé la nuit suivante. Seuls des totaux par jour, qui ne désignent personne, sont gardés, deux ans au plus.",
          `Ce comptage passe par un prestataire technique établi hors du Maroc, ${abroad}.`,
          "Si votre navigateur demande à ne pas être suivi, votre visite n’est pas comptée. La page Cookies complète cette information.",
          "Cette politique sera mise à jour si les traitements effectués évoluent.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    kicker: "Cookies et navigation",
    title: "Une présentation sans traceurs publicitaires",
    description:
      "Ce que fait le site dans votre navigateur, et ce qu’il ne fait pas.",
    sections: [
      {
        id: "version",
        title: "Ce que le site enregistre",
        body: [
          `${cookiesRevised} Le site n’ajoute aucun cookie, ni publicitaire ni de mesure d’audience. Ses images, polices et ressources visuelles sont servies avec le site, sans appel à un service tiers.`,
          "Le site ne garde rien dans votre navigateur d’une visite à l’autre. Pendant une demande d’espace entreprise, vos réponses en cours restent dans l’onglet pour ne pas être perdues en cas de rechargement ; elles sont effacées après l’envoi ou à la fermeture de l’onglet.",
        ],
      },
      {
        id: "fonctionnement",
        title: "Ce qui se passe dans votre navigateur",
        body: [
          "Le site compte ses visites sans rien enregistrer dans votre navigateur et sans vous reconnaître d’un jour à l’autre. La politique de confidentialité décrit ce comptage et la manière de ne pas y figurer.",
          direct
            ? "Le formulaire de contact et la demande d’espace entreprise transmettent votre demande lorsque vous l’envoyez ; ils ne déposent pas de cookie. Ces actions ne constituent pas un outil de suivi publicitaire."
            : "Les champs de contact servent à préparer un brouillon dans la page. La copie du message utilise votre presse-papiers à votre demande ; l’ouverture de la messagerie vous laisse décider de l’envoi. Ces actions ne constituent pas un outil de suivi publicitaire.",
        ],
      },
      {
        id: "choix",
        title: "Vos choix si les fonctionnalités évoluent",
        body: [
          "Si des cookies faisant appel à des données personnelles sont ajoutés, leurs finalités et les moyens de s’y opposer devront être précisés. Le choix de l’utilisateur devra être recueilli avant leur dépôt, conformément aux exigences applicables et aux lignes directrices de la CNDP.",
          "Vous pouvez également consulter et supprimer les cookies et données de site depuis les paramètres de votre navigateur. Les réglages disponibles dépendent du logiciel utilisé.",
        ],
      },
      {
        id: "contact",
        title: "Une question sur la navigation ou vos données",
        body: [
          `Vous pouvez écrire à ${company.email}. La politique de confidentialité décrit le traitement des demandes reçues et les moyens d’exercer vos droits.`,
          "Cette page sera mise à jour si les traitements effectués évoluent.",
        ],
      },
    ],
  },
  {
    slug: "conditions-utilisation",
    kicker: "Conditions d’utilisation",
    title: "Le cadre d’utilisation de cette présentation",
    description:
      "Des repères pour consulter les contenus et comprendre leurs limites.",
    sections: [
      {
        id: "version",
        title: "Le périmètre de ces conditions",
        body: [
          `${revised} Ces conditions concernent le site ${company.brand}, porté par ${company.name}. Elles évoluent avec les services effectivement proposés.`,
          "La visite du site ne crée pas de compte client, d’abonnement ou de commande. Les conditions d’une mission éventuelle sont définies dans les documents contractuels propres à cette mission.",
        ],
      },
      {
        id: "informations",
        title: "Contenus et méthode",
        body: [
          "Les contenus présentent la plateforme, la méthode et les offres de SPS-CARBON. Ils ne remplacent pas l’analyse de votre situation, menée lors du cadrage d’une mission.",
          "Un exemple ou une description méthodologique ne constitue pas à lui seul un audit, une certification ou une vérification indépendante des émissions. Les caractéristiques et livrables d’un accompagnement doivent être convenus avant son exécution.",
        ],
      },
      {
        id: "illustrations",
        title: "Les écrans présentés",
        body: [
          "Les écrans et documents montrés sur le site en présentent la structure : colonnes, étapes et états. Ils ne contiennent aucune donnée d’entreprise et ne constituent ni un inventaire, ni un résultat.",
          "La plateforme est en programme pilote, avec un accès ouvert sur invitation : toutes les fonctionnalités présentées ne sont pas encore des services ouverts.",
        ],
      },
      {
        id: "contact",
        title: "Préparer et envoyer une demande",
        body: direct
          ? [
              "Le parcours de contact transmet votre demande à SAFEPERFORM SOLUTIONS lorsque vous l’envoyez. Une confirmation s’affiche lorsque l’envoi a abouti ; si ce n’est pas le cas, votre message reste sur la page et vous pouvez l’envoyer de nouveau ou nous appeler.",
              `Vous pouvez aussi écrire directement à ${company.email}. Une demande de contact ne vaut pas confirmation de rendez-vous ou acceptation d’une prestation.`,
            ]
          : [
          "Le parcours de contact vous permet de préparer et de relire un message. Le lien « Ouvrir ma messagerie » ouvre un brouillon dans votre application. Vous pouvez le modifier et décidez de son envoi. Le site ne peut pas confirmer qu’un message a été envoyé ou reçu.",
          `Si votre messagerie ne s’ouvre pas, utilisez la copie du message ou écrivez directement à ${company.email}. Une demande de contact ne vaut pas confirmation de rendez-vous ou acceptation d’une prestation.`,
        ],
      },
      {
        id: "espace-entreprise",
        title: "Espace entreprise et programme pilote",
        body: [
          "Pendant le programme pilote, les espaces entreprise de la plateforme sont ouverts par SAFEPERFORM SOLUTIONS, sur invitation, après l’étude de la demande et un échange de cadrage. Une demande ne vaut ni ouverture d’espace, ni acceptation d’une prestation, ni engagement financier.",
          "La personne qui fait la demande déclare agir pour le compte de l’entreprise indiquée et fournir des informations exactes. Les conditions propres à l’utilisation de l’espace et à l’accompagnement sont communiquées avec l’invitation ou la proposition ; elles complètent les présentes conditions.",
        ],
      },
      {
        id: "usage",
        title: "Usage responsable et droits sur les contenus",
        body: [
          "L’utilisation du site doit respecter son fonctionnement et les droits d’autrui. Les textes, visuels, marques et ressources demeurent soumis aux droits de leurs titulaires. Les éventuelles conditions de réutilisation précisées sur une ressource doivent être respectées.",
          `Vous pouvez signaler une erreur, une difficulté d’accès ou une question relative aux contenus à ${company.email}.`,
        ],
      },
      {
        id: "disponibilite",
        title: "Disponibilité, évolutions et droit applicable",
        body: [
          "Les contenus peuvent être corrigés ou complétés et des interruptions techniques peuvent survenir. Les informations seront mises à jour pour refléter les évolutions du site. Ces indications ne suppriment aucun droit ni recours prévu par la législation applicable.",
          "L’utilisation du site est régie par le droit marocain, sous réserve des dispositions impératives applicables. En cas de difficulté, vous pouvez contacter l’entreprise afin de rechercher une solution, sans que cette démarche exclue les voies de recours prévues par la loi.",
        ],
      },
    ],
  },
];

export const legalSources: { title: string; url: string }[] = [
  {
    title: "Loi marocaine n° 09-08 — texte officiel",
    url: "https://bdj.mmsp.gov.ma/Fr/Document/8974-Loi-n-09-08-promulgu%C3%A9e-par-le-dahir-n-1-09-15-du.aspx",
  },
  {
    title: "CNDP — lignes directrices pour les sites web",
    url: "https://www.cndp.ma/wp-content/uploads/2023/01/CNDP-guide-conformite-sites-web-fr.pdf",
  },
  {
    title: "CNDP — obligations des responsables de traitement",
    url: "https://www.cndp.ma/conditions/",
  },
  {
    title: "CNDP — transfert de données à l’étranger",
    url: "https://www.cndp.ma/transfert-de-donnees-a-letranger/",
  },
  {
    title: "Loi n° 31-08 — texte publié par l’OMPI",
    url: "https://www.wipo.int/wipolex/fr/legislation/details/19773",
  },
];
