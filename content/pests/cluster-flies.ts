import type { Pest } from '../types';

const clusterFlies: Pest = {
  updated: '2026-12-25',
  related: ['guide/winter-insects', 'guide/big-flies', 'pest/house-flies', 'pest/larder-beetles', 'guide/pest-calendar'],
  sources: [
    { label: 'Santé Canada, mouches infestant les habitations', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/mouches-infestant-habitations.html' },
    { label: 'Colorado State University Extension, cluster flies and other winter flies', url: 'https://extension.colostate.edu/resource/cluster-flies-and-other-winter-flies/' },
    { label: 'Connecticut Agricultural Experiment Station, cluster fly (PDF)', url: 'https://portal.ct.gov/-/media/caes/documents/publications/fact_sheets/entomology/cluster_fly_pollenia.pdf' },
    { label: 'Penn State Extension, cluster flies', url: 'https://extension.psu.edu/cluster-flies' },
    { label: 'University of New Hampshire Extension, cluster flies', url: 'https://extension.unh.edu/resource/cluster-flies-fact-sheet' },
    { label: 'University of Maine Cooperative Extension, cluster flies', url: 'https://extension.umaine.edu/ipm/ipddl/publications/5010e/' },
  ],
  text: {
    fr: {
      title: "Mouche de grenier : comment s'en débarrasser en hiver",
      description: "De grosses mouches lentes à la fenêtre en janvier? Elles dorment dans le grenier ou les murs. Quoi faire aujourd'hui et quand sceller la maison.",
      heading: 'Mouches de grenier (pollénies) dans la maison',
      summary: "Les grosses mouches grises et lentes qui sortent aux fenêtres en hiver sont des mouches de grenier, ou pollénies. Elles sont entrées à la fin de l'été et ne se reproduisent pas chez vous. Passez l'aspirateur maintenant, puis faites sceller les façades au soleil avant la mi-août.",
      imageCaption: "Au repos, la mouche de grenier replie ses ailes l'une sur l'autre.",
      facts: [
        { label: 'Taille', value: '8 à 10 mm' },
        { label: 'Larves', value: 'Dans les vers de terre, dehors' },
        { label: 'Santé', value: 'Habituellement sans danger' },
        { label: 'À sceller', value: 'Avant la mi-août' },
      ],
      signs: [
        {
          title: 'Elle marche sur la vitre, au ralenti',
          text: "Quand il fait plus doux, elle sort de sa cachette et va vers la fenêtre, attirée par la lumière.",
        },
        {
          title: 'Des mouches mortes sur les rebords du haut',
          text: "Les étages supérieurs en reçoivent plus que le rez-de-chaussée. Regardez aussi au grenier et dans les placards.",
        },
        {
          title: 'Un attroupement sur le mur en septembre',
          text: "Elles se chauffent sur les façades sud et ouest, surtout si le revêtement est pâle. En fin de journée, elles cherchent une fente et entrent.",
        },
        {
          title: 'Une odeur sucrée et écœurante',
          text: "Un groupe dérangé sent mauvais. Elles laissent aussi des taches foncées sur les vitres, les murs et les rideaux.",
        },
      ],
      actNow: [
        "Passez l'aspirateur sur les mouches, puis sortez le sac dehors. Celles qui sont vivantes peuvent en ressortir.",
        "Regardez le dos d'une mouche immobile. Quatre rayures et des ailes écartées, c'est une [mouche domestique](pest/house-flies). Pas de rayures et des ailes qui se chevauchent, c'est une mouche de grenier.",
        "Notez la pièce, la fenêtre et l'orientation du mur. C'est par cette façade que le scellement devra commencer l'été prochain.",
        "Montez au grenier avec une lampe de poche par une journée ensoleillée. Si vous en voyez beaucoup et qu'il y a une fenêtre, ouvrez-la pour les laisser sortir.",
        "Bouchez avec du scellant les fentes par où elles arrivent dans la pièce, le long des plinthes et des moulures de fenêtre.",
      ],
      treatment: [
        "Quelques mouches par semaine ne demandent pas d'exterminateur, l'aspirateur suffit. En plein hiver, un technicien peut identifier l'insecte et trouver par où il arrive dans la pièce, mais il ne peut pas promettre de vider les murs. C'est le scellement de la façade, fait l'été, qui en réduit le nombre l'hiver suivant.",
        "Appelez-nous si vous en ramassez des dizaines chaque semaine ou si vous n'êtes pas certain de l'insecte. On identifie la mouche, on cherche les entrées sous l'avant-toit et autour des fenêtres, et on vous montre quoi fermer en premier. Le prix dépend de ce qu'on trouve, alors on le fixe après l'inspection, qui est gratuite.",
        "Pour une infestation grave, Santé Canada mentionne des insecticides appliqués à l'extérieur, autour des cadres de portes et de fenêtres. Ils s'appliquent à la fin de l'été ou au début de l'automne, juste avant que les mouches se rassemblent. Le produit doit porter un numéro d'homologation et nommer ces mouches sur l'étiquette.",
        "Des produits homologués existent aussi pour l'intérieur, y compris des poudres pour les vides des murs. [Penn State](https://extension.psu.edu/cluster-flies) les déconseille une fois les mouches installées dans les murs ou le grenier. Une poudre peut en tuer des milliers, mais les mouches mortes risquent de nourrir des [anthrènes](pest/carpet-beetles), qui passent ensuite aux lainages. Un insecticide vaporisé dans les fentes ne les empêche pas de sortir.",
        "Santé Canada mentionne aussi des pièges à poser dans la fenêtre, qui contiennent une poudre où les mouches s'enlisent. Trois idées déçoivent toutefois souvent :",
        {
          list: [
            "Le papier collant et les pièges à appât. Ces mouches n'y sont pas attirées, selon l'Université d'État du Colorado.",
            "Un insecticide sur la pelouse. Aucun essai n'a montré que ça marche, et les adultes volent sur plusieurs centaines de mètres.",
            "Le grand ménage de cuisine. La mouche de grenier ne vient ni pour les déchets ni pour la nourriture.",
          ],
        },
      ],
      identification: [
        "La mouche de grenier est gris foncé, avec un damier noir et argent sur le ventre et des poils dorés sur le dos. Les poils s'usent avec l'âge, alors fiez-vous aux ailes. Six espèces de pollénies vivent en Amérique du Nord, et des rapports canadiens des années 1950 les disaient déjà [courantes dans les maisons du Québec](https://www.cambridge.org/core/journals/canadian-entomologist/article/history-and-current-state-of-cluster-flies-diptera-polleniidae-pollenia-in-north-america-with-new-canadian-provincial-records/CDAB0533A58056C10ADE1E0AB0AEDF4A).",
        {
          table: {
            caption: 'Trois grosses mouches qui entrent dans les maisons',
            head: ['Mouche', 'Apparence', 'Comportement', 'Où grandissent ses larves'],
            rows: [
              ['Mouche de grenier', '8 à 10 mm, gris foncé, sans reflet', 'Lente, sort aux fenêtres les jours doux', 'Dans un ver de terre vivant'],
              ['[Mouche domestique](pest/house-flies)', '4 à 7 mm, grise, quatre rayures', 'Rapide, sur les comptoirs et la poubelle', 'Dans les déchets et le fumier'],
              ['Mouche à viande', 'Bleu, vert ou cuivre métallique', 'Bourdonne en volant, attirée par la lumière', 'Dans une carcasse ou des excréments'],
            ],
          },
        },
        "Une mouche métallique peut annoncer un animal mort dans un mur. Le guide sur les [grosses mouches](guide/big-flies) aide à trancher.",
      ],
      lifecycle: [
        { title: 'Œuf', text: "Au printemps, la femelle pond dans les fissures du sol, près des galeries de vers de terre. L'œuf éclot après environ trois jours." },
        { title: 'Larve', text: "Elle entre dans un ver et s'en nourrit de 13 à 22 jours. Le ver n'y survit pas." },
        { title: 'Pupe', text: 'Elle reste dans la terre de 11 à 14 jours, puis la mouche sort du sol.' },
        { title: 'Adulte', text: "Il faut de 27 à 39 jours de l'œuf à l'adulte. Au Connecticut, on compte habituellement quatre générations par année, et c'est la dernière qui passe l'hiver dans les bâtiments." },
      ],
      hidingPlaces: [
        "Grenier et entretoit, souvent sous l'isolant",
        "Vides des murs du côté sud ou ouest",
        'Placards et pièces inoccupées',
        'Derrière les plinthes et les moulures de fenêtre',
        "Autour des plafonniers, des prises et des ventilateurs",
        "Sous le revêtement et la bordure du toit",
      ],
      health: [
        "Selon Santé Canada, cette mouche ne pose habituellement pas de problème de santé. Elle ne pique pas et ne pond pas sur votre nourriture. Elle tache les murs et sent mauvais quand on l'écrase.",
        "Les mouches qui meurent dans un mur peuvent attirer des [dermestes du lard](pest/larder-beetles). Ces petits coléoptères mangent les insectes morts, puis passent dans les autres pièces.",
      ],
      prevention: [
        { title: 'Commencez par le haut', text: "Calfeutrez sous la bordure du toit, derrière la cheminée et autour des fenêtres de l'étage. C'est là qu'elles se rassemblent le plus." },
        { title: 'Grillagez les évents', text: "Posez une moustiquaire derrière les évents de soffite et de grenier. L'air doit continuer de passer, alors ne les bouchez pas." },
        { title: 'Prenez le bon scellant', text: "Penn State recommande un scellant de silicone ou de silicone et latex autour des fenêtres, des portes et des tuyaux." },
        { title: 'Laissez les vers de terre tranquilles', text: "Ils aèrent la pelouse et enrichissent le sol. Santé Canada demande de ne pas s'en prendre à eux pour éliminer les mouches." },
      ],
      extraSections: [
        {
          heading: 'Pourquoi votre maison et pas celle du voisin',
          blocks: [
            "Santé Canada en observe plus dans les maisons entourées de grandes pelouses ou qui donnent sur un parc. Un bâtiment pâle, en plein soleil ou au sommet d'une butte les attire davantage, et de grands arbres autour en réduisent le nombre, selon la station de recherche agricole du Connecticut.",
            "Les mêmes bâtiments servent souvent d'année en année. Le nombre de mouches varie quand même : l'[Université d'État de l'Iowa](https://yardandgarden.extension.iastate.edu/article/1997/2-28-1997/atticflies.html) en signale plus après un été pluvieux.",
          ],
        },
        {
          heading: 'Le calendrier de la mouche de grenier',
          blocks: [
            {
              table: {
                caption: 'Que faire selon la période',
                head: ['Période', 'Ce que fait la mouche', 'Ce que vous faites'],
                rows: [
                  ['De novembre à février', "Elle dort et sort les jours doux ou quand le chauffage la réveille", "Aspirateur, et noter les pièces touchées"],
                  ['Mars et avril', 'Elle cherche à sortir pour pondre dehors', "Ouvrir la fenêtre du grenier au soleil, ramasser les mortes"],
                  ['De mai à juillet', 'Les larves grandissent dans les vers de terre', 'Calfeutrer et poser les grillages'],
                  ['Mi-août', 'Les premières cherchent un abri', 'Finir les travaux'],
                  ['Septembre et octobre', "La plupart entrent, surtout en septembre", "Surveiller les façades sud et ouest en fin d'après-midi"],
                ],
              },
            },
            "Ces périodes viennent de Santé Canada et d'universités américaines, et on n'a pas trouvé de relevé propre à Montréal. Notre guide sur les [insectes d'hiver](guide/winter-insects) donne la liste des travaux de scellement et ce que peut faire un locataire.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les mouches de grenier pondent dans la maison?',
          answer: "Non. Leurs larves ont besoin d'un ver de terre vivant, alors elles ne peuvent pas grandir dans votre grenier ni dans la cuisine. Celles que vous voyez en hiver sont entrées à la fin de l'été ou à l'automne.",
        },
        {
          question: 'Pourquoi en sort-il encore alors que les fenêtres sont fermées?',
          answer: "Elles sont déjà dans les murs. Elles passent par une prise, un plafonnier, une plinthe ou le contour d'une fenêtre pour rejoindre la lumière. Bouchez ces petites fentes de l'intérieur et il en sortira moins.",
        },
        {
          question: 'Combien de temps vivent-elles dans le salon?',
          answer: "Celles qui aboutissent dans une pièce chauffée meurent en général en deux semaines environ, selon l'[Université d'État du Colorado](https://extension.colostate.edu/resource/flies-in-the-home/). Celles qui restent au frais dans le mur dorment des mois, et la plupart ressortent au début du printemps.",
        },
        {
          question: 'Je suis locataire. Qui doit sceller la façade?',
          answer: "Parlez-en au propriétaire, puisque les travaux touchent l'enveloppe du bâtiment. Envoyez-lui une photo dès maintenant. Notre guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) explique comment faire un avis écrit.",
        },
      ],
    },
    en: {
      title: 'Cluster flies in the house: why they show up in winter',
      description: 'Big, slow flies at the window in January are usually cluster flies sleeping in the attic or walls. What to do today, and when to seal the house.',
      heading: 'Cluster flies (attic flies) in your home',
      summary: 'The big, slow grey flies that turn up at windows in winter are cluster flies, also called attic flies. They got in at the end of summer and do not breed indoors. Vacuum them up now, then have the sunny walls sealed before mid-August.',
      imageCaption: 'At rest, a cluster fly folds its wings one over the other.',
      facts: [
        { label: 'Size', value: '8 to 10 mm' },
        { label: 'Larvae', value: 'In earthworms, outdoors' },
        { label: 'Health', value: 'Not usually a hazard' },
        { label: 'Seal by', value: 'Mid-August' },
      ],
      signs: [
        {
          title: 'It walks across the glass in slow motion',
          text: 'On a milder day it leaves its hiding place and heads for the window, drawn by the light.',
        },
        {
          title: 'Dead flies on upstairs windowsills',
          text: 'Upper floors get more of them than the ground floor. Check the attic and the closets too.',
        },
        {
          title: 'A crowd on the wall in September',
          text: 'They warm up on south and west walls, more so if the siding is pale. Late in the day they look for a gap and go in.',
        },
        {
          title: 'A sickly, sweet smell',
          text: 'A disturbed cluster smells bad. The flies also leave dark spots on windows, walls and curtains.',
        },
      ],
      actNow: [
        'Vacuum up the flies, then take the bag outside. Any that are still alive can crawl back out.',
        'Look at the back of one that is sitting still. Four stripes and wings held apart mean a [house fly](pest/house-flies). No stripes and overlapping wings mean a cluster fly.',
        'Write down the room, the window and which way the wall faces. Sealing should start on that side next summer.',
        'Take a flashlight up to the attic on a sunny day. If you see a lot of them and there is a window, open it and let them out.',
        'Caulk the gaps they use to get into the room, along baseboards and window trim.',
      ],
      treatment: [
        'A few flies a week do not call for an exterminator, because a vacuum does the job. In midwinter, a technician can identify the insect and find where it gets into the room, but cannot promise to empty the walls. Sealing the outside in summer is what cuts the numbers the following winter.',
        'Call us if you are picking up dozens every week, or if you are not sure what the insect is. We identify the fly, look for openings under the eaves and around the windows, and show you what to close first. The price depends on what we find, so we set it after the inspection, which is free.',
        'For a severe infestation, Health Canada mentions insecticides applied outdoors around door and window frames. They go on in late summer or early fall, just before the flies gather. The product needs a registration number, and its label has to name these flies.',
        'Registered products exist for indoor use too, including dusts for wall cavities. [Penn State](https://extension.psu.edu/cluster-flies) advises against them once the flies are in the walls or attic. A dust can kill thousands, but the dead flies may feed [carpet beetles](pest/carpet-beetles), which then move on to woollens. Insecticide sprayed into the cracks does not stop them from coming out.',
        'Health Canada also mentions traps that go in the window and hold a powder the flies sink into. Three ideas do tend to disappoint:',
        {
          list: [
            'Sticky paper and bait traps. Colorado State University says these flies are not attracted to them.',
            'Insecticide on the lawn. No trial has shown that it works, and the adults fly several hundred metres.',
            'A deep clean of the kitchen. Cluster flies do not come for garbage or food.',
          ],
        },
      ],
      identification: [
        'A cluster fly is dark grey, with a black and silver checkerboard on the belly and golden hairs on its back. The hairs wear off with age, so go by the wings. Six species live in North America, and Canadian reports from the 1950s already called them [a common household pest in Quebec](https://www.cambridge.org/core/journals/canadian-entomologist/article/history-and-current-state-of-cluster-flies-diptera-polleniidae-pollenia-in-north-america-with-new-canadian-provincial-records/CDAB0533A58056C10ADE1E0AB0AEDF4A).',
        {
          table: {
            caption: 'Three large flies that get into houses',
            head: ['Fly', 'Appearance', 'Behaviour', 'Where its larvae grow'],
            rows: [
              ['Cluster fly', '8 to 10 mm, dark grey, no shine', 'Slow, comes to windows on mild days', 'Inside a living earthworm'],
              ['[House fly](pest/house-flies)', '4 to 7 mm, grey, four stripes', 'Fast, on counters and garbage', 'In garbage and manure'],
              ['Blow fly', 'Metallic blue, green or copper', 'Buzzes as it flies, drawn to light', 'In a carcass or droppings'],
            ],
          },
        },
        'A metallic fly can be a sign of a dead animal in a wall. The guide to [big flies](guide/big-flies) helps you decide.',
      ],
      lifecycle: [
        { title: 'Egg', text: 'In spring the female lays in cracks in the soil, near earthworm burrows. The egg hatches in about three days.' },
        { title: 'Larva', text: 'It enters a worm and feeds on it for 13 to 22 days. The worm does not survive.' },
        { title: 'Pupa', text: 'It stays in the ground for 11 to 14 days, then the fly comes up out of the soil.' },
        { title: 'Adult', text: 'Egg to adult takes 27 to 39 days. Connecticut usually sees four generations a year, and the last one spends the winter in buildings.' },
      ],
      hidingPlaces: [
        'Attic and roof space, often under the insulation',
        'Wall cavities on the south or west side',
        'Closets and empty rooms',
        'Behind baseboards and window trim',
        'Around ceiling lights, outlets and exhaust fans',
        'Under siding and roof edges',
      ],
      health: [
        'Health Canada says this fly is not usually a health hazard. It does not bite, and it does not lay eggs on your food. It does stain walls and smell bad when you crush it.',
        'Flies that die inside a wall can attract [larder beetles](pest/larder-beetles). These small beetles eat the dead insects, then move into other rooms.',
      ],
      prevention: [
        { title: 'Start at the top', text: 'Caulk under the roof edge, behind the chimney and around upstairs windows. That is where most of them gather.' },
        { title: 'Screen the vents', text: 'Fit insect screen behind soffit and attic vents. Air still has to get through, so do not block them.' },
        { title: 'Use the right caulk', text: 'Penn State recommends silicone or silicone-latex caulk around windows, doors and pipes.' },
        { title: 'Leave the earthworms alone', text: 'They aerate the lawn and enrich the soil. Health Canada asks people not to go after them to get rid of the flies.' },
      ],
      extraSections: [
        {
          heading: 'Why your house and not the one next door',
          blocks: [
            'Health Canada sees more of them in houses with large lawns around them or a park behind. A pale building in full sun or on top of a rise draws more flies, and tall trees around it keep numbers down, according to the Connecticut Agricultural Experiment Station.',
            'The same buildings tend to be used year after year. The number of flies still varies, and [Iowa State University](https://yardandgarden.extension.iastate.edu/article/1997/2-28-1997/atticflies.html) reports more after a wet summer.',
          ],
        },
        {
          heading: 'The cluster fly calendar',
          blocks: [
            {
              table: {
                caption: 'What to do and when',
                head: ['Period', 'What the fly is doing', 'What you do'],
                rows: [
                  ['November to February', 'Sleeping, and coming out on mild days or when the heating wakes it', 'Vacuum, and note which rooms are affected'],
                  ['March and April', 'Trying to get out and lay eggs outdoors', 'Open the attic window on sunny days, pick up the dead ones'],
                  ['May to July', 'Larvae are growing inside earthworms', 'Caulk and install screens'],
                  ['Mid-August', 'The first ones look for shelter', 'Finish the work'],
                  ['September and October', 'Most go in, mainly in September', 'Watch the south and west walls in late afternoon'],
                ],
              },
            },
            'These periods come from Health Canada and American universities, and we found no records specific to Montreal. Our guide to [winter insects](guide/winter-insects) has the full sealing list and what a tenant can do.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do cluster flies lay eggs in the house?',
          answer: 'No. Their larvae need a living earthworm, so they cannot grow in your attic or kitchen. The ones you see in winter came in from outside in late summer or fall.',
        },
        {
          question: 'Why do more keep coming when the windows are shut?',
          answer: 'They are already in the walls. They come through an outlet, a ceiling light, a baseboard or a window frame to reach the light. Close those small gaps from the inside and fewer will come out.',
        },
        {
          question: 'How long do they live in the living room?',
          answer: 'The ones that end up in a heated room usually die within about two weeks, according to [Colorado State University](https://extension.colostate.edu/resource/flies-in-the-home/). Those that stay cool inside the wall sleep for months, and most leave in early spring.',
        },
        {
          question: 'I rent. Who has to seal the outside wall?',
          answer: 'Talk to your landlord, since the work is on the outside of the building. Send a photo now. Our guide on [who pays the exterminator](guide/who-pays-exterminator) explains how to give written notice.',
        },
      ],
    },
  },
};

export default clusterFlies;
