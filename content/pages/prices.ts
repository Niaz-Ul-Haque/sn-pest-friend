import { formatPercent, formatPrice } from '@/lib/format';
import { FREQUENCY_DISCOUNTS, PACKAGES, PRICES, SECOND_BED_BUG_TREATMENT, SERVICE_IDS, SEVERITY_MULTIPLIERS, keysOf } from '@/lib/quote';
import type { PackageId, PropertyType, ServiceId } from '@/lib/quote';
import { PEST_NAMES } from '../names';
import type { Block, Language, Localized, PageText } from '../types';
import { QUOTE } from './quote';

const { spiders, mice, wasps } = PRICES.apartment;

const PRICED_PROPERTIES: PropertyType[] = ['apartment', 'detached-small', 'commercial'];

export function pestTable(language: Language, caption: string, head: string[], services: readonly ServiceId[] = SERVICE_IDS, properties = PRICED_PROPERTIES): Block {
  return {
    table: {
      caption,
      head,
      rows: services.map((service) => [
        `[${PEST_NAMES[service][language]}](pest/${service})`, ...properties.map((property) => formatPrice(language, PRICES[property][service])),
      ]),
    },
  };
}

function packageTable(language: Language, caption: string, head: string[]): Block {
  return {
    table: {
      caption,
      head,
      rows: keysOf<PackageId>(PACKAGES).map((id) => [
        QUOTE[language].packages[id], formatPrice(language, PRICES.apartment[id]), formatPrice(language, PRICES.commercial[id]),
      ]),
    },
  };
}

const extra = (language: Language, severity: 'medium' | 'high') => formatPercent(language, SEVERITY_MULTIPLIERS[severity] - 1);
const secondTreatment = (language: Language) => formatPrice(language, SECOND_BED_BUG_TREATMENT);

export const PRICES_PAGE: Localized<PageText> = {
  fr: {
    title: "Prix d'un exterminateur à Montréal, par parasite",
    description: 'Souris, rats, punaises de lit, coquerelles, fourmis : nos prix de départ, taxes incluses, et ce qui les fait monter. Soumission gratuite au 514 582-4400.',
    heading: "Prix d'un exterminateur à Montréal",
    summary: `Un traitement en logement commence à ${formatPrice('fr', spiders)} ou ${formatPrice('fr', mice)} pour la plupart des parasites et à ${formatPrice('fr', wasps)} pour les punaises de lit ou les guêpes. Ces prix comprennent les taxes. On confirme le montant après l'inspection, avant de commencer.`,
    sections: [
      {
        heading: 'Prix de départ par parasite',
        blocks: [
          pestTable('fr', 'Prix de départ, taxes incluses', ['Parasite', 'Appartement ou condo', 'Maison', 'Commerce']),
          `Pour les punaises de lit, une maison de ville commence à ${formatPrice('fr', PRICES.townhouse['bed-bugs'])}. Si un deuxième traitement est nécessaire, il coûte ${secondTreatment('fr')}.`,
          "Si votre parasite n'est pas dans le tableau, appelez-nous ou envoyez une photo. On vous donnera un prix.",
        ],
      },
      {
        heading: 'Forfaits pour plusieurs parasites',
        blocks: [
          packageTable('fr', 'Prix des forfaits, taxes incluses', ['Forfait', 'Résidentiel', 'Commerce']),
          `Un service régulier coûte aussi moins cher par visite : ${formatPercent('fr', FREQUENCY_DISCOUNTS.seasonal)} de moins pour une visite par saison et ${formatPercent('fr', FREQUENCY_DISCOUNTS.monthly)} de moins pour une visite par mois.`,
        ],
      },
      {
        heading: 'Ce qui fait monter le prix',
        blocks: [
          {
            list: [
              `Le nombre de parasites. Notre calculateur ajoute environ ${extra('fr', 'medium')} quand vous en voyez plusieurs et ${extra('fr', 'high')} quand vous en voyez tous les jours. Le prix d'un forfait ne change pas.`,
              'La taille du logement, surtout pour les punaises de lit, parce que chaque pièce où on dort doit être traitée.',
              "L'accès. Un nid de guêpes au troisième étage ou un vide sanitaire demande plus de temps.",
              "Les trous à boucher. Fermer l'espace autour d'un tuyau va vite, mais une fondation fissurée est un travail à part. On vous le dit dans la soumission.",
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
        question: "L'inspection est-elle gratuite?",
        answer: "Oui, l'inspection et la soumission sont gratuites. Vous n'êtes pas obligé d'accepter le prix.",
      },
      {
        question: 'Le prix en ligne est-il le prix final?',
        answer: "C'est une estimation basée sur vos réponses. On confirme le prix après avoir vu le logement, et le traitement commence seulement si vous l'acceptez.",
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
    title: 'Exterminator cost in Montreal, pest by pest',
    description: 'Mice, rats, bed bugs, cockroaches, ants: our starting prices with taxes included, and what pushes them up. Free quote by phone at 514 582-4400.',
    heading: 'What an exterminator costs in Montreal',
    summary: `An apartment treatment starts at ${formatPrice('en', spiders)} or ${formatPrice('en', mice)} for most pests and ${formatPrice('en', wasps)} for bed bugs or wasps. These prices include taxes. We confirm the amount after the inspection, before we start.`,
    sections: [
      {
        heading: 'Starting prices by pest',
        blocks: [
          pestTable('en', 'Starting prices, taxes included', ['Pest', 'Apartment or condo', 'House', 'Business']),
          `Bed bug treatment in a townhouse starts at ${formatPrice('en', PRICES.townhouse['bed-bugs'])}. If a second treatment is needed, it costs ${secondTreatment('en')}.`,
          'If your pest is not in the table, call us or send a photo and we will give you a price.',
        ],
      },
      {
        heading: 'Packages for more than one pest',
        blocks: [
          packageTable('en', 'Package prices, taxes included', ['Package', 'Residential', 'Business']),
          `Regular service also costs less per visit: ${formatPercent('en', FREQUENCY_DISCOUNTS.seasonal)} off for one visit per season and ${formatPercent('en', FREQUENCY_DISCOUNTS.monthly)} off for one visit per month.`,
        ],
      },
      {
        heading: 'What pushes the price up',
        blocks: [
          {
            list: [
              `How many pests there are. Our calculator adds about ${extra('en', 'medium')} when you see several and ${extra('en', 'high')} when you see them every day. Package prices stay the same.`,
              'The size of the home, mostly for bed bugs, because every room where someone sleeps has to be treated.',
              'Access. A wasp nest on the third floor or a crawl space takes more time.',
              'Gaps to seal. Closing the space around a pipe is quick, but a cracked foundation is a separate job. We say so in the quote.',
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
        question: 'Is the inspection free?',
        answer: 'Yes, the inspection and the quote are free. You do not have to accept the price.',
      },
      {
        question: 'Is the online price the final price?',
        answer: 'It is an estimate based on your answers. We confirm the price after seeing the home, and treatment starts only if you accept it.',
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
