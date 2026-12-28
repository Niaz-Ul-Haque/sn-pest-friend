import type { AreaKey, GuideKey, PestKey } from './slugs';
import type { Localized } from './types';

export const PEST_NAMES: Record<PestKey, Localized> = {
  'bed-bugs': { fr: 'Punaises de lit', en: 'Bed bugs' },
  rats: { fr: 'Rats', en: 'Rats' },
  mice: { fr: 'Souris', en: 'Mice' },
  cockroaches: { fr: 'Coquerelles', en: 'Cockroaches' },
  ants: { fr: 'Fourmis', en: 'Ants' },
  'carpenter-ants': { fr: 'Fourmis charpentières', en: 'Carpenter ants' },
  wasps: { fr: 'Guêpes', en: 'Wasps' },
  hornets: { fr: 'Frelons', en: 'Hornets' },
  spiders: { fr: 'Araignées', en: 'Spiders' },
  fleas: { fr: 'Puces', en: 'Fleas' },
  ticks: { fr: 'Tiques', en: 'Ticks' },
  mosquitoes: { fr: 'Moustiques', en: 'Mosquitoes' },
  silverfish: { fr: "Poissons d'argent", en: 'Silverfish' },
  centipedes: { fr: 'Scutigères', en: 'House centipedes' },
  earwigs: { fr: 'Perce-oreilles', en: 'Earwigs' },
  woodlice: { fr: 'Cloportes', en: 'Woodlice' },
  booklice: { fr: 'Psoques', en: 'Booklice' },
  'carpet-beetles': { fr: 'Anthrènes', en: 'Carpet beetles' },
  'pantry-moths': { fr: 'Mites alimentaires', en: 'Pantry moths' },
  'clothes-moths': { fr: 'Mites de vêtements', en: 'Clothes moths' },
  'fruit-flies': { fr: 'Mouches à fruits', en: 'Fruit flies' },
  'drain-flies': { fr: 'Mouches de drain', en: 'Drain flies' },
  'house-flies': { fr: 'Mouches domestiques', en: 'House flies' },
  'boxelder-bugs': { fr: "Punaises de l'érable", en: 'Boxelder bugs' },
  termites: { fr: 'Termites', en: 'Termites' },
  'field-mice': { fr: 'Mulots', en: 'Field mice' },
  'pharaoh-ants': { fr: 'Fourmis pharaon', en: 'Pharaoh ants' },
  'pavement-ants': { fr: 'Fourmis de pavé', en: 'Pavement ants' },
  weevils: { fr: 'Charançons', en: 'Weevils' },
  'flour-beetles': { fr: 'Triboliums', en: 'Flour beetles' },
  'larder-beetles': { fr: 'Dermestes', en: 'Larder beetles' },
  'powderpost-beetles': { fr: 'Lyctes', en: 'Powderpost beetles' },
  millipedes: { fr: 'Mille-pattes', en: 'Millipedes' },
  springtails: { fr: 'Collemboles', en: 'Springtails' },
  crickets: { fr: 'Grillons', en: 'Crickets' },
  'ground-beetles': { fr: 'Carabes', en: 'Ground beetles' },
  'cluster-flies': { fr: 'Mouches de grenier', en: 'Cluster flies' },
  'fungus-gnats': { fr: 'Mouches de terreau', en: 'Fungus gnats' },
  'phorid-flies': { fr: 'Phorides', en: 'Phorid flies' },
  ladybugs: { fr: 'Coccinelles asiatiques', en: 'Asian ladybugs' },
  'stink-bugs': { fr: 'Punaises marbrées', en: 'Stink bugs' },
  'clover-mites': { fr: 'Acariens du trèfle', en: 'Clover mites' },
  'bird-mites': { fr: "Acariens d'oiseaux", en: 'Bird mites' },
  'odorous-house-ants': { fr: 'Fourmis odorantes', en: 'Odorous house ants' },
  'biting-midges': { fr: 'Brûlots', en: 'Biting midges' },
  'pantry-beetles': { fr: 'Coléoptères du garde-manger', en: 'Pantry beetles' },
  mealworms: { fr: 'Ténébrions meuniers', en: 'Mealworm beetles' },
  'longhorn-beetles': { fr: 'Longicornes', en: 'Longhorn beetles' },
  'conifer-seed-bugs': { fr: 'Punaises des cônes', en: 'Western conifer seed bugs' },
};

