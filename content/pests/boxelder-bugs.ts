import type { Pest } from '../types';

const boxelderBugs: Pest = {
  updated: '2026-12-24',
  related: ['pest/bed-bugs', 'guide/bed-bug-bites', 'pest/house-flies', 'guide/pest-calendar'],
  sources: [
    { label: "L'Encyclopédie canadienne, punaise de l'érable négondo", url: 'https://thecanadianencyclopedia.ca/fr/article/punaise-de-l-erable-negondo' },
    { label: 'University of Wisconsin-Madison Extension, boxelder bugs', url: 'https://hort.extension.wisc.edu/articles/boxelder-bugs/' },
    { label: 'University of Missouri Extension, boxelder bugs', url: 'https://extension.missouri.edu/publications/g7360' },
    { label: 'University of New Hampshire Extension, boxelder bug', url: 'https://extension.unh.edu/resource/boxelder-bug-fact-sheet' },
    { label: 'Ville de Montréal, insectes nuisibles ou ravageurs', url: 'https://montreal.ca/sujets/insectes-nuisibles-ou-ravageurs' },
    { label: 'Ville de Montréal, utilisation des pesticides', url: 'https://montreal.ca/sujets/utilisation-des-pesticides' },
  ],
  text: {
    fr: {
      title: "Punaise de l'érable : insecte noir et rouge sur le mur",
      description: "Les insectes noir et rouge sur un mur au soleil sont sans doute des punaises de l'érable. Elles ne piquent pas. Comment les garder dehors à l'automne.",
      heading: "Punaise de l'érable : reconnaître ces insectes noir et rouge",
      summary: "Des insectes noirs à lignes rouges, en groupe sur un mur ensoleillé, sont probablement des punaises de l'érable. Elles ne piquent pas, n'abîment pas la maison et n'ont aucun lien avec les punaises de lit. Aspirez celles qui sont entrées et bouchez les fentes avant septembre.",
      imageAlt: "Punaise de l'érable noire aux lignes rouge orangé et aux yeux rouges, posée sur du bois",
      imageCaption: "Les yeux rouges et les lignes rouges sur le dos la rendent facile à reconnaître.",
      facts: [
        { label: 'Taille', value: 'Environ 13 mm' },
        { label: 'Couleur', value: 'Noire, avec des lignes rouges' },
        { label: 'Danger pour les gens', value: 'Aucun' },
        { label: 'Sur les murs', value: 'Septembre et octobre' },
      ],
      signs: [
        { title: 'Un groupe sur le mur au soleil', text: "Elles se réchauffent sur les façades au sud et à l'ouest, parfois par centaines, les belles journées d'automne." },
        { title: 'De petites bêtes toutes rouges', text: "Ce sont les jeunes. On les voit l'été sur les érables et par terre, là où les graines sont tombées." },
        { title: 'Une visiteuse en janvier', text: "Quand il fait doux et que le soleil chauffe le mur, une punaise qui hiverne dans le mur sort près d'une fenêtre." },
        { title: 'Des taches sur un rideau', text: 'Leurs excréments tachent les tissus. Une punaise écrasée laisse aussi une marque rouge.' },
      ],
      actNow: [
        "Passez l'aspirateur sur celles qui sont à l'intérieur, puis videz-le tout de suite dans un sac fermé. Sinon, elles ressortent.",
        'Évitez de les écraser sur un mur peint ou un rideau, à cause des taches.',
        "Dehors, délogez-les du mur avec un bon jet d'eau, s'il ne gèle pas.",
        "Cherchez par où elles entrent : cadre de fenêtre, moustiquaire déchirée, évent sans grillage, fente dans le revêtement.",
      ],
      treatment: [
        "La plupart du temps, vous n'avez pas besoin d'un exterminateur. Un aspirateur et un tube de scellant règlent mieux le problème qu'un produit. L'Université du New Hampshire ne recommande généralement pas d'insecticide contre cet insecte.",
        "Méfiez-vous des conseils américains trouvés en ligne. Certains proposent le carbaryl, un insecticide dont la vente et l'usage sont interdits à Montréal.",
        "Appelez-nous si vous n'êtes pas certain de l'espèce ou si elles entrent chaque automne et que vous ne trouvez pas l'accès. Une photo envoyée par WhatsApp suffit souvent pour les identifier. Au besoin, on vient voir la façade. L'inspection est gratuite et le prix des travaux se donne par téléphone, au 514 582-4400.",
      ],
      identification: [
        "La punaise de l'érable négondo, ou punaise d'érable, tire son nom de l'arbre qui la nourrit, aussi appelé érable à Giguère. Elle est allongée et plate, avec trois lignes rouges derrière la tête et un liseré rouge sur les ailes. Les jeunes sont presque entièrement rouges et n'ont pas d'ailes.",
        {
          table: {
            caption: "Punaise de l'érable, punaise de lit et punaise marbrée",
            head: ['Indice', "Punaise de l'érable", 'Punaise de lit', 'Punaise marbrée'],
            rows: [
              ['Taille', 'Environ 13 mm', '4 à 7 mm', '12 à 17 mm'],
              ['Allure', 'Noire à lignes rouges, allongée', 'Brune, ovale et plate, sans ailes', 'Brun marbré, en forme de bouclier'],
              ['Où', 'Mur ensoleillé, fenêtres', 'Matelas, sommier, plinthes', "Fenêtres et murs, à l'automne"],
              ['Nourriture', "Feuilles, fleurs et graines d'érable", 'Sang, la nuit', 'Fruits, légumes, plantes ornementales'],
              ['Ennui', 'Taches', 'Piqûres, et elle se multiplie dans le logement', 'Mauvaise odeur si on la dérange'],
            ],
          },
        },
        "La punaise marbrée entre dans les maisons à la même période. La Ville de Montréal conseille de sceller les fissures, de réparer les moustiquaires et de passer l'aspirateur, comme pour la punaise de l'érable. Si vous voyez plutôt de grosses mouches lentes près des fenêtres, lisez notre page sur les [mouches](pest/house-flies).",
      ],
      lifecycle: [
        { title: 'Printemps', text: "Les adultes sortent des murs et des greniers et retournent aux arbres. Les œufs, pondus sur l'écorce et les feuilles, éclosent en 11 à 14 jours." },
        { title: 'Été', text: "Les jeunes se nourrissent de feuilles et de graines, surtout sur l'érable négondo et l'érable argenté. Les dégâts sur l'arbre sont légers." },
        { title: 'Automne', text: "Une deuxième génération est active en août et en septembre. C'est elle qui se rassemble sur votre mur et cherche un abri." },
        { title: 'Hiver', text: "Elles restent immobiles dans un mur ou un grenier, sauf quand il fait doux. Elles ne se reproduisent pas dans la maison." },
      ],
      hidingPlaces: [
        'Sous le revêtement extérieur',
        "Dans l'épaisseur des murs et au grenier",
        'Autour des cadres de portes et de fenêtres',
        'Dans les feuilles mortes des gouttières',
        'Sous les roches, les planches et les débris au pied de la maison',
      ],
      health: [
        "Aucun risque connu. La punaise de l'érable se nourrit de plantes et ne s'intéresse ni à votre sang ni à votre nourriture. L'Encyclopédie canadienne la dit inoffensive, autant pour les gens que pour les animaux de compagnie.",
        "Elle ne ronge pas le bois et ne troue pas les tissus. Si quelqu'un se fait piquer la nuit, la cause est ailleurs : commencez par notre guide sur les [piqûres de punaises de lit](guide/bed-bug-bites).",
      ],
      prevention: [
        { title: 'Scellez avant septembre', text: "Faites le tour des fenêtres, des portes, du revêtement et des fondations. En octobre, une partie d'entre elles est déjà dans les murs." },
        { title: 'Grillagez les évents', text: "Un grillage fin sur les évents du grenier et du soffite les arrête. Changez aussi les moustiquaires percées." },
        { title: 'Retirez le climatiseur', text: "Un appareil de fenêtre laisse des fentes sur les côtés. Enlevez-le ou couvrez-le avant l'automne." },
        { title: 'Dégagez les fondations', text: "Ratissez les feuilles et les herbes sur deux à trois mètres, d'abord du côté sud et du côté ouest." },
        { title: 'Ramassez les graines', text: "Les samares tombées de l'érable les nourrissent. Moins il y en a près du mur, mieux c'est." },
      ],
      extraSections: [
        {
          heading: 'Pourquoi elles choisissent votre maison',
          blocks: [
            "Il leur faut du soleil, un érable dans le secteur et une fente. L'arbre n'est pas forcément chez vous : elles peuvent voler jusqu'à trois kilomètres. Leur nombre change beaucoup d'une année à l'autre et monte après un été chaud et sec.",
            "Une façade au sud chauffe plus longtemps en octobre, et c'est là qu'elles se posent. Votre voisin d'en face, côté nord, n'en voit peut-être aucune.",
          ],
        },
        {
          heading: "Couper l'érable pour s'en débarrasser",
          blocks: [
            "On ne vous le conseille pas. Des universités américaines suggèrent d'enlever les érables négondo femelles, ceux qui portent des graines, mais c'est beaucoup pour un insecte qui tache des rideaux. D'autres punaises viendront des arbres du quartier. Si l'arbre doit partir pour une autre raison, vérifiez d'abord les règles de votre arrondissement.",
          ],
        },
      ],
      faqs: [
        {
          question: "Est-ce que la punaise d'érable pique?",
          answer: "Non. Elle perce des feuilles et des graines d'érable pour en boire le jus. L'Université du Wisconsin la juge complètement inoffensive pour l'humain.",
        },
        {
          question: "La punaise de l'érable est-elle une punaise de lit?",
          answer: "Non. Les deux portent le même nom courant, et c'est à peu près tout. La [punaise de lit](pest/bed-bugs) est brune, deux fois plus petite et sans ailes. Elle se cache près du lit et boit du sang.",
        },
        {
          question: 'Comment se débarrasser des punaises rouges et noires sur la maison?',
          answer: "Un jet d'eau les fait tomber du mur. Vous pouvez aussi les balayer dans un seau d'eau savonneuse. D'autres reviendront tant qu'il fera soleil, alors mettez surtout du temps sur les fentes et les moustiquaires.",
        },
        {
          question: 'Est-ce que les punaises de l\'érable pondent dans la maison?',
          answer: "Elles ne se reproduisent pas à l'intérieur. Celles que vous voyez en hiver sont entrées à l'automne et cherchent la sortie. Aspirez-les au fur et à mesure.",
        },
        {
          question: "Vont-elles revenir l'automne prochain?",
          answer: "Probablement, si le mur est au soleil et qu'il reste des fentes. Celles du printemps retournent aux arbres et une nouvelle génération arrive en août. Scellez pendant l'été. Notre [calendrier des parasites](guide/pest-calendar) montre ce qui arrive ensuite, mois par mois.",
        },
      ],
    },
    en: {
      title: 'Boxelder bugs: the black and red bugs on your wall',
      description: 'Black and red bugs on a sunny wall are most likely boxelder bugs. They do not bite and are not bed bugs. How to keep them out of a Montreal home in fall.',
      heading: 'Boxelder bugs: what are these black and red bugs?',
      summary: 'Black bugs with red lines, gathered on a sunny wall, are most likely boxelder bugs. They do not bite, they do not damage the house, and they have nothing to do with bed bugs. Vacuum up the ones that got in and seal the gaps before September.',
      imageAlt: 'Black boxelder bug with orange-red lines and red eyes on a piece of wood',
      imageCaption: 'Red eyes and red lines on the back make it easy to recognize.',
      facts: [
        { label: 'Size', value: 'About 13 mm' },
        { label: 'Colour', value: 'Black with red lines' },
        { label: 'Danger to people', value: 'None' },
        { label: 'On walls', value: 'September and October' },
      ],
      signs: [
        { title: 'A crowd on a sunny wall', text: 'They warm up on south and west walls, sometimes by the hundreds, on nice fall days.' },
        { title: 'Small bugs that are all red', text: 'Those are the young. You see them in summer on maples and on the ground where seeds have fallen.' },
        { title: 'One visitor in January', text: 'When it is mild and the sun heats the wall, a bug that was wintering inside it turns up at a window.' },
        { title: 'Stains on a curtain', text: 'Their droppings mark fabric. A crushed bug also leaves a red stain.' },
      ],
      actNow: [
        'Vacuum up the ones indoors, then empty the vacuum right away into a sealed bag. Otherwise they crawl back out.',
        'Try not to crush them on painted walls or curtains, because they stain.',
        'Outside, knock them off the wall with a strong jet of water, if it is not freezing.',
        'Look for the way in: a window frame, a torn screen, a vent without mesh, a crack in the siding.',
      ],
      treatment: [
        'Most of the time you do not need an exterminator. A vacuum and a tube of caulking do more for this problem than a product does. The University of New Hampshire generally does not recommend insecticide for this insect.',
        'Be careful with American advice online. Some of it suggests carbaryl, an insecticide that cannot be sold or used in Montreal.',
        'Call us if you are not sure what you have, or if they get in every fall and you cannot find where. A photo on WhatsApp is often enough to identify them. If needed, we come and look at the wall. The inspection is free, and the price of any work is given by phone at 514 582-4400.',
      ],
      identification: [
        'A boxelder bug is long and flat, with three red lines behind the head and a red edge along the wings. The young are almost all red and have no wings. The name comes from the boxelder, better known in Canada as the Manitoba maple. Some people call them maple bugs.',
        {
          table: {
            caption: 'Boxelder bug, bed bug and brown marmorated stink bug',
            head: ['Clue', 'Boxelder bug', 'Bed bug', 'Stink bug'],
            rows: [
              ['Size', 'About 13 mm', '4 to 7 mm', '12 to 17 mm'],
              ['Look', 'Black with red lines, long', 'Brown, oval and flat, no wings', 'Marbled brown, shaped like a shield'],
              ['Where', 'Sunny walls, windows', 'Mattress, box spring, baseboards', 'Windows and walls in fall'],
              ['Food', 'Maple leaves, flowers and seeds', 'Blood, at night', 'Fruit, vegetables, ornamental plants'],
              ['Trouble', 'Stains', 'Bites, and it multiplies indoors', 'Bad smell when disturbed'],
            ],
          },
        },
        'Stink bugs come indoors at the same time of year. The City of Montreal recommends sealing cracks, repairing screens and using a vacuum, as you would for boxelder bugs. If you are seeing big, slow flies near the windows instead, read our page on [flies](pest/house-flies).',
      ],
      lifecycle: [
        { title: 'Spring', text: 'Adults leave walls and attics and go back to the trees. Their eggs, laid on bark and leaves, hatch in 11 to 14 days.' },
        { title: 'Summer', text: 'The young feed on leaves and seeds, mostly on Manitoba maple and silver maple. The tree suffers very little.' },
        { title: 'Fall', text: 'A second generation is active in August and September. Those are the ones that gather on your wall and look for shelter.' },
        { title: 'Winter', text: 'They sit still inside a wall or attic, except when it turns mild. They do not breed indoors.' },
      ],
      hidingPlaces: [
        'Under the siding',
        'Inside walls and in the attic',
        'Around door and window frames',
        'In dead leaves sitting in the gutters',
        'Under rocks, boards and debris along the foundation',
      ],
      health: [
        'There is no known risk. Boxelder bugs feed on plants and have no interest in your blood or your food. The Canadian Encyclopedia says they pose no threat to humans or pets.',
        'They do not chew wood or make holes in fabric. If someone is getting bitten at night, something else is doing it. Start with our guide to [bed bug bites](guide/bed-bug-bites).',
      ],
      prevention: [
        { title: 'Seal before September', text: 'Go around the windows, doors, siding and foundation. By October some of them are already inside the walls.' },
        { title: 'Screen the vents', text: 'Fine mesh over attic and soffit vents stops them. Replace torn window screens while you are at it.' },
        { title: 'Take out the air conditioner', text: 'A window unit leaves gaps on the sides. Remove it or cover it before fall.' },
        { title: 'Clear along the foundation', text: 'Rake leaves and weeds back two to three metres, starting with the south and west sides.' },
        { title: 'Pick up maple seeds', text: 'They feed on the fallen keys. The fewer there are near the wall, the better.' },
      ],
      extraSections: [
        {
          heading: 'Why they picked your house',
          blocks: [
            'They need sun, a maple in the area and a gap. The tree does not have to be yours, since they can fly up to three kilometres. Their numbers change a lot from year to year and go up after a hot, dry summer.',
            'A south-facing wall stays warm longer in October, and that is where they land. Your neighbour across the street, facing north, may not see a single one.',
          ],
        },
        {
          heading: 'Cutting down the maple',
          blocks: [
            'We do not recommend it. Some American universities suggest removing female boxelder trees, the ones that carry seeds, but that is a lot to do about an insect that stains curtains. Others will fly in from trees down the street. If the tree has to go for another reason, check the rules in your borough first.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do boxelder bugs bite?',
          answer: 'No. They pierce maple leaves and seeds and drink the juice. The University of Wisconsin calls them completely harmless to humans.',
        },
        {
          question: 'Are boxelder bugs the same as bed bugs?',
          answer: 'No. [Bed bugs](pest/bed-bugs) are brown, about half the size, and have no wings. They hide near the bed and drink blood. Boxelder bugs are black and red, and you find them on walls and windows.',
        },
        {
          question: 'How do I get rid of red and black bugs on my house?',
          answer: 'A jet of water knocks them off the wall. You can also sweep them into a bucket of soapy water. More will come as long as it is sunny, so spend most of your time on the gaps and screens.',
        },
        {
          question: 'Do boxelder bugs lay eggs in the house?',
          answer: 'They do not breed indoors. The ones you see in winter came in during the fall and are looking for the way out. Vacuum them up as they appear.',
        },
        {
          question: 'Will they come back next fall?',
          answer: 'Probably, if the wall gets sun and there are still gaps. The spring adults go back to the trees and a new generation shows up in August. Do the sealing in summer. Our [pest calendar](guide/pest-calendar) shows what comes next, month by month.',
        },
      ],
    },
  },
};

export default boxelderBugs;
