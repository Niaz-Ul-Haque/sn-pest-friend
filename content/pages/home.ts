import { GOOGLE_PROFILE } from '@/constants/contact';
import { formatPrice, formatRating } from '@/lib/format';
import { PRICES } from '@/lib/quote';
import type { GuideKey, PestKey } from '../slugs';
import type { Card, Faq, Localized, PageMeta } from '../types';

export const PICKER_PESTS: PestKey[] = ['bed-bugs', 'mice', 'rats', 'cockroaches', 'ants', 'carpenter-ants', 'wasps', 'spiders'];

export const FEATURED_GUIDES: GuideKey[] = [
  'bed-bug-bites', 'get-rid-of-rats', 'keep-rats-away', 'mouse-or-rat-droppings', 'who-pays-exterminator', 'choose-exterminator',
];

interface Service extends Card {
  pests: PestKey[];
}

interface HomeText extends PageMeta {
  heading: [string, string, string];
  lead: string;
  badges: string[];
  pickerTitle: string;
  pickerNote: string;
  services: { eyebrow: string; title: string; text: string; items: Service[] };
  alsoOffered: string;
  process: { eyebrow: string; title: string; text: string; steps: Card[] };
  proof: { title: string; stats: { value: string; label: string }[]; reviews: { quote: string; author: string }[] };
  areas: { eyebrow: string; title: string; text: string };
  guides: { eyebrow: string; title: string; text: string };
  contact: { eyebrow: string; title: string; text: string };
  faqs: Faq[];
}

const { spiders, mice, wasps } = PRICES.apartment;

