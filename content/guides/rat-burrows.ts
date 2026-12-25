import type { Guide } from '../types';

const ratBurrows: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'rats',
  related: ['pest/rats', 'guide/keep-rats-away', 'guide/report-rats', 'guide/rat-or-mouse', 'guide/get-rid-of-rats'],
  sources: [
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
    { label: 'Gouvernement du Québec, mouffette rayée', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/mouffette-rayee' },
    { label: 'Washington Department of Fish and Wildlife, Rats', url: 'https://wdfw.wa.gov/species-habitats/living/species-facts/rats' },
    { label: 'University of California IPM, Rats', url: 'https://ipm.ucanr.edu/home-and-landscape/rats/' },
    { label: 'University of Nebraska, Rodent-Proof Construction', url: 'https://extensionpubs.unl.edu/publication/g1530/2003/html/view' },
    { label: 'NC State Extension, Holes in the Yard', url: 'https://henderson.ces.ncsu.edu/news/holes-in-the-yard/' },
  ],
  text: {
    fr: {
      title: 'Trou de rat dans la cour : le reconnaître et agir',
      description: "Un trou de rat a de 5 à 10 cm de large et un bord lisse. Comparez-le à celui d'un écureuil ou d'une mouffette, puis voyez quoi faire sous un cabanon.",
      cardText: "Comparer un terrier de rat au trou d'un écureuil, d'une mouffette ou d'une taupe, et quoi faire sous un cabanon.",
      heading: 'Est-ce un trou de rat?',
      summary: "Un trou de rat a de 5 à 10 cm de large et un bord lisse en terre tassée. Il se trouve souvent contre un mur ou sous une dalle. Bouchez-le avec du papier journal froissé. S'il est rouvert deux jours plus tard, un animal s'en sert.",
      sections: [
        {
          heading: 'À quoi ressemblent le trou et le nid',
          blocks: [
            "L'entrée d'un terrier utilisé est propre. Il n'y a ni feuilles ni toiles d'araignée, et la terre autour est lisse à force de passages. Un trou tout frais a un éventail de terre devant.",
            "Cherchez aussi un petit sentier d'environ 5 cm de large dans l'herbe ou le long du mur, et des taches de gras au bord du trou.",
            "Le tunnel fait en général moins de 45 cm de profondeur et environ 90 cm de long. Le nid est au milieu, fait de feuilles, de papier déchiqueté ou de tissu. Le terrier a souvent d'autres sorties, cachées sous des mauvaises herbes ou des débris.",
          ],
        },
        {
          heading: 'Quel animal a creusé?',
          blocks: [
            {
              table: {
                caption: "Les trous qu'on confond avec un terrier de rat",
                head: ['Animal', 'Largeur du trou', 'Autour du trou'],
                rows: [
                  ['Rat surmulot', '5 à 10 cm', "Bord lisse, contre un mur, une dalle ou sous un arbuste"],
                  ['Écureuil', 'Environ 5 cm', 'Trous éparpillés dans la pelouse, sans butte de terre'],
                  ['Tamia', 'Environ 5 cm', "Trou net, souvent près d'une fondation. L'animal sort en plein jour"],
                  ['Campagnol', 'Environ 2,5 cm', "Plusieurs trous, reliés par des sentiers dans l'herbe"],
                  ['Taupe', 'Caché sous une butte', "Buttes de terre et bandes de gazon soulevées"],
                  ['Mouffette', '10 cm ou plus', 'Sous un cabanon ou une galerie'],
                  ['Marmotte', '[20 à 30 cm](https://extension.umd.edu/resource/animals-digging-lawns)', "Gros tas de terre devant, de 2 à 5 entrées"],
                ],
              },
            },
            "Le tamia est le plus difficile à écarter, parce que son trou a la même taille et se trouve aux mêmes endroits. Cherchez des [crottes de 13 à 20 mm](guide/mouse-or-rat-droppings) près de l'entrée.",
            "Ne bouchez pas un trou de plus de 10 cm sans vérifier qu'il est vide. Sous une galerie, c'est souvent celui d'une [mouffette](guide/skunk-under-shed), selon [Wildlife Illinois](https://wildlifeillinois.org/solve-wildlife-problems/wildlife-burrows/). Le [gouvernement du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/mouffette-rayee) suggère de mettre de la farine devant la sortie pour voir les pistes. De mai à la fin de l'été, laissez le trou ouvert, car il peut y avoir des petits.",
          ],
        },
        {
          heading: 'Vérifiez si le terrier sert encore',
          blocks: [
            "Remplissez l'entrée de papier journal froissé, de feuilles ou de terre sèche, sans tasser. Par beau temps, les rats rouvrent le trou en deux jours environ. La marche à suivre pour fermer un terrier vide est dans le guide pour [éloigner les rats](guide/keep-rats-away).",
            "Un trou qui se rouvre toujours au même endroit contre la fondation peut venir d'un tuyau d'égout brisé. Faites passer une caméra dans le drain avant de payer pour de la maçonnerie.",
          ],
        },
        {
          heading: 'Sous un cabanon, une galerie ou une dalle',
          blocks: [
            "Attrapez les rats d'abord et posez le grillage ensuite.",
            {
              steps: [
                "Enlevez ce qui est rangé contre la structure et coupez les mauvaises herbes sur 90 cm autour.",
                "Placez des trappes à rat le long du mur, près des trous, dans des boîtes fermées. Une trappe à découvert peut blesser un oiseau ou un chat.",
                "Quand les trappes restent vides et que les trous bouchés ne se rouvrent plus, faites localiser les fils et les tuyaux enterrés. La demande à Info-Excavation est [gratuite](https://www.rbq.gouv.qc.ca/salle-de-presse/les-nouvelles/nouvelles-detail/item/2019-04-10-evitez-les-bris-dinfrastructures-souterraines-1/).",
                "Creusez une tranchée de 30 cm au pied de la structure. Fixez-y un grillage galvanisé à mailles de 6 mm qui descend au fond, puis se replie de 30 cm vers l'extérieur.",
                "Remettez la terre et couvrez d'une bande de pierre concassée, sur 60 cm de large et 8 cm d'épaisseur.",
              ],
            },
            "Un rat peut creuser tout droit sur au moins 90 cm, selon l'Université du Nebraska. Le repli vers l'extérieur sert à l'arrêter au pied du mur. Le [service public du comté d'Orange](https://www.ocvector.org/prevent-burrowing-animals), en Californie, donne les mêmes dimensions contre les mouffettes.",
            "Sous une dalle ou un escalier de béton, les tunnels laissent un vide. Faites-le remplir avant de refermer, parce que des terriers peuvent miner une dalle ou une fondation.",
          ],
        },
        {
          heading: 'Ce qu\'il ne faut pas faire',
          blocks: [
            {
              list: [
                "Noyer le terrier avec le boyau d'arrosage. Près d'une maison, l'eau peut abîmer la fondation ou inonder le sous-sol.",
                "Utiliser une cartouche fumigène ou du gaz. Le terrier peut passer sous la maison et le gaz entrer dans le logement. Il y a aussi un risque d'incendie. Montréal interdit la phosphine, un gaz utilisé contre les rongeurs.",
                "Verser du poison dans le trou. Pour le public, l'appât doit être solide et rester dans une station. Le guide sur le [poison à rat](guide/rodent-poison) explique les règles.",
                "Poser une planche ou un bloc sur l'entrée. Les rats creusent à côté.",
              ],
            },
          ],
        },
        {
          heading: 'Les règles à Montréal',
          blocks: [
            "Pour un terrier dans une ruelle, un parc ou un autre lieu public, appelez le 311. Sur un terrain privé, la Ville demande au propriétaire de faire venir un exterminateur et de réparer ce qui doit l'être. Le guide pour [signaler des rats](guide/report-rats) couvre le cas du voisin et celui du locataire.",
            "Un exterminateur qui utilise un pesticide dehors doit avoir un permis annuel de la Ville. Demandez à le voir.",
            "La Ville interdit aussi d'entreposer des déchets et des résidus d'élagage [sur un terrain privé](https://montreal.ca/demarches/connaitre-les-normes-dentretien-des-terrains-prives). Les rats creusent volontiers sous des débris.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Combien de rats vivent dans un terrier?',
          answer: "Le trou ne permet pas de le savoir. Les rats surmulots vivent en groupe, plusieurs femelles peuvent partager un nid et une portée compte environ 8 petits. Comptez plutôt les entrées qui se rouvrent, et dites-le à l'exterminateur.",
        },
        {
          question: "Je vois un trou, mais jamais de rat. Est-ce normal?",
          answer: "Oui. Les rats sortent surtout la nuit. Si vous en voyez souvent en plein jour, il y en a probablement beaucoup.",
        },
        {
          question: "Est-ce qu'un terrier dans la cour veut dire qu'il y a des rats dans la maison?",
          answer: "Pas forcément. Vérifiez le sous-sol, le tour des tuyaux et le drain de plancher. Si vous trouvez des crottes en dedans, commencez par le guide pour [se débarrasser des rats](guide/get-rid-of-rats).",
        },
        {
          question: "Est-ce que vous venez pour un trou dans la cour?",
          answer: "Oui, si c'est un rat. Envoyez-nous une photo avec un objet pour l'échelle. L'[inspection est gratuite](quote). Pour une [mouffette](guide/skunk-under-shed) ou une marmotte, consultez les [fiches du gouvernement du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques).",
        },
      ],
    },
    en: {
      title: 'Rat holes in the yard: how to spot a rat burrow',
      description: 'A rat hole is 5 to 10 cm wide with a smooth edge. Compare it with squirrel, skunk and mole holes, then see what to do under a shed, deck or slab.',
      cardText: 'How a rat burrow compares with squirrel, skunk and mole holes, and what to do under a shed.',
      heading: 'Is that a rat hole?',
      summary: 'A rat hole is 5 to 10 cm wide with a smooth edge of packed soil, often against a wall or under a slab. Stuff it with crumpled newspaper. If it is open again two days later, an animal is using it.',
      sections: [
        {
          heading: 'What the hole and the nest look like',
          blocks: [
            'The entrance to a burrow in use is clean. There are no leaves or cobwebs in it, and the soil around it is worn smooth. A freshly dug hole has a fan of loose soil in front.',
            'Look for a narrow path too, about 5 cm wide, through the grass or along the wall, and for greasy smudges at the edge of the hole.',
            'The tunnel is usually less than 45 cm deep and about 90 cm long. The nest sits in the middle, made of leaves, shredded paper or cloth. There are often other exits hidden under weeds or debris.',
          ],
        },
        {
          heading: 'Which animal dug it?',
          blocks: [
            {
              table: {
                caption: 'Holes that get mistaken for a rat burrow',
                head: ['Animal', 'Width of the hole', 'Around the hole'],
                rows: [
                  ['Norway rat', '5 to 10 cm', 'Smooth edge, against a wall or slab, or under a shrub'],
                  ['Squirrel', 'About 5 cm', 'Holes scattered over the lawn, no mound of soil'],
                  ['Chipmunk', 'About 5 cm', 'Clean hole, often near a foundation. The animal is out in daylight'],
                  ['Vole', 'About 2.5 cm', 'Several holes joined by runways in the grass'],
                  ['Mole', 'Hidden under a mound', 'Mounds of soil and raised ridges of turf'],
                  ['Skunk', '10 cm or more', 'Under a shed or porch'],
                  ['Groundhog', '[20 to 30 cm](https://extension.umd.edu/resource/animals-digging-lawns)', 'Large pile of soil in front, 2 to 5 entrances'],
                ],
              },
            },
            'Chipmunks are the hardest to rule out, because their holes are the same size and in the same places. Check for [droppings 13 to 20 mm long](guide/mouse-or-rat-droppings) near the entrance.',
            'Do not close a hole wider than 10 cm until you know it is empty. Under a porch it often belongs to a [skunk](guide/skunk-under-shed), according to [Wildlife Illinois](https://wildlifeillinois.org/solve-wildlife-problems/wildlife-burrows/). The [Quebec government](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/mouffette-rayee) suggests spreading flour in front of the exit to show tracks. From May to the end of summer, leave the hole open because there may be young inside.',
          ],
        },
        {
          heading: 'Check whether the burrow is still in use',
          blocks: [
            'Fill the entrance loosely with crumpled newspaper, leaves or dry soil. In good weather, rats clear it in about two days. The steps for closing an empty burrow are in the guide to [keeping rats away](guide/keep-rats-away).',
            'A hole that keeps opening at the same spot against the foundation can point to a broken sewer pipe. Have a camera run through the drain before you pay for masonry work.',
          ],
        },
        {
          heading: 'Under a shed, deck or slab',
          blocks: [
            'Catch the rats first and put up the mesh afterwards.',
            {
              steps: [
                'Move anything stored against the structure and cut the weeds back 90 cm all around.',
                'Set rat traps along the wall near the holes, inside closed boxes. A trap left in the open can injure a bird or a cat.',
                'Once the traps stay empty and the filled holes stay shut, have buried wires and pipes located. The Info-Excavation request is [free](https://www.rbq.gouv.qc.ca/salle-de-presse/les-nouvelles/nouvelles-detail/item/2019-04-10-evitez-les-bris-dinfrastructures-souterraines-1/).',
                'Dig a trench 30 cm deep along the base. Attach galvanized mesh with 6 mm openings that runs to the bottom, then bends outward for 30 cm.',
                'Put the soil back and cover it with a strip of crushed stone 60 cm wide and 8 cm deep.',
              ],
            },
            'A rat can dig straight down for at least 90 cm, according to the University of Nebraska. The outward bend is there to stop it at the foot of the wall. The [Orange County vector control district](https://www.ocvector.org/prevent-burrowing-animals) in California gives the same dimensions for keeping skunks out.',
            'Under a slab or concrete steps, the tunnels leave a gap. Have it filled before you close things up, because burrows can undermine a slab or a foundation.',
          ],
        },
        {
          heading: 'What not to do',
          blocks: [
            {
              list: [
                'Flood the burrow with a garden hose. Close to a house, the water can damage the foundation or end up in the basement.',
                'Use a smoke bomb or gas. The burrow may run under the house, and the gas can get into the home. It is a fire hazard as well. Montreal bans phosphine, a gas used against rodents.',
                'Pour poison down the hole. Bait sold to the public has to be solid and stay inside a station. The guide to [rat poison](guide/rodent-poison) explains the rules.',
                'Put a board or a block over the entrance. Rats dig around it.',
              ],
            },
          ],
        },
        {
          heading: 'The rules in Montreal',
          blocks: [
            'For a burrow in a lane, a park or another public place, call 311. On private land, the City expects the owner to hire an exterminator and make the repairs. The guide to [reporting rats](guide/report-rats) covers what to do about a neighbour and what to do if you rent.',
            'An exterminator who uses a pesticide outdoors needs a yearly City permit. Ask to see it.',
            'The City also prohibits storing garbage and pruning waste [on private property](https://montreal.ca/en/how-to/learn-about-maintenance-standards-private-property). Rats readily dig under debris.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How many rats live in one burrow?',
          answer: 'You cannot tell from the hole. Norway rats live in groups, several females may share a nest, and a litter is about 8 pups. Count the entrances that get reopened instead, and tell the exterminator.',
        },
        {
          question: 'I see a hole but never a rat. Is that normal?',
          answer: 'Yes. Rats mostly come out at night. If you often see them in daylight, there are probably a lot of them.',
        },
        {
          question: 'Does a burrow in the yard mean there are rats in the house?',
          answer: 'It might not. Check the basement, the gaps around pipes and the floor drain. If you find droppings indoors, start with the guide to [getting rid of rats](guide/get-rid-of-rats).',
        },
        {
          question: 'Do you come out for a hole in the yard?',
          answer: "Yes, if it is a rat. Send us a photo with something in it for scale. The [inspection is free](quote). For a [skunk](guide/skunk-under-shed) or groundhog, see the Quebec government's [wild animal pages](https://www.quebec.ca/en/agriculture-environnement-et-ressources-naturelles/biodiversite/wildlife/living-with-wildlife/wild-animals-on-your-property).",
        },
      ],
    },
  },
};

export default ratBurrows;
