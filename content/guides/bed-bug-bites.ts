import type { Guide } from '../types';

const bedBugBites: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'bed-bugs',
  imageAlt: {
    fr: "Gros plan d'une punaise de lit qui pique la peau : en 12 minutes, son corps plat s'allonge et devient rouge foncé",
    en: 'Close-up of a bed bug biting skin: over 12 minutes its flat body swells, stretches and turns dark red',
  },
  related: ['pest/bed-bugs', 'guide/get-rid-of-bed-bugs', 'guide/bed-bug-eggs', 'pest/fleas', 'guide/who-pays-exterminator'],
  sources: [
    { label: 'Gouvernement du Québec, piqûres de punaises de lit', url: 'https://www.quebec.ca/sante/problemes-de-sante/a-z/piqures-de-punaises-de-lit' },
    { label: 'Health Canada, bedbugs: what are they?', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-what-are-they.html' },
    { label: 'Direction régionale de santé publique de Montréal, guide sur les punaises de lit (2025)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
    { label: 'US Environmental Protection Agency, how to find bed bugs', url: 'https://www.epa.gov/bedbugs/how-find-bed-bugs' },
    { label: 'University of California IPM, bed bugs', url: 'https://ipm.ucanr.edu/home-and-landscape/bed-bugs/' },
    { label: 'NHS, insect bites and stings', url: 'https://www.nhs.uk/conditions/insect-bites-and-stings/' },
  ],
  text: {
    fr: {
      title: 'Piqûre de punaise de lit : comment la reconnaître',
      description: "Une piqûre de punaise de lit ressemble à celle d'un moustique. Comparez-la aux piqûres de puces, puis cherchez la preuve dans les coutures du matelas.",
      heading: 'À quoi ressemble une piqûre de punaise de lit?',
      cardText: 'Les distinguer des piqûres de puces et de moustiques, et quoi chercher dans le lit.',
      summary: "Une piqûre de punaise de lit est une bosse rouge qui démange, comme celle d'un moustique, souvent en groupe ou en ligne sur la peau découverte la nuit. La marque seule ne prouve rien. Cherchez un insecte, une peau vide, un œuf ou des points noirs dans les coutures du matelas.",
      sections: [
        {
          heading: 'Où et quand les marques apparaissent',
          blocks: [
            "Regardez ce qui dépassait des couvertures : les bras, les épaules, le dos, le ventre, les jambes, parfois le visage et le cou. Les premières marques sont souvent groupées ou alignées. Si vous continuez à dormir au même endroit, elles finissent par sortir un peu partout. Sur une peau brune ou noire, la rougeur se voit moins, mais on sent la bosse sous le doigt.",
            "Ça démange surtout tôt le matin, puis ça se calme dans la journée. Une marque peut prendre jusqu'à 14 jours à paraître, selon [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-quoi-ressemblent-elles.html). La piqûre vient donc peut-être d'un voyage ou d'une nuit passée ailleurs.",
            "Environ 3 personnes sur 10 n'ont aucune réaction, d'après la [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf). C'est encore plus fréquent chez les personnes âgées. Dans un couple, une personne peut se réveiller couverte de bosses alors que l'autre n'a rien.",
          ],
        },
        {
          heading: 'Punaise de lit, puce ou moustique',
          blocks: [
            {
              table: {
                caption: 'Comparer les piqûres',
                head: ['Indice', 'Punaise de lit', 'Puce', 'Moustique'],
                rows: [
                  ['Aspect', 'Bosse rouge, en groupe ou en ligne', 'Petite bosse dure, un point au centre', 'Petite bosse enflée, souvent seule'],
                  ['Endroit', 'Peau découverte la nuit : bras, épaules, dos, jambes', 'Chevilles et bas des jambes', 'Peau que les vêtements ne couvrent pas'],
                  ['Moment', "Au réveil, ou jusqu'à 14 jours plus tard", "Jour et nuit, surtout d'août à octobre", 'De mai à septembre, surtout le soir'],
                  ['À vérifier', 'Points noirs dans les coutures du matelas', 'Grains noirs dans le pelage du chat ou du chien', 'Moustiquaire trouée, eau stagnante dehors'],
                ],
              },
            },
            "Servez-vous du tableau pour décider où regarder en premier. L'eczéma et l'urticaire peuvent laisser des marques semblables, et l'[EPA](https://www.epa.gov/bedbugs/how-find-bed-bugs), l'agence américaine de l'environnement, classe les piqûres parmi les mauvais indices d'infestation.",
            "Vous avez un animal? Marchez en chaussettes blanches là où il dort. S'il y a des puces, vous les verrez sauter dessus, alors qu'une punaise de lit ne saute jamais. Notre page sur les [puces](pest/fleas) explique quoi faire ensuite.",
          ],
        },
        {
          heading: 'Ce qui prouve la présence de punaises de lit',
          blocks: [
            "Il faut voir l'insecte ou une de ses traces. Selon l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/bed-bugs/), 85 % des punaises se tiennent dans le lit ou tout près. Prenez une lampe de poche et une vieille carte de crédit, puis suivez cet ordre.",
            {
              steps: [
                'Retirez les draps un à un. Cherchez des points noirs et de petites taches de sang.',
                'Soulevez chaque coin du matelas. Éclairez les coutures, le passepoil, les étiquettes et les poignées.',
                'Regardez le dessus du sommier, puis le dessous et le tour, là où le tissu est agrafé.',
                "Examinez la tête de lit, les joints du cadre et les trous de vis. Glissez la carte dans les fentes pour faire sortir ce qui s'y cache.",
                "Frottez un point noir avec une lingette humide. S'il se dissout en brun rougeâtre, il peut s'agir d'une crotte de punaise.",
                "Continuez avec la table de nuit, les tiroirs, les plinthes et le divan où quelqu'un fait la sieste.",
                'Si vous trouvez un insecte, enfermez-le dans un pot de pilules ou un sac Ziploc et envoyez-nous une photo par WhatsApp.',
              ],
            },
            "Une punaise adulte est brune, plate et grosse comme un pépin de pomme (4 à 7 mm). Les jeunes sont pâles et beaucoup plus petites. Les peaux vides ont la même forme que l'insecte. Les [œufs](guide/bed-bug-eggs) sont blancs et mesurent environ 1 mm.",
            "Si vous ne trouvez rien, ne concluez pas trop vite, car une infestation qui commence est difficile à voir. Posez un intercepteur, une petite coupelle de plastique lisse, sous chaque patte du lit et regardez dedans chaque semaine. D'après l'Université de Californie, ces pièges ont attrapé six fois plus de punaises que la recherche à l'œil nu.",
          ],
        },
        {
          heading: 'Calmer la démangeaison et savoir quand consulter',
          blocks: [
            "Le [gouvernement du Québec](https://www.quebec.ca/sante/problemes-de-sante/a-z/piqures-de-punaises-de-lit) conseille de ne pas gratter et de laver la peau à l'eau fraîche, avec un savon doux non parfumé. À force de se gratter, on peut infecter la plaie. Si ça ne se calme pas, un médecin peut prescrire une lotion antiseptique, une crème ou un antihistaminique.",
            'Consultez un médecin si vous avez :',
            {
              list: [
                'une réaction allergique ou des cloques',
                'une peau qui enfle ou devient très rouge',
                'une peau chaude et douloureuse',
                'une démangeaison qui vous dérange beaucoup',
              ],
            },
            "Pour un conseil, appelez Info-Santé au 811. Si quelqu'un a de la difficulté à respirer, ou si ses lèvres ou sa gorge enflent d'un coup, appelez le 911.",
            "L'insomnie, l'anxiété et la honte sont fréquentes aussi, et on peut en parler au 811. Les punaises entrent dans les logements propres comme dans les autres.",
          ],
        },
        {
          heading: 'Vous avez trouvé un signe',
          blocks: [
            "Ne vaporisez rien et gardez votre chambre. Un insecticide en vente libre peut rendre les punaises plus difficiles à éliminer, et elles peuvent vous suivre si vous allez dormir au salon.",
            "À Montréal, un locataire doit aviser son propriétaire tout de suite, et c'est au propriétaire d'appeler un exterminateur. S'il ne fait rien, appelez le 311. Notre guide explique [qui paie l'exterminateur](guide/who-pays-exterminator).",
            "Passez ensuite aux étapes pour [se débarrasser des punaises de lit](guide/get-rid-of-bed-bugs), en commençant par le linge. Pour le traitement, voyez notre page sur les [punaises de lit](pest/bed-bugs). L'inspection est gratuite, et le traitement d'un logement commence à 150 $, taxes incluses.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Combien de temps dure une piqûre de punaise de lit?',
          answer: "De quelques heures à quelques jours si vous n'êtes pas piqué de nouveau, selon le gouvernement du Québec. Si de nouvelles bosses sortent encore après deux ou trois semaines, refaites l'inspection du lit.",
        },
        {
          question: 'Les punaises de lit transmettent-elles des maladies?',
          answer: "On ne connaît aucune maladie transmise par leurs piqûres, selon Santé Canada. Elles causent plutôt un manque de sommeil, de l'anxiété et des infections de la peau quand on se gratte.",
        },
        {
          question: 'Les punaises de lit piquent-elles à travers les vêtements?',
          answer: "Non, selon la [Cleveland Clinic](https://health.clevelandclinic.org/need-know-bed-bugs). Elles visent la peau nue. Un pyjama long protège les bras et les jambes, mais il reste le visage, le cou et les mains.",
        },
        {
          question: 'Dormir avec la lumière allumée les empêche-t-il de piquer?',
          answer: "Non. Elles préfèrent le noir, mais l'[EPA](https://www.epa.gov/bedbugs/bed-bug-myths) précise qu'une lumière allumée la nuit ne les arrête pas.",
        },
        {
          question: 'Est-ce que les punaises de lit piquent les chats et les chiens?',
          answer: "Oui, mais rarement. Si vous avez trouvé des traces dans votre lit, vérifiez aussi le coussin où l'animal dort et passez sa couverture à la sécheuse.",
        },
      ],
    },
    en: {
      title: 'Bed bug bites: what they look like, what to do',
      description: 'Bed bug bites look a lot like mosquito bites. Compare them with flea bites, then check the mattress seams for proof. When to see a doctor or call 811.',
      heading: 'What do bed bug bites look like?',
      cardText: 'How to tell them from flea and mosquito bites, and what to look for in the bed.',
      summary: 'Bed bug bites are itchy red bumps, much like mosquito bites, often grouped or in a line on skin that was uncovered while you slept. Bites alone cannot prove you have bed bugs. For that you need to find a bug, a shed skin, an egg or black spots in the mattress seams.',
      sections: [
        {
          heading: 'Where and when the marks show up',
          blocks: [
            'Look at whatever was outside the covers: arms, shoulders, back, stomach, legs, sometimes the face and neck. The first marks are often grouped or lined up. If you keep sleeping in the same place, they eventually turn up all over. On brown or black skin the redness is harder to see, but you can feel the bump.',
            'The itch is worst early in the morning and eases during the day. A bite can take up to 14 days to appear, according to [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-what-are-they.html), so it may date back to a trip or a night somewhere else.',
            'About 3 people in 10 never react, says [Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French), and it is more common still among older people. In a couple, one person can wake up covered in bumps while the other has nothing.',
          ],
        },
        {
          heading: 'Bed bug, flea or mosquito',
          blocks: [
            {
              table: {
                caption: 'Comparing the bites',
                head: ['Clue', 'Bed bug', 'Flea', 'Mosquito'],
                rows: [
                  ['Looks like', 'Red bump, in groups or in a line', 'Small hard bump with a dot in the middle', 'Small raised bump, often on its own'],
                  ['Where', 'Skin uncovered at night: arms, shoulders, back, legs', 'Ankles and lower legs', 'Skin that clothes do not cover'],
                  ['When', 'On waking, or up to 14 days later', 'Day or night, mostly August to October', 'May to September, mostly in the evening'],
                  ['What to check', 'Black spots in the mattress seams', "Black specks in the cat's or dog's fur", 'Torn screens, standing water outside'],
                ],
              },
            },
            'Use the table to decide where to look first. Eczema and hives can leave similar marks, and the [US Environmental Protection Agency](https://www.epa.gov/bedbugs/how-find-bed-bugs) (EPA) calls bites a poor indicator of a bed bug infestation.',
            'If you have a pet, walk around its sleeping spot in white socks. Fleas will jump on and you will see them. A bed bug never jumps. Our page on [fleas](pest/fleas) covers what to do next.',
          ],
        },
        {
          heading: 'What does prove bed bugs',
          blocks: [
            'You have to see the insect or something it left behind. The [University of California](https://ipm.ucanr.edu/home-and-landscape/bed-bugs/) says 85% of bed bugs are found in the bed or close to it. Get a flashlight and an old credit card, and go in this order.',
            {
              steps: [
                'Take the sheets off one at a time. Look for black dots and small blood stains.',
                'Lift each corner of the mattress. Shine the light along the seams, piping, labels and handles.',
                'Check the top of the box spring, then the underside and the edges where the fabric is stapled.',
                'Go over the headboard, the joints of the frame and the screw holes. Run the card through the cracks to push out anything hiding there.',
                'Rub a black spot with a damp wipe. If it dissolves into a reddish brown, it could be a bed bug dropping.',
                'Move on to the night table, drawers, baseboards and any couch where someone naps.',
                'If you catch a bug, close it in a pill bottle or a Ziploc bag and send us a photo on WhatsApp.',
              ],
            },
            'An adult bed bug is brown, flat and the size of an apple seed (4 to 7 mm). Young ones are pale and much smaller. Empty skins have the same shape as the insect. The [eggs](guide/bed-bug-eggs) are white and about 1 mm long.',
            'Do not rule them out if you find nothing, because a new infestation is hard to spot. Put an interceptor, a small smooth plastic dish, under each leg of the bed and check it every week. In research cited by the University of California, these traps caught six times more bed bugs than people did by looking.',
          ],
        },
        {
          heading: 'Easing the itch, and when to see a doctor',
          blocks: [
            'The [Quebec government](https://www.quebec.ca/en/health/health-issues/a-z/bed-bugs-bites) advises you not to scratch, and to wash the skin with cool water and a mild, unscented soap. Repeated scratching can lead to a skin infection. If the itch does not settle, a doctor can prescribe an antiseptic lotion, a cream or an antihistamine.',
            'See a doctor if you have:',
            {
              list: [
                'an allergic reaction or blisters',
                'skin that swells or turns very red',
                'skin that is hot and painful',
                'itching that bothers you a lot',
              ],
            },
            'For advice, call Info-Santé at 811. If someone has trouble breathing, or their lips or throat suddenly swell, call 911.',
            'Lost sleep, anxiety and embarrassment are common too, and you can talk to 811 about those. Bed bugs get into clean homes as easily as any other.',
          ],
        },
        {
          heading: 'If you found a sign',
          blocks: [
            'Do not spray anything, and keep sleeping in your own room. Store-bought insecticide can make bed bugs harder to get rid of, and they can follow you if you move to the couch.',
            'In Montreal, a tenant must tell the landlord right away and the landlord must call an exterminator. If nothing happens, call 311. Our guide explains [who pays the exterminator](guide/who-pays-exterminator).',
            'Then start the steps to [get rid of bed bugs](guide/get-rid-of-bed-bugs), beginning with the laundry. For the treatment, see our [bed bug page](pest/bed-bugs). Inspection is free and treatment for an apartment starts at $150, taxes included.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How long do bed bug bites last?',
          answer: 'A few hours to a few days if you are not bitten again, according to the Quebec government. If new bumps are still coming up after two or three weeks, inspect the bed again.',
        },
        {
          question: 'Do bed bugs carry diseases?',
          answer: 'They are not known to spread any, according to Health Canada. What they do cause is lost sleep, anxiety and skin infections from scratching.',
        },
        {
          question: 'Can bed bugs bite through clothes?',
          answer: 'No, according to the [Cleveland Clinic](https://health.clevelandclinic.org/need-know-bed-bugs). They go for bare skin. Long pyjamas cover your arms and legs but leave your face, neck and hands.',
        },
        {
          question: 'Does sleeping with the light on stop bed bugs?',
          answer: 'No. They prefer the dark, but the [EPA](https://www.epa.gov/bedbugs/bed-bug-myths) says a light left on at night will not keep them from biting.',
        },
        {
          question: 'Do bed bugs bite cats and dogs?',
          answer: 'Yes, but rarely. If you found signs in your own bed, check where the pet sleeps as well and put its blanket through the dryer.',
        },
      ],
    },
  },
};

export default bedBugBites;
