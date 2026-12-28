import type { Business } from '../types';

const warehouses: Business = {
  updated: '2026-12-27',
  photo: 'rats',
  related: ['guide/warehouse-rodents', 'pest/mice', 'pest/rats', 'area/saint-laurent', 'area/lachine'],
  sources: [
    { label: "Agence canadienne d'inspection des aliments, lutte antiparasitaire", url: 'https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire' },
    { label: 'Université du Nebraska, Rodent-Proof Construction: Structural (G1530, en anglais)', url: 'https://extensionpubs.unl.edu/publication/g1530/2003/html/view' },
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
  ],
  text: {
    fr: {
      name: 'Entrepôts',
      cardText: "Quais, palettes, salle de repos et tour du bâtiment, avec des pièges et des stations d'appât verrouillées.",
      title: "Exterminateur entrepôt Montréal : souris, rats, insectes",
      description: "Souris, rats ou insectes à l'entrepôt? On inspecte les quais, les palettes, la salle de repos et le tour du bâtiment. Lachine, Saint-Laurent et ailleurs.",
      heading: "Gestion parasitaire d'entrepôt dans la région de Montréal",
      summary: "On inspecte un entrepôt de l'extérieur vers l'intérieur : le tour du bâtiment, les quais, puis les murs, les palettes et la salle de repos. Contre les rongeurs, on pose des pièges et, au besoin, de l'appât en station verrouillée, loin de la marchandise. L'inspection et la soumission sont gratuites.",
      sections: [
        {
          heading: 'Le tour du bâtiment',
          blocks: [
            "Avant de poser quoi que ce soit, on fait le tour avec vous et on note ce qui touche au bâtiment. L'[Agence canadienne d'inspection des aliments](https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire) (ACIA) recommande aux entreprises alimentaires qu'elle réglemente de garder les abords sans débris, sans végétaux et sans matériel entreposé. Ces points aident dans tous les entrepôts :",
            {
              list: [
                'Palettes vides et pièces rangées loin des murs et des portes',
                "Herbes coupées et flaques d'eau éliminées",
                'Bacs et compacteur fermés, sol propre autour',
                'Trous bouchés autour des tuyaux, des conduits et des câbles',
              ],
            },
          ],
        },
        {
          heading: 'Les quais de chargement',
          blocks: [
            "Une porte de quai est grande et souvent ouverte. Une souris passe par une ouverture d'un peu plus de 6 mm et un rat par une ouverture d'un peu plus de 12 mm, selon l'[Université du Nebraska](https://extensionpubs.unl.edu/publication/g1530/2003/html/view) (en anglais).",
            {
              table: {
                caption: 'Points à vérifier à chaque quai',
                head: ['Point', 'Signe à chercher', 'Correction'],
                rows: [
                  ['Joints de la porte', "Jour sur les côtés ou au sol, vu de dehors le soir, lumière allumée à l'intérieur", 'Remplacer le joint et ajuster la porte'],
                  ['Niveleur de quai', 'Débris, grains répandus et crottes dans la fosse', 'Nettoyer la fosse et boucher les vides autour'],
                  ['Butoirs et coussins', 'Mousse rongée, nid derrière', "Réparer ou remplacer"],
                  ['Porte de service', 'Porte retenue ouverte avec une cale', 'Ferme-porte et consigne aux équipes'],
                ],
              },
            },
          ],
        },
        {
          heading: 'À l\'intérieur, le long des murs',
          blocks: [
            "Les rongeurs longent les murs. Gardez un passage libre entre le mur et la première rangée, assez large pour y marcher avec une lampe. Entreposez la marchandise sur des tablettes ou des palettes plutôt qu'à même le sol.",
            "On regarde aussi la salle de repos. Les restes de nourriture près des micro-ondes, des distributrices, des casiers et des poubelles attirent les fourmis et les coquerelles. Les coquerelles voyagent sur des objets, note [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html) : une boîte ou un sac apporté de la maison peut suffire.",
          ],
        },
        {
          heading: "La marchandise qui arrive de loin",
          blocks: [
            "Un conteneur a pu traverser plusieurs entrepôts avant le vôtre. Faites inspecter les palettes et les emballages à la réception, surtout les denrées, les grains, les épices et la nourriture pour animaux. Si vous voyez des insectes, des toiles ou des crottes, isolez le lot, photographiez-le et notez le numéro du conteneur avant d'avertir le fournisseur.",
            "On vous dit si l'insecte est de ceux qui s'installent dans un bâtiment. Envoyez une photo nette par [WhatsApp](whatsapp), avec une pièce de monnaie à côté pour montrer la taille.",
          ],
        },
        {
          heading: 'La mise en place, étape par étape',
          blocks: [
            {
              steps: [
                "On inspecte avec une personne qui connaît les lieux, de préférence quelqu'un de l'expédition",
                'On vous montre les ouvertures à boucher et les réparations à confier à un entrepreneur',
                "On pose les pièges et, au besoin, des stations d'appât verrouillées",
                'On revient pour le suivi, à la fréquence convenue dans la soumission',
              ],
            },
            "Aux entreprises qu'elle réglemente, l'ACIA recommande de numéroter les points d'appât et de les indiquer sur le plan d'étage. Si un client ou un vérificateur vous demande un plan, dites-le-nous avant la soumission. Envoyez aussi les exigences de votre programme de vérification, et on vous dira ce qu'on peut fournir.",
            "Le coût se calcule d'après la superficie, le nombre de quais et ce qu'on trouve. Demandez une [estimation](commercialQuote). Le dégagement des murs, la numérotation des pièges et la tournée du mois sont dans le guide [souris et rats dans un entrepôt](guide/warehouse-rodents).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Faut-il arrêter les chariots ou vider des allées?',
          answer: "En général, non pour poser et vérifier des pièges. Il faut pouvoir atteindre le pied des murs. Si une zone doit être traitée avec un produit, on s'entend sur l'heure avec vos équipes.",
        },
        {
          question: "On entrepose des aliments. Est-ce qu'il y aura de l'appât près de la marchandise?",
          answer: "On pose des pièges près de la marchandise. S'il faut de l'appât, il va dans une station verrouillée, à l'écart des aliments. Dites-nous ce que vous entreposez avant la première visite.",
        },
        {
          question: 'Desservez-vous Saint-Laurent et Lachine?',
          answer: "Oui, comme le reste de l'île, Laval et la Rive-Sud. Voyez nos pages sur [Saint-Laurent](area/saint-laurent) et sur [Lachine](area/lachine).",
        },
        {
          question: "Des oiseaux sont entrés dans l'entrepôt. Vous en occupez-vous?",
          answer: "Non, on ne retire pas les animaux sauvages. Gardez les portes fermées autant que possible et appelez une entreprise qui gère la faune.",
        },
      ],
    },
    en: {
      name: 'Warehouses',
      cardText: 'Docks, pallets, lunchroom and building perimeter, with traps and locked bait stations.',
      title: 'Warehouse pest control in Montreal: mice, rats, insects',
      description: 'Mice, rats or insects in a warehouse? We inspect the docks, pallets, lunchroom and building perimeter, in Lachine, Saint-Laurent and beyond.',
      heading: 'Pest control for warehouses in the Montreal area',
      summary: 'We inspect a warehouse from the outside in: the perimeter, the docks, then the walls, pallets and lunchroom. For rodents, we set traps and, if needed, bait in locked stations away from the goods. The inspection and quote are free.',
      sections: [
        {
          heading: 'Around the building',
          blocks: [
            'Before placing anything, we walk the perimeter with you and note what touches the building. The [Canadian Food Inspection Agency](https://inspection.canada.ca/en/preventive-controls/pest-control) (CFIA) recommends that the food businesses it regulates keep the surroundings free of debris, vegetation and stored materials. These points help in any warehouse:',
            {
              list: [
                'Empty pallets and parts stored away from walls and doors',
                'Weeds cut and standing water removed',
                'Bins and compactor closed, ground clean around them',
                'Holes sealed around pipes, ducts and cables',
              ],
            },
          ],
        },
        {
          heading: 'Loading docks',
          blocks: [
            'A dock door is large and often open. A mouse gets through an opening slightly over 6 mm and a rat through one slightly over 12 mm, according to the [University of Nebraska](https://extensionpubs.unl.edu/publication/g1530/2003/html/view).',
            {
              table: {
                caption: 'What to check at each dock',
                head: ['Spot', 'Sign to look for', 'Fix'],
                rows: [
                  ['Door seals', 'Gap at the sides or floor, seen from outside at night with the lights on inside', 'Replace the seal and adjust the door'],
                  ['Dock leveller', 'Debris, spilled grain and droppings in the pit', 'Clean the pit and seal the voids around it'],
                  ['Bumpers and shelters', 'Gnawed foam, a nest behind it', 'Repair or replace'],
                  ['Service door', 'Door propped open with a wedge', 'Door closer and a word to the crews'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Inside, along the walls',
          blocks: [
            'Rodents travel along walls. Keep a clear lane between the wall and the first row, wide enough to walk with a flashlight. Store goods on shelves or pallets instead of straight on the floor.',
            'We also look at the lunchroom. Food scraps near microwaves, vending machines, lockers and garbage cans draw ants and cockroaches. Cockroaches travel on objects, notes [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/cockroaches.html), so one box or bag brought from home can be enough.',
          ],
        },
        {
          heading: 'Goods that come from far away',
          blocks: [
            'A container may have passed through several warehouses before yours. Have pallets and packaging checked at receiving, above all food, grain, spices and pet food. If you see insects, webbing or droppings, set the lot apart, photograph it and note the container number before you tell the supplier.',
            'We tell you whether the insect is one that settles into a building. Send a clear photo on [WhatsApp](whatsapp), with a coin beside it to show the size.',
          ],
        },
        {
          heading: 'Setting it up, step by step',
          blocks: [
            {
              steps: [
                'We inspect with someone who knows the site, ideally from shipping',
                'We show you the openings to seal and the repairs to hand to a contractor',
                'We set the traps and, if needed, locked bait stations',
                'We come back for follow-up, as often as the quote says',
              ],
            },
            'The CFIA recommends that the businesses it regulates number their bait stations and show them on the floor plan. If a client or an auditor asks you for a plan, tell us before the quote. Send us the requirements of your audit program too, and we will tell you what we can provide.',
            'The cost is worked out from the floor area, the number of docks and what we find. Ask for an [estimate](commercialQuote). Wall clearance, trap numbering and the monthly walk-through are in the guide on [mice and rats in a warehouse](guide/warehouse-rodents).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do we have to stop forklifts or empty aisles?',
          answer: 'Usually not to set and check traps. We need to reach the foot of the walls. If an area has to be treated with a product, we agree on a time with your crews.',
        },
        {
          question: 'We store food. Will there be bait near the goods?',
          answer: 'We set traps near the goods. If bait is needed, it goes in a locked station away from food. Tell us what you store before the first visit.',
        },
        {
          question: 'Do you cover Saint-Laurent and Lachine?',
          answer: 'Yes, along with the rest of the island, Laval and the South Shore. See our pages on [Saint-Laurent](area/saint-laurent) and [Lachine](area/lachine).',
        },
        {
          question: 'Birds got into the warehouse. Do you handle that?',
          answer: 'No, we do not remove wild animals. Keep the doors closed as much as you can and call a company that handles wildlife.',
        },
      ],
    },
  },
};

export default warehouses;
