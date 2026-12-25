import type { Guide } from '../types';

const compostBinMaggots: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'house-flies',
  related: ['pest/house-flies', 'guide/big-flies', 'guide/worms-in-house', 'guide/get-rid-of-fruit-flies', 'guide/keep-rats-away'],
  sources: [
    { label: 'Ville de Montréal, bac brun : éviter les odeurs et les animaux', url: 'https://montreal.ca/articles/bac-brun-trucs-et-astuces-pour-eviter-les-odeurs-et-les-animaux-indesirables-20724' },
    { label: 'Ville de Montréal, modalités de la collecte des résidus alimentaires', url: 'https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-residus-alimentaires' },
    { label: 'Ville de Montréal, quoi déposer dans le bac brun', url: 'https://montreal.ca/articles/quoi-deposer-dans-le-bac-brun-44580' },
    { label: 'Ville de Montréal, collectes à Saint-Laurent', url: 'https://montreal.ca/articles/tout-savoir-sur-les-collectes-saint-laurent-11887' },
    { label: 'University of New Hampshire, house fly', url: 'https://extension.unh.edu/resource/house-fly-fact-sheet' },
    { label: 'Santé Canada, produits chimiques ménagers', url: 'https://www.canada.ca/fr/sante-canada/services/securite-domicile/securite-produits-chimiques-menagers.html' },
  ],
  text: {
    fr: {
      title: 'Asticots dans le bac brun ou la poubelle : quoi faire',
      description: "Des vers blancs dans le bac brun? Quoi faire avant et après la collecte, les sacs permis dans votre arrondissement et ce qu'il ne faut pas verser.",
      cardText: "Vider, laver, sécher, puis empêcher les mouches d'y pondre encore.",
      heading: 'Des vers blancs dans le bac brun ou la poubelle',
      summary: "Ces vers blancs sont des asticots, des larves de mouches nées sur des restes humides. Sortez le bac à la prochaine collecte, même s'il est presque vide, puis lavez-le et laissez-le sécher. La plupart partiront avec les déchets. Vous n'avez pas besoin d'un exterminateur.",
      sections: [
        {
          heading: "Quoi faire aujourd'hui",
          blocks: [
            {
              steps: [
                "Fermez le couvercle et placez le bac à l'ombre, loin de la porte.",
                'Balayez les asticots tombés autour et remettez-les dans le bac.',
                "Vérifiez votre jour de collecte sur Info-collectes, puis sortez le bac cette semaine-là, peu importe ce qu'il contient.",
                "Une fois le bac vidé, décollez les restes du fond et frottez les parois et le dessous du couvercle à l'eau savonneuse.",
                "Laissez-le sécher complètement, puis tapissez le fond de papier journal ou de papier brun.",
                'Faites pareil avec le minibac de la cuisine.',
              ],
            },
            "Pour laver, la Ville de Montréal suggère du savon, du bicarbonate ou du vinaigre. Choisissez-en un, sans y ajouter d'eau de Javel.",
          ],
        },
        {
          heading: 'Pourquoi ils apparaissent si vite',
          blocks: [
            "Une [mouche domestique](pest/house-flies) pond de 75 à 150 œufs d'un coup. Ils éclosent en 8 à 20 heures, et les asticots mangent ensuite pendant 3 à 7 jours. Ils cherchent alors un endroit sec pour se transformer. C'est à ce moment qu'on les voit sous le couvercle ou sur l'asphalte.",
            "Il faut encore au moins trois jours avant que la nouvelle mouche sorte de son enveloppe. Un bac vidé chaque semaine perd donc la plupart de ses asticots avant qu'ils volent. Une collecte sautée en été leur donne le temps de finir.",
          ],
        },
        {
          heading: 'Le sac permis dépend de votre arrondissement',
          blocks: [
            "Un sac fermé garde les mouches loin des restes. Mais un sac accepté à LaSalle peut être refusé à Saint-Laurent.",
            {
              table: {
                caption: 'Sacs dans le bac brun, selon trois arrondissements',
                head: ['Arrondissement', 'Sac de plastique compostable', 'Papier'],
                rows: [
                  ['LaSalle', "Accepté s'il est certifié par le BNQ", 'Sac de papier accepté'],
                  ['Verdun', 'Non recommandé, même certifié', 'Sac de papier à privilégier'],
                  ['Saint-Laurent', 'Interdit', 'Sac, boîte ou journal acceptés'],
                ],
              },
            },
            "À Saint-Laurent, la [page de l'arrondissement](https://montreal.ca/articles/tout-savoir-sur-les-collectes-saint-laurent-11887) interdit tout sac de plastique, même compostable. La [page générale de la Ville](https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-matieres-organiques) y accepte pourtant le plastique certifié. Dans le doute, prenez du papier.",
            "Ailleurs, consultez les [modalités de la Ville](https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-residus-alimentaires) pour votre arrondissement. Le mot « biodégradable » sur la boîte ne suffit pas. Cherchez « compostable ».",
          ],
        },
        {
          heading: 'Empêcher les mouches de pondre',
          blocks: [
            {
              list: [
                "Gardez la viande et le poisson au congélateur, dans un contenant fermé, jusqu'au jour de la collecte.",
                'Si vous les jetez tout de suite, emballez-les dans du papier par petites quantités.',
                'Mettez du papier ou du carton souillé entre deux couches de restes humides.',
                'Videz régulièrement le minibac de la cuisine dans le bac brun.',
                "Demandez une réparation à la Ville si le couvercle ne ferme plus.",
                "Pour les rats et les ratons, ajoutez [une sangle ou un poids](guide/keep-rats-away) sur le couvercle.",
              ],
            },
            "La viande va dans le bac brun, et c'est un avantage si vos ordures passent rarement. À Saint-Laurent, par exemple, les immeubles de 8 logements et moins ont une collecte d'ordures aux deux semaines.",
          ],
        },
        {
          heading: 'À ne pas verser dans le bac',
          blocks: [
            {
              list: [
                "De l'eau de Javel sur un fond de vinaigre ou de nettoyant. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/securite-domicile/securite-produits-chimiques-menagers.html) avertit que ce mélange peut dégager des gaz toxiques.",
                "Un insecticide. Le contenu du bac devient du compost, et un pesticide ne s'emploie que pour l'usage écrit sur son étiquette.",
                "De la soupe, du lait, du jus ou du gras animal. La Ville les refuse, et ils gardent le fond mouillé.",
                'De la litière ou des crottes de chien, refusées elles aussi.',
              ],
            },
          ],
        },
        {
          heading: 'Le risque pour la santé',
          blocks: [
            "La mouche domestique passe des déchets à votre nourriture. Selon l'[Université du New Hampshire](https://extension.unh.edu/resource/house-fly-fact-sheet), elle peut transmettre des microbes comme la salmonelle et E. coli. Couvrez les plats tant qu'il y a des mouches dans la cuisine.",
            "Des larves de mouches peuvent infecter une plaie ouverte, mais les [CDC](https://www.cdc.gov/myiasis/about/) situent ce problème surtout dans les régions tropicales et subtropicales. Portez des gants, couvrez vos coupures et lavez-vous les mains après le nettoyage.",
          ],
        },
        {
          heading: 'Dans un composteur de jardin',
          blocks: [
            "Pour un [composteur domestique](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/agriculture/agriculture-urbaine/preparer-entretenir-potager/compost-utilisation-jardin), Québec demande de toujours couvrir les restes de table de déchets bruns, comme des feuilles mortes. Mettez deux parts de brun pour une part de vert.",
            "La règle change pour la viande. Québec déconseille d'en mettre dans ce composteur, de même que des produits laitiers et du gras. Le bac brun de la Ville, lui, accepte la viande et les produits laitiers solides, comme le fromage.",
          ],
        },
      ],
      faqs: [
        {
          question: "J'ai des asticots sur le plancher de la cuisine. D'où viennent-ils?",
          answer: "Regardez d'abord sous le sac de la poubelle, dans le minibac et derrière les armoires. S'ils arrivent d'un mur ou du plafond, un animal mort est possible, et le guide sur les [grosses mouches](guide/big-flies) explique comment le trouver. Pour un petit ver qui ne ressemble pas à un asticot, voyez les [petits vers dans la maison](guide/worms-in-house).",
        },
        {
          question: 'Dois-je enlever les asticots avant la collecte?',
          answer: "Non. Laissez-les dans le bac fermé, ils partiront avec les restes. Gardez vos efforts pour le lavage, parce que ce qui reste collé au fond attirera d'autres mouches.",
        },
        {
          question: "Mon immeuble n'a pas encore de bac brun. Où vont mes restes de viande?",
          answer: "Dans les ordures, comme avant. Les mêmes précautions valent pour la poubelle : congélateur, papier et couvercle fermé.",
        },
      ],
    },
    en: {
      title: 'Maggots in your compost bin or garbage can: what to do',
      description: 'White worms in the brown bin? What to do before and after pickup, which bags your Montreal borough allows and what you should never pour in.',
      cardText: 'Empty it, wash it, dry it, then keep flies from laying eggs there again.',
      heading: 'Maggots in the compost bin or garbage can',
      summary: 'Those white worms are maggots, fly larvae that hatched on wet food scraps. Put the bin out at the next pickup even if it is nearly empty, then wash it and let it dry. Most of them will leave with the waste. You do not need an exterminator.',
      sections: [
        {
          heading: 'What to do today',
          blocks: [
            {
              steps: [
                'Close the lid and move the bin into the shade, away from the door.',
                'Sweep up any maggots around it and put them back in the bin.',
                'Look up your pickup day on Info-collectes and put the bin out that week, whatever is in it.',
                'Once it is empty, scrape the bottom and scrub the walls and the underside of the lid with soapy water.',
                'Let it dry completely, then line the bottom with newspaper or brown paper.',
                'Do the same with the small bin in the kitchen.',
              ],
            },
            'For washing, the City of Montreal suggests soap, baking soda or vinegar. Pick one, and do not add bleach to it.',
          ],
        },
        {
          heading: 'Why they show up so fast',
          blocks: [
            'A [house fly](pest/house-flies) lays 75 to 150 eggs at a time. They hatch in 8 to 20 hours, and the maggots then eat for 3 to 7 days. After that they look for a dry place to change into flies. That is when you see them under the lid or on the driveway.',
            'It takes at least three more days for the new fly to come out of its case. A bin that is emptied every week therefore loses most of its maggots before they can fly. Skip one pickup in summer and they have time to finish.',
          ],
        },
        {
          heading: 'The bag you can use depends on your borough',
          blocks: [
            'A closed bag keeps flies away from the scraps. But a bag that LaSalle accepts can be refused in Saint-Laurent.',
            {
              table: {
                caption: 'Bags in the brown bin in three boroughs',
                head: ['Borough', 'Compostable plastic bag', 'Paper'],
                rows: [
                  ['LaSalle', 'Accepted if certified by the BNQ', 'Paper bag accepted'],
                  ['Verdun', 'Not recommended, even certified', 'Paper bag preferred'],
                  ['Saint-Laurent', 'Forbidden', 'Bag, box or newspaper accepted'],
                ],
              },
            },
            "In Saint-Laurent, the [borough's page](https://montreal.ca/articles/tout-savoir-sur-les-collectes-saint-laurent-11887) (in French) forbids any plastic bag, even a compostable one. The [City's general page](https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-matieres-organiques) (in French) accepts certified plastic there. If in doubt, use paper.",
            'Elsewhere, check the [City\'s collection rules](https://montreal.ca/en/how-to/get-details-about-food-waste-collections) for your borough. The word "biodegradable" on the box is not enough. Look for "compostable".',
          ],
        },
        {
          heading: 'Keep flies from laying eggs',
          blocks: [
            {
              list: [
                'Keep meat and fish in the freezer, in a closed container, until pickup day.',
                'If you throw them out right away, wrap them in paper in small amounts.',
                'Put soiled paper or cardboard between layers of wet scraps.',
                'Empty the small kitchen bin into the brown bin regularly.',
                'Ask the City for a repair if the lid no longer closes.',
                'For rats and raccoons, add [a strap or a weight](guide/keep-rats-away) on the lid.',
              ],
            },
            'Meat is allowed in the brown bin, which helps if your garbage is not picked up often. In Saint-Laurent, for example, buildings with 8 units or fewer have garbage pickup every two weeks.',
          ],
        },
        {
          heading: 'What not to pour into the bin',
          blocks: [
            {
              list: [
                'Bleach on top of leftover vinegar or cleaner. [Health Canada](https://www.canada.ca/en/health-canada/services/home-safety/household-chemical-safety.html) warns that mixing bleach with other cleaning products can produce toxic gas.',
                'Insecticide. What is in the bin becomes compost, and a pesticide may only be used for what its label says.',
                'Soup, milk, juice or animal fat. The City refuses them, and they keep the bottom wet.',
                'Cat litter or dog droppings, which are refused too.',
              ],
            },
          ],
        },
        {
          heading: 'The health risk',
          blocks: [
            'House flies go from the garbage to your food. The [University of New Hampshire](https://extension.unh.edu/resource/house-fly-fact-sheet) says they can transmit germs such as salmonella and E. coli. Keep dishes covered while there are flies in the kitchen.',
            'Fly larvae can infect an open wound, but the [CDC](https://www.cdc.gov/myiasis/about/) places that problem mostly in tropical and subtropical areas. Wear gloves, cover any cuts and wash your hands after cleaning.',
          ],
        },
        {
          heading: 'In a backyard composter',
          blocks: [
            'For a [home composter](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/agriculture/agriculture-urbaine/preparer-entretenir-potager/compost-utilisation-jardin), the Quebec government says to always cover food scraps with brown material such as dead leaves. Use two parts brown for one part green.',
            "The rule for meat is different here. Quebec advises against putting it in this composter, along with dairy and fat. The City's brown bin does accept meat and solid dairy such as cheese.",
          ],
        },
      ],
      faqs: [
        {
          question: 'There are maggots on my kitchen floor. Where do they come from?',
          answer: 'Look first under the garbage bag, in the small compost bin and behind the cabinets. If they are coming out of a wall or ceiling, a dead animal is possible, and our guide on [big flies](guide/big-flies) explains how to find it. For a small worm that does not look like a maggot, see [small worms in the house](guide/worms-in-house).',
        },
        {
          question: 'Do I have to take the maggots out before pickup?',
          answer: 'No. Leave them in the closed bin and they will go with the scraps. Save your effort for the washing, because whatever stays stuck to the bottom will attract more flies.',
        },
        {
          question: 'My building has no brown bin yet. Where does leftover meat go?',
          answer: 'In the garbage, as before. The same precautions work for a garbage can: freezer, paper and a closed lid.',
        },
      ],
    },
  },
};

export default compostBinMaggots;
