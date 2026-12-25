import type { Guide } from '../types';

const bugsByColour: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'ladybugs',
  related: ['guide/small-bugs', 'guide/bed-bug-look-alikes', 'guide/winter-insects', 'guide/bugs-in-basement', 'guide/bugs-in-kitchen'],
  sources: [
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: 'Commission canadienne des grains, huit insectes nuisibles', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/huit-insectes.html' },
    { label: "Agence canadienne d'inspection des aliments, longicorne asiatique", url: 'https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/insectes/longicorne-asiatique/fiches-dinformation' },
    { label: 'Penn State Extension, Multicolored Asian Lady Beetle', url: 'https://extension.psu.edu/multicolored-asian-lady-beetle' },
    { label: 'Penn State Extension, Western Conifer Seed Bug', url: 'https://extension.psu.edu/western-conifer-seed-bug' },
    { label: 'University of Maryland Extension, Flies Indoors', url: 'https://extension.umd.edu/resource/flies-indoors' },
  ],
  text: {
    fr: {
      title: 'Bibitte noire, brune ou rouge : laquelle est-ce',
      description: 'Des tableaux par couleur, du plus petit au plus gros : insectes noirs, bruns, rouges, gris, blancs, verts ou rayés, avec leur taille et où on les trouve.',
      cardText: 'Partez de la couleur, vérifiez la taille et la pièce, puis ouvrez la bonne page.',
      heading: 'Reconnaître un insecte de maison par sa couleur',
      summary: "Trouvez la couleur, puis la taille, puis la pièce. Un insecte noir à lignes rouges au mur est une punaise de l'érable, un brun pâle à deux lignes foncées dans la cuisine est une coquerelle, et un argenté dans le bain est un poisson d'argent. La couleur seule peut tromper.",
      sections: [
        {
          heading: 'Insectes noirs',
          blocks: [
            {
              table: {
                caption: 'Insectes noirs ou presque noirs, du plus petit au plus gros',
                head: ['Insecte', 'Taille', 'Signe et endroit'],
                rows: [
                  ['[Mouche de terreau](pest/fungus-gnats)', '3 mm', 'Frêle, vole mollement près des plantes'],
                  ['[Phoride](pest/phorid-flies)', '3 mm', 'Dos bossu, court. Poubelle, drain'],
                  ['[Fourmi de pavé](pest/pavement-ants)', '2,5 à 4 mm', "Sable fin près d'une fissure"],
                  ['[Attagène](pest/carpet-beetles)', "Jusqu'à 5 mm", 'Ovale et luisant. Fenêtre, lainages'],
                  ['[Charançon de jardin](pest/weevils)', '5 à 13 mm', "Museau court. Planchers et murs, l'été"],
                  ['[Fourmi charpentière](pest/carpenter-ants)', '6 à 16 mm', 'Grosse fourmi. Cuisine, bois humide'],
                  ['[Dermeste du lard](pest/larder-beetles)', '7 à 9 mm', 'Bande pâle sur le dos. Moulée, garde-manger'],
                  ['[Carabe](pest/ground-beetles)', 'Souvent 10 à 15 mm', 'Ligne droite au milieu du dos. Sous-sol'],
                  ['[Ténébrion meunier](pest/mealworms)', '12 à 18 mm', "Luisant. Graines d'oiseaux, moulée humide"],
                  ["[Grillon d'automne](pest/crickets)", '15 à 24 mm', 'Saute et chante. Étages du bas'],
                  ['[Longicorne](pest/longhorn-beetles)', '18 à 35 mm', 'Antennes très longues. Bois de chauffage'],
                  ['[Coquerelle orientale](guide/identify-cockroaches)', '25 à 32 mm', 'Plate, tête cachée. Drain de plancher, sous-sol'],
                ],
              },
            },
            "Gardez dans un pot tout gros coléoptère noir luisant à taches blanches bien nettes. C'est l'allure du longicorne asiatique, que l'[Agence canadienne d'inspection des aliments](https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/insectes/longicorne-asiatique/fiches-dinformation) demande de signaler.",
          ],
        },
        {
          heading: 'Insectes bruns',
          blocks: [
            {
              table: {
                caption: 'Insectes bruns, du plus petit au plus gros',
                head: ['Insecte', 'Taille', 'Signe et endroit'],
                rows: [
                  ['[Puce](pest/fleas)', '1 à 4 mm', 'Saute. Tapis, chat ou chien'],
                  ['[Tique](pest/ticks)', '1 à 5 mm', "Huit pattes chez l'adulte. Peau, vêtements, animal"],
                  ['[Fourmi odorante](pest/odorous-house-ants)', '2,4 à 3,3 mm', 'Sent mauvais une fois écrasée. Cuisine, salle de bain'],
                  ['[Mouche à fruits](pest/fruit-flies)', '3 mm', 'Souvent aux yeux rouges. Fruits, recyclage'],
                  ['[Charançon](pest/weevils)', '2 à 4 mm', 'Long museau. Riz et autres grains'],
                  ['[Tribolium](pest/flour-beetles) ou autre [coléoptère du garde-manger](pest/pantry-beetles)', '2 à 4 mm', 'Pas de museau. Farine, épices, noix'],
                  ['[Lycte](pest/powderpost-beetles)', '3 à 6 mm', 'Trous ronds et poudre fine dans le bois franc'],
                  ['[Punaise de lit](pest/bed-bugs)', '4 à 7 mm', 'Plate, ovale, sans ailes. Matelas, divan'],
                  ['[Coquerelle germanique](pest/cockroaches)', '13 à 16 mm', 'Deux lignes foncées derrière la tête. Cuisine, salle de bain'],
                  ['[Perce-oreille](pest/earwigs)', '15 à 20 mm', 'Deux pinces au bout. Sous-sol, en juin et juillet'],
                  ['[Punaise des cônes](pest/conifer-seed-bugs)', '16 à 19 mm', "Pattes arrière en forme de feuille. Fenêtres, l'automne"],
                  ['[Grillon des caves](pest/crickets)', '13 à 33 mm', 'Bossu, sans ailes, saute. Sous-sol humide'],
                  ['[Mille-pattes](pest/millipedes)', 'Environ 25 mm', "Rond, s'enroule. Sous-sol"],
                  ['[Coquerelle américaine](guide/identify-cockroaches)', '38 à 50 mm', 'Brun rougeâtre. Sous-sol chaud, tuyaux'],
                ],
              },
            },
            "Si le vôtre était près du lit, comparez-le avec les [sosies de la punaise de lit](guide/bed-bug-look-alikes). S'il se sauve la nuit dans la cuisine, posez un piège collant le soir même.",
          ],
        },
        {
          heading: 'Insectes rouges ou orange',
          blocks: [
            {
              table: {
                caption: 'Insectes et acariens rouges ou orange, du plus petit au plus gros',
                head: ['Insecte', 'Taille', 'Signe et endroit'],
                rows: [
                  ["[Acarien d'oiseaux](pest/bird-mites)", 'Un point dans un texte', "Rouge après un repas. Près d'un nid d'oiseau"],
                  ['[Acarien du trèfle](pest/clover-mites)', 'Environ 0,75 mm', 'Point rouge qui marche. Fenêtre au soleil, au printemps'],
                  ['[Fourmi pharaon](pest/pharaoh-ants)', '1,5 à 2 mm', 'Jaune à rougeâtre, en file. Cuisine, tuyaux chauds'],
                  ['[Fourmi rouge](guide/red-ants)', '4 à 5 mm', 'Pique. Jardin, sol humide'],
                  ['[Punaise de lit](pest/bed-bugs) qui vient de manger', '4 à 7 mm', 'Allongée, rouge foncé. Lit, divan'],
                  ['[Coccinelle asiatique](pest/ladybugs)', '6 à 10 mm', "Un M derrière la tête. Murs et fenêtres, l'automne"],
                  ["[Punaise de l'érable](pest/boxelder-bugs)", 'Environ 13 mm', 'Noire à lignes rouges. Mur au soleil, fenêtres'],
                ],
              },
            },
            "N'écrasez ni les coccinelles ni les acariens du trèfle sur un mur ou un rideau, parce que les deux tachent. Prenez l'aspirateur.",
          ],
        },
        {
          heading: 'Insectes gris, blancs ou pâles',
          blocks: [
            {
              table: {
                caption: 'Insectes gris ou argentés',
                head: ['Insecte', 'Taille', 'Signe et endroit'],
                rows: [
                  ['[Collembole](pest/springtails)', '1 à 2 mm', 'Saute, parfois noir ou blanchâtre. Lavabo, bain, sous-sol'],
                  ['[Mouche de drain](pest/drain-flies)', '3 à 5 mm', 'Poilue comme un petit papillon. Salle de bain'],
                  ['[Mouche domestique](pest/house-flies)', '4 à 7 mm', "Quatre rayures sur le dos. Cuisine, l'été"],
                  ['[Mouche de grenier](pest/cluster-flies)', '8 à 10 mm', "Lente. Fenêtres, l'hiver"],
                  ["[Poisson d'argent](pest/silverfish)", '10 à 15 mm', 'Trois filaments au bout. Bain, sous-sol, papiers'],
                  ['[Cloporte](pest/woodlice)', 'Moins de 20 mm', 'Ovale, en plaques. Sous-sol humide'],
                ],
              },
            },
            {
              table: {
                caption: 'Insectes et araignées blancs, beiges ou pâles',
                head: ['Insecte', 'Taille', 'Signe et endroit'],
                rows: [
                  ['[Psoque](pest/booklice)', '1 à 2 mm', 'Beige à presque transparent. Livres, murs humides, farine'],
                  ['Jeune [punaise de lit](pest/bed-bugs)', 'Environ 1,5 mm', 'Plate. Coutures du matelas'],
                  ["Jeune [poisson d'argent](pest/silverfish)", 'Environ 2 mm', "Même forme que l'adulte. Salle de bain, sous-sol"],
                  ['[Mite de vêtements](pest/clothes-moths)', '6 à 8 mm', 'Papillon doré uni. Garde-robe, lainages'],
                  ['[Araignée de cave](pest/spiders)', '7 à 8 mm, sans les pattes', 'Pattes très longues et fines. Coins du sous-sol'],
                  ['[Termite](pest/termites)', '5 à 15 mm', 'Caché dans le bois ou le sol. Présence non confirmée à Montréal'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Insectes verts, rayés ou tachetés',
          blocks: [
            {
              table: {
                caption: 'Insectes verts',
                head: ['Insecte', 'Taille', 'Signe et endroit'],
                rows: [
                  ['[Mouche verte](guide/big-flies)', "Celle d'une mouche domestique", 'Vert métallique. Fenêtre, poubelle, animal mort'],
                  ['[Scarabée japonais](guide/japanese-beetles)', 'Environ 10 mm', "Ailes cuivrées. Rosiers et vignes, l'été"],
                  ['[Punaise verte](pest/stink-bugs)', 'Environ 15 mm', 'En forme de bouclier. Plantes, surtout dehors'],
                ],
              },
            },
            {
              table: {
                caption: 'Insectes rayés, marbrés ou tachetés',
                head: ['Insecte', 'Taille', 'Signe et endroit'],
                rows: [
                  ['[Anthrène](pest/carpet-beetles)', '2,5 mm', 'Rond, moucheté de noir, de blanc et de jaune foncé. Fenêtre'],
                  ['[Mite alimentaire](pest/pantry-moths)', '8 à 10 mm', 'Ailes grises à bout brun cuivré. Garde-manger'],
                  ["Thermobie, cousine du [poisson d'argent](pest/silverfish)", 'Environ 12 mm', 'Mouchetée de gris ou de brun. Fournaise, four'],
                  ['[Punaise marbrée](pest/stink-bugs)', '12 à 17 mm', "Bandes pâles sur les antennes. Fenêtres, l'automne"],
                  ['[Guêpe](pest/wasps)', '10 à 25 mm', "Jaune et noire. Jardin, dessous d'un toit"],
                  ['[Guêpe à taches blanches](pest/hornets)', '13 à 20 mm', 'Noire et blanche. Gros nid de papier gris'],
                  ['[Scutigère](pest/centipedes)', '25 à 50 mm, sans les pattes', 'Longues pattes rayées. Sous-sol, salle de bain'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Quand la couleur trompe',
          blocks: [
            {
              list: [
                'Une punaise de lit est pâle à la naissance, brune une fois adulte et rouge foncé après un repas.',
                'Les jeunes coquerelles germaniques sont plus foncées que les adultes.',
                'Certaines coccinelles asiatiques sont noires avec des taches rouge orangé.',
                'Des fourmis charpentières peuvent être en partie rouges.',
              ],
            },
            "Une pièce de 10 cents mesure 18 mm. Placez l'insecte à côté, prenez une photo de près et [envoyez-la-nous](whatsapp) avec le nom de la pièce où vous l'avez trouvé.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Quel insecte de maison ressemble à un point rouge?',
          answer: "Au printemps, sur le bord d'une fenêtre ensoleillée, c'est probablement un [acarien du trèfle](pest/clover-mites). Il ne pique pas. Si vous avez aussi des piqûres et qu'un oiseau a niché près de la fenêtre, lisez la page sur les [acariens d'oiseaux](pest/bird-mites).",
        },
        {
          question: 'Quelle est cette grosse bibitte brune qui vole?',
          answer: "Dans la maison à l'automne, pensez à la [punaise des cônes](pest/conifer-seed-bugs), qui bourdonne en volant. Dehors, un gros coléoptère brun rougeâtre peut être un hanneton. La page des [carabes](pest/ground-beetles) le compare avec d'autres.",
        },
        {
          question: 'De petits insectes blancs qui ressemblent à de la poussière?',
          answer: "S'ils marchent sur un livre, un mur ou dans la farine, ce sont probablement des [psoques](pest/booklice). Ils mangent de la moisissure, alors asséchez la pièce. S'ils sautent, ce sont des [collemboles](pest/springtails).",
        },
        {
          question: 'Un insecte brun avec deux lignes sur le dos?',
          answer: "Regardez juste derrière la tête. Deux lignes foncées parallèles sur un insecte brun pâle de 13 à 16 mm, c'est la [coquerelle germanique](pest/cockroaches). Une seule suffit pour agir. Suivez le guide pour [s'en débarrasser](guide/get-rid-of-cockroaches).",
        },
      ],
    },
    en: {
      title: 'Black, brown or red bug in the house: which is it',
      description: 'Tables by colour, smallest to largest: black, brown, red, grey, white, green and striped bugs found in Montreal homes, with their size and where you see them.',
      cardText: 'Start with the colour, check the size and the room, then open the right page.',
      heading: 'Identify a house bug by its colour',
      summary: 'Find the colour, then the size, then the room. A black bug with red lines on a wall is a boxelder bug, a light brown one with two dark stripes in the kitchen is a cockroach, and a silver one in the tub is a silverfish. Colour alone can mislead you.',
      sections: [
        {
          heading: 'Black bugs',
          blocks: [
            {
              table: {
                caption: 'Black or nearly black insects, smallest to largest',
                head: ['Insect', 'Size', 'Sign and place'],
                rows: [
                  ['[Fungus gnat](pest/fungus-gnats)', '3 mm', 'Thin, weak flyer near plants'],
                  ['[Phorid fly](pest/phorid-flies)', '3 mm', 'Humped back, runs. Garbage, drains'],
                  ['[Pavement ant](pest/pavement-ants)', '2.5 to 4 mm', 'Fine sand by a crack'],
                  ['[Black carpet beetle](pest/carpet-beetles)', 'Up to 5 mm', 'Oval and shiny. Window, wool'],
                  ['[Garden weevil](pest/weevils)', '5 to 13 mm', 'Short snout. Floors and walls in summer'],
                  ['[Carpenter ant](pest/carpenter-ants)', '6 to 16 mm', 'Big ant. Kitchen, damp wood'],
                  ['[Larder beetle](pest/larder-beetles)', '7 to 9 mm', 'Pale band on the back. Pet food, pantry'],
                  ['[Ground beetle](pest/ground-beetles)', 'Often 10 to 15 mm', 'Straight line down the back. Basement'],
                  ['[Mealworm beetle](pest/mealworms)', '12 to 18 mm', 'Shiny. Birdseed, damp animal feed'],
                  ['[Fall field cricket](pest/crickets)', '15 to 24 mm', 'Jumps and chirps. Lower floors'],
                  ['[Longhorn beetle](pest/longhorn-beetles)', '18 to 35 mm', 'Very long antennae. Firewood'],
                  ['[Oriental cockroach](guide/identify-cockroaches)', '25 to 32 mm', 'Flat, hidden head. Floor drain, basement'],
                ],
              },
            },
            'If you find a big shiny black beetle with crisp white spots, keep it in a jar. The Asian longhorned beetle looks like that, and the [Canadian Food Inspection Agency](https://inspection.canada.ca/en/plant-health/invasive-pests-and-plants/insects/asian-longhorned-beetle/fact-sheet) asks people to report it.',
          ],
        },
        {
          heading: 'Brown bugs',
          blocks: [
            {
              table: {
                caption: 'Brown insects, smallest to largest',
                head: ['Insect', 'Size', 'Sign and place'],
                rows: [
                  ['[Flea](pest/fleas)', '1 to 4 mm', 'Jumps. Carpet, cat or dog'],
                  ['[Tick](pest/ticks)', '1 to 5 mm', 'Eight legs as an adult. Skin, clothes, pet'],
                  ['[Odorous house ant](pest/odorous-house-ants)', '2.4 to 3.3 mm', 'Smells bad when crushed. Kitchen, bathroom'],
                  ['[Fruit fly](pest/fruit-flies)', '3 mm', 'Often with red eyes. Fruit, recycling'],
                  ['[Weevil](pest/weevils)', '2 to 4 mm', 'Long snout. Rice and other grains'],
                  ['[Flour beetle](pest/flour-beetles) or other [pantry beetle](pest/pantry-beetles)', '2 to 4 mm', 'No snout. Flour, spices, nuts'],
                  ['[Powderpost beetle](pest/powderpost-beetles)', '3 to 6 mm', 'Round holes and fine powder in hardwood'],
                  ['[Bed bug](pest/bed-bugs)', '4 to 7 mm', 'Flat, oval, no wings. Mattress, couch'],
                  ['[German cockroach](pest/cockroaches)', '13 to 16 mm', 'Two dark stripes behind the head. Kitchen, bathroom'],
                  ['[Earwig](pest/earwigs)', '15 to 20 mm', 'Two pincers at the end. Basement in June and July'],
                  ['[Conifer seed bug](pest/conifer-seed-bugs)', '16 to 19 mm', 'Leaf-shaped back legs. Windows in fall'],
                  ['[Camel cricket](pest/crickets)', '13 to 33 mm', 'Humpbacked, no wings, jumps. Damp basement'],
                  ['[Millipede](pest/millipedes)', 'About 25 mm', 'Round, curls up. Basement'],
                  ['[American cockroach](guide/identify-cockroaches)', '38 to 50 mm', 'Reddish brown. Warm basement, pipes'],
                ],
              },
            },
            'If yours was near the bed, compare it with the [bed bug look-alikes](guide/bed-bug-look-alikes). If it runs away at night in the kitchen, put down a sticky trap that same evening.',
          ],
        },
        {
          heading: 'Red or orange bugs',
          blocks: [
            {
              table: {
                caption: 'Red or orange insects and mites, smallest to largest',
                head: ['Insect', 'Size', 'Sign and place'],
                rows: [
                  ['[Bird mite](pest/bird-mites)', 'A period on a page', "Red after a meal. Near a bird's nest"],
                  ['[Clover mite](pest/clover-mites)', 'About 0.75 mm', 'Red dot that walks. Sunny window in spring'],
                  ['[Pharaoh ant](pest/pharaoh-ants)', '1.5 to 2 mm', 'Yellow to reddish, in a line. Kitchen, hot pipes'],
                  ['[European fire ant](guide/red-ants)', '4 to 5 mm', 'Stings. Garden, damp soil'],
                  ['[Bed bug](pest/bed-bugs) that has just fed', '4 to 7 mm', 'Stretched out, dark red. Bed, couch'],
                  ['[Asian ladybug](pest/ladybugs)', '6 to 10 mm', 'An M behind the head. Walls and windows in fall'],
                  ['[Boxelder bug](pest/boxelder-bugs)', 'About 13 mm', 'Black with red lines. Sunny wall, windows'],
                ],
              },
            },
            'Do not crush ladybugs or clover mites on a wall or curtain, because both leave a stain. Use the vacuum.',
          ],
        },
        {
          heading: 'Grey, white or pale bugs',
          blocks: [
            {
              table: {
                caption: 'Grey or silver insects',
                head: ['Insect', 'Size', 'Sign and place'],
                rows: [
                  ['[Springtail](pest/springtails)', '1 to 2 mm', 'Jumps, sometimes black or whitish. Sink, tub, basement'],
                  ['[Drain fly](pest/drain-flies)', '3 to 5 mm', 'Fuzzy like a tiny moth. Bathroom'],
                  ['[House fly](pest/house-flies)', '4 to 7 mm', 'Four stripes on the back. Kitchen in summer'],
                  ['[Cluster fly](pest/cluster-flies)', '8 to 10 mm', 'Slow. Windows in winter'],
                  ['[Silverfish](pest/silverfish)', '10 to 15 mm', 'Three bristles at the tail. Tub, basement, paper'],
                  ['[Woodlouse](pest/woodlice)', 'Under 20 mm', 'Oval, in plates. Damp basement'],
                ],
              },
            },
            {
              table: {
                caption: 'White, tan or pale insects and spiders',
                head: ['Insect', 'Size', 'Sign and place'],
                rows: [
                  ['[Booklouse](pest/booklice)', '1 to 2 mm', 'Tan to nearly clear. Books, damp walls, flour'],
                  ['Young [bed bug](pest/bed-bugs)', 'About 1.5 mm', 'Flat. Mattress seams'],
                  ['Young [silverfish](pest/silverfish)', 'About 2 mm', 'Same shape as the adult. Bathroom, basement'],
                  ['[Clothes moth](pest/clothes-moths)', '6 to 8 mm', 'Plain gold moth. Closet, wool'],
                  ['[Cellar spider](pest/spiders)', '7 to 8 mm, without the legs', 'Very long, thin legs. Basement corners'],
                  ['[Termite](pest/termites)', '5 to 15 mm', 'Hidden in wood or soil. Not confirmed in Montreal'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Green, striped or spotted bugs',
          blocks: [
            {
              table: {
                caption: 'Green insects',
                head: ['Insect', 'Size', 'Sign and place'],
                rows: [
                  ['[Green bottle fly](guide/big-flies)', 'Same as a house fly', 'Metallic green. Window, garbage, dead animal'],
                  ['[Japanese beetle](guide/japanese-beetles)', 'About 10 mm', 'Coppery wings. Roses and vines in summer'],
                  ['[Green stink bug](pest/stink-bugs)', 'About 15 mm', 'Shield-shaped. Plants, mostly outdoors'],
                ],
              },
            },
            {
              table: {
                caption: 'Striped, mottled or spotted insects',
                head: ['Insect', 'Size', 'Sign and place'],
                rows: [
                  ['[Carpet beetle](pest/carpet-beetles)', '2.5 mm', 'Round, speckled black, white and dark yellow. Window'],
                  ['[Pantry moth](pest/pantry-moths)', '8 to 10 mm', 'Grey wings with coppery-brown tips. Pantry'],
                  ['Firebrat, a cousin of the [silverfish](pest/silverfish)', 'About 12 mm', 'Mottled grey or brown. Furnace, oven'],
                  ['[Brown marmorated stink bug](pest/stink-bugs)', '12 to 17 mm', 'Pale bands on the antennae. Windows in fall'],
                  ['[Wasp](pest/wasps)', '10 to 25 mm', 'Yellow and black. Yard, under a roof edge'],
                  ['[Bald-faced hornet](pest/hornets)', '13 to 20 mm', 'Black and white. Large grey paper nest'],
                  ['[House centipede](pest/centipedes)', '25 to 50 mm, without the legs', 'Long banded legs. Basement, bathroom'],
                ],
              },
            },
          ],
        },
        {
          heading: 'When colour misleads you',
          blocks: [
            {
              list: [
                'A bed bug is pale when it hatches, brown as an adult and dark red after a meal.',
                'Young German cockroaches are darker than the adults.',
                'Some Asian ladybugs are black with orange-red spots.',
                'Carpenter ants can be partly red.',
              ],
            },
            'A dime is 18 mm across. Put the insect beside one, take a close photo and [send it to us](whatsapp) with the name of the room where you found it.',
          ],
        },
      ],
      faqs: [
        {
          question: 'What house bug looks like a tiny red dot?',
          answer: 'In spring, on a sunny window ledge, it is probably a [clover mite](pest/clover-mites). It does not bite. If you also have bites and a bird nested near the window, read the page on [bird mites](pest/bird-mites).',
        },
        {
          question: 'What is the big brown bug that flies?',
          answer: 'Indoors in fall, think of the [conifer seed bug](pest/conifer-seed-bugs), which buzzes when it flies. Outdoors, a big reddish-brown beetle may be a June bug. The [ground beetle](pest/ground-beetles) page compares it with others.',
        },
        {
          question: 'What are tiny white bugs that look like dust?',
          answer: 'If they walk on a book, a wall or in the flour, they are probably [booklice](pest/booklice). They eat mould, so dry out the room. If they jump, they are [springtails](pest/springtails).',
        },
        {
          question: 'What is a brown bug with two stripes on its back?',
          answer: 'Look right behind the head. Two dark parallel stripes on a light brown insect 13 to 16 mm long mean a [German cockroach](pest/cockroaches). One is enough to act on. Follow the guide on [getting rid of them](guide/get-rid-of-cockroaches).',
        },
      ],
    },
  },
};

export default bugsByColour;
