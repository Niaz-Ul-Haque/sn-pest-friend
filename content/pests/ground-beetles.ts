import type { Pest } from '../types';

const groundBeetles: Pest = {
  updated: '2026-12-25',
  related: ['guide/identify-cockroaches', 'pest/cockroaches', 'pest/larder-beetles', 'pest/earwigs'],
  sources: [
    { label: 'Ohio State University Extension, ground beetles', url: 'https://ohioline.osu.edu/factsheet/HYG-2102-10' },
    { label: 'Environnement Canada, Espèces sauvages 2010, carabes', url: 'https://www.canada.ca/fr/environnement-changement-climatique/services/registre-public-especes-peril/publications/especes-sauvages-2010/chapitre-13.html' },
    { label: 'The Canadian Entomologist, carabes des champs de soya au Québec', url: 'https://www.cambridge.org/core/journals/canadian-entomologist/article/abs/diversity-and-seasonal-density-of-carabid-beetles-coleoptera-carabidae-in-relation-to-the-soybean-aphid-in-soybean-crop-in-quebec-canada/0F57D96A8DF575D0DF7219F32B1A7A82' },
    { label: 'University of Nebraska, cockroaches', url: 'https://hles.unl.edu/insects/urban-entomology/cockroaches/' },
    { label: 'Commission canadienne des grains, dermeste du lard', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/dermeste-lard.html' },
    { label: 'Santé Canada, vers blancs', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/vers-blancs.html' },
  ],
  text: {
    fr: {
      title: 'Gros insecte noir dans la maison : carabe ou coquerelle?',
      description: "Un gros scarabée noir qui court au sous-sol est souvent un carabe, un insecte utile entré par accident. Pour écarter la coquerelle, regardez la tête.",
      heading: 'Carabe : le scarabée noir qui court dans la maison',
      summary: "Un insecte noir qui court vite, avec une ligne droite au milieu du dos et la tête bien visible, est probablement un carabe. Ce coléoptère du jardin est entré par accident et ne s'installera pas chez vous. Mettez-le dehors. Si la tête est cachée sous une plaque, agissez comme pour une coquerelle.",
      imageCaption: 'La plupart des carabes sont noirs ou bruns, avec de longues pattes.',
      facts: [
        { label: 'Taille', value: "Souvent 10 à 15 mm, jusqu'à 30 mm" },
        { label: 'Danger', value: 'Aucun, un gros peut pincer' },
        { label: 'Vit', value: 'Dehors, sous les pierres' },
        { label: 'Traitement', value: 'Presque jamais utile' },
      ],
      signs: [
        {
          title: 'Un insecte noir qui file au plancher',
          text: "Il court vite sur de longues pattes, le plus souvent le soir, et il vole rarement.",
        },
        {
          title: 'Une ligne au milieu du dos',
          text: "Ses deux ailes dures se rejoignent en ligne droite. De près, on voit aussi de fines rayures dans le sens de la longueur.",
        },
        {
          title: "Un à la fois, près d'une porte",
          text: "La lumière l'attire, puis il passe sous la porte ou par une fenêtre du sous-sol. En voir un dans la semaine ne veut pas dire qu'il y a un nid.",
        },
        {
          title: "D'autres sous les pierres dehors",
          text: "Soulevez une dalle, un pot ou une planche près de la fondation. Si vous en voyez courir, vous savez d'où vient le vôtre.",
        },
      ],
      actNow: [
        "Photographiez-le du dessus, avec une pièce de monnaie à côté pour la taille.",
        "Attrapez-le avec un verre et un carton, ou poussez-le dans un porte-poussière.",
        "Relâchez-le loin de la maison, dans un coin de jardin.",
        "Éteignez la lumière extérieure ce soir et regardez si le jour passe sous la porte du sous-sol.",
        "Si la photo montre une tête cachée, posez des pièges collants dans la cuisine et la salle de bain dès maintenant.",
      ],
      treatment: [
        "Pour un carabe, gardez votre argent. L'[Université d'État de l'Ohio](https://ohioline.osu.edu/factsheet/HYG-2102-10) écrit qu'il ne s'établit pas à l'intérieur, et que l'écraser ou le sortir fonctionne aussi bien qu'un insecticide.",
        "Appelez-nous si vous hésitez avec une coquerelle, si vous voyez l'insecte la nuit dans la cuisine, ou s'il en entre plusieurs par semaine et que vous ne trouvez pas l'accès. On identifie l'insecte, on inspecte les portes et la fondation, et on vous dit si un traitement est utile. Dans ce cas, le produit est homologué par Santé Canada et tout le monde sort pendant l'application.",
        "Commencez par une photo [par WhatsApp](whatsapp). Elle suffit d'habitude pour reconnaître un carabe et savoir si une visite est utile.",
      ],
      identification: [
        "La tête aide plus que la couleur. Celle du carabe dépasse à l'avant du corps, avec des mâchoires visibles chez les plus gros. Celle de la coquerelle est [cachée sous une plaque en forme de bouclier](https://hles.unl.edu/insects/urban-entomology/cockroaches/), et on voit surtout les antennes.",
        {
          table: {
            caption: 'Carabe, coquerelle, dermeste du lard ou hanneton',
            head: ['Insecte', 'Taille', 'Dos', 'Autre indice', 'Quoi faire'],
            rows: [
              ['Carabe', 'Souvent 10 à 15 mm', 'Noir, ligne droite et fines rayures', "Tête visible, court vite, seul", 'Le sortir'],
              ['[Coquerelle](pest/cockroaches)', '13 à 16 mm pour la plus courante, 25 à 32 mm pour la noire', 'Brun clair, deux lignes derrière la tête, ou presque noir', 'Tête cachée, corps aplati', 'Agir le jour même'],
              ['[Dermeste du lard](pest/larder-beetles)', '7 à 9 mm', 'Foncé, bande pâle avec des points noirs', "Près de viande séchée, de fromage ou d'insectes morts", 'Trouver ce qu\'il mange'],
              ['Hanneton (barbeau)', "Jusqu'à 2,5 cm", 'Brun rougeâtre, luisant', 'Ses larves sont des [vers blancs](guide/japanese-beetles) de pelouse', 'Le sortir'],
            ],
          },
        },
        "Si votre insecte ressemble à la deuxième ligne du tableau, notre guide montre [quelle espèce de coquerelle](guide/identify-cockroaches) vous avez. La grosse noire est l'orientale, la plus facile à confondre avec un carabe. Ses ailes sont courtes ou absentes, alors que des ailes dures couvrent tout le dos du carabe.",
      ],
      lifecycle: [
        { title: 'Œufs', text: "La femelle les pond un par un dans la terre, à un endroit humide qu'elle choisit. Elle ne pond pas dans une maison." },
        { title: 'Larves', text: "Elles passent par trois stades et chassent avec de longues mandibules pointues." },
        { title: 'Adultes', text: "Ceux qui se reproduisent au printemps vivent généralement de deux à cinq ans. La plupart des autres ne dépassent pas une saison de reproduction." },
        { title: 'Hiver', text: "Ils le passent dehors, sous les roches, les feuilles ou l'écorce. On les revoit de la fonte des neiges jusqu'aux premières neiges." },
      ],
      hidingPlaces: [
        'Sous les pierres, les dalles et les pots',
        'Sous les planches et les billots posés au sol',
        'Dans un paillis épais contre la fondation',
        'Sous la lumière de la porte, le soir',
        'Au sous-sol, près des fenêtres et de la porte',
        'Sur le plancher du garage',
      ],
      health: [
        "Selon l'Université d'État de l'Ohio, les carabes ne sont dangereux ni pour les gens, ni pour les animaux de compagnie, ni pour la maison. Un gros carabe serré entre les doigts peut pincer et dégager une mauvaise odeur, alors utilisez un verre.",
        "La coquerelle demande plus de prudence, surtout si quelqu'un fait de l'asthme. Notre page sur les [coquerelles](pest/cockroaches) explique pourquoi et quoi faire en premier.",
      ],
      prevention: [
        { title: 'Une ampoule jaune à la porte', text: "Elle attire moins les insectes qu'une ampoule blanche. Éteignez-la quand vous n'en avez pas besoin." },
        { title: 'Un seuil sans jour', text: "Posez un coupe-froid sous la porte du sous-sol et celle du garage." },
        { title: 'Des fentes scellées', text: "Passez du scellant autour des fenêtres du sous-sol et dans les fissures de la fondation." },
        { title: 'Rien contre le mur', text: "Éloignez les pierres, les planches et le bois de chauffage. Ne mettez pas plus de 5 à 8 cm de paillis." },
      ],
      extraSections: [
        {
          heading: 'Gros insecte noir : quand s\'inquiéter',
          blocks: [
            "L'endroit et l'heure donnent souvent la réponse avant même la photo.",
            {
              list: [
                "Un seul, au sous-sol ou près de la porte-patio : probablement un carabe.",
                "Il se sauve derrière le comptoir quand vous allumez la nuit : traitez ça comme une coquerelle jusqu'à preuve du contraire.",
                "Il est noir avec une taille très mince et des antennes pliées : c'est une fourmi, peut-être une [fourmi charpentière](pest/carpenter-ants).",
                "Il porte une bande pâle en travers du dos : c'est un dermeste du lard. Si vous en voyez plusieurs, ils ont trouvé à manger tout près.",
              ],
            },
          ],
        },
        {
          heading: 'Pourquoi le laisser vivre au jardin',
          blocks: [
            "Les carabes et leurs larves mangent d'autres insectes. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/limaces-et-escargots.html) les compte parmi les prédateurs des limaces et des escargots, et conseille de les attirer au jardin.",
            "Un rapport fédéral de 2010 compte 934 espèces de carabes au Canada. Dans des champs de soya du Québec, des chercheurs en ont capturé 33. Une seule, Pterostichus melanarius, une espèce introduite, représentait plus des trois quarts des prises.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les carabes mordent?',
          answer: "Un gros carabe peut pincer avec ses mâchoires si vous le tenez. Il ne cherche pas à mordre et ne s'attaque pas aux gens endormis. Si vous vous réveillez avec des piqûres, la cause est ailleurs.",
        },
        {
          question: 'Est-ce qu\'il y a un nid de carabes dans ma maison?',
          answer: "Non. Ils pondent dans le sol et ne se reproduisent pas à l'intérieur. Si vous en trouvez plusieurs, il y a une ouverture près de l'endroit où vous les voyez.",
        },
        {
          question: "Est-ce qu'un insecticide au sous-sol empêche les carabes d'entrer?",
          answer: "Pas vraiment. Le prochain passera par la même fente. Un coupe-froid et une ampoule jaune donnent un résultat plus durable, sans produit dans la maison.",
        },
        {
          question: 'Combien coûte un exterminateur pour un carabe?',
          answer: "D'habitude rien, parce qu'il suffit presque toujours de sortir l'insecte. Si la photo montre une [coquerelle](pest/cockroaches), c'est un autre travail, et le prix dépend de l'ampleur de l'infestation.",
        },
      ],
    },
    en: {
      title: 'Black beetle in the house: ground beetle or cockroach?',
      description: 'A big black beetle running across the basement is often a ground beetle, a useful insect that got in by accident. To rule out a cockroach, look at the head.',
      heading: 'Ground beetles: the black beetle running through your house',
      summary: 'A black insect that runs fast, with a straight line down its back and a head you can see from above, is probably a ground beetle. This garden insect got in by accident and will not settle in your home. Put it outside. If the head is hidden under a plate, treat it as a cockroach.',
      imageCaption: 'Most ground beetles are black or brown, with long legs.',
      facts: [
        { label: 'Size', value: 'Often 10 to 15 mm, up to 30 mm' },
        { label: 'Danger', value: 'None, though a big one can pinch' },
        { label: 'Lives', value: 'Outside, under stones' },
        { label: 'Treatment', value: 'Almost never useful' },
      ],
      signs: [
        {
          title: 'A black insect racing across the floor',
          text: 'It runs fast on long legs, usually in the evening, and it seldom flies.',
        },
        {
          title: 'A line down the middle of its back',
          text: 'Its two hard wing covers meet in a straight line. Up close you can also see fine ridges running lengthwise.',
        },
        {
          title: 'One at a time, near a door',
          text: 'Light draws it in, then it slips under the door or through a basement window. Seeing one this week does not mean there is a nest.',
        },
        {
          title: 'More of them under stones outside',
          text: 'Lift a paving stone, a pot or a board near the foundation. If several run off, you know where yours came from.',
        },
      ],
      actNow: [
        'Take a photo from above, with a coin beside it for size.',
        'Catch it with a glass and a piece of cardboard, or sweep it into a dustpan.',
        'Let it go well away from the house, in a corner of the garden.',
        'Turn off the outside light tonight and check for daylight under the basement door.',
        'If the photo shows a hidden head, put sticky traps in the kitchen and bathroom right now.',
      ],
      treatment: [
        'Save your money if it is a ground beetle. [Ohio State University](https://ohioline.osu.edu/factsheet/HYG-2102-10) says they do not establish themselves indoors, and that crushing one or putting it outside works as well as insecticide.',
        'Call us if you think it might be a cockroach, if you see it at night in the kitchen, or if several get in every week and you cannot find how. We identify the insect, inspect the doors and foundation, and tell you if a treatment is useful. If it is, the product is registered by Health Canada and everyone leaves during the application.',
        'Start with a photo [on WhatsApp](whatsapp). It is usually enough to recognize a ground beetle and to know if a visit would help.',
      ],
      identification: [
        'The head tells you more than the colour. On a ground beetle it sticks out in front of the body, and big ones have visible jaws. On a cockroach it is [hidden behind a plate shaped like a shield](https://hles.unl.edu/insects/urban-entomology/cockroaches/), so you mostly see antennae.',
        {
          table: {
            caption: 'Ground beetle, cockroach, larder beetle or June beetle',
            head: ['Insect', 'Size', 'Back', 'Other clue', 'What to do'],
            rows: [
              ['Ground beetle', 'Often 10 to 15 mm', 'Black, straight line and fine ridges', 'Head visible, runs fast, alone', 'Put it outside'],
              ['[Cockroach](pest/cockroaches)', '13 to 16 mm for the most common, 25 to 32 mm for the black one', 'Light brown, two lines behind the head, or nearly black', 'Hidden head, flattened body', 'Act the same day'],
              ['[Larder beetle](pest/larder-beetles)', '7 to 9 mm', 'Dark, pale band with black dots', 'Near dried meat, cheese or dead insects', 'Find what it is eating'],
              ['June beetle (June bug)', 'Up to 2.5 cm', 'Reddish brown, shiny', 'Its larvae are [white grubs](guide/japanese-beetles) in lawns', 'Put it outside'],
            ],
          },
        },
        'If your insect matches the second row, our guide shows [which cockroach](guide/identify-cockroaches) you have. The big black one is the Oriental cockroach, the easiest to mistake for a ground beetle. Its wings are short or missing, while a ground beetle has hard wing covers over its whole back.',
      ],
      lifecycle: [
        { title: 'Eggs', text: 'The female lays them one by one in soil, in a moist spot she picks. She does not lay them in a house.' },
        { title: 'Larvae', text: 'They go through three stages and hunt with long, sharp mandibles.' },
        { title: 'Adults', text: 'Those that breed in spring commonly live two to five years. Most of the others last one breeding season.' },
        { title: 'Winter', text: 'They spend it outside under rocks, leaves or bark. You see them again from snowmelt until the first snow.' },
      ],
      hidingPlaces: [
        'Under stones, paving slabs and pots',
        'Under boards and logs lying on the ground',
        'In thick mulch against the foundation',
        'Under the door light in the evening',
        'In the basement, near windows and the door',
        'On the garage floor',
      ],
      health: [
        'Ohio State University says ground beetles are not dangerous to people, pets or the house. A big one squeezed between your fingers can pinch and give off a bad smell, so use a glass.',
        'A cockroach calls for more caution, especially if someone has asthma. Our [cockroach page](pest/cockroaches) explains why and what to do first.',
      ],
      prevention: [
        { title: 'A yellow bulb at the door', text: 'It attracts fewer insects than a white one. Turn it off when you do not need it.' },
        { title: 'No daylight at the sill', text: 'Put a door sweep on the basement and garage doors.' },
        { title: 'Sealed gaps', text: 'Caulk around basement windows and in foundation cracks.' },
        { title: 'Nothing against the wall', text: 'Move stones, boards and firewood away. Use no more than 5 to 8 cm of mulch.' },
      ],
      extraSections: [
        {
          heading: 'Big black bug: when to worry',
          blocks: [
            'Where and when you saw it often gives the answer before the photo does.',
            {
              list: [
                'A single one in the basement or near the patio door is probably a ground beetle.',
                'One that darts behind the counter when you turn the light on at night should be treated as a cockroach until proven otherwise.',
                'Black with a very thin waist and bent antennae means an ant, possibly a [carpenter ant](pest/carpenter-ants).',
                'A pale band across the back means a larder beetle. If you see several, they have found something to eat close by.',
              ],
            },
          ],
        },
        {
          heading: 'Why you should let it live in the garden',
          blocks: [
            'Ground beetles and their larvae eat other insects. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/slugs-snails.html) lists them among the predators of slugs and snails and suggests encouraging them in the garden.',
            'A 2010 federal report counts 934 species of ground beetles in Canada. In Quebec soybean fields, researchers trapped 33 of them. A single introduced species, Pterostichus melanarius, made up more than three quarters of the catch.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do ground beetles bite?',
          answer: 'A big one can pinch with its jaws if you hold it. It does not go looking for people, asleep or awake. If you wake up with bites, something else is causing them.',
        },
        {
          question: 'Is there a nest of ground beetles in my house?',
          answer: 'No. They lay their eggs in soil and do not breed indoors. If you find several, there is an opening close to where you see them.',
        },
        {
          question: 'Will insecticide in the basement keep ground beetles out?',
          answer: 'Not really. The next one will use the same gap. A door sweep and a yellow bulb last longer and keep the product out of your home.',
        },
        {
          question: 'How much does an exterminator charge for a ground beetle?',
          answer: 'Usually nothing, because putting the insect outside is almost always enough. If the photo shows a [cockroach](pest/cockroaches), that is a different job, and the price depends on how far the infestation has spread.',
        },
      ],
    },
  },
};

export default groundBeetles;
