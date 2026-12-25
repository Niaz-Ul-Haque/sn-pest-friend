import type { Guide } from '../types';

const ratOrMouse: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'rats',
  related: ['pest/rats', 'pest/mice', 'guide/mouse-or-rat-droppings', 'guide/mouse-traps', 'guide/rat-burrows'],
  sources: [
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
    { label: 'Government of Alberta, How to identify a rat', url: 'https://www.alberta.ca/identifying-rats' },
    { label: 'Cornell University, Mouse and Rat Biology and Behavior', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/mouse-and-rat-biology-and-behavior' },
    { label: 'University of California IPM, Rats', url: 'https://ipm.ucanr.edu/home-and-landscape/rats/' },
    { label: 'Pacific Invasives Initiative, What rat is that?', url: 'https://library.sprep.org/sites/default/files/2025-12/what_rat_is_that_0.pdf' },
  ],
  text: {
    fr: {
      title: 'Rat ou souris : comment faire la différence',
      description: "Taille du corps, queue, oreilles et pattes : comment distinguer un rat d'une souris, reconnaître un jeune rat et savoir ce que ça change pour les trappes.",
      cardText: 'Les mesures qui séparent un jeune rat d\'une souris adulte, et ce que ça change pour les trappes.',
      heading: 'Est-ce un rat ou une souris?',
      summary: "Une souris commune mesure de 6 à 9,5 cm sans la queue et a de grandes oreilles pour sa tête. Un rat adulte peut atteindre 28 cm sans la queue. Pour un petit rongeur, regardez les pattes arrière et la tête, qui paraissent trop grosses pour le corps chez un jeune rat.",
      sections: [
        {
          heading: 'Les mesures, côte à côte',
          blocks: [
            {
              table: {
                caption: 'Souris commune et rat surmulot adultes',
                head: ['Mesure', 'Souris commune', 'Rat surmulot'],
                rows: [
                  ['Corps sans la queue', '6 à 9,5 cm', "Jusqu'à 28 cm"],
                  ['Queue', '7 à 10 cm, à peu près comme le corps', '15 à 22 cm, plus courte que le corps'],
                  ['[Du nez au bout de la queue](https://www.alberta.ca/system/files/custom_downloaded_images/afred-rat-and-mouse-comparison-factsheet.pdf)', '15 à 17 cm', '30 à 45 cm'],
                  ['Oreille', '12 à 15 mm', '14 à 22 mm'],
                  ['Patte arrière', '15 à 21 mm', '30 à 41 mm'],
                  ['Poids', "Jusqu'à 28 g", "Jusqu'à 500 g"],
                ],
              },
            },
            "Les oreilles des deux animaux ont presque la même longueur. Sur une souris de 8 cm, elles paraissent énormes. Sur un rat, on les remarque à peine.",
            "Dans une cuisine sombre, vous n'aurez pas le temps de mesurer. Comparez l'animal à un objet près duquel il est passé, comme une plinthe ou une boîte de conserve, et essayez de vous rappeler la queue. Celle du rat est épaisse, celle de la souris est mince.",
          ],
        },
        {
          heading: 'Jeune rat ou souris adulte?',
          blocks: [
            "Les deux peuvent avoir la même taille. L'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/rats/) conseille de regarder les proportions. Un très jeune rat a la tête et les pattes grosses pour son corps, alors que celles d'une souris adulte restent petites.",
            "La souris a aussi le museau plus pointu, et des yeux et des oreilles plus grands que ceux d'un jeune rat.",
            "Si l'animal est mort dans une trappe, mettez des gants, vaporisez-le de désinfectant et attendez 10 minutes. Mesurez ensuite une patte arrière, du talon au bout des orteils :",
            {
              list: [
                'De 15 à 21 mm avec une petite tête, vous avez une souris.',
                'À 30 mm ou plus, vous avez un rat.',
                "Entre les deux, fiez-vous à la tête et à la queue. Un corps de souris sur de gros pieds est probablement un jeune rat.",
              ],
            },
            "Jetez ensuite l'animal dans deux sacs de plastique, puis dans une poubelle à couvercle hermétique.",
          ],
        },
        {
          heading: "Vous n'avez vu que des traces",
          blocks: [
            "Mesurez une crotte. Celle d'une souris a de 3 à 6 mm de long et celle d'un rat, de 13 à 20 mm. Le guide sur les [crottes de souris ou de rat](guide/mouse-or-rat-droppings) montre aussi celles qu'on confond avec elles.",
            "Un trou dans la terre le long de la maison fait penser à un rat. Celui du surmulot a de 5 à 10 cm de large. Comparez-le aux autres [trous dans la cour](guide/rat-burrows) avant de le boucher.",
          ],
        },
        {
          heading: 'Quel rat vit à Montréal?',
          blocks: [
            "Le rat des maisons de Montréal est le [rat surmulot](pest/rats). Rat brun, rat d'égout et rat de Norvège sont d'autres noms du même animal. Il creuse au ras du sol, autour des bâtiments et dans les vides sanitaires. Dans une maison, la Ville de Montréal relie sa présence à l'égout du bâtiment.",
            "Près de l'eau, regardez bien la queue. Si elle est noirâtre, écailleuse et aplatie, vous avez vu un rat musqué. En Alberta, la plupart des « rats » que les gens signalent sont [d'autres rongeurs](https://www.alberta.ca/rodents-mistaken-for-rats), surtout des rats musqués.",
          ],
        },
        {
          heading: 'Ce que ça change pour le traitement',
          blocks: [
            {
              table: {
                caption: 'Souris ou rat : quoi faire de différent',
                head: ['Étape', 'Pour une souris', 'Pour un rat'],
                rows: [
                  ['Trappe', 'Petit format, une par mètre de mur', 'Grand format, une douzaine'],
                  ["Avant d'armer", 'Armez-la tout de suite. Si elle reste vide, faites comme pour un rat', 'Laissez-la appâtée 3 ou 4 jours sans l\'armer'],
                  ['Où est le nid', 'En général à moins de 10 m', 'De 30 à 150 m, parfois dehors ou dans un égout'],
                  ['Trous à boucher', 'À partir de 6 mm', 'À partir de 12 mm'],
                  ['Plomberie', 'Bouchez le tour des tuyaux', "Faites aussi vérifier le drain et l'égout"],
                ],
              },
            },
            "Une souris ou un petit rat peut marcher sur une trappe à rat sans la déclencher. Si vous hésitez, posez les deux formats.",
            "Les étapes complètes sont dans les guides pour [se débarrasser des souris](guide/get-rid-of-mice) et [se débarrasser des rats](guide/get-rid-of-rats). Une photo, même floue, avec une pièce de monnaie à côté de la crotte ou du trou nous aide à vous répondre au téléphone.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce qu\'une souris devient un rat en grandissant?',
          answer: "Non, ce sont deux espèces. Une souris commune adulte pèse au plus 28 g, et un rat surmulot peut en peser 500.",
        },
        {
          question: "J'ai trouvé un bébé rat. Est-ce que le nid est tout près?",
          answer: "Probablement. Selon l'[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/managing-mice-and-rats), les jeunes rongeurs s'éloignent peu de l'endroit où ils sont nés. Cherchez au sous-sol, dans le vide sanitaire et le long de la fondation, puis appelez un exterminateur.",
        },
        {
          question: "Et si ce n'est ni l'un ni l'autre?",
          answer: "Un petit rongeur trapu à la queue courte et aux oreilles presque cachées dans le poil est un campagnol. Il vit dehors et trace des sentiers dans le gazon. Si le ventre et les pattes sont blancs, c'est plutôt une [souris sylvestre](pest/field-mice), plus courante près des boisés.",
        },
        {
          question: 'Est-ce que ça coûte plus cher de traiter des rats?',
          answer: "Le prix de départ est le même chez nous, 120 $ taxes incluses. La suite dépend du nombre de visites et des accès à boucher. L'[inspection et la soumission](quote) sont gratuites.",
        },
      ],
    },
    en: {
      title: 'Rat vs mouse: how to tell which one you have',
      description: 'Body length, tail, ears and feet: how to tell a rat from a mouse, how to spot a young rat, and what the answer changes about the traps you should set.',
      cardText: 'The measurements that separate a young rat from an adult mouse, and what they change about trapping.',
      heading: 'Is it a rat or a mouse?',
      summary: 'A house mouse is 6 to 9.5 cm long without the tail, with ears that look big on its head. An adult rat can reach 28 cm without the tail. On a small rodent, check the hind feet and the head, which look too large for the body on a young rat.',
      sections: [
        {
          heading: 'The measurements side by side',
          blocks: [
            {
              table: {
                caption: 'Adult house mouse and Norway rat',
                head: ['Measurement', 'House mouse', 'Norway rat'],
                rows: [
                  ['Body without the tail', '6 to 9.5 cm', 'Up to 28 cm'],
                  ['Tail', '7 to 10 cm, about as long as the body', '15 to 22 cm, shorter than the body'],
                  ['[Nose to tip of tail](https://www.alberta.ca/system/files/custom_downloaded_images/afred-rat-and-mouse-comparison-factsheet.pdf)', '15 to 17 cm', '30 to 45 cm'],
                  ['Ear', '12 to 15 mm', '14 to 22 mm'],
                  ['Hind foot', '15 to 21 mm', '30 to 41 mm'],
                  ['Weight', 'Up to 28 g', 'Up to 500 g'],
                ],
              },
            },
            'The ears are nearly the same length on both animals. They look huge on an 8 cm mouse and you barely notice them on a rat.',
            "You will not get to measure anything in a dark kitchen. Compare the animal with something it ran past, like a baseboard or a soup can, and try to remember the tail. A rat's tail is thick and a mouse's is thin.",
          ],
        },
        {
          heading: 'Young rat or adult mouse?',
          blocks: [
            'These two can be the same size. The [University of California](https://ipm.ucanr.edu/home-and-landscape/rats/) says to look at proportions. A very young rat has a large head and large feet for its body, while an adult mouse has small ones.',
            'A mouse also has a more pointed nose, and larger eyes and ears than a young rat.',
            'If the animal is dead in a trap, put on gloves, spray it with disinfectant and wait 10 minutes. Then measure a hind foot from the heel to the tip of the toes:',
            {
              list: [
                'At 15 to 21 mm with a small head, you have a mouse.',
                'At 30 mm or more, you have a rat.',
                'In between, go by the head and tail. A mouse-sized body on big feet is probably a young rat.',
              ],
            },
            'Then put the animal in two plastic bags and into a garbage can with a tight lid.',
          ],
        },
        {
          heading: 'If you only have signs to go by',
          blocks: [
            'Measure a dropping. Mouse droppings are 3 to 6 mm long and rat droppings are 13 to 20 mm. The guide to [mouse and rat droppings](guide/mouse-or-rat-droppings) also shows what gets mistaken for them.',
            'A hole in the soil along the house suggests a rat. A Norway rat hole is 5 to 10 cm wide. Compare it with other [holes in the yard](guide/rat-burrows) before you fill it.',
          ],
        },
        {
          heading: 'Which rat lives in Montreal?',
          blocks: [
            'The rat in Montreal houses is the [Norway rat](pest/rats). Brown rat and sewer rat are other names for the same animal. It digs at ground level, around buildings and in crawl spaces. When one gets inside a house, the City of Montreal points to the building\'s sewer connection.',
            'Near water, take a good look at the tail. If it is blackish, scaly and flattened, you saw a muskrat. Most of the rats people report in Alberta turn out to be [other rodents](https://www.alberta.ca/rodents-mistaken-for-rats), muskrats above all.',
          ],
        },
        {
          heading: 'What it changes about treatment',
          blocks: [
            {
              table: {
                caption: 'Mouse or rat: what to do differently',
                head: ['Step', 'For a mouse', 'For a rat'],
                rows: [
                  ['Trap', 'Small size, one per metre of wall', 'Large size, about a dozen'],
                  ['Before you set it', 'Set it right away. If it stays empty, do as you would for a rat', 'Leave it baited but unset for 3 or 4 days'],
                  ['Where the nest is', 'Usually within 10 m', '30 to 150 m away, sometimes outdoors or in a sewer'],
                  ['Holes to seal', '6 mm and up', '12 mm and up'],
                  ['Plumbing', 'Seal around the pipes', 'Have the drain and sewer checked too'],
                ],
              },
            },
            'A mouse or a small rat can walk across a rat trap without setting it off. If you are not sure, put out both sizes.',
            'The full steps are in the guides on [getting rid of mice](guide/get-rid-of-mice) and [getting rid of rats](guide/get-rid-of-rats). A photo with a coin beside the dropping or the hole, even a blurry one, helps us answer you over the phone.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do mice grow into rats?',
          answer: 'No, they are two species. An adult house mouse weighs 28 g at most, and a Norway rat can weigh 500 g.',
        },
        {
          question: 'I found a baby rat. Is the nest close by?',
          answer: 'Probably. [Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/managing-mice-and-rats) says young rodents do not travel far from where they were born. Look in the basement, the crawl space and along the foundation, then call an exterminator.',
        },
        {
          question: 'What if it is neither one?',
          answer: 'A stocky little rodent with a short tail and ears almost hidden in its fur is a vole. It lives outdoors and leaves runways in the lawn. If the belly and feet are white, it is more likely a [deer mouse](pest/field-mice), which is more common near woods.',
        },
        {
          question: 'Does it cost more to treat rats?',
          answer: 'Our starting price is the same for both, $120 with taxes included. After that it depends on the number of visits and the openings to seal. The [inspection and quote](quote) are free.',
        },
      ],
    },
  },
};

export default ratOrMouse;
