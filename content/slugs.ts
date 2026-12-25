import type { Localized } from './types';

export const SECTION_SLUGS = {
  home: { fr: '', en: '' },
  pests: { fr: 'parasites', en: 'pests' },
  areas: { fr: 'exterminateur', en: 'exterminator' },
  guides: { fr: 'guides', en: 'guides' },
  prices: { fr: 'prix', en: 'prices' },
  quote: { fr: 'soumission', en: 'quote' },
  commercial: { fr: 'commercial', en: 'commercial' },
  cleaning: { fr: 'nettoyage-et-debarras', en: 'cleaning-and-junk-removal' },
  about: { fr: 'a-propos', en: 'about' },
  contact: { fr: 'contact', en: 'contact' },
  privacy: { fr: 'politique-de-confidentialite', en: 'privacy-policy' },
  terms: { fr: 'conditions-utilisation', en: 'terms-of-service' },
  accessibility: { fr: 'accessibilite', en: 'accessibility' },
} as const satisfies Record<string, Localized>;

export const PEST_SLUGS = {
  'bed-bugs': { fr: 'punaises-de-lit', en: 'bed-bugs' },
  rats: { fr: 'rats', en: 'rats' },
  mice: { fr: 'souris', en: 'mice' },
  cockroaches: { fr: 'coquerelles', en: 'cockroaches' },
  ants: { fr: 'fourmis', en: 'ants' },
  'carpenter-ants': { fr: 'fourmis-charpentieres', en: 'carpenter-ants' },
  wasps: { fr: 'guepes', en: 'wasps' },
  hornets: { fr: 'frelons', en: 'hornets' },
  spiders: { fr: 'araignees', en: 'spiders' },
  fleas: { fr: 'puces', en: 'fleas' },
  ticks: { fr: 'tiques', en: 'ticks' },
  mosquitoes: { fr: 'moustiques', en: 'mosquitoes' },
  silverfish: { fr: 'poissons-d-argent', en: 'silverfish' },
  centipedes: { fr: 'scutigeres', en: 'house-centipedes' },
  earwigs: { fr: 'perce-oreilles', en: 'earwigs' },
  woodlice: { fr: 'cloportes', en: 'woodlice' },
  booklice: { fr: 'psoques', en: 'booklice' },
  'carpet-beetles': { fr: 'anthrenes', en: 'carpet-beetles' },
  'pantry-moths': { fr: 'mites-alimentaires', en: 'pantry-moths' },
  'clothes-moths': { fr: 'mites-de-vetements', en: 'clothes-moths' },
  'fruit-flies': { fr: 'mouches-a-fruits', en: 'fruit-flies' },
  'drain-flies': { fr: 'mouches-de-drain', en: 'drain-flies' },
  'house-flies': { fr: 'mouches-domestiques', en: 'house-flies' },
  'boxelder-bugs': { fr: 'punaises-de-l-erable', en: 'boxelder-bugs' },
  termites: { fr: 'termites', en: 'termites' },
} as const satisfies Record<string, Localized>;

export const AREA_SLUGS = {
  lasalle: { fr: 'lasalle', en: 'lasalle' },
  verdun: { fr: 'verdun', en: 'verdun' },
  lachine: { fr: 'lachine', en: 'lachine' },
  downtown: { fr: 'ville-marie', en: 'downtown-montreal' },
  plateau: { fr: 'plateau-mont-royal', en: 'plateau-mont-royal' },
  rosemont: { fr: 'rosemont-la-petite-patrie', en: 'rosemont-la-petite-patrie' },
  'cdn-ndg': { fr: 'cote-des-neiges-notre-dame-de-grace', en: 'cote-des-neiges-ndg' },
  'saint-laurent': { fr: 'saint-laurent', en: 'saint-laurent' },
  'montreal-nord': { fr: 'montreal-nord', en: 'montreal-nord' },
  'west-island': { fr: 'ouest-de-l-ile', en: 'west-island' },
  laval: { fr: 'laval', en: 'laval' },
  'south-shore': { fr: 'longueuil-rive-sud', en: 'longueuil-south-shore' },
} as const satisfies Record<string, Localized>;

