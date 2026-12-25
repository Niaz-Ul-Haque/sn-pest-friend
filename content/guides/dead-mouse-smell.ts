import type { Guide } from '../types';

const deadMouseSmell: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'mice',
  related: ['pest/mice', 'guide/mice-in-walls', 'guide/big-flies', 'pest/larder-beetles', 'guide/rodent-poison'],
  sources: [
    { label: 'Cornell University, Managing Mice and Rats', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/managing-mice-and-rats' },
    { label: 'McGill University, Dead Mouse Smell', url: 'https://www.mcgill.ca/oss/article/environment-you-asked/can-you-remove-dead-mouse-smell-without-putting-holes-your-walls' },
    { label: 'Internet Center for Wildlife Damage Management, Smells', url: 'https://icwdm.org/identification/smells/' },
    { label: 'Agence de la santé publique du Canada, prévention des hantavirus', url: 'https://www.canada.ca/fr/sante-publique/services/maladies/hantavirus/prevention-infection-hantavirus.html' },
    { label: 'Ville de Montréal, signaler un animal mort', url: 'https://montreal.ca/signaler-un-animal-mort' },
    { label: 'Iowa State University, Blow and Flesh Flies', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/blow-and-flesh-flies' },
  ],
  text: {
    fr: {
      title: 'Odeur de souris morte : combien de temps elle dure',
      description: "De quelques jours à quelques semaines, le temps que la carcasse sèche. Comment trouver la souris, l'enlever avec des gants et décider pour le mur.",
      cardText: "Trouver la souris, l'enlever avec des gants et savoir quand il vaut mieux attendre.",
      heading: "Combien de temps dure l'odeur d'une souris morte?",
      summary: "De quelques jours à quelques semaines. L'odeur part quand la carcasse a fini de sécher. Si vous pouvez atteindre la souris, enlevez-la avec des gants et deux sacs fermés. Si elle est dans un mur, aérez la pièce et attendez avant de percer.",
      sections: [
        {
          heading: 'Ce que disent les universités sur la durée',
          blocks: [
            {
              table: {
                caption: "Durée de l'odeur selon ce qui la cause",
                head: ['La cause', "Combien de temps ça sent", 'Source'],
                rows: [
                  ['Une souris morte', 'Des jours', '[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/managing-mice-and-rats)'],
                  ['Une souris morte dans un mur', 'Quelques semaines', '[Université McGill](https://www.mcgill.ca/oss/article/environment-you-asked/can-you-remove-dead-mouse-smell-without-putting-holes-your-walls)'],
                  ['Un rat mort', 'Des semaines', 'Université Cornell'],
                  ['Un nid de souris vivantes', "Tant qu'elles y vivent", '[Ask Extension](https://ask.extension.org/kb/faq.php?id=537293)'],
                ],
              },
            },
            "L'odeur est faible au début, puis elle augmente. Personne ne peut vous donner une date, parce que tout dépend du temps que met la carcasse à sécher. Un gros animal sèche plus lentement qu'une souris.",
          ],
        },
        {
          heading: "Trouver d'où vient l'odeur",
          blocks: [
            {
              steps: [
                "Fermez les portes et sentez une pièce à la fois. Commencez par la cuisine et le sous-sol.",
                "Regardez d'abord où vous pouvez passer la main : sous la cuisinière, derrière le frigo, sous l'évier, dans les trappes que vous aviez oubliées.",
                "Observez les mouches. De grosses mouches luisantes ou des asticots près d'une plinthe peuvent vous aider à trouver le bon mur.",
                "Si l'odeur vient du mur, faites passer une petite caméra flexible par un trou de la taille du câble avant de découper le gypse.",
              ],
            },
            "Le [centre américain sur les dommages causés par la faune](https://icwdm.org/identification/smells/) déconseille d'ouvrir le mur au hasard. On se trompe facilement d'un montant, et il faut alors un deuxième trou. Il avertit aussi que l'isolant épais peut masquer une odeur.",
            {
              table: {
                caption: 'Est-ce vraiment une souris morte?',
                head: ["Ce que ça sent", 'Cause possible', 'Quoi faire'],
                rows: [
                  ['La viande pourrie, plus fort chaque jour', 'Un animal mort', "Suivez les étapes ci-dessus"],
                  ["L'urine, sans changement d'une semaine à l'autre", 'Des [souris vivantes dans le mur](guide/mice-in-walls)', 'Cherchez des crottes fraîches et posez des trappes'],
                  ["Les égouts, par moments", "Un tuyau d'évacuation fendu", 'Appelez un plombier'],
                  ["Les œufs pourris ou le chou bouilli", 'Une [fuite de gaz](https://www.rbq.gouv.qc.ca/vous-etes/citoyen/conseils-de-securite/a-la-maison/utilisation-du-propane)', "Sortez, puis appelez le 911 de l'extérieur"],
                ],
              },
            },
          ],
        },
        {
          heading: 'Enlever la souris en se protégeant',
          blocks: [
            "Le risque d'attraper l'[hantavirus](guide/hantavirus) est faible au Québec. Prenez quand même ces précautions.",
            {
              steps: [
                "Ouvrez les portes et les fenêtres, puis sortez pendant 30 minutes.",
                "Mettez des gants de caoutchouc ou de plastique. Dans un vide sanitaire ou un autre endroit fermé, ajoutez un masque N95.",
                "Mouillez la souris et la surface autour avec un désinfectant, ou une part d'eau de Javel dans neuf parts d'eau. Attendez 10 minutes.",
                "Prenez la souris avec des essuie-tout et mettez-la dans un sac, puis dans un deuxième. Fermez les deux et jetez-les à la poubelle.",
                "Essuyez la surface avec le même désinfectant. N'utilisez ni balai ni aspirateur.",
                "Lavez vos gants avant de les enlever, puis lavez-vous les mains.",
              ],
            },
            "Ces consignes sont celles de l'[Agence de la santé publique du Canada](https://www.canada.ca/fr/sante-publique/services/maladies/hantavirus/prevention-infection-hantavirus.html). Les 30 minutes d'aération viennent des [autorités sanitaires américaines](https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html). Ne mélangez jamais l'eau de Javel avec un autre nettoyant.",
          ],
        },
        {
          heading: "Ce qui aide contre l'odeur",
          blocks: [
            {
              list: [
                "L'air qui circule disperse l'odeur. Laissez une fenêtre entrouverte ou un ventilateur en marche.",
                "Un désodorisant couvre l'odeur, sans la faire partir.",
                "Enlever la carcasse règle le problème plus vite que tout le reste.",
                "Évitez le générateur d'ozone. McGill mentionne qu'on peut en louer un quand l'odeur est insupportable, mais avertit que l'ozone peut abîmer les poumons. Santé Canada en [déconseille l'usage à la maison](https://www.canada.ca/fr/sante-canada/services/qualite-air/contaminants-air-interieur/ozone.html).",
              ],
            },
            "Pour une souris dans un mur, donnez-vous un mois. Si ça sent encore après, faites venir quelqu'un pour la localiser avant d'ouvrir. Du liquide a parfois imbibé le bois sous la carcasse, et une odeur peut alors rester après le nettoyage.",
          ],
        },
        {
          heading: 'Les mouches et les insectes qui suivent',
          blocks: [
            "Des mouches à viande peuvent sortir du mur environ deux semaines après la mort de l'animal. Selon l'[Université d'État de l'Iowa](https://yardandgarden.extension.iastate.edu/encyclopedia/blow-and-flesh-flies), elles ne se reproduiront pas dans la maison, parce que la carcasse est alors trop sèche. Passez l'aspirateur sur les mouches et les asticots, sauf s'il y a des crottes au même endroit. Dans ce cas, désinfectez et essuyez d'abord. Le guide sur les [grosses mouches](guide/big-flies) aide à les distinguer des mouches de grenier.",
            "Plus tard, des [dermestes](pest/larder-beetles) peuvent venir manger ce qui reste. Cornell signale aussi des anthrènes et des mites de vêtements, qui passent ensuite aux tapis et aux lainages. Si vous en voyez, vérifiez vos placards.",
          ],
        },
        {
          heading: 'Pourquoi ça arrive souvent après du poison',
          blocks: [
            "Une souris empoisonnée ne sort pas chercher de l'eau. Affaiblie, elle se cache dans un endroit protégé, et c'est souvent un mur. Notre guide sur le [poison à souris et à rats](guide/rodent-poison) donne les détails.",
            "Avec des trappes, vous savez où est la souris et vous la jetez le jour même. Pour un logement, c'est ce qu'on conseille en premier. Vérifiez-les tous les jours.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Puis-je enterrer la souris dans la cour?',
          answer: "Non. La loi québécoise interdit d'enterrer un animal dans sa cour, rappelle la [Ville de Montréal](https://montreal.ca/signaler-un-animal-mort). Mettez-la à la poubelle dans un sac de plastique fermé. Pour un animal plus gros, vous pouvez appeler Proanima au 514 379-2525.",
        },
        {
          question: 'Des puces peuvent-elles quitter une souris morte?',
          answer: "Oui, c'est possible. Les autorités sanitaires américaines notent que les puces sont courantes chez les rongeurs. Elles suggèrent un insectifuge sur les vêtements et les chaussures pour ramasser un rongeur mort.",
        },
        {
          question: "Je suis locataire. Qui s'occupe de l'odeur?",
          answer: "Avertissez votre propriétaire par écrit, avec la date où l'odeur a commencé et la pièce touchée. Ne percez pas le mur vous-même. Le guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) explique la suite.",
        },
        {
          question: "L'odeur est partie. Est-ce que c'est réglé?",
          answer: "Pour l'odeur, oui. La souris est toutefois entrée par une ouverture qui est encore là. Cherchez des crottes fraîches pendant quelques semaines et [bouchez les trous](guide/seal-out-mice) de 6 mm et plus.",
        },
      ],
    },
    en: {
      title: 'Dead mouse smell in a wall: how long it lasts',
      description: 'Anywhere from days to a few weeks, until the body dries out. How to find the mouse, remove it with gloves on, and decide whether to open the wall.',
      cardText: 'Find the mouse, remove it safely and know when waiting makes more sense.',
      heading: 'How long does a dead mouse smell last?',
      summary: 'Days to a few weeks. The smell stops once the body has dried out. If you can reach the mouse, remove it with gloves and two sealed bags. If it is inside a wall, air out the room and wait before you cut into anything.',
      sections: [
        {
          heading: 'What universities say about how long it lasts',
          blocks: [
            {
              table: {
                caption: 'How long the smell lasts, by cause',
                head: ['Cause', 'How long it smells', 'Source'],
                rows: [
                  ['A dead mouse', 'Days', '[Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/managing-mice-and-rats)'],
                  ['A dead mouse in a wall', 'A few weeks', '[McGill University](https://www.mcgill.ca/oss/article/environment-you-asked/can-you-remove-dead-mouse-smell-without-putting-holes-your-walls)'],
                  ['A dead rat', 'Weeks', 'Cornell University'],
                  ['A nest with live mice in it', 'As long as they live there', '[Ask Extension](https://ask.extension.org/kb/faq.php?id=537293)'],
                ],
              },
            },
            'The smell starts faint and builds. Nobody can give you an end date, because it depends on how fast the body dries. A bigger animal takes longer than a mouse.',
          ],
        },
        {
          heading: 'Find where the smell comes from',
          blocks: [
            {
              steps: [
                'Close the doors and smell one room at a time. Start with the kitchen and the basement.',
                'Check the places your hand can reach first: under the stove, behind the fridge, under the sink, in traps you forgot about.',
                'Watch the flies. Big shiny flies or maggots along a baseboard can help you find the right wall.',
                'If it is coming from the wall, feed a small flexible camera through a hole the width of the cable before you cut drywall.',
              ],
            },
            'The [Internet Center for Wildlife Damage Management](https://icwdm.org/identification/smells/) advises against tearing into the wall on a guess. It is easy to be one stud off, and then you need a second hole. It also warns that thick insulation can hide a smell.',
            {
              table: {
                caption: 'Is it really a dead mouse?',
                head: ['What it smells like', 'Possible cause', 'What to do'],
                rows: [
                  ['Rotting meat, stronger every day', 'A dead animal', 'Follow the steps above'],
                  ['Urine, about the same from week to week', '[Live mice in the wall](guide/mice-in-walls)', 'Look for fresh droppings and set traps'],
                  ['Sewage, on and off', 'A cracked waste pipe', 'Call a plumber'],
                  ['Rotten eggs or boiled cabbage', 'A [gas leak](https://www.rbq.gouv.qc.ca/en/you-are/citizen/safety-advice/at-home/propane-use/)', 'Get out, then call 911 from outside'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Remove the mouse safely',
          blocks: [
            'The risk of catching [hantavirus](guide/hantavirus) in Quebec is low. Take these precautions anyway.',
            {
              steps: [
                'Open the doors and windows, then stay out for 30 minutes.',
                'Put on rubber or plastic gloves. In a crawl space or another closed space, add an N95 mask.',
                'Soak the mouse and the area around it with a disinfectant, or with one part bleach in nine parts water. Wait 10 minutes.',
                'Pick the mouse up with paper towels. Seal it in a bag, seal that bag in a second one, and put it in the garbage.',
                'Wipe the surface with the same disinfectant. Do not use a broom or a vacuum.',
                'Wash your gloves before you take them off, then wash your hands.',
              ],
            },
            'These instructions come from the [Public Health Agency of Canada](https://www.canada.ca/en/public-health/services/diseases/hantaviruses/prevention-hantavirus-infection.html). The 30 minutes of airing out come from the [CDC](https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html) in the United States. Never mix bleach with another cleaner.',
          ],
        },
        {
          heading: 'What helps with the smell',
          blocks: [
            {
              list: [
                'Moving air thins out the smell. Leave a window open a crack or run a fan.',
                'Air freshener covers the smell without removing it.',
                'Taking the body out works faster than anything else.',
                'Skip the ozone generator. McGill mentions renting one when the stench is overpowering, but warns that ozone can harm your lungs. Health Canada [advises against using them at home](https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/ozone.html).',
              ],
            },
            'For a mouse inside a wall, give it a month. If it still smells after that, have someone come and locate it before you open anything. Fluid sometimes soaks into the wood under the body, and then some smell can stay after you clean.',
          ],
        },
        {
          heading: 'The flies and beetles that come next',
          blocks: [
            'Blow flies can come out of the wall about two weeks after the animal died. They will not breed again in the house, according to [Iowa State University](https://yardandgarden.extension.iastate.edu/encyclopedia/blow-and-flesh-flies), because the body is too dry by then. Vacuum up the flies and the maggots, unless there are droppings in the same spot. In that case, disinfect and wipe up first. Our guide to [big flies](guide/big-flies) helps you tell them from cluster flies.',
            'Later on, [larder beetles](pest/larder-beetles) may come for what is left. Cornell also mentions carpet beetles and clothes moths, which can then move on to rugs and wool clothing. If you see any, check your closets.',
          ],
        },
        {
          heading: 'Why it often happens after poison',
          blocks: [
            'A poisoned mouse does not go outside to look for water. It weakens and hides somewhere protected, and that is often a wall. Our guide to [mouse and rat poison](guide/rodent-poison) has the details.',
            'With a trap, you know where the mouse is and can throw it out the same day. That is what we suggest first in a home. Check your traps daily.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can I bury the mouse in the yard?',
          answer: 'No. Burying an animal in your yard is illegal in Quebec, as the [City of Montreal](https://montreal.ca/en/report-dead-animal) reminds residents. Put it in the garbage in a closed plastic bag. For a larger animal, you can call Proanima at 514 379-2525.',
        },
        {
          question: 'Can fleas leave a dead mouse?',
          answer: 'It is possible. The CDC says fleas are common on rodents. It suggests insect repellent on your clothes and shoes when you pick up a dead one.',
        },
        {
          question: 'I rent. Who deals with the smell?',
          answer: 'Tell your landlord in writing, with the date the smell started and the room it is in. Do not cut the wall yourself. Our guide on [who pays the exterminator](guide/who-pays-exterminator) covers the next steps.',
        },
        {
          question: 'The smell is gone. Am I done?',
          answer: 'With the smell, yes. The opening the mouse came in by is still there, though. Look for fresh droppings for a few weeks and [seal any hole](guide/seal-out-mice) of 6 mm or more.',
        },
      ],
    },
  },
};

export default deadMouseSmell;
