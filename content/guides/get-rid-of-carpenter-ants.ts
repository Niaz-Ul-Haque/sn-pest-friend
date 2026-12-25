import type { Guide } from '../types';

const getRidOfCarpenterAnts: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'carpenter-ants',
  related: ['pest/carpenter-ants', 'guide/flying-ants', 'guide/diatomaceous-earth', 'guide/choose-exterminator', 'prices'],
  sources: [
    { label: 'Santé Canada, fourmis charpentières', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis-charpentieres.html' },
    { label: 'CAA-Québec, la fourmi', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-fourmi' },
    { label: 'NC State University, biology and control of carpenter ants', url: 'https://content.ces.ncsu.edu/biology-and-control-of-carpenter-ants' },
    { label: 'Penn State Extension, Carpenter Ants', url: 'https://extension.psu.edu/carpenter-ants' },
    { label: 'Iowa State University, Carpenter Ants In Homes', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/carpenter-ants-homes' },
    { label: 'University of California IPM, Carpenter Ants', url: 'https://ipm.ucanr.edu/home-and-landscape/carpenter-ants/' },
  ],
  text: {
    fr: {
      title: 'Comment se débarrasser des fourmis charpentières',
      description: "Suivez-les la nuit jusqu'au nid, lisez la sciure et le bois humide, puis choisissez le bon produit. Ce qui marche, ce qui échoue et quand appeler.",
      cardText: "Trouver le nid la nuit, comprendre les nids satellites et choisir entre l'appât, la poudre et l'aérosol.",
      heading: 'Comment trouver et éliminer un nid de fourmis charpentières?',
      summary: "Il faut trouver le nid, parce que les fourmis que vous voyez sont une petite partie de la colonie. Suivez-les après 22 h avec une lampe de poche, puis cherchez du bois humide là où elles disparaissent. Un appât peut suffire pour un petit nid. L'aérosol tue celles que vous voyez et fait déménager les autres.",
      sections: [
        {
          heading: 'Charpentière ou autre fourmi noire',
          blocks: [
            "Mesurez-en une. Une ouvrière charpentière fait au moins 6 mm. Une petite fourmi noire de 2 à 4 mm est plutôt une fourmi de pavé ou une autre [petite fourmi de maison](guide/tiny-ants).",
            "La [fourmi noire des champs](https://www.omhm.qc.ca/sites/default/files/2018-10/Fiches_insectes_2014%20final%20imprime.pdf), qui niche dans le gazon, porte à confusion avec ses 9 mm. Regardez-la de côté : le dos de la charpentière forme une courbe lisse, sans creux. Les charpentières d'un même nid sont aussi de tailles différentes.",
          ],
        },
        {
          heading: 'Trouver le nid en suivant les fourmis',
          blocks: [
            {
              steps: [
                'Choisissez une soirée entre mai et juillet si vous le pouvez. Penn State conseille de chercher entre 22 h et 2 h.',
                "Mettez un peu de miel dilué dans l'eau dans des bouchons de bouteille, le long de la fondation ou près de l'endroit où vous les voyez. Il sert seulement à les attirer.",
                'Suivez celles qui repartent du miel. Elles rentrent au nid.',
                "Collez un bout de ruban à masquer là où elles disparaissent : une fente, une prise, le bas d'un cadre. Recommencez le lendemain.",
                "Écoutez le mur à cet endroit, maison silencieuse. Santé Canada suggère un verre à vin ou un stéthoscope. Un nid actif fait un bruissement sec.",
                "Piquez le bois autour avec un tournevis, loin des prises et des fils. S'il s'enfonce, vous avez trouvé du bois pourri ou creusé.",
              ],
            },
            "Faites aussi le tour du sous-sol, du grenier, du garage et des murs extérieurs. Si la piste s'éloigne de la maison, le nid est dehors, parfois à 90 m.",
          ],
        },
        {
          heading: 'Lire les indices',
          blocks: [
            {
              table: {
                caption: "Ce que chaque signe dit de l'emplacement du nid",
                head: ['Ce que vous trouvez', 'Où chercher'],
                rows: [
                  ["Un tas de sciure avec des morceaux d'insectes", "Juste au-dessus ou derrière. Cherchez une fente dans la moulure"],
                  ['De la sciure foncée', "Dans du bois déjà pourri, donc près d'une fuite"],
                  ["Des fourmis seulement autour de l'évier ou du bain", "Peut-être loin de là. Elles viennent boire, alors suivez-les au retour"],
                  ['Des fourmis sur un fil, une branche ou le bord du toit', "Dehors, avec peut-être un deuxième nid dans le grenier"],
                  ["Des fourmis ailées qui sortent d'une plinthe", 'Dans le mur ou sous le plancher à cet endroit'],
                  ['Des ouvrières en hiver', 'Dans une partie chauffée de la maison'],
                ],
              },
            },
            "L'absence de sciure ne prouve rien. Dans une maison, elles s'installent souvent dans un vide déjà là : un mur, une porte creuse, l'isolant du plafond. Elles n'ont alors presque rien à creuser. Pour les ailées, voyez le guide sur les [fourmis volantes](guide/flying-ants).",
          ],
        },
        {
          heading: 'Le nid principal et les nids satellites',
          blocks: [
            "La reine vit dans le nid principal, souvent dehors, dans une souche ou un arbre mort. Des ouvrières partent fonder des nids satellites, et c'est en général un de ceux-là qu'on trouve dans une maison. Selon CAA-Québec, une grosse colonie peut en compter jusqu'à une dizaine.",
            "Si vous en éliminez un seul, d'autres ouvrières reviennent en quelques jours ou quelques semaines, selon Penn State. CAA-Québec conseille d'exiger une entente qui prévoit et garantit la destruction du nid principal et des satellites. Avec nous comme avec les autres, faites écrire quels nids sont couverts et pendant combien de temps. Notre garantie dure en général de 30 à 90 jours.",
            "Une souche se retire. Pour un arbre, même mort, il faut en général un [permis d'abattage à Montréal](https://montreal.ca/demarches/demander-un-permis-dabattage-darbre-sur-un-terrain-prive), et les règles changent selon l'arrondissement.",
          ],
        },
        {
          heading: 'Ce que font les produits du magasin',
          blocks: [
            {
              list: [
                "L'appât est le meilleur choix si vous ne trouvez pas le nid. Seulement 10 % des ouvrières environ sortent se nourrir, et elles doivent rapporter le produit aux autres. Les charpentières sont capricieuses. Offrez deux ou trois appâts différents et gardez celui qu'elles prennent. Un appât sucré du commerce n'en vient pas toujours à bout. Comptez de 7 à 10 jours avant une vraie baisse.",
                "La [terre de diatomées](guide/diatomaceous-earth) agit dans une fente sèche où elles passent. Mouillée, elle ne fait plus rien, et c'est un problème près d'une fuite. Ne respirez pas la poussière.",
                "L'aérosol tue celles que vous voyez. Les autres se déplacent, parfois vers une autre pièce, et ne touchent plus à l'appât posé au même endroit.",
              ],
            },
            "Vérifiez le numéro d'homologation de Santé Canada sur l'étiquette et assurez-vous que les fourmis y figurent. Traiter l'intérieur d'un mur est un travail de professionnel. Protégez-Vous va plus loin et [déconseille les produits de quincaillerie](https://www.protegez-vous.ca/habitation/fourmis-charpentieres) contre ces fourmis.",
          ],
        },
        {
          heading: "Les dégâts et l'eau",
          blocks: [
            "Les dégâts avancent lentement. Une colonie peut mettre jusqu'à six ans à devenir adulte, et l'Université d'État de l'Iowa note que la pourriture abîme souvent la charpente plus que les fourmis. Ignorée pendant des années, une colonie peut quand même causer des dommages sérieux.",
            "Partez du nid pour trouver l'eau. Au-dessus d'un nid au grenier, regardez les solins et la gouttière. Sous une fenêtre, vérifiez le calfeutrage, et près du bain, le joint et le drain. Au sous-sol, cherchez un tuyau qui suinte. Notre page sur les [fourmis charpentières](pest/carpenter-ants) donne l'ordre des réparations après le traitement.",
          ],
        },
        {
          heading: 'Quand nous appeler',
          blocks: [
            {
              list: [
                "Vous avez cherché deux ou trois soirs et la piste finit dans un mur.",
                "Il y a de la sciure à plus d'un endroit.",
                "Vous en voyez en hiver.",
                "L'appât est en place depuis deux semaines et vous en voyez autant.",
              ],
            },
            "Le traitement commence à 120 $, taxes incluses. Le prix monte s'il y a plusieurs nids ou si le nid est difficile à atteindre. La réparation du bois n'est pas comprise.",
            "L'inspection est gratuite. Laissez vos bouts de ruban en place et gardez vos vidéos et un sachet de sciure. Ils nous aident à chercher au bon endroit. [Demandez une soumission](quote).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Combien de temps faut-il pour les éliminer?',
          answer: "L'Université d'État de la Caroline du Nord dit de prévoir une à deux semaines, peu importe la méthode, surtout si la colonie est grosse. Trouver tous les nids peut prendre plus longtemps. Surveillez aussi le printemps suivant, quand les ouvrières recommencent à sortir.",
        },
        {
          question: 'Faut-il ouvrir le mur?',
          answer: "Pas toujours. Il suffit parfois de soulever une moulure ou de percer un petit trou pour atteindre le nid. On ouvre plus grand si le bois est mou, pour voir l'étendue des dégâts et le remplacer.",
        },
        {
          question: 'Elles sont dans un arbre du terrain. Dois-je agir?',
          answer: "Pas si l'arbre est loin et que vous n'en voyez jamais à l'intérieur. Coupez les branches qui touchent la maison et surveillez le mur le plus proche. Un arbre pourri près de la fondation mérite d'être évalué.",
        },
        {
          question: 'Les fourmis mortes sur le plancher, je les ramasse?',
          answer: "Attendez un peu si un traitement est en cours. Santé Canada recommande de les laisser là, parce que d'autres fourmis les rapportent au nid avec le pesticide. Gardez les enfants et les animaux à l'écart, et suivez les consignes du technicien.",
        },
      ],
    },
    en: {
      title: 'How to get rid of carpenter ants and find the nest',
      description: 'Follow them to the nest at night, read the sawdust and damp wood, then pick the right product. What works, what fails and when to call us.',
      cardText: 'Find the nest at night, understand satellite nests and choose between bait, dust and spray.',
      heading: 'How do I find and get rid of a carpenter ant nest?',
      summary: 'You have to find the nest, because the ants you see are a small part of the colony. Follow them after 10 p.m. with a flashlight, then look for damp wood where they disappear. Bait may be enough for a small nest. Spray kills the ones you see and makes the rest move.',
      sections: [
        {
          heading: 'Carpenter ants vs black ants',
          blocks: [
            'Measure one. A carpenter ant worker is at least 6 mm long. A small black ant of 2 to 4 mm is more likely a pavement ant or another of the [tiny house ants](guide/tiny-ants).',
            'The [black field ant](https://www.omhm.qc.ca/sites/default/files/2018-10/Fiches_insectes_2014%20final%20imprime.pdf), which nests in lawns, is harder to rule out at 9 mm. Look at it from the side: a carpenter ant has a smooth, rounded back with no dip in it. Carpenter ants from one nest also come in different sizes.',
          ],
        },
        {
          heading: 'Follow the ants to the nest',
          blocks: [
            {
              steps: [
                'Pick an evening between May and July if you can. Penn State suggests looking between 10 p.m. and 2 a.m.',
                'Put a little honey thinned with water in bottle caps along the foundation, or near the spot where you see them. It is only there to attract them.',
                'Follow the ants that are leaving the honey. Those are the ones heading home.',
                'Stick a piece of masking tape where they disappear: a crack, an outlet, the bottom of a frame. Do it again the next night.',
                'Listen to the wall at that spot when the house is quiet. Health Canada suggests a wine glass or a stethoscope. An active nest makes a dry rustling sound.',
                'Push a screwdriver into the wood around it, away from outlets and wires. If it sinks in, you have found rotten or hollow wood.',
              ],
            },
            'Check the basement, attic, garage and outside walls as well. If the trail leads away from the house, the nest is outdoors, sometimes 90 m away.',
          ],
        },
        {
          heading: 'Signs of carpenter ants and where they point',
          blocks: [
            {
              table: {
                caption: 'What each sign says about the location of the nest',
                head: ['What you find', 'Where to look'],
                rows: [
                  ['A pile of sawdust with bits of insects', 'Right above or behind it. Look for a slit in the trim'],
                  ['Dark sawdust', 'In wood that is already rotten, so near a leak'],
                  ['Ants only around the sink or tub', 'Possibly far from there. They come to drink, so follow them back'],
                  ['Ants on a wire, a branch or the roof edge', 'Outdoors, with maybe a second nest in the attic'],
                  ['Winged ants coming out of a baseboard', 'In the wall or under the floor at that spot'],
                  ['Workers in winter', 'In a heated part of the house'],
                ],
              },
            },
            'A lack of sawdust proves nothing. In a house they often settle in a space that already exists, such as a wall cavity, a hollow door or ceiling insulation, and then they have little to dig. For the winged ones, see our guide to [flying ants](guide/flying-ants).',
          ],
        },
        {
          heading: 'Main nest and satellite nests',
          blocks: [
            'The queen lives in the main nest, often outdoors in a stump or a dead tree. Workers leave to start satellite nests, and one of those is usually what turns up in a house. CAA-Québec says a big colony can have up to about ten.',
            'If you remove only one, more workers show up within days or weeks, according to Penn State. CAA-Québec advises getting an agreement that covers and guarantees the destruction of the main nest and the satellites. With us or anyone else, get it in writing which nests are covered and for how long. Our warranty usually runs 30 to 90 days.',
            'A stump can come out. A tree, even a dead one, generally needs a [felling permit in Montreal](https://montreal.ca/en/how-to/apply-permit-to-fell-trees-private-lot), and the rules change from borough to borough.',
          ],
        },
        {
          heading: 'What store products can and cannot do',
          blocks: [
            {
              list: [
                'Bait is the best choice if you cannot find the nest. Only about 10% of the workers are out looking for food, and they have to carry the product back to the rest. Carpenter ants are picky. Offer two or three different baits and keep the one they take. A sweet store-bought bait does not always finish the colony. Allow 7 to 10 days before numbers really drop.',
                '[Diatomaceous earth](guide/diatomaceous-earth) works in a dry crack they walk through. It stops working once wet, which is a problem near a leak. Do not breathe the dust.',
                'Spray kills the ants you see. The others move, sometimes to another room, and will avoid any bait you put in the same place.',
              ],
            },
            'Look for a Health Canada registration number on the label and make sure ants are listed on it. Treating the inside of a wall is a job for a professional. The consumer magazine Protégez-Vous goes further and [advises against hardware store products](https://www.protegez-vous.ca/habitation/fourmis-charpentieres) for these ants.',
          ],
        },
        {
          heading: 'Carpenter ant damage and the water behind it',
          blocks: [
            'The damage is slow. A colony can take up to six years to mature, and Iowa State University notes that rot often harms a building more than the ants do. Left alone for years, a colony can still do serious damage.',
            'Start from the nest to find the water. Above a nest in the attic, check the flashing and the gutter. Under a window, check the caulking, and near the tub, the seal and the drain. In the basement, look for sweating pipes. Our [carpenter ant page](pest/carpenter-ants) gives the order of repairs after treatment.',
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            {
              list: [
                'You have looked for two or three nights and the trail ends in a wall.',
                'There is sawdust in more than one place.',
                'You are seeing them in winter.',
                'Bait has been out for two weeks and you see just as many.',
              ],
            },
            'Treatment starts at $120, taxes included. The price goes up if there are several nests or the nest is hard to reach. Repairs to the wood are not part of it.',
            'The inspection is free. Leave your pieces of tape up and keep your videos and a small bag of sawdust. They help us look in the right place. [Ask for a quote](quote).',
          ],
        },
      ],
      faqs: [
        {
          question: 'How long does it take to get rid of carpenter ants?',
          answer: 'NC State University says to expect one to two weeks whatever the method, especially with a large colony. Finding every nest can take longer. Watch for them again the next spring, when workers start coming out.',
        },
        {
          question: 'Do you have to open the wall?',
          answer: 'Not always. Lifting a piece of trim or drilling a small hole is sometimes enough to reach the nest. A bigger opening is needed when the wood is soft, to see how far the damage goes and replace it.',
        },
        {
          question: 'They are in a tree in my yard. Do I need to act?',
          answer: 'Not if the tree is far away and you never see them indoors. Cut back branches that touch the house and keep an eye on the closest wall. A rotten tree near the foundation should be looked at.',
        },
        {
          question: 'Should I sweep up the dead ants?',
          answer: 'Wait a little if a treatment is under way. Health Canada recommends leaving them, because other ants carry them back to the nest along with the pesticide. Keep children and pets away from the area and follow the instructions from the technician.',
        },
      ],
    },
  },
};

export default getRidOfCarpenterAnts;
