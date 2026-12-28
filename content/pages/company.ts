import type { Localized, PageText, PageMeta } from '../types';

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
          "Vous connaissez le prix avant le début du traitement. On le fixe après l'inspection, [selon le travail à faire](prices).",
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
          'You know the price before treatment starts. We set it after the inspection, [based on the work needed](prices).',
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
