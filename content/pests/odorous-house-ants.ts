import type { Pest } from '../types';

const odorousHouseAnts: Pest = {
  updated: '2026-12-25',
  related: ['guide/tiny-ants', 'guide/get-rid-of-ants', 'pest/pavement-ants', 'pest/pharaoh-ants', 'guide/borax-for-ants'],
  sources: [
    { label: 'Santé Canada, fourmis', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html' },
    { label: 'Utah State University, odorous house ant', url: 'https://extension.usu.edu/planthealth/research/odorous-house-ant' },
    { label: 'Penn State Extension, odorous house ant', url: 'https://extension.psu.edu/odorous-house-ant' },
    { label: 'University of Kentucky, ant control for householders', url: 'https://entomology.mgcafe.uky.edu/ef619' },
    { label: 'Entomofaune du Québec, liste des fourmis du Québec (PDF)', url: 'https://mississippientomologicalmuseum.org.msstate.edu/Researchtaxapages/Formicidaepages/ant_pubs_other_authors/QuebecAntsFrancoer2010.pdf' },
  ],
  text: {
    fr: {
      title: "Fourmi odorante : l'odeur, le nid et quoi faire",
      description: "Une petite fourmi brune qui sent mauvais quand on l'écrase, près de l'évier ou d'un tuyau. Comment la reconnaître et pourquoi l'aérosol en fait venir plus.",
      heading: 'Fourmis odorantes dans la cuisine ou la salle de bain',
      summary: "La fourmi odorante mesure environ 3 mm et sent la noix de coco pourrie quand on l'écrase. Elle s'installe près de l'eau et de la chaleur, souvent dans un mur. Posez un appât sucré sur sa piste et laissez l'aérosol au magasin, car il peut diviser la colonie en plusieurs nids.",
      imageCaption: "Vue de dessus, la fourmi odorante semble n'avoir aucune bosse entre le thorax et l'abdomen. L'abdomen la cache.",
      facts: [
        { label: 'Taille', value: 'Environ 3 mm, brune à noire' },
        { label: 'Odeur', value: 'Noix de coco pourrie, une fois écrasée' },
        { label: 'Nid', value: "Près d'une fuite ou d'un tuyau chaud" },
        { label: 'Première étape', value: 'Un appât sucré sur la piste' },
      ],
      signs: [
        {
          title: 'Une odeur quand vous en écrasez une',
          text: "Écrasez-en une entre deux doigts, puis sentez. L'Université du Wisconsin parle de noix de coco pourrie ou de fromage bleu. La fourmi de pavé, elle, ne sent rien de tel.",
        },
        {
          title: 'Une file rapide, en ligne',
          text: "Elles se suivent le long d'une plinthe, d'un tuyau ou du bord du tapis, le jour comme la nuit. Une piste peut faire de 10 à 48 mètres, alors le nid est parfois loin de la cuisine.",
        },
        {
          title: 'Des fourmis qui courent dans tous les sens',
          text: "Si vous soufflez dessus ou déplacez un objet, elles lèvent l'abdomen et partent en désordre.",
        },
        {
          title: 'Un nid qui déménage',
          text: "La colonie change vite de place quand la météo tourne ou qu'on la dérange. Vous pouvez en voir dans la salle de bain cette semaine et derrière le lave-vaisselle la suivante.",
        },
      ],
      actNow: [
        "Écrasez-en une et sentez-la, puis prenez-en deux ou trois en photo de très près.",
        "Suivez la file jusqu'au mur ou à la fissure avant de nettoyer.",
        "Posez un appât liquide sucré homologué le long de la piste, hors de portée des enfants et des animaux.",
        "Laissez-les manger. Vous en verrez plus au début, parce que les ouvrières rapportent l'appât au nid.",
        "Pendant ce temps, cherchez l'eau : un joint d'évier noirci, un siphon qui goutte, de la condensation sur un tuyau.",
      ],
      treatmentHeading: 'Quand appeler un exterminateur',
      treatment: [
        "Donnez au moins deux semaines à l'appât. Penn State dit que cette fourmi peut demander ce délai ou plus. Appelez-nous avant si :",
        {
          list: [
            'de nouvelles pistes apparaissent dans une autre pièce;',
            "elles sortent d'un mur, d'une prise ou du plafond;",
            "vous avez déjà vaporisé et il y en a plus qu'avant;",
            'vous en voyez en plein hiver, signe que le nid est probablement dans la maison;',
            "le logement est dans un immeuble où d'autres en ont aussi.",
          ],
        },
        "On identifie l'espèce, on remonte la piste et on cherche ce qui garde l'endroit humide. Ensuite, on place un appât homologué par Santé Canada ou on traite le nid s'il est accessible. Si on doit appliquer un autre pesticide à l'intérieur, tout le monde sort, animaux compris, et le technicien vous dit quand rentrer.",
        "Il peut falloir plus d'un nid à trouver. Une colonie a plusieurs reines, et chaque reine oubliée continue de pondre.",
      ],
      identification: [
        "Plusieurs petites fourmis foncées se ressemblent à l'œil nu. Le test de l'odeur règle la question plus vite qu'une loupe. Pour les [autres très petites fourmis](guide/tiny-ants), un autre tableau compare la ravisseuse et la pharaon.",
        {
          table: {
            caption: 'Fourmi odorante, de pavé, pharaon ou charpentière',
            head: ['Fourmi', 'Taille', 'À quoi on la reconnaît', 'Nid', 'Par quoi commencer'],
            rows: [
              ['Odorante', '2,4 à 3,3 mm', 'Brune à noire, sent mauvais écrasée, aucune bosse visible', "Mur humide, sous une pierre ou un paillis", 'Appât sucré'],
              ['[De pavé](pest/pavement-ants)', '2,5 à 4 mm', 'Brun foncé, deux bosses visibles, tas de sable', 'Sous une dalle ou un trottoir', 'Appât près de la fissure'],
              ['[Pharaon](pest/pharaoh-ants)', '1,5 à 2 mm', 'Jaune à rougeâtre', 'Mur chaud, plusieurs logements', "Appeler, tout l'immeuble est à vérifier"],
              ['[Charpentière](pest/carpenter-ants)', '6 à 16 mm', 'Noire, beaucoup plus grosse, bran de scie', 'Bois mouillé', 'Chercher le bois humide'],
            ],
          },
        },
        "Si vous hésitez, envoyez une [photo par WhatsApp](whatsapp), avec une règle à côté.",
      ],
      lifecycle: [
        { title: 'Plusieurs reines', text: "Une colonie en ville peut compter des dizaines de milliers d'ouvrières et de nombreuses reines." },
        { title: 'De nouveaux nids', text: "Une reine part à pied avec des ouvrières et du couvain. Elle s'installe plus loin et les deux nids ne se battent pas." },
        { title: "De l'œuf à la fourmi", text: "De 5 à 11 semaines, parfois jusqu'à 7 mois selon la saison et les conditions." },
        { title: "L'hiver", text: "Les nids se regroupent en quelques-uns. Ils se séparent de nouveau au printemps, et il y en a beaucoup en été." },
      ],
      hidingPlaces: [
        "Le vide du mur derrière l'évier ou la douche",
        "L'espace autour d'un tuyau d'eau chaude ou d'un chauffe-eau",
        "L'isolant ou le bois mouillé par une fuite",
        'Sous le lave-vaisselle et derrière le frigo',
        'La terre des pots de fleurs, dedans comme dehors',
        'Sous les pierres, les planches et le paillis contre la fondation',
      ],
      health: [
        "La fourmi odorante n'a pas de dard, selon l'Université d'État de l'Utah. Elle peut nicher dans du bois humide ou déjà abîmé. Si vous voyez du bran de scie, pensez plutôt à la [fourmi charpentière](pest/carpenter-ants).",
        "Elle marche dans la nourriture et en rapporte au nid. Jetez ce qu'elle a visité et gardez le sucre, le miel et le sirop dans des pots fermés.",
      ],
      prevention: [
        { title: "Coupez l'eau", text: "Réparez le siphon qui goutte, refaites le joint de la baignoire et isolez le tuyau qui sue. C'est ce qui la fait rester." },
        { title: 'Dégagez la fondation', text: "Éloignez du mur le paillis, le bois de chauffage, les planches et les pots. Elle niche dessous, à fleur de terre." },
        { title: 'Taillez ce qui touche la maison', text: "Une branche appuyée sur le mur sert de pont. Les pucerons du feuillage, eux, la nourrissent de miellat." },
        { title: "Bouchez une fois l'appât fini", text: "Attendez de ne plus voir de fourmis, puis scellez les fissures et le tour des tuyaux." },
      ],
      extraSections: [
        {
          heading: "Pourquoi l'aérosol en fait venir plus",
          blocks: [
            "Le jet tue celles que vous voyez, soit une petite partie de la colonie. Le reste est dans le mur, avec les reines. L'[Université d'État de l'Utah](https://extension.usu.edu/planthealth/research/odorous-house-ant) explique qu'un traitement insuffisant peut pousser la colonie à se diviser en plusieurs nids, et qu'un produit répulsif appliqué en barrière peut en coincer une partie dans la maison.",
            "[Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html) note aussi que vaporiser les pistes à l'intérieur peut inciter la colonie à se diviser en plusieurs petites colonies. Le ministère conseille l'appât si les fourmis semblent plus nombreuses après un traitement, et déconseille de combiner appât et insecticide.",
            "Si vous avez déjà vaporisé, attendez que les fourmis reprennent une piste, puis posez l'appât sur une surface qui n'a pas reçu de produit.",
          ],
        },
        {
          heading: 'Trouver la piste avec un peu de confiture',
          blocks: [
            "Quand les fourmis sont éparpillées, on ne sait pas où mettre l'appât. L'Université d'État de l'Utah suggère un truc avec de la gelée ou de la confiture :",
            {
              steps: [
                "Mettez une noisette de confiture sur quelques bouts de carton.",
                "Placez-les le long des murs où vous avez vu des fourmis, surtout près de l'évier, du bain et des tuyaux.",
                "Revenez plus tard dans la journée. Une file mène à l'un des cartons.",
                "Suivez-la jusqu'à l'endroit où elle entre dans le mur. Allez voir dehors, au même endroit, si elle continue.",
                "Remplacez la confiture par l'appât sucré, sur cette piste.",
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Y a-t-il des fourmis odorantes au Québec?',
          answer: "Oui, c'est une espèce d'ici. Elle figure dans la [liste des fourmis du Québec](https://mississippientomologicalmuseum.org.msstate.edu/Researchtaxapages/Formicidaepages/ant_pubs_other_authors/QuebecAntsFrancoer2010.pdf) d'André Francoeur, et Santé Canada la nomme parmi celles qui envahissent les maisons au pays.",
        },
        {
          question: "Est-ce que leur présence veut dire que j'ai une fuite?",
          answer: "Pas toujours, mais regardez. À l'intérieur, elle choisit d'abord les endroits humides et chauds. Un plancher mou, un mur taché ou un joint noirci à côté de la piste méritent un plombier avant un exterminateur.",
        },
        {
          question: "Pourquoi ne touchent-elles pas à mon appât?",
          answer: "Il est peut-être trop gras. L'Université d'État de l'Utah dit qu'elles n'aiment pas les aliments gras. Prenez un liquide sucré et placez-le directement sur la piste. S'il ne les intéresse toujours pas, changez de marque.",
        },
        {
          question: 'Les fourmis ailées dans la maison, est-ce la même espèce?',
          answer: "Peut-être. Les odorantes ailées paraissent de mai à juillet. Notre guide sur les [fourmis volantes](guide/flying-ants) aide à les séparer des charpentières et des termites.",
        },
        {
          question: 'Combien coûte un exterminateur pour des fourmis odorantes?',
          answer: "Ça dépend du nombre de nids et de l'accès aux murs, alors on fixe le prix après l'inspection. L'inspection et la soumission sont gratuites. Appelez au 514 582-4400.",
        },
      ],
    },
    en: {
      title: 'Odorous house ants: the smell, the nest, what works',
      description: 'A tiny brown ant that stinks when crushed, near a sink or a pipe. How to tell it from other ants, and why spraying them can leave you with more.',
      heading: 'Odorous house ants in the kitchen or bathroom',
      summary: 'An odorous house ant is about 3 mm long and smells like rotten coconut when crushed. It settles close to water and warmth, often inside a wall. Put sweet bait on its trail and leave the aerosol at the store, because spraying can split the colony into several nests.',
      imageCaption: 'From above, an odorous house ant seems to have no bump between thorax and abdomen. The abdomen hides it.',
      facts: [
        { label: 'Size', value: 'About 3 mm, brown to black' },
        { label: 'Smell', value: 'Rotten coconut, once crushed' },
        { label: 'Nest', value: 'Near a leak or a warm pipe' },
        { label: 'First step', value: 'Sweet bait on the trail' },
      ],
      signs: [
        {
          title: 'A smell when you crush one',
          text: 'Crush one between two fingers, then sniff. The University of Wisconsin describes rotten coconut or blue cheese. Pavement ants do not smell like that.',
        },
        {
          title: 'A fast line of ants',
          text: 'They follow each other along a baseboard, a pipe or the edge of a carpet, day and night. A trail can run 10 to 48 metres, so the nest is sometimes far from the kitchen.',
        },
        {
          title: 'Ants running every which way',
          text: 'Blow on them or move something and they raise their abdomens and scatter.',
        },
        {
          title: 'A nest that moves',
          text: 'The colony relocates fast when the weather turns or something disturbs it. You may see them in the bathroom this week and behind the dishwasher the next.',
        },
      ],
      actNow: [
        'Crush one and smell it, then take a very close photo of two or three more.',
        'Follow the line to the wall or crack before you clean.',
        'Set a registered sweet liquid bait along the trail, out of reach of children and pets.',
        'Let them eat. You will see more at first, because the workers carry the bait back to the nest.',
        'Meanwhile, look for water: blackened caulking at the sink, a dripping trap, condensation on a pipe.',
      ],
      treatmentHeading: 'When to call an exterminator',
      treatment: [
        'Give the bait at least two weeks. Penn State says this ant can take that long or longer. Call us sooner if:',
        {
          list: [
            'new trails show up in another room;',
            'they come out of a wall, an outlet or the ceiling;',
            'you already sprayed and there are more than before;',
            'you see them in the middle of winter, a sign that the nest is probably indoors;',
            'you live in a building where other units have them too.',
          ],
        },
        'We identify the ant, trace the trail and look for what is keeping the spot damp. Then we place bait registered by Health Canada, or treat the nest if we can reach it. If we have to apply another pesticide indoors, everyone leaves, pets included, and the technician tells you when to come back.',
        'There may be more than one nest to find. A colony has several queens, and any queen that is missed keeps laying.',
      ],
      identification: [
        'Several small dark ants look alike to the naked eye. The smell test settles it faster than a magnifying glass. For [other tiny ants](guide/tiny-ants), another table compares thief ants and pharaoh ants.',
        {
          table: {
            caption: 'Odorous house, pavement, pharaoh or carpenter ant',
            head: ['Ant', 'Size', 'How to tell', 'Nest', 'Where to start'],
            rows: [
              ['Odorous house ant', '2.4 to 3.3 mm', 'Brown to black, stinks when crushed, no visible bump', 'Damp wall, under a stone or mulch', 'Sweet bait'],
              ['[Pavement ant](pest/pavement-ants)', '2.5 to 4 mm', 'Dark brown, two visible bumps, piles of sand', 'Under a slab or sidewalk', 'Bait near the crack'],
              ['[Pharaoh ant](pest/pharaoh-ants)', '1.5 to 2 mm', 'Yellow to reddish', 'Warm wall, several units', 'Call, the whole building needs checking'],
              ['[Carpenter ant](pest/carpenter-ants)', '6 to 16 mm', 'Black, much bigger, sawdust', 'Wet wood', 'Look for damp wood'],
            ],
          },
        },
        'If you are not sure, send a [photo on WhatsApp](whatsapp), with a ruler beside the ant.',
      ],
      lifecycle: [
        { title: 'Many queens', text: 'A colony in a city can have tens of thousands of workers and a good number of queens.' },
        { title: 'New nests', text: 'A queen walks off with some workers and brood. She settles farther away and the two nests do not fight.' },
        { title: 'From egg to ant', text: 'Five to 11 weeks, sometimes up to 7 months depending on the season and conditions.' },
        { title: 'Winter', text: 'The nests gather into a few. They split up again in spring, and by summer there are many.' },
      ],
      hidingPlaces: [
        'The gap in the wall behind a sink or shower',
        'The space around a hot water pipe or water heater',
        'Insulation or wood wet from a leak',
        'Under the dishwasher and behind the fridge',
        'The soil in flower pots, indoors and out',
        'Under stones, boards and mulch against the foundation',
      ],
      health: [
        'Odorous house ants have no sting, according to Utah State University. They may nest in damp or already damaged wood. If you see sawdust, think of [carpenter ants](pest/carpenter-ants) instead.',
        'They walk through food and carry some back to the nest. Throw out what they got into, and keep sugar, honey and syrup in closed jars.',
      ],
      prevention: [
        { title: 'Cut off the water', text: 'Fix the dripping trap, redo the caulking around the tub and insulate the pipe that sweats. Water is what makes them stay.' },
        { title: 'Clear the foundation', text: 'Move mulch, firewood, boards and pots away from the wall. They nest underneath, just below the surface.' },
        { title: 'Trim what touches the house', text: 'A branch leaning on the wall works as a bridge. The aphids on its leaves feed the ants with honeydew.' },
        { title: 'Seal once the bait is done', text: 'Wait until you see no more ants, then seal the cracks and the gaps around pipes.' },
      ],
      extraSections: [
        {
          heading: 'Why spraying can leave you with more ants',
          blocks: [
            'The spray kills the ants you can see, which is a small part of the colony. The rest are in the wall with the queens. [Utah State University](https://extension.usu.edu/planthealth/research/odorous-house-ant) explains that an inadequate treatment can push the colony to split into several nests, and that a repellent product applied as a barrier can trap some of them inside the house.',
            '[Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/ants.html) also notes that spraying trails indoors can encourage the colony to split into several new ones. It says to try bait if there seem to be more ants after a treatment, and not to combine bait with insecticide.',
            'If you have already sprayed, wait for the ants to form a trail again, then put the bait on a surface the product did not touch.',
          ],
        },
        {
          heading: 'Finding the trail with a little jam',
          blocks: [
            'When the ants are scattered, it is hard to know where the bait should go. Utah State University suggests a trick with jelly or jam:',
            {
              steps: [
                'Put a dab of jam on a few pieces of card.',
                'Set them along the walls where you have seen ants, especially near the sink, the bath and pipes.',
                'Come back later in the day. A line will lead to one of the cards.',
                'Follow it to the place where it enters the wall. Go outside and check whether it continues at the same spot.',
                'Replace the jam with the sweet bait, on that trail.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Are there odorous house ants in Quebec?',
          answer: "Yes, and they are native here. The species is on André Francoeur's [list of Quebec ants](https://mississippientomologicalmuseum.org.msstate.edu/Researchtaxapages/Formicidaepages/ant_pubs_other_authors/QuebecAntsFrancoer2010.pdf) (in French), and Health Canada names it among the ants that invade homes in this country.",
        },
        {
          question: 'Do these ants mean I have a leak?',
          answer: 'Not always, but look. Indoors they choose damp, warm spots first. A soft floor, a stained wall or blackened caulking beside the trail calls for a plumber before an exterminator.',
        },
        {
          question: 'Why are they ignoring my bait?',
          answer: 'It may be too greasy. Utah State University says they do not like fatty foods. Use a sweet liquid and put it right on the trail. If they still ignore it, try another brand.',
        },
        {
          question: 'Are the winged ants in my house the same species?',
          answer: 'They could be. Winged odorous house ants appear from May to July. Our guide to [flying ants](guide/flying-ants) helps you tell them from carpenter ants and termites.',
        },
        {
          question: 'How much does an exterminator cost for odorous house ants?',
          answer: 'It depends on how many nests there are and whether we can get into the walls, so we set the price after the inspection. The inspection and the quote are free. Call 514 582-4400.',
        },
      ],
    },
  },
};

export default odorousHouseAnts;
