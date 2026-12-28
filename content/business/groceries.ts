import type { Business } from '../types';

const groceries: Business = {
  updated: '2026-12-27',
  photo: 'fruit-flies',
  related: ['guide/grocery-pests', 'pest/fruit-flies', 'pest/pantry-moths', 'pest/flour-beetles', 'business/monthly-contract'],
  sources: [
    { label: "Agence canadienne d'inspection des aliments, lutte antiparasitaire", url: 'https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire' },
    { label: "Agence canadienne d'inspection des aliments, insectes vivants dans les aliments emballés", url: 'https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes' },
    { label: 'University of Kentucky, fruit flies', url: 'https://entomology.mgcafe.uky.edu/ef621' },
  ],
  text: {
    fr: {
      name: 'Épiceries',
      cardText: "Réception, produits secs, chambres froides et comptoir des fruits, pour l'épicerie comme le dépanneur.",
      title: 'Exterminateur pour épicerie et dépanneur à Montréal',
      description: 'Épicerie, fruiterie, boulangerie, boucherie ou dépanneur : souris, mites et moucherons, de la réception à la porte avant. Inspection gratuite.',
      heading: "Gestion parasitaire pour épiceries, boulangeries et dépanneurs",
      summary: "Dans un commerce d'alimentation, les parasites entrent souvent avec la marchandise ou par une porte mal ajustée. On suit le trajet de vos produits, de la réception aux tablettes et aux déchets, et on traite chaque endroit selon ce qu'on y trouve.",
      sections: [
        {
          heading: 'Commencer à la porte de réception',
          blocks: [
            "Un insecte peut entrer dans les aliments à toutes les étapes, de la récolte au détaillant. Selon l'[Agence canadienne d'inspection des aliments](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes) (ACIA), des insectes peuvent même pénétrer dans des emballages fermés en papier, en carton mince ou en plastique. Demandez à la personne qui reçoit la commande de faire ces vérifications :",
            {
              checklist: [
                'Regarder les coins, les coutures et le dessous des sacs',
                'Chercher des toiles, des petits trous, des insectes morts ou des crottes',
                'Mettre de côté la caisse douteuse, loin de la réserve, et prendre une photo',
                'Noter le fournisseur et le numéro de lot',
                'Sortir les cartons et les palettes vides le jour même',
                'Refermer la porte dès que le camion part',
              ],
            },
          ],
        },
        {
          heading: 'Les problèmes selon le rayon',
          blocks: [
            {
              table: {
                caption: "Ce qu'on vérifie dans chaque rayon",
                head: ['Rayon', 'Problèmes fréquents', "Ce qu'on vérifie"],
                rows: [
                  ['Fruits et légumes', 'Mouches à fruits', 'Pommes de terre, oignons et bananes en bas de pile, jus sous les présentoirs'],
                  ['Farine, noix et grains', '[Mites alimentaires](pest/pantry-moths), [triboliums](pest/flour-beetles), [charançons](pest/weevils)', 'Vieux lots au fond, farine dans les joints des tablettes'],
                  ['Comptoir de boulangerie et de boucherie', 'Mouches, coquerelles', 'Drains, dessous des machines, rails des vitrines réfrigérées'],
                  ['Chambres froides et comptoirs', 'Souris, petites mouches près des drains', "Joints de porte, drains de dégivrage, arrière des compresseurs"],
                  ['Produits secs et nourriture pour animaux', 'Souris, insectes dans les sacs', 'Tablette du bas, plinthes, gros sacs empilés contre le mur'],
                ],
              },
            },
          ],
        },
        {
          heading: "Un sac grouille d'insectes sur la tablette",
          blocks: [
            "Retirez-le de la vente et fermez-le dans un sac étanche. Vérifiez ensuite les produits voisins et les autres sacs du même lot, parce que les insectes se multiplient et passent d'un aliment à l'autre. Gardez ce qui est touché à l'écart jusqu'à la réponse du fournisseur, puis jetez-le. Passez l'aspirateur sur la tablette et lavez-la.",
            "Si un seul lot est touché, le problème vient peut-être du fournisseur. Des insectes dans plusieurs produits ou à plusieurs endroits de la réserve demandent une inspection, avec des pièges pour trouver le foyer. Le guide [insectes et rongeurs dans une épicerie](guide/grocery-pests) détaille le tri à faire.",
          ],
        },
        {
          heading: 'Les mouches à fruits au comptoir',
          blocks: [
            "Un fruit oublié sous un présentoir suffit à relancer le problème. L'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef621) (en anglais) nomme aussi les drains, les bouteilles vides, les poubelles, les vadrouilles et les linges parmi les endroits où elles se reproduisent. On trouve ces sources avec vous avant de penser à un produit.",
          ],
        },
        {
          heading: 'Déchets, compacteur et portes',
          blocks: [
            "Aux entreprises qu'elle réglemente, l'[ACIA](https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire) recommande des conteneurs et un compacteur qui suffisent à au moins une journée de déchets, et des poubelles couvertes. Elle recommande aussi des portes de quai bien ajustées sur les côtés, en haut et en bas, et une porte d'employés qui se referme seule. Ces conseils servent dans n'importe quel magasin.",
            "À la porte avant, surveillez le bas du cadre et le tapis d'entrée. Une porte laissée ouverte l'été fait entrer les mouches, et une fente sous la porte fait entrer les souris à l'automne.",
            "Dans la surface de vente et la préparation, on pose des pièges contre les rongeurs. S'il faut de l'appât, il va dans une station verrouillée, à l'écart des aliments. Le montant du contrat se calcule sur la superficie, les rayons et les visites à faire : demandez une [estimation](commercialQuote) ou lisez comment marche le [service mensuel](business/monthly-contract).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Pouvez-vous traiter pendant que le magasin est ouvert?',
          answer: "L'inspection et la vérification des pièges, oui. L'application d'un produit se fait sans personne dans la zone, donc on la prévoit avant l'ouverture ou après la fermeture quand c'est possible.",
        },
        {
          question: "Un petit dépanneur a-t-il besoin d'un service régulier?",
          answer: "Pas toujours. Une souris entrée par une porte se règle souvent avec des pièges et une réparation. Si vous en revoyez chaque automne ou si les insectes reviennent avec les livraisons, une visite régulière se justifie.",
        },
        {
          question: "Des souris passent derrière les frigos la nuit. Comment les trouver?",
          answer: "Cherchez de petites crottes noires et des marques grasses le long du mur, et notez les emballages rongés. Ne déplacez pas un appareil lourd seul. Envoyez-nous une photo par [WhatsApp](whatsapp) et on commence par ces endroits.",
        },
        {
          question: 'Faut-il aviser les clients?',
          answer: "Ça dépend de ce qui a déjà été vendu. Retirez d'abord les produits touchés et notez le lot. Signalez ensuite les insectes à l'ACIA, comme le demande sa page sur les [insectes vivants dans les aliments emballés](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes), et demandez-lui s'il faut aviser les clients.",
        },
      ],
    },
    en: {
      name: 'Grocery stores',
      cardText: 'Receiving, dry goods, cold rooms and produce, for a grocery store or a corner dépanneur.',
      title: 'Grocery store pest control in Montreal',
      description: 'Grocery, fruit shop, bakery, butcher or dépanneur: mice, moths and small flies, from the receiving door to the storefront. Free inspection.',
      heading: 'Pest control for grocery stores, bakeries and dépanneurs',
      summary: 'In a food shop, pests often come in with the stock or through a door that does not close tightly. We follow your products from receiving to the shelves and the garbage, and treat each spot based on what we find there.',
      sections: [
        {
          heading: 'Start at the receiving door',
          blocks: [
            'Insects can get into food at any step, from the harvest to the retailer. According to the [Canadian Food Inspection Agency](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food) (CFIA), insects can even get into unopened paper, thin cardboard or plastic packaging. Have whoever takes in the order make these checks:',
            {
              checklist: [
                'Look at the corners, seams and bottoms of bags',
                'Look for webbing, small holes, dead insects or droppings',
                'Set a suspect case aside, away from storage, and photograph it',
                'Write down the supplier and the lot number',
                'Take empty cartons and pallets out the same day',
                'Close the door as soon as the truck leaves',
              ],
            },
          ],
        },
        {
          heading: 'Problems by department',
          blocks: [
            {
              table: {
                caption: 'Where we look in each department',
                head: ['Department', 'Common problems', 'What we check'],
                rows: [
                  ['Fruit and vegetables', 'Fruit flies', 'Potatoes, onions and bananas at the bottom of the pile, juice under displays'],
                  ['Flour, nuts and grains', '[Pantry moths](pest/pantry-moths), [flour beetles](pest/flour-beetles), [weevils](pest/weevils)', 'Old lots at the back, flour in shelf joints'],
                  ['Bakery and butcher counters', 'Flies, cockroaches', 'Drains, under machines, the tracks of refrigerated cases'],
                  ['Cold rooms and coolers', 'Mice, small flies near drains', 'Door seals, defrost drains, the back of compressors'],
                  ['Dry goods and pet food', 'Mice, insects in bags', 'Bottom shelf, baseboards, large bags stacked against the wall'],
                ],
              },
            },
          ],
        },
        {
          heading: 'A bag on the shelf is crawling with insects',
          blocks: [
            'Take it off sale and close it in a sealed bag. Then check the products beside it and the other bags from the same lot, because insects multiply and move to other food. Keep what is affected apart until the supplier answers, then throw it out. Vacuum the shelf and wash it.',
            'If only one lot is affected, the problem may come from the supplier. Insects in several products or in several parts of the stockroom call for an inspection, with traps to find the source. The guide on [pests in a grocery store](guide/grocery-pests) explains how to sort the stock.',
          ],
        },
        {
          heading: 'Fruit flies at the produce counter',
          blocks: [
            'One fruit forgotten under a display is enough to start it again. The [University of Kentucky](https://entomology.mgcafe.uky.edu/ef621) also names drains, empty bottles, trash containers, mops and rags as places where they breed. We find those sources with you before thinking about a product.',
          ],
        },
        {
          heading: 'Garbage, compactor and doors',
          blocks: [
            'The [CFIA](https://inspection.canada.ca/en/preventive-controls/pest-control) recommends that the businesses it regulates have dumpsters and compactors that hold at least one day of refuse, and keep garbage cans covered. It also recommends overhead doors that fit tightly at the sides, top and bottom, and a staff entrance that closes by itself. The same advice works in any store.',
            'At the storefront, watch the bottom of the frame and the entrance mat. A door propped open in summer lets flies in, and a gap under it lets mice in when fall comes.',
            'On the sales floor and in prep areas, we use traps for rodents. If bait is needed, it goes in a locked station away from food. The contract amount is worked out from the floor area, the departments and the visits needed: ask for an [estimate](commercialQuote) or read how [monthly service](business/monthly-contract) works.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can you treat while the store is open?',
          answer: 'Inspecting and checking traps, yes. A product is applied with nobody in the area, so we plan that before opening or after closing when we can.',
        },
        {
          question: 'Does a small dépanneur need regular service?',
          answer: 'Not always. One mouse that came in through a door is often solved with traps and a repair. If you see them again every fall, or insects keep arriving with deliveries, regular visits make sense.',
        },
        {
          question: 'Mice run behind the coolers at night. How do we find them?',
          answer: 'Look for small black droppings and greasy marks along the wall, and note any gnawed packaging. Do not move a heavy unit alone. Send us a photo on [WhatsApp](whatsapp) and we start with those spots.',
        },
        {
          question: 'Do we have to tell customers?',
          answer: 'That depends on what has already been sold. Pull the affected products first and note the lot. Then report the insects to the CFIA, as its page on [live insects in packaged food](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food) asks, and find out from the agency whether customers need to be told.',
        },
      ],
    },
  },
};

export default groceries;