export const GUIDE_SLUGS = {
  'get-rid-of-rats': { fr: 'comment-se-debarrasser-des-rats', en: 'how-to-get-rid-of-rats' },
  'keep-rats-away': { fr: 'comment-eloigner-les-rats', en: 'how-to-keep-rats-away' },
  'report-rats': { fr: 'signaler-des-rats-a-montreal', en: 'report-rats-montreal' },
  'get-rid-of-mice': { fr: 'comment-se-debarrasser-des-souris', en: 'how-to-get-rid-of-mice' },
  'mouse-or-rat-droppings': { fr: 'crottes-de-souris-ou-de-rat', en: 'mouse-or-rat-droppings' },
  'bed-bug-bites': { fr: 'piqures-de-punaises-de-lit', en: 'bed-bug-bites' },
  'get-rid-of-bed-bugs': { fr: 'comment-se-debarrasser-des-punaises-de-lit', en: 'how-to-get-rid-of-bed-bugs' },
  'bed-bug-eggs': { fr: 'oeufs-de-punaises-de-lit', en: 'bed-bug-eggs' },
  'prepare-bed-bug-treatment': { fr: 'preparation-traitement-punaises-de-lit', en: 'prepare-for-bed-bug-treatment' },
  'who-pays-exterminator': { fr: 'qui-doit-payer-l-exterminateur', en: 'who-pays-the-exterminator' },
  'choose-exterminator': { fr: 'choisir-un-exterminateur', en: 'how-to-choose-an-exterminator' },
  'get-rid-of-cockroaches': { fr: 'comment-se-debarrasser-des-coquerelles', en: 'how-to-get-rid-of-cockroaches' },
  'identify-cockroaches': { fr: 'reconnaitre-les-coquerelles', en: 'german-or-american-cockroach' },
  'get-rid-of-ants': { fr: 'comment-se-debarrasser-des-fourmis', en: 'how-to-get-rid-of-ants' },
  'wasp-nest': { fr: 'nid-de-guepes-que-faire', en: 'wasp-nest-what-to-do' },
  'get-rid-of-fruit-flies': { fr: 'comment-se-debarrasser-des-mouches-a-fruits', en: 'how-to-get-rid-of-fruit-flies' },
  'pest-calendar': { fr: 'calendrier-des-parasites-a-montreal', en: 'montreal-pest-calendar' },
  'moving-day': { fr: 'demenagement-et-punaises-de-lit', en: 'moving-without-bed-bugs' },
  'tiny-ants': { fr: 'petites-fourmis-dans-la-maison', en: 'tiny-ants-in-house' },
  'flying-ants': { fr: 'fourmis-volantes-dans-la-maison', en: 'flying-ants-in-house' },
  'get-rid-of-carpenter-ants': { fr: 'comment-se-debarrasser-des-fourmis-charpentieres', en: 'how-to-get-rid-of-carpenter-ants' },
  'borax-for-ants': { fr: 'borax-contre-les-fourmis', en: 'borax-for-ants' },
  'diatomaceous-earth': { fr: 'terre-de-diatomee-contre-les-insectes', en: 'diatomaceous-earth-for-bugs' },
  'bed-bug-look-alikes': { fr: 'a-quoi-ressemble-une-punaise-de-lit', en: 'bugs-that-look-like-bed-bugs' },
  'identify-bug-bites': { fr: 'reconnaitre-une-piqure-d-insecte', en: 'identify-bug-bites' },
  'small-bugs': { fr: 'petites-bibittes-dans-la-maison', en: 'small-bugs-in-house' },
  'bugs-in-food': { fr: 'bibittes-dans-la-farine-et-le-riz', en: 'bugs-in-flour-and-rice' },
  'winter-insects': { fr: 'mouches-et-coccinelles-en-hiver', en: 'cluster-flies-and-ladybugs' },
  'bed-bug-heat-treatment': { fr: 'traitement-thermique-punaises-de-lit', en: 'bed-bug-heat-treatment' },
  'cockroach-eggs': { fr: 'oeufs-et-crottes-de-coquerelles', en: 'cockroach-eggs-and-droppings' },
} as const satisfies Record<string, Localized>;

export type SectionKey = keyof typeof SECTION_SLUGS;
export type PestKey = keyof typeof PEST_SLUGS;
export type AreaKey = keyof typeof AREA_SLUGS;
export type GuideKey = keyof typeof GUIDE_SLUGS;
export type PageRef = SectionKey | `pest/${PestKey}` | `area/${AreaKey}` | `guide/${GuideKey}`;
