import type { Localized, PageMeta } from '../types';

interface IndexText extends PageMeta {
  heading: string;
  summary: string;
}

export const INDEXES: Record<'pests' | 'areas' | 'guides', Localized<IndexText>> = {
  pests: {
    fr: {
      title: 'Parasites à Montréal : identifiez le vôtre en photo',
      description: 'Vingt-cinq parasites en photo, avec des conseils pour chacun et un prix de départ pour les plus courants. Trouvez le vôtre en quelques secondes.',
      heading: 'Quel parasite avez-vous vu?',
      summary: "Trouvez la photo qui ressemble à ce que vous avez vu. Chaque page explique quoi faire aujourd'hui. Pour les parasites les plus courants, vous y trouverez aussi le prix de départ. Si vous hésitez, envoyez-nous votre photo par WhatsApp.",
    },
    en: {
      title: 'Montreal pests: identify yours by photo',
      description: 'Twenty-five household pests, with a photo of each, advice on what to do today and starting prices for the most common ones in Montreal. Find yours.',
      heading: 'Which pest did you see?',
      summary: 'Find the photo that looks like what you saw. Each page tells you what to do today, and the most common pests have a starting price. If you are not sure, send us your photo on WhatsApp.',
    },
  },
  areas: {
    fr: {
      title: 'Exterminateur près de chez vous, Grand Montréal',
      description: "On part de LaSalle et on se déplace dans toute l'île de Montréal, à Laval et sur la Rive-Sud. Trouvez votre arrondissement ou votre ville.",
      heading: 'Où nous travaillons',
      summary: "Notre adresse est au 2311, rue Lise, à LaSalle. On se déplace jusqu'à 50 km du centre-ville. Les pages ci-dessous parlent des bâtiments et des parasites propres à chaque secteur.",
    },
    en: {
      title: 'Exterminator near you in Greater Montreal',
      description: 'We are based in LaSalle and work across the island of Montreal, in Laval and on the South Shore. Find your borough or city.',
      heading: 'Where we work',
      summary: 'We are at 2311 rue Lise in LaSalle and travel up to 50 km from downtown. The pages below cover the buildings and pests typical of each area.',
    },
  },
  guides: {
    fr: {
      title: 'Guides sur les parasites à Montréal',
      description: "Comment éloigner les rats, reconnaître une piqûre de punaise, savoir qui paie l'exterminateur. Des guides courts, avec les sources officielles.",
      heading: 'Guides',
      summary: "Des réponses aux questions qu'on nous pose au téléphone. Chaque guide commence par la réponse et finit par les sources.",
    },
    en: {
      title: 'Pest control guides for Montreal homes',
      description: 'How to keep rats away, recognize a bed bug bite and find out who pays the exterminator. Short guides with official sources.',
      heading: 'Guides',
      summary: 'Answers to the questions people ask us on the phone. Each guide opens with the answer and ends with its sources.',
    },
  },
};
