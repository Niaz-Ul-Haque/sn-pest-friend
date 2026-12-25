import type { Guide } from '../types';

const getRidOfFruitFlies: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'fruit-flies',
  imageAlt: {
    fr: "Petites mouches brunes aux yeux rouges sur une moitié de citron",
    en: 'Small brown flies with red eyes on half a lemon',
  },
  related: ['pest/fruit-flies', 'pest/drain-flies', 'pest/house-flies', 'prices'],
  sources: [
    { label: 'University of Kentucky Entomology, Fruit Flies', url: 'https://entomology.mgcafe.uky.edu/ef621' },
    { label: 'University of New Hampshire Extension, Fruit Flies (PDF)', url: 'https://extension.unh.edu/sites/default/files/migrated_unmanaged_files/Resource000535_Rep557.pdf' },
    { label: 'CAA-Québec, la mouche', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-mouche' },
    { label: 'Alabama Extension, Drain Flies in the Home', url: 'https://www.aces.edu/blog/topics/home-family/drain-flies-in-the-home-identification-management/' },
    { label: 'University of Maryland Extension, Fungus Gnats', url: 'https://extension.umd.edu/resource/fungus-gnats' },
  ],
  text: {
    fr: {
      title: 'Comment se débarrasser des mouches à fruits',
      description: 'Où chercher la source, deux pièges au vinaigre avec les quantités, le test du sac sur le drain et le temps à prévoir avant de ne plus voir de mouches.',
      cardText: 'Trouver la source, poser un piège au vinaigre et tester le drain avec un sac.',
      heading: 'Comment se débarrasser des mouches à fruits?',
      summary: "Trouvez ce qui fermente et sortez-le du logement : un fruit trop mûr, un oignon oublié, une canette mal rincée. Un piège au vinaigre attrape les adultes, mais d'autres naîtront tant que la source reste là. Une fois la source partie, comptez de quelques jours à deux semaines.",
      sections: [
        {
          heading: 'Où chercher la source',
          blocks: [
            "Les larves vivent à la surface de tout ce qui fermente et reste humide. Une seule pomme de terre pourrie au fond d'un sac suffit pour en élever beaucoup. Faites le tour de la cuisine et finissez par le drain.",
            {
              list: [
                'Le bol à fruits et les tomates qui mûrissent sur le comptoir',
                "Le fond du sac d'oignons ou de pommes de terre",
                'Les canettes et les bouteilles du bac de recyclage',
                'Le contenant à compost du comptoir et la poubelle, y compris celle de la chambre des enfants',
                'La vadrouille et les linges restés humides',
                'Le jus renversé sous le frigo ou dans son plateau',
                "Le drain de l'évier et le broyeur à déchets",
              ],
            },
          ],
        },
        {
          heading: 'Ce soir, dans cet ordre',
          blocks: [
            {
              steps: [
                "Jetez les fruits et légumes abîmés dans une poubelle dehors. Un sac laissé dans la cuisine continue de produire des mouches.",
                'Mettez le reste des fruits au frigo, même les tomates, le temps de régler le problème.',
                'Rincez les canettes et les bouteilles, puis lavez le bac de recyclage et le contenant à compost.',
                'Lavez la vadrouille et les linges, et faites-les sécher au complet.',
                "Posez un piège au vinaigre là où vous voyez le plus de mouches.",
                "Couvrez le drain d'un sac pour la nuit (voir le test plus bas).",
              ],
            },
          ],
        },
        {
          heading: 'Deux pièges au vinaigre',
          blocks: [
            "Le plus simple est un verre avec 2 à 3 cm de vinaigre de cidre et quelques gouttes de détergent à vaisselle.",
            "L'autre demande un bocal. Versez-y environ 100 ml de vinaigre de cidre, ou mettez-y une tranche de banane. Roulez une feuille de papier en entonnoir et placez-la dans l'ouverture, la pointe vers le bas. Les mouches entrent et ne retrouvent pas la sortie.",
            "Pour vider un piège, mettez-le 10 minutes au congélateur dans un sac fermé, puis refaites-en un neuf. Comptez les prises chaque jour. Si le nombre ne baisse pas, retournez chercher la source, car le piège ne fait que ramasser les adultes.",
          ],
        },
        {
          heading: 'Le test du sac sur le drain',
          blocks: [
            {
              steps: [
                "Le soir, collez un sac de plastique transparent sur l'ouverture du drain, avec du ruban tout autour.",
                "Le matin, regardez dans le sac. S'il contient des mouches, elles naissent dans le tuyau.",
                "Retirez le bouchon et la crépine, puis frottez la paroi du tuyau avec une brosse raide. C'est la pellicule gluante qu'il faut enlever.",
                "Terminez avec un nettoyant enzymatique ou un nettoyant à drain, selon l'étiquette.",
                'Refaites le test la nuit suivante.',
              ],
            },
            "N'essayez ni l'eau bouillante ni l'eau de Javel. Selon Alabama Extension, un service universitaire américain, elles ne donnent rien contre les mouches de drain et peuvent abîmer le tuyau. Ne mélangez jamais l'eau de Javel et l'ammoniaque, car le gaz qui s'en dégage est dangereux.",
          ],
        },
        {
          heading: "Est-ce bien une mouche à fruits?",
          blocks: [
            {
              table: {
                caption: 'Trois petites mouches que l\'on confond',
                head: ['Indice', 'Mouche à fruits', 'Mouche de drain', 'Sciaride'],
                rows: [
                  ['Allure', 'Brun pâle, environ 3 mm, souvent les yeux rouges', 'Grise et poilue comme un petit papillon, 3 à 5 mm', 'Foncée et mince, longues pattes'],
                  ['Où elle se tient', 'Autour des fruits et du recyclage', 'Sur le mur de la salle de bain', 'Près des plantes et des fenêtres'],
                  ['Où sont les larves', 'Dans ce qui fermente', 'Dans la pellicule du drain', 'Dans le terreau humide'],
                  ['Quoi faire', 'Retirer la source', '[Nettoyer le drain](pest/drain-flies)', 'Laisser sécher la terre entre les arrosages'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Combien de temps ça prend',
          blocks: [
            "Un œuf éclot en un jour environ, et la larve mange pendant cinq ou six jours. Le cycle complet dure d'une à deux semaines selon la température. Il est donc normal de voir encore quelques mouches les premiers jours. Après deux semaines sans baisse, il reste une source quelque part.",
            "Si vous avez tout nettoyé et que le test du drain est négatif, la source peut être dans un mur, sous un comptoir ou chez un voisin. On peut venir la chercher avec vous. Le traitement commence à 100 $, taxes incluses, et l'inspection est gratuite. Voyez notre page sur les [mouches à fruits](pest/fruit-flies) ou [demandez une soumission](quote).",
          ],
        },
      ],
      faqs: [
        {
          question: "D'où viennent les mouches à fruits?",
          answer: "De dehors, attirées par l'odeur, ou de l'épicerie, avec des fruits déjà visités. Une femelle peut pondre environ 500 œufs. C'est pour ça qu'elles semblent apparaître en une nuit.",
        },
        {
          question: "Pourquoi y en a-t-il encore en hiver?",
          answer: "Elles sont surtout nombreuses de la mi-été au début du froid. Si vous en voyez souvent près de l'évier en janvier, elles se reproduisent probablement dans le drain ou le siphon. Commencez par le test du sac.",
        },
        {
          question: 'Est-ce que ça vaut la peine de vaporiser un insecticide?',
          answer: "Rarement. L'aérosol tue quelques adultes et laisse les larves en place. L'Université du New Hampshire le déconseille, parce que ces mouches se reproduisent trop vite. Le nettoyage donne plus de résultats.",
        },
        {
          question: 'Les mouches à fruits sont-elles dangereuses pour la santé?',
          answer: "Elles sont surtout agaçantes. Elles peuvent tout de même transporter des bactéries sur la nourriture. Couvrez les plats, lavez les fruits avant de les manger et jetez ceux qui sont abîmés.",
        },
      ],
    },
    en: {
      title: 'How to get rid of fruit flies in the kitchen',
      description: 'Where to look for the source, two vinegar traps with amounts, the overnight bag test for drains and how long it takes before the flies are gone.',
      cardText: 'Find the source, set a vinegar trap and test the drain with a plastic bag.',
      heading: 'How do I get rid of fruit flies?',
      summary: 'Find what is fermenting and get it out of your home: an overripe fruit, a forgotten onion, a can nobody rinsed. A vinegar trap catches the adults, but more will hatch as long as the source is there. Once it is gone, allow a few days to two weeks.',
      sections: [
        {
          heading: 'Where to look for the source',
          blocks: [
            'The larvae live on the surface of anything that ferments and stays moist. One rotten potato at the bottom of a bag is enough to raise a lot of them. Go around the kitchen and finish with the drain.',
            {
              list: [
                'The fruit bowl and tomatoes ripening on the counter',
                'The bottom of the bag of onions or potatoes',
                'Cans and bottles in the recycling bin',
                "The compost container on the counter and every garbage can, including the one in the kids' room",
                'The mop and any cloths left damp',
                'Juice spilled under the fridge or in its drip tray',
                'The sink drain and the garbage disposal',
              ],
            },
          ],
        },
        {
          heading: 'Tonight, in this order',
          blocks: [
            {
              steps: [
                'Put damaged fruit and vegetables in a garbage can outside. A bag left in the kitchen keeps producing flies.',
                'Move the rest of the fruit to the fridge, tomatoes too, until this is over.',
                'Rinse cans and bottles, then wash the recycling bin and the compost container.',
                'Wash the mop and cloths and let them dry completely.',
                'Set a vinegar trap where you see the most flies.',
                'Cover the drain with a bag overnight (see the test below).',
              ],
            },
          ],
        },
        {
          heading: 'Two vinegar traps',
          blocks: [
            'The simplest one is a glass with 2 to 3 cm of cider vinegar and a few drops of dish soap.',
            'The other one needs a jar. Pour in about 100 ml of cider vinegar, or drop in a slice of banana. Roll a sheet of paper into a funnel and set it in the opening, narrow end down. The flies get in and cannot find the way out.',
            'To empty a trap, put it in the freezer in a closed bag for 10 minutes, then make a fresh one. Count what you catch each day. If the number does not drop, go back to looking for the source, because a trap only picks up adults.',
          ],
        },
        {
          heading: 'The bag test for drains',
          blocks: [
            {
              steps: [
                'In the evening, tape a clear plastic bag over the drain opening, sealed all the way around.',
                'In the morning, look in the bag. If there are flies in it, they are hatching in the pipe.',
                'Take out the stopper and strainer, then scrub the pipe wall with a stiff brush. The slimy film is what has to go.',
                'Finish with an enzyme cleaner or a drain cleaner, following the label.',
                'Repeat the test the next night.',
              ],
            },
            'Skip boiling water and bleach. Alabama Extension, a US university service, says neither one works on drain flies and both can damage the pipe. Never mix bleach with ammonia, because the gas it gives off is dangerous.',
          ],
        },
        {
          heading: 'Is it really a fruit fly?',
          blocks: [
            {
              table: {
                caption: 'Three small flies people mix up',
                head: ['Clue', 'Fruit fly', 'Drain fly', 'Fungus gnat'],
                rows: [
                  ['Look', 'Tan, about 3 mm, often with red eyes', 'Grey and fuzzy like a tiny moth, 3 to 5 mm', 'Dark and thin with long legs'],
                  ['Where it rests', 'Around fruit and recycling', 'On the bathroom wall', 'Near plants and windows'],
                  ['Where the larvae are', 'In whatever is fermenting', 'In the film inside the drain', 'In damp potting soil'],
                  ['What to do', 'Remove the source', '[Clean the drain](pest/drain-flies)', 'Let the soil dry between waterings'],
                ],
              },
            },
          ],
        },
        {
          heading: 'How long it takes',
          blocks: [
            'An egg hatches in about a day, and the larva feeds for five or six days. The full cycle takes one to two weeks depending on the temperature. So a few flies in the first days are normal. If the number has not dropped after two weeks, there is still a source somewhere.',
            'If everything is clean and the drain test shows nothing, the source may be in a wall, under a counter or at a neighbour\'s. We can come and look for it with you. Treatment starts at $100, taxes included, and the inspection is free. See our [fruit fly page](pest/fruit-flies) or [ask for a quote](quote).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Where do fruit flies come from?',
          answer: 'From outside, drawn by the smell, or from the grocery store on fruit they had already visited. A female can lay about 500 eggs, which is why they seem to show up overnight.',
        },
        {
          question: 'Why do I still have them in winter?',
          answer: 'They are most common from midsummer until the cold arrives. If you often see them near the sink in January, they are probably breeding in the drain or the trap under it. Start with the bag test.',
        },
        {
          question: 'Is it worth using a spray?',
          answer: 'Rarely. A spray kills some adults and leaves the larvae where they are. The University of New Hampshire advises against it because these flies breed so fast. Cleaning gets better results.',
        },
        {
          question: 'Are fruit flies a health risk?',
          answer: 'They are mostly annoying. They can still carry bacteria onto food. Cover dishes, wash fruit before you eat it and throw out anything damaged.',
        },
      ],
    },
  },
};

export default getRidOfFruitFlies;
