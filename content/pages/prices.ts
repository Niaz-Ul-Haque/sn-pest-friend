import type { ServiceId } from '@/lib/quote';
import { PEST_NAMES } from '../names';
import type { Block, Language, Localized, PageText } from '../types';

const WORK_BY_PEST: Localized<[ServiceId, string][]> = {
  fr: [
    ['bed-bugs', "Le nombre de pièces où quelqu'un dort, la préparation du logement et les traitements à prévoir"],
    ['mice', "Les ouvertures à trouver et à boucher, puis les visites pour vérifier les pièges"],
    ['rats', "L'endroit d'où ils viennent : une fondation, un vide sanitaire ou l'égout"],
    ['cockroaches', "Le nombre de pièces ou de logements touchés et les visites de suivi"],
    ['ants', "La distance entre la piste et le nid, et l'endroit où il se trouve"],
    ['carpenter-ants', "L'accès au nid, souvent dans du bois humide derrière un mur ou près d'une fenêtre"],
    ['wasps', "La hauteur du nid et sa place : sous un balcon, dans un mur ou dans la terre"],
    ['fleas', "La surface à traiter, surtout les tapis et les endroits où dort l'animal"],
  ],
  en: [
    ['bed-bugs', 'How many rooms people sleep in, how the home is prepared and how many treatments to plan for'],
    ['mice', 'The openings to find and close, then the visits to check the traps'],
    ['rats', 'Where they come from: a foundation, a crawl space or the sewer'],
    ['cockroaches', 'How many rooms or units are affected, and the follow-up visits'],
    ['ants', 'How far the trail runs to the nest, and where the nest is'],
    ['carpenter-ants', 'Access to the nest, often in damp wood behind a wall or near a window'],
    ['wasps', 'How high the nest is and where it sits: under a balcony, inside a wall or in the ground'],
    ['fleas', 'The area to treat, mostly carpets and the places where the pet sleeps'],
  ],
};

export function workTable(language: Language, caption: string, head: [string, string]): Block {
  return {
    table: { caption, head, rows: WORK_BY_PEST[language].map(([pest, work]) => [`[${PEST_NAMES[pest][language]}](pest/${pest})`, work]) },
  };
}

