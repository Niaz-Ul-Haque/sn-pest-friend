import type { Pest } from '../types';

const drainFlies: Pest = {
  updated: '2026-12-24',
  related: ['pest/fruit-flies', 'pest/house-flies', 'pest/cockroaches', 'pest/silverfish'],
  sources: [
    { label: 'Alabama Extension, drain flies in the home', url: 'https://www.aces.edu/blog/topics/home-family/drain-flies-in-the-home-identification-management/' },
    { label: 'University of Kentucky, small flies', url: 'https://entomology.mgcafe.uky.edu/ef657' },
    { label: 'University of Missouri, flies in the home', url: 'https://extension.missouri.edu/publications/g7388' },
    { label: 'University of Maryland, phorid fly', url: 'https://extension.umd.edu/resource/phorid-fly' },
  ],
  text: {
    fr: {
      title: 'Mouches de drain à Montréal : comment les éliminer',
      description: "Petites mouches poilues sur le mur de la salle de bain? Elles pondent dans le dépôt du drain. Test du ruban, brossage et quand appeler un plombier.",
      heading: 'Mouches de drain : trouver le bon drain et le nettoyer',
      summary: "Les mouches de drain (psychodes) naissent dans le dépôt visqueux qui tapisse un tuyau. Trouvez le drain en cause avec un bout de ruban transparent, brossez-en l'intérieur, puis passez un nettoyant à enzymes. L'eau de Javel et l'eau bouillante ne règlent rien.",
      imageAlt: 'Mouche de drain grise et poilue, avec de larges ailes ovales',
      imageCaption: "De 3 à 5 mm, grise et couverte de poils. Elle a l'air d'un minuscule papillon de nuit.",
      facts: [
        { label: 'Taille', value: '3 à 5 mm' },
        { label: 'Autres noms', value: 'Psychode, mouche papillon' },
        { label: 'Cycle complet', value: '8 à 24 jours' },
        { label: 'Piqûre', value: 'Aucune' },
      ],
      signs: [
        {
          title: 'Des petits triangles gris sur le mur',
          text: "Le jour, elles restent immobiles sur les murs, le plafond ou le miroir, tout près de l'endroit où elles sont nées.",
        },
        {
          title: 'Un vol court et maladroit',
          text: 'Elles sont actives après la tombée du jour. Dérangées, elles font un petit bond en zigzag et se reposent un peu plus loin.',
        },
        {
          title: "Un drain lent ou qui sent mauvais",
          text: "Des bulles, une odeur d'égout ou de l'eau qui descend mal indiquent un dépôt épais dans le tuyau.",
        },
        {
          title: 'De nouvelles mouches tous les matins',
          text: "Vous les écrasez le soir et il y en a d'autres au réveil : le dépôt continue d'en produire.",
        },
      ],
      actNow: [
        "Séchez le tour de chaque drain et collez-y un ruban transparent, côté collant vers le bas. Laissez une petite ouverture pour l'air et attendez quelques jours. Le drain où des mouches sont collées est le bon.",
        "Retirez la grille, le bouchon et la tige du lavabo, puis nettoyez-les. Le dépôt s'accroche surtout là.",
        "Brossez les parois du tuyau avec une brosse rigide à long manche. N'oubliez pas le trop-plein.",
        "Versez un nettoyant à enzymes ou en mousse selon l'étiquette, le soir, pour qu'il agisse sans qu'on fasse couler l'eau.",
        'Faites couler un peu d\'eau dans les drains qui ne servent pas, comme celui du plancher au sous-sol.',
      ],
      treatment: [
        "Une brosse rigide règle la plupart des cas, et un pesticide est rarement utile. Un insecticide ne doit jamais aller dans un drain. En vaporiser dans la pièce tue les adultes du jour, pas ceux de demain.",
        "Appelez un plombier avant nous si le drain est bouché, si un tuyau fuit derrière un mur ou si l'eau remonte au sous-sol. Aucun traitement ne tient tant que la fuite nourrit les larves.",
        "On devient utile quand vous avez nettoyé et que les mouches restent. On vérifie que ce sont bien des psychodes, on teste les drains, le pied de la toilette et les coins humides, puis on vous dit s'il faut un traitement ou un plombier. Dans un immeuble, la source peut être chez le voisin ou dans une colonne commune. Le prix se donne par téléphone. [Une photo](contact) suffit souvent pour savoir par où commencer.",
      ],
      identification: [
        "Regardez les ailes. La mouche de drain les a larges, ovales et couvertes de poils, comme un papillon de nuit.",
        {
          table: {
            caption: 'Quatre petites mouches qu\'on trouve près des éviers',
            head: ['', 'Mouche de drain', 'Mouche à fruits', 'Mouche du terreau', 'Phoride'],
            rows: [
              ['Aspect', 'Grise, poilue', 'Brun clair, souvent les yeux rouges', 'Noire, mince, longues pattes', 'Brun jaune, dos bossu'],
              ['Mouvement', 'Volette un peu, puis se pose', 'Plane au-dessus des aliments', 'Tourne autour des plantes', 'Court vite au lieu de voler'],
              ['Source', 'Dépôt dans un drain', 'Fruits, bouteilles, compost', 'Terre humide', 'Matière en décomposition, égout qui fuit'],
            ],
          },
        },
        "Si elles tournent autour du comptoir plutôt que du mur, lisez la page des [mouches à fruits](pest/fruit-flies). Les deux espèces peuvent naître dans un évier de cuisine.",
      ],
      lifecycle: [
        { title: 'Œuf', text: 'La femelle en pond de 30 à 100 sur le dépôt humide. Ils éclosent en deux jours environ.' },
        { title: 'Larve', text: "Un petit ver sans pattes de 8 à 10 mm, qui respire par un tube à travers le dépôt. Ce stade dure de 8 à 15 jours." },
        { title: 'Pupe', text: 'Elle reste dans le drain un ou deux jours.' },
        { title: 'Adulte', text: "Il vit environ deux semaines s'il trouve à boire, et se reproduit dans les heures qui suivent sa sortie." },
      ],
      hidingPlaces: [
        'Drain de douche ou de bain, sous la grille',
        'Trop-plein, bouchon et tige du lavabo',
        "Drain de plancher au sous-sol, près de la laveuse ou du chauffe-eau",
        "Pied de la toilette ou réservoir, s'il y a une fuite",
        'Vadrouille humide, chaudière oubliée',
        'Tuyau qui fuit dans un mur ou sous la dalle',
      ],
      health: [
        "Ces mouches ne piquent pas et ne sont liées à aucune maladie. Elles sortent quand même d'un tuyau sale et peuvent déposer des germes sur une brosse à dents ou un comptoir. Rangez la brosse à dents et essuyez les surfaces pendant le nettoyage.",
        "Quelques personnes sensibles y sont allergiques. Pour une question de santé, Info-Santé répond au 811.",
      ],
      prevention: [
        { title: "Une fois par semaine, de l'eau partout", text: "Le drain du sous-sol, la douche d'amis, l'évier de l'atelier. Une minute chacun." },
        { title: 'Une fois par mois, la brosse', text: 'Démontez la grille de la douche et le bouchon du lavabo avant que le dépôt redevienne épais.' },
        { title: 'Réparez les fuites', text: 'Un robinet qui goutte ou un joint de toilette usé garde un coin mouillé en permanence.' },
        { title: "Baissez l'humidité", text: "Un déshumidificateur au sous-sol et un ventilateur dans la salle de bain aident aussi contre les [poissons d'argent](pest/silverfish)." },
      ],
      extraSections: [
        {
          heading: 'Nettoyer un drain de douche ou de lavabo',
          blocks: [
            {
              steps: [
                'Dévissez la grille ou retirez le bouchon. Enlevez les cheveux à la main ou avec un crochet de plastique.',
                "Brossez les parois en tournant, aussi loin que la brosse descend. Le dépôt sort en morceaux gris ou noirs.",
                "Rincez à l'eau du robinet, puis brossez une deuxième fois.",
                'Appliquez un nettoyant à enzymes ou en mousse. Il atteint les parties du tuyau que la brosse ne touche pas.',
                'Refaites le test du ruban une semaine plus tard.',
              ],
            },
            "Les adultes déjà sortis vivent encore deux semaines au maximum, alors ne jugez pas le résultat trop vite. Ramassez-les avec l'aspirateur.",
          ],
        },
        {
          heading: "Pourquoi l'eau de Javel ne marche pas",
          blocks: [
            "Les larves vivent dans un dépôt collant que le liquide n'arrive pas à décoller, et les poils des adultes repoussent l'eau. Selon Alabama Extension, l'eau de Javel, l'eau bouillante, le vinaigre et le bicarbonate ne fonctionnent pas et peuvent abîmer le tuyau.",
            "Ne mélangez jamais de l'eau de Javel et de l'ammoniaque. La réaction dégage un gaz toxique.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Comment savoir quel drain est infesté?',
          answer: "Collez un ruban transparent sur l'ouverture, côté collant vers le bas, en laissant passer un peu d'air. Vérifiez-le pendant quelques jours. Faites tous les drains en même temps, parce que les mouches se posent parfois loin de leur source.",
        },
        {
          question: 'Pourquoi reviennent-elles toujours dans la salle de bain?',
          answer: "Le dépôt est encore là, souvent dans le trop-plein ou plus bas que la brosse. Si le test du ruban ne donne rien à aucun drain, cherchez une fuite sous la toilette, derrière la douche ou sous le plancher.",
        },
        {
          question: 'Est-ce que les mouches de drain indiquent un tuyau brisé?',
          answer: "Parfois. Un grand nombre de petites mouches au rez-de-chaussée ou au sous-sol, malgré des drains propres, peut venir d'une conduite brisée sous le bâtiment. C'est surtout vrai des phorides, qui courent au lieu de voler. Demandez alors une inspection à un plombier.",
        },
        {
          question: 'Combien de temps faut-il pour en venir à bout?',
          answer: "Souvent de deux à trois semaines après un bon brossage. Le cycle complet dure de 8 à 24 jours, donc quelques larves épargnées peuvent encore donner des adultes. Continuez de brosser une fois par semaine pendant ce temps.",
        },
        {
          question: 'Est-ce au propriétaire de payer?',
          answer: "Par défaut, oui, sauf s'il prouve que le locataire a causé le problème. Si la source est un tuyau qui fuit ou une colonne bouchée, avisez-le par écrit sans attendre. Notre guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) explique comment faire.",
        },
      ],
    },
    en: {
      title: 'Drain flies in Montreal: how to get rid of them',
      description: 'Small fuzzy flies on the bathroom wall? They breed in the slime inside a drain. The tape test, how to scrub the pipe and when to call a plumber instead.',
      heading: 'Drain flies: find the right drain and clean it',
      summary: 'Drain flies hatch in the slime that coats the inside of a pipe. Find which drain it is with a piece of clear tape, scrub the inside, then use an enzyme cleaner. Bleach and boiling water will not fix it.',
      imageAlt: 'Drain fly, grey and fuzzy with wide oval wings',
      imageCaption: 'Grey, covered in hair and 3 to 5 mm long. It looks like a miniature moth.',
      facts: [
        { label: 'Size', value: '3 to 5 mm' },
        { label: 'Also called', value: 'Moth fly, sink fly' },
        { label: 'Full cycle', value: '8 to 24 days' },
        { label: 'Bites', value: 'No' },
      ],
      signs: [
        {
          title: 'Small grey triangles on the wall',
          text: 'During the day they sit still on walls, the ceiling or the mirror, close to where they hatched.',
        },
        {
          title: 'Short, clumsy flight',
          text: 'They get active after dark. Disturb one and it hops off in a zigzag, then lands a little farther away.',
        },
        {
          title: 'A slow or smelly drain',
          text: 'Bubbling, a sewer smell or water that drains badly points to a thick layer in the pipe.',
        },
        {
          title: 'New flies every morning',
          text: 'You squash them at night and find more when you wake up. The slime is still producing them.',
        },
      ],
      actNow: [
        'Dry around each drain and put clear tape over it, sticky side down. Leave a small gap for air and wait a few days. The drain with flies stuck to the tape is the one.',
        'Take out the drain cover, the stopper and the pivot rod under the sink, and clean them. Slime clings there first.',
        'Scrub the walls of the pipe with a stiff long-handled brush. Do the overflow hole too.',
        'Pour in an enzyme or foaming cleaner as the label says, at night, so it can work while nobody runs the water.',
        'Run some water into drains you never use, such as the basement floor drain.',
      ],
      treatment: [
        'A stiff brush solves most cases, and pesticide is rarely useful. Insecticide must never go down a drain. Spraying the room kills the adults you see today and does nothing about the ones due tomorrow.',
        'Call a plumber before you call us if the drain is blocked, a pipe is leaking behind a wall or water is backing up in the basement. No treatment holds while a leak keeps feeding the larvae.',
        'We are useful when you have cleaned and the flies are still there. We confirm that they are drain flies, test the drains, the base of the toilet and the damp corners, then tell you whether you need treatment or a plumber. In an apartment building, the source may be next door or in a shared stack. The price is given by phone. [A photo](contact) is often enough to know where to start.',
      ],
      identification: [
        'Look at the wings. On a drain fly they are wide, oval and covered in hair, like those of a moth.',
        {
          table: {
            caption: 'Four small flies found near sinks',
            head: ['', 'Drain fly', 'Fruit fly', 'Fungus gnat', 'Phorid fly'],
            rows: [
              ['Look', 'Grey, fuzzy', 'Light brown, usually red eyes', 'Black, thin, long legs', 'Yellowish brown, humped back'],
              ['Movement', 'Flutters briefly, then lands', 'Hovers over food', 'Circles plants', 'Runs fast instead of flying'],
              ['Source', 'Slime in a drain', 'Fruit, bottles, compost', 'Wet soil', 'Decaying matter, leaking sewer pipe'],
            ],
          },
        },
        'If they circle the counter instead of sitting on the wall, read our [fruit flies](pest/fruit-flies) page. Both kinds can breed in a kitchen sink.',
      ],
      lifecycle: [
        { title: 'Egg', text: 'A female lays 30 to 100 on the damp slime. They hatch in about two days.' },
        { title: 'Larva', text: 'A legless worm 8 to 10 mm long that breathes through a tube poked out of the slime. This stage takes 8 to 15 days.' },
        { title: 'Pupa', text: 'It stays in the drain for a day or two.' },
        { title: 'Adult', text: 'It lives about two weeks if it can drink, and mates within hours of coming out.' },
      ],
      hidingPlaces: [
        'Shower or bath drain, under the cover',
        'Sink overflow, stopper and pivot rod',
        'Basement floor drain, near the washer or water heater',
        'Toilet base or tank, if there is a leak',
        'A damp mop or a forgotten bucket',
        'A pipe leaking in a wall or under the slab',
      ],
      health: [
        'Drain flies do not bite and are not linked to any disease. They still come out of a dirty pipe and can leave germs on a toothbrush or counter. Put the toothbrush away and wipe surfaces while you are dealing with them.',
        'A few sensitive people are allergic to them. For a health question, call Info-Santé at 811.',
      ],
      prevention: [
        { title: 'Water down every drain, weekly', text: 'The basement drain, the guest shower, the workshop sink. A minute each.' },
        { title: 'The brush, monthly', text: 'Take off the shower cover and the sink stopper before the slime gets thick again.' },
        { title: 'Fix leaks', text: 'A dripping tap or a worn toilet seal keeps one spot wet around the clock.' },
        { title: 'Bring the humidity down', text: 'A basement dehumidifier and a bathroom fan also help against [silverfish](pest/silverfish).' },
      ],
      extraSections: [
        {
          heading: 'How to clean a shower or sink drain',
          blocks: [
            {
              steps: [
                'Unscrew the cover or pull out the stopper. Remove hair by hand or with a plastic hook.',
                'Scrub the walls in a circle, as far down as the brush goes. The slime comes off in grey or black pieces.',
                'Rinse with tap water, then scrub a second time.',
                'Apply an enzyme or foaming cleaner. It reaches parts of the pipe the brush cannot.',
                'Repeat the tape test a week later.',
              ],
            },
            'Adults that already came out live two weeks at most, so do not judge the result too soon. Pick them up with the vacuum.',
          ],
        },
        {
          heading: 'Why bleach does not work',
          blocks: [
            'Larvae live in a sticky layer that liquid cannot wash off, and the hairs on the adults repel water. According to Alabama Extension, bleach, boiling water, vinegar and baking soda do not work and may damage the pipe.',
            'Never mix bleach and ammonia. The reaction gives off a toxic gas.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How do I know which drain has flies?',
          answer: 'Put clear tape over the opening, sticky side down, with a small gap for air. Check it over a few days. Test every drain at the same time, since the flies sometimes rest far from where they hatched.',
        },
        {
          question: 'Why do they keep coming back in the bathroom?',
          answer: 'The slime is still there, often in the overflow or deeper than the brush reached. If the tape test finds nothing at any drain, look for a leak under the toilet, behind the shower or below the floor.',
        },
        {
          question: 'Do drain flies mean a broken pipe?',
          answer: 'Sometimes. A large number of small flies on the ground floor or in the basement, even with clean drains, can come from a broken line under the building. That applies mostly to phorid flies, the ones that run instead of flying. Have a plumber inspect it.',
        },
        {
          question: 'How long does it take to get rid of drain flies?',
          answer: 'Often two to three weeks after a good scrubbing. The full cycle takes 8 to 24 days, so a few surviving larvae can still turn into adults. Keep scrubbing once a week in the meantime.',
        },
        {
          question: 'Does my landlord have to pay?',
          answer: 'By default, yes, unless the landlord proves the tenant caused the problem. If the source is a leaking pipe or a blocked stack, notify your landlord in writing right away. Our guide on [who pays the exterminator](guide/who-pays-exterminator) explains how.',
        },
      ],
    },
  },
};

export default drainFlies;
