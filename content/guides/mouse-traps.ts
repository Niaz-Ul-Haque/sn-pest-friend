import type { Guide } from '../types';

const mouseTraps: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'mice',
  related: ['guide/get-rid-of-mice', 'guide/seal-out-mice', 'guide/rodent-poison', 'guide/rat-or-mouse', 'pest/mice'],
  sources: [
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'University of California IPM, House Mouse', url: 'https://ipm.ucanr.edu/home-and-landscape/house-mouse/' },
    { label: 'NC State Extension, Management of Structure-Invading Mice', url: 'https://content.ces.ncsu.edu/surveillance-and-management-of-common-structure-invading-mice' },
    { label: 'CDC, How to Trap Up to Remove Rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/trap-up.html' },
    { label: 'BC SPCA, Best Practices for Mice and Rats', url: 'https://spca.bc.ca/wp-content/uploads/best-practices-mice-rats.pdf' },
    { label: "Ville de Montréal, critères d'un logement en bon état", url: 'https://montreal.ca/articles/criteres-dun-logement-en-bon-etat-93081' },
  ],
  text: {
    fr: {
      title: 'Trappe à souris : laquelle choisir et quel appât mettre',
      description: "Trappe à ressort, électronique, cage ou piège collant : comparez-les, puis voyez quel appât mettre, où poser la trappe et pourquoi elle reste vide.",
      cardText: "Cinq sortes de trappes comparées, le bon appât et quoi faire quand rien ne se prend.",
      heading: 'Quelle trappe à souris acheter, et avec quel appât?',
      summary: "Prenez des trappes à ressort de format souris, une par mètre de mur où il y a des crottes. Mettez-y une trace de beurre d'arachide et appuyez le bout appâté contre le mur. Évitez les pièges collants.",
      sections: [
        {
          heading: 'Quelle trappe pour quelle situation',
          blocks: [
            {
              table: {
                caption: 'Cinq pièges à souris comparés',
                head: ['Piège', 'Quand le choisir', 'Contre le mur', 'Son défaut'],
                rows: [
                  ['À ressort', "Dans presque tous les cas. C'est le moins cher, et il tue en général sur le coup", 'À angle droit', 'Peut pincer un doigt ou une patte'],
                  ['À ressort, dans une boîte', 'Si vous ne voulez pas voir la souris', 'À plat, le long du mur', "Il faut ouvrir la boîte pour vérifier"],
                  ['Électronique, à piles', 'Si les ressorts vous font peur', 'À plat, le long du mur', "Coûte beaucoup plus cher, et il en faut plusieurs"],
                  ['Cage pour prise vivante', "Seulement si quelqu'un peut la vérifier au moins une fois par jour", 'Entrée le long du mur', "La souris y meurt sans eau ni nourriture, et une souris relâchée peut revenir"],
                  ['Collant', 'On le déconseille', 'Aucune bonne place', 'La souris reste vivante, collée, parfois pendant des jours'],
                ],
              },
            },
            "Regardez la plaque de déclenchement avant d'acheter. Selon l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/house-mouse/), les trappes à large plaque attrapent plus de souris.",
            "Aucune de ces trappes ne va à la portée d'un enfant ou d'un animal, même celle qui est dans une boîte. La SPCA de la Colombie-Britannique demande de toujours les enfermer dans une boîte verrouillée et fixée. Si vous n'en avez pas, posez-les derrière un gros électroménager, là où ni l'enfant ni le chat ne peut passer.",
          ],
        },
        {
          heading: 'Pourquoi éviter les pièges collants',
          blocks: [
            "On en trouve facilement, et Santé Canada les mentionne parmi les pièges offerts. On les déconseille quand même.",
            {
              list: [
                "La [SPCA de la Colombie-Britannique](https://spca.bc.ca/wp-content/uploads/best-practices-mice-rats.pdf) les juge cruels. Vous n'avez aucune façon acceptable d'achever la souris, et elle peut souffrir des heures ou des jours.",
                "Une souris prise vivante urine de peur, et son urine peut transmettre des maladies. C'est pourquoi le CDC américain déconseille aussi les cages.",
                "Souvent, les adultes repèrent la colle et la contournent. Vous prenez les jeunes, et les parents continuent à se reproduire.",
                "Dans un sous-sol poussiéreux, la colle ne tient plus.",
              ],
            },
          ],
        },
        {
          heading: "Quel appât mettre, et en quelle quantité",
          blocks: [
            "Le beurre d'arachide est le plus pratique. Il sent fort et il colle à la plaque. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html) propose aussi du gras de bacon mélangé à de l'avoine, des raisins secs ou des jujubes.",
            "Une trace suffit. S'il y en a trop, la souris en mange une partie sans faire partir la trappe.",
            {
              list: [
                "Si les souris ont percé un sac de riz ou de céréales, servez-vous-en, car elles préfèrent souvent ce qu'elles mangent déjà. Collez quelques grains avec un peu de miel.",
                "En cas d'allergie aux arachides, prenez du miel et de l'avoine, ou nouez un bout de soie dentaire sur la plaque. Les femelles cherchent des fibres pour leur nid.",
                "Vérifiez l'appât chaque semaine et changez-le s'il est sec ou s'il a disparu.",
              ],
            },
            "Mettez l'appât avant d'armer la trappe, pour ne pas vous pincer les doigts.",
          ],
        },
        {
          heading: 'Où poser les trappes, et combien',
          blocks: [
            "Le bout appâté d'une trappe à ressort touche le mur, et la trappe forme un T avec lui. La souris qui longe le mur passe ainsi directement sur la plaque.",
            "Comptez une trappe par mètre. Un mur de cuisine de 3 m en demande donc trois. Si vous voyez un trou, Santé Canada recommande d'en mettre de 5 à 10 autour.",
            "Commencez derrière la cuisinière et le frigo, sous l'évier et au fond des armoires. Regardez-les toutes chaque matin, y compris celles du sous-sol. Pour enlever une souris morte, mettez des gants, vaporisez-la de désinfectant, attendez 10 minutes et jetez-la dans deux sacs fermés. Pour la suite, on a écrit un [plan sur cinq semaines](guide/get-rid-of-mice).",
          ],
        },
        {
          heading: 'Pourquoi votre trappe reste vide',
          blocks: [
            {
              table: {
                caption: 'Trappe vide : causes et solutions',
                head: ['Ce que vous voyez', 'Cause probable', 'Quoi faire'],
                rows: [
                  ["L'appât a disparu, la trappe est encore armée", "Trop d'appât, ou une plaque trop dure", "Mettre une trace et régler la plaque pour qu'elle parte au moindre contact"],
                  ["L'appât est intact", 'Les souris ne passent pas là', 'Déplacer la trappe près des crottes les plus récentes'],
                  ['Rien nulle part après quelques jours', 'Les souris ne sont pas habituées aux trappes', 'Les laisser appâtées sans les armer 3 ou 4 jours, puis les armer toutes le même soir'],
                  ["Vous avez mis de l'huile de menthe à côté", "L'odeur peut nuire à l'appât", "Enlever l'huile, qui [n'éloigne pas les souris de façon fiable](guide/rodent-repellents)"],
                ],
              },
            },
            "Si l'appât reste intact et que vous ne trouvez aucune nouvelle crotte pendant une semaine, les souris sont probablement parties. Laissez quand même les trappes en place jusqu'au jour 15.",
          ],
        },
        {
          heading: 'Quand les trappes ne suffisent pas',
          blocks: [
            "Une trappe ne ferme pas le trou. Si le passage vient du logement voisin ou du sous-sol commun, il en arrivera d'autres. Cherchez [par où elles entrent](guide/seal-out-mice) dès la première prise.",
            "Avant d'acheter du poison, lisez [ce qui est permis à Montréal](guide/rodent-poison). Une souris empoisonnée peut mourir dans un mur, et vous aurez alors l'odeur en plus.",
            "Si vous en attrapez encore après deux ou trois semaines, écrivez-nous et dites combien vous en avez pris, et dans quelles pièces. L'inspection est gratuite, et le traitement des [souris](pest/mice) commence à 120 $, taxes incluses.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Le fromage est-il un bon appât à souris?',
          answer: "Il y a mieux. Santé Canada conseille des aliments collants à l'odeur forte et ne nomme pas le fromage. Un cube sec tient mal sur la plaque, et la souris peut partir avec.",
        },
        {
          question: 'Une trappe à rat peut-elle attraper une souris?',
          answer: "Ne vous en servez pas pour des souris, dit l'Université d'État de la Caroline du Nord. Son ressort peut casser un doigt. Une trappe à souris ne convient pas non plus à un rat. Si vos crottes font 13 mm ou plus, lisez [rat ou souris](guide/rat-or-mouse).",
        },
        {
          question: 'Mon chat a une patte prise dans un piège collant. Que faire?',
          answer: "Versez de l'huile végétale sur la colle et massez doucement jusqu'à ce que la patte se libère. Il faut parfois recommencer plusieurs fois. S'il est blessé ou si vous n'y arrivez pas, appelez votre vétérinaire.",
        },
        {
          question: 'Je suis locataire. Est-ce à moi de poser des trappes?',
          answer: "Non. La [Ville de Montréal](https://montreal.ca/demander-une-inspection-dans-un-logement) demande aux locataires de ne pas régler le problème eux-mêmes. C'est au propriétaire de faire venir un exterminateur, alors avisez-le par écrit.",
        },
      ],
    },
    en: {
      title: 'Mouse traps: which one to buy and the best bait',
      description: 'Snap, electronic, live or glue: compare the mouse traps, then see which bait to use, where to put the trap and why yours is still empty.',
      cardText: 'Five kinds of traps compared, the right bait, and what to do when nothing gets caught.',
      heading: 'Which mouse trap should you buy, and what bait works best?',
      summary: 'Buy mouse-size snap traps, one for each metre of wall where you see droppings. Put a smear of peanut butter on each and press the baited end against the wall. Stay away from glue traps.',
      sections: [
        {
          heading: 'Which trap for which situation',
          blocks: [
            {
              table: {
                caption: 'Five mouse traps compared',
                head: ['Trap', 'When to choose it', 'Against the wall', 'Its drawback'],
                rows: [
                  ['Snap trap', 'In almost every case. It costs the least and usually kills on the spot', 'At a right angle', 'Can pinch a finger or a paw'],
                  ['Snap trap in a box', 'If you would rather not see the mouse', 'Flat, along the wall', 'You have to open the box to check it'],
                  ['Electronic, on batteries', 'If springs make you nervous', 'Flat, along the wall', 'Costs a lot more, and you need several'],
                  ['Live cage trap', 'Only if someone can check it at least once a day', 'Entrance along the wall', 'The mouse dies in it without food or water, and a released mouse can come back'],
                  ['Glue trap', 'We advise against it', 'No good spot', 'The mouse stays alive and stuck, sometimes for days'],
                ],
              },
            },
            'Look at the trigger plate before you buy. The [University of California](https://ipm.ucanr.edu/home-and-landscape/house-mouse/) says traps with a wide plate catch more mice.',
            'None of these belong where a child or pet can reach, and that includes the one in a box. The BC SPCA says to always keep them inside a box that is locked and secured in place. If you do not have one, put them behind a large appliance where neither the child nor the cat can get through.',
          ],
        },
        {
          heading: 'Why to avoid glue traps',
          blocks: [
            'They are easy to find, and Health Canada mentions them among the traps on the market. We still advise against them.',
            {
              list: [
                'The [BC SPCA](https://spca.bc.ca/wp-content/uploads/best-practices-mice-rats.pdf) calls them inhumane. You have no acceptable way to kill the mouse, and it can suffer for hours or days.',
                'A mouse caught alive urinates out of fear, and its urine can carry disease. The US CDC advises against live traps for the same reason.',
                'Adults often notice the glue and go around it. You catch the young ones while the parents keep breeding.',
                'In a dusty basement, the glue stops holding.',
              ],
            },
          ],
        },
        {
          heading: 'Which bait to use, and how much',
          blocks: [
            'Peanut butter is the easiest choice. It has a strong smell and it sticks to the plate. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html) also suggests bacon grease mixed with oats, raisins or gumdrops.',
            'A smear is enough. With too much, the mouse eats some of it without setting off the trap.',
            {
              list: [
                'If they chewed into a bag of rice or cereal, use that, since mice often go for what they already eat. Stick a few grains down with a little honey.',
                'If someone has a peanut allergy, use honey and oats, or tie a bit of dental floss to the plate. Females look for fibres to build a nest.',
                'Check the bait every week and replace it if it is dry or gone.',
              ],
            },
            'Put the bait on before you set the trap, so you do not pinch your fingers.',
          ],
        },
        {
          heading: 'Where to put mouse traps, and how many',
          blocks: [
            'The baited end of a snap trap touches the wall, so the trap makes a T with it. A mouse running along the wall then goes straight over the plate.',
            'Plan on one trap per metre. A 3 m kitchen wall needs three. If you can see a hole, Health Canada recommends putting 5 to 10 around it.',
            'Start behind the stove and fridge, under the sink and at the back of the cabinets. Look at all of them every morning, including the ones in the basement. To remove a dead mouse, put on gloves, spray it with disinfectant, wait 10 minutes and throw it out in two closed bags. For what comes next, we wrote a [five-week plan](guide/get-rid-of-mice).',
          ],
        },
        {
          heading: 'Why your trap stays empty',
          blocks: [
            {
              table: {
                caption: 'Empty trap: causes and fixes',
                head: ['What you see', 'Likely cause', 'What to do'],
                rows: [
                  ['The bait is gone and the trap is still set', 'Too much bait, or a stiff plate', 'Use a smear and adjust the plate so it goes off at the lightest touch'],
                  ['The bait is untouched', 'Mice do not go through there', 'Move the trap next to the most recent droppings'],
                  ['Nothing anywhere after a few days', 'The mice are not used to the traps yet', 'Leave them baited but unset for 3 or 4 days, then set them all on the same evening'],
                  ['You put peppermint oil nearby', 'The smell can get in the way of the bait', 'Remove the oil, which is [not a reliable repellent](guide/rodent-repellents)'],
                ],
              },
            },
            'If the bait stays untouched and you find no new droppings for a week, the mice are probably gone. Leave the traps out until day 15 anyway.',
          ],
        },
        {
          heading: 'When traps are not enough',
          blocks: [
            'A trap does not close the hole. If the route comes from the apartment next door or a shared basement, more mice will arrive. Look for [where they get in](guide/seal-out-mice) as soon as you catch the first one.',
            'Before you buy poison, read [what is allowed in Montreal](guide/rodent-poison). A poisoned mouse can die inside a wall, and then you have the smell as well.',
            'If you are still catching mice after two or three weeks, write to us and say how many you caught, and in which rooms. The inspection is free, and treatment for [mice](pest/mice) starts at $120, taxes included.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Is cheese a good bait for mice?',
          answer: 'There are better ones. Health Canada recommends sticky foods with a strong smell and does not mention cheese. A dry cube sits loosely on the plate, and the mouse can walk off with it.',
        },
        {
          question: 'Can a rat trap catch a mouse?',
          answer: 'Do not use one for mice, says North Carolina State University. The spring can break a finger. A mouse trap is no use against a rat either. If your droppings are 13 mm or longer, read [rat or mouse](guide/rat-or-mouse).',
        },
        {
          question: 'My cat has a paw stuck in a glue trap. What do I do?',
          answer: 'Pour vegetable oil on the glue and rub it in gently until the paw comes free. You may have to repeat this several times. If your cat is hurt or you cannot get it loose, call your vet.',
        },
        {
          question: 'I rent. Is it up to me to set traps?',
          answer: 'No. The [City of Montreal](https://montreal.ca/demander-une-inspection-dans-un-logement) (in French) tells tenants not to fix the problem themselves. The landlord has to bring in an exterminator, so notify them in writing.',
        },
      ],
    },
  },
};

export default mouseTraps;
