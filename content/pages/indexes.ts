import type { ServiceId } from '@/lib/quote';
import { PEST_SLUGS } from '../slugs';
import type { Localized, PageMeta, Section } from '../types';
import { UI } from '../ui';
import { pestTable } from './prices';

interface IndexText extends PageMeta {
  heading: string;
  summary: string;
  sections?: Section[];
}

const PEST_COUNT = Object.keys(PEST_SLUGS).length;
const COMMON_PESTS: ServiceId[] = ['rats', 'mice', 'bed-bugs', 'cockroaches', 'ants', 'wasps'];

export const INDEXES: Record<'pests' | 'areas' | 'guides', Localized<IndexText>> = {
  pests: {
    fr: {
      title: 'Parasites à Montréal : identifiez le vôtre en photo',
      description: `${PEST_COUNT} parasites en photo, avec des conseils pour chacun et un prix de départ pour les plus courants. Trouvez le vôtre en quelques secondes.`,
      heading: 'Quel parasite avez-vous vu?',
      summary: "Trouvez la photo qui ressemble à ce que vous avez vu. Chaque page explique quoi faire aujourd'hui. Pour les parasites les plus courants, vous y trouverez aussi le prix de départ. Si vous hésitez, envoyez-nous votre photo [par WhatsApp](whatsapp).",
    },
    en: {
      title: 'Montreal pests: identify yours by photo',
      description: `${PEST_COUNT} pests found in Montreal, with a photo of each, advice on what to do today and starting prices for the most common ones. Find yours.`,
      heading: 'Which pest did you see?',
      summary: 'Find the photo that looks like what you saw. Each page tells you what to do today, and the most common pests have a starting price. If you are not sure, send us your photo [on WhatsApp](whatsapp).',
    },
  },
  areas: {
    fr: {
      title: 'Exterminateur près de chez vous, Grand Montréal',
      description: "On part de LaSalle et on se déplace dans toute l'île de Montréal, à Laval et sur la Rive-Sud. Trouvez votre arrondissement ou votre ville.",
      heading: 'Un exterminateur près de chez vous',
      summary: "On part de LaSalle et on se déplace jusqu'à 50 km du centre-ville. Pour une urgence, comptez de 2 à 4 heures avant notre arrivée. Trouvez votre secteur ci-dessous ou appelez-nous.",
      sections: [
        {
          heading: 'Quand on peut venir',
          blocks: [
            "Un rat dans la cuisine ou un nid de guêpes près d'une porte n'attend pas. La ligne d'urgence répond 24 heures sur 24, et on arrive de 2 à 4 heures plus tard dans le Grand Montréal.",
            `Pour une visite ordinaire, on est ouverts de ${UI.fr.weekdayHours} en semaine et de ${UI.fr.weekendHours} la fin de semaine.`,
          ],
        },
        {
          heading: 'Combien ça coûte',
          blocks: [
            pestTable('fr', 'Prix de départ en appartement, taxes incluses', ['Parasite', 'À partir de'], COMMON_PESTS, ['apartment']),
            "L'inspection et la soumission sont gratuites. Pour une maison ou un commerce, consultez les [prix](prices) ou faites une [estimation en ligne](quote).",
          ],
        },
        {
          heading: 'Quoi nous dire quand vous appelez',
          blocks: [
            {
              list: [
                "Ce que vous avez vu, dans quelle pièce et depuis quand. Une photo envoyée [par WhatsApp](whatsapp) nous aide à identifier le parasite.",
                "Votre adresse, l'étage et le type de logement.",
                'Dites-nous si vous louez. Le propriétaire doit souvent [payer le traitement](guide/who-pays-exterminator).',
                "S'il y a des enfants, des animaux ou un aquarium chez vous.",
              ],
            },
          ],
        },
        {
          heading: 'Un rat dans la rue ou au parc',
          blocks: ["À Montréal, signalez-le au 311. Notre guide explique [qui appeler](guide/report-rats) selon l'endroit où vous l'avez vu."],
        },
      ],
    },
    en: {
      title: 'Exterminator near you in Greater Montreal',
      description: 'We are based in LaSalle and work across the island of Montreal, in Laval and on the South Shore. Find your borough or city.',
      heading: 'An exterminator near you',
      summary: 'We are based in LaSalle and travel up to 50 km from downtown. In an emergency, allow 2 to 4 hours for us to arrive. Find your area below or call us.',
      sections: [
        {
          heading: 'When we can come',
          blocks: [
            'A rat in the kitchen or a wasp nest by the door cannot wait. The emergency line answers 24 hours a day, and we arrive 2 to 4 hours later in Greater Montreal.',
            `For a regular visit, we are open from ${UI.en.weekdayHours} on weekdays and from ${UI.en.weekendHours} on weekends.`,
          ],
        },
        {
          heading: 'What it costs',
          blocks: [
            pestTable('en', 'Starting prices for an apartment, taxes included', ['Pest', 'From'], COMMON_PESTS, ['apartment']),
            'The inspection and quote are free. For a house or a business, see our [prices](prices) or get an [online estimate](quote).',
          ],
        },
        {
          heading: 'What to tell us when you call',
          blocks: [
            {
              list: [
                'What you saw, in which room and since when. A photo sent [on WhatsApp](whatsapp) helps us identify the pest.',
                'Your address, the floor and the type of home.',
                'Tell us if you rent. The landlord often has to [pay for the treatment](guide/who-pays-exterminator).',
                'If there are children, pets or an aquarium in your home.',
              ],
            },
          ],
        },
        {
          heading: 'A rat in the street or in a park',
          blocks: ['In Montreal, report it to 311. Our guide explains [who to call](guide/report-rats) depending on where you saw it.'],
        },
      ],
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
