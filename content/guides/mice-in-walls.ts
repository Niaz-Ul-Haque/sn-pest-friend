import type { Guide } from '../types';

const miceInWalls: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'mice',
  related: ['guide/seal-out-mice', 'guide/mouse-traps', 'guide/rat-or-mouse', 'guide/rodent-poison', 'pest/mice'],
  sources: [
    { label: 'CAA-Québec, souris ou rat dans la maison', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat' },
    { label: 'Internet Center for Wildlife Damage Management, Noises', url: 'https://icwdm.org/identification/noises/' },
    { label: 'University of California IPM, House Mouse', url: 'https://ipm.ucanr.edu/home-and-landscape/house-mouse/' },
    { label: 'McGill University, Dead Mouse Smell', url: 'https://www.mcgill.ca/oss/article/environment-you-asked/can-you-remove-dead-mouse-smell-without-putting-holes-your-walls' },
    { label: 'Gouvernement du Québec, chauves-souris dans un bâtiment', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/quoi-faire-en-presence-de-chauves-souris-dans-un-batiment' },
    { label: 'Santé Canada, ozone', url: 'https://www.canada.ca/fr/sante-canada/services/qualite-air/contaminants-air-interieur/ozone.html' },
  ],
  text: {
    fr: {
      title: 'Souris dans les murs : bruits, nid et odeur de souris morte',
      description: "Un grattement la nuit, une odeur qui ne part pas? Comparez les bruits de souris, de rat, d'écureuil et de chauve-souris, puis voyez quoi faire du mur.",
      cardText: "Quel animal gratte à quelle heure, comment le confirmer et combien de temps dure l'odeur.",
      heading: 'Est-ce que ce sont des souris dans le mur?',
      summary: "Un grattement léger et rapide la nuit vient souvent d'une souris. En plein jour, pensez plutôt à un écureuil. Cherchez des crottes au pied du mur et posez des trappes à cet endroit. L'odeur d'une souris morte part d'elle-même, en quelques jours ou en quelques semaines.",
      sections: [
        {
          heading: 'Quel animal fait ce bruit, et à quelle heure',
          blocks: [
            {
              table: {
                caption: "Les bruits dans les murs et l'entretoit",
                head: ['Origine', 'Ce que vous entendez', 'Quand', 'Où'],
                rows: [
                  ['Souris', 'Grattement léger, course rapide, parfois de petits cris', 'Surtout la nuit', 'Murs, plafond, derrière les armoires'],
                  ['Rat', 'Grattement et pas plus lourds', 'Surtout la nuit', 'Sous-sol, vide sanitaire, parfois le plafond'],
                  ['Écureuil', 'Course au-dessus de votre tête', 'Le jour. Le polatouche, ou écureuil volant, sort la nuit', 'Entretoit'],
                  ['Chauve-souris', 'Petits cris, grattement, frottement', "Au coucher du soleil et à l'aube, ou quand il fait très chaud", "Entretoit, dessous de l'avant-toit, murs"],
                  ['Tuyau ou conduit', 'Le même son, répété à intervalles réguliers', "Quand l'eau coule ou que le chauffage part", 'Toujours au même endroit'],
                ],
              },
            },
            "Le bruit donne un indice, mais il ne permet pas d'identifier l'animal avec certitude, rappelle [CAA-Québec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat).",
            "On ne s'occupe pas des [écureuils](guide/squirrels-in-attic) ni des [chauves-souris](guide/bat-in-house). Appelez une entreprise spécialisée en faune, car [la Ville de Montréal](https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages) interdit de capturer, de déplacer ou de tuer un animal sauvage. Pour des chauves-souris, le [gouvernement du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/quoi-faire-en-presence-de-chauves-souris-dans-un-batiment) recommande de les faire sortir entre octobre et mai. Ne bouchez pas leurs accès en été, parce que les petits mourraient à l'intérieur.",
            "Les chauves-souris sont protégées, et certaines ont la rage. N'en touchez jamais une à mains nues. Si l'une d'elles vous a mordu, griffé ou touché, lavez la peau [15 minutes à l'eau et au savon](https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/prevenir-les-problemes-de-sante-causes-par-les-chauves-souris), puis [appelez Info-Santé au 811](https://www.quebec.ca/sante/problemes-de-sante/a-z/rage-chez-humain/a-propos) sans attendre.",
          ],
        },
        {
          heading: "Confirmer que c'est une souris",
          blocks: [
            {
              steps: [
                "Pendant deux soirs, notez l'heure du bruit et le mur d'où il vient.",
                "Cherchez des crottes de 3 à 6 mm au pied de ce mur, sous l'évier et derrière la cuisinière.",
                "Au coucher, étendez une mince couche de farine au sol, le long du mur. L'[Internet Center for Wildlife Damage Management](https://icwdm.org/species/rodents/house-mice/house-mouse-damage-identification/) propose ce truc pour repérer des souris. Le matin, cherchez des traces de pattes, puis ramassez la farine avec un essuie-tout humide.",
                "Ouvrez les armoires proches. Une odeur musquée fait penser à des souris plutôt qu'à des rats.",
              ],
            },
            "Si les crottes mesurent 13 mm ou plus, vous avez plutôt affaire à un rat.",
          ],
        },
        {
          heading: 'À quoi ressemble un nid de souris',
          blocks: [
            "C'est une boule lâche de papier déchiqueté, de tissu ou d'isolant, large de [10 à 15 cm](https://icwdm.org/species/rodents/house-mice/house-mouse-biology/). Le nid peut être dans le mur, où vous ne le verrez pas. Regardez aussi derrière les boîtes, dans un tiroir oublié, près du chauffe-eau, dans le garage et autour du tas de bois.",
            "Si vous en trouvez un, ne le secouez pas. Ouvrez les fenêtres et quittez la pièce 30 minutes. Mettez ensuite des gants, mouillez-le de désinfectant, attendez 10 minutes, puis jetez-le dans deux sacs fermés. Les étapes sont les mêmes que pour [nettoyer des crottes](guide/mouse-or-rat-droppings). Dans un chalet ou une remise, portez aussi un masque N95.",
          ],
        },
        {
          heading: 'Attraper des souris qui vivent dans un mur',
          blocks: [
            "Vous n'avez pas besoin d'ouvrir le mur. Les souris en sortent pour manger, et c'est à ce moment qu'on les prend.",
            {
              list: [
                "Posez une trappe par mètre le long de ce mur. S'il donne sur une autre pièce, faites les deux côtés. Notre guide des [trappes et appâts](guide/mouse-traps) montre comment les placer.",
                "Dans l'entretoit, mettez les trappes sur une surface plane, près des crottes, et seulement si vous pouvez y monter chaque jour. N'y posez pas de piège collant. Le Québec les interdit contre les chauves-souris, et une pourrait s'y prendre. Si l'isolant est de la vermiculite, n'y montez pas, car elle peut contenir de l'[amiante](https://www.canada.ca/fr/sante-canada/services/qualite-air/contaminants-air-interieur/risques-pour-sante-associes-amiante.html).",
                "Laissez le [poison](guide/rodent-poison) au magasin. Une souris s'éloigne peu de son nid, alors elle risque de mourir dans le mur.",
                "Bouchez [les trous par où elles entrent](guide/seal-out-mice) pendant que les trappes sont en place.",
              ],
            },
          ],
        },
        {
          heading: "L'odeur de souris morte dans un mur",
          blocks: [
            "L'[odeur](guide/dead-mouse-smell) rappelle la viande pourrie et ne part pas quand on aère. L'[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/managing-mice-and-rats) parle de jours pour une souris et de semaines pour un rat. L'[Université McGill](https://www.mcgill.ca/oss/article/environment-you-asked/can-you-remove-dead-mouse-smell-without-putting-holes-your-walls) compte plutôt quelques semaines pour une souris, le temps que la carcasse sèche.",
            {
              list: [
                "Trouvez l'endroit où ça sent le plus fort. Vérifiez ensuite l'entretoit, le sous-sol et le vide sanitaire, car la souris est peut-être à portée de main.",
                "Pour la ramasser, mettez des gants, vaporisez-la de désinfectant et attendez 10 minutes. Jetez-la dans deux sacs fermés.",
                "Un désodorisant couvre l'odeur en attendant.",
                "Ne louez pas de générateur d'ozone. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/qualite-air/contaminants-air-interieur/ozone.html) en déconseille l'usage dans les maisons.",
                "Si l'odeur rappelle plutôt l'urine, des souris vivent peut-être encore là. Si ça sent encore après un mois, faites venir quelqu'un.",
              ],
            },
            "Une odeur d'œufs pourris ou de chou bouilli peut venir d'une [fuite de gaz](https://www.rbq.gouv.qc.ca/vous-etes/citoyen/conseils-de-securite/a-la-maison/utilisation-du-propane). Sortez et appelez le 911.",
          ],
        },
        {
          heading: 'Quand nous appeler',
          blocks: [
            "Appelez-nous si vous entendez encore gratter après deux semaines de trappes, ou si un voisin entend la même chose. Dites-nous à quelle heure et dans quelles pièces, ça raccourcit la recherche.",
            "L'inspection est gratuite. Le prix du traitement des [souris](pest/mice) dépend entre autres des ouvertures à boucher. Si vous louez, écrivez d'abord au propriétaire.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que cogner sur le mur fait partir les souris?',
          answer: "Le bruit s'arrête un moment, puis il recommence. L'Université de Californie note que les souris s'habituent vite aux sons répétés. C'est aussi le problème des [appareils à ultrasons](guide/rodent-repellents).",
        },
        {
          question: 'Des souris dans les murs peuvent-elles causer un incendie?',
          answer: "C'est possible, parce qu'elles rongent parfois les fils électriques dans les murs. Si une prise chauffe ou si une lumière clignote sans raison, faites venir un électricien. S'il y a de la fumée ou une odeur de brûlé, sortez et appelez le 911.",
        },
        {
          question: 'Faut-il ouvrir le mur pour enlever une souris morte?',
          answer: "D'habitude, non. L'odeur finit par partir, et attendre coûte moins cher que refaire un mur. Ouvrir se justifie si l'odeur est insupportable et que vous savez exactement d'où elle vient. Dans un logement loué, c'est au propriétaire de décider.",
        },
        {
          question: 'Je ne les entends plus. Sont-elles parties?',
          answer: "Pas forcément, elles ont pu changer de mur. Attendez une semaine sans prise ni nouvelle crotte avant de le croire, et laissez les trappes au moins deux semaines.",
        },
      ],
    },
    en: {
      title: 'Mice in walls: noises, nests and dead mouse smell',
      description: 'Scratching at night, or a smell that will not go away? Compare mouse, rat, squirrel and bat noises, confirm what you have, and see what to do about it.',
      cardText: 'Which animal scratches at what hour, how to confirm it, and how long the smell lasts.',
      heading: 'Are those mice in the wall?',
      summary: 'Light, quick scratching at night is often a mouse. In broad daylight, think of a squirrel instead. Look for droppings at the base of the wall and set traps there. The smell of a dead mouse goes away on its own, in a few days or a few weeks.',
      sections: [
        {
          heading: 'Which animal makes that noise, and when',
          blocks: [
            {
              table: {
                caption: 'Noises in walls and attics',
                head: ['Source', 'What you hear', 'When', 'Where'],
                rows: [
                  ['Mouse', 'Light scratching, quick running, sometimes small squeaks', 'Mostly at night', 'Walls, ceiling, behind cabinets'],
                  ['Rat', 'Scratching and heavier steps', 'Mostly at night', 'Basement, crawl space, sometimes the ceiling'],
                  ['Squirrel', 'Running above your head', 'By day. Flying squirrels come out at night', 'Attic'],
                  ['Bat', 'Squeaks, scratching, rustling', 'At dusk and dawn, or on very hot days', 'Attic, under the eaves, walls'],
                  ['Pipe or duct', 'The same sound, repeated at regular intervals', 'When water runs or the heat comes on', 'Always in the same spot'],
                ],
              },
            },
            'Noise is a clue, but it cannot identify the animal for certain, says [CAA-Québec](https://www.caaquebec.com/en/advices/maintaining-a-home/guides/guide-to-animal-pests/mice-and-rats).',
            'We do not handle [squirrels](guide/squirrels-in-attic) or [bats](guide/bat-in-house). Call a company that specializes in wildlife, because [the City of Montreal](https://montreal.ca/en/topics/birds-and-other-wild-animals) prohibits capturing, relocating or killing a wild animal. For bats, the [Quebec government](https://www.quebec.ca/en/agriculture-environnement-et-ressources-naturelles/biodiversite/wildlife/living-with-wildlife/what-to-do-when-bats-are-found-in-a-building) recommends getting them out between October and May. Do not close off their way in during the summer, because the young would die inside.',
            'Bats are protected, and some carry rabies. Never touch one with bare hands. If one has bitten, scratched or touched you, wash the skin [with soap and water for 15 minutes](https://www.quebec.ca/en/health/advice-and-prevention/health-and-environment/preventing-health-problems-caused-by-bats), then [call Info-Santé at 811](https://www.quebec.ca/en/health/health-issues/a-z/rabies-in-humans/about) right away.',
          ],
        },
        {
          heading: 'Confirm that it is a mouse',
          blocks: [
            {
              steps: [
                'For two evenings, write down when you hear the noise and which wall it comes from.',
                'Look for droppings 3 to 6 mm long at the base of that wall, under the sink and behind the stove.',
                'At bedtime, spread a thin layer of flour on the floor along the wall. The [Internet Center for Wildlife Damage Management](https://icwdm.org/species/rodents/house-mice/house-mouse-damage-identification/) suggests this to spot mice. In the morning, look for paw prints, then pick up the flour with a damp paper towel.',
                'Open the nearest cabinets. A musky smell suggests mice rather than rats.',
              ],
            },
            'If the droppings are 13 mm or longer, you are more likely dealing with a rat.',
          ],
        },
        {
          heading: 'What a mouse nest looks like',
          blocks: [
            'It is a loose ball of shredded paper, fabric or insulation, [10 to 15 cm](https://icwdm.org/species/rodents/house-mice/house-mouse-biology/) wide. The nest may be inside the wall, where you will not see it. Look behind boxes too, in a forgotten drawer, near the water heater, in the garage and around the woodpile.',
            'If you find one, do not shake it. Open the windows and leave the room for 30 minutes. Then put on gloves, soak it with disinfectant, wait 10 minutes and throw it out in two closed bags. The steps are the same as for [cleaning up droppings](guide/mouse-or-rat-droppings). In a cottage or shed, wear an N95 mask as well.',
          ],
        },
        {
          heading: 'Catching mice that live in a wall',
          blocks: [
            'You do not need to open the wall. Mice come out to eat, and that is when you catch them.',
            {
              list: [
                'Set one trap per metre along that wall. If there is a room on the other side, do both sides. Our guide to [traps and bait](guide/mouse-traps) shows how to place them.',
                'In the attic, put traps on a flat surface near the droppings, and only if you can go up every day. Do not use a glue trap there. Quebec prohibits them against bats, and one could get caught. If the insulation is vermiculite, stay out, because it can contain [asbestos](https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html).',
                'Leave the [poison](guide/rodent-poison) at the store. A mouse stays close to its nest, so it is likely to die inside the wall.',
                'Seal [the holes they use to get in](guide/seal-out-mice) while the traps are out.',
              ],
            },
          ],
        },
        {
          heading: 'Dead mouse smell in a wall',
          blocks: [
            '[It smells](guide/dead-mouse-smell) like rotting meat and does not leave when you air out the room. [Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/managing-mice-and-rats) talks about days for a mouse and weeks for a rat. [McGill University](https://www.mcgill.ca/oss/article/environment-you-asked/can-you-remove-dead-mouse-smell-without-putting-holes-your-walls) expects a few weeks for a mouse, the time it takes the carcass to dry out.',
            {
              list: [
                'Find where the smell is strongest. Then check the attic, basement and crawl space, because the mouse may be within reach.',
                'To pick it up, put on gloves, spray it with disinfectant and wait 10 minutes. Throw it out in two closed bags.',
                'An air freshener covers the smell in the meantime.',
                'Do not rent an ozone generator. [Health Canada](https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/ozone.html) advises against using them in homes.',
                'If it smells more like urine, mice may still be living there. If it still smells after a month, have someone come and look.',
              ],
            },
            'A smell of rotten eggs or boiled cabbage can come from a [gas leak](https://www.rbq.gouv.qc.ca/en/you-are/citizen/safety-advice/at-home/propane-use/). Get out and call 911.',
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            'Call us if you still hear scratching after two weeks of trapping, or if a neighbour hears it too. Tell us what time and in which rooms, because it shortens the search.',
            'The inspection is free. The price of [mice](pest/mice) treatment depends partly on how many openings need sealing. If you rent, write to your landlord first.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Does banging on the wall make mice leave?',
          answer: 'The noise stops for a while, then it starts again. The University of California notes that mice quickly get used to repeated sounds. [Ultrasonic devices](guide/rodent-repellents) have the same problem.',
        },
        {
          question: 'Can mice in the walls start a fire?',
          answer: 'It is possible, because they sometimes chew electrical wires inside walls. If an outlet feels hot or a light flickers for no reason, call an electrician. If there is smoke or a burning smell, get out and call 911.',
        },
        {
          question: 'Do I have to open the wall to remove a dead mouse?',
          answer: 'Usually not. The smell does go away, and waiting costs less than rebuilding a wall. Opening it makes sense if the smell is unbearable and you know exactly where it comes from. In a rental, that decision belongs to the landlord.',
        },
        {
          question: 'I cannot hear them anymore. Are they gone?',
          answer: 'Not necessarily, since they may have moved to another wall. Wait for a week with nothing caught and no new droppings before you believe it, and leave the traps out for at least two weeks.',
        },
      ],
    },
  },
};

export default miceInWalls;
