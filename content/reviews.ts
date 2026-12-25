import type { AreaKey, PageRef } from './slugs';
import { AREA_SLUGS } from './slugs';
import type { Language, Localized } from './types';

export interface Review {
  author: string;
  language: Language;
  quote: string;
}

const REVIEWS = {
  hamidia: {
    author: 'Hamidia R.', language: 'fr',
    quote: "SN Pestcontrol est le meilleur service d'extermination à Montréal. Anwar Hossain et son équipe ont résolu notre problème de souris en un rien de temps. Très satisfait!",
  },
  tasnim: { author: 'Tasnim S.', language: 'fr', quote: 'Service incroyable. Respectueux envers leur client et fait le travail rapidement' },
  mohammed: { author: 'Mohammed N. M.', language: 'fr', quote: 'Service impeccable de SN Pestcontrol! Ils ont éliminé notre infestation de cafards rapidement [...]' },
  gurkamal: {
    author: 'Gurkamal S.', language: 'en',
    quote: 'Fantastic service! Anwar is very thorough and really takes the time to find the root cause of the problem. He communicates clearly and always follows up to make sure things are taken care of.',
  },
  johnny: { author: 'Johnny C.', language: 'en', quote: 'Anwar was very courteous and professional! He was here within 20 minutes to get the job done. I would recommend to anybody!' },
  pat: { author: 'Pat M.', language: 'en', quote: 'Excellent bedbugs service and good price! Thanks Anwar' },
  junayed: { author: 'Junayed A.', language: 'en', quote: 'SilverNest Pestcontrol provided fast and effective rodent control. Anwar and his team are the best pest exterminators in Montreal' },
  aman: { author: 'Aman', language: 'en', quote: 'Professional pest exterminators! SN Pestcontrol helped us eliminate cockroaches in our apartment. Best pest control service in Montreal' },
  se: { author: 'S E.', language: 'en', quote: 'Thank you Anwar for the wasp service. It was quick and easy!' },
  noorain: { author: 'Noorain I.', language: 'en', quote: 'Provide quick and efficient service. I no longer have wasp! Would highly recommend them.' },
  jordan: { author: 'Jordan Z.', language: 'en', quote: 'Rapid and excellent service, good communication, great follow-ups as well. What more can you ask for! Highly recommend.' },
  ali: {
    author: 'Ali E. D.', language: 'en',
    quote: '[...] prices are so reasonable, and anwar makes sure to give you the best advice, and notify you when he thinks you are asking for services or products that are not necessary, even if it means less money for his pocket.',
  },
  yeasin: { author: 'Yeasin K.', language: 'en', quote: 'The service was very efficient and professional. Anwar went above and beyond to solve the issues. Would highly recommend.' },
  jazz: { author: 'Jazz J.', language: 'en', quote: 'Really good service and respectful towards others!' },
  mohammedR: { author: 'Mohammed R.', language: 'en', quote: 'Excellent service on top of the best prices and honesty. Highly recommended.' },
} satisfies Record<string, Review>;

type ReviewKey = keyof typeof REVIEWS;

const PAGE_REVIEWS: Partial<Record<PageRef, Localized<ReviewKey[]>>> = {
  home: { fr: ['hamidia', 'tasnim', 'mohammed'], en: ['gurkamal', 'johnny', 'pat'] },
  about: { fr: ['tasnim', 'gurkamal'], en: ['gurkamal', 'yeasin'] },
  prices: { fr: ['ali'], en: ['ali', 'mohammedR'] },
  contact: { fr: ['tasnim'], en: ['jordan'] },
  'pest/mice': { fr: ['hamidia'], en: ['junayed'] },
  'pest/rats': { fr: ['junayed'], en: ['junayed'] },
  'pest/cockroaches': { fr: ['mohammed'], en: ['aman'] },
  'pest/bed-bugs': { fr: ['pat'], en: ['pat'] },
  'pest/wasps': { fr: ['se', 'noorain'], en: ['se', 'noorain'] },
};

const AREA_REVIEWS: Localized<ReviewKey[]> = {
  fr: ['tasnim', 'hamidia', 'mohammed'],
  en: ['johnny', 'gurkamal', 'jordan', 'yeasin', 'ali', 'jazz'],
};

export function reviewsFor(language: Language, page: PageRef): Review[] {
  const [kind, area] = page.split('/');
  const candidates = AREA_REVIEWS[language];
  const keys = kind === 'area' && area
    ? [candidates[Object.keys(AREA_SLUGS).indexOf(area as AreaKey) % candidates.length]]
    : PAGE_REVIEWS[page]?.[language] ?? [];
  return keys.map((key) => REVIEWS[key]);
}
