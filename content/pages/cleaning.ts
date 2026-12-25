import type { Localized, PageText } from '../types';

export const CLEANING: Localized<PageText> = {
  fr: {
    title: 'Nettoyage et débarras à Montréal | SN Pest Control',
    description: "Nettoyage en profondeur, enlèvement de meubles et d'électroménagers, ramassage des déjections dans la cour. Pour un prix, appelez au 514 582-4400.",
    heading: 'Nettoyage, débarras et entretien de cour',
    summary: "SilverNest offre aussi trois services pour la maison et la cour. On nettoie et on désinfecte, on emporte ce que vous ne voulez plus et on ramasse les déjections de votre chien. Appelez-nous ou envoyez des photos par WhatsApp pour avoir un prix.",
    sections: [
      {
        heading: 'SilverNest Clean, nettoyage et désinfection',
        blocks: [
          'On fait le nettoyage en profondeur et la désinfection de votre logement ou de votre maison.',
          "Vous avez eu des [souris](pest/mice) ou des [rats](pest/rats)? Ne balayez pas les crottes en attendant. Notre guide sur les [crottes de souris et de rat](guide/mouse-or-rat-droppings) explique comment les ramasser.",
        ],
      },
      {
        heading: "SilverNest Removal, enlèvement d'encombrants",
        blocks: [
          "On emporte les meubles et les électroménagers, et on vide les cours et les garages. On recycle ce qui peut l'être.",
          "Si un meuble a des [punaises de lit](pest/bed-bugs), dites-le avant notre visite. Il faut l'emballer dans du plastique fermé avant de le sortir de la pièce.",
        ],
      },
      {
        heading: 'SilverNest Poop & Scoop, déjections dans la cour',
        blocks: [
          "On ramasse les déjections de votre chien, on nettoie la cour et on s'occupe des odeurs.",
          "Les rats mangent les crottes de chien. Les ramasser fait partie des conseils de notre guide pour [éloigner les rats](guide/keep-rats-away).",
        ],
      },
    ],
    faqs: [
      {
        question: 'Combien coûtent ces services?',
        answer: "Le prix dépend de la surface à nettoyer, du volume à emporter ou de la taille de la cour. Des photos envoyées par WhatsApp nous aident à l'établir. Si vous avez reçu notre dépliant, parlez-nous du rabais quand vous appelez. Des conditions s'appliquent.",
      },
    ],
  },
  en: {
    title: 'Cleaning and junk removal in Montreal | SN Pest Control',
    description: 'Deep cleaning, furniture and appliance removal, and dog waste pickup in Greater Montreal. Send photos on WhatsApp or call 514 582-4400 for a price.',
    heading: 'Cleaning, junk removal and yard care',
    summary: 'SilverNest also offers three services for your home and yard. We clean and disinfect, take away what you no longer want and pick up after your dog. Call us or send photos on WhatsApp to get a price.',
    sections: [
      {
        heading: 'SilverNest Clean, cleaning and disinfection',
        blocks: [
          'We deep clean and disinfect apartments and houses.',
          'Have you had [mice](pest/mice) or [rats](pest/rats)? Do not sweep up the droppings while you wait. Our guide to [mouse and rat droppings](guide/mouse-or-rat-droppings) explains how to pick them up.',
        ],
      },
      {
        heading: 'SilverNest Removal, junk removal',
        blocks: [
          'We take away furniture and appliances, and clear out yards and garages. We recycle what we can.',
          'If a piece of furniture has [bed bugs](pest/bed-bugs), tell us before we visit. It has to be wrapped in sealed plastic before it leaves the room.',
        ],
      },
      {
        heading: 'SilverNest Poop & Scoop, dog waste pickup',
        blocks: [
          'We pick up after your dog, clean the yard and deal with the smell.',
          'Rats eat dog droppings. Picking them up is one of the steps in our guide to [keeping rats away](guide/keep-rats-away).',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much do these services cost?',
        answer: 'The price depends on the space to clean, how much there is to take away or the size of the yard. Photos sent on WhatsApp help us work it out. If you received our flyer, ask about the discount when you call. Conditions apply.',
      },
    ],
  },
};
