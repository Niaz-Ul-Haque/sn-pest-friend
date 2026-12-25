import type { Guide } from '../types';

const getRidOfPantryMoths: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'pantry-moths',
  related: ['pest/pantry-moths', 'guide/bugs-in-food', 'guide/get-rid-of-clothes-moths', 'pest/flour-beetles', 'guide/small-bugs'],
  sources: [
    { label: 'Protégez-Vous, prévenez les invasions de mites alimentaires', url: 'https://www.protegez-vous.ca/Nouvelles/Maison-et-environnement/prevenez-les-invasions-de-mites-alimentaires' },
    { label: 'University of Wisconsin, Indian Meal Moth', url: 'https://hort.extension.wisc.edu/articles/indian-meal-moth/' },
    { label: 'Oregon State University, Food and Pantry Pests', url: 'https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests' },
    { label: 'University of Florida, Indianmeal Moth (PDF)', url: 'https://edis.ifas.ufl.edu/publication/IN153/pdf' },
    { label: 'Michael J. Raupp, University of Maryland, Pantry raiders', url: 'https://bugoftheweek.com/blog/2017/1/2/pantry-raiders-indian-meal-moth-iplodia-interpunctellai' },
    { label: 'Clemson University, Indian Meal Moth', url: 'https://hgic.clemson.edu/factsheet/indian-meal-moth/' },
  ],
  text: {
    fr: {
      title: "Mites alimentaires : comment s'en débarrasser",
      description: "Un papillon de nuit dans la cuisine, des vers dans la nourriture? Comment fouiller le garde-manger, trouver les cocons au plafond et savoir quand c'est fini.",
      cardText: "Fouiller chaque emballage, trouver les cocons, et savoir quand c'est fini.",
      heading: 'Se débarrasser des mites alimentaires, un emballage à la fois',
      summary: "Ouvrez chaque emballage de nourriture sèche et sortez de la maison celui qui contient des fils ou des larves. Cherchez ensuite les cocons au plafond, sous les tablettes et dans les couvercles. Quand il ne reste plus de source, les papillons disparaissent en deux ou trois semaines.",
      sections: [
        {
          heading: 'Fouiller le garde-manger',
          blocks: [
            "Prévoyez une soirée. Il vous faut une lampe de poche, une plaque à biscuits, des sacs à ordures et de la place au congélateur.",
            {
              steps: [
                "Commencez par la nourriture du chat ou du chien et les graines d'oiseaux. L'[Université Clemson](https://hgic.clemson.edu/factsheet/indian-meal-moth/) dit que les infestations partent souvent de là, parce que ce sont de gros sacs qu'on laisse dans un coin.",
                'Sortez tout le reste des armoires, une tablette à la fois.',
                "Regardez l'extérieur de chaque emballage, surtout les plis et les joints. Cherchez des petits trous et de la soie.",
                "Versez le contenu sur la plaque. Les larves sont de petits vers blanchâtres, parfois rosés, d'environ 1 cm.",
                "Faites la même chose avec les emballages jamais ouverts et avec les pots dont le couvercle ferme mal.",
                "Triez d'après le tableau, puis sortez les ordures le soir même.",
              ],
            },
            {
              table: {
                caption: "Que faire de ce qu'il y a dans l'armoire",
                head: ['Ce que vous trouvez', 'Quoi faire'],
                rows: [
                  ['Fils, larves ou mottes', 'Aux ordures, dans un sac fermé'],
                  ["Emballage d'apparence normale, rangé à côté", 'Congélateur à -18 °C pendant quatre jours ou plus'],
                  ['Pot de verre bien vissé', 'Regardez sous le couvercle et dans le filet, essuyez, gardez'],
                  ['Boîte de conserve', 'Vérifiez le rebord du dessous et le pli des étiquettes'],
                  ['Couronne de blé, maïs décoratif, fleurs séchées', 'Congelez ou jetez'],
                ],
              },
            },
            "Notre guide sur les [bibittes dans la farine](guide/bugs-in-food) donne les durées de congélation pour les gros sacs et la méthode au four.",
          ],
        },
        {
          heading: 'Trouver les cocons',
          blocks: [
            "La larve quitte la nourriture pour se transformer, et elle va loin. Une fiche de l'[Université de Floride](https://edis.ifas.ufl.edu/publication/IN153/pdf) montre des cocons trouvés chez l'un de ses auteurs. Le premier était collé au rebord du bas d'une boîte de soupe, deux tablettes plus haut que la source. Il y en avait aussi dans le couvercle d'une boîte de carton et sur une pile de verres en papier.",
            "Le cocon ressemble à un petit paquet de soie lâche, collé dans un coin. Avec la lampe de poche, regardez :",
            {
              list: [
                "l'angle entre le mur et le plafond, au-dessus des armoires;",
                'les trous de tablettes, les charnières et les fentes;',
                "le dessous du papier d'étagère;",
                'les serviettes de papier et les piles de vaisselle peu utilisée;',
                'les fentes derrière les plinthes et le tour des prises de courant.',
              ],
            },
            "Aspirez-les avec l'embout étroit et videz l'aspirateur dehors. Remplacez le papier d'étagère. Vous n'avez pas besoin d'insecticide pour ça.",
          ],
        },
        {
          heading: 'Si toute la nourriture est propre',
          blocks: [
            "La source est peut-être ailleurs que dans la cuisine. Fouillez d'abord la pièce où vous voyez le plus de papillons. Pensez au sac de graines dans la garde-robe d'entrée, à un collier de pâtes fait à la garderie ou à un sac magique rempli de blé.",
            "Les rongeurs font aussi des réserves. Des graines cachées par une [souris](pest/mice) derrière une armoire, ou un vieil appât à rongeurs, peuvent nourrir ces larves, selon l'[Université d'État de l'Oregon](https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests) et l'entomologiste [Michael Raupp](https://bugoftheweek.com/blog/2017/1/2/pantry-raiders-indian-meal-moth-iplodia-interpunctellai).",
          ],
        },
        {
          heading: 'À quoi sert un piège à phéromones',
          blocks: [
            "Il attire les mâles avec l'odeur de la femelle et les colle sur un carton. Les femelles continuent de pondre, donc le piège ne remplace pas la fouille. Servez-vous-en à deux moments.",
            {
              list: [
                "Avant le ménage, posez-en un par endroit où vous gardez de la nourriture. Celui qui se remplit le plus est le plus proche de la source.",
                "Après le ménage, laissez-en un près de l'ancienne source et regardez-le chaque semaine. La plupart durent environ trois mois.",
              ],
            },
            "Changez un piège couvert de papillons, parce qu'il en attrape moins une fois plein. Lisez aussi l'emballage. Un piège pour mites de vêtements n'attire pas les mites alimentaires.",
          ],
        },
        {
          heading: 'Combien de temps avant que ce soit fini',
          blocks: [
            "À 20 °C, un cocon met de 15 à 20 jours à s'ouvrir. Une larve qui s'est cachée la veille de votre ménage peut donc devenir papillon presque trois semaines plus tard.",
            {
              table: {
                caption: 'Après le grand ménage',
                head: ['Moment', 'Ce que ça veut dire'],
                rows: [
                  ['Semaines 1 à 3', 'Quelques papillons sont normaux. Écrasez-les et vérifiez les plafonds'],
                  ["Après 3 semaines, il y en a encore", "Un aliment infesté vous a échappé. Recommencez la fouille"],
                  ['Pièges vides pendant 4 à 6 semaines', "C'est fini, selon Protégez-Vous"],
                ],
              },
            },
            "La plupart des gens règlent ça seuls. Si vous avez fait deux fouilles complètes sans rien trouver, ou si les papillons viennent d'un logement voisin, la page sur les [mites alimentaires](pest/pantry-moths) explique ce qu'on vérifie sur place.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Pourquoi y a-t-il des papillons dans ma chambre?',
          answer: "Ils sont attirés par la lumière et peuvent s'éloigner beaucoup de la cuisine. Regardez leurs ailes. Si elles sont grises près du corps et cuivrées au bout, la source est de la nourriture. Un papillon doré uni près des lainages est une [mite de vêtements](guide/get-rid-of-clothes-moths).",
        },
        {
          question: 'Mon pot était fermé. Comment sont-elles entrées?',
          answer: "Les œufs étaient probablement déjà dans l'aliment à l'épicerie. Un couvercle un peu lâche suffit ensuite pour que les larves sortent. L'Université de Floride décrit un pot de pistaches où plusieurs générations se sont succédé de cette façon.",
        },
        {
          question: 'Le garage froid va-t-il les tuer en hiver?',
          answer: "Ne comptez pas là-dessus. Selon l'[Université du Wisconsin](https://hort.extension.wisc.edu/articles/indian-meal-moth/), les larves qui refroidissent graduellement pendant l'automne survivent souvent et sortent en papillons au printemps. Au congélateur, le froid arrive d'un coup.",
        },
        {
          question: 'Pourquoi congeler deux fois?',
          answer: "Pour un emballage jamais ouvert que vous voulez sauver, le professeur Raupp rapporte un conseil qu'il tient d'un expert des insectes du garde-manger. Mettez-le une semaine au congélateur, laissez-le une semaine à la température de la pièce, puis recongelez-le une semaine. Les œufs qui ont résisté éclosent pendant la pause, et le deuxième froid tue les jeunes larves. Dans Protégez-Vous, une entomologiste de l'Insectarium de Montréal conseille elle aussi d'alterner.",
        },
      ],
    },
    en: {
      title: 'Pantry moths: how to get rid of them',
      description: 'Small moths in the kitchen, worms in the cereal? How to search the cupboards package by package, find cocoons on the ceiling, and tell when it is over.',
      cardText: 'Search every package, find the cocoons, and know when it is over.',
      heading: 'Getting rid of pantry moths, one package at a time',
      summary: 'Open every package of dry food and take anything with webbing or larvae out of the house. Then look for cocoons on the ceiling, under the shelves and inside lids. Once the source is gone, the moths disappear in two to three weeks.',
      sections: [
        {
          heading: 'Searching the pantry',
          blocks: [
            'Set aside an evening. You need a flashlight, a cookie sheet, garbage bags and some room in the freezer.',
            {
              steps: [
                'Start with the cat or dog food and the birdseed. [Clemson University](https://hgic.clemson.edu/factsheet/indian-meal-moth/) says infestations are often traced to those, since they are big bags left in a corner.',
                'Take everything else out of the cupboards, one shelf at a time.',
                'Look at the outside of each package, mainly the folds and seams. Check for tiny holes and silk.',
                'Pour the contents onto the cookie sheet. The larvae are small whitish worms, sometimes pinkish, about 1 cm long.',
                'Do the same with packages you never opened and with jars whose lids are loose.',
                'Sort everything using the table, and take the garbage out that night.',
              ],
            },
            {
              table: {
                caption: 'What to do with what is in the cupboard',
                head: ['What you find', 'What to do'],
                rows: [
                  ['Webbing, larvae or clumps', 'Garbage, in a closed bag'],
                  ['A normal-looking package that sat next to it', 'Freezer at -18 °C for four days or more'],
                  ['A glass jar with a tight lid', 'Look under the lid and in the threads, wipe it, keep it'],
                  ['A can', 'Check the bottom rim and the edge of the label'],
                  ['Wheat wreath, decorative corn, dried flowers', 'Freeze it or throw it out'],
                ],
              },
            },
            'Our guide to [bugs in flour and rice](guide/bugs-in-food) has freezing times for large bags and the oven method.',
          ],
        },
        {
          heading: 'Finding the cocoons',
          blocks: [
            'The larva leaves the food to turn into a moth, and it travels. A [University of Florida](https://edis.ifas.ufl.edu/publication/IN153/pdf) fact sheet shows cocoons found in the home of one of its authors. The first was stuck to the bottom edge of a soup can, two shelves above the source. Others were inside the lid of a cardboard container and on a stack of paper cups.',
            'A cocoon looks like a small, loose packet of silk stuck in a corner. With the flashlight, check:',
            {
              list: [
                'the line where the wall meets the ceiling, above the cupboards',
                'shelf-pin holes, hinges and cracks',
                'the underside of shelf paper',
                'paper napkins and stacks of dishes you rarely use',
                'the gaps behind the baseboards and around electrical outlets',
              ],
            },
            'Vacuum them up with the narrow nozzle and empty the vacuum outside. Replace the shelf paper. You do not need an insecticide for this.',
          ],
        },
        {
          heading: 'If all the food is clean',
          blocks: [
            'The source may not be in the kitchen. Search the room where you see the most moths first. Think of the bag of birdseed in the front closet, a macaroni necklace from daycare or a heating pad filled with wheat.',
            'Rodents build up stashes too. Seeds hidden behind a cupboard by a [mouse](pest/mice), or old rodent bait, can feed these larvae, according to [Oregon State University](https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests) and the entomologist [Michael Raupp](https://bugoftheweek.com/blog/2017/1/2/pantry-raiders-indian-meal-moth-iplodia-interpunctellai).',
          ],
        },
        {
          heading: 'What a pheromone trap is for',
          blocks: [
            "It draws males in with the female's scent and holds them on a sticky card. Females go on laying eggs, so the trap does not replace the search. Use one at two points.",
            {
              list: [
                'Before the cleanup, put one in each place where you keep food. The one that catches the most is closest to the source.',
                'After the cleanup, leave one near the old source and look at it every week. Most last about three months.',
              ],
            },
            'Replace a trap that is covered in moths, because a full one catches fewer. Read the box as well. A clothes moth trap does not attract pantry moths.',
          ],
        },
        {
          heading: 'How long until it is over',
          blocks: [
            'At 20 °C, a cocoon takes 15 to 20 days to open. A larva that hid the night before your cleanup can therefore turn into a moth almost three weeks later.',
            {
              table: {
                caption: 'After the big cleanup',
                head: ['When', 'What it means'],
                rows: [
                  ['Weeks 1 to 3', 'A few moths are normal. Swat them and check the ceilings'],
                  ['Still there after 3 weeks', 'You missed an infested food. Search again'],
                  ['Traps empty for 4 to 6 weeks', 'It is over, according to the consumer magazine Protégez-Vous'],
                ],
              },
            },
            'Most people handle this on their own. If you have done two full searches and found nothing, or the moths are coming from a neighbouring apartment, the [pantry moth](pest/pantry-moths) page explains what we check on site.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Why are there moths in my bedroom?',
          answer: 'Light attracts them, and they can wander a long way from the kitchen. Look at the wings. If they are grey near the body and coppery at the tips, the source is food. A plain golden moth near your woollens is a [clothes moth](guide/get-rid-of-clothes-moths).',
        },
        {
          question: 'My jar was closed. How did they get in?',
          answer: 'The eggs were probably in the food already at the store. After that, a slightly loose lid is enough for larvae to get out. The University of Florida describes a jar of pistachios where several generations lived that way.',
        },
        {
          question: 'Will a cold garage kill them in winter?',
          answer: 'Do not count on it. The [University of Wisconsin](https://hort.extension.wisc.edu/articles/indian-meal-moth/) says larvae that cool down gradually through the fall often survive and come out as moths in spring. In a freezer, the cold hits all at once.',
        },
        {
          question: 'Why freeze food twice?',
          answer: 'For an unopened package you want to save, Professor Raupp passes on a tip from an expert on pantry pests. Put it in the freezer for a week, leave it at room temperature for a week, then freeze it for one more week. Eggs that survived hatch during the break, and the second freeze kills the young larvae. In the magazine Protégez-Vous, an entomologist at the Montreal Insectarium also recommends alternating.',
        },
      ],
    },
  },
};

export default getRidOfPantryMoths;
