import type { Guide } from '../types';

const winterInsects: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'boxelder-bugs',
  related: ['pest/house-flies', 'pest/boxelder-bugs', 'guide/bed-bug-look-alikes', 'guide/pest-calendar', 'guide/small-bugs', 'pest/ladybugs'],
  sources: [
    { label: 'Santé Canada, coccinelles', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/coccinelles.html' },
    { label: 'Santé Canada, mouches infestant les habitations', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/mouches-infestant-habitations.html' },
    { label: 'IRDA, Réseau-pommier, punaises pentatomides et punaise marbrée au Québec (PDF, 2024)', url: 'https://reseaupommier.irda.qc.ca/wp-content/uploads/2026/05/i19-les-punaises-pentatomides.pdf' },
    { label: 'Ville de Montréal, insectes nuisibles ou ravageurs', url: 'https://montreal.ca/sujets/insectes-nuisibles-ou-ravageurs' },
    { label: 'Penn State Extension, brown marmorated stink bug', url: 'https://extension.psu.edu/brown-marmorated-stink-bug' },
    { label: 'Penn State Extension, western conifer seed bug', url: 'https://extension.psu.edu/western-conifer-seed-bug' },
  ],
  text: {
    fr: {
      title: 'Mouches, coccinelles et punaises dans la maison en hiver',
      description: "Grosses mouches lentes, coccinelles orange ou punaises en bouclier aux fenêtres en janvier : un tableau pour les reconnaître et quoi faire sans les écraser.",
      cardText: "Pollénie, coccinelle asiatique ou punaise marbrée : laquelle est à votre fenêtre et pourquoi l'aspirateur suffit.",
      heading: "Pourquoi des mouches et des coccinelles sortent-elles en plein hiver?",
      summary: "Ces insectes sont entrés dans vos murs à l'automne pour y passer l'hiver. Quand le soleil chauffe la façade, ils se réveillent et vont vers la fenêtre. Passez l'aspirateur et jetez le sac. Ils ne se reproduisent pas dans la maison, et un insecticide n'arrêtera pas les prochains.",
      sections: [
        {
          heading: 'Lequel avez-vous à la fenêtre?',
          blocks: [
            {
              table: {
                caption: "Cinq insectes qui passent l'hiver dans les murs",
                head: ['Insecte', 'Taille', 'À quoi on le reconnaît', "Si on l'écrase ou le dérange"],
                rows: [
                  ['[Mouche de grenier](pest/cluster-flies) (pollénie)', '8 à 10 mm', "Grosse mouche gris foncé, lente, ailes repliées une sur l'autre", 'Elle sent mauvais et tache'],
                  ['[Coccinelle asiatique](pest/ladybugs)', '6 à 10 mm', 'Jaune moutarde à rouge orangé, marque en M derrière la tête', 'Liquide orangé qui tache en jaune'],
                  ['[Punaise marbrée](pest/stink-bugs)', '12 à 17 mm', 'Brun marbré, en forme de bouclier, bandes pâles sur les antennes', 'Forte odeur'],
                  ['[Punaise occidentale des cônes](pest/conifer-seed-bugs)', '16 à 19 mm', 'Brun-roux, allongée, pattes arrière élargies comme une feuille', '[Odeur de pin](https://extension.usu.edu/planthealth/ipm/structural-pest-id-guide/western-conifer-seed-bug)'],
                  ["[Punaise de l'érable](pest/boxelder-bugs)", 'Environ 13 mm', 'Noire à lignes rouges', 'Tache rouge'],
                ],
              },
            },
            "La punaise des cônes fait peur parce qu'elle bourdonne fort en volant. Un seul cas de piqûre a été rapporté dans le monde, selon l'université Penn State.",
            "Aucun de ces insectes ne boit de sang. Si le vôtre est brun, plat, sans ailes et plus petit que 7 mm, comparez-le plutôt avec les [insectes qu'on prend pour des punaises de lit](guide/bed-bug-look-alikes).",
          ],
        },
        {
          heading: 'Ce qui les fait sortir en janvier',
          blocks: [
            "En septembre et en octobre, ils se chauffent sur les murs exposés au sud et à l'ouest. Ensuite ils se glissent dans une fente du revêtement ou sous l'avant-toit et s'installent dans le mur ou l'entretoit.",
            "Il fait -10 °C dehors, mais une façade en plein soleil est bien plus chaude. La coccinelle asiatique redevient active vers 10 °C, selon le [ministère de l'Agriculture du Québec](https://www.quebec.ca/blogue/details/coccinelles-asiatiques-quand-malheur-uns-fait-bonheur-autres). Celles qui sont du côté du salon aboutissent chez vous.",
            "Attendez-vous à en revoir. Santé Canada prévoit une vague plus importante de coccinelles pendant plusieurs jours à la fin de l'hiver ou au début du printemps, quand elles cherchent à sortir pour se reproduire.",
          ],
        },
        {
          heading: 'Quoi faire maintenant',
          blocks: [
            {
              steps: [
                "Passez l'aspirateur sur tous ceux que vous voyez, y compris les morts au bord des fenêtres.",
                "Fermez le sac et jetez-le aussitôt. Sinon, les coccinelles en ressortent et les punaises marbrées parfument l'appareil pour un bout de temps.",
                "Prenez un verre et un carton pour les punaises posées sur un rideau ou un mur peint. Écrasées, elles tachent ou empestent.",
                "Regardez d'où ils sortent : dessous de plinthe, contour de fenêtre, ventilateur de salle de bain, plafonnier.",
                "Bouchez ces fentes de l'intérieur avec du scellant. Ne bloquez pas la grille du ventilateur.",
              ],
            },
            "Contre les pollénies, Santé Canada mentionne aussi des pièges à poser dans la fenêtre. Ils contiennent une poudre qui retient les mouches.",
          ],
        },
        {
          heading: "Pourquoi l'insecticide règle peu de chose à l'intérieur",
          blocks: [
            "Le produit tue les insectes posés sur le mur, et ceux qui dorment derrière sortent ensuite. [Penn State](https://extension.psu.edu/brown-marmorated-stink-bug) l'explique pour la punaise marbrée. Une bombe insecticide tue celles qui sont dans la pièce, puis d'autres arrivent peu après l'aération. Vaporiser les fissures ne les arrête pas non plus.",
            "Traiter l'intérieur du mur peut créer un autre problème. Des [anthrènes](pest/carpet-beetles) et des [dermestes](pest/larder-beetles) viennent parfois manger les insectes morts. Les anthrènes s'attaquent ensuite aux lainages.",
            "Quelques insecticides nomment la coccinelle asiatique dans le [registre des étiquettes de Santé Canada](https://pr-rp.hc-sc.gc.ca/ls-re/index-fra.php). En aérosol domestique, ils tuent seulement celles que le jet touche, et l'aspirateur les ramasse aussi bien. Il existe aussi des produits contre les pollénies, pour les infestations graves. Avant d'acheter, vérifiez que l'étiquette porte un numéro d'homologation et nomme l'insecte.",
          ],
        },
        {
          heading: "Fermer les murs sud et ouest avant l'automne",
          blocks: [
            "Commencez par les façades au soleil, car celles à l'ombre en reçoivent beaucoup moins. Visez la mi-août, avant l'arrivée des pollénies.",
            {
              list: [
                'Calfeutrez le contour des fenêtres et des portes, puis les fentes du revêtement.',
                "Regardez sous l'avant-toit et posez un grillage fin derrière les évents de soffite.",
                "Scellez le passage des tuyaux, des câbles et du gaz.",
                'Réparez les moustiquaires et changez les coupe-froid usés.',
                "Enlevez le climatiseur de fenêtre ou couvrez-le.",
              ],
            },
            "Si vous louez, envoyez au propriétaire une photo des insectes et de la fenêtre dès cet hiver. Le travail se fait dehors, souvent avec une échelle, et il aura l'été pour le planifier.",
          ],
        },
        {
          heading: 'La punaise marbrée est établie à Montréal',
          blocks: [
            "On l'appelle aussi punaise diabolique. Son établissement en ville a été confirmé en 2018, selon une [fiche de l'IRDA](https://reseaupommier.irda.qc.ca/wp-content/uploads/2026/05/i19-les-punaises-pentatomides.pdf), l'institut québécois de recherche en agroenvironnement. La fiche, mise à jour en avril 2024, parle de quelques captures par année dans les zones agricoles de la Montérégie et des Laurentides, sans dommage aux cultures.",
            "Pour vous, c'est surtout une affaire d'odeur. La [Ville de Montréal](https://montreal.ca/sujets/insectes-nuisibles-ou-ravageurs) dit qu'elle ne présente aucun danger pour la santé des gens ou des animaux et qu'elle ne peut pas se reproduire à l'intérieur. Son odeur peut quand même faire couler le nez ou irriter les yeux des personnes sensibles, selon Penn State. Évitez de l'écraser sur la peau, qui peut s'irriter.",
          ],
        },
        {
          heading: 'Quand nous appeler',
          blocks: [
            "Trois mouches par semaine en février ne valent pas une visite. Appelez si vous en ramassez des dizaines chaque semaine, si elles reviennent malgré le calfeutrage ou si vous ne savez pas ce que c'est. [Envoyez une photo](whatsapp), on vous dira quel insecte vous avez. L'inspection est gratuite et vous saurez le prix avant qu'on touche à quoi que ce soit.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que la coccinelle asiatique mord?',
          answer: "Elle peut mordre légèrement quand on la prend dans les doigts, selon [CAA-Québec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-coccinelle-asiatique). D'après Santé Canada, elle ne pique pas et ne transmet pas de maladie. Utilisez un papier plutôt que la main, et vous éviterez aussi le liquide jaune.",
        },
        {
          question: 'Mon chat a mangé une coccinelle, est-ce grave?',
          answer: "Une seule, probablement pas, mais regardez dans sa gueule. Le liquide de la coccinelle asiatique peut y laisser une brûlure, selon [Penn State](https://extension.psu.edu/multicolored-asian-lady-beetle), et le [MAPAQ](https://www.quebec.ca/blogue/details/coccinelles-asiatiques-quand-malheur-uns-fait-bonheur-autres) écrit que les coccinelles sont toxiques pour les animaux qui les avalent. Appelez le vétérinaire si vous en voyez une collée au palais, ou si le chat bave, vomit ou refuse de manger. Passez l'aspirateur avant qu'il en mange d'autres.",
        },
        {
          question: "L'huile de menthe poivrée les éloigne-t-elle?",
          answer: "Pas longtemps. CAA-Québec juge l'effet des odeurs fortes, comme la menthe poivrée ou la citronnelle, variable et souvent temporaire. Gardez votre argent pour un tube de scellant.",
        },
      ],
    },
    en: {
      title: 'Cluster flies, ladybugs and stink bugs in the house',
      description: 'Slow flies, orange ladybugs or shield-shaped bugs at the window in January? A table to tell them apart, and how to get rid of them without crushing any.',
      cardText: 'Cluster fly, Asian lady beetle or stink bug: which one is at your window, and why a vacuum is enough.',
      heading: 'Why are flies and ladybugs coming out in the middle of winter?',
      summary: 'These insects got into your walls in fall to spend the winter there. When the sun warms the outside wall, they wake up and head for the window. Vacuum them and throw out the bag. They do not breed in the house, and insecticide will not stop the next ones.',
      sections: [
        {
          heading: 'Which one is at your window?',
          blocks: [
            {
              table: {
                caption: 'Five insects that spend the winter in walls',
                head: ['Insect', 'Size', 'How to recognize it', 'If you crush or bother it'],
                rows: [
                  ['[Cluster fly](pest/cluster-flies)', '8 to 10 mm', 'Big, slow, dark grey fly with wings folded one over the other', 'It smells and stains'],
                  ['[Asian lady beetle](pest/ladybugs)', '6 to 10 mm', 'Mustard yellow to reddish orange, with an M behind the head', 'Orange liquid that leaves yellow stains'],
                  ['[Brown marmorated stink bug](pest/stink-bugs)', '12 to 17 mm', 'Marbled brown, shaped like a shield, pale bands on the antennae', 'Strong smell'],
                  ['[Western conifer seed bug](pest/conifer-seed-bugs)', '16 to 19 mm', 'Reddish brown and long, back legs flared like a leaf', '[Smells like pine](https://extension.usu.edu/planthealth/ipm/structural-pest-id-guide/western-conifer-seed-bug)'],
                  ['[Boxelder bug](pest/boxelder-bugs)', 'About 13 mm', 'Black with red lines', 'Red stain'],
                ],
              },
            },
            'The conifer seed bug scares people because it buzzes loudly when it flies. A single bite has been recorded worldwide, according to Penn State University.',
            'None of these insects drinks blood. If yours is brown, flat, wingless and under 7 mm, compare it with the [bugs that look like bed bugs](guide/bed-bug-look-alikes).',
          ],
        },
        {
          heading: 'What brings them out in January',
          blocks: [
            'In September and October they sun themselves on south and west walls. Then they slip into a gap in the siding or under the eaves and settle in the wall or attic.',
            "It can be -10 °C outside while a wall in full sun is a lot warmer than that. Asian lady beetles become active at about 10 °C, according to [Quebec's agriculture ministry](https://www.quebec.ca/blogue/details/coccinelles-asiatiques-quand-malheur-uns-fait-bonheur-autres) (in French). The ones on the living room side of the wall end up in your living room.",
            'Expect to see more. Health Canada warns of a larger wave of ladybugs lasting several days in late winter or early spring, when they try to get back outside to mate.',
          ],
        },
        {
          heading: 'What to do now',
          blocks: [
            {
              steps: [
                'Vacuum up every one you see, including the dead ones on the window sills.',
                'Seal the bag and throw it out right away. Ladybugs will crawl back out of it, and stink bugs leave their smell in the vacuum for a while.',
                'Use a glass and a piece of cardboard for bugs sitting on a curtain or a painted wall. They stain or stink when crushed.',
                'Look for the spot they come from: under a baseboard, around window trim, a bathroom fan, a ceiling light.',
                'Caulk those gaps from the inside. Leave the fan grille open.',
              ],
            },
            'For cluster flies, Health Canada also mentions traps that go in the window. They hold a powder that the flies sink into.',
          ],
        },
        {
          heading: 'Why spraying indoors does little',
          blocks: [
            'The spray kills the bugs sitting on the wall, and the ones asleep behind it come out later. [Penn State](https://extension.psu.edu/brown-marmorated-stink-bug) explains it for stink bugs. A fogger kills the ones in the room, then more come out soon after you air it. Spraying into the cracks does not stop them either.',
            'Treating inside the wall can create a second problem. [Carpet beetles](pest/carpet-beetles) and [larder beetles](pest/larder-beetles) sometimes come to feed on the dead insects. Carpet beetles then move on to your woollens.',
            "A few insecticides name the Asian lady beetle in [Health Canada's label registry](https://pr-rp.hc-sc.gc.ca/ls-re/index-eng.php). The household spray cans only kill the ones the spray hits, and a vacuum picks those up as well. There are also products for severe cluster fly infestations. Before you buy one, check that the label has a registration (PCP) number and names the insect.",
          ],
        },
        {
          heading: 'Seal the south and west walls before fall',
          blocks: [
            'Start with the walls that get sun, because shaded ones attract far fewer. Aim to finish by mid-August, before the cluster flies arrive.',
            {
              list: [
                'Caulk around windows and doors, then the gaps in the siding.',
                'Look under the eaves and put fine mesh behind the soffit vents.',
                'Seal around pipes, cables and the gas line where they enter the house.',
                'Repair the screens and replace worn weatherstripping.',
                'Take out the window air conditioner or cover it.',
              ],
            },
            'If you rent, send your landlord a photo of the bugs and the window this winter. The work is done outside, often on a ladder, and your landlord will have the summer to plan it.',
          ],
        },
        {
          heading: 'The stink bug has settled in Montreal',
          blocks: [
            "The brown marmorated stink bug was confirmed as established in the city in 2018, according to a [fact sheet from IRDA](https://reseaupommier.irda.qc.ca/wp-content/uploads/2026/05/i19-les-punaises-pentatomides.pdf) (in French), Quebec's agri-environment research institute. The sheet, updated in April 2024, reports a few catches a year in the farming areas of Montérégie and the Laurentians, with no crop damage. In French it is called punaise marbrée or punaise diabolique.",
            'At home, the smell is the main complaint. The [City of Montreal](https://montreal.ca/en/topics/insect-pests) says this bug poses no danger to human or animal health and cannot reproduce inside buildings. The smell can still give sensitive people a runny nose or irritated eyes, according to Penn State. Avoid crushing one on your skin, because it can cause a rash.',
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            'Three flies a week in February are not worth a visit. Call if you are picking up dozens every week, if they come back after you have caulked, or if you cannot tell what they are. [Send us a photo](whatsapp) and we will tell you which insect you have. The inspection is free, and you will know the price before we touch anything.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do Asian lady beetles bite?',
          answer: 'They can bite lightly if you pick them up, according to [CAA-Québec](https://www.caaquebec.com/en/advices/maintaining-a-home/guides/guide-to-insect-pests/asian-lady-beetles). Health Canada says they do not sting or spread disease. Use a piece of paper instead of your fingers, and you will avoid the yellow liquid too.',
        },
        {
          question: 'My cat ate a ladybug. Is that serious?',
          answer: 'One is probably nothing to worry about, but look inside its mouth. The fluid from an Asian lady beetle can leave a burn there, according to [Penn State](https://extension.psu.edu/multicolored-asian-lady-beetle), and the Quebec agriculture ministry, [MAPAQ](https://www.quebec.ca/blogue/details/coccinelles-asiatiques-quand-malheur-uns-fait-bonheur-autres) (page in French), says ladybugs are toxic to animals that swallow them. Call the vet if you see one stuck to the roof of its mouth, or if the cat drools, vomits or stops eating. Vacuum up the rest before it eats more.',
        },
        {
          question: 'Does peppermint oil keep them away?',
          answer: 'Not for long. CAA-Québec says strong smells such as peppermint or citronella give mixed results that often wear off. Spend the money on a tube of caulking.',
        },
      ],
    },
  },
};

export default winterInsects;
