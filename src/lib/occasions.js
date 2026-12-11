// Occasions et pages dédiées.
// Chaque occasion a une page réelle (route /chanson-<slug>) et une valeur
// d'occasion présélectionnée sur la page Commander via ?occasion=<slug>.

export const OCCASIONS = [
  {
    slug: "noel",
    commanderValue: "Noël",
    label: "Noël",
    title: "Une chanson personnalisée pour Noël, avec son prénom dans le refrain",
    subtitle:
      "Racontez-nous votre histoire en quelques lignes : nous composons une chanson unique de 2 à 4 minutes, prête à offrir le 24 décembre. Vous suivez sa création pas à pas, puis vous l'écoutez, la téléchargez et la partagez depuis votre espace.",
    ideas: [
      "Un souvenir de Noël en famille qui vous fait encore sourire",
      "Ce que cette personne rend plus doux pendant les fêtes",
      "Le message que vous voulez qu'elle entende le 24 au soir",
    ],
    cta: "Créer ma chanson de Noël",
    christmas: true,
  },
  {
    slug: "anniversaire",
    commanderValue: "Anniversaire",
    label: "Anniversaire",
    title: "Une chanson personnalisée pour son anniversaire",
    subtitle:
      "Plutôt qu'un cadeau de plus, offrez une chanson qui raconte votre lien : son prénom dans le refrain, vos anecdotes dans les paroles, prête en 3 jours ouvrés (2 en express).",
    ideas: [
      "Votre plus beau souvenir ensemble",
      "Ses qualités, ses surnoms, ses petites manies",
      "Ce que vous lui souhaitez pour cette nouvelle année",
    ],
    cta: "Créer sa chanson d'anniversaire",
  },
  {
    slug: "mariage",
    commanderValue: "Mariage",
    label: "Mariage",
    title: "Une chanson personnalisée pour un mariage",
    subtitle:
      "Une chanson unique pour célébrer leur histoire : à diffuser pendant la soirée, à offrir aux mariés, ou à garder comme souvenir du plus beau jour.",
    ideas: [
      "Comment ils se sont rencontrés",
      "Le moment où tout a basculé",
      "Votre vœu pour leur vie à deux",
    ],
    cta: "Créer la chanson de mariage",
  },
  {
    slug: "naissance",
    commanderValue: "Naissance",
    label: "Naissance",
    title: "Une chanson personnalisée pour une naissance",
    subtitle:
      "Accueillez ce bébé avec une chanson à son prénom : un cadeau tendre que les parents garderont pour toujours, prêt en 3 jours ouvrés (2 en express).",
    ideas: [
      "Le prénom du bébé et ce qu'il évoque",
      "Votre joie d'accueillir ce nouvel arrivant",
      "Vos vœux pour ses premiers pas dans la vie",
    ],
    cta: "Créer la chanson de naissance",
  },
  {
    slug: "saint-valentin",
    commanderValue: "Saint-Valentin",
    label: "Saint-Valentin",
    title: "Une chanson personnalisée pour la Saint-Valentin",
    subtitle:
      "Dites-lui je t'aime autrement : une chanson écrite à partir de votre histoire, avec son prénom chanté dans le refrain.",
    ideas: [
      "Votre rencontre, votre premier baiser",
      "Ce que vous aimez le plus chez lui ou chez elle",
      "La promesse que vous voulez lui faire",
    ],
    cta: "Créer ma chanson d'amour",
  },
  {
    slug: "fete-des-meres",
    commanderValue: "Fête des mères",
    label: "Fête des mères",
    title: "Une chanson personnalisée pour la fête des mères",
    subtitle:
      "Pour la maman qui donne tout sans compter : une chanson qui lui dit merci, avec vos souvenirs et son prénom dans le refrain.",
    ideas: [
      "Un moment où elle a toujours été là pour vous",
      "Ce qu'elle vous a transmis",
      "Le merci que vous n'avez jamais su formuler",
    ],
    cta: "Créer la chanson pour maman",
  },
  {
    slug: "fete-des-peres",
    commanderValue: "Fête des pères",
    label: "Fête des pères",
    title: "Une chanson personnalisée pour la fête des pères",
    subtitle:
      "Pour le papa qui ne dit pas toujours les choses : une chanson qui parle pour vous, prête en 3 jours ouvrés (2 en express).",
    ideas: [
      "Un souvenir d'enfance avec lui",
      "Ce qu'il vous a appris sans le savoir",
      "Votre fierté de l'avoir comme père",
    ],
    cta: "Créer la chanson pour papa",
  },
  {
    slug: "hommage",
    commanderValue: "Hommage à un proche",
    label: "Hommage",
    title: "Une chanson hommage, en mémoire d'un être cher",
    subtitle:
      "Une chanson douce et digne pour honorer sa mémoire : ses qualités, vos souvenirs, et ce qui continue de vivre à travers vous.",
    ideas: [
      "Ce qui le ou la rendait unique",
      "Un souvenir que vous chérissez",
      "Ce que vous voulez lui dire, encore une fois",
    ],
    cta: "Créer la chanson hommage",
  },
  {
    slug: "declaration-amour",
    commanderValue: "Déclaration d'amour",
    label: "Déclaration d'amour",
    title: "Une chanson pour déclarer votre amour",
    subtitle:
      "Quand les mots ne suffisent plus, la musique prend le relais : une déclaration en chanson, écrite à partir de votre histoire.",
    ideas: [
      "Le moment où vous avez su",
      "Ce qui vous fait vibrer chez cette personne",
      "Votre déclaration, sans détour",
    ],
    cta: "Créer ma déclaration en chanson",
  },
  {
    slug: "grands-parents",
    commanderValue: "Grands-parents",
    label: "Grands-parents",
    title: "Une chanson personnalisée pour vos grands-parents",
    subtitle:
      "Pour papy, mamie, ou les deux : une chanson qui remercie, qui raconte la famille et qui fera briller leurs yeux.",
    ideas: [
      "Vos souvenirs d'enfance chez eux",
      "Leurs recettes, leurs histoires, leurs expressions",
      "Votre gratitude pour tout ce qu'ils transmettent",
    ],
    cta: "Créer la chanson pour mes grands-parents",
  },
  {
    slug: "evjf",
    commanderValue: "EVJF",
    label: "EVJF",
    title: "Une chanson personnalisée pour un EVJF",
    subtitle:
      "La surprise qui fera pleurer de rire (et un peu d'émotion) la future mariée : vos anecdotes de bande en chanson.",
    ideas: [
      "Vos meilleurs souvenirs de bande",
      "Ses surnoms et ses fous rires légendaires",
      "Votre message pour son grand jour",
    ],
    cta: "Créer la chanson de l'EVJF",
  },
  {
    slug: "retraite",
    commanderValue: "Retraite",
    label: "Retraite",
    title: "Une chanson personnalisée pour un départ à la retraite",
    subtitle:
      "Une page se tourne : marquez le coup avec une chanson qui retrace son parcours et ouvre la suite en musique.",
    ideas: [
      "Ses années de carrière et ses réussites",
      "Les anecdotes que tout le monde raconte encore",
      "Vos vœux pour cette nouvelle vie",
    ],
    cta: "Créer la chanson de retraite",
  },
];

export function getOccasion(slug) {
  return OCCASIONS.find((o) => o.slug === slug) || null;
}

// Lien vers Commander avec occasion présélectionnée, en conservant les
// paramètres de campagne (UTM) présents dans l'URL courante.
export function commanderUrl(slug, search = "") {
  const params = new URLSearchParams(search);
  const kept = new URLSearchParams();
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "promo"].forEach((key) => {
    const value = params.get(key);
    if (value) kept.set(key, value);
  });
  if (slug) kept.set("occasion", slug);
  const qs = kept.toString();
  return `/Commander${qs ? `?${qs}` : ""}`;
}
