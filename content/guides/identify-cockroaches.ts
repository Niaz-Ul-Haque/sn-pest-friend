import type { Guide } from '../types';

const identifyCockroaches: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'cockroaches',
  related: ['pest/cockroaches', 'guide/get-rid-of-cockroaches', 'guide/who-pays-exterminator', 'contact', 'guide/cockroach-eggs'],
  sources: [
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: 'The Canadian Encyclopedia, Cockroach', url: 'https://thecanadianencyclopedia.ca/en/article/cockroach' },
    { label: 'NC State Extension, Biology and Behavior of the German Cockroach', url: 'https://content.ces.ncsu.edu/biology-behavior-of-the-german-cockroach' },
    { label: 'University of California IPM, Cockroaches', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7467.html' },
    { label: 'Penn State Extension, Brown-Banded Cockroaches', url: 'https://extension.psu.edu/brown-banded-cockroaches' },
    { label: 'Penn State Extension, Wood Cockroaches', url: 'https://extension.psu.edu/wood-cockroaches' },
  ],
  text: {
    fr: {
      title: 'Reconnaître les coquerelles : germanique ou américaine?',
      description: 'Taille, couleur, lignes derrière la tête et pièce où vous la trouvez : un tableau pour distinguer quatre espèces de coquerelles et savoir quoi traiter.',
      cardText: 'Germanique, américaine, orientale ou à bandes brunes : comment les distinguer.',
      heading: 'Quelle espèce de coquerelle avez-vous trouvée?',
      summary: "Mesurez-la, puis regardez juste derrière la tête. Si elle est brun pâle, fait de 13 à 16 mm et porte deux lignes foncées, c'est une coquerelle germanique, la plus courante dans les villes canadiennes. Une grosse coquerelle foncée vient plutôt d'un sous-sol, d'un drain ou d'une conduite.",
      sections: [
        {
          heading: 'Les quatre espèces côte à côte',
          blocks: [
            {
              table: {
                caption: "Coquerelles que l'on trouve dans les bâtiments au Canada",
                head: ['Espèce', 'Adulte', 'À quoi la reconnaître', 'Où la chercher'],
                rows: [
                  ['Germanique', '13 à 16 mm', 'Brun pâle, deux lignes foncées derrière la tête', 'Cuisine, salle de bain'],
                  ['À bandes brunes', 'Environ 13 mm', 'Brun pâle, bandes en travers des ailes et du corps', 'Haut des armoires, meubles, appareils électriques'],
                  ['Orientale', '25 à 32 mm', 'Presque noire et luisante, ailes courtes ou absentes', 'Sous-sol frais, drain, salle de lavage'],
                  ['Américaine', '38 à 50 mm', 'Brun-rouge, bord jaunâtre derrière la tête, longues ailes', "Sous-sol chaud, conduites, grands bâtiments"],
                ],
              },
            },
            "Sans règle, servez-vous de votre monnaie. Une germanique adulte est plus courte qu'une pièce de 10 cents (18 mm). Une américaine dépasse largement une pièce de 2 $ (28 mm).",
          ],
        },
        {
          heading: 'Comment identifier la vôtre',
          blocks: [
            {
              steps: [
                "Attrapez-la entière, avec un piège collant ou un verre retourné. Une fois écrasée, elle est difficile à identifier.",
                'Mesurez le corps sans compter les antennes.',
                'Regardez la plaque juste derrière la tête. Deux lignes parallèles : germanique. Un bord jaunâtre : américaine. Une plaque unie sur un insecte presque noir : orientale.',
                "Regardez les ailes. Chez l'orientale, elles s'arrêtent avant le bout du corps, et la femelle n'a que des moignons.",
                "Notez la pièce et la hauteur : au sol près de l'évier, ou dans le haut d'une armoire?",
              ],
            },
            "S'il vous reste un doute, prenez une photo du dessus avec une pièce de monnaie à côté et [envoyez-la-nous](whatsapp). Une photo nette de la tête suffit en général pour trancher.",
          ],
        },
        {
          heading: 'Petite et brun pâle',
          blocks: [
            "Il n'y a que deux candidates, et elles ont presque la même taille. La germanique reste près de l'eau et de la nourriture, dans la chaleur de la cuisine ou de la salle de bain. Celle à bandes brunes préfère le chaud et le sec. On la trouve autour du moteur du frigo, derrière un cadre, dans une commode ou une patte de meuble creuse, souvent loin de tout robinet.",
            "Les œufs sont un autre indice. La femelle germanique garde sa capsule au bout de l'abdomen presque jusqu'à l'éclosion. Cette capsule beige mesure 8 mm et contient environ 40 œufs. L'autre espèce colle les siennes sous les meubles, au plafond ou dans un placard. Des capsules collées en groupe sous un tiroir de chambre désignent donc la coquerelle à bandes brunes.",
          ],
        },
        {
          heading: 'Grosse et foncée',
          blocks: [
            "Si elle mesure 4 ou 5 cm et qu'elle est brun-rouge avec de longues ailes, c'est l'américaine. Dans les régions froides, elle vit surtout dans les grands bâtiments et près des [tunnels de vapeur](https://extension.psu.edu/american-cockroaches).",
            "L'[orientale](https://extension.psu.edu/oriental-cockroaches) est plus courte et presque noire. Elle grimpe mal sur les surfaces lisses, alors on la trouve au sol, ou prisonnière d'une baignoire. Elle aime les endroits frais et humides. Commencez par le tour de la laveuse et le drain de plancher. Le [carabe](pest/ground-beetles), un coléoptère noir qui entre du jardin, lui ressemble.",
            "Les deux peuvent arriver par la plomberie, surtout si un tuyau est brisé ou si un siphon ne retient plus d'eau. Versez de l'eau dans le drain de plancher du sous-sol pour remplir le siphon, puis vérifiez que la grille est en place.",
          ],
        },
        {
          heading: 'Celle qui arrive avec le bois de chauffage',
          blocks: [
            "La coquerelle des bois vit dehors, dans les feuilles mortes, notamment dans l'ouest du Québec. Le mâle mesure jusqu'à 25 mm et vole vers les lumières le soir. Elle entre aussi avec les bûches.",
            "À l'intérieur, elle se dessèche et meurt en quelques jours sans se reproduire. Aucun traitement n'est nécessaire. Mettez-la dehors et ne rentrez que le bois que vous allez brûler dans les prochaines heures.",
          ],
        },
        {
          heading: "Ce que l'espèce change au traitement",
          blocks: [
            {
              list: [
                "Germanique : c'est l'espèce domestique qui se reproduit le plus vite. Placez l'appât dans la cuisine et la salle de bain, et faites vérifier les logements voisins. Les étapes sont dans notre guide [comment se débarrasser des coquerelles](guide/get-rid-of-cockroaches).",
                "À bandes brunes : cherchez dans toutes les pièces, y compris en hauteur. L'appât donne de moins bons résultats avec elle, alors il faut inspecter les meubles un par un.",
                "Orientale ou américaine : réparez d'abord le drain, le tuyau ou l'humidité. Sinon, d'autres entreront par le même chemin.",
              ],
            },
            "On identifie l'espèce avant de traiter, et l'inspection est gratuite. Notre page sur les [coquerelles](pest/cockroaches) décrit le traitement et la préparation.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les coquerelles volent?',
          answer: "Cela dépend de l'espèce. La germanique a des ailes, mais elle ne vole pas, et l'orientale non plus. Le mâle à bandes brunes s'envole facilement quand on le dérange. L'américaine peut voler, mais elle le fait rarement dans les régions froides.",
        },
        {
          question: 'Coquerelle ou blatte : est-ce le même insecte?',
          answer: "Oui. Coquerelle est le mot courant au Québec. Blatte est celui des documents officiels, comme la page de Santé Canada.",
        },
        {
          question: 'À quoi ressemble un bébé coquerelle?',
          answer: "À un petit adulte sans ailes. La germanique mesure environ 3 mm à la naissance et mue cinq ou six fois avant d'être adulte. Si votre piège contient des petites de plusieurs tailles, elles se reproduisent sur place.",
        },
        {
          question: 'Quelle est la coquerelle la plus courante à Montréal?',
          answer: "On n'a trouvé aucun chiffre officiel pour la ville. À l'échelle du pays, l'Encyclopédie canadienne place la germanique au premier rang en milieu urbain. C'est donc la première à envisager si la vôtre est petite et vient de la cuisine.",
        },
      ],
    },
    en: {
      title: 'German or American cockroach? How to tell them apart',
      description: 'Size, colour, stripes behind the head and the room it was in: a table to tell four cockroach species apart and work out where to treat.',
      cardText: 'German, American, Oriental or brown-banded: how to tell which one you have.',
      heading: 'Which cockroach do I have?',
      summary: 'Measure it, then look right behind the head. If it is light brown, 13 to 16 mm long and has two dark stripes, it is a German cockroach, the most common one in Canadian cities. A big dark one more likely came from a basement, a drain or a pipe.',
      sections: [
        {
          heading: 'The four species side by side',
          blocks: [
            {
              table: {
                caption: 'Cockroaches found in Canadian buildings',
                head: ['Species', 'Adult size', 'What to look for', 'Where to look'],
                rows: [
                  ['German', '13 to 16 mm', 'Light brown, two dark stripes behind the head', 'Kitchen, bathroom'],
                  ['Brown-banded', 'About 13 mm', 'Light brown, bands across the wings and body', 'Upper cupboards, furniture, electrical appliances'],
                  ['Oriental', '25 to 32 mm', 'Nearly black and shiny, short wings or none', 'Cool basement, drain, laundry area'],
                  ['American', '38 to 50 mm', 'Reddish brown, yellowish edge behind the head, long wings', 'Warm basement, pipes, large buildings'],
                ],
              },
            },
            'If you have no ruler, use your change. An adult German cockroach is shorter than a dime (18 mm). An American one is much longer than a toonie (28 mm).',
          ],
        },
        {
          heading: 'Identify yours in five minutes',
          blocks: [
            {
              steps: [
                'Catch it whole, with a sticky trap or an upside-down glass. A crushed one is hard to identify.',
                'Measure the body and leave out the antennae.',
                'Look at the plate right behind the head. Two parallel stripes: German. A yellowish edge: American. A plain plate on a nearly black insect: Oriental.',
                "Look at the wings. An Oriental cockroach's wings stop short of the end of the body, and the female has only stubs.",
                'Write down the room and the height: on the floor by the sink, or at the top of a cupboard?',
              ],
            },
            'If you are still unsure, take a photo from above with a coin beside it and [send it to us](whatsapp). A sharp picture of the head area usually settles it.',
          ],
        },
        {
          heading: 'Small and light brown',
          blocks: [
            'There are only two candidates, and they are almost the same size. The German cockroach stays near food and water, in a warm kitchen or bathroom. The brown-banded one likes it warm and dry. It turns up around the fridge motor, behind a picture frame, in a dresser or inside a hollow furniture leg, often nowhere near a tap.',
            "The eggs are another clue. A German female carries her egg case at the tip of her abdomen almost until it hatches. It is beige, 8 mm long and holds about 40 eggs. The other species glues hers under furniture, on ceilings or in closets. So a cluster of egg cases stuck under a bedroom drawer means brown-banded.",
          ],
        },
        {
          heading: 'Big and dark',
          blocks: [
            'If it is 4 or 5 cm long and reddish brown with long wings, it is an American cockroach. In cold climates it lives mostly in large buildings and near [steam tunnels](https://extension.psu.edu/american-cockroaches).',
            'The [Oriental cockroach](https://extension.psu.edu/oriental-cockroaches) is shorter and nearly black. It cannot climb smooth surfaces well, so you find it on the floor or stuck in a bathtub. It likes cool, damp places. Start with the area around the washer and the floor drain. A [ground beetle](pest/ground-beetles), a black beetle that wanders in from the garden, looks similar.',
            'Both can come in through the plumbing, especially if a pipe is broken or a drain trap no longer holds water. Pour water into the basement floor drain to refill the trap, then check that the grate is in place.',
          ],
        },
        {
          heading: 'The one that comes in with firewood',
          blocks: [
            'Wood cockroaches live outside in dead leaves, including in western Quebec. Males reach 25 mm and fly toward lights in the evening. They also ride in on logs.',
            'Indoors they dry out and die within a few days, without breeding. No treatment is needed. Put any you find outside, and only bring in the wood you will burn in the next few hours.',
          ],
        },
        {
          heading: 'How the species changes the treatment',
          blocks: [
            {
              list: [
                'German: it breeds faster than any other household species. Put bait in the kitchen and bathroom, and have the neighbouring units checked. The steps are in our guide on [how to get rid of cockroaches](guide/get-rid-of-cockroaches).',
                'Brown-banded: search every room, up high as well. Bait works less well on this one, so the furniture has to be checked piece by piece.',
                'Oriental or American: repair the drain, the pipe or the damp spot first. Otherwise more will come in the same way.',
              ],
            },
            'We identify the species before we treat, and the inspection is free. Our [cockroach page](pest/cockroaches) describes the treatment and how to prepare.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do cockroaches fly?',
          answer: 'It depends on the species. German cockroaches have wings but cannot fly, and Oriental ones do not fly either. Male brown-banded cockroaches take off easily when disturbed. American cockroaches can fly but rarely do in cold climates.',
        },
        {
          question: 'Is a "coquerelle" the same thing as a "blatte"?',
          answer: 'Yes, both mean cockroach. Coquerelle is the everyday word in Quebec. Blatte is the one you will see in official French documents, so a notice from your building may use either.',
        },
        {
          question: 'What does a baby cockroach look like?',
          answer: 'Like a small adult with no wings. A German cockroach is about 3 mm long when it hatches and sheds its skin five or six times before it is an adult. If your trap holds young ones of several sizes, they are breeding in your home.',
        },
        {
          question: 'Which cockroach is most common in Montreal?',
          answer: 'We found no official figures for the city. Across the country, the Canadian Encyclopedia lists the German cockroach as the most common urban species. If yours is small and came from the kitchen, check for that one first.',
        },
      ],
    },
  },
};

export default identifyCockroaches;
