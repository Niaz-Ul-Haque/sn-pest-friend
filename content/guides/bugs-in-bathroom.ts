import type { Guide } from '../types';

const bugsInBathroom: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'silverfish',
  related: ['guide/get-rid-of-silverfish', 'guide/small-flies', 'pest/drain-flies', 'pest/springtails', 'guide/identify-cockroaches'],
  sources: [
    { label: 'Santé Canada, lépisme argenté et thermobie', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/lepisme-argente-et-thermobie.html' },
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: "Santé Canada, problèmes d'humidité et moisissure", url: 'https://www.canada.ca/fr/sante-canada/services/publications/vie-saine/prendre-charge-problemes-humidite-et-moisissure-votre-demeure.html' },
    { label: 'Alabama Cooperative Extension System, Drain Flies in the Home', url: 'https://www.aces.edu/blog/topics/home-family/drain-flies-in-the-home-identification-management/' },
    { label: 'University of California IPM, Cockroaches', url: 'https://ipm.ucanr.edu/home-and-landscape/cockroaches/' },
    { label: 'Cornell University, Moisture Pests', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/moisture-pests' },
  ],
  text: {
    fr: {
      title: 'Bibittes dans la salle de bain : les reconnaître',
      description: "Insecte argenté dans le bain, petite mouche au mur, bibitte qui saute dans le lavabo : un tableau par endroit et une liste pour trouver l'eau qui les attire.",
      cardText: "Bain, mur, lavabo ou tuyau : l'endroit où vous le voyez aide à savoir ce que c'est.",
      heading: 'Quel est cet insecte dans la salle de bain?',
      summary: "Regardez où il se tient. L'insecte argenté au fond du bain est un poisson d'argent, la petite mouche grise au mur vient d'un drain, et la bibitte minuscule qui saute est un collembole. Pour ces trois-là, asséchez et nettoyez. Une coquerelle brune demande un traitement.",
      sections: [
        {
          heading: "Selon l'endroit où vous le voyez",
          blocks: [
            {
              table: {
                caption: 'Insectes de salle de bain à Montréal',
                head: ['Endroit', 'Apparence et taille', 'Probablement'],
                rows: [
                  ['Fond du bain', 'Argenté, trois filaments au bout, 10 à 15 mm', "[Poisson d'argent](pest/silverfish)"],
                  ['Fond du bain', 'Gros, presque noir et luisant, 25 à 32 mm', '[Coquerelle orientale](guide/identify-cockroaches)'],
                  ['Lavabo, bord du bain', 'Blanchâtre, gris ou noir, saute, 1 à 2 mm', '[Collembole](pest/springtails)'],
                  ['Mur, le jour', 'Petite mouche grise et poilue, 3 à 5 mm', '[Mouche de drain](pest/drain-flies)'],
                  ['Mur, la nuit', 'Jaunâtre, longues pattes rayées, corps de 25 à 50 mm', '[Scutigère](pest/centipedes)'],
                  ['Sous le lavabo', 'Brun pâle, deux lignes foncées derrière la tête, 13 à 16 mm', '[Coquerelle germanique](pest/cockroaches)'],
                  ['Tuyau chaud', 'Fourmis en file, jaunes à rougeâtres, 1,5 à 2 mm', '[Fourmi pharaon](pest/pharaoh-ants)'],
                  ["Près d'une fuite", 'Fourmis brunes à noires, qui sentent mauvais une fois écrasées, 2,4 à 3,3 mm', '[Fourmi odorante](pest/odorous-house-ants)'],
                  ['Papier peint, mur humide', 'Beige à presque transparent, mou, 1 à 2 mm', '[Psoque](pest/booklice)'],
                  ['Bord de la fenêtre', "Rond et tacheté, 2,5 mm, ou ovale et noir, jusqu'à 5 mm", '[Anthrène ou attagène](pest/carpet-beetles)'],
                  ["Terre d'une plante", 'Petite mouche noire et frêle, 3 mm', '[Mouche de terreau](pest/fungus-gnats)'],
                ],
              },
            },
            'Si une petite bibitte brune se sauve quand vous allumez, posez un piège collant sous le lavabo le soir même. Une coquerelle germanique mesure seulement 3 mm à la naissance.',
          ],
        },
        {
          heading: 'Lesquels sortent du drain',
          blocks: [
            "Le poisson d'argent n'en sort pas. Il vient près des baignoires et des éviers pour l'humidité, tombe dedans et ne peut plus remonter, selon [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/lepisme-argente-et-thermobie.html).",
            "La mouche de drain, elle, pond dans le dépôt gluant qui tapisse le tuyau. L'[Alabama Extension](https://www.aces.edu/blog/topics/home-family/drain-flies-in-the-home-identification-management/), un service universitaire américain, nomme aussi le trop-plein du lavabo et du bain, où l'eau et la saleté restent prises. Passez-y une petite brosse.",
            "La grosse coquerelle noire ne peut pas grimper sur une surface lisse. Elle est tombée dans le bain, ou elle est montée par un tuyau brisé, explique l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/cockroaches/).",
          ],
        },
        {
          heading: "Trouver l'eau qui les garde là",
          blocks: [
            "Quand des collemboles, des psoques ou des poissons d'argent apparaissent, l'[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/moisture-pests) conseille de chercher une fuite cachée. Faites le tour avec une lampe de poche et cochez ce qui est en ordre.",
            {
              checklist: [
                'Pied de la toilette : plancher solide, aucune eau autour de la base',
                "Dessous du lavabo : siphon sec, fond d'armoire qui n'a pas gonflé",
                'Joint entre le bain et le mur : ni fente ni moisissure',
                'Tuiles de la douche : coulis complet',
                "Mur de l'autre côté de la douche : ni tache ni peinture qui lève",
                'Réservoir de la toilette et tuyaux froids : aucune condensation',
                "Ventilateur : il tire l'air et le rejette dehors",
              ],
            },
            "Réparez ce qui reste. Ensuite, laissez marcher le ventilateur au moins 30 minutes après une douche ou un bain, et passez la raclette sur les murs autour. C'est ce que recommande [Santé Canada](https://www.canada.ca/fr/sante-canada/services/publications/vie-saine/prendre-charge-problemes-humidite-et-moisissure-votre-demeure.html).",
          ],
        },
        {
          heading: 'Quoi faire selon ce que vous avez trouvé',
          blocks: [
            {
              table: {
                caption: "Ce que vous pouvez faire aujourd'hui, et quand nous appeler",
                head: ['Insecte', "Aujourd'hui", 'Un exterminateur?'],
                rows: [
                  ["Poisson d'argent", 'Aspirez derrière la toilette et sous le lavabo, posez des pièges', 'Si les pièges se remplissent dans plusieurs pièces'],
                  ['Collembole ou psoque', 'Asséchez, réparez, nettoyez la moisissure', "Rarement. C'est l'eau qu'il faut régler"],
                  ['Mouche de drain', 'Brossez le tuyau et le trop-plein', 'Si elles restent après le nettoyage. Parfois, un plombier'],
                  ['Scutigère', "Posez un piège collant pour voir ce qu'elle mange", 'Si vous en voyez toutes les semaines dans une pièce sèche'],
                  ['Coquerelle', 'Posez des pièges collants ici et dans la cuisine', 'Oui, dès la première'],
                  ['Fourmis en file', 'Prenez une photo, sans vaporiser', 'Oui, si elles sont jaunes et minuscules'],
                ],
              },
            },
            "L'aérosol peut diviser une colonie de [fourmis pharaons](pest/pharaoh-ants) ou de [fourmis odorantes](pest/odorous-house-ants), et vous en auriez à plus d'endroits.",
            "En appartement, écrivez au propriétaire avant d'acheter un produit. Les coquerelles et les fourmis suivent les tuyaux d'un logement à l'autre. Si elles viennent [de chez le voisin](guide/pests-from-neighbours), traiter une seule salle de bain ne réglera rien.",
            "Pour un logement, le prix commence à 100 $ pour les poissons d'argent et les scutigères, et à 120 $ pour les coquerelles et les fourmis, taxes incluses. Si vous hésitez, [envoyez-nous une photo](whatsapp) de l'insecte à côté d'une pièce de monnaie.",
          ],
        },
      ],
      faqs: [
        {
          question: "Une bibitte presque transparente, qu'est-ce que c'est?",
          answer: "Un psoque ou un jeune poisson d'argent. Le [psoque](pest/booklice) mesure de 1 à 2 mm et a le corps mou. Le jeune [poisson d'argent](pest/silverfish) est blanc, d'environ 2 mm, avec la même forme allongée que l'adulte.",
        },
        {
          question: 'Un minuscule coléoptère brun dans une pièce humide?',
          answer: "S'il mesure 2 mm ou moins, c'est peut-être Cartodere constricta. Il mange seulement des champignons, comme la moisissure, selon la [Commission canadienne des grains](https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/cartodere-constricta.html). Cherchez l'humidité.",
        },
        {
          question: "Puis-je verser de l'eau de Javel dans le drain?",
          answer: "Non. Elle peut réagir dangereusement avec d'autres produits dans le tuyau et elle ne tue pas les larves de phorides, selon l'[Université d'État de Caroline du Nord](https://content.ces.ncsu.edu/phorid-flies). Brossez plutôt le dépôt. La page sur les [mouches de drain](pest/drain-flies) explique comment.",
        },
        {
          question: 'Est-ce que ces insectes piquent?',
          answer: "Aucun insecte du tableau ne vit de notre sang, et la scutigère mord rarement. Si vous avez des boutons au réveil, cherchez plutôt du côté du lit avec notre guide sur les [piqûres d'insectes](guide/identify-bug-bites).",
        },
      ],
    },
    en: {
      title: 'Bugs in the bathroom: how to tell what they are',
      description: 'Silver bug in the tub, small fly on the wall, tiny bug that jumps in the sink: a table by location, and a checklist to find the water that keeps them there.',
      cardText: 'Tub, wall, sink or pipe: where you see it helps you work out what it is.',
      heading: 'What is this bug in my bathroom?',
      summary: 'Look at where it is. The silver one at the bottom of the tub is a silverfish, the small grey fly on the wall comes from a drain, and the tiny one that jumps is a springtail. For those three, dry the room and clean. A brown cockroach needs treatment.',
      sections: [
        {
          heading: 'By the place you see it',
          blocks: [
            {
              table: {
                caption: 'Bathroom insects in Montreal',
                head: ['Place', 'Look and size', 'Probably'],
                rows: [
                  ['Bottom of the tub', 'Silver, three bristles at the tail, 10 to 15 mm', '[Silverfish](pest/silverfish)'],
                  ['Bottom of the tub', 'Big, shiny, almost black, 25 to 32 mm', '[Oriental cockroach](guide/identify-cockroaches)'],
                  ['Sink, edge of the tub', 'Whitish, grey or black, jumps, 1 to 2 mm', '[Springtail](pest/springtails)'],
                  ['Wall, by day', 'Small fuzzy grey fly, 3 to 5 mm', '[Drain fly](pest/drain-flies)'],
                  ['Wall, at night', 'Yellowish, long banded legs, body 25 to 50 mm', '[House centipede](pest/centipedes)'],
                  ['Under the sink', 'Light brown, two dark stripes behind the head, 13 to 16 mm', '[German cockroach](pest/cockroaches)'],
                  ['Hot pipe', 'Yellow to reddish ants in a line, 1.5 to 2 mm', '[Pharaoh ant](pest/pharaoh-ants)'],
                  ['Near a leak', 'Brown to black ants that smell bad when crushed, 2.4 to 3.3 mm', '[Odorous house ant](pest/odorous-house-ants)'],
                  ['Wallpaper, damp wall', 'Tan to nearly clear, soft, 1 to 2 mm', '[Booklouse](pest/booklice)'],
                  ['Window ledge', 'Round and speckled, 2.5 mm, or oval and black, up to 5 mm', '[Carpet beetle](pest/carpet-beetles)'],
                  ['Soil of a plant', 'Small, thin black fly, 3 mm', '[Fungus gnat](pest/fungus-gnats)'],
                ],
              },
            },
            'If a small brown bug runs for it when you turn on the light, put a sticky trap under the sink that same night. A German cockroach is only 3 mm long when it hatches.',
          ],
        },
        {
          heading: 'Which ones come out of the drain',
          blocks: [
            'Silverfish do not. They come to tubs and sinks for the moisture, fall in and cannot climb back out, says [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/silverfish-firebrats.html).',
            'Drain flies do, because they lay their eggs in the slime that lines the pipe. [Alabama Extension](https://www.aces.edu/blog/topics/home-family/drain-flies-in-the-home-identification-management/), an American university service, also names the overflow hole in the sink and tub, where water and grime collect. Run a small brush through it.',
            'The big black cockroach cannot climb smooth surfaces. It fell into the tub, or it came up through a damaged pipe, explains the [University of California](https://ipm.ucanr.edu/home-and-landscape/cockroaches/).',
          ],
        },
        {
          heading: 'Find the water that keeps them there',
          blocks: [
            'When springtails, booklice or silverfish show up, [Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/moisture-pests) advises looking for a hidden leak. Go around with a flashlight and tick what is in order.',
            {
              checklist: [
                'Base of the toilet: solid floor, no water around it',
                'Under the sink: dry trap, cabinet floor not swollen',
                'Joint between tub and wall: no gap, no mould',
                'Shower tiles: no missing grout',
                'Wall on the other side of the shower: no stain, no lifting paint',
                'Toilet tank and cold pipes: no condensation',
                'Fan: it pulls air and vents it outside',
              ],
            },
            'Repair whatever is left. After that, run the fan for at least 30 minutes after a shower or bath, and squeegee the walls around it. That is what [Health Canada](https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html) recommends.',
          ],
        },
        {
          heading: 'What to do about the one you found',
          blocks: [
            {
              table: {
                caption: 'What you can do today, and when to call us',
                head: ['Insect', 'Today', 'An exterminator?'],
                rows: [
                  ['Silverfish', 'Vacuum behind the toilet and under the sink, set traps', 'If traps fill up in several rooms'],
                  ['Springtail or booklouse', 'Dry, repair, clean off the mould', 'Rarely. The water is what needs fixing'],
                  ['Drain fly', 'Brush the pipe and the overflow', 'If they stay after the cleaning. Sometimes a plumber'],
                  ['House centipede', 'Set a sticky trap to see what it is eating', 'If you see them every week in a dry room'],
                  ['Cockroach', 'Set sticky traps here and in the kitchen', 'Yes, from the first one'],
                  ['Ants in a line', 'Take a photo, do not spray', 'Yes, if they are tiny and yellow'],
                ],
              },
            },
            'Spray can split a colony of [pharaoh ants](pest/pharaoh-ants) or [odorous house ants](pest/odorous-house-ants), and you would have them in more places.',
            'In an apartment, write to your landlord before you buy a product. Cockroaches and ants follow pipes from one unit to the next. If they come [from next door](guide/pests-from-neighbours), treating one bathroom will not fix it.',
            'For a home, prices start at $100 for silverfish and house centipedes, and at $120 for cockroaches and ants, taxes included. If you are not sure, [send us a photo](whatsapp) of the insect with a coin beside it.',
          ],
        },
      ],
      faqs: [
        {
          question: 'What is a bathroom bug that is almost clear?',
          answer: 'A booklouse or a young silverfish. The [booklouse](pest/booklice) is 1 to 2 mm long and soft. A young [silverfish](pest/silverfish) is white, about 2 mm, with the same long shape as the adult.',
        },
        {
          question: 'What about a tiny brown beetle in a damp room?',
          answer: 'If it is 2 mm or less, it may be a plaster beetle. It eats only fungi, such as mould, says the [Canadian Grain Commission](https://www.canada.ca/en/grain-commission/services/grain-quality/manage-stored-grain/identify-insect/secondary-insect-pests/plaster-beetle.html). Look for the damp.',
        },
        {
          question: 'Can I pour bleach down the drain?',
          answer: 'No. It can react dangerously with other products in the pipe, and it does not kill phorid fly larvae, says [North Carolina State University](https://content.ces.ncsu.edu/phorid-flies). Brush off the buildup instead. Our page on [drain flies](pest/drain-flies) explains how.',
        },
        {
          question: 'Do these bugs bite?',
          answer: 'None of the insects in the table live on our blood, and house centipedes rarely bite. If you wake up with bumps, check the bed instead, with our guide to [bug bites](guide/identify-bug-bites).',
        },
      ],
    },
  },
};

export default bugsInBathroom;
