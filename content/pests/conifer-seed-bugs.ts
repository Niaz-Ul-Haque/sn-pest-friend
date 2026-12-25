import type { Pest } from '../types';

const coniferSeedBugs: Pest = {
  updated: '2026-12-25',
  related: ['pest/stink-bugs', 'guide/winter-insects', 'pest/boxelder-bugs', 'guide/bed-bug-look-alikes', 'pest/longhorn-beetles'],
  sources: [
    { label: 'Penn State Extension, western conifer seed bug', url: 'https://extension.psu.edu/western-conifer-seed-bug' },
    { label: 'Utah State University, western conifer seed bug', url: 'https://extension.usu.edu/planthealth/ipm/structural-pest-id-guide/western-conifer-seed-bug' },
    { label: "Agence canadienne d'inspection des aliments, longicorne asiatique et insectes analogues", url: 'https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/insectes/longicorne-asiatique/fiches-dinformation' },
    { label: "Service d'information entomologique de l'Insectarium de Montréal (article scientifique, en anglais)", url: 'https://doi.org/10.3390/insects12100921' },
  ],
  text: {
    fr: {
      title: 'Punaise des cônes dans la maison : pique-t-elle?',
      description: "Le gros insecte brun à pattes arrière plates qui bourdonne au plafond en octobre est une punaise des cônes. Pourquoi elle entre et quelles fentes boucher.",
      heading: "Punaise des cônes : le gros insecte brun de l'automne",
      summary: "La punaise occidentale des cônes mesure de 16 à 19 mm et vole en bourdonnant. Elle entre en septembre et en octobre pour passer l'hiver au chaud. Elle ne se nourrit que de conifères et ne présente pas de risque pour la santé. Aspirez-la, puis bouchez l'endroit par où elle passe.",
      imageCaption: 'Les pattes arrière élargies comme une feuille suffisent à reconnaître la punaise des cônes.',
      facts: [
        { label: 'Taille', value: "16 à 19 mm, parfois 20" },
        { label: 'Entre', value: 'En septembre et en octobre' },
        { label: 'Mange', value: 'Des graines de conifères' },
        { label: 'Danger', value: 'Pas un risque médical, selon Penn State' },
      ],
      signs: [
        {
          title: 'Un bourdonnement fort dans la pièce',
          text: "En vol, elle montre un abdomen jaune orangé et noir, et on croit voir une guêpe. Attendez qu'elle se pose pour regarder ses pattes.",
        },
        {
          title: 'Plusieurs sur un mur dehors',
          text: "À la fin de l'été et au début de l'automne, elles se rassemblent sur les murs et cherchent une fente autour d'une fenêtre ou d'un soffite.",
        },
        {
          title: 'Une odeur de pin sur les doigts',
          text: "Elle la dégage quand on la prend. La [punaise marbrée](pest/stink-bugs), elle, sent franchement mauvais.",
        },
        {
          title: 'Une seule, en plein mois de janvier',
          text: "Une journée douce la réveille. Quelques-unes sortent ainsi des murs pendant tout l'hiver.",
        },
      ],
      actNow: [
        "Aspirez-la, ou couvrez-la d'un verre et glissez un carton dessous.",
        "Évitez de l'écraser contre un rideau ou un mur pâle.",
        "Regardez d'où elle vient : tour de fenêtre, plafonnier, ventilateur de salle de bain, trappe du grenier.",
        "Bouchez cette ouverture du côté intérieur en attendant de faire le mur dehors.",
        "Si vous n'êtes pas certain de l'insecte, envoyez une [photo par WhatsApp](whatsapp) où l'on voit les pattes arrière.",
      ],
      treatmentHeading: 'Quand appeler un exterminateur',
      treatment: [
        "Pour deux ou trois punaises par semaine, vous n'avez pas besoin de nous. Un insecticide vaporisé dans le salon tue celle que vous voyez, et les autres restent dans le mur. Penn State recommande plutôt de fermer les ouvertures.",
        "Un appel vaut la peine si vous en trouvez des dizaines chaque automne, si vous n'arrivez pas à voir par où elles entrent, ou si vous avez un doute avec une punaise de lit ou une coquerelle. On identifie l'insecte et on fait le tour du bâtiment avec vous. L'inspection est gratuite et le prix se donne par téléphone.",
      ],
      identification: [
        "Vérifiez trois choses : un corps long et étroit, des pattes arrière aplaties et un zigzag blanc sur les ailes. Le zigzag est parfois très pâle, ou absent, alors fiez-vous aux pattes.",
        {
          table: {
            caption: 'Punaise des cônes ou autre insecte brun',
            head: ['Insecte', 'Taille', 'Forme', 'Pattes arrière', 'Où on le trouve'],
            rows: [
              ['Punaise des cônes', '16 à 19 mm', 'Longue et étroite, brun rougeâtre', 'Aplaties comme une feuille', 'Fenêtre, plafond, rideaux'],
              ['[Punaise marbrée](pest/stink-bugs)', '12 à 17 mm', 'Bouclier presque aussi large que long', 'Minces', 'Tour des fenêtres, plafonniers'],
              ["[Punaise de l'érable](pest/boxelder-bugs)", 'Environ 13 mm', 'Noire avec des lignes rouges', 'Minces', 'Mur au soleil, bord de fenêtre'],
              ['[Punaise de lit](pest/bed-bugs)', '4 à 7 mm', 'Ovale, plate, sans ailes', 'Courtes', 'Coutures du matelas, sommier'],
              ['[Longicorne](pest/longhorn-beetles)', '18 à 35 mm', 'Dos dur, antennes très longues', 'Minces', 'Près des bûches'],
            ],
          },
        },
        "L'ACIA la range parmi les insectes qu'on prend pour le longicorne asiatique. On la confond aussi avec le triatome, la « kissing bug » américaine. L'Université d'État de l'Utah précise que la punaise des cônes lui ressemble sans menacer la santé.",
      ],
      lifecycle: [
        { title: 'Fin mai et juin', text: "Les adultes quittent leur abri et vont se nourrir sur les jeunes cônes." },
        { title: 'Début de l\'été', text: "La femelle colle ses œufs en chaîne sur une aiguille. Ils éclosent en une dizaine de jours." },
        { title: 'Mi-août', text: "Les jeunes, d'abord orangés, deviennent adultes. Il y a une seule génération par année sous notre climat." },
        { title: 'Septembre et octobre', text: "Les soirées fraîches les poussent vers un abri : écorce, nid abandonné, revêtement de maison." },
      ],
      hidingPlaces: [
        "Derrière le revêtement extérieur, surtout près des conifères",
        'Dans le grenier et les soffites',
        'Autour des cadres de fenêtres et de portes',
        'Dans les plafonniers et les ventilateurs de salle de bain',
        "Dans les plis des rideaux",
        "Sous l'écorce des arbres et dans de vieux nids d'oiseaux ou de rongeurs",
      ],
      health: [
        "Elle ne cherche pas à piquer. Penn State ne connaît qu'une seule piqûre documentée dans le monde. La peau a rougi et démangé pendant environ 48 heures, puis la marque est partie seule en quatre semaines.",
        "Ses pièces buccales servent à percer des graines, et elle ne s'intéresse ni à votre nourriture ni à vos plantes d'intérieur. Des piqûres répétées au réveil ont une autre cause. Notre guide sur les [sosies de la punaise de lit](guide/bed-bug-look-alikes) aide à la trouver.",
      ],
      prevention: [
        { title: "Finissez avant la fin d'août", text: "Une fois les punaises dans le mur, le scellant les enferme avec vous. Bouchez pendant qu'elles sont encore dans les arbres." },
        { title: 'Commencez par le côté des conifères', text: "Le mur qui fait face aux pins, aux sapins ou aux épinettes est le premier où regarder." },
        { title: 'Rentrez le climatiseur', text: "Autour d'un appareil de fenêtre, il reste souvent une fente assez large pour elles." },
        { title: 'Gardez vos arbres', text: "Elle mange des graines et ne nuit pas à la santé du conifère. Il n'y a pas de raison de couper un pin pour ça." },
      ],
      extraSections: [
        {
          heading: 'Les ouvertures à fermer, une par une',
          blocks: [
            "Penn State nomme les endroits suivants. Faites le tour de la maison par une journée claire, avec du scellant et du grillage.",
            {
              checklist: [
                'Moustiquaires qui bougent dans leur cadre ou qui ont un trou',
                'Fente entre le mur et les cadres de portes et de fenêtres',
                'Joints des soffites',
                'Fissure derrière la cheminée',
                'Dessous du fascia, la planche au bord du toit',
                "Évents du grenier et des murs, sans grillage ou au grillage déchiré",
                "Haut d'une cheminée sans grillage",
              ],
            },
            "En condo ou en logement, les murs extérieurs relèvent du syndicat ou du propriétaire. Envoyez-lui une photo des punaises sur le mur et de la fente. Vous pouvez fermer de votre côté le tour des fenêtres et le plafonnier.",
          ],
        },
        {
          heading: "D'où vient la punaise des cônes",
          blocks: [
            "Elle vient de la côte ouest de l'Amérique du Nord. Elle s'est étendue vers l'est à partir des années 1950, et Penn State la dit maintenant plus abondante dans le nord-est du continent qu'ailleurs. L'ACIA la signale partout au Canada.",
            "L'[Insectarium de Montréal](https://doi.org/10.3390/insects12100921) a analysé 4 163 demandes d'information reçues en 2010 et 2011, puis en 2017 et 2018. La punaise des cônes est parmi les cinq espèces qu'on lui a le plus souvent demandé d'identifier.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce qu\'elle va pondre dans la maison?',
          answer: "Elle pond sur des aiguilles de conifères, au début de l'été. Celles que vous voyez en hiver sont entrées adultes l'automne d'avant.",
        },
        {
          question: 'Est-elle attirée par mon sapin de Noël?',
          answer: "Elle peut y être cachée, puisqu'elle vit sur les conifères. Elle peut aussi être sortie du mur au même moment. Secouez l'arbre dehors avant de le rentrer.",
        },
        {
          question: 'Puis-je la remettre dehors en hiver?',
          answer: "Oui, mais dehors elle passe normalement l'hiver à l'abri, sous une écorce ou dans un vieux nid. Si vous voulez lui laisser une chance, mettez-la dans une remise plutôt que dans la neige.",
        },
        {
          question: "Une punaise dans la maison veut-elle dire qu'il y en a cent?",
          answer: "Non. On en trouve souvent une seule ou un petit groupe. Comptez-les pendant deux semaines avant de vous inquiéter.",
        },
        {
          question: 'Combien coûte un exterminateur pour des punaises des cônes?',
          answer: "Le prix se donne par téléphone, après une photo et quelques questions. La plupart du temps, l'aspirateur et un tube de scellant suffisent.",
        },
      ],
    },
    en: {
      title: 'Western conifer seed bug in the house: does it bite?',
      description: 'The big brown bug with flat back legs that buzzes at the ceiling in October is a conifer seed bug. Why it comes in and which gaps to seal.',
      heading: 'Conifer seed bugs: the big brown bug of fall',
      summary: 'The western conifer seed bug is 16 to 19 mm long and buzzes when it flies. It comes indoors in September and October to spend the winter somewhere warm. It feeds only on conifers and is not a health risk. Vacuum it up, then seal the spot it came through.',
      imageCaption: 'Back legs flared like a leaf are enough to identify a conifer seed bug.',
      facts: [
        { label: 'Size', value: '16 to 19 mm, sometimes 20' },
        { label: 'Comes in', value: 'In September and October' },
        { label: 'Eats', value: 'Conifer seeds' },
        { label: 'Danger', value: 'Not a medical risk, says Penn State' },
      ],
      signs: [
        {
          title: 'A loud buzz in the room',
          text: 'In flight it shows a yellow-orange and black abdomen, and people think they see a wasp. Wait for it to land and look at its legs.',
        },
        {
          title: 'Several on an outside wall',
          text: 'In late summer and early fall they gather on walls and look for a gap around a window or soffit.',
        },
        {
          title: 'A pine smell on your fingers',
          text: 'It gives this off when handled. The [brown marmorated stink bug](pest/stink-bugs) smells plainly bad.',
        },
        {
          title: 'Just one, in the middle of January',
          text: 'A mild day wakes it up. A few come out of the walls this way all winter.',
        },
      ],
      actNow: [
        'Vacuum it, or cover it with a glass and slide a card underneath.',
        'Try not to crush it on a curtain or a pale wall.',
        'Look for where it came from: window trim, ceiling light, bathroom fan, attic hatch.',
        'Seal that opening on the inside until you can do the outside wall.',
        'If you are not sure what it is, send a [photo on WhatsApp](whatsapp) that shows the back legs.',
      ],
      treatmentHeading: 'When to call an exterminator',
      treatment: [
        'For two or three bugs a week, you do not need us. Insecticide sprayed in the living room kills the one you see and the rest stay in the wall. Penn State recommends closing the openings instead.',
        'A call makes sense if you find dozens every fall, if you cannot see where they get in, or if you suspect a bed bug or a cockroach. We identify the insect and walk around the building with you. The inspection is free and we give the price by phone.',
      ],
      identification: [
        'Check three things: a long, narrow body, flattened back legs and a white zigzag across the wings. The zigzag is sometimes very faint or missing, so go by the legs.',
        {
          table: {
            caption: 'Conifer seed bug or another brown insect',
            head: ['Insect', 'Size', 'Shape', 'Back legs', 'Where you find it'],
            rows: [
              ['Conifer seed bug', '16 to 19 mm', 'Long and narrow, reddish brown', 'Flattened like a leaf', 'Window, ceiling, curtains'],
              ['[Brown marmorated stink bug](pest/stink-bugs)', '12 to 17 mm', 'Shield almost as wide as it is long', 'Thin', 'Window trim, ceiling lights'],
              ['[Boxelder bug](pest/boxelder-bugs)', 'About 13 mm', 'Black with red lines', 'Thin', 'Sunny wall, window sill'],
              ['[Bed bug](pest/bed-bugs)', '4 to 7 mm', 'Oval, flat, no wings', 'Short', 'Mattress seams, box spring'],
              ['[Longhorn beetle](pest/longhorn-beetles)', '18 to 35 mm', 'Hard back, very long antennae', 'Thin', 'Near firewood'],
            ],
          },
        },
        'The CFIA lists it among the insects people mistake for the Asian longhorned beetle. It also gets taken for a kissing bug. Utah State University says the conifer seed bug looks similar but poses no threat to human health.',
      ],
      lifecycle: [
        { title: 'Late May and June', text: 'Adults leave their shelter and go to feed on young cones.' },
        { title: 'Early summer', text: 'The female glues her eggs in a chain along a needle. They hatch in about ten days.' },
        { title: 'Mid-August', text: 'The young, orange at first, become adults. There is one generation a year in our climate.' },
        { title: 'September and October', text: 'Cool evenings send them looking for shelter: bark, an abandoned nest, the siding of a house.' },
      ],
      hidingPlaces: [
        'Behind the siding, especially near conifers',
        'In the attic and soffits',
        'Around window and door frames',
        'In ceiling lights and bathroom fans',
        'In the folds of curtains',
        'Under tree bark and in old bird or rodent nests',
      ],
      health: [
        'It does not try to bite. Penn State knows of a single documented bite in the world. The skin turned red and itched for about 48 hours, then the mark faded by itself within four weeks.',
        'Its mouthparts are made for piercing seeds, and it has no interest in your food or houseplants. Bites that keep appearing when you wake up have another cause. Our guide to [bed bug look-alikes](guide/bed-bug-look-alikes) helps you find it.',
      ],
      prevention: [
        { title: 'Finish by the end of August', text: 'Once the bugs are in the wall, caulking shuts them in with you. Seal while they are still in the trees.' },
        { title: 'Start on the conifer side', text: 'The wall facing pines, firs or spruces is the first one to check.' },
        { title: 'Take in the air conditioner', text: 'Around a window unit there is often a gap wide enough for them.' },
        { title: 'Keep your trees', text: 'It eats seeds and does not affect the health of the conifer. There is no reason to cut down a pine over it.' },
      ],
      extraSections: [
        {
          heading: 'The openings to close, one by one',
          blocks: [
            'Penn State names these places. Walk around the house on a clear day with caulking and mesh.',
            {
              checklist: [
                'Screens that move in their frame or have a hole',
                'Gap between the wall and the door and window frames',
                'Soffit joints',
                'Crack behind the chimney',
                'Underside of the fascia, the board at the edge of the roof',
                'Attic and wall vents with no mesh, or torn mesh',
                'Top of a chimney with no screen',
              ],
            },
            'In a condo or rental, the outside walls are up to the syndicate or the landlord. Send them a photo of the bugs on the wall and of the gap. On your side, you can seal around the windows and the ceiling light.',
          ],
        },
        {
          heading: 'Where the conifer seed bug comes from',
          blocks: [
            'It comes from the west coast of North America. It spread east starting in the 1950s, and Penn State says it is now more abundant in the Northeast than anywhere else on the continent. The CFIA reports it across Canada.',
            'The [Montreal Insectarium](https://doi.org/10.3390/insects12100921) analyzed 4,163 requests for information received in 2010 and 2011, then in 2017 and 2018. The conifer seed bug is among the five species people most often asked it to identify.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Will it lay eggs in my house?',
          answer: 'It lays its eggs on conifer needles in early summer. The ones you see in winter came in as adults the fall before.',
        },
        {
          question: 'Is it attracted to my Christmas tree?',
          answer: 'It may be hiding in the tree, since it lives on conifers. It may also have come out of the wall at the same time. Shake the tree outside before you bring it in.',
        },
        {
          question: 'Can I put it back outside in winter?',
          answer: 'Yes, but outdoors it normally winters under cover, beneath bark or in an old nest. If you want to give it a chance, put it in a shed rather than in the snow.',
        },
        {
          question: 'Does one bug in the house mean there are a hundred?',
          answer: 'No. People often find a single one or a small group. Count them for two weeks before you worry.',
        },
        {
          question: 'How much does an exterminator cost for conifer seed bugs?',
          answer: 'We give the price by phone, after a photo and a few questions. Most of the time a vacuum and a tube of caulking are enough.',
        },
      ],
    },
  },
};

export default coniferSeedBugs;
