import type { Guide } from '../types';

const christmasTreeBugs: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'longhorn-beetles',
  related: ['guide/holes-in-wood', 'pest/longhorn-beetles', 'pest/conifer-seed-bugs', 'guide/tick-look-alikes', 'guide/winter-insects'],
  sources: [
    { label: 'Penn State, insectes des sapins de Noël naturels (en anglais)', url: 'https://extension.psu.edu/insects-on-real-christmas-trees' },
    { label: "Université de l'Illinois, passagers du sapin de Noël (en anglais)", url: 'https://extension.illinois.edu/blogs/good-growing/2026-12-04-christmas-tree-hitchhikers' },
    { label: 'Gouvernement du Québec, décorations de Noël et incendies', url: 'https://www.quebec.ca/securite-situations-urgence/securite-incendie/prevenir-incendie/decorations-de-noel' },
    { label: "Université d'État de l'Iowa, insectes du bois de chauffage (en anglais)", url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/firewood-insects' },
    { label: "Agence canadienne d'inspection des aliments, zones réglementées pour l'agrile du frêne", url: 'https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/directives/produits-forestiers/03-08/zones-reglementees' },
    { label: 'Ville de Montréal, collecte des arbres de Noël', url: 'https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-arbres-de-noel' },
  ],
  text: {
    fr: {
      title: 'Insectes dans le sapin de Noël et le bois de chauffage',
      description: "Pucerons, araignées ou masse d'œufs dans un sapin naturel, coléoptères sortis d'une bûche : quoi secouer, quoi aspirer et pourquoi ne rien vaporiser.",
      cardText: 'Quoi secouer, aspirer ou sortir : un tableau pour le sapin, un autre pour les bûches.',
      heading: 'Des insectes sortent du sapin de Noël ou des bûches : que faire?',
      summary: "Passez l'aspirateur et ne vaporisez rien, car un insecticide en aérosol peut prendre feu. Les insectes d'un sapin naturel vivent sur les conifères et meurent vite dans l'air sec de la maison. Ceux des bûches n'attaquent presque jamais les meubles. Rentrez seulement le bois que vous brûlerez d'ici un jour ou deux.",
      sections: [
        {
          heading: 'Dans le sapin',
          blocks: [
            {
              table: {
                caption: 'Ce que vous voyez sur un sapin naturel ou autour',
                head: ['Ce que vous voyez', "Ce que c'est probablement", 'Quoi faire'],
                rows: [
                  ['Petites bêtes noires, brunes ou grises de 3 mm ou moins, à longues pattes', 'Pucerons de conifères', "Aspirer ceux qui quittent l'arbre"],
                  ['Flocons blancs et cireux sur les aiguilles ou le tronc', 'Pucerons laineux', "Rien, ils ne quittent pas l'arbre"],
                  ['Minuscules points rouges qui marchent sur le plancher', 'Jeunes cochenilles', 'Essuyer avec un linge humide'],
                  ['Petits insectes mous, gris ou bruns, souvent ailés', "[Psoques](pest/booklice) d'écorce", 'Aspirer'],
                  ['Petites araignées et fines toiles', "Araignées d'extérieur", 'Aspirer, toiles comprises'],
                  ["Masse brune, d'aspect mousseux, collée à une branche", 'Œufs de mante', 'Couper la branche et la sortir'],
                  ['Gros insecte brun qui bourdonne, pattes arrière plates', '[Punaise des cônes](pest/conifer-seed-bugs)', 'Verre et carton'],
                  ['Sciure très fine sous de petits trous du tronc', 'Scolytes', "Aspirer. Ils n'attaquent pas le bois sec"],
                ],
              },
            },
            "La plupart des sapins n'ont rien de tout ça, selon [Penn State](https://extension.psu.edu/insects-on-real-christmas-trees). L'université ajoute qu'aucune des espèces apportées par un sapin n'est dangereuse pour la maison, son contenu ou ses occupants.",
          ],
        },
        {
          heading: "Avant de rentrer l'arbre",
          blocks: [
            {
              steps: [
                "Demandez au vendeur de passer l'arbre dans le secoueur, ou secouez-le fort dehors.",
                "Couchez-le et regardez l'intérieur à partir du tronc coupé, avec une lampe de poche.",
                "Enlevez les vieux nids d'oiseaux, qui peuvent contenir des acariens.",
                "Grattez les masses d'œufs collées au tronc. S'il y en a une sur une branche, coupez la branche.",
              ],
            },
            "La mante religieuse vit au Québec. Sa masse d'œufs en contient des dizaines ou des centaines, selon l'[Insectarium](https://espacepourlavie.ca/insectes-arthropodes/mante-religieuse). Dans la maison, ils éclosent après quelques semaines, et les petites mantes n'ont rien à manger. Attachez la branche coupée à un arbuste dehors.",
          ],
        },
        {
          heading: "Pas d'insecticide sur le sapin",
          blocks: [
            "Les aérosols contre les insectes sont inflammables et ne doivent jamais servir sur un sapin, avertit l'[Université de l'Illinois](https://extension.illinois.edu/blogs/good-growing/2026-12-04-christmas-tree-hitchhikers). Laissez dans l'arbre les insectes qui y restent. Ils partiront avec lui.",
            "Le [gouvernement du Québec](https://www.quebec.ca/securite-situations-urgence/securite-incendie/prevenir-incendie/decorations-de-noel) demande d'arroser l'arbre tous les jours, de le garder à plus de 1 m d'une source de chaleur et de ne plus allumer ses lumières quand il devient sec.",
          ],
        },
        {
          heading: 'Dans le bois de chauffage',
          blocks: [
            {
              table: {
                caption: 'Ce qui sort des bûches',
                head: ['Ce que vous voyez', "Ce que c'est probablement", 'Quoi faire'],
                rows: [
                  ['Petits cylindres bruns ou noirs de 3 mm ou moins, parfois des centaines', 'Scolytes', 'Aspirer'],
                  ['Gros coléoptère à très longues antennes', '[Longicorne](pest/longhorn-beetles)', "Vérifier lequel c'est, puis le sortir"],
                  ['Cloportes, mille-pattes ou coléoptères noirs', "Bestioles qui hivernaient sous l'écorce", 'Balayer'],
                  ['Grosses fourmis noires', '[Fourmis charpentières](pest/carpenter-ants)', 'Aspirer et sortir la bûche'],
                  ['Guêpe lente', "[Reine qui passait l'hiver](guide/wasp-in-winter)", 'Aspirer, sans la toucher'],
                ],
              },
            },
            "Les insectes d'une bûche gelée ne bougent pas. Après environ deux jours au salon, ils se réveillent et sortent, selon l'[Université d'État de l'Iowa](https://yardandgarden.extension.iastate.edu/encyclopedia/firewood-insects). Empilez le bois loin du mur et au-dessus du sol, et rentrez-en peu à la fois.",
            "Un insecticide vaporisé sur les bûches pénètre mal dans le bois et peut se retrouver dans l'air de la pièce quand vous les brûlez. Si vous voyez de grosses fourmis en hiver alors qu'aucune bûche n'est entrée, le nid est peut-être dans la maison. [Envoyez-nous une photo](whatsapp).",
          ],
        },
        {
          heading: 'Ne transportez pas vos bûches',
          blocks: [
            "Montréal, Laval, Longueuil et de nombreuses MRC forment une [zone réglementée](https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/directives/produits-forestiers/03-08/zones-reglementees) à cause de l'agrile du frêne, un insecte qui tue les frênes. Vous n'avez pas le droit d'en sortir des bûches, même pour les apporter au chalet ou au camping. On a vérifié la page en décembre 2026.",
            "L'amende peut atteindre 50 000 $. L'Agence canadienne d'inspection des aliments conseille d'[acheter et de brûler sur place](https://inspection.canada.ca/fr/protection-vegetaux/forets/dangers-lies-au-deplacement-du-bois-chauffage) du bois coupé à moins de 80 km de l'endroit où il est vendu. Le guide sur les [trous dans le bois](guide/holes-in-wood) aide à reconnaître les autres insectes du bois.",
          ],
        },
        {
          heading: 'Se débarrasser du sapin à Montréal',
          blocks: [
            "La [Ville](https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-arbres-de-noel) ramasse les sapins naturels après les Fêtes et en fait des copeaux. Les dates de votre adresse sont dans Info-collectes.",
            {
              list: [
                "Enlevez toutes les décorations. N'emballez pas l'arbre dans un sac.",
                "Sortez-le à l'heure fixée par votre arrondissement. C'est souvent entre 19 h ou 21 h la veille et 7 h le jour de la collecte, mais certains arrondissements le permettent seulement le matin même.",
                "Placez la base vers la rue, sans bloquer le trottoir. Si un déneigement est prévu, retirez l'arbre de la rue.",
                "Si vous manquez la collecte, apportez-le à l'écocentre.",
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Les insectes du sapin vont-ils aller sur mes plantes?',
          answer: "Très peu probable. La plupart des pucerons de conifères se nourrissent d'une seule espèce d'arbre, selon Penn State, et ne touchent pas aux plantes d'intérieur. De petites mouches noires autour des pots viennent plutôt du [terreau](pest/fungus-gnats).",
        },
        {
          question: "J'en vois encore une fois le sapin parti. Est-ce normal?",
          answer: "Quelques-uns, oui, pendant quelques jours. S'il en arrive de nouveaux deux semaines plus tard, ils viennent probablement d'ailleurs. Prenez une photo et comparez avec les [petites bibittes](guide/small-bugs) de la maison.",
        },
        {
          question: 'Est-ce que ces petites bêtes sont des tiques?',
          answer: "Comptez les pattes. Un puceron en a six, et une tique adulte huit. Notre guide sur les [insectes qui ressemblent à une tique](guide/tick-look-alikes) montre les autres différences.",
        },
        {
          question: 'Les insectes des bûches peuvent-ils me piquer?',
          answer: "Presque jamais. Selon l'Université d'État de l'Iowa, la plupart ne posent aucun danger. Une reine guêpe réchauffée peut piquer, et un longicorne peut pincer avec ses mâchoires. Prenez des gants pour manipuler les bûches et un pot pour sortir l'insecte.",
        },
      ],
    },
    en: {
      title: 'Bugs in your Christmas tree or firewood: what to do',
      description: 'Aphids, spiders or an egg mass on a real tree, beetles crawling out of a log: what to shake off, what to vacuum, and why you should not spray.',
      cardText: 'What to shake off, vacuum or take outside: one table for the tree, another for the logs.',
      heading: 'Bugs coming out of the Christmas tree or the firewood: what to do',
      summary: 'Vacuum them up and do not spray, because an aerosol insecticide can catch fire. Bugs from a real tree live on conifers and die quickly in dry indoor air. The ones from logs almost never attack furniture. Bring in only the wood you will burn in the next day or two.',
      sections: [
        {
          heading: 'On the tree',
          blocks: [
            {
              table: {
                caption: 'What you see on or around a real tree',
                head: ['What you see', 'What it probably is', 'What to do'],
                rows: [
                  ['Small black, brown or grey bugs, 3 mm or less, with long legs', 'Conifer aphids', 'Vacuum the ones that leave the tree'],
                  ['White, waxy fluff on the needles or trunk', 'Adelgids', 'Nothing, they do not leave the tree'],
                  ['Tiny red dots walking on the floor', 'Young scale insects', 'Wipe with a damp cloth'],
                  ['Small, soft grey or brown insects, often winged', '[Bark lice](pest/booklice)', 'Vacuum'],
                  ['Small spiders and thin webs', 'Outdoor spiders', 'Vacuum, webs included'],
                  ['Brown, frothy-looking lump stuck to a branch', 'Mantis eggs', 'Cut the branch and put it outside'],
                  ['Big brown bug that buzzes, flat back legs', '[Western conifer seed bug](pest/conifer-seed-bugs)', 'Glass and cardboard'],
                  ['Very fine sawdust under small holes in the trunk', 'Bark beetles', 'Vacuum. They do not attack dry wood'],
                ],
              },
            },
            'Most trees have none of these, according to [Penn State](https://extension.psu.edu/insects-on-real-christmas-trees). The university adds that no species brought in on a real tree is dangerous to the home, its contents or the people in it.',
          ],
        },
        {
          heading: 'Before you bring the tree in',
          blocks: [
            {
              steps: [
                'Ask the seller to put the tree through the shaker, or shake it hard outside.',
                'Lay it down and look inside from the cut end of the trunk with a flashlight.',
                'Take out old bird nests, which can hold mites.',
                'Scrape off egg masses stuck to the trunk. If there is one on a branch, cut the branch.',
              ],
            },
            'The European mantis lives in Quebec. One egg mass holds dozens or hundreds of eggs, according to the [Montreal Insectarium](https://espacepourlavie.ca/insectes-arthropodes/mante-religieuse) (page in French). Indoors they hatch after several weeks, and the young have nothing to eat. Tie the cut branch to a shrub outside.',
          ],
        },
        {
          heading: 'No insecticide on the tree',
          blocks: [
            'Aerosol insect sprays are flammable and should never be used on a Christmas tree, warns the [University of Illinois](https://extension.illinois.edu/blogs/good-growing/2026-12-04-christmas-tree-hitchhikers). Leave the bugs that stay on the tree where they are. They will go out with it.',
            'The [Quebec government](https://www.quebec.ca/en/public-safety-emergencies/fire-safety/fire-prevention/christmas-holiday-decorations) asks you to water the tree every day, keep it more than 1 m from any heat source and unplug its lights once it starts to dry out.',
          ],
        },
        {
          heading: 'In the firewood',
          blocks: [
            {
              table: {
                caption: 'What comes out of the logs',
                head: ['What you see', 'What it probably is', 'What to do'],
                rows: [
                  ['Small brown or black cylinders, 3 mm or less, sometimes hundreds', 'Bark beetles', 'Vacuum'],
                  ['Big beetle with very long antennae', '[Longhorn beetle](pest/longhorn-beetles)', 'Check which one it is, then take it outside'],
                  ['Woodlice, millipedes or black beetles', 'Bugs that were wintering under the bark', 'Sweep up'],
                  ['Big black ants', '[Carpenter ants](pest/carpenter-ants)', 'Vacuum, and take the log out'],
                  ['Slow wasp', '[Overwintering queen](guide/wasp-in-winter)', 'Vacuum, without touching it'],
                ],
              },
            },
            'Insects in a frozen log do not move. After about two days in the living room they wake up and crawl out, according to [Iowa State University](https://yardandgarden.extension.iastate.edu/encyclopedia/firewood-insects). Stack the wood off the ground and away from the wall, and bring in a little at a time.',
            'Insecticide sprayed on logs does not get far into the wood, and it can end up in the air of the room when you burn them. If you see big ants in winter and no logs have come in, the nest may be in the house. [Send us a photo](whatsapp).',
          ],
        },
        {
          heading: 'Do not move your firewood',
          blocks: [
            'Montreal, Laval, Longueuil and many regional counties (MRCs) are in a [regulated area](https://inspection.canada.ca/en/plant-health/invasive-pests-and-plants/directives/forest-products/03-08/regulated-areas) because of the emerald ash borer, an insect that kills ash trees. You are not allowed to take logs out of it, even to your own cottage or a campsite. We checked the page in December 2026.',
            'The fine can reach $50,000. The Canadian Food Inspection Agency advises you to [buy and burn locally](https://inspection.canada.ca/en/plant-health/forestry/hazards-moving-firewood), using wood cut less than 80 km from where it is sold. The guide to [holes in wood](guide/holes-in-wood) helps you name other wood insects.',
          ],
        },
        {
          heading: 'Getting rid of the tree in Montreal',
          blocks: [
            'The [City](https://montreal.ca/en/how-to/get-details-about-christmas-trees-collections) picks up real trees after the holidays and turns them into wood chips. The dates for your address are in Info-collectes.',
            {
              list: [
                'Take off all the decorations. Do not put the tree in a bag.',
                'Put it out at the time set by your borough. That is often between 7 p.m. or 9 p.m. the day before and 7 a.m. on collection day, but some boroughs only allow it that same morning.',
                'Point the base toward the street and keep the sidewalk clear. If snow removal is planned, move the tree off the road.',
                'If you miss the collection, take it to an ecocentre.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Will bugs from the tree move to my houseplants?',
          answer: 'Very unlikely. Most conifer aphids feed on a single kind of tree, according to Penn State, and leave houseplants alone. Small black flies around the pots are more likely from the [potting soil](pest/fungus-gnats).',
        },
        {
          question: 'I still see some after the tree is gone. Is that normal?',
          answer: 'A few, yes, for a few days. If new ones keep showing up two weeks later, they probably come from somewhere else. Take a photo and compare it with the [small bugs](guide/small-bugs) found in homes.',
        },
        {
          question: 'Are these little bugs ticks?',
          answer: 'Count the legs. An aphid has six and an adult tick has eight. Our guide to [bugs that look like ticks](guide/tick-look-alikes) shows the other differences.',
        },
        {
          question: 'Can bugs from firewood bite or sting me?',
          answer: 'Hardly ever. Iowa State University says most of them pose no danger. A queen wasp that has warmed up can sting, and a longhorn beetle can pinch with its jaws. Wear gloves to handle the logs and use a jar to carry the insect out.',
        },
      ],
    },
  },
};

export default christmasTreeBugs;