export const HOME: Localized<HomeText> = {
  fr: {
    title: 'Exterminateur à Montréal et LaSalle | SN Pest Control',
    description: 'Gestion parasitaire à Montréal : punaises de lit, souris, rats, coquerelles et fourmis. Prix affichés, taxes incluses. Soumission gratuite : 514 582-4400.',
    heading: ['Votre', 'exterminateur', 'à Montréal'],
    lead: "Dites-nous ce que vous avez vu. On identifie le parasite, on vous donne le prix, puis on traite.",
    badges: ['Permis et assurances', 'Urgences 24 h sur 24', 'Depuis 2020'],
    pickerTitle: "Qu'avez-vous vu?",
    pickerNote: 'Prix de départ pour un logement, taxes incluses.',
    services: {
      eyebrow: 'Services',
      title: 'Ce que nous traitons',
      text: "Notre service de gestion parasitaire commence par une inspection. Voici comment on s'y prend avec les parasites qu'on voit le plus souvent.",
      items: [
        {
          title: 'Punaises de lit',
          text: "On inspecte le lit, les meubles et les plinthes avant de choisir le traitement. Vous recevez une liste de préparation, et un deuxième passage est prévu au besoin parce que les œufs peuvent éclore après le premier.",
          pests: ['bed-bugs'],
        },
        {
          title: 'Souris et rats',
          text: "On cherche par où ils entrent, on installe des pièges ou des stations d'appât verrouillées, puis on bouche les accès pour qu'ils ne reviennent pas.",
          pests: ['mice', 'rats'],
        },
        {
          title: 'Coquerelles',
          text: "On place du gel-appât dans les fissures, sous l'évier et derrière les électros, là où elles se cachent le jour.",
          pests: ['cockroaches'],
        },
        {
          title: 'Fourmis',
          text: 'On suit la piste jusqu\'au nid. Pour les fourmis charpentières, on cherche aussi le bois humide qui les a attirées.',
          pests: ['ants', 'carpenter-ants'],
        },
        {
          title: 'Guêpes et frelons',
          text: "On traite le nid, puis on l'enlève quand il est accessible. Ne bouchez pas le trou d'entrée avant notre visite.",
          pests: ['wasps', 'hornets'],
        },
        {
          title: "Puces, araignées et poissons d'argent",
          text: "Si vous ne reconnaissez pas ce que vous avez vu, envoyez-nous une photo par WhatsApp. On vous dira ce que c'est.",
          pests: ['fleas', 'spiders', 'silverfish'],
        },
      ],
    },
    alsoOffered: 'Autres services :',
    process: {
      eyebrow: 'Déroulement',
      title: 'De votre appel au suivi',
      text: 'Vous connaissez le prix avant que le traitement commence.',
      steps: [
        { title: 'Vous nous contactez', text: 'Par téléphone ou par WhatsApp. Une photo aide beaucoup.' },
        { title: 'On inspecte', text: "On confirme l'espèce, on cherche d'où elle vient et on vous donne le prix." },
        { title: 'On traite', text: "On vous dit quoi préparer et combien de temps rester à l'extérieur." },
        { title: 'On fait le suivi', text: 'Si les parasites reviennent pendant la garantie, on revient sans frais.' },
      ],
    },
    proof: {
      title: 'Ce que disent nos clients sur Google',
      stats: [
        { value: formatRating('fr', GOOGLE_PROFILE.rating), label: `sur Google, ${GOOGLE_PROFILE.reviewCount} avis` },
        { value: '2 à 4 h', label: 'pour une urgence' },
        { value: '50 km', label: 'autour du centre-ville' },
        { value: '2020', label: 'année de nos débuts' },
      ],
      reviews: [
        {
          quote: "SN Pestcontrol est le meilleur service d'extermination à Montréal. Anwar Hossain et son équipe ont résolu notre problème de souris en un rien de temps. Très satisfait!",
          author: 'Hamidia R.',
        },
        { quote: 'Service incroyable. Respectueux envers leur client et fait le travail rapidement', author: 'Tasnim S.' },
        { quote: 'Service impeccable de SN Pestcontrol! Ils ont éliminé notre infestation de cafards rapidement [...]', author: 'Mohammed N. M.' },
      ],
    },
    areas: {
      eyebrow: 'Secteurs',
      title: 'De LaSalle à tout le Grand Montréal',
      text: "Notre adresse est au 2311, rue Lise, à LaSalle. On se déplace sur toute l'île, à Laval et sur la Rive-Sud.",
    },
    guides: {
      eyebrow: 'Guides',
      title: 'Avant de nous appeler',
      text: 'Quoi faire vous-même, quand appeler et qui paie. Les sources sont à la fin de chaque guide.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Parlez à un exterminateur',
      text: "Appelez, écrivez sur WhatsApp ou obtenez une estimation en ligne en moins d'une minute.",
    },
    faqs: [
      {
        question: 'Combien coûte un exterminateur à Montréal?',
        answer: `Chez nous, un traitement en logement commence à ${formatPrice('fr', spiders)} pour les araignées ou les poissons d'argent, à ${formatPrice('fr', mice)} pour les souris, les rats, les coquerelles ou les fourmis, et à ${formatPrice('fr', wasps)} pour les punaises de lit ou un nid de guêpes. Les taxes sont incluses. Une infestation plus grave coûte plus cher. Le détail est sur la page des [prix](prices).`,
      },
      {
        question: 'En combien de temps pouvez-vous venir?',
        answer: "Pour une urgence, comptez de 2 à 4 heures dans le Grand Montréal. Appelez au lieu d'écrire si vous avez des punaises de lit actives, un rat dans le logement ou un nid de guêpes près d'une porte.",
      },
      {
        question: 'Qui paie, le propriétaire ou le locataire?',
        answer: "Le propriétaire est responsable par défaut. Le locataire peut avoir à payer si le propriétaire prouve qu'il a causé le problème. Notre guide explique [qui doit payer l'exterminateur](guide/who-pays-exterminator) et comment aviser le propriétaire par écrit.",
      },
      {
        question: 'Faut-il quitter le logement pendant le traitement?',
        answer: "Oui, si on applique un pesticide. Au Québec, les personnes et les animaux doivent être à l'extérieur pendant l'application. On vous dit à quelle heure vous pouvez rentrer. Pour poser un piège ou boucher un trou, vous n'avez pas à sortir.",
      },
      {
        question: 'Vos traitements sont-ils garantis?',
        answer: "Oui. La garantie dure en général de 30 à 90 jours, selon le parasite. Si le problème revient pendant cette période, on retourne sur place sans frais. Il faut avoir suivi les consignes de préparation. Les détails sont dans nos [conditions](terms).",
      },
    ],
  },
  en: {
    title: 'Pest control and exterminator in Montreal | SN Pest Control',
    description: 'Exterminator based in LaSalle. Bed bugs, mice, rats, cockroaches and ants. Prices posted, taxes included. Free quote anywhere in Montreal: 514 582-4400.',
    heading: ['Pest control in', 'Montreal', ''],
    lead: 'Tell our exterminators what you saw. They identify the pest, give you the price, then treat it.',
    badges: ['Licensed and insured', '24-hour emergency line', 'Since 2020'],
    pickerTitle: 'What did you see?',
    pickerNote: 'Starting price for an apartment, taxes included.',
    services: {
      eyebrow: 'Services',
      title: 'What we treat',
      text: 'Each pest needs its own method. Here is how we handle the ones we see most.',
      items: [
        {
          title: 'Bed bugs',
          text: 'We check the bed, furniture and baseboards before choosing a treatment. You get a preparation list, and we plan a second visit if needed because eggs can hatch after the first one.',
          pests: ['bed-bugs'],
        },
        {
          title: 'Mice and rats',
          text: 'We look for the way in, set traps or locked bait stations, then close the gaps to keep them from coming back.',
          pests: ['mice', 'rats'],
        },
        {
          title: 'Cockroaches',
          text: 'We place gel bait in cracks, under the sink and behind appliances, where they hide during the day.',
          pests: ['cockroaches'],
        },
        {
          title: 'Ants',
          text: 'We follow the trail back to the nest. With carpenter ants, we also look for the damp wood that drew them in.',
          pests: ['ants', 'carpenter-ants'],
        },
        {
          title: 'Wasps and hornets',
          text: 'We treat the nest, then take it down when it can be reached. Leave the entry hole open until we get there.',
          pests: ['wasps', 'hornets'],
        },
        {
          title: 'Fleas, spiders and other insects',
          text: 'If you do not recognize an insect, send us a photo on WhatsApp and we will tell you what it is.',
          pests: ['fleas', 'spiders', 'silverfish'],
        },
      ],
    },
    alsoOffered: 'Other services:',
    process: {
      eyebrow: 'How it works',
      title: 'From your call to the follow-up',
      text: 'You know the price before treatment starts.',
      steps: [
        { title: 'You contact us', text: 'By phone or WhatsApp. A photo helps a lot.' },
        { title: 'We inspect', text: 'We confirm the species, look for where it comes from and give you the price.' },
        { title: 'We treat', text: 'We tell you what to prepare and how long to stay out.' },
        { title: 'We follow up', text: 'If the pests return during the warranty, we come back at no charge.' },
      ],
    },
    proof: {
      title: 'What our customers say on Google',
      stats: [
        { value: formatRating('en', GOOGLE_PROFILE.rating), label: `on Google, ${GOOGLE_PROFILE.reviewCount} reviews` },
        { value: '2 to 4 h', label: 'for an emergency' },
        { value: '50 km', label: 'from downtown' },
        { value: '2020', label: 'year we started' },
      ],
      reviews: [
        {
          quote: 'Fantastic service! Anwar is very thorough and really takes the time to find the root cause of the problem. He communicates clearly and always follows up to make sure things are taken care of.',
          author: 'Gurkamal S.',
        },
        {
          quote: 'Anwar was very courteous and professional! He was here within 20 minutes to get the job done. I would recommend to anybody!',
          author: 'Johnny C.',
        },
        { quote: 'Excellent bedbugs service and good price! Thanks Anwar', author: 'Pat M.' },
      ],
    },
    areas: {
      eyebrow: 'Areas',
      title: 'From LaSalle across Greater Montreal',
      text: 'We are at 2311 rue Lise in LaSalle. We travel across the island, to Laval and to the South Shore.',
    },
    guides: {
      eyebrow: 'Guides',
      title: 'Before you call us',
      text: 'Answers to common questions, with sources listed at the end of each guide.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Talk to an exterminator',
      text: 'Call, message us on WhatsApp or get an online estimate in under a minute.',
    },
    faqs: [
      {
        question: 'How much does an exterminator cost in Montreal?',
        answer: `Our apartment treatments start at ${formatPrice('en', spiders)} for spiders or silverfish, ${formatPrice('en', mice)} for mice, rats, cockroaches or ants, and ${formatPrice('en', wasps)} for bed bugs or a wasp nest. Taxes are included. A heavier infestation costs more. The full list is on our [prices](prices) page.`,
      },
      {
        question: 'How fast can you come?',
        answer: 'For an emergency, expect 2 to 4 hours in Greater Montreal. Call instead of writing if you have active bed bugs, a rat inside your home or a wasp nest near a door.',
      },
      {
        question: 'Who pays, the landlord or the tenant?',
        answer: 'The landlord is responsible by default. The tenant may have to pay if the landlord proves the tenant caused the problem. Our guide covers [who pays the exterminator](guide/who-pays-exterminator) and how to notify a landlord in writing.',
      },
      {
        question: 'Do I have to leave during treatment?',
        answer: 'Yes, if we apply a pesticide. In Quebec, people and pets must be out during the application. We tell you what time you can go back in. Setting a trap or sealing a gap does not require you to leave.',
      },
      {
        question: 'Do your treatments come with a warranty?',
        answer: 'Yes. The warranty usually runs 30 to 90 days, depending on the pest. If the problem returns in that time, we come back at no charge. The warranty applies only if you followed the preparation steps. Details are in our [terms](terms).',
      },
    ],
  },
};
