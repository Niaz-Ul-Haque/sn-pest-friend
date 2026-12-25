import type { Guide } from '../types';

const smallBugs: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'carpet-beetles',
  related: ['identify', 'guide/bed-bug-look-alikes', 'guide/bugs-in-food', 'guide/tiny-ants', 'guide/winter-insects', 'pest/drain-flies', 'pest/clover-mites'],
  sources: [
    { label: 'City of Montreal, insect pests', url: 'https://montreal.ca/en/topics/insect-pests' },
    { label: "Service d'information entomologique de l'Insectarium de Montréal (article scientifique, en anglais)", url: 'https://doi.org/10.3390/insects12100921' },
    { label: 'Penn State Extension, Springtails', url: 'https://extension.psu.edu/springtails' },
    { label: 'University of California, Springtails', url: 'https://ipm.ucanr.edu/home-and-landscape/springtails/' },
    { label: 'University of Wisconsin, Fungus Gnats on Houseplants', url: 'https://hort.extension.wisc.edu/articles/fungus-gnats-on-houseplants' },
    { label: 'Canadian Grain Commission, Plaster beetle', url: 'https://www.canada.ca/en/grain-commission/services/grain-quality/manage-stored-grain/identify-insect/secondary-insect-pests/plaster-beetle.html' },
  ],
  text: {
    fr: {
      title: 'Petites bibittes noires ou brunes dans la maison',
      description: 'Un tableau pour identifier une bibitte de 1 à 5 mm selon la pièce, la couleur et le saut, et à qui envoyer une photo pour la faire identifier.',
      cardText: 'Un tableau par pièce pour savoir ce que vous avez vu, et où le faire identifier.',
      heading: 'Quelle est cette petite bibitte dans la maison?',
      summary: "Regardez la pièce, puis voyez si elle saute, vole ou marche. Une bibitte grise qui saute près d'un évier est souvent un collembole, et une petite mouche noire autour des plantes vient du terreau. Une brune qui se sauve la nuit dans la cuisine peut être une jeune coquerelle.",
      sections: [
        {
          heading: 'Trouver la bibitte selon la pièce',
          blocks: [
            {
              table: {
                caption: 'Petits insectes de maison à Montréal, pièce par pièce',
                head: ['Où', 'Taille et couleur', 'Saute ou vole?', 'Probablement'],
                rows: [
                  ['Cuisine, dans la farine ou les épices', '2 à 4 mm, brun', 'Certains volent', '[Insecte du garde-manger](guide/bugs-in-food)'],
                  ['Cuisine, la nuit', '3 à 12 mm, brun foncé, longues antennes', 'Non, court vite', 'Jeune [coquerelle](guide/identify-cockroaches)'],
                  ['Cuisine, en file', '1 à 4 mm, jaune, brun ou noir', 'Non', '[Petite fourmi](guide/tiny-ants)'],
                  ['Autour des fruits', '3 mm, brun pâle, yeux rouges', 'Vole', '[Mouche à fruits](pest/fruit-flies)'],
                  ['Salle de bain, sur le mur', '3 à 5 mm, gris, duveteux', 'Vole mal', '[Mouche de drain](pest/drain-flies)'],
                  ['Lavabo, bain ou sous-sol humide', '1 à 2 mm, gris à noir, parfois blanchâtre', 'Saute', '[Collembole](pest/springtails)'],
                  ['Sous-sol, livres, fenêtre humide', '1 à 2 mm, beige', 'Non', '[Psoque](pest/booklice)'],
                  ['Bord de fenêtre', '2,5 mm, rond et tacheté, ou ovale et noir, un peu plus gros', 'Vole', '[Anthrène](pest/carpet-beetles)'],
                  ['Fenêtre au soleil, au printemps', 'Environ 0,75 mm, rouge', 'Non', '[Acarien du trèfle](pest/clover-mites)'],
                  ['Plantes', '3 mm, noir ou brun foncé, frêle', 'Vole', '[Mouche de terreau](pest/fungus-gnats)'],
                  ['Lit', '1 à 7 mm, plat, pâle à brun', 'Non', '[Punaise de lit ou sosie](guide/bed-bug-look-alikes)'],
                  ['Tapis, coussin du chien', '1 à 4 mm, brun foncé', "Saute jusqu'à 20 cm", '[Puce](pest/fleas)'],
                ],
              },
            },
            "Si le vôtre est plus gros et qu'il est apparu à une fenêtre en plein hiver, regardez plutôt les [insectes d'hiver](guide/winter-insects).",
          ],
        },
        {
          heading: 'Le collembole, la bibitte qui saute dans la salle de bain',
          blocks: [
            "Un collembole mesure de 1 à 2 mm et saute de plusieurs centimètres grâce à une petite fourche sous son ventre. On le prend souvent pour une puce. L'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/springtails/) précise qu'il ne pique pas et ne transmet pas de maladie.",
            "Il vit de moisissure et d'humidité, donc sa présence indique un endroit mouillé. Cherchez autour du bain, sous l'évier, dans un drain de plancher ou dans la terre d'une plante. L'Université Penn State en signale aussi dans les murs des maisons neuves, quand il y a de la moisissure.",
            "Asséchez au lieu de vaporiser. Réparez la fuite, partez le ventilateur ou le déshumidificateur, et passez l'aspirateur sur ceux que vous voyez. Un insecticide n'enlève pas l'eau, et ils reviendraient.",
          ],
        },
        {
          heading: 'Les petites mouches noires dans les plantes',
          blocks: [
            "Ce sont des [mouches de terreau](pest/fungus-gnats), aussi appelées sciarides. Les larves vivent dans la terre humide du pot. L'[Université du Wisconsin](https://hort.extension.wisc.edu/articles/fungus-gnats-on-houseplants) compte de trois à quatre semaines entre l'œuf et l'adulte, alors ne lâchez pas après quelques jours.",
            {
              steps: [
                'Posez une tranche de patate crue sur la terre de chaque pot pendant trois ou quatre jours. Les larves se rassemblent dessous et vous montrent quelle plante est touchée.',
                'Laissez sécher les 2 ou 3 premiers centimètres de terre entre les arrosages, ou arrosez par la soucoupe.',
                'Plantez un carton collant jaune dans le pot pour attraper les adultes.',
                "Si vous achetez un produit contre les larves, vérifiez qu'il a un numéro d'homologation.",
              ],
            },
          ],
        },
        {
          heading: 'Celles qui marchent, brunes ou noires',
          blocks: [
            {
              list: [
                "Antennes longues et fines, et elle file quand vous allumez : pensez à une coquerelle et posez un piège collant le soir même.",
                "Dos dur avec une ligne au milieu : c'est un coléoptère. Commencez par les épices, la farine et la moulée.",
                "Très petit coléoptère, 2 mm ou moins, dans une pièce humide : peut-être Cartodere constricta. Selon la Commission canadienne des grains, il mange seulement des champignons, comme la moisissure. Asséchez la pièce.",
                "En file vers une miette : des fourmis.",
              ],
            },
          ],
        },
        {
          heading: 'Prendre une photo qui sert à quelque chose',
          blocks: [
            {
              steps: [
                "Attrapez l'insecte avec du ruban transparent ou un petit pot, sans l'écraser.",
                "S'il bouge trop, mettez le pot quelques minutes au frigo.",
                'Placez-le sur du papier blanc, à côté d\'une pièce de 10 cents (18 mm).',
                'Éclairez-le de face, à la fenêtre ou sous une lampe. Évitez le contre-jour.',
                "Reculez un peu et zoomez. De trop près, le téléphone ne fait plus la mise au point.",
                'Prenez le dessus, le côté et la tête, et notez la pièce et l\'heure.',
              ],
            },
          ],
        },
        {
          heading: "Où faire identifier l'insecte au Québec",
          blocks: [
            "La [Ville de Montréal](https://montreal.ca/sujets/insectes-nuisibles-ou-ravageurs) dirige les gens vers les entomologistes d'Espace pour la vie, à l'Insectarium. De 2009 à 2020, ils ont reçu [près de 14 000 demandes](https://doi.org/10.3390/insects12100921) du public. Avant d'envoyer vos photos, lisez sur [leur page](https://espacepourlavie.ca/identification-dun-insecte) quels insectes ils acceptent et comment faire la demande.",
            "Pour une tique, utilisez [eTick](https://www.etick.ca/), un service gratuit qui couvre le Québec, et gardez-la au moins cinq jours après l'envoi des photos. Pour une fourmi, une coquerelle ou un doute sur le lit, [envoyez-nous la photo](whatsapp). Notre inspection est gratuite.",
          ],
        },
      ],
      faqs: [
        {
          question: 'De minuscules points noirs dans le lit, est-ce un insecte?',
          answer: "Si les points ne bougent pas et tachent comme de l'encre, ce sont peut-être des excréments de punaises de lit. Vérifiez les coutures du matelas avec une lampe de poche avant de laver les draps.",
        },
        {
          question: 'Un piège au vinaigre attrape-t-il les mouches de terreau?',
          answer: "Non. Le vinaigre attire les mouches à fruits. C'est d'ailleurs un bon test : si le piège reste vide et que les mouches continuent de tourner autour des plantes, regardez le terreau.",
        },
        {
          question: "Dois-je vaporiser en attendant de savoir ce que c'est?",
          answer: "Attendez un peu. Un insecticide ne règle ni une fuite ni un sac de farine infesté, et il peut éparpiller des fourmis pharaon. Gardez un spécimen, nettoyez et posez un piège collant.",
        },
        {
          question: 'Combien de bibittes avant de s\'inquiéter?',
          answer: "Pour une coquerelle, une punaise de lit ou une puce, une seule suffit pour agir. Pour un collembole, un psoque ou une mouche de terreau, vous avez le temps de trouver l'humidité.",
        },
      ],
    },
    en: {
      title: 'Small black or brown bugs in the house: a guide',
      description: 'Tiny bug in your kitchen, bathroom, basement or plants? Find it by room, size, colour and whether it jumps or flies, then see who can identify it.',
      cardText: 'A room-by-room table to work out what you saw, and where to get it identified.',
      heading: 'What is this tiny bug in my house?',
      summary: 'Start with the room, then check whether it jumps, flies or walks. A tiny grey bug that jumps near a sink is often a springtail, and small black flies around plants come from the soil. A brown one that runs off at night in the kitchen may be a young cockroach.',
      sections: [
        {
          heading: 'Find the bug by room',
          blocks: [
            {
              table: {
                caption: 'Small bugs in Montreal homes, room by room',
                head: ['Where', 'Size and colour', 'Jumps or flies?', 'Probably'],
                rows: [
                  ['Kitchen, in flour or spices', '2 to 4 mm, brown', 'Some fly', '[Pantry insect](guide/bugs-in-food)'],
                  ['Kitchen, at night', '3 to 12 mm, dark brown, long antennae', 'No, runs fast', 'Young [cockroach](guide/identify-cockroaches)'],
                  ['Kitchen, in a line', '1 to 4 mm, yellow, brown or black', 'No', '[Tiny ant](guide/tiny-ants)'],
                  ['Around fruit', '3 mm, light brown, red eyes', 'Flies', '[Fruit fly](pest/fruit-flies)'],
                  ['Bathroom wall', '3 to 5 mm, grey, fuzzy', 'Flies badly', '[Drain fly](pest/drain-flies)'],
                  ['Sink, tub or damp basement', '1 to 2 mm, grey to black, sometimes whitish', 'Jumps', '[Springtail](pest/springtails)'],
                  ['Basement, books, damp window', '1 to 2 mm, tan', 'No', '[Booklouse](pest/booklice)'],
                  ['Windowsill', '2.5 mm, round and speckled, or a bit bigger, oval and black', 'Flies', '[Carpet beetle](pest/carpet-beetles)'],
                  ['Sunny window in spring', 'About 0.75 mm, red', 'No', '[Clover mite](pest/clover-mites)'],
                  ['Houseplants', '3 mm, black or dark brown, delicate', 'Flies', '[Fungus gnat](pest/fungus-gnats)'],
                  ['Bed', '1 to 7 mm, flat, pale to brown', 'No', '[Bed bug or look-alike](guide/bed-bug-look-alikes)'],
                  ["Carpet, the dog's bed", '1 to 4 mm, dark brown', 'Jumps up to 20 cm', '[Flea](pest/fleas)'],
                ],
              },
            },
            'If yours is bigger and showed up at a window in the middle of winter, see our guide to [winter insects](guide/winter-insects).',
          ],
        },
        {
          heading: 'Springtails, the ones that jump in the bathroom',
          blocks: [
            'A springtail is 1 to 2 mm long and can leap several centimetres with a small fork folded under its belly. People take it for a flea. The [University of California](https://ipm.ucanr.edu/home-and-landscape/springtails/) says springtails do not bite or spread disease.',
            'They live on mould and moisture, so if you see them, something nearby is wet. Look around the tub, under the sink, in a floor drain or in the soil of a houseplant. Penn State also finds them in the walls of new homes where there is mould.',
            'Dry the place out and leave the spray on the shelf. Fix the leak, run the fan or a dehumidifier, and vacuum up the ones you see. Insecticide does not remove the water, so they would be back.',
          ],
        },
        {
          heading: 'Small black flies in your plants',
          blocks: [
            'These are [fungus gnats](pest/fungus-gnats). The larvae live in the damp soil of the pot. The [University of Wisconsin](https://hort.extension.wisc.edu/articles/fungus-gnats-on-houseplants) puts egg to adult at three to four weeks, so do not give up after a few days.',
            {
              steps: [
                'Lay a slice of raw potato on the soil of each pot for three or four days. Larvae gather under it and show you which plant has them.',
                'Let the top inch of soil dry out between waterings, or water from the saucer.',
                'Stand a yellow sticky card in the pot to catch the adults.',
                'If you buy a product for the larvae, check that it has a registration (PCP) number.',
              ],
            },
          ],
        },
        {
          heading: 'Brown or black ones that walk',
          blocks: [
            {
              list: [
                'Long thin antennae, and it bolts when you turn on the light: think cockroach, and put out a sticky trap tonight.',
                'A hard back with a line down the middle means a beetle. Start with the spices, the flour and the pet food.',
                'A tiny beetle, 2 mm or less, in a damp room: possibly a plaster beetle. The Canadian Grain Commission says it feeds only on fungi such as mould. Dry out the room.',
                'Walking in a line to a crumb: ants.',
              ],
            },
          ],
        },
        {
          heading: 'How to take a photo someone can use',
          blocks: [
            {
              steps: [
                'Catch the insect with clear tape or a small jar, without crushing it.',
                'If it will not stay still, put the jar in the fridge for a few minutes.',
                'Set it on white paper next to a dime (18 mm).',
                'Light it from the front, by a window or under a lamp. Avoid having the light behind it.',
                'Back up a little and zoom in. Phones cannot focus when they are too close.',
                'Shoot the top, the side and the head, and write down the room and the time.',
              ],
            },
          ],
        },
        {
          heading: 'Where to get it identified in Quebec',
          blocks: [
            'The [City of Montreal](https://montreal.ca/en/topics/insect-pests) sends people to the entomologists at the Insectarium, part of Espace pour la vie. They received [almost 14,000 requests](https://doi.org/10.3390/insects12100921) from the public between 2009 and 2020. Before you send photos, check [their page](https://espacepourlavie.ca/en/identify-insect) for which insects they accept and how to submit a request.',
            'For a tick, use [eTick](https://www.etick.ca/), a free service that covers Quebec, and keep the tick for at least five days after you send the photos. For an ant, a cockroach or something in the bed, [send us the photo](whatsapp). Our inspection is free.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Tiny black dots on my bed: are they bugs?',
          answer: 'If they do not move and smear like ink, they may be bed bug droppings. Check the mattress seams with a flashlight before you wash the sheets.',
        },
        {
          question: 'Do vinegar traps catch fungus gnats?',
          answer: 'No. Vinegar draws fruit flies, which makes it a handy test. If the trap stays empty and the flies keep circling the plants, look at the soil.',
        },
        {
          question: 'Should I spray while I find out what it is?',
          answer: 'Hold off for now. Insecticide will not fix a leak or an infested bag of flour, and it can scatter pharaoh ants. Keep a specimen, clean up and set a sticky trap.',
        },
        {
          question: 'How many bugs before I should worry?',
          answer: 'For a cockroach, bed bug or flea, one is enough to act on. With springtails, booklice or fungus gnats, you have time to track down the moisture.',
        },
      ],
    },
  },
};

export default smallBugs;
