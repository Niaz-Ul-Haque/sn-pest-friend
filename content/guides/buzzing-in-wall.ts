import type { Guide } from '../types';

const buzzingInWall: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'wasps',
  related: ['guide/noises-in-walls', 'guide/wasp-or-bee', 'guide/wasp-nest', 'guide/wasp-in-winter', 'pest/cluster-flies'],
  sources: [
    { label: 'Penn State, nids de guêpes et autres insectes piqueurs (en anglais)', url: 'https://extension.psu.edu/getting-rid-of-paper-wasps-yellowjackets-and-other-stinging-insects' },
    { label: 'Virginia Tech, les guêpes jaunes (en anglais)', url: 'https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html' },
    { label: "Université d'État de l'Iowa, nids et essaims d'abeilles domestiques (en anglais)", url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/honey-bee-nuisance-nests-and-swarms' },
    { label: "Université de Californie, colonies d'abeilles dans un bâtiment (en anglais)", url: 'https://ipm.ucanr.edu/home-and-landscape/removing-honey-bee-swarms-and-established-hives/' },
    { label: "Université d'État de l'Iowa, les bourdons (en anglais)", url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/bumble-bee' },
    { label: 'Hydro-Québec, les bons réflexes de sécurité à la maison', url: 'https://www.hydroquebec.com/securite/bons-reflexes-securite-maison.html' },
  ],
  text: {
    fr: {
      title: 'Bourdonnement dans un mur : guêpes, abeilles ou autre?',
      description: "Bourdonnement ou grésillement dans un mur ou un plafond : reconnaître les guêpes, les abeilles et les mouches, et pourquoi il ne faut pas boucher le trou.",
      cardText: "Un tableau selon la saison, la façon de trouver l'entrée et les gestes qui font sortir les guêpes dans la pièce.",
      heading: "Qu'est-ce qui bourdonne dans le mur?",
      summary: "En été et au début de l'automne, c'est souvent un nid de guêpes. En hiver, pensez plutôt à des abeilles ou à des mouches de grenier. Regardez dehors quel insecte entre par une fente et ne la bouchez pas. Un grésillement près d'une prise vient probablement d'un problème électrique.",
      sections: [
        {
          heading: "L'insecte, selon le bruit et la saison",
          blocks: [
            {
              table: {
                caption: 'Sources possibles et première chose à faire',
                head: ['Source', 'Ce que vous entendez', 'Quand', 'Dehors, près du mur', 'Quoi faire'],
                rows: [
                  ['[Guêpes](pest/wasps)', "Froissement, bourdonnement plus fort si on touche au mur", "Surtout à la fin de l'été", 'Insectes lisses, jaune et noir, qui passent tous par la même fente', "Laisser la fente ouverte et nous appeler"],
                  ['Abeilles à miel', 'Murmure grave et continu', "Toute l'année", 'Insectes bruns et velus, dehors par temps doux', 'Appeler un apiculteur'],
                  ['Bourdons', 'Bourdonnement léger', 'Du printemps aux gelées', 'Gros insectes ronds et très poilus, peu nombreux', "Les laisser finir la saison"],
                  ['[Mouches de grenier](pest/cluster-flies)', 'Quelques mouches qui volent, puis plus rien', "De l'automne au printemps, les jours doux", 'Mouches au soleil sur le mur en septembre', "Passer l'aspirateur"],
                  ['Fil ou connexion électrique', "Grésillement près d'une prise ou d'un interrupteur", 'En tout temps', 'Rien', 'Couper le circuit si vous savez comment, puis appeler un maître électricien'],
                ],
              },
            },
            "Des grattements, des pas ou des coups viennent plutôt d'un animal ou d'un tuyau. Voyez le guide sur les [bruits dans les murs](guide/noises-in-walls).",
            "Un disjoncteur qui saute souvent, une prise chaude ou une odeur inhabituelle sont, selon [Hydro-Québec](https://www.hydroquebec.com/securite/bons-reflexes-securite-maison.html), des raisons de faire vérifier l'installation. S'il y a de la fumée ou une odeur de brûlé, sortez et appelez le 911.",
          ],
        },
        {
          heading: 'Un froissement ou un craquement dans le mur',
          blocks: [
            "Les guêpes mâchent du bois pour faire le papier de leur nid. Dans un mur, elles peuvent aussi arracher de l'isolant pour faire de la place. [Penn State](https://extension.psu.edu/getting-rid-of-paper-wasps-yellowjackets-and-other-stinging-insects) dit qu'avec un stéthoscope, on entend le froissement de leurs pattes et de leurs ailes.",
            "Une tache humide qui grandit là où ça bourdonne peut vouloir dire que le nid est juste derrière le gypse. Il arrive que des abeilles à miel le mouillent pour le ramollir et l'enlever, selon l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/removing-honey-bee-swarms-and-established-hives/). N'appuyez pas dessus et n'y percez pas de trou. Si vous n'entendez rien, pensez d'abord à une fuite d'eau.",
            "Si des insectes sortent déjà dans la pièce, fermez la porte, glissez une serviette dessous et appelez.",
          ],
        },
        {
          heading: "Trouver l'entrée sans se faire piquer",
          blocks: [
            {
              steps: [
                "Par une journée douce, placez-vous à 3 ou 4 mètres du mur, sur le côté. Les insectes d'un nid volent presque tous sur le même trajet, et vous ne voulez pas être dessus.",
                "Regardez les joints de brique, le soffite, le tour des tuyaux et la sortie de la sécheuse pendant un quart d'heure.",
                "Filmez avec le zoom. Sur la vidéo, voyez si l'insecte est lisse ou velu.",
                "Cherchez une deuxième entrée. Un nid de guêpes en a souvent plus d'une, et il peut se trouver assez loin du trou, selon [Virginia Tech](https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html).",
                "À l'intérieur, collez l'oreille au mur et marquez l'endroit le plus bruyant avec du ruban. Ne cognez pas, car ça les fait réagir.",
              ],
            },
          ],
        },
        {
          heading: 'Ce qui aggrave les choses',
          blocks: [
            {
              list: [
                'Boucher le trou, même le soir. Les guêpes peuvent ronger le mur et sortir dans la maison.',
                "Arroser l'intérieur du mur. Penn State avertit que même une mousse ou un insecticide liquide peut abîmer le bois, le gypse et les pièces électriques.",
                "Verser de l'essence ou enfumer le nid. Virginia Tech le déconseille, et Penn State rappelle que le feu se propage vite.",
                "Vaporiser dans la maison un produit dont l'étiquette dit de l'utiliser dehors.",
                'Ouvrir le mur pour voir.',
              ],
            },
          ],
        },
        {
          heading: 'Si ce sont des abeilles ou des bourdons',
          blocks: [
            "Vérifiez bien l'insecte avant d'appeler un apiculteur. À l'[Université d'État de l'Iowa](https://yardandgarden.extension.iastate.edu/encyclopedia/honey-bee-nuisance-nests-and-swarms), environ 90 % des questions sur des « abeilles » dans un mur ou dans le sol concernent en fait des guêpes.",
            "On ne traite pas les abeilles. Quand on tue une colonie et qu'on la laisse dans le mur, le miel fermente et coule à travers les murs et les plafonds, selon l'Université de Californie. Il faut un apiculteur qui retire des colonies des bâtiments. Ils sont peu nombreux et le travail se paie, selon Penn State. Demandez avant qui réparera le mur. Notre guide [guêpe ou abeille](guide/wasp-or-bee) dit qui appeler à Montréal.",
            "Un nid de bourdons compte au plus quelques centaines d'insectes. La colonie meurt avec les gelées et le nid ne ressert pas. Laissez l'entrée ouverte et fermez-la en décembre.",
          ],
        },
        {
          heading: 'Si ce sont des guêpes',
          blocks: [
            "On traite le nid par l'entrée des guêpes, et on la laisse ouverte tant qu'il en sort. Le prix dépend entre autres de la hauteur du trou. [Envoyez-nous la vidéo](whatsapp) en précisant cette hauteur.",
            "Pour un nid dans un mur, appelez au lieu d'attendre l'hiver. Après les premières gelées, les dernières guêpes explorent le côté chaud du mur et sortent parfois dans la maison, selon l'[Université d'État de l'Iowa](https://yardandgarden.extension.iastate.edu/article/1995/10-13-1995/moreyell.html).",
            "Une fois la colonie morte, bouchez la fente. Un nid laissé dans le mur peut attirer des [anthrènes](pest/carpet-beetles). Dans un très gros nid, les guêpes mortes peuvent pourrir et tacher le mur, selon Penn State.",
          ],
        },
      ],
      faqs: [
        {
          question: "Pourquoi est-ce que je l'entends surtout la nuit?",
          answer: "Le soir, les insectes sont rentrés au nid et la maison est plus silencieuse. Un son qui ne change jamais, à la même force jour et nuit, vient plutôt d'un appareil, d'un transformateur ou d'un fil.",
        },
        {
          question: 'Ça bourdonne en janvier. Est-ce un nid de guêpes?',
          answer: "Probablement pas, car une colonie de guêpes meurt avec le froid. Une colonie d'abeilles, elle, passe l'hiver. Si vous trouvez de grosses mouches lentes à la fenêtre, ce sont probablement des mouches de grenier. Notre guide sur les [guêpes en hiver](guide/wasp-in-winter) parle de la rare exception.",
        },
        {
          question: "Combien coûte le retrait d'abeilles dans un mur?",
          answer: "On ne fait pas ce travail et on n'a pas de prix fiable à vous donner. Demandez à l'apiculteur un prix écrit qui dit s'il enlève tous les rayons, s'il referme le mur et s'il revient quand des abeilles restent.",
        },
        {
          question: 'Je suis locataire. Qui appelle?',
          answer: "Avisez le propriétaire le jour même, avec la vidéo de l'entrée. Le mur extérieur fait partie de l'immeuble, et il devra peut-être le faire ouvrir. Le guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) contient un modèle d'avis.",
        },
      ],
    },
    en: {
      title: 'Buzzing in the wall: wasps, bees, flies or wiring?',
      description: 'Buzzing or crackling in a wall or ceiling: how to tell wasps from bees and flies, how to find the way in, and why you should not plug the hole.',
      cardText: 'A table by season, how to find the entrance, and the mistakes that send wasps into the room.',
      heading: 'What is buzzing in my wall?',
      summary: 'In summer and early fall it is often a wasp nest. In winter, honey bees or cluster flies are more likely. Go outside, see which insect is using a gap in the wall, and do not plug it. A sizzling sound near an outlet is probably an electrical problem.',
      sections: [
        {
          heading: 'The insect, by sound and season',
          blocks: [
            {
              table: {
                caption: 'Possible sources and the first thing to do',
                head: ['Source', 'What you hear', 'When', 'Outside, near the wall', 'What to do'],
                rows: [
                  ['[Wasps](pest/wasps)', 'Rustling, with louder buzzing if someone touches the wall', 'Mostly late summer', 'Smooth yellow and black insects all using the same gap', 'Leave the gap open and call us'],
                  ['Honey bees', 'A low, steady hum', 'All year', 'Brown, fuzzy insects, out in mild weather', 'Call a beekeeper'],
                  ['Bumble bees', 'Light buzzing', 'Spring until the frosts', 'Big, round, very hairy insects, only a few at a time', 'Let them finish the season'],
                  ['[Cluster flies](pest/cluster-flies)', 'A few flies buzzing, then nothing', 'Fall to spring, on mild days', 'Flies sunning on the wall in September', 'Vacuum'],
                  ['Wire or electrical connection', 'Sizzling near an outlet or a switch', 'Any time', 'Nothing', 'Turn off the circuit if you know how, then call a master electrician'],
                ],
              },
            },
            'Scratching, footsteps or knocking usually come from an animal or a pipe. See the guide to [noises in the walls](guide/noises-in-walls).',
            'A breaker that keeps tripping, a warm outlet or an unusual smell are reasons to have the wiring checked, according to [Hydro-Québec](https://www.hydroquebec.com/safety/everyday-safety-simple-habits.html). If there is smoke or a burning smell, get out and call 911.',
          ],
        },
        {
          heading: 'Rustling or crackling in the wall',
          blocks: [
            'Wasps chew wood to make the paper for their nest. Inside a wall they may also tear out insulation to make room. [Penn State](https://extension.psu.edu/getting-rid-of-paper-wasps-yellowjackets-and-other-stinging-insects) says a stethoscope picks up the rustling of their legs and wings.',
            'A damp patch that keeps growing where you hear the buzzing can mean the nest is right behind the drywall. Honey bees sometimes wet it to soften it and take it away, according to the [University of California](https://ipm.ucanr.edu/home-and-landscape/removing-honey-bee-swarms-and-established-hives/). Do not press on it or poke a hole in it. If you hear nothing, think of a water leak first.',
            'If insects are already coming into the room, close the door, push a towel against the bottom and call.',
          ],
        },
        {
          heading: 'Find the entrance without getting stung',
          blocks: [
            {
              steps: [
                'On a mild day, stand 3 or 4 metres from the wall, off to one side. Insects from a nest nearly all fly the same path, and you do not want to be in it.',
                'Watch the brick joints, the soffit, the gaps around pipes and the dryer vent for fifteen minutes.',
                'Film with the zoom. On the video, check whether the insect is smooth or fuzzy.',
                'Look for a second entrance. A wasp nest often has more than one, and it can be some distance from the hole, according to [Virginia Tech](https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html).',
                'Indoors, put your ear to the wall and mark the loudest spot with tape. Do not knock, because it stirs them up.',
              ],
            },
          ],
        },
        {
          heading: 'What makes it worse',
          blocks: [
            {
              list: [
                'Plugging the hole, even at night. Wasps can chew through the wall and come out inside the house.',
                'Hosing out the inside of the wall. Penn State warns that even a foam or liquid insecticide can damage wood, drywall and electrical parts.',
                'Pouring gasoline or smoking out the nest. Virginia Tech advises against both, and Penn State points out that fire spreads quickly.',
                'Spraying a product indoors when its label says outdoor use.',
                'Opening the wall to have a look.',
              ],
            },
          ],
        },
        {
          heading: 'If they are honey bees or bumble bees',
          blocks: [
            'Make sure of the insect before you call a beekeeper. At [Iowa State University](https://yardandgarden.extension.iastate.edu/encyclopedia/honey-bee-nuisance-nests-and-swarms), about 90% of the questions about "bees" in a wall or in the ground turn out to be about yellowjacket wasps.',
            'We do not treat honey bees. When a colony is killed and left in the wall, the honey ferments and leaks through walls and ceilings, according to the University of California. You need a beekeeper who takes colonies out of buildings. There are few of them and they charge for the work, according to Penn State. Ask beforehand who will repair the wall. Our [wasp or bee](guide/wasp-or-bee) guide says who to call in Montreal.',
            'A bumble bee nest holds a few hundred insects at most. The colony dies with the frosts and the nest is not used again. Leave the entrance open and close it in December.',
          ],
        },
        {
          heading: 'If they are wasps',
          blocks: [
            'We treat the nest through the hole the wasps use, and leave it open as long as any come out. The price depends partly on how high the hole is. [Send us the video](whatsapp) and tell us the height.',
            'If the nest is in a wall, call instead of waiting for winter. After the first frosts, the last wasps explore the warm side of the wall and sometimes come out inside the house, according to [Iowa State University](https://yardandgarden.extension.iastate.edu/article/1995/10-13-1995/moreyell.html).',
            'Once the colony is dead, close the gap. A nest left in the wall can attract [carpet beetles](pest/carpet-beetles). In a very large nest, the dead wasps can rot and stain the wall, according to Penn State.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Why do I hear it mostly at night?',
          answer: 'In the evening the insects are back in the nest and the house is quieter. A sound that never changes, just as loud day and night, is more likely an appliance, a transformer or a wire.',
        },
        {
          question: 'It is buzzing in January. Is it a wasp nest?',
          answer: 'Probably not, because a wasp colony dies in the cold. A honey bee colony lives through the winter. If you find big, slow flies at the window, they are probably cluster flies. Our guide to [wasps in winter](guide/wasp-in-winter) covers the rare exception.',
        },
        {
          question: 'How much does it cost to remove bees from a wall?',
          answer: 'We do not do that work and have no reliable price to give you. Ask the beekeeper for a written price that says whether they remove all the comb, close the wall and come back if some bees are left.',
        },
        {
          question: 'I rent. Who makes the call?',
          answer: 'Tell the landlord the same day and send the video of the entrance. The outside wall is part of the building, and they may have to have it opened. The guide on [who pays the exterminator](guide/who-pays-exterminator) has a notice you can copy.',
        },
      ],
    },
  },
};

export default buzzingInWall;
