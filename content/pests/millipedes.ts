import type { Pest } from '../types';

const millipedes: Pest = {
  updated: '2026-12-25',
  related: ['pest/centipedes', 'pest/woodlice', 'pest/earwigs', 'guide/pest-calendar'],
  sources: [
    { label: 'Santé Canada, scolopendres, mille-pattes et cloportes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/scolopendres-mille-pattes-et-cloportes.html' },
    { label: 'Brousseau et Raymond-Léonard, myriapodes du Maine à la Gaspésie (PDF, 2025)', url: 'https://www.acadianes.ca/journal/papers/Brousseau_22_16-23.pdf' },
    { label: 'University of Wisconsin Extension, millipedes', url: 'https://hort.extension.wisc.edu/articles/millipedes/' },
    { label: 'University of Kentucky, centipedes and millipedes', url: 'https://entomology.mgcafe.uky.edu/ef645' },
    { label: 'Ohio State University Extension, centipedes', url: 'https://ohioline.osu.edu/factsheet/ENT-50' },
    { label: 'Merck Manual, centipede and millipede bites', url: 'https://www.merckmanuals.com/en-ca/home/injuries-and-poisoning/bites-and-stings/centipede-and-millipede-bites' },
  ],
  text: {
    fr: {
      title: 'Mille-pattes dans la maison : lequel avez-vous?',
      description: "Le mille-pattes brun qui s'enroule vient du jardin et meurt en 2 ou 3 jours. Celui qui file sur le mur est une scutigère. Comment savoir et quoi faire.",
      heading: 'Mille-pattes dans la maison',
      summary: "S'il file sur le mur avec de longues pattes, c'est une [scutigère](pest/centipedes). S'il est brun, lent et s'enroule quand on le dérange, c'est un vrai mille-pattes, venu du jardin. Celui-là ne mord pas et meurt en 2 ou 3 jours. Balayez-le, puis bouchez la fente par où il entre.",
      imageCaption: 'Un mille-pattes a deux paires de pattes sur presque tous ses segments.',
      facts: [
        { label: 'Taille', value: 'Environ 2,5 cm' },
        { label: 'Danger', value: 'Ne mord pas' },
        { label: 'Arrive', value: "Fin d'été, automne, temps pluvieux" },
        { label: 'À l\'intérieur', value: 'Meurt en 2 ou 3 jours' },
      ],
      signs: [
        {
          title: 'Un petit cylindre brun, très lent',
          text: "Ses pattes sont si courtes qu'il a l'air de glisser. Dérangé, il se replie sur lui-même.",
        },
        {
          title: 'Plusieurs le matin, au même endroit',
          text: "Ils marchent la nuit et cherchent un coin humide au lever du jour. Vous les trouvez alors au sous-sol, sur le plancher du garage ou près d'une porte.",
        },
        {
          title: 'Des petits tas de corps secs',
          text: "L'air de la maison les déshydrate. On les retrouve souvent morts en groupe, pas très loin de la fente qui les a laissés entrer.",
        },
        {
          title: 'Rien pendant des mois, puis une vague',
          text: "Ça arrive surtout en automne, parfois après de grosses pluies. Le reste de l'année, ils sont dans la terre et vous ne les voyez pas.",
        },
      ],
      actNow: [
        "Prenez-en un en photo de près, de côté. Un corps rond et des pattes courtes confirment que c'est un vrai mille-pattes.",
        "Ramassez les autres avec un balai ou l'aspirateur. À la main, mettez des gants.",
        "Notez où ils sont le plus nombreux. L'entrée est probablement à côté : bas de porte, cadre de fenêtre ou fissure.",
        "Posez un coupe-froid sous la porte et du scellant dans la fissure.",
        "Enlevez les feuilles mortes, les planches et les pots appuyés contre la fondation.",
      ],
      treatment: [
        "Un vrai mille-pattes ne justifie presque jamais un exterminateur. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/scolopendres-mille-pattes-et-cloportes.html) ne recommande pas de pesticide contre ceux qui sont entrés, puisqu'ils meurent vite de déshydratation. Le balai fait le même travail, et la fente bouchée empêche les suivants de passer.",
        "La situation change s'il y en a encore après plusieurs semaines. Selon Santé Canada, leur présence soutenue peut révéler un grave problème d'humidité ou du bois pourri quelque part. Il faut trouver l'eau, car le bois mouillé attire aussi les [fourmis charpentières](pest/carpenter-ants).",
        "Appelez-nous si vous n'arrivez pas à savoir lequel vous avez, si ce sont des scutigères qui reviennent chaque semaine, ou si vous ne trouvez pas l'entrée. On identifie l'animal, on inspecte le sous-sol et la fondation, puis on vous dit si un traitement servirait à quelque chose. S'il en faut un, le produit est homologué par Santé Canada et tout le monde sort pendant l'application.",
        "Le prix pour les mille-pattes se donne par téléphone, et une photo [par WhatsApp](whatsapp) suffit souvent pour l'identification. Avant une visite, laissez-en quelques-uns dans un pot et ne balayez pas le coin où ils arrivent.",
      ],
      identification: [
        "Au Québec, « mille-pattes » peut vouloir dire trois animaux différents, et aucun n'est un insecte. Celui qui court sur les murs du sous-sol est la scutigère. Le vrai mille-pattes arrive du jardin.",
        {
          table: {
            caption: 'Vrai mille-pattes, scutigère ou lithobie',
            head: ['Animal', 'Corps', 'Pattes', 'Quand on le dérange', 'Quoi faire'],
            rows: [
              ['Vrai mille-pattes', 'Brun, rond, environ 2,5 cm', 'Courtes, deux paires par segment', "Lent, il s'enroule", "Balayer, boucher l'entrée"],
              ['[Scutigère](pest/centipedes)', 'Plat, jaune sale, trois lignes foncées', '15 paires, très longues et rayées', 'Elle file sur le mur', "Assécher et chercher les insectes qu'elle mange"],
              ['Lithobie, ou centipède des pierres', 'Plat, brun rougeâtre, environ 2,5 cm', '15 paires, bien plus courtes', 'Elle court se cacher au sol', 'La mettre dehors, boucher la fissure'],
            ],
          },
        },
        "La lithobie vit dehors, sous les pierres, et meurt assez vite dans un bâtiment sec. De ces trois animaux, seule la scutigère peut passer toute sa vie chez vous.",
      ],
      lifecycle: [
        { title: 'Jeunes', text: "Ils sortent d'un œuf et ressemblent aux adultes en plus petit. Ils grandissent à chaque mue." },
        { title: 'Adultes', text: "La plupart des espèces ont entre 30 et 300 pattes. Ils mangent des feuilles mortes et du bois en décomposition." },
        { title: 'Automne', text: "Des groupes quittent les boisés et les terrains en friche la nuit. Le matin, ils se retrouvent au pied des maisons." },
        { title: 'Dans la maison', text: "L'air est trop sec pour eux. Ils meurent en 2 ou 3 jours, sauf dans un coin vraiment mouillé." },
      ],
      hidingPlaces: [
        'Sous les feuilles mortes et le paillis, contre la fondation',
        'Sous les pots de fleurs et les planches posées par terre',
        'Derrière le revêtement extérieur, au bas du mur',
        'Sur le plancher du garage, près de la grande porte',
        'Dans les coins frais et humides du sous-sol',
        'Dans un vide sanitaire humide',
      ],
      health: [
        "Les mille-pattes ne mordent pas. Quand ils se sentent menacés, plusieurs espèces dégagent un liquide malodorant qui peut irriter la peau comme une brûlure, selon l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef645). Lavez la peau avec beaucoup d'eau et de savon.",
        "Le [Manuel Merck](https://www.merckmanuals.com/en-ca/home/injuries-and-poisoning/bites-and-stings/centipede-and-millipede-bites) ajoute que ce liquide rend l'œil rouge, enflé et douloureux si on se frotte. Rincez l'œil à l'eau tout de suite, puis appelez le Centre antipoison du Québec au 1 800 463-5060. Pour une réaction de la peau qui vous inquiète, Info-Santé répond au 811.",
      ],
      prevention: [
        { title: 'Bouchez avant septembre', text: "Scellez les fissures de la fondation et le tour des fenêtres du sous-sol. Vérifiez aussi le bas du revêtement, parce qu'ils grimpent dessous." },
        { title: 'Regardez sous les portes', text: "Si vous voyez le jour sous la porte du garage ou du sous-sol, un mille-pattes passe. Un coupe-froid règle ça." },
        { title: 'Changez de paillis', text: "Un paillis grossier laisse mieux passer l'eau qu'un paillis fin. Gardez-le loin du mur : ils peuvent s'y reproduire." },
        { title: 'Laissez sécher la terre', text: "Espacez les arrosages près de la maison et réparez le robinet extérieur qui coule." },
        { title: 'Asséchez le sous-sol', text: "Branchez un déshumidificateur, ou un petit ventilateur dans le coin humide. Les [cloportes](pest/woodlice) ont besoin de la même humidité." },
      ],
      extraSections: [
        {
          heading: 'Pourquoi il y en a des dizaines d\'un coup',
          blocks: [
            "Les mille-pattes vivent dans la terre, là où il y a beaucoup de feuilles mortes. À la fin de l'été et en automne, ou quand il pleut longtemps, ils se déplacent en groupe. L'Université du Wisconsin dit qu'ils sont parfois des milliers à s'accumuler autour d'une maison. Les entomologistes du Kentucky admettent qu'on ne sait pas exactement ce qui déclenche ces déplacements.",
            "Une maison près d'un boisé ou d'un terrain vague en verra donc plus. Au sud de Montréal, une espèce est [très abondante dans la forêt du mont Saint-Bruno](https://www.acadianes.ca/journal/papers/Brousseau_22_16-23.pdf), d'après un article scientifique de 2025.",
          ],
        },
        {
          heading: 'Insecticide, fumigène ou terre de diatomées',
          blocks: [
            "Vaporiser le plancher du sous-sol tue des animaux qui seraient morts tout seuls en quelques jours. Une [bombe insecticide](guide/bug-bombs) ne bouche aucune fissure, et Santé Canada a révoqué l'homologation de celles qui étaient vendues pour la maison.",
            "La terre de diatomées peut aider dans une fissure sèche, à condition d'acheter un produit homologué. Notre guide explique [où en mettre et où l'éviter](guide/diatomaceous-earth). Dehors, laissez vivre les mille-pattes : ils décomposent les feuilles mortes et Santé Canada conseille de les tolérer autant que possible.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les mille-pattes de maison sont dangereux?',
          answer: "Le vrai mille-pattes ne mord pas, mais son liquide peut irriter la peau et les yeux. La [scutigère](pest/centipedes) peut mordre si on la prend dans la main. C'est rare, et la douleur ressemble au pire à une piqûre d'abeille.",
        },
        {
          question: 'Est-ce que les mille-pattes se reproduisent dans la maison?',
          answer: "Pas dans une maison sèche, ils meurent avant. Ils se reproduisent dehors, dans la terre et le paillis humides. La scutigère, elle, peut se reproduire à l'intérieur.",
        },
        {
          question: 'Est-ce que les mille-pattes abîment la maison?',
          answer: "Non. Santé Canada les classe parmi les arthropodes inoffensifs. Ils peuvent se nourrir de bois déjà pourri, et c'est alors la fuite d'eau qu'il faut réparer.",
        },
        {
          question: 'Combien de temps dure une invasion de mille-pattes?',
          answer: "Ceux qui sont entrés vivent 2 ou 3 jours. D'autres peuvent arriver tant que le temps reste doux et mouillé dehors, alors continuez de balayer le matin et fermez les accès un par un.",
        },
        {
          question: 'Combien coûte un exterminateur pour des mille-pattes?',
          answer: "Le prix pour des [scutigères](pest/centipedes) dépend du travail à faire. Pour de vrais mille-pattes, une visite est rarement utile. Envoyez d'abord une photo. Si c'est bien un vrai mille-pattes, le balai devrait suffire.",
        },
      ],
    },
    en: {
      title: 'Millipedes in the house: how to get rid of them',
      description: 'A slow brown millipede that curls up came from the yard and dies in 2 to 3 days. A fast one with long legs is a house centipede. How to tell which you have.',
      heading: 'Millipedes in the house',
      summary: 'If it races along the wall on long legs, it is a [house centipede](pest/centipedes). If it is brown, slow and curls up when disturbed, it is a millipede from the yard. Millipedes do not bite, and they die within 2 to 3 days indoors. Sweep them up and seal the gap.',
      imageCaption: 'A millipede has two pairs of legs on almost every segment.',
      facts: [
        { label: 'Size', value: 'About 2.5 cm' },
        { label: 'Danger', value: 'Does not bite' },
        { label: 'Shows up', value: 'Late summer, fall, wet weather' },
        { label: 'Indoors', value: 'Dies in 2 to 3 days' },
      ],
      signs: [
        {
          title: 'A small brown cylinder, very slow',
          text: 'The legs are so short that it seems to glide. Disturb it and it curls up.',
        },
        {
          title: 'Several in the morning, same spot',
          text: 'They walk at night and look for somewhere damp when the sun comes up. That is when you find them in the basement, on the garage floor or by a door.',
        },
        {
          title: 'Little piles of dried bodies',
          text: 'Indoor air dries them out. They are often found dead in a group, close to the gap that let them in.',
        },
        {
          title: 'Nothing for months, then a wave',
          text: 'It happens mostly in fall, sometimes after heavy rain. The rest of the year they are in the soil and you never see them.',
        },
      ],
      actNow: [
        'Take a close photo of one from the side. A round body with short legs means you have a true millipede.',
        'Sweep or vacuum up the rest. If you use your hands, wear gloves.',
        'Note where you find the most. The way in is probably next to it: a door sill, a window frame or a crack.',
        'Put a sweep on the door and caulk the crack.',
        'Clear away dead leaves, boards and pots sitting against the foundation.',
      ],
      treatment: [
        'Millipedes almost never justify an exterminator. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/centipedes-millipedes-sowbugs-pillbugs.html) does not recommend pesticide on the ones that got in, since they soon die of dehydration. A broom does the same job, and a sealed gap stops the next ones.',
        'It is a different story if you still have them after several weeks. Health Canada says millipedes that persist indoors may point to a serious moisture problem or to rotting wood somewhere. Find the water, because wet wood also attracts [carpenter ants](pest/carpenter-ants).',
        'Call us if you cannot tell which one you have, if they turn out to be house centipedes that come back every week, or if you cannot find the way in. We identify the animal, inspect the basement and foundation, and tell you if a treatment would help at all. If one is needed, the product is registered by Health Canada and everyone leaves while we apply it.',
        'We give the price for millipedes by phone, and a photo [on WhatsApp](whatsapp) is often enough to identify them. Before a visit, keep a few in a jar and leave the corner where they show up unswept.',
      ],
      identification: [
        'Three different animals get called millipedes or centipedes, and none of them is an insect. The one that runs along basement walls is the house centipede. The true millipede comes in from the yard.',
        {
          table: {
            caption: 'Millipede, house centipede or stone centipede',
            head: ['Animal', 'Body', 'Legs', 'When disturbed', 'What to do'],
            rows: [
              ['Millipede', 'Brown, round, about 2.5 cm', 'Short, two pairs per segment', 'Slow, curls up', 'Sweep up, seal the gap'],
              ['[House centipede](pest/centipedes)', 'Flat, dirty yellow, three dark lines', '15 pairs, very long and banded', 'Races along the wall', 'Dry the room and find the insects it eats'],
              ['Stone centipede', 'Flat, reddish brown, about 2.5 cm', '15 pairs, much shorter', 'Runs for cover on the floor', 'Put it outside, seal the crack'],
            ],
          },
        },
        'Stone centipedes live outside under rocks and die fairly quickly in a dry building. Of the three, only the house centipede can spend its whole life in your home.',
      ],
      lifecycle: [
        { title: 'Young', text: 'They hatch from eggs and look like small adults. They get bigger each time they moult.' },
        { title: 'Adults', text: 'Most species have between 30 and 300 legs. They eat dead leaves and decaying wood.' },
        { title: 'Fall', text: 'Groups leave woods and overgrown lots at night. By morning they have collected around the base of houses.' },
        { title: 'Indoors', text: 'The air is too dry for them. They die in 2 to 3 days unless they find a spot that is really wet.' },
      ],
      hidingPlaces: [
        'Under dead leaves and mulch against the foundation',
        'Under flower pots and boards lying on the ground',
        'Behind the siding at the bottom of the wall',
        'On the garage floor near the big door',
        'In cool, damp basement corners',
        'In a damp crawl space',
      ],
      health: [
        'Millipedes do not bite. When threatened, many species release a smelly fluid that can irritate skin like a burn, according to the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef645). Wash it off with plenty of soap and water.',
        'The [Merck Manual](https://www.merckmanuals.com/en-ca/home/injuries-and-poisoning/bites-and-stings/centipede-and-millipede-bites) adds that the fluid makes an eye red, swollen and painful if you rub it in. Rinse the eye with water right away, then call the Quebec Poison Control Centre at 1 800 463-5060. For a skin reaction that worries you, Info-Santé answers at 811.',
      ],
      prevention: [
        { title: 'Seal up before September', text: 'Caulk foundation cracks and the frames of basement windows. Check the bottom edge of the siding too, because they crawl up under it.' },
        { title: 'Look under your doors', text: 'If you can see daylight under the garage or basement door, a millipede can get through. A door sweep fixes that.' },
        { title: 'Switch your mulch', text: 'Coarse mulch drains better than fine mulch. Keep it away from the wall, since millipedes can breed in it.' },
        { title: 'Let the soil dry', text: 'Leave time between waterings near the house and repair an outdoor tap that drips.' },
        { title: 'Dry out the basement', text: 'Run a dehumidifier, or a small fan in the damp corner. [Woodlice](pest/woodlice) depend on the same moisture.' },
      ],
      extraSections: [
        {
          heading: 'Why dozens show up at once',
          blocks: [
            'Millipedes live in soil where dead leaves pile up. In late summer and fall, or during long wet spells, they move in groups. The University of Wisconsin says thousands of them sometimes collect around a home. Entomologists in Kentucky admit that nobody knows exactly what sets these movements off.',
            'A house beside woods or a vacant lot will therefore see more of them. South of Montreal, one species is [very abundant in the forest of Mont Saint-Bruno](https://www.acadianes.ca/journal/papers/Brousseau_22_16-23.pdf), according to a 2025 scientific paper.',
          ],
        },
        {
          heading: 'Sprays, foggers and diatomaceous earth',
          blocks: [
            'Spraying the basement floor kills animals that would have died on their own within days. A [bug bomb](guide/bug-bombs) does not close a single crack, and Health Canada has cancelled the registration of the ones sold for home use.',
            'Diatomaceous earth can help in a dry crack, as long as the product is registered. Our guide covers [where to put it and where not to](guide/diatomaceous-earth). Leave the millipedes outside alone: they break down dead leaves, and Health Canada advises tolerating them as much as possible.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are millipedes in the house dangerous?',
          answer: 'Millipedes do not bite, but their fluid can irritate skin and eyes. A [house centipede](pest/centipedes) can bite if you pick it up. That is rare, and at worst it hurts like a bee sting.',
        },
        {
          question: 'Do millipedes breed indoors?',
          answer: 'They die too soon for that in a dry house. They breed outside, in damp soil and mulch. House centipedes can breed indoors.',
        },
        {
          question: 'Do millipedes damage the house?',
          answer: 'No. Health Canada lists them as harmless. They may feed on wood that is already rotten, and in that case the leak is what needs repair.',
        },
        {
          question: 'How long does a millipede invasion last?',
          answer: 'The ones already inside live 2 to 3 days. More can arrive while it stays mild and wet outside, so keep sweeping in the morning and close the gaps one at a time.',
        },
        {
          question: 'How much does an exterminator charge for millipedes?',
          answer: 'For [house centipedes](pest/centipedes), the price depends on the work needed. A visit for true millipedes is rarely useful. Send a photo first. If it really is a millipede, a broom should do.',
        },
      ],
    },
  },
};

export default millipedes;
