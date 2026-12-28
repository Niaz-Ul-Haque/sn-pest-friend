import type { Guide } from '../types';

const warehouseRodents: Guide = {
  published: '2026-12-27',
  updated: '2026-12-27',
  photo: 'mice',
  related: ['business/warehouses', 'guide/pest-log', 'guide/mouse-or-rat-droppings', 'pest/mice', 'pest/rats'],
  sources: [
    { label: "Agence canadienne d'inspection des aliments, lutte antiparasitaire", url: 'https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire' },
    { label: "Agence canadienne d'inspection des aliments, exigences pour les contrôles préventifs", url: 'https://inspection.canada.ca/fr/salubrite-alimentaire-lindustrie/plans-controle-preventif/exigences-reglementaires' },
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'University of Nebraska, rodent-proof construction (G1530)', url: 'https://extensionpubs.unl.edu/publication/g1530/2003/html/view' },
    { label: 'US National Park Service, Rodent Exclusion Manual (2019, PDF)', url: 'https://www.nps.gov/orgs/1103/upload/NPS-Rodent-Exclusion-Manual-Mechanical-Rodent-Proofing-Techniques_2019_508.pdf' },
    { label: 'University of Arkansas, pest control in food processing and storage (AG1157, PDF)', url: 'https://www.uaex.uada.edu/farm-ranch/pest-management/docs/training-manuals/AG1157%20Class%207%20Food%20Mfg%20Processing%20%20Storage%20Pest%20Control%20Updated%20050120....pdf' },
  ],
  text: {
    fr: {
      title: 'Souris et rats dans un entrepôt : guide du superviseur',
      description: "Des souris ou des rats dans l'entrepôt? Les ouvertures à fermer, les joints des quais, les 45 cm à dégager le long des murs et une tournée à imprimer.",
      cardText: 'Les ouvertures, les quais, le rangement, les pièges numérotés et une tournée chaque mois.',
      heading: "Souris et rats dans l'entrepôt : les empêcher d'entrer et les attraper",
      summary: "Fermez les ouvertures de plus de 6 mm, en commençant par les portes de quai. Dégagez 45 cm au pied des murs et posez-y des pièges numérotés, à vérifier chaque jour. S'il faut de l'appât, il va dans des stations verrouillées, à l'écart de la marchandise.",
      sections: [
        {
          heading: 'Les ouvertures à fermer',
          blocks: [
            "Une souris passe par une fente d'un peu plus de 6 mm et un rat par une d'un peu plus de 12 mm, selon l'[Université du Nebraska](https://extensionpubs.unl.edu/publication/g1530/2003/html/view). Faites le tour avec un crayon : là où il entre, une souris entre aussi.",
            {
              table: {
                caption: 'Où chercher les ouvertures',
                head: ['Endroit', 'Ce qui laisse passer', 'Réparation'],
                rows: [
                  ['Portes piétonnes', 'Seuil usé, porte qui reste ouverte', 'Moins de 6 mm sous la porte, ferme-porte'],
                  ['Portes de quai', 'Jour sur les côtés, en haut ou en bas', 'Brosses et joints ajustés'],
                  ['Tuyaux et câbles', 'Vide autour du passage dans le mur', "Laine de cuivre ou d'acier inoxydable et scellant"],
                  ['Fondation et plancher', 'Fissures, joints de dilatation ouverts', 'Mortier ou scellant'],
                  ["Bouches d'air et drains", 'Grillage ou couvercle absent', "Grillage métallique qui laisse passer l'air, couvercle fixé"],
                ],
              },
            },
          ],
        },
        {
          heading: 'Portes de quai et niveleurs',
          blocks: [
            "En plein jour, fermez la porte et regardez de l'intérieur. Partout où la lumière passe, le joint est à corriger.",
            {
              list: [
                "En bas, posez une brosse ou un joint de compression épais. Un rongeur peut ronger les poils, mais il longe d'habitude une brosse continue et en bon état sans la traverser, selon le [Service des parcs nationaux américain](https://www.nps.gov/orgs/1103/upload/NPS-Rodent-Exclusion-Manual-Mechanical-Rodent-Proofing-Techniques_2019_508.pdf).",
                'En haut et sur les côtés, posez une bande de caoutchouc épaisse, ajustée au cadre.',
                "Vérifiez surtout les coins des joints, souvent rongés. Une plaque de métal peut les protéger.",
              ],
            },
            "Faites aussi nettoyer la fosse sous le niveleur par la personne qui entretient l'appareil, une fois le tablier bloqué et cadenassé.",
          ],
        },
        {
          heading: 'Le pied des murs, dehors et dedans',
          blocks: [
            "Dehors, gardez 90 cm sans mauvaises herbes le long de la fondation. L'Université du Nebraska propose de tondre ou d'étendre de la pierre concassée d'environ 4 cm, sur 60 cm de large et 7,5 cm d'épaisseur. Rangez palettes vides et matériaux sur des supports, à 45 cm du sol et loin du mur.",
            "Dedans, laissez 45 cm entre le mur et les palettes, et 35 cm entre les rangées doubles. Ces mesures viennent d'un manuel de l'[Université de l'Arkansas](https://www.uaex.uada.edu/farm-ranch/pest-management/docs/training-manuals/AG1157%20Class%207%20Food%20Mfg%20Processing%20%20Storage%20Pest%20Control%20Updated%20050120....pdf) sur les entrepôts alimentaires. Peignez la bande d'une couleur pâle : les crottes s'y voient mieux.",
          ],
        },
        {
          heading: 'Où poser les pièges et les stations',
          blocks: [
            {
              steps: [
                'Placez les pièges contre les murs, de chaque côté des portes extérieures et là où il y a des crottes.',
                'Contre les souris, ne laissez pas plus de 3 m entre deux pièges. Le manuel de l\'Arkansas préfère 1 m.',
                "Numérotez chaque piège et chaque station, sur l'appareil et sur un [plan](guide/pest-log).",
                'Faites vérifier les pièges tous les jours, comme le conseille [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html), et noter les prises par numéro.',
              ],
            },
            "Pour les entreprises alimentaires, l'[Agence canadienne d'inspection des aliments](https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire) (ACIA) recommande seulement des pièges à l'intérieur. S'il faut un appât là où on entrepose des aliments, il va dans une station, quand le travail est arrêté ou que l'endroit est vide.",
            "Dehors, [Santé Canada](https://www.canada.ca/fr/sante-canada/services/securite-produits-consommation/rapports-publications/pesticides-lutte-antiparasitaire/fiches-renseignements-autres-ressources/rodenticides-milieu-agricole/questions-reponses.html) exige une station pour tout appât commercial posé à la surface du sol. À Montréal, l'exterminateur doit aussi avoir le [permis annuel de la Ville](https://montreal.ca/sujets/rats-et-rongeurs).",
          ],
        },
        {
          heading: 'Livraisons et marchandise rongée',
          blocks: [
            "À la réception, regardez le plancher de la remorque, le dessous des palettes et les emballages. S'il y a des crottes, des trous ou des taches d'urine, refusez la charge ou isolez-la. Pour un lot rongé trouvé en rayon :",
            {
              steps: [
                "Retirez-le des commandes et mettez-le à l'écart, sur une palette identifiée.",
                'Photographiez les dommages. Notez le produit, le lot, le fournisseur et le piège le plus proche.',
                "Ne vendez pas un aliment rongé ou souillé. La loi québécoise l'interdit, et un lot déjà livré peut devoir être rappelé.",
                "Avisez le propriétaire de la marchandise et l'assureur avant de la détruire.",
                "Mouillez les crottes avec de l'eau et de l'eau de Javel avant de les essuyer. Santé Canada dit de ne jamais les balayer ni les aspirer à sec.",
              ],
            },
          ],
        },
        {
          heading: 'La tournée du mois, à cocher',
          blocks: [
            {
              checklist: [
                'Abords : herbes coupées, rien contre le mur, bacs fermés, aucun terrier.',
                'Portes piétonnes : elles se referment seules, moins de 6 mm en dessous.',
                'Quais : aucun jour autour des portes, joints intacts, fosses propres.',
                'Murs : 45 cm libres partout, aucune crotte ni trace grasse.',
                "Palettes : emballages intacts, stock le plus vieux sorti d'abord.",
                'Salle de repos : miettes ramassées, casiers et poubelles vérifiés.',
                'Pièges et stations : tous à leur numéro et en état.',
                'Registre : réparations du mois dernier faites, ou relancées avec une date.',
              ],
            },
          ],
        },
        {
          heading: 'Les règles pour un entrepôt alimentaire',
          blocks: [
            "Au Québec, le Règlement sur les aliments (article 2.1.2) demande un lieu exempt d'animaux, insectes et rongeurs compris, et de leurs excréments. La Loi sur les produits alimentaires oblige aussi à entretenir les abords pour que les aliments ne soient pas contaminés (article 3.2). Un [aide-mémoire du MAPAQ](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf) reproduit ces articles.",
            "Le règlement fédéral s'ajoute si vous avez une licence de l'ACIA pour préparer, emballer ou étiqueter des aliments destinés à une autre province ou à l'exportation. Il demande de protéger l'établissement contre les animaux (article 51) et d'[empêcher l'entrée des insectes et des rongeurs](https://inspection.canada.ca/fr/salubrite-alimentaire-lindustrie/plans-controle-preventif/exigences-reglementaires) (sous-alinéa 57b)(ii)). Entreposer seulement [ne demande pas de licence](https://inspection.canada.ca/fr/licences-aliments/activites-entreprises-alimentaires), sauf pour la viande importée en attente d'inspection.",
            "La page [pour les entrepôts](business/warehouses) décrit notre travail. Pour un prix, demandez une [estimation](commercialQuote).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Un employé peut-il poser du poison lui-même?',
          answer: "Pas sans vérifier. Une entreprise qui applique un pesticide dans ses propres locaux peut avoir besoin d'un permis D5, et l'appât à rongeurs est un pesticide. Appelez le ministère de l'Environnement au 1 800 561-1616. Les pièges mécaniques n'en sont pas.",
        },
        {
          question: "Des rats dans l'entrepôt, est-ce que ça vient de l'égout?",
          answer: "C'est possible. Pour les maisons et les commerces, la [Ville de Montréal](https://montreal.ca/sujets/rats-et-rongeurs) situe le problème dans la conduite qui relie le bâtiment à l'égout. Le propriétaire doit appeler un exterminateur et faire les réparations. Faites vérifier les drains de plancher et leurs couvercles.",
        },
        {
          question: 'Comment savoir si ce sont des souris ou des rats?',
          answer: "Mesurez les crottes : de 3 à 6 mm pour une souris, de 13 à 20 mm pour un rat. Voyez notre guide sur les [crottes](guide/mouse-or-rat-droppings).",
        },
      ],
    },
    en: {
      title: "Mice and rats in a warehouse: a supervisor's guide",
      description: 'Mice or rats in the warehouse? Which gaps to close, how to seal dock doors, the 45 cm to keep clear along the walls and a monthly round to print.',
      cardText: 'Gaps, dock doors, storage along the walls, numbered traps and a monthly round.',
      heading: 'Mice and rats in a warehouse: keep them out and catch the ones inside',
      summary: 'Close every gap over 6 mm, starting with the dock doors. Keep 45 cm clear at the foot of the walls and set numbered traps there, checked every day. If bait is needed, it goes in locked stations away from the goods.',
      sections: [
        {
          heading: 'Gaps to close',
          blocks: [
            'A mouse gets through a gap slightly over 6 mm and a rat through one slightly over 12 mm, according to the [University of Nebraska](https://extensionpubs.unl.edu/publication/g1530/2003/html/view). Walk the building with a pencil. If it fits, so does a mouse.',
            {
              table: {
                caption: 'Where to look for openings',
                head: ['Place', 'What lets them in', 'Repair'],
                rows: [
                  ['Personnel doors', 'Worn threshold, door left open', 'Less than 6 mm under the door, door closer'],
                  ['Dock doors', 'Light at the sides, top or bottom', 'Brushes and seals that fit'],
                  ['Pipes and cables', 'Space around the hole in the wall', 'Copper or stainless steel wool and sealant'],
                  ['Foundation and floor', 'Cracks, open expansion joints', 'Mortar or sealant'],
                  ['Vents and drains', 'Missing screen or cover', 'Metal mesh that still lets air through, fastened cover'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Dock doors and levellers',
          blocks: [
            'In daylight, close the door and look from the inside. Wherever light comes through, the seal needs work.',
            {
              list: [
                'Fit the bottom with a brush or a heavy compression seal. Rodents can chew bristles, but they usually move along a continuous, well-kept brush without going through, says the US [National Park Service](https://www.nps.gov/orgs/1103/upload/NPS-Rodent-Exclusion-Manual-Mechanical-Rodent-Proofing-Techniques_2019_508.pdf).',
                'The top and sides need a heavy rubber strip shaped to the frame.',
                'Check the corners of the seals most of all, since they often get gnawed. A metal plate can protect them.',
              ],
            },
            'Have the pit under the leveller cleaned too, by whoever maintains the equipment, once the deck is supported and locked out.',
          ],
        },
        {
          heading: 'The foot of the walls, outside and in',
          blocks: [
            'Outside, keep 90 cm free of weeds along the foundation. The University of Nebraska suggests mowing it or laying crushed rock of about 4 cm, 60 cm wide and 7.5 cm deep. Store empty pallets and materials on racks, 45 cm off the ground and away from the wall.',
            'Inside, leave 45 cm between the wall and the pallets, and 35 cm between double rows. These figures come from a [University of Arkansas](https://www.uaex.uada.edu/farm-ranch/pest-management/docs/training-manuals/AG1157%20Class%207%20Food%20Mfg%20Processing%20%20Storage%20Pest%20Control%20Updated%20050120....pdf) manual on food warehouses. Paint the strip a light colour, so that droppings show up.',
          ],
        },
        {
          heading: 'Where to put traps and stations',
          blocks: [
            {
              steps: [
                'Set traps against the walls, on both sides of exterior doors and wherever there are droppings.',
                'For mice, leave no more than 3 m between traps. The Arkansas manual prefers 1 m.',
                'Number every trap and station, on the device and on a [floor plan](guide/pest-log).',
                'Have the traps checked every day, as [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html) advises, and the catches written down by number.',
              ],
            },
            'For food businesses, the [Canadian Food Inspection Agency](https://inspection.canada.ca/en/preventive-controls/pest-control) (CFIA) recommends traps only inside the building. If bait is needed where food is stored, it goes in a station, when work has stopped or the space is empty.',
            'Outdoors, [Health Canada](https://www.canada.ca/en/health-canada/services/consumer-product-safety/reports-publications/pesticides-pest-management/fact-sheets-other-resources/rodenticides-agricultural-settings/questions-answers.html) requires a station for any commercial bait placed above ground. In Montreal, the exterminator also needs the [annual City permit](https://montreal.ca/en/topics/rodent-control).',
          ],
        },
        {
          heading: 'Deliveries and gnawed goods',
          blocks: [
            'At receiving, look at the trailer floor, the underside of the pallets and the packaging. If you see droppings, holes or urine stains, refuse the load or set it apart. For a gnawed lot found in the racks:',
            {
              steps: [
                'Take it out of orders and set it aside on a labelled pallet.',
                'Photograph the damage. Note the product, lot, supplier and nearest trap.',
                'Do not sell food that is gnawed or soiled. Quebec law forbids it, and a lot already shipped may have to be recalled.',
                'Tell the owner of the goods and the insurer before you destroy anything.',
                'Wet droppings with bleach and water before wiping them up. Health Canada says never to sweep or vacuum them dry.',
              ],
            },
          ],
        },
        {
          heading: 'Monthly round checklist',
          blocks: [
            {
              checklist: [
                'Outside: weeds cut, nothing against the wall, bins closed, no burrows.',
                'Personnel doors: they close by themselves, less than 6 mm underneath.',
                'Docks: no light around the doors, seals intact, pits clean.',
                'Walls: 45 cm clear all the way round, no droppings or greasy marks.',
                'Pallets: packaging intact, oldest stock shipped first.',
                'Lunchroom: crumbs picked up, lockers and garbage cans checked.',
                'Traps and stations: all at their number and in working order.',
                "Log: last month's repairs done, or chased with a date.",
              ],
            },
          ],
        },
        {
          heading: 'Rules for a food warehouse',
          blocks: [
            'In Quebec, the Regulation respecting food (section 2.1.2) requires premises free of animals, including insects and rodents, and of their droppings. The Food Products Act also requires the surroundings to be maintained so that food is not contaminated (section 3.2). A [MAPAQ handbook](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf) (in French) reprints these sections.',
            'The federal regulations also apply if you hold a CFIA licence to prepare, package or label food going to another province or abroad. They require the establishment to be protected against animals (section 51) and [insects and rodents to be kept out](https://inspection.canada.ca/en/food-safety-industry/preventive-control-plans/regulatory-requirements) (subparagraph 57(b)(ii)). Storage alone [does not need a licence](https://inspection.canada.ca/en/food-licences/food-business-activities), except for imported meat waiting for inspection.',
            'The page [for warehouses](business/warehouses) describes our work. For a price, ask for an [estimate](commercialQuote).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can an employee put out poison?',
          answer: "Check first. A business that applies a pesticide on its own premises may need a D5 permit, and rodent bait is a pesticide. Call Quebec's environment ministry at 1 800 561-1616. Mechanical traps are not pesticides.",
        },
        {
          question: 'Rats in the warehouse: do they come from the sewer?',
          answer: 'They can. For houses and stores, the [City of Montreal](https://montreal.ca/en/topics/rodent-control) places the problem in the pipe that connects the building to the sewer. The owner has to call an exterminator and make the repairs. Have the floor drains and their covers checked.',
        },
        {
          question: 'How do we tell mice from rats?',
          answer: 'Measure the droppings: 3 to 6 mm for a mouse, 13 to 20 mm for a rat. See our guide to [droppings](guide/mouse-or-rat-droppings).',
        },
      ],
    },
  },
};

export default warehouseRodents;
