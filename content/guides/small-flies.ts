import type { Guide } from '../types';

const smallFlies: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'drain-flies',
  related: ['pest/fruit-flies', 'pest/drain-flies', 'pest/fungus-gnats', 'pest/phorid-flies', 'guide/big-flies'],
  sources: [
    { label: 'University of Kentucky Entomology, small flies', url: 'https://entomology.mgcafe.uky.edu/ef657' },
    { label: 'Colorado State University Extension, flies in the home', url: 'https://extension.colostate.edu/resource/flies-in-the-home/' },
    { label: 'University of Wisconsin Extension, fungus gnats on houseplants', url: 'https://hort.extension.wisc.edu/articles/fungus-gnats-on-houseplants/' },
    { label: 'North Carolina State University Extension, phorid flies', url: 'https://content.ces.ncsu.edu/phorid-flies' },
    { label: 'University of Maryland Extension, drain flies', url: 'https://extension.umd.edu/resource/drain-flies' },
  ],
  text: {
    fr: {
      title: 'Petites mouches dans la maison : laquelle avez-vous?',
      description: "Quatre petites mouches noires, brunes ou grises se ressemblent. Un tableau pour les reconnaître, trois tests faciles et la source à nettoyer pour chacune.",
      cardText: 'Mouche à fruits, de drain, de terreau ou phoride : un tableau et trois tests pour trouver la source.',
      heading: "Petites mouches dans la maison : trouvez d'où elles viennent",
      summary: "Regardez où elles se tiennent. Près des fruits, ce sont des mouches à fruits. Sur le mur de la salle de bain, des mouches de drain, et autour des plantes, des mouches de terreau. Une mouche qui court au lieu de s'envoler est un phoride. Les quatre partent quand on enlève leur source.",
      sections: [
        {
          heading: 'Comment les reconnaître',
          blocks: [
            {
              table: {
                caption: "Quatre petites mouches qu'on trouve à l'intérieur",
                head: ['Mouche', 'Apparence', 'Comment elle bouge', 'Où elle se tient'],
                rows: [
                  ['[Mouche à fruits](pest/fruit-flies)', '3 mm, brun clair, souvent aux yeux rouges', 'Plane sur place, puis fonce', 'Fruits, recyclage, bouteilles vides'],
                  ['[Mouche de drain](pest/drain-flies)', '3 à 5 mm, grise, poilue comme un petit papillon', 'Vole mal, par petits bonds', 'Mur près du lavabo ou de la douche'],
                  ['[Mouche de terreau](pest/fungus-gnats)', '3 à 4 mm, noire, mince, longues pattes', 'Vole mollement, attirée par la lumière', 'Terre des plantes, fenêtre, écran'],
                  ['[Phoride](pest/phorid-flies)', 'Environ 3 mm, noir à jaunâtre, dos bossu', 'Court en zigzag', 'Poubelle, plancher, autour des drains'],
                ],
              },
            },
            "Elles ont presque la même taille, alors fiez-vous à la forme et au mouvement. Une photo prise avec le zoom du téléphone, sur un mur pâle, montre assez bien les poils, la bosse ou les longues pattes.",
          ],
        },
        {
          heading: 'Mouche à fruits ou moucheron de plante?',
          blocks: [
            "Ce sont les deux qu'on mélange le plus dans une cuisine où il y a des plantes. La mouche à fruits est brun clair et plane au-dessus de la nourriture. Le moucheron de plante est noir, avec l'allure d'un moustique miniature.",
            "Mettez un piège au vinaigre de cidre sur le comptoir. La mouche à fruits y va, et la mouche de terreau l'ignore, selon l'[Université du Wisconsin](https://hort.extension.wisc.edu/articles/fungus-gnats-on-houseplants/). Si le piège reste vide pendant que les mouches volent encore, regardez vos pots.",
          ],
        },
        {
          heading: 'Trois tests à poser ce soir',
          blocks: [
            "Faites les trois en même temps et laissez-les en place quelques jours. Les mouches se posent parfois loin de l'endroit où elles naissent.",
            {
              table: {
                caption: 'Où poser chaque test et comment lire le résultat',
                head: ['Endroit', 'Quoi poser', "S'il attrape des mouches"],
                rows: [
                  ['Chaque drain', "Un ruban transparent, colle vers le bas, avec une petite ouverture pour l'air", 'Elles naissent dans ce tuyau'],
                  ['Chaque pot de plante', 'Un carton collant jaune, et une tranche de patate crue sur la terre', 'Des vers sous la patate désignent le pot'],
                  ['Près de la poubelle et des fruits', 'Un piège au vinaigre de cidre', 'Une source sucrée ou fermentée est tout près'],
                ],
              },
            },
            "Si les trois restent vides, posez des pièges collants dans plusieurs pièces. Celui qui se remplit vous rapproche de la source. C'est la méthode que l'[Université d'État de Caroline du Nord](https://content.ces.ncsu.edu/phorid-flies) suggère pour les phorides.",
          ],
        },
        {
          heading: 'Quoi faire une fois la mouche identifiée',
          blocks: [
            {
              list: [
                'Mouche à fruits : mettez les fruits au frigo, sortez les bacs et suivez le [grand ménage en étapes](guide/get-rid-of-fruit-flies).',
                "Mouche de drain : brossez l'intérieur du tuyau pour décoller le dépôt, puis passez un nettoyant à enzymes.",
                "Mouche de terreau : laissez sécher les 2 ou 3 premiers centimètres de terre entre les arrosages, pendant trois ou quatre semaines.",
                "Phoride : cherchez ce qui pourrit, en commençant par les patates, la poubelle et le dessous du frigo.",
              ],
            },
            "Ne vaporisez pas d'insecticide dans l'air. Il tue celles qui volent à ce moment-là, et d'autres continuent de sortir de la source.",
          ],
        },
        {
          heading: 'Quand les mouches indiquent un problème de plomberie',
          blocks: [
            "Des mouches de drain ou des phorides en grand nombre peuvent venir d'un tuyau qui fuit dans un mur ou sous le plancher. Soupçonnez-le si le drain est propre, si le test du ruban ne donne rien et si les mouches sont toujours dans la même pièce. Une odeur d'égout ou un plancher mouillé sont des indices de plus.",
            "Dans ce cas, appelez un plombier avant nous. Si vous louez, envoyez au propriétaire une photo du ruban et des pièges avec la date.",
          ],
        },
        {
          heading: 'Quand un exterminateur est utile',
          blocks: [
            "Ces mouches demandent rarement un exterminateur, et celles des plantes presque jamais. Une visite se justifie si vous avez fait les tests sans trouver la source, ou si vous tenez un commerce où l'on sert à manger. Le service pour les mouches à fruits commence à 100 $, taxes incluses, et le prix pour les autres se donne par téléphone.",
            "Une photo envoyée [par WhatsApp](whatsapp) suffit souvent pour savoir laquelle vous avez.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que ces petites mouches piquent?',
          answer: "Non, aucune des quatre ne pique. Si vous avez des boutons, cherchez une autre cause avec notre guide sur les [piqûres d'insectes](guide/identify-bug-bites).",
        },
        {
          question: 'Pourquoi en ai-je en plein hiver?',
          answer: "La source est à l'intérieur, au chaud. Les mouches de terreau sont même plus visibles à la fin de l'automne et en hiver, parce que les plantes boivent moins et que la terre reste mouillée, selon l'[Université d'État du Colorado](https://extension.colostate.edu/resource/fungus-gnats-as-houseplant-and-indoor-pests/).",
        },
        {
          question: 'Combien de temps avant de ne plus en voir?',
          answer: "Ça dépend de la mouche. Les dernières mouches à fruits meurent environ deux semaines après le ménage. Comptez de trois à quatre semaines pour les mouches de terreau. Un phoride adulte vit un ou deux mois, alors il peut en traîner quelques-uns après la disparition de la source.",
        },
        {
          question: 'Est-ce possible d\'en avoir deux sortes à la fois?',
          answer: "Oui, surtout dans une cuisine avec des plantes et un bac à compost. C'est pour ça qu'il vaut mieux tester le drain, les pots et la poubelle le même jour.",
        },
      ],
    },
    en: {
      title: 'Tiny flies in the house: fruit fly, gnat or drain fly?',
      description: 'Four tiny black, brown or grey flies look alike. A table to tell them apart, three easy tests to do at home, and the source to clean up for each one.',
      cardText: 'Fruit fly, drain fly, fungus gnat or phorid fly: a table and three tests to find the source.',
      heading: 'Tiny flies in the house: find out where they come from',
      summary: 'Look at where they sit. Near fruit, they are fruit flies. On the bathroom wall they are drain flies, and around plants they are fungus gnats. A fly that runs instead of taking off is a phorid fly. All four go away once you remove their source.',
      sections: [
        {
          heading: 'How to tell them apart',
          blocks: [
            {
              table: {
                caption: 'Four tiny flies found indoors',
                head: ['Fly', 'Appearance', 'How it moves', 'Where it sits'],
                rows: [
                  ['[Fruit fly](pest/fruit-flies)', '3 mm, light brown, often with red eyes', 'Hovers in place, then darts', 'Fruit, recycling, empty bottles'],
                  ['[Drain fly](pest/drain-flies)', '3 to 5 mm, grey, fuzzy like a tiny moth', 'Flies badly, in short hops', 'Wall near the sink or shower'],
                  ['[Fungus gnat](pest/fungus-gnats)', '3 to 4 mm, black, thin, long legs', 'Flies weakly, drawn to light', 'Plant soil, window, screen'],
                  ['[Phorid fly](pest/phorid-flies)', 'About 3 mm, black to yellowish, humped back', 'Runs in a zigzag', 'Garbage can, floor, around drains'],
                ],
              },
            },
            'They are almost the same size, so go by shape and movement. A zoomed-in phone photo against a pale wall shows the fuzz, the hump or the long legs well enough.',
          ],
        },
        {
          heading: 'Fruit fly or gnat?',
          blocks: [
            'These are the two that get mixed up most in a kitchen with plants. A fruit fly is light brown and hovers over food. A gnat from a plant pot is black and looks like a miniature mosquito.',
            'Put a cider vinegar trap on the counter. Fruit flies go to it, and fungus gnats ignore it, according to the [University of Wisconsin](https://hort.extension.wisc.edu/articles/fungus-gnats-on-houseplants/). If the trap stays empty while flies are still around, check your plant pots.',
          ],
        },
        {
          heading: 'Three tests to set up tonight',
          blocks: [
            'Do all three at once and leave them in place for a few days. The flies sometimes land far from the spot where they hatch.',
            {
              table: {
                caption: 'Where to put each test and how to read it',
                head: ['Place', 'What to put there', 'If it catches flies'],
                rows: [
                  ['Every drain', 'Clear tape, sticky side down, with a small gap for air', 'They are hatching in that pipe'],
                  ['Every plant pot', 'A yellow sticky card, plus a slice of raw potato on the soil', 'Worms under the potato point to that pot'],
                  ['Near the garbage and fruit', 'A cider vinegar trap', 'A sweet or fermenting source is close by'],
                ],
              },
            },
            'If all three stay empty, put sticky traps in several rooms. The one that fills up brings you closer to the source. [North Carolina State University](https://content.ces.ncsu.edu/phorid-flies) suggests this method for phorid flies.',
          ],
        },
        {
          heading: 'What to do once you know which fly it is',
          blocks: [
            {
              list: [
                'Fruit fly: put fruit in the fridge, take the bins out and follow the [step-by-step cleanup](guide/get-rid-of-fruit-flies).',
                'Drain fly: brush the inside of the pipe to loosen the slime, then use an enzyme cleaner.',
                'Fungus gnat: let the top 2 or 3 cm of soil dry between waterings, for three or four weeks.',
                'Phorid fly: look for whatever is rotting, starting with potatoes, the garbage can and under the fridge.',
              ],
            },
            'Do not spray insecticide into the air. It kills the ones flying at that moment, and more keep coming out of the source.',
          ],
        },
        {
          heading: 'When the flies point to a plumbing problem',
          blocks: [
            'Large numbers of drain flies or phorid flies can come from a pipe leaking in a wall or under the floor. Suspect it if the drain is clean, the tape test shows nothing and the flies are always in the same room. A sewage smell or a wet floor makes it more likely.',
            'In that case, call a plumber before you call us. If you rent, send your landlord a dated photo of the tape and the traps.',
          ],
        },
        {
          heading: 'When an exterminator is useful',
          blocks: [
            'These flies rarely need an exterminator, and the ones in plants almost never do. A visit makes sense if you did the tests and found no source, or if you run a business that serves food. Fruit fly service starts at $100, taxes included, and the price for the others is given by phone.',
            'A photo sent [on WhatsApp](whatsapp) is often enough to find out which one you have.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do these tiny flies bite?',
          answer: 'No, none of the four bites. If you have bumps on your skin, look for another cause with our guide to [bug bites](guide/identify-bug-bites).',
        },
        {
          question: 'Why do I have them in the middle of winter?',
          answer: 'The source is indoors, where it is warm. Fungus gnats are even more noticeable in late fall and winter, because plants drink less and the soil stays wet, according to [Colorado State University](https://extension.colostate.edu/resource/fungus-gnats-as-houseplant-and-indoor-pests/).',
        },
        {
          question: 'How long before they are gone?',
          answer: 'It depends on the fly. The last fruit flies die about two weeks after the cleanup. Allow three to four weeks for fungus gnats. An adult phorid fly lives for one or two months, so a few can linger after the source is gone.',
        },
        {
          question: 'Can I have two kinds at once?',
          answer: 'Yes, mostly in a kitchen with plants and a compost bin. That is why it helps to test the drain, the pots and the garbage on the same day.',
        },
      ],
    },
  },
};

export default smallFlies;
