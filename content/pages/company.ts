import { formatPercent } from '@/lib/format';
import { FREQUENCY_DISCOUNTS } from '@/lib/quote';
import type { Localized, PageText, PageMeta } from '../types';

const { seasonal, monthly } = FREQUENCY_DISCOUNTS;

export const COMMERCIAL: Localized<PageText> = {
  fr: {
    title: 'Exterminateur commercial Montréal : restos, plex',
    description: 'Gestion parasitaire pour restaurants, commerces, bureaux et immeubles à logements à Montréal. À partir de 69 $ par visite, rabais pour un service régulier.',
    heading: 'Extermination pour commerces et immeubles',
    summary: `On traite les restaurants, les commerces, les bureaux et les immeubles à logements du Grand Montréal. Une visite commence à 69 $, taxes incluses, et un service mensuel réduit le prix de ${formatPercent('fr', monthly)}.`,
    sections: [
      {
        heading: 'Restaurants et commerces alimentaires',
        blocks: [
          "Les coquerelles, les souris et les mouches cherchent de la chaleur, de l'eau et des miettes. On inspecte derrière les électros, sous les éviers, autour des drains et à la porte de livraison.",
          "On travaille en dehors de vos heures d'ouverture quand c'est possible. Dites-nous vos heures quand vous appelez. Notre guide explique ce que l'inspecteur regarde dans un [restaurant](guide/restaurant-pests).",
        ],
      },
      {
        heading: 'Immeubles à logements',
        blocks: [
          "Les punaises de lit et les coquerelles passent d'un logement à l'autre par les murs et les tuyaux. Traiter un seul logement ne suffit pas toujours. On vérifie donc les logements à côté, au-dessus et en dessous.",
          "Au Québec, le propriétaire est responsable par défaut quand un logement est infesté. Le guide [qui paie l'exterminateur](guide/who-pays-exterminator) résume les règles pour les propriétaires et les locataires.",
        ],
      },
      {
        heading: 'Bureaux, entrepôts et boutiques',
        blocks: [
          "Les souris entrent par les quais de chargement et les portes mal ajustées. Les fourmis et les araignées arrivent plutôt par la fondation. On repère les accès, on les bouche quand c'est possible et on vous dit ce qu'un entrepreneur doit réparer.",
        ],
      },
      {
        heading: 'Service régulier',
        blocks: [
          `Une visite par saison coûte ${formatPercent('fr', seasonal)} de moins qu'une visite unique, et une visite par mois ${formatPercent('fr', monthly)} de moins. On vérifie les mêmes points à chaque passage pour repérer un problème avant qu'il grossisse.`,
          'Voyez les [prix pour les commerces](prices) ou [demandez une soumission](quote).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Pouvez-vous venir le soir ou la fin de semaine?',
        answer: 'Oui, la fin de semaine de 8 h à 19 h. En semaine, on est ouverts de 8 h à 18 h. Pour une urgence le soir ou la nuit, la ligne répond 24 heures sur 24.',
      },
      {
        question: 'Doit-on fermer pendant le traitement?',
        answer: "Ça dépend de la méthode. Un gel-appât ou un piège ne vous oblige pas à fermer tout le commerce. Une pulvérisation demande que personne ne soit dans la zone traitée. On vous le dit avant de fixer la date.",
      },
      {
        question: "Combien coûte un contrat d'entretien?",
        answer: 'Le prix de départ est de 69 $ à 100 $ par parasite et par visite, avant le rabais pour un service régulier. La taille du local et le nombre de parasites font varier le montant.',
      },
    ],
  },
  en: {
    title: 'Commercial pest control in Montreal: restaurants, plexes',
    description: 'Pest control for restaurants, shops, offices and apartment buildings in Montreal. From $69 per visit, with a discount for regular service.',
    heading: 'Pest control for businesses and buildings',
    summary: `We treat restaurants, shops, offices and apartment buildings across Greater Montreal. A visit starts at $69, taxes included, and monthly service takes ${formatPercent('en', monthly)} off.`,
    sections: [
      {
        heading: 'Restaurants and food shops',
        blocks: [
          'Cockroaches, mice and flies all look for warmth, water and crumbs. We inspect behind appliances, under sinks, around drains and at the delivery door.',
          'We work outside your opening hours when we can. Tell us your hours when you call. Our guide covers what inspectors check in a [restaurant](guide/restaurant-pests).',
        ],
      },
      {
        heading: 'Apartment buildings',
        blocks: [
          'Bed bugs and cockroaches move between units through walls and along pipes, so treating one unit is not always enough. We also check the units beside, above and below.',
          'In Quebec, the landlord is responsible by default when a unit is infested. Our guide on [who pays the exterminator](guide/who-pays-exterminator) sums up the rules for landlords and tenants.',
        ],
      },
      {
        heading: 'Offices, warehouses and shops',
        blocks: [
          'Mice come in through loading docks and doors that do not close tightly. Ants and spiders usually come in at the foundation. We find the openings, seal the ones we can and tell you what a contractor needs to repair.',
        ],
      },
      {
        heading: 'Regular service',
        blocks: [
          `Compared with a one-time visit, each visit costs ${formatPercent('en', seasonal)} less on a seasonal plan and ${formatPercent('en', monthly)} less on a monthly plan. We check the same points each time so we can catch a problem while it is small.`,
          'See [prices for businesses](prices) or [get a quote](quote).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you come in the evening or on weekends?',
        answer: 'Yes, on weekends from 8 a.m. to 7 p.m. On weekdays we are open from 8 a.m. to 6 p.m. For an emergency in the evening or at night, the line answers 24 hours a day.',
      },
      {
        question: 'Do we have to close during treatment?',
        answer: 'It depends on the method. Gel bait or traps do not require closing the whole business. A spray treatment means nobody can be in the treated area. We tell you before setting the date.',
      },
      {
        question: 'How much does a maintenance contract cost?',
        answer: 'Starting prices run from $69 to $100 per pest, per visit, before the discount for regular service. The size of the space and the number of pests change the amount.',
      },
    ],
  },
};

export const ABOUT: Localized<PageText> = {
  fr: {
    title: 'À propos de SN Pest Control, exterminateur à LaSalle',
    description: "SN Pest Control, aussi appelé SilverNest, est un exterminateur établi à LaSalle depuis 2020. Qui nous sommes, comment nous travaillons et où nous trouver.",
    heading: 'À propos de SN Pest Control',
    summary: "SN Pest Control est une petite entreprise d'extermination établie à LaSalle depuis 2020. Vous nous verrez aussi sous le nom SilverNest, celui de notre site web. C'est la même équipe et le même numéro de téléphone.",
    sections: [
      {
        heading: 'Qui vient chez vous',
        blocks: [
          "Vous verrez Anwar Hossain ou quelqu'un de son équipe. Plusieurs clients nomment Anwar dans leurs avis Google.",
        ],
      },
      {
        heading: 'Notre façon de travailler',
        blocks: [
          "On cherche d'abord d'où vient le problème. Tuer les souris dans la cuisine ne règle rien si elles entrent encore par le trou derrière la cuisinière.",
          "Vous connaissez le prix avant le début du traitement. Les prix de départ sont [affichés sur le site](prices), taxes incluses.",
          "On utilise des produits homologués par Santé Canada, selon leur étiquette. Le technicien vous dit combien de temps rester à l'extérieur et comment aérer au retour.",
        ],
      },
      {
        heading: 'Notre garantie',
        blocks: [
          "Si le parasite revient pendant la garantie, on retourne chez vous sans frais. Elle dure en général de 30 à 90 jours selon le parasite. Les [conditions](terms) expliquent ce qu'elle couvre.",
        ],
      },
      {
        heading: 'Où nous trouver',
        blocks: [
          "Notre adresse est le 2311, rue Lise, à LaSalle. On dessert toute l'île de Montréal, Laval et la Rive-Sud, jusqu'à 50 km du centre-ville. Consultez la liste des [secteurs](areas).",
        ],
      },
    ],
    faqs: [
      {
        question: 'Offrez-vous le service en français et en anglais?',
        answer: 'Oui, au téléphone, par écrit et sur place.',
      },
      {
        question: 'Êtes-vous assurés?',
        answer: "Oui. Demandez-nous le numéro de permis et la preuve d'assurance quand vous appelez, et comparez-les avec ceux des autres entreprises.",
      },
    ],
  },
  en: {
    title: 'About SN Pest Control, exterminator in LaSalle',
    description: 'SN Pest Control, also known as SilverNest, has been an exterminator in LaSalle since 2020. Who we are, how we work and where to find us.',
    heading: 'About SN Pest Control',
    summary: 'SN Pest Control is a small extermination company that has been based in LaSalle since 2020. You will also see the name SilverNest, which we use for our website. It is the same team and the same phone number.',
    sections: [
      {
        heading: 'Who comes to your home',
        blocks: [
          'You will meet Anwar Hossain or someone from the team. Several customers mention Anwar by name in their Google reviews.',
        ],
      },
      {
        heading: 'How we work',
        blocks: [
          'We look for the source first. Killing the mice in the kitchen fixes nothing if they still get in through the hole behind the stove.',
          'You know the price before treatment starts. Starting prices are [posted on the site](prices), taxes included.',
          'We use products registered by Health Canada and follow their labels. The technician tells you how long to stay out and how to air out your home when you return.',
        ],
      },
      {
        heading: 'Our warranty',
        blocks: [
          'If the pest comes back during the warranty, we return at no charge. The warranty usually runs 30 to 90 days, depending on the pest. The [terms](terms) explain what it covers.',
        ],
      },
      {
        heading: 'Where to find us',
        blocks: [
          'We are at 2311 rue Lise in LaSalle. We serve the whole island of Montreal, Laval and the South Shore, up to 50 km from downtown. See the list of [areas](areas).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you serve customers in French and in English?',
        answer: 'Yes, on the phone, in writing and on site.',
      },
      {
        question: 'Are you insured?',
        answer: 'Yes. Ask us for our permit number and proof of insurance when you call, and compare them with what other companies give you.',
      },
    ],
  },
};

interface ContactText extends PageMeta {
  heading: string;
  summary: string;
  photoTitle: string;
  photoSteps: string[];
}

export const CONTACT: Localized<ContactText> = {
  fr: {
    title: "Contact et heures d'ouverture | SN Pest Control, LaSalle",
    description: 'Appelez le 514 582-4400, écrivez sur WhatsApp ou par courriel. Ouvert 7 jours, urgences 24 h sur 24. 2311, rue Lise, LaSalle (Montréal).',
    heading: 'Contactez-nous',
    summary: "Pour une urgence, appelez. Pour identifier un insecte ou demander un prix, une photo par WhatsApp est souvent plus rapide.",
    photoTitle: 'Une bonne photo nous aide à répondre vite',
    photoSteps: [
      "Placez une pièce de monnaie à côté de l'insecte ou des crottes pour montrer la taille.",
      "Prenez une photo de près et une autre de l'endroit.",
      'Dites-nous dans quelle pièce et depuis combien de temps vous en voyez.',
    ],
  },
  en: {
    title: 'Contact and hours | SN Pest Control, LaSalle',
    description: 'Call 514 582-4400, message us on WhatsApp or send an email. Open 7 days, emergencies 24 hours a day. 2311 rue Lise, LaSalle (Montreal).',
    heading: 'Contact us',
    summary: 'For an emergency, call. To identify an insect or ask for a price, a photo on WhatsApp is often faster.',
    photoTitle: 'A good photo helps us answer quickly',
    photoSteps: [
      'Put a coin beside the insect or droppings to show the size.',
      'Take one photo up close and another of the spot where you found it.',
      'Tell us which room and how long you have been seeing them.',
    ],
  },
};
