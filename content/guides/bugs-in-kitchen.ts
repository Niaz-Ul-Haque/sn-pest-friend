import type { Guide } from '../types';

const bugsInKitchen: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'cockroaches',
  related: ['guide/get-rid-of-cockroaches', 'guide/bugs-in-food', 'guide/tiny-ants', 'guide/get-rid-of-fruit-flies', 'pest/pantry-beetles'],
  sources: [
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: 'University of California IPM, Cockroaches', url: 'https://ipm.ucanr.edu/home-and-landscape/cockroaches/' },
    { label: "Agence canadienne d'inspection des aliments, insectes vivants dans les aliments emballés", url: 'https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes' },
    { label: 'Santé Canada, fourmis', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html' },
    { label: 'Santé Canada, utilisation sécuritaire des pesticides', url: 'https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html' },
    { label: 'Cornell University, Moisture Pests', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/moisture-pests' },
  ],
  text: {
    fr: {
      title: 'Petits insectes dans la cuisine : quoi vérifier',
      description: "Bibittes brunes dans les armoires, fourmis au comptoir, mouches près des fruits : écartez d'abord la coquerelle, puis cherchez ce que l'insecte vient manger.",
      cardText: "La coquerelle d'abord, avec des pièges. Ensuite, ce que l'insecte mange vous dit lequel c'est.",
      heading: 'Insectes dans la cuisine : par où commencer',
      summary: "Vérifiez d'abord si c'est une coquerelle, la seule qui ne peut pas attendre. Posez des pièges collants ce soir et revenez avec une lampe de poche. S'ils restent vides, cherchez ce que l'insecte mange : un paquet ouvert, un fruit trop mûr, un dégât sous un électro ou un pot de confiture.",
      sections: [
        {
          heading: 'Écarter la coquerelle en premier',
          blocks: [
            "Elle peut contaminer les aliments et elle circule facilement dans un immeuble. Sa présence n'est pas forcément un signe de malpropreté, précise [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html).",
            {
              steps: [
                "Posez un piège collant contre le mur derrière le frigo, un derrière la cuisinière, un sous l'évier et un au fond d'une armoire. Numérotez-les.",
                "Éteignez, puis revenez une heure ou deux plus tard avec une lampe de poche. Éclairez le dessous des électros et les coins d'armoires.",
                'Cherchez des points ou des taches foncées, des peaux vides et de petites capsules brunes, surtout derrière les tiroirs.',
                "Lisez les pièges le lendemain matin, puis chaque jour pendant une semaine. Souvent, des coquerelles s'y prennent dans les 24 heures, selon l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/cockroaches/).",
              ],
            },
            'Un insecte brun pâle de 13 à 16 mm, avec deux lignes foncées derrière la tête, est une [coquerelle germanique](pest/cockroaches). Suivez alors le guide pour [se débarrasser des coquerelles](guide/get-rid-of-cockroaches). Si les pièges restent vides toute la semaine, passez au tableau.',
          ],
        },
        {
          heading: "Ce qu'il mange vous dit ce que c'est",
          blocks: [
            {
              table: {
                caption: 'Insectes de cuisine, selon ce qui les attire',
                head: ['Où il se tient', 'Apparence et taille', 'Probablement'],
                rows: [
                  ['Farine, mélange à crêpes', 'Coléoptère brun rougeâtre, 3 à 4 mm', '[Tribolium](pest/flour-beetles)'],
                  ['Riz, orge, maïs', 'Brun avec un long museau, 2 à 4 mm', '[Charançon](pest/weevils)'],
                  ['Épices, avoine, noix', 'Coléoptère brun sans museau, 2 à 4 mm', '[Coléoptère du garde-manger](pest/pantry-beetles)'],
                  ['Céréales, noix', 'Papillon gris et brun cuivré, 8 à 10 mm', '[Mite alimentaire](pest/pantry-moths)'],
                  ['Farine ou riz humide', 'Beige et mou, 1 à 2 mm', '[Psoque](pest/booklice)'],
                  ['Moulée, viande séchée, fromage', 'Coléoptère noir à bande pâle, 7 à 9 mm', '[Dermeste du lard](pest/larder-beetles)'],
                  ['Fruits, bouteilles vides, compost', 'Mouche brun clair, souvent aux yeux rouges, 3 mm', '[Mouche à fruits](pest/fruit-flies)'],
                  ['Poubelle, patate pourrie', 'Mouche au dos bossu qui court, 3 mm', '[Phoride](pest/phorid-flies)'],
                  ['Sucre, confiture, gras', 'Fourmis en file, 1,5 à 4 mm', '[Une des petites fourmis](guide/tiny-ants)'],
                  ["Bois humide sous l'évier", 'Grosses fourmis noires, 6 à 16 mm', '[Fourmi charpentière](pest/carpenter-ants)'],
                  ['Autour du four', 'Tachetée de gris ou de brun, trois filaments, environ 12 mm', "Thermobie, une cousine du [poisson d'argent](pest/silverfish)"],
                ],
              },
            },
            "Pour les cinq premiers, la source est d'habitude un paquet. Notre guide des [bibittes dans la farine ou le riz](guide/bugs-in-food) dit quoi jeter et combien de temps congeler le reste.",
          ],
        },
        {
          heading: 'Comment ils sont entrés',
          blocks: [
            {
              list: [
                "Dans un paquet neuf. Un insecte peut s'y glisser à n'importe quelle étape, de la récolte à votre armoire, explique l'[ACIA](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes).",
                "Avec des bouteilles vides, une boîte de carton, un meuble d'occasion ou un [électroménager usagé](guide/cockroaches-in-appliances), pour la coquerelle.",
                'Avec les fruits et légumes, pour les mouches à fruits.',
                "Par le mur, autour d'un tuyau, depuis [le logement voisin](guide/pests-from-neighbours).",
              ],
            },
          ],
        },
        {
          heading: 'Les coins à nettoyer cette semaine',
          blocks: [
            "Pensez au plateau d'égouttage du frigo. Il peut déborder à l'arrière sans que personne le remarque, signale l'[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/moisture-pests).",
            {
              checklist: [
                'Tiroir à miettes du grille-pain vidé',
                'Dessous et arrière de la cuisinière aspirés',
                "Plateau d'égouttage du frigo lavé et asséché",
                "Armoire sous l'évier sèche, trou autour du tuyau bouché",
                "Coins d'armoires et trous de tablettes aspirés",
                'Contenants rincés avant le bac de recyclage',
                'Poubelle fermée, vidée chaque jour',
                'Nourriture du chat ou du chien ramassée pour la nuit',
              ],
            },
          ],
        },
        {
          heading: "Avant de sortir l'aérosol",
          blocks: [
            "Un paquet infesté se règle avec un sac de poubelle et l'aspirateur. Pour des fourmis, vaporiser leur piste à l'intérieur peut pousser la colonie à se diviser en plusieurs, prévient [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html).",
            "Si vous utilisez quand même un produit homologué dans la cuisine, [Santé Canada](https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html) demande de sortir ou de couvrir les aliments, la vaisselle et les ustensiles. Une fois le produit sec, lavez les comptoirs, la table et la cuisinière à l'eau chaude savonneuse.",
          ],
        },
        {
          heading: 'Quand nous appeler',
          blocks: [
            "Appelez dès la première coquerelle. Pour des fourmis jaunes et minuscules, ou de grosses noires sous l'évier, appelez cette semaine. Les insectes du garde-manger et les petites mouches se règlent d'habitude sans exterminateur, sauf si vous avez tout nettoyé et qu'ils reviennent.",
            "Dans un logement, le prix commence à 120 $ pour les coquerelles et les fourmis et à 100 $ pour les mouches à fruits, taxes incluses. [Envoyez-nous une photo](whatsapp) du piège, et on vous dira ce qui est collé dessus. Si vous louez, avertissez aussi le propriétaire par écrit et voyez [qui paie l'exterminateur](guide/who-pays-exterminator).",
          ],
        },
      ],
      faqs: [
        {
          question: "Un insecte blanc dans la cuisine, c'est quoi?",
          answer: "Un petit ver blanc cassé au plafond ou sur un mur est probablement une larve de [mite alimentaire](guide/get-rid-of-pantry-moths). Un point beige ou presque transparent dans la farine est un [psoque](pest/booklice). De petites mouches blanches qui s'envolent quand vous touchez une plante sont des aleurodes, selon l'[Université du Maryland](https://extension.umd.edu/resource/whiteflies-indoor-plants).",
        },
        {
          question: 'Une bibitte brune à longues antennes est-elle toujours une coquerelle?',
          answer: 'Non. Un [grillon](pest/crickets) saute, et un [longicorne](pest/longhorn-beetles) peut sortir du bois de chauffage. La coquerelle est plate, court vite et a la tête cachée sous une plaque.',
        },
        {
          question: 'Pourquoi y en a-t-il dans le tiroir à ustensiles?',
          answer: "Les miettes tombent au fond, et l'espace derrière est sombre. Sortez le tiroir au complet. Des points noirs ou des peaux vides font penser à des coquerelles. Un ou deux petits coléoptères viennent plutôt d'un paquet rangé tout près.",
        },
        {
          question: "Des bibittes sortent du drain de l'évier. Lesquelles?",
          answer: "Si elles volent, ce sont probablement des mouches de drain ou des mouches à fruits. Le [test du sac](guide/get-rid-of-fruit-flies) vous dit en une nuit si elles naissent dans le tuyau. Un insecte brun qui court autour de l'évier vient plutôt chercher de l'eau. Regardez dans l'armoire du dessous.",
        },
      ],
    },
    en: {
      title: 'Small bugs in the kitchen: what to check first',
      description: 'Brown bugs in the cupboards, ants on the counter, flies over the fruit: how to rule out cockroaches with traps, then find what the insects are there to eat.',
      cardText: 'Rule out cockroaches with traps. After that, what the bug eats tells you which one it is.',
      heading: 'Bugs in the kitchen: where to start',
      summary: 'First check whether it is a cockroach, the only one that cannot wait. Set sticky traps tonight and come back with a flashlight. If they stay empty, look for what the insect is eating: an open package, overripe fruit, a spill under an appliance or a sticky jam jar.',
      sections: [
        {
          heading: 'Rule out cockroaches first',
          blocks: [
            'They can contaminate food, and they move around a building easily. Having them does not necessarily mean the place is dirty, says [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/cockroaches.html).',
            {
              steps: [
                'Put a sticky trap against the wall behind the fridge, one behind the stove, one under the sink and one at the back of a cupboard. Number them.',
                'Turn off the lights and come back an hour or two later with a flashlight. Shine it under the appliances and into cupboard corners.',
                'Look for dark specks or smears, empty skins and small brown cases, especially behind drawers.',
                'Read the traps the next morning, then every day for a week. Cockroaches are often caught within 24 hours, says the [University of California](https://ipm.ucanr.edu/home-and-landscape/cockroaches/).',
              ],
            },
            'A light brown insect 13 to 16 mm long with two dark stripes behind its head is a [German cockroach](pest/cockroaches). In that case, follow the guide on [getting rid of cockroaches](guide/get-rid-of-cockroaches). If the traps stay empty all week, go to the table.',
          ],
        },
        {
          heading: 'What it eats tells you what it is',
          blocks: [
            {
              table: {
                caption: 'Kitchen insects, by what attracts them',
                head: ['Where it is', 'Look and size', 'Probably'],
                rows: [
                  ['Flour, pancake mix', 'Reddish-brown beetle, 3 to 4 mm', '[Flour beetle](pest/flour-beetles)'],
                  ['Rice, barley, corn', 'Brown with a long snout, 2 to 4 mm', '[Weevil](pest/weevils)'],
                  ['Spices, oats, nuts', 'Brown beetle with no snout, 2 to 4 mm', '[Pantry beetle](pest/pantry-beetles)'],
                  ['Cereal, nuts', 'Grey and coppery-brown moth, 8 to 10 mm', '[Pantry moth](pest/pantry-moths)'],
                  ['Damp flour or rice', 'Tan and soft, 1 to 2 mm', '[Booklouse](pest/booklice)'],
                  ['Pet food, dried meat, cheese', 'Black beetle with a pale band, 7 to 9 mm', '[Larder beetle](pest/larder-beetles)'],
                  ['Fruit, empty bottles, compost', 'Light brown fly, often with red eyes, 3 mm', '[Fruit fly](pest/fruit-flies)'],
                  ['Garbage, a rotten potato', 'Humpbacked fly that runs, 3 mm', '[Phorid fly](pest/phorid-flies)'],
                  ['Sugar, jam, grease', 'Ants in a line, 1.5 to 4 mm', '[One of the tiny ants](guide/tiny-ants)'],
                  ['Damp wood under the sink', 'Big black ants, 6 to 16 mm', '[Carpenter ant](pest/carpenter-ants)'],
                  ['Around the oven', 'Mottled grey or brown, three bristles, about 12 mm', 'Firebrat, a cousin of the [silverfish](pest/silverfish)'],
                ],
              },
            },
            'For the first five, the source is usually a package. Our guide to [bugs in flour or rice](guide/bugs-in-food) says what to throw out and how long to freeze the rest.',
          ],
        },
        {
          heading: 'How they got in',
          blocks: [
            {
              list: [
                'In a new package. Insects can get in at any stage, from the harvest to your cupboard, explains the [CFIA](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food).',
                'With empty bottles, a cardboard box, second-hand furniture or a [used appliance](guide/cockroaches-in-appliances), for cockroaches.',
                'On fruit and vegetables, for fruit flies.',
                'Through the wall, around a pipe, from [the unit next door](guide/pests-from-neighbours).',
              ],
            },
          ],
        },
        {
          heading: 'Corners to clean this week',
          blocks: [
            'Remember the drip pan of the fridge. It can overflow at the back without anyone noticing, [Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/moisture-pests) points out.',
            {
              checklist: [
                'Toaster crumb tray emptied',
                'Floor under and behind the stove vacuumed',
                'Fridge drip pan washed and dried',
                'Cupboard under the sink dry, hole around the pipe sealed',
                'Cupboard corners and shelf holes vacuumed',
                'Containers rinsed before they go in the recycling',
                'Garbage closed, and emptied every day',
                'Cat or dog food picked up for the night',
              ],
            },
          ],
        },
        {
          heading: 'Before you reach for a spray',
          blocks: [
            'An infested package is a job for a garbage bag and a vacuum. With ants, spraying their trails indoors may push the colony to split into several, warns [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/ants.html).',
            'If you still use a registered product in the kitchen, [Health Canada](https://www.canada.ca/en/health-canada/services/about-pesticides/use-pesticides-safely.html) asks you to take out or cover food, dishes and utensils. Once the product is dry, wash the counters, table and stove top with hot soapy water.',
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            'Call as soon as you see one cockroach. For tiny yellow ants, or big black ones under the sink, call this week. Pantry insects and small flies usually clear up without an exterminator, unless you have cleaned everything and they keep coming back.',
            'For a home, prices start at $120 for cockroaches and ants and $100 for fruit flies, taxes included. [Send us a photo](whatsapp) of the trap and we will tell you what is stuck to it. If you rent, tell your landlord in writing too, and see [who pays the exterminator](guide/who-pays-exterminator).',
          ],
        },
      ],
      faqs: [
        {
          question: 'What is a white bug in the kitchen?',
          answer: 'A small off-white worm on the ceiling or a wall is probably a [pantry moth](guide/get-rid-of-pantry-moths) larva. A tan or almost clear speck in the flour is a [booklouse](pest/booklice). Tiny white flies that flutter up when you touch a plant are whiteflies, says the [University of Maryland](https://extension.umd.edu/resource/whiteflies-indoor-plants).',
        },
        {
          question: 'Is a brown bug with long antennae always a cockroach?',
          answer: 'No. A [cricket](pest/crickets) jumps, and a [longhorn beetle](pest/longhorn-beetles) may have come out of your firewood. A cockroach is flat, runs fast and has its head hidden under a plate.',
        },
        {
          question: 'Why are there bugs in my cutlery drawer?',
          answer: 'Crumbs fall to the bottom, and the space behind is dark. Take the whole drawer out. Black specks or empty skins suggest cockroaches. One or two small beetles more likely come from a package stored close by.',
        },
        {
          question: 'Which bugs come out of the kitchen sink drain?',
          answer: 'If they fly, they are probably drain flies or fruit flies. The [bag test](guide/get-rid-of-fruit-flies) tells you overnight whether they are hatching in the pipe. A brown insect running around the sink is more likely there for the water. Look in the cupboard below.',
        },
      ],
    },
  },
};

export default bugsInKitchen;