export const PRICES_PAGE: Localized<PageText> = {
  fr: {
    title: "Prix d'un exterminateur à Montréal : ce qui le change",
    description: "Combien coûte un exterminateur à Montréal? Le prix dépend du travail à faire. Voyez ce qui le change pour chaque parasite et comment obtenir une soumission.",
    heading: "Prix d'un exterminateur à Montréal",
    summary: "Le prix est à déterminer selon le travail à faire. On inspecte gratuitement, on vous donne le prix, et le traitement commence seulement si vous l'acceptez.",
    sections: [
      {
        heading: "Pourquoi cette page n'a pas de liste de prix",
        blocks: [
          "Deux logements avec des souris peuvent demander un travail très différent. Dans l'un, elles entrent par un seul trou sous l'évier. Dans l'autre, elles passent par la fondation et par le mur mitoyen, et il faut plusieurs visites. Un montant affiché ici vous donnerait une fausse idée de votre prix.",
          "Notre [calculateur](quote) donne une estimation à partir de vos réponses. Le vrai prix peut être plus bas ou plus haut, parce qu'il dépend entièrement du travail à faire. Pour un commerce ou un immeuble, prenez plutôt le [calculateur commercial](commercialQuote).",
        ],
      },
      {
        heading: 'Ce qui change le prix, par parasite',
        blocks: [
          workTable('fr', "Ce qu'on regarde avant de fixer le prix", ['Parasite', 'Ce qui change le travail']),
          "Si votre parasite n'est pas dans le tableau, décrivez-le au téléphone ou envoyez une photo [par WhatsApp](whatsapp).",
        ],
      },
      {
        heading: 'Ce qui change le prix, peu importe le parasite',
        blocks: [
          {
            list: [
              "Le nombre de parasites. Un problème pris tôt demande moins de travail que des parasites qu'on voit tous les jours.",
              'La taille du logement, surtout pour les punaises de lit, parce que chaque pièce où on dort doit être traitée.',
              "L'accès. Un nid de guêpes au troisième étage ou un vide sanitaire demande plus de temps.",
              "Les trous à boucher. Fermer l'espace autour d'un tuyau va vite, mais une fondation fissurée est un travail à part. On vous le dit dans la soumission.",
              'Le nombre de parasites différents. Des souris et des rats traités à la même visite coûtent moins cher que deux traitements séparés.',
              'Le service régulier. Chaque visite coûte moins cher quand on passe chaque saison ou chaque mois.',
            ],
          },
        ],
      },
      {
        heading: 'Comment obtenir votre prix',
        blocks: [
          {
            steps: [
              "Dites-nous ce que vous avez vu, dans quelle pièce et depuis quand. Une photo nous aide à reconnaître le parasite.",
              "On inspecte le logement. L'inspection et la soumission sont gratuites.",
              "On vous donne le prix. Demandez-nous combien de visites il comprend et ce que couvre la garantie.",
              "Vous décidez. Rien ne commence avant que vous ayez accepté.",
            ],
          },
        ],
      },
      {
        heading: 'Comment comparer deux soumissions',
        blocks: [
          "Demandez à chaque entreprise combien de visites sont comprises, si les taxes le sont, ce que couvre la garantie et combien de temps elle dure. Un prix bas qui ne comprend qu'une visite peut finir par coûter plus cher.",
          'Demandez aussi le numéro de permis. Notre guide explique [comment choisir un exterminateur](guide/choose-exterminator) et où vérifier un permis au Québec.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Combien coûte un exterminateur à Montréal?',
        answer: "Ça dépend du travail à faire : le parasite, le nombre, la taille du logement, l'accès et les visites. Le [calculateur](quote) vous donne une estimation, et on confirme le prix après l'inspection.",
      },
      {
        question: "L'inspection est-elle gratuite?",
        answer: "Oui, l'inspection et la soumission sont gratuites. Vous n'êtes pas obligé d'accepter le prix.",
      },
      {
        question: 'Le montant du calculateur est-il le prix final?',
        answer: "Non, c'est une estimation basée sur vos réponses. On confirme le prix après avoir vu le logement, et le traitement commence seulement si vous l'acceptez.",
      },
      {
        question: 'Pouvez-vous me donner un prix au téléphone?',
        answer: "On peut vous donner une idée si vous décrivez ce que vous avez vu. Le prix se fixe après l'inspection, quand on connaît le travail à faire.",
      },
      {
        question: 'Quels modes de paiement acceptez-vous?',
        answer: 'Argent comptant, carte de crédit, carte de débit et virement. Le paiement se fait à la fin du service.',
      },
      {
        question: 'Est-ce que mon propriétaire doit payer?',
        answer: "Le plus souvent, oui. Lisez [qui paie l'exterminateur](guide/who-pays-exterminator) avant de payer vous-même, et avisez votre propriétaire par écrit.",
      },
    ],
  },
  en: {
    title: 'Exterminator cost in Montreal: what changes the price',
    description: 'What does an exterminator cost in Montreal? The price depends on the work needed. See what changes it for each pest and how to get a free quote from us.',
    heading: 'What an exterminator costs in Montreal',
    summary: 'The price is to be determined by the work needed. We inspect for free, give you the price, and treatment starts only if you accept it.',
    sections: [
      {
        heading: 'Why this page has no price list',
        blocks: [
          'Two homes with mice can need very different work. In one, they come in through a single hole under the sink. In the other, they use the foundation and the wall shared with a neighbour, and it takes several visits. An amount posted here would give you the wrong idea about your price.',
          'Our [calculator](quote) gives an estimate from your answers. The real price can be lower or higher, because it depends entirely on the work needed. For a business or a building, use the [business calculator](commercialQuote) instead.',
        ],
      },
      {
        heading: 'What changes the price, pest by pest',
        blocks: [
          workTable('en', 'What we look at before we set the price', ['Pest', 'What changes the work']),
          'If your pest is not in the table, describe it on the phone or send a photo [on WhatsApp](whatsapp).',
        ],
      },
      {
        heading: 'What changes the price for any pest',
        blocks: [
          {
            list: [
              'How many pests there are. A problem caught early takes less work than pests you see every day.',
              'The size of the home, mostly for bed bugs, because every room where someone sleeps has to be treated.',
              'Access. A wasp nest on the third floor or a crawl space takes more time.',
              'Gaps to seal. Closing the space around a pipe is quick, but a cracked foundation is a separate job. We say so in the quote.',
              'How many kinds of pests you have. Treating mice and rats on the same visit costs less than two separate treatments.',
              'Regular service. Each visit costs less when we come every season or every month.',
            ],
          },
        ],
      },
      {
        heading: 'How to get your price',
        blocks: [
          {
            steps: [
              'Tell us what you saw, in which room and since when. A photo helps us recognize the pest.',
              'We inspect the home. The inspection and the quote are free.',
              'We give you the price. Ask us how many visits it includes and what the warranty covers.',
              'You decide. Nothing starts before you accept.',
            ],
          },
        ],
      },
      {
        heading: 'How to compare two quotes',
        blocks: [
          'Ask each company how many visits the price covers, whether it includes taxes, what the warranty covers and how long it lasts. A low price that covers only one visit can end up costing more.',
          'Ask for the permit number too. Our guide explains [how to choose an exterminator](guide/choose-exterminator) and where to check a permit in Quebec.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does an exterminator cost in Montreal?',
        answer: 'It depends on the work needed: the pest, how many there are, the size of the home, access and the number of visits. The [calculator](quote) gives you an estimate, and we confirm the price after the inspection.',
      },
      {
        question: 'Is the inspection free?',
        answer: 'Yes, the inspection and the quote are free. You do not have to accept the price.',
      },
      {
        question: 'Is the calculator amount the final price?',
        answer: 'No, it is an estimate based on your answers. We confirm the price after seeing the home, and treatment starts only if you accept it.',
      },
      {
        question: 'Can you give me a price over the phone?',
        answer: 'We can give you an idea if you describe what you saw. The price is set after the inspection, once we know the work needed.',
      },
      {
        question: 'How can I pay?',
        answer: 'Cash, credit card, debit card or electronic transfer. Payment is due when the service is done.',
      },
      {
        question: 'Should my landlord pay?',
        answer: 'Most of the time, yes. Read [who pays the exterminator](guide/who-pays-exterminator) before you pay yourself, and notify your landlord in writing.',
      },
    ],
  },
};
