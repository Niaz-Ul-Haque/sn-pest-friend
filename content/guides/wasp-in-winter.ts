import type { Guide } from '../types';

const waspInWinter: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'wasps',
  related: ['guide/wasp-nest', 'guide/winter-insects', 'guide/buzzing-in-wall', 'guide/wasp-or-bee', 'pest/wasps'],
  sources: [
    { label: 'Gouvernement du Québec, frelons, guêpes et abeilles', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles' },
    { label: 'Penn State, la guêpe germanique (en anglais)', url: 'https://extension.psu.edu/german-yellowjackets' },
    { label: "Université d'État de l'Iowa, guêpes dans la maison (en anglais)", url: 'https://yardandgarden.extension.iastate.edu/article/1995/10-13-1995/moreyell.html' },
    { label: 'Virginia Tech, les guêpes jaunes (en anglais)', url: 'https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html' },
    { label: 'Université de Géorgie, guêpes et autres insectes qui entrent avec le froid (en anglais)', url: 'https://fieldreport.caes.uga.edu/news/cold-brings-wasps-other-insects-into-homes/' },
    { label: 'Université du Maryland, les guêpes sociales (en anglais)', url: 'https://extension.umd.edu/resource/social-wasps-yellowjackets-hornets-and-paper-wasps' },
  ],
  text: {
    fr: {
      title: "Guêpe dans la maison en hiver : d'où vient-elle?",
      description: "Une grosse guêpe lente en décembre ou en janvier est probablement une reine entrée chez vous à l'automne. Quoi en faire, et quand chercher un nid.",
      cardText: "Une reine qui passe l'hiver ou un nid dans le mur : le tableau pour trancher.",
      heading: 'Pourquoi y a-t-il une guêpe dans la maison en hiver?',
      summary: "C'est probablement une reine entrée à l'automne pour passer l'hiver à l'abri. Ramassez-la avec l'aspirateur, ou avec un verre et un carton. Une seule guêpe ne veut pas dire qu'il y a un nid. Si vous en voyez plusieurs par jour dans la même pièce, cherchez du côté du mur ou du plafond.",
      sections: [
        {
          heading: 'Une seule guêpe ou plusieurs',
          blocks: [
            {
              table: {
                caption: "Ce que vous voyez et ce que ça veut dire",
                head: ['Ce que vous voyez', 'Explication probable', 'Quoi faire'],
                rows: [
                  ['Une grosse guêpe lente, de décembre à mars', "Une reine qui passe l'hiver chez vous", 'La ramasser'],
                  ["Deux ou trois dans l'hiver, à des semaines d'intervalle", 'Plusieurs reines cachées dans le grenier ou les murs', "Les ramasser et noter l'endroit"],
                  ['Plusieurs par jour, en octobre ou en novembre', "Les dernières ouvrières d'un nid dans le mur", "Laisser l'entrée dehors ouverte et lire [bourdonnement dans un mur](guide/buzzing-in-wall)"],
                  ['Plusieurs par jour, en janvier ou en février', 'Peut-être un nid gardé au chaud par la maison, ce qui est rare', '[Nous écrire](whatsapp) avec une photo'],
                  ['Un nid de papier gris, sans va-et-vient', 'Un nid abandonné', "[L'enlever](guide/wasp-nest)"],
                ],
              },
            },
            "La taille donne un indice. Chez la guêpe germanique, une ouvrière mesure environ 13 mm et une reine environ 18 mm, selon [Penn State](https://extension.psu.edu/german-yellowjackets). D'autres reines approchent 25 mm, d'après l'[Université du Minnesota](https://apps.extension.umn.edu/garden/diagnose/insect/indoor/flies/medium/yellowjackets.html).",
            "Pour les polistes, ces guêpes minces aux longues pattes pendantes, la taille ne dit rien, car la reine et l'ouvrière sont pareilles. Leurs jeunes reines passent parfois l'hiver en groupe, selon l'[Université du Maryland](https://extension.umd.edu/resource/social-wasps-yellowjackets-hornets-and-paper-wasps). Quatre polistes au même endroit du grenier peuvent donc être quatre reines, sans nid.",
          ],
        },
        {
          heading: "D'où elle sort",
          blocks: [
            "À la fin de la saison, les ouvrières et les mâles meurent. Les jeunes reines fécondées quittent le nid et cherchent un abri. Le [gouvernement du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles) parle des feuilles mortes et d'autres endroits protégés du grand froid. Des universités américaines ajoutent ceux-ci :",
            {
              list: [
                'Le grenier et le garage.',
                "Le vide d'un mur. Elle y entre par une fente du revêtement, autour d'une fenêtre ou d'un tuyau.",
                "Une bûche ou une écorce. Le bois rentré pour le foyer peut donc en cacher une, avec [d'autres insectes](guide/christmas-tree-bugs).",
              ],
            },
            "La reine dépend de la température autour d'elle. Tant que sa cachette reste froide, elle ne bouge pas. Quand le chauffage ou le soleil réchauffe l'endroit, elle se réveille, et vous la trouvez à moitié endormie sur un rideau.",
          ],
        },
        {
          heading: 'Ramasser la guêpe sans se faire piquer',
          blocks: [
            {
              steps: [
                "Ne la prenez pas dans vos doigts. Même lente, une guêpe qui s'est réchauffée peut piquer, prévient l'[Université d'État de l'Iowa](https://yardandgarden.extension.iastate.edu/article/1995/10-13-1995/moreyell.html).",
                "Passez l'aspirateur. C'est le moyen le plus simple, selon l'[Université de Géorgie](https://fieldreport.caes.uga.edu/news/cold-brings-wasps-other-insects-into-homes/). Vous pouvez aussi poser un verre dessus et glisser un carton dessous.",
                "Fermez le sac de l'aspirateur et sortez-le.",
                'Notez la date et la pièce. Regardez la fenêtre, le plafonnier et le panier à bûches les plus proches.',
              ],
            },
            "Laissez l'insecticide dans l'armoire. L'Université d'État de l'Iowa dit que vaporiser à l'intérieur contre ces guêpes donne peu ou pas de résultat.",
          ],
        },
        {
          heading: 'Pourquoi le nid est mort en janvier',
          blocks: [
            "Une colonie de guêpes dure une saison. Selon le gouvernement du Québec, toutes les guêpes qui restent dans un nid en hiver sont mortes. Une reine n'y passe jamais l'hiver, parce qu'il y fait trop froid. Au printemps, chaque reine commence un nouveau nid.",
            "Il existe une exception. Un nid bâti dans un endroit isolé et chauffé survit à l'occasion jusqu'au printemps. Penn State dit que ce n'est pas courant, et [Virginia Tech](https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html) que c'est rare en Virginie, où il fait pourtant plus doux qu'ici. On n'a trouvé aucun relevé pour Montréal.",
          ],
        },
        {
          heading: "Fermer la maison avant l'automne prochain",
          blocks: [
            "Penn State recommande de sceller les fentes qui mènent aux murs. Faites-le entre le printemps et la fin de l'été, avant que les jeunes reines cherchent un abri.",
            {
              list: [
                'Calfeutrez le contour des fenêtres, des tuyaux et des fils.',
                'Réparez les fentes du revêtement et les joints de brique.',
                "Posez un grillage fin derrière les évents du grenier, sans bloquer l'air.",
              ],
            },
            "Avant de fermer une fente, surveillez-la un quart d'heure par une journée chaude. Si des guêpes y passent, laissez-la ouverte. Une colonie enfermée peut percer le mur du côté de la maison.",
          ],
        },
        {
          heading: 'Quand nous appeler',
          blocks: [
            "Une reine seule ne demande pas d'exterminateur. Appelez si vous voyez plusieurs guêpes par jour, si elles sortent toujours du même plafonnier ou de la même plinthe, ou si quelqu'un chez vous est allergique aux piqûres.",
            "L'inspection est gratuite. Pour un nid de guêpes, le prix commence à 150 $, taxes incluses. [Envoyez-nous une photo](whatsapp) de la guêpe et de l'endroit où vous l'avez trouvée.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que la reine des guêpes pique?',
          answer: "Oui, elle a un dard. En hiver, elle n'a pas de nid à défendre et pique peu, selon l'Université de Géorgie. Le risque vient surtout de la main ou du pied qui la touche sans la voir. Appelez le 911 si une personne piquée respire mal, si ses lèvres ou sa langue enflent ou si elle perd connaissance.",
        },
        {
          question: 'Va-t-elle faire un nid dans la maison?',
          answer: "Pas pendant l'hiver. Au printemps, elle cherche à ressortir et commence un nid ailleurs, parfois sous votre avant-toit. Faites le tour de la maison en mai et en juin, quand un nid est encore [petit et facile à enlever](guide/wasp-nest).",
        },
        {
          question: 'Est-ce que je peux la remettre dehors en janvier?',
          answer: "Vous pouvez, mais elle survivra difficilement. Une reine passe l'hiver parce qu'elle est à l'abri du grand froid, et elle ne trouvera pas de feuilles mortes sous la neige du balcon.",
        },
        {
          question: "C'est gros, ça bourdonne, mais ce n'est pas jaune. Est-ce une guêpe?",
          answer: "Regardez les pattes arrière. Si elles sont élargies comme une feuille, c'est une [punaise des cônes](pest/conifer-seed-bugs). Une grosse mouche grise et lente est une [mouche de grenier](pest/cluster-flies). Ni l'une ni l'autre n'annonce un nid.",
        },
      ],
    },
    en: {
      title: 'Wasp in the house in winter: where did it come from?',
      description: 'A big, slow wasp in December or January is probably a queen that came in last fall. What to do with it, and when to start looking for a nest.',
      cardText: 'An overwintering queen or a nest in the wall: a table to tell which.',
      heading: 'Why is there a wasp in my house in winter?',
      summary: 'It is probably a queen that came in last fall to spend the winter under cover. Pick it up with the vacuum, or a glass and some cardboard. One wasp does not mean you have a nest. If you see several a day in the same room, look at the wall or the ceiling.',
      sections: [
        {
          heading: 'One wasp or several',
          blocks: [
            {
              table: {
                caption: 'What you see and what it means',
                head: ['What you see', 'Likely explanation', 'What to do'],
                rows: [
                  ['One big, slow wasp, December to March', 'A queen spending the winter in your house', 'Pick it up'],
                  ['Two or three over the winter, weeks apart', 'Several queens hidden in the attic or walls', 'Pick them up and note where'],
                  ['Several a day, in October or November', 'The last workers from a nest in the wall', 'Leave the outside entrance open and read [buzzing in a wall](guide/buzzing-in-wall)'],
                  ['Several a day, in January or February', 'Possibly a nest kept warm by the house, which is rare', '[Message us](whatsapp) with a photo'],
                  ['A grey paper nest with nothing flying in or out', 'An abandoned nest', '[Remove it](guide/wasp-nest)'],
                ],
              },
            },
            'Size is a clue. A German yellowjacket worker is about 13 mm long and a queen about 18 mm, according to [Penn State](https://extension.psu.edu/german-yellowjackets). Some other queens come close to 25 mm, says the [University of Minnesota](https://apps.extension.umn.edu/garden/diagnose/insect/indoor/flies/medium/yellowjackets.html).',
            'With paper wasps, the slim ones with long dangling legs, size tells you nothing, because queens and workers are the same length. Their young queens sometimes spend the winter in a group, according to the [University of Maryland](https://extension.umd.edu/resource/social-wasps-yellowjackets-hornets-and-paper-wasps). Four paper wasps in one corner of the attic can be four queens and no nest.',
          ],
        },
        {
          heading: 'Where it was hiding',
          blocks: [
            'At the end of the season the workers and males die. The young mated queens leave the nest and look for shelter. The [Quebec government](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles) (page in French) mentions dead leaves and other spots protected from extreme cold. American universities add these:',
            {
              list: [
                'The attic and the garage.',
                'The space inside a wall. She gets in through a crack in the siding, or around a window or a pipe.',
                'A log or a piece of bark. Wood you bring in for the fireplace can hide one, along with [other insects](guide/christmas-tree-bugs).',
              ],
            },
            'The queen depends on the temperature around her. As long as her hiding place stays cold, she does not move. When the heating or the sun warms the spot, she wakes up, and you find her half asleep on a curtain.',
          ],
        },
        {
          heading: 'How to pick it up without getting stung',
          blocks: [
            {
              steps: [
                'Do not use your fingers. Even a slow wasp can sting once it has warmed up, warns [Iowa State University](https://yardandgarden.extension.iastate.edu/article/1995/10-13-1995/moreyell.html).',
                'Use the vacuum. It is the easiest way, according to the [University of Georgia](https://fieldreport.caes.uga.edu/news/cold-brings-wasps-other-insects-into-homes/). You can also put a glass over it and slide a piece of cardboard underneath.',
                'Close the vacuum bag and take it outside.',
                'Write down the date and the room. Check the nearest window, ceiling light and log basket.',
              ],
            },
            'Leave the bug spray in the cupboard. Iowa State says spraying indoors against these wasps does little or nothing.',
          ],
        },
        {
          heading: 'Why the nest is dead in January',
          blocks: [
            'A wasp colony lasts one season. The Quebec government says every wasp still in a nest in winter is dead. A queen never spends the winter there, because the nest is too cold. In spring each queen starts a new nest.',
            'There is one exception. A nest built in a heated, insulated spot occasionally survives until spring. Penn State says this is not common, and [Virginia Tech](https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html) calls it rare in Virginia, where winters are milder than ours. We found no records for Montreal.',
          ],
        },
        {
          heading: 'Close up the house before next fall',
          blocks: [
            'Penn State recommends sealing the cracks that lead into the walls. Do it between spring and the end of summer, before the young queens go looking for shelter.',
            {
              list: [
                'Caulk around windows, pipes and wires.',
                'Repair gaps in the siding and open brick joints.',
                'Put fine mesh behind the attic vents, without blocking the air.',
              ],
            },
            'Before you close a gap, watch it for fifteen minutes on a warm day. If wasps are using it, leave it open. A trapped colony can chew through the wall on the inside of the house.',
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            'A single queen does not need an exterminator. Call if you see several wasps a day, if they always come from the same ceiling light or baseboard, or if someone at home is allergic to stings.',
            'The inspection is free. For a wasp nest, the price starts at $150, taxes included. [Send us a photo](whatsapp) of the wasp and the spot where you found it.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Does a queen wasp sting?',
          answer: 'Yes, she has a stinger. In winter she has no nest to defend and rarely stings, according to the University of Georgia. The risk is mostly a hand or a bare foot that touches her by accident. Call 911 if someone who was stung has trouble breathing, if their lips or tongue swell, or if they pass out.',
        },
        {
          question: 'Will she build a nest in my house?',
          answer: 'Not during the winter. In spring she tries to get out and starts a nest somewhere else, sometimes under your own eaves. Walk around the house in May and June, when a nest is still [small and easy to remove](guide/wasp-nest).',
        },
        {
          question: 'Can I put her outside in January?',
          answer: 'You can, but she is unlikely to survive. A queen gets through the winter because she is sheltered from extreme cold, and she will not find dead leaves under the snow on your balcony.',
        },
        {
          question: 'It is big and it buzzes, but it is not yellow. Is it a wasp?',
          answer: 'Look at the back legs. If they are flared like a leaf, it is a [western conifer seed bug](pest/conifer-seed-bugs). A big, slow grey fly is a [cluster fly](pest/cluster-flies). Neither one means there is a nest.',
        },
      ],
    },
  },
};

export default waspInWinter;
