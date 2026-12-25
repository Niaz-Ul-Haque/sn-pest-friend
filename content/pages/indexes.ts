import type { Answers } from '@/lib/identify';
import type { ServiceId } from '@/lib/quote';
import { PEST_SLUGS } from '../slugs';
import type { Localized, PageMeta, RichString, Section } from '../types';
import { UI } from '../ui';
import { pestTable } from './prices';

interface IndexText extends PageMeta {
  heading: string;
  summary: string;
  sections?: Section[];
}

export interface FinderText {
  legends: Record<keyof Answers, string>;
  hints: Partial<Record<keyof Answers, string>>;
  options: { [Question in keyof Answers]-?: Record<NonNullable<Answers[Question]>, string> };
  any: string;
  reset: string;
  none: RichString;
  listHeading: string;
  sizeLabel: string;
  to: string;
  colourLabel: string;
  roomLabel: string;
}

const PEST_COUNT = Object.keys(PEST_SLUGS).length;
const COMMON_PESTS: ServiceId[] = ['rats', 'mice', 'bed-bugs', 'cockroaches', 'ants', 'wasps'];

export const INDEXES: Record<'pests' | 'areas' | 'guides' | 'identify', Localized<IndexText>> = {
  pests: {
    fr: {
      title: 'Parasites à Montréal : identifiez le vôtre en photo',
      description: `${PEST_COUNT} parasites en photo, avec des conseils pour chacun et un prix de départ pour les plus courants. Trouvez le vôtre en quelques secondes.`,
      heading: 'Quel parasite avez-vous vu?',
      summary: "Trouvez la photo qui ressemble à ce que vous avez vu. Chaque page explique quoi faire aujourd'hui. Pour les parasites les plus courants, vous y trouverez aussi le prix de départ. Si vous hésitez, [triez-les par couleur, grosseur et pièce](identify) ou envoyez-nous votre photo [par WhatsApp](whatsapp).",
    },
    en: {
      title: 'Montreal pests: identify yours by photo',
      description: `${PEST_COUNT} pests found in Montreal, with a photo of each, advice on what to do today and starting prices for the most common ones. Find yours.`,
      heading: 'Which pest did you see?',
      summary: 'Find the photo that looks like what you saw. Each page tells you what to do today, and the most common pests have a starting price. If you are not sure, [sort them by colour, size and room](identify) or send us your photo [on WhatsApp](whatsapp).',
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
  identify: {
    fr: {
      title: 'Identifier un insecte à Montréal : photos et tailles',
      description: "Identifier un insecte à partir de ce que vous avez vu : s'il marche ou vole, sa couleur, sa grosseur et la pièce. Une photo par parasite.",
      heading: 'Quel est cet insecte?',
      summary: "Répondez à une question ou aux quatre, et la liste garde seulement les parasites qui correspondent. Comparez ensuite les photos. Si vous hésitez encore, envoyez-nous la vôtre [par WhatsApp](whatsapp).",
      sections: [
        {
          heading: "Prendre une photo qu'on peut identifier",
          blocks: [
            'La netteté compte plus que le gros plan. Trop près, le téléphone ne fait plus la mise au point.',
            {
              steps: [
                "Photographiez l'insecte par-dessus, avec le corps au complet dans l'image.",
                "Posez une pièce de 10 cents (18 mm) à côté de l'insecte. Elle sert de règle.",
                "Touchez l'insecte à l'écran pour faire la mise au point. Si l'image reste floue, reculez un peu et zoomez.",
                "Mettez-vous à la lumière d'une fenêtre ou d'une lampe, sans contre-jour.",
                'Ajoutez une photo de côté. Les pattes, les antennes et la forme du dos départagent des espèces qui se ressemblent vues de haut.',
              ],
            },
            "Envoyez les photos [par WhatsApp](whatsapp) en précisant la pièce et le moment où vous avez vu la bête.",
          ],
        },
        {
          heading: 'Quoi garder',
          blocks: [
            "Gardez l'insecte, même mort ou abîmé. Ramassez-le avec du ruban transparent ou mettez-le dans un petit pot fermé.",
            {
              list: [
                'Les peaux vides et les ailes tombées, dans un sac à part.',
                "L'emballage de nourriture percé ou le tissu troué, fermé dans un sac.",
                'Une note avec la pièce, la date et l\'heure.',
                'Une tique retirée de la peau. Le service gratuit [eTick](https://www.etick.ca/) peut l\'identifier à partir de vos photos.',
              ],
            },
            'Ne touchez pas aux crottes de souris ou de rat et ne les balayez pas. Photographiez-les à côté de la pièce de monnaie, puis lisez [comment les ramasser](guide/mouse-or-rat-droppings).',
          ],
        },
        {
          heading: 'Quand la grosseur trompe',
          blocks: [
            'Les jeunes sont plus petits que les adultes et ne leur ressemblent pas toujours. Une [punaise de lit](pest/bed-bugs) qui sort de l\'œuf mesure environ 1,5 mm, une adulte de 4 à 7 mm. Après un repas de sang, elle gonfle et s\'allonge.',
            "Mesurez seulement le corps. Les longues pattes de la [scutigère](pest/centipedes) la font paraître bien plus grosse, et la queue d'une souris ne compte pas. Dans une même colonie, les [fourmis charpentières](pest/carpenter-ants) n'ont pas toutes la même longueur.",
            "Le tri tient compte des jeunes : une bibitte qui marche peut sortir dans une grosseur plus petite que celle de l'adulte. Si la liste est vide, remettez la grosseur à « Je ne sais pas » et comparez les photos. Pour une petite bête plate et brune trouvée dans le lit, voyez les [sosies de la punaise de lit](guide/bed-bug-look-alikes).",
          ],
        },
      ],
    },
    en: {
      title: 'Identify a bug in Montreal: photos and sizes',
      description: 'Identify a bug from what you saw: whether it walks or flies, its colour, size and the room. Each pest on the list has a photo and its own page.',
      heading: 'Which insect is this?',
      summary: 'Answer one question or all four, and the list keeps only the pests that fit. Then compare the photos. If you are still not sure, send us yours [on WhatsApp](whatsapp).',
      sections: [
        {
          heading: 'Take a photo that can be identified',
          blocks: [
            'Sharpness matters more than getting close. If the phone is too near, it cannot focus.',
            {
              steps: [
                'Shoot from above, with the whole body in the picture.',
                'Put a dime (18 mm) right beside it to show the size.',
                'Tap the insect on the screen to focus. If it stays blurry, move back a little and zoom in.',
                'Use the light from a window or a lamp, and do not shoot against it.',
                'Add a photo from the side. Legs, antennae and the shape of the back separate species that look alike from above.',
              ],
            },
            'Send the photos [on WhatsApp](whatsapp) with the room and the time you saw the insect.',
          ],
        },
        {
          heading: 'What to keep',
          blocks: [
            'Keep the insect, even if it is dead or damaged. Pick it up with clear tape or put it in a small closed jar.',
            {
              list: [
                'Shed skins and loose wings, in a separate bag.',
                'A chewed food package or a holed piece of fabric, sealed in a bag.',
                'A note with the room, the date and the time.',
                'A tick removed from skin. The free [eTick](https://www.etick.ca/) service can identify it from your photos.',
              ],
            },
            'Do not touch or sweep mouse or rat droppings. Photograph them beside the coin, then read [how to clean them up](guide/mouse-or-rat-droppings).',
          ],
        },
        {
          heading: 'When size misleads',
          blocks: [
            'Young ones are smaller than adults and do not always look like them. A newly hatched [bed bug](pest/bed-bugs) is about 1.5 mm long, an adult 4 to 7 mm. After a blood meal it swells and gets longer.',
            'Measure the body only. The long legs of a [house centipede](pest/centipedes) make it look much bigger, and the tail of a mouse does not count. [Carpenter ants](pest/carpenter-ants) from one colony are not all the same length.',
            'The finder allows for young ones, so a crawling pest can show up in a size below its adult size. If the list comes up empty, set size back to "I don\'t know" and compare the photos. For a flat brown bug found in a bed, check the [bed bug look-alikes](guide/bed-bug-look-alikes).',
          ],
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

export const FINDER: Localized<FinderText> = {
  fr: {
    legends: { kind: "Qu'avez-vous vu?", colour: 'De quelle couleur?', size: 'De quelle grosseur?', room: "Où l'avez-vous vu?" },
    hints: { size: 'Comptez le corps, sans les pattes ni la queue.' },
    options: {
      kind: { crawls: 'Une bibitte qui marche ou saute', flies: 'Une bibitte qui vole', animal: 'Un rat ou une souris' },
      colour: { brown: 'Brun', black: 'Noir', grey: 'Gris', white: 'Blanc', red: 'Rouge', green: 'Vert', patterned: 'Rayé ou tacheté' },
      size: {
        small: "Moins de 3\u00a0mm (moins d'un demi-grain de riz)",
        medium: "3 à 10\u00a0mm (autour d'un grain de riz)",
        large: "Plus de 10\u00a0mm (plus long que la largeur de l'ongle du petit doigt)",
      },
      room: { kitchen: 'Cuisine', bathroom: 'Salle de bain', bedroom: 'Chambre', 'living-room': 'Salon', basement: 'Sous-sol', attic: 'Grenier', outside: 'Dehors' },
    },
    any: 'Je ne sais pas',
    reset: 'Recommencer',
    none: 'Aucun parasite de la liste ne correspond. [Envoyez-nous une photo par WhatsApp](whatsapp).',
    listHeading: 'Les parasites',
    sizeLabel: 'Grosseur :',
    to: 'à',
    colourLabel: 'Couleur :',
    roomLabel: 'Vu surtout :',
  },
  en: {
    legends: { kind: 'What did you see?', colour: 'What colour was it?', size: 'How big was it?', room: 'Where did you see it?' },
    hints: { size: 'Count the body, without the legs or tail.' },
    options: {
      kind: { crawls: 'A bug that walks or jumps', flies: 'A bug that flies', animal: 'A rat or a mouse' },
      colour: { brown: 'Brown', black: 'Black', grey: 'Grey', white: 'White', red: 'Red', green: 'Green', patterned: 'Striped or spotted' },
      size: {
        small: 'Under 3\u00a0mm (less than half a grain of rice)',
        medium: '3 to 10\u00a0mm (around a grain of rice)',
        large: 'Over 10\u00a0mm (longer than your little fingernail is wide)',
      },
      room: { kitchen: 'Kitchen', bathroom: 'Bathroom', bedroom: 'Bedroom', 'living-room': 'Living room', basement: 'Basement', attic: 'Attic', outside: 'Outside' },
    },
    any: "I don't know",
    reset: 'Start over',
    none: 'No pest on the list fits these answers. [Send us a photo on WhatsApp](whatsapp).',
    listHeading: 'The pests',
    sizeLabel: 'Size:',
    to: 'to',
    colourLabel: 'Colour:',
    roomLabel: 'Usually seen:',
  },
};
