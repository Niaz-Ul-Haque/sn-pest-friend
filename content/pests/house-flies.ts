import type { Pest } from '../types';

const houseFlies: Pest = {
  updated: '2026-12-25',
  related: ['pest/boxelder-bugs', 'pest/fruit-flies', 'pest/drain-flies', 'pest/mice', 'guide/pest-calendar'],
  sources: [
    { label: 'Santé Canada, pollénies et autres mouches infestant les habitations', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/mouches-infestant-habitations.html' },
    { label: 'Gouvernement du Québec, gestion des organismes indésirables à la maison', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/gestion-organismes-indesirables-maison' },
    { label: 'University of New Hampshire, house fly', url: 'https://extension.unh.edu/resource/house-fly-fact-sheet' },
    { label: 'University of Maryland, flies indoors', url: 'https://extension.umd.edu/resource/flies-indoors' },
    { label: 'University of Missouri, flies in the home', url: 'https://extension.missouri.edu/publications/g7388' },
  ],
  text: {
    fr: {
      title: 'Mouches domestiques et pollénies à Montréal : que faire',
      description: "Des mouches dans la maison en été, ou de grosses mouches lentes aux fenêtres en hiver? Ce n'est pas la même espèce. Reconnaître la vôtre et s'en débarrasser.",
      heading: "Mouches dans la maison, l'été comme l'hiver",
      summary: "L'été, la mouche domestique vient des déchets : nettoyez les poubelles et réparez les moustiquaires. L'hiver, les grosses mouches lentes aux fenêtres sont des pollénies, entrées à l'automne pour hiberner dans les murs. Elles ne se reproduisent pas chez vous. Passez l'aspirateur et scellez la façade avant la mi-août.",
      imageCaption: "La mouche domestique a quatre rayures foncées sur le dos. La pollénie a plutôt des poils dorés.",
      facts: [
        { label: 'Mouche domestique', value: '4 à 7 mm, rapide, surtout l\'été' },
        { label: 'Pollénie', value: '8 à 10 mm, lente, aux fenêtres en hiver' },
        { label: 'Se reproduit chez vous', value: 'La mouche domestique, oui. La pollénie, non' },
        { label: 'Cycle', value: "Environ 14 jours l'été (mouche domestique)" },
      ],
      signs: [
        {
          title: 'De grosses mouches lentes à la fenêtre',
          text: "Par une journée douce de janvier ou de mars, elles marchent sur la vitre du côté du soleil. Ce sont probablement des pollénies.",
        },
        {
          title: 'Des mouches rapides dans la cuisine',
          text: "Elles vont du comptoir à la poubelle, l'été, et repartent avant votre main. Cherchez un bac sale ou une moustiquaire trouée.",
        },
        {
          title: 'Des asticots dans un bac',
          text: 'Blanc crème, sans pattes, longs de 7 à 10 mm. Les mouches pondent dans [ce bac](guide/compost-bin-maggots), et de nouveaux adultes en sortiront sous peu.',
        },
        {
          title: 'Des mouches bleu ou vert métallique',
          text: "Plusieurs d'un coup, à l'intérieur, font penser à un animal mort dans un mur, l'entretoit ou la cheminée.",
        },
      ],
      actNow: [
        "Regardez l'insecte. Lent, gris foncé, à la fenêtre : pollénie. Rapide, dans la cuisine : mouche domestique. Bleu ou vert brillant : mouche de la viande.",
        "Passez l'aspirateur sur celles que vous voyez, puis jetez le sac. Écrasée, une pollénie tache le mur et sent mauvais.",
        "L'été, sortez les déchets, lavez le bac brun et la poubelle, puis laissez-les sécher.",
        'Ramassez les crottes de chien dans la cour.',
        'Vérifiez les moustiquaires, les coupe-froid et le bas des portes.',
      ],
      treatment: [
        "Quelques pollénies par semaine en hiver, ça se règle à l'aspirateur, et aucune visite ne les empêchera de sortir du mur ce jour-là. L'été, un bac propre et une moustiquaire en bon état valent mieux qu'un insecticide. L'Université du Maryland ne recommande d'ailleurs pas d'en vaporiser dans la maison contre les mouches.",
        "Une visite vaut la peine dans trois situations : des dizaines de pollénies chaque semaine, des mouches métalliques dont vous ne trouvez pas l'origine, ou un commerce où l'on prépare de la nourriture.",
        "On identifie la mouche, on cherche par où elle entre ou ce qui la nourrit, et on vous montre les fentes à sceller autour des fenêtres et sous la corniche. S'il faut traiter l'entretoit ou des fissures, on utilise un produit homologué par Santé Canada et vous restez dehors, avec vos animaux, le temps qu'on vous indique. Le prix dépend de ce qu'il faut traiter, et la [soumission](quote) est gratuite.",
      ],
      identification: [
        "La saison et la vitesse suffisent souvent. Pour être certain, regardez les ailes d'une mouche posée.",
        {
          table: {
            caption: 'Mouche domestique, pollénie ou mouche de la viande',
            head: ['Indice', 'Mouche domestique', 'Pollénie du lombric', 'Mouche de la viande'],
            rows: [
              ['Couleur', 'Grise, quatre rayures sur le dos', 'Gris foncé, poils dorés, ventre en damier', 'Bleu, vert ou cuivre métallique'],
              ['Taille', '4 à 7 mm', '8 à 10 mm', 'Comme la mouche domestique'],
              ['Ailes au repos', 'Écartées', 'Repliées une sur l\'autre', 'Fiez-vous à la couleur'],
              ['Quand', "Surtout l'été", "Automne, fin de l'hiver, printemps", "Souvent l'hiver et au début du printemps"],
              ['Source', 'Déchets, fumier, fruits pourris', 'Vers de terre, dehors', 'Animal mort, viande, excréments'],
            ],
          },
        },
        "Une mouche de 3 mm qui tourne autour des fruits est une [mouche à fruits](pest/fruit-flies). Si elle est poilue et se tient au mur de la salle de bain, c'est une [mouche de drain](pest/drain-flies).",
      ],
      lifecycle: [
        { title: 'Œufs', text: "La mouche domestique pond de 75 à 150 œufs à la fois dans une matière humide. Ils éclosent en 8 à 20 heures." },
        { title: 'Asticots', text: 'Ils mangent de trois à sept jours, puis rampent vers un endroit sec.' },
        { title: 'Pupes', text: "De petits barils bruns. L'adulte en sort après trois jours s'il fait chaud, ou jusqu'à quatre semaines plus tard s'il fait frais." },
        { title: 'La pollénie fait autrement', text: "Elle pond dans la terre, et ses larves vivent aux dépens des vers de terre. L'adulte entre chez vous à la fin de l'été pour passer l'hiver." },
      ],
      hidingPlaces: [
        'Pollénies : entretoit, murs, placards et pièces peu utilisées',
        'Pollénies : étages du haut, du côté sud ou ouest',
        'Mouches domestiques : bac brun, poubelle, recyclage non rincé',
        'Mouches domestiques : crottes de chien dans la cour, compost humide',
        'Mouches de la viande : souris ou écureuil mort dans l\'entretoit, oiseau dans la cheminée',
      ],
      health: [
        "La mouche domestique marche sur les déchets, puis sur votre nourriture. Elle peut transporter des bactéries comme la salmonelle et E. coli. Couvrez les plats et essuyez le comptoir avant de cuisiner.",
        "Selon Santé Canada, la pollénie ne pose habituellement pas de risque pour la santé. Elle tache les murs et les rideaux. Celles qui meurent dans un mur peuvent attirer des [dermestes](pest/larder-beetles), de petits coléoptères qui se promènent ensuite dans la maison.",
      ],
      prevention: [
        { title: "Scellez la façade avant la mi-août", text: "Calfeutrez le tour des fenêtres, les fentes du revêtement et le dessous de la corniche. Après, les pollénies commencent à chercher un abri." },
        { title: 'Grillagez les soffites', text: "Une moustiquaire derrière les évents de soffite bloque une entrée courante vers l'entretoit sans couper l'aération." },
        { title: 'Changez les moustiquaires trouées', text: 'Un grillage de 14 à 16 mailles au pouce arrête la plupart des mouches.' },
        { title: 'Lavez les bacs', text: "Un fond de jus de poubelle suffit pour une ponte. Rincez le bac brun après chaque collecte, l'été." },
        { title: "Ne touchez pas à la pelouse", text: "Tuer les vers de terre pour éliminer les pollénies abîme le sol. Santé Canada le déconseille." },
      ],
      extraSections: [
        {
          heading: 'De grosses mouches lentes en plein hiver',
          blocks: [
            "Elles sont dans vos murs depuis des mois. À la fin de l'été, les [pollénies](pest/cluster-flies) se chauffent sur les façades sud et ouest, puis se glissent dans la moindre ouverture quand le soleil baisse. Une journée douce ou un mur chauffé les réveille, et la lumière les attire vers la fenêtre.",
            "Elles ne mangent pas, ne pondent pas et ne se reproduisent pas dans la maison. Celles que vous voyez étaient donc déjà là à l'automne. Gardez l'aspirateur à portée de main, ou posez à la fenêtre un piège conçu pour ces mouches.",
            "Le calfeutrage se fait dehors, l'été suivant. Les [punaises de l'érable](pest/boxelder-bugs) entrent par les mêmes ouvertures, alors vous réglerez deux problèmes à la fois.",
          ],
        },
        {
          heading: 'Des mouches bleues ou vertes apparues d\'un coup',
          blocks: [
            "Cherchez un animal mort. Une [souris](pest/mice) empoisonnée ou coincée dans un mur attire ces mouches, qui peuvent compléter leur cycle en 10 à 20 jours. Une odeur près d'une plinthe ou d'une trappe d'entretoit aide à la situer.",
            "Quand la carcasse est retirée ou desséchée, les mouches cessent. Si vous n'avez pas accès à l'endroit, appelez-nous : il faut aussi trouver par où l'animal est entré.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Pourquoi y a-t-il des mouches dans ma maison en hiver?',
          answer: "Ce sont probablement des pollénies qui hibernaient dans vos murs. Elles sont entrées à la fin de l'été, et la chaleur d'une journée ensoleillée les réveille. Votre maison n'est pas sale, et elles ne pondent pas à l'intérieur.",
        },
        {
          question: 'Comment se débarrasser des pollénies?',
          answer: "Avec l'aspirateur maintenant, et du scellant l'été prochain. Un insecticide se justifie seulement si l'infestation est importante. Vérifiez que l'étiquette porte un numéro d'homologation de Santé Canada et nomme les mouches.",
        },
        {
          question: "J'ai plein de mouches tout à coup. Que se passe-t-il?",
          answer: "Regardez leur couleur. Grises et rapides, elles viennent d'un déchet ou d'une moustiquaire ouverte. Bleues ou vertes, elles viennent souvent d'un animal mort. Grosses, lentes et à la fenêtre, ce sont des pollénies qui se réveillent. Notre guide sur les [grosses mouches](guide/big-flies) les compare.",
        },
        {
          question: 'Est-ce que les mouches domestiques piquent?',
          answer: "Non. Leur bouche fonctionne comme une éponge et ne perce pas la peau. Si une mouche vous pique, c'est une autre espèce.",
        },
        {
          question: 'Les pollénies vont-elles revenir chaque automne?',
          answer: "Oui, tant que les ouvertures sont là. Une façade ensoleillée près d'un terrain dégagé en attire davantage. Calfeutrez avant la mi-août, puis passez l'aspirateur sur celles qui sont entrées quand même.",
        },
      ],
    },
    en: {
      title: 'House flies and cluster flies in Montreal: what to do',
      description: 'Flies in the house in summer, or big slow flies at the window in winter? They are different species. How to tell which one you have and get rid of it.',
      heading: 'Flies in the house, summer and winter',
      summary: 'In summer, house flies come from garbage, so clean the bins and fix the screens. In winter, big slow flies at the window are cluster flies that moved into the walls in fall to hibernate. They do not breed in your home. Vacuum them up, then seal the outside before mid-August.',
      imageCaption: 'House flies have four dark stripes on the back. Cluster flies have golden hairs there instead.',
      facts: [
        { label: 'House fly', value: '4 to 7 mm, fast, mostly in summer' },
        { label: 'Cluster fly', value: '8 to 10 mm, slow, at windows in winter' },
        { label: 'Breeds in your home', value: 'House fly, yes. Cluster fly, no' },
        { label: 'Life cycle', value: 'About 14 days in summer (house fly)' },
      ],
      signs: [
        {
          title: 'Big slow flies at the window',
          text: 'On a mild day in January or March, they walk on the glass on the sunny side. These are probably cluster flies.',
        },
        {
          title: 'Fast flies in the kitchen',
          text: 'In summer they go from counter to garbage and leave before your hand lands. Look for a dirty bin or a torn screen.',
        },
        {
          title: 'Maggots in a bin',
          text: 'Creamy white, legless, 7 to 10 mm long. Flies are breeding in [that bin](guide/compost-bin-maggots) and new adults will come out soon.',
        },
        {
          title: 'Metallic blue or green flies',
          text: 'Several at once indoors suggests a dead animal in a wall, the attic or the chimney.',
        },
      ],
      actNow: [
        'Look at the fly. Slow, dark grey, at the window: cluster fly. Fast, in the kitchen: house fly. Shiny blue or green: blow fly.',
        'Vacuum up the ones you see, then throw out the bag. A squashed cluster fly stains the wall and smells.',
        'In summer, take out the garbage, wash the brown bin and the garbage can, and let them dry.',
        'Pick up dog droppings in the yard.',
        'Check the screens, weatherstripping and door sweeps.',
      ],
      treatment: [
        'A few cluster flies a week in winter is a job for the vacuum, and no visit will stop them from leaving the wall that day. In summer, a clean bin and a good screen beat insecticide. The University of Maryland does not recommend spraying insecticide indoors for flies.',
        'A visit is worth paying for in three situations: dozens of cluster flies every week, metallic flies you cannot trace, or a business that prepares food.',
        'We identify the fly, look for its way in or its food, and show you which gaps to seal around windows and under the eaves. If the attic or cracks need treatment, we use a product registered by Health Canada, and you stay out with your pets for as long as we tell you. The price depends on what needs treating, and the [quote](quote) is free.',
      ],
      identification: [
        'Season and speed are often enough. To be certain, look at the wings of one that has landed.',
        {
          table: {
            caption: 'House fly, cluster fly or blow fly',
            head: ['Clue', 'House fly', 'Cluster fly', 'Blow fly'],
            rows: [
              ['Colour', 'Grey, four stripes on the back', 'Dark grey, golden hairs, checkered belly', 'Metallic blue, green or copper'],
              ['Size', '4 to 7 mm', '8 to 10 mm', 'Similar to a house fly'],
              ['Wings at rest', 'Apart', 'Overlapping', 'Go by colour'],
              ['When', 'Mostly summer', 'Fall, late winter, spring', 'Often winter and early spring'],
              ['Source', 'Garbage, manure, rotting fruit', 'Earthworms, outdoors', 'Dead animals, meat, droppings'],
            ],
          },
        },
        'A 3 mm fly circling fruit is a [fruit fly](pest/fruit-flies). If it is fuzzy and sits on the bathroom wall, it is a [drain fly](pest/drain-flies).',
      ],
      lifecycle: [
        { title: 'Eggs', text: 'A house fly lays 75 to 150 eggs at a time in something moist. They hatch in 8 to 20 hours.' },
        { title: 'Maggots', text: 'They feed for three to seven days, then crawl toward a dry spot.' },
        { title: 'Pupae', text: 'They look like small brown barrels. The adult comes out after three days in warm weather, or up to four weeks later if it is cool.' },
        { title: 'Cluster flies are different', text: 'They lay eggs in soil, and their larvae live off earthworms. Adults come into your home in late summer to spend the winter.' },
      ],
      hidingPlaces: [
        'Cluster flies: attic, walls, closets and rooms you rarely use',
        'Cluster flies: upper floors on the south or west side',
        'House flies: brown bin, garbage can, unrinsed recycling',
        'House flies: dog droppings in the yard, wet compost',
        'Blow flies: a dead mouse or squirrel in the attic, a bird in the chimney',
      ],
      health: [
        'House flies walk on garbage and then on your food. They can carry bacteria such as Salmonella and E. coli. Cover dishes and wipe the counter before you cook.',
        'Health Canada says cluster flies are not usually a health hazard. They stain walls and curtains. The ones that die inside a wall can attract [larder beetles](pest/larder-beetles), which then wander through the house.',
      ],
      prevention: [
        { title: 'Seal the outside before mid-August', text: 'Caulk around windows, gaps in the siding and under the eaves. After that, cluster flies start looking for shelter.' },
        { title: 'Screen the soffit vents', text: 'Insect screening behind the vents blocks a common way into the attic and keeps the air moving.' },
        { title: 'Replace torn screens', text: 'A mesh of 14 to 16 strands per inch stops most flies.' },
        { title: 'Wash the bins', text: 'A bit of liquid at the bottom is enough for flies to lay eggs in. In summer, rinse the brown bin after each collection.' },
        { title: 'Leave the lawn alone', text: 'Killing earthworms to get rid of cluster flies harms the soil. Health Canada advises against it.' },
      ],
      extraSections: [
        {
          heading: 'Big slow flies in the middle of winter',
          blocks: [
            'They have been in your walls for months. In late summer, [cluster flies](pest/cluster-flies) sun themselves on south and west walls, then squeeze into any small opening when the sun goes down. A mild day or a heated wall wakes them, and light draws them to the window.',
            'They do not eat, lay eggs or breed inside the house, so the ones you see were already there in fall. Keep the vacuum handy, or put a trap made for these flies in the window.',
            'Do the caulking outside the following summer. [Boxelder bugs](pest/boxelder-bugs) use the same openings, so you will deal with two problems at once.',
          ],
        },
        {
          heading: 'Blue or green flies that show up all at once',
          blocks: [
            'Look for a dead animal. A [mouse](pest/mice) poisoned or trapped in a wall attracts these flies, which can complete their cycle in 10 to 20 days. A smell near a baseboard or the attic hatch helps you find it.',
            'Once the carcass is removed or dried out, the flies stop. If you cannot reach the spot, call us, because someone also has to find how the animal got in.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Why are there flies in my house in winter?',
          answer: 'They are probably cluster flies that were hibernating in your walls. They came in at the end of summer, and the warmth of a sunny day wakes them up. Your home is not dirty, and they do not lay eggs indoors.',
        },
        {
          question: 'How do I get rid of cluster flies?',
          answer: 'Use the vacuum now and caulking next summer. Insecticide makes sense only for a serious infestation. Check that the label has a Health Canada registration (PCP) number and lists flies.',
        },
        {
          question: 'Why do I suddenly have so many flies?',
          answer: 'Check their colour. Grey and fast means garbage or an open screen. Blue or green often means a dead animal. Big, slow and at the window means cluster flies waking up. Our guide to [big flies](guide/big-flies) compares them.',
        },
        {
          question: 'Do house flies bite?',
          answer: 'No. Their mouth works like a sponge and cannot pierce skin. If a fly bites you, it is another species.',
        },
        {
          question: 'Will cluster flies come back every fall?',
          answer: 'Yes, as long as the openings are there. A sunny wall near open ground attracts more of them. Caulk before mid-August, then vacuum up the few that got in anyway.',
        },
      ],
    },
  },
};

export default houseFlies;