export const PEST_GROUPS: { title: Localized; pests: PestKey[] }[] = [
  { title: { fr: 'Rongeurs', en: 'Rodents' }, pests: ['rats', 'mice', 'field-mice'] },
  { title: { fr: 'Fourmis', en: 'Ants' }, pests: ['ants', 'carpenter-ants', 'pharaoh-ants', 'pavement-ants', 'odorous-house-ants'] },
  {
    title: { fr: 'Parasites qui piquent', en: 'Biting pests' },
    pests: [
      'bed-bugs', 'fleas', 'ticks', 'mosquitoes', 'biting-midges', 'bird-mites',
    ],
  },
  {
    title: { fr: 'Coquerelles et garde-manger', en: 'Cockroaches and pantry' },
    pests: [
      'cockroaches', 'pantry-moths', 'weevils', 'flour-beetles', 'pantry-beetles', 'mealworms', 'larder-beetles',
    ],
  },
  {
    title: { fr: 'Mouches', en: 'Flies' },
    pests: [
      'fruit-flies', 'drain-flies', 'house-flies', 'cluster-flies', 'fungus-gnats', 'phorid-flies',
    ],
  },
  {
    title: { fr: 'Sous-sol et salle de bain', en: 'Basement and bathroom' },
    pests: [
      'silverfish', 'centipedes', 'millipedes', 'spiders', 'earwigs', 'woodlice', 'springtails', 'booklice',
      'crickets', 'ground-beetles',
    ],
  },
  {
    title: { fr: 'Bois et tissus', en: 'Wood and fabric' },
    pests: [
      'termites', 'powderpost-beetles', 'longhorn-beetles', 'carpet-beetles', 'clothes-moths',
    ],
  },
  {
    title: { fr: 'Nids et façades', en: 'Nests and outside walls' },
    pests: [
      'wasps', 'hornets', 'boxelder-bugs', 'ladybugs', 'stink-bugs', 'conifer-seed-bugs', 'clover-mites',
    ],
  },
];

export const COMMERCIAL_GUIDES: GuideKey[] = [
  'commercial-contract', 'pest-log', 'restaurant-pests', 'grocery-pests', 'warehouse-rodents',
  'hotel-bed-bug-plan', 'whole-building', 'daycare-pests', 'pests-at-work',
];

export const GUIDE_GROUPS: { title: Localized; guides: GuideKey[] }[] = [
  {
    title: { fr: 'Rats et souris', en: 'Rats and mice' },
    guides: [
      'get-rid-of-rats', 'get-rid-of-mice', 'rat-or-mouse', 'house-or-deer-mouse', 'mouse-or-rat-droppings',
      'keep-rats-away', 'seal-out-mice', 'mice-in-walls', 'noises-in-walls', 'mice-in-attic',
      'mice-in-basement', 'dead-mouse-smell', 'rat-in-toilet', 'mice-in-car', 'rat-burrows', 'mouse-traps',
      'rodent-poison', 'rodent-repellents', 'report-rats', 'rats-in-numbers', 'hantavirus',
    ],
  },
  {
    title: { fr: 'Punaises de lit et piqûres', en: 'Bed bugs and bites' },
    guides: [
      'get-rid-of-bed-bugs', 'bed-bug-products', 'bed-bug-covers', 'bed-bug-look-alikes', 'bed-bug-bites',
      'identify-bug-bites', 'bites-on-dark-skin', 'scabies-or-bed-bugs', 'bed-bug-eggs', 'bed-bugs-in-couch',
      'hotel-bed-bugs', 'bed-bugs-airbnb', 'bed-bugs-transit', 'bed-bugs-in-numbers',
      'prepare-bed-bug-treatment', 'bed-bug-heat-treatment', 'bed-bugs-after-treatment',
      'bed-bugs-older-parent', 'moving-day', 'get-rid-of-fleas', 'remove-tick', 'tick-look-alikes',
    ],
  },
  {
    title: { fr: 'Coquerelles et fourmis', en: 'Cockroaches and ants' },
    guides: [
      'get-rid-of-cockroaches', 'prepare-cockroach-treatment', 'cockroaches-after-treatment',
      'cockroaches-in-appliances', 'cockroach-allergies', 'identify-cockroaches', 'cockroach-eggs',
      'get-rid-of-ants', 'tiny-ants', 'flying-ants', 'red-ants', 'get-rid-of-carpenter-ants',
      'borax-for-ants', 'bug-bombs',
    ],
  },
  {
    title: { fr: 'Mouches, mites et garde-manger', en: 'Flies, moths and pantry' },
    guides: [
      'small-flies', 'big-flies', 'get-rid-of-fruit-flies', 'compost-bin-maggots', 'bugs-in-food',
      'get-rid-of-pantry-moths', 'get-rid-of-clothes-moths', 'worms-in-house',
    ],
  },
  {
    title: { fr: 'Autres insectes et araignées', en: 'Other insects and spiders' },
    guides: [
      'small-bugs', 'bugs-in-basement', 'bugs-in-bathroom', 'bugs-in-kitchen', 'bugs-by-colour',
      'get-rid-of-silverfish', 'spiders-in-quebec', 'winter-insects', 'christmas-tree-bugs', 'wasp-nest',
      'ground-wasp-nest', 'buzzing-in-wall', 'wasp-in-winter', 'wasp-or-bee', 'holes-in-wood',
      'japanese-beetles', 'diatomaceous-earth', 'pest-calendar',
    ],
  },
  {
    title: { fr: 'Animaux sauvages', en: 'Wild animals' },
    guides: [
      'squirrels-in-attic', 'raccoons', 'skunk-under-shed', 'bat-in-house', 'pigeons-on-balcony',
    ],
  },
  {
    title: { fr: 'Payer, choisir et préparer', en: 'Paying, choosing and preparing' },
    guides: [
      'who-pays-exterminator', 'landlord-pests', 'insurance', 'help-to-pay', 'choose-exterminator',
      'after-treatment', 'pests-from-neighbours', 'condo-pests', 'buying-house-pests',
      'how-urgent', 'pest-control-words', 'pesticide-rules',
    ],
  },
  { title: { fr: 'Commerces et immeubles', en: 'Businesses and buildings' }, guides: COMMERCIAL_GUIDES },
];

export const AREA_NAMES: Record<AreaKey, Localized> = {
  lasalle: { fr: 'LaSalle', en: 'LaSalle' },
  verdun: { fr: 'Verdun', en: 'Verdun' },
  lachine: { fr: 'Lachine', en: 'Lachine' },
  'sud-ouest': { fr: 'Le Sud-Ouest', en: 'Le Sud-Ouest' },
  downtown: { fr: 'Ville-Marie et centre-ville', en: 'Downtown Montreal' },
  westmount: { fr: 'Westmount, Côte-Saint-Luc et Hampstead', en: 'Westmount, Côte-Saint-Luc and Hampstead' },
  plateau: { fr: 'Plateau-Mont-Royal', en: 'Plateau-Mont-Royal' },
  outremont: { fr: 'Outremont et Mont-Royal', en: 'Outremont and Mount Royal' },
  rosemont: { fr: 'Rosemont et La Petite-Patrie', en: "Rosemont and La Petite-Patrie" },
  villeray: { fr: 'Villeray, Saint-Michel et Parc-Extension', en: 'Villeray, Saint-Michel and Parc-Extension' },
  ahuntsic: { fr: 'Ahuntsic-Cartierville', en: 'Ahuntsic-Cartierville' },
  'cdn-ndg': { fr: 'Côte-des-Neiges et NDG', en: 'Côte-des-Neiges and NDG' },
  'saint-laurent': { fr: 'Saint-Laurent', en: 'Saint-Laurent' },
  'mercier-hochelaga': { fr: 'Mercier et Hochelaga-Maisonneuve', en: 'Mercier and Hochelaga-Maisonneuve' },
  'saint-leonard': { fr: 'Saint-Léonard', en: 'Saint-Léonard' },
  anjou: { fr: 'Anjou', en: 'Anjou' },
  'montreal-nord': { fr: 'Montréal-Nord', en: 'Montréal-Nord' },
  'east-end': { fr: 'Rivière-des-Prairies et Pointe-aux-Trembles', en: 'Rivière-des-Prairies and Pointe-aux-Trembles' },
  'west-island': { fr: "Ouest-de-l'Île", en: 'West Island' },
  laval: { fr: 'Laval', en: 'Laval' },
  'south-shore': { fr: 'Longueuil et Rive-Sud', en: 'Longueuil and the South Shore' },
};
