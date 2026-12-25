import type { Guide } from '../types';

const hantavirus: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'mice',
  related: ['pest/mice', 'guide/mouse-or-rat-droppings', 'guide/seal-out-mice', 'guide/get-rid-of-mice'],
  sources: [
    { label: 'Gouvernement du Québec, hantavirus', url: 'https://www.quebec.ca/sante/problemes-de-sante/a-z/hantavirus' },
    { label: 'Agence de la santé publique du Canada, hantavirus', url: 'https://www.canada.ca/fr/sante-publique/services/maladies/hantavirus.html' },
    { label: "Agence de la santé publique du Canada, prévention de l'hantavirus", url: 'https://www.canada.ca/fr/sante-publique/services/maladies/hantavirus/prevention-infection-hantavirus.html' },
    { label: 'Agence de la santé publique du Canada, pour les professionnels de la santé', url: 'https://www.canada.ca/fr/sante-publique/services/maladies/hantavirus/pour-professionnels-sante-traitant-infection-hantavirus.html' },
    { label: 'CDC, How to Clean Up After Rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html' },
    { label: 'Emerging Infectious Diseases, Hantavirus Cardiopulmonary Syndrome in Canada', url: 'https://wwwnc.cdc.gov/eid/article/26/12/20-2808_article' },
    { label: 'Organisation mondiale de la Santé, Andes hantavirus, 2 July 2026', url: 'https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON611' },
  ],
  text: {
    fr: {
      title: 'Hantavirus au Québec : le risque et quoi faire',
      description: "Six cas ont été signalés au Québec depuis 2005. Quelle souris porte l'hantavirus, comment il s'attrape, comment nettoyer et quand appeler le 811.",
      cardText: "Les chiffres officiels, la souris en cause, le nettoyage d'un chalet et les symptômes à surveiller.",
      heading: "Quel est le risque d'attraper l'hantavirus au Québec?",
      summary: "Le risque est faible. Le Québec a signalé six cas depuis 2005. Au pays, le virus vient surtout de la souris sylvestre, qui vit près des champs et des boisés. Si vous avez de la fièvre dans les huit semaines après avoir nettoyé des crottes, appelez Info-Santé au 811.",
      sections: [
        {
          heading: 'Les chiffres officiels',
          blocks: [
            {
              table: {
                caption: 'Cas connus au Québec et au Canada',
                head: ['Où', 'Nombre', 'À savoir'],
                rows: [
                  ['Québec', '6 cas depuis 2005', "5 personnes l'ont attrapé dans l'Ouest, en voyage ou lors d'exercices militaires"],
                  ['Canada', '168 cas du début des années 1990 au 1er mai 2026', 'Presque tous au Manitoba, en Saskatchewan, en Alberta et en Colombie-Britannique'],
                  ['Canada, par année', '4 ou 5 cas en moyenne', 'Surtout à la campagne, au printemps et en été'],
                ],
              },
            },
            "La sixième personne vivait dans la région de Nicolet-Yamaska. Son seul déplacement avait été vers une propriété au bord d'un lac, dans les environs. En 2020, c'était le seul cas connu attrapé à l'est du Manitoba, selon une [étude de l'Agence de la santé publique du Canada](https://wwwnc.cdc.gov/eid/article/26/12/20-2808_article).",
            "Même si elle est rare, la maladie est grave. L'Agence estime que de 30 à 50 % des personnes qui ont la forme pulmonaire en meurent.",
          ],
        },
        {
          heading: 'Pourquoi on en a parlé en 2026',
          blocks: [
            "Au printemps 2026, des passagers du navire de croisière MV Hondius, parti d'Argentine, ont attrapé un hantavirus appelé virus Andes. L'[Organisation mondiale de la Santé](https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON611) a compté 13 cas et trois décès, tous parmi des gens qui étaient à bord. La Colombie-Britannique a signalé un de ces cas.",
            "Cette éclosion n'a aucun lien avec les souris d'ici. Le virus Andes se trouve en Amérique du Sud, et c'est le seul hantavirus connu pour passer d'une personne à l'autre. Aucun résident du Québec n'était à bord, selon le [ministère de la Santé](https://www.quebec.ca/nouvelles/actualites/details/hantavirus-la-sante-publique-continue-de-surveiller-la-situation-de-pres-70396). Le 2 juillet 2026, l'Organisation a déclaré que l'éclosion ne posait plus de risque pour la santé publique.",
          ],
        },
        {
          heading: 'Quelle souris le porte',
          blocks: [
            "La souris sylvestre est la principale porteuse au Canada. La souris à pattes blanches et le campagnol à dos roux peuvent aussi l'avoir. L'Agence de la santé publique du Canada nomme cinq rongeurs porteurs en Amérique du Nord. La souris commune, celle qu'on trouve presque toujours dans un logement de Montréal, n'en fait pas partie.",
            "Regardez le ventre et les pattes. Ils sont blancs chez la souris sylvestre et la souris à pattes blanches. La souris commune a le ventre gris-brun, un peu plus pâle que le dos. La page sur les [souris](pest/mice) compare la souris commune et la souris sylvestre dans un tableau.",
            "Vous ne pouvez pas savoir quelle espèce a laissé une crotte. Prenez donc les mêmes précautions partout, et soyez plus prudent dans un chalet, une remise ou un garage près d'un boisé. Pour des crottes dans l'auto, voyez les [souris dans la voiture](guide/mice-in-car).",
          ],
        },
        {
          heading: "Comment il s'attrape",
          blocks: [
            "On l'attrape surtout en respirant de la poussière qui contient des crottes, de l'urine ou de la salive d'un rongeur infecté. Ça arrive quand on balaie un endroit fermé et mal aéré. On peut aussi l'attraper en touchant une surface souillée ou en mangeant un aliment contaminé. Une morsure est une cause rare.",
            "Les souches présentes chez les rongeurs du Québec ne passent pas d'une personne à l'autre.",
          ],
        },
        {
          heading: 'Rouvrir un chalet ou un cabanon',
          blocks: [
            {
              steps: [
                "Ouvrez les portes et les fenêtres, puis sortez pendant [30 minutes](https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html).",
                "Mettez des gants de caoutchouc ou de plastique. Dans un endroit fermé, ajoutez un masque N95.",
                "Mouillez bien les crottes et les nids avec un désinfectant, ou une part d'eau de Javel dans neuf parts d'eau. Attendez 10 minutes. Ne mélangez jamais l'eau de Javel avec un autre nettoyant.",
                "Ramassez avec des essuie-tout et mettez le tout dans deux sacs fermés.",
                "Passez une vadrouille humide avec le même désinfectant. Lavez vos gants avant de les enlever, puis lavez-vous les mains.",
              ],
            },
            "N'utilisez ni balai ni aspirateur. Le guide sur les [crottes de souris](guide/mouse-or-rat-droppings) explique quoi faire de la literie, de la vaisselle et de la nourriture.",
            "Si le bâtiment est très infesté, l'Agence suggère de confier le nettoyage à une entreprise spécialisée. Avant l'hiver suivant, [bouchez les trous](guide/seal-out-mice) de 6 mm et plus et éloignez le bois de chauffage du mur.",
          ],
        },
        {
          heading: 'Les symptômes et qui appeler',
          blocks: [
            "Les symptômes commencent de 1 à 8 semaines après le contact. On a d'abord de la fièvre, mal à la tête et mal aux muscles, et parfois mal au ventre, des nausées ou des vomissements. La toux et l'essoufflement peuvent suivre et s'aggraver vite.",
            {
              list: [
                "Si vous respirez mal, appelez le 911.",
                "Si vous avez de la fièvre et des douleurs musculaires après avoir nettoyé des crottes, appelez Info-Santé au 811 ou consultez sans attendre. Dites que vous avez été en contact avec des rongeurs. La maladie est si rare ici qu'on pourrait ne pas y penser.",
                "Sans symptômes, notez la date du nettoyage et restez attentif à la fièvre pendant huit semaines.",
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: "Est-ce que l'hantavirus se soigne?",
          answer: "Il n'y a ni vaccin ni médicament contre le virus. À l'hôpital, on traite les symptômes, par exemple avec de l'oxygène. Une personne soignée tôt a de meilleures chances de se rétablir.",
        },
        {
          question: 'Est-ce que les rats peuvent donner l\'hantavirus?',
          answer: "Des rats peuvent porter un autre hantavirus, le virus Séoul. Dans l'étude canadienne de 2020, les seules infections humaines par ce virus au pays étaient liées à des rats de compagnie importés. Portez quand même des gants pour nettoyer après un [rat](pest/rats).",
        },
        {
          question: 'J\'ai des souris dans mon appartement. Est-ce que je dois m\'inquiéter?',
          answer: "L'hantavirus n'est pas le premier souci en ville. Les souris salissent la nourriture, et leurs allergènes peuvent aggraver l'asthme. Rangez ce qui se mange, nettoyez comme ci-dessus et suivez le plan pour [se débarrasser des souris](guide/get-rid-of-mice).",
        },
        {
          question: 'Est-ce que vous nettoyez les crottes dans un chalet?',
          answer: "On offre un service de [nettoyage et de désinfection](cleaning). Envoyez-nous des photos et dites-nous où est le chalet, et on vous dira si on peut y aller. Ne balayez rien en attendant.",
        },
      ],
    },
    en: {
      title: 'Hantavirus in Canada and Quebec: the real risk',
      description: 'Quebec has reported six cases since 2005. Which mouse carries hantavirus, how people catch it, how to clean up droppings, and when to call 811.',
      cardText: 'The official numbers, the mouse involved, how to clean a cottage and which symptoms to watch for.',
      heading: 'How likely are you to catch hantavirus in Quebec?',
      summary: 'The risk is low. Quebec has reported six cases since 2005. In Canada the virus comes mainly from the deer mouse, which lives near fields and woods. If you get a fever within eight weeks of cleaning up droppings, call Info-Santé at 811.',
      sections: [
        {
          heading: 'The official numbers',
          blocks: [
            {
              table: {
                caption: 'Known cases in Quebec and Canada',
                head: ['Where', 'Number', 'Good to know'],
                rows: [
                  ['Quebec', '6 cases since 2005', '5 people caught it in the West, while travelling or on military exercises'],
                  ['Canada', '168 cases from the early 1990s to May 1, 2026', 'Almost all in Manitoba, Saskatchewan, Alberta and British Columbia'],
                  ['Canada, per year', '4 or 5 cases on average', 'Mostly in rural areas, in spring and summer'],
                ],
              },
            },
            'The sixth person lived in the Nicolet-Yamaska area. The only trip they had taken was to a lakeside property nearby. As of 2020 it was the only known case caught east of Manitoba, according to a [Public Health Agency of Canada study](https://wwwnc.cdc.gov/eid/article/26/12/20-2808_article).',
            'The illness is rare but serious. The Agency estimates that 30 to 50% of people who get the lung form die from it.',
          ],
        },
        {
          heading: 'Why it was in the news in 2026',
          blocks: [
            'In spring 2026, passengers on the MV Hondius, a cruise ship that had left Argentina, caught a hantavirus called Andes virus. The [World Health Organization](https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON611) counted 13 cases and three deaths, all among people who had been on board. British Columbia reported one of those cases.',
            'The outbreak has no link to the mice around here. Andes virus is found in South America, and it is the only hantavirus known to pass from person to person. No Quebec resident was on board, according to the [health ministry](https://www.quebec.ca/nouvelles/actualites/details/hantavirus-la-sante-publique-continue-de-surveiller-la-situation-de-pres-70396). On July 2, 2026, the Organization said the outbreak no longer posed a public health risk.',
          ],
        },
        {
          heading: 'Which mouse carries it',
          blocks: [
            'The deer mouse is the main carrier in Canada. The white-footed mouse and the red-backed vole can have it too. The Public Health Agency of Canada names five rodents that carry it in North America. The house mouse, which is almost always the one in a Montreal home, is not one of them.',
            'Look at the belly and feet. They are white on a deer mouse and a white-footed mouse. A house mouse has a grey-brown belly, a little paler than its back. The page on [mice](pest/mice) compares house mice and deer mice in a table.',
            'You cannot tell which species left a dropping. Take the same precautions everywhere, and be more careful in a cottage, a shed or a garage near woods. For droppings in the car, see [mice in your car](guide/mice-in-car).',
          ],
        },
        {
          heading: 'How people catch it',
          blocks: [
            'People mostly catch it by breathing in dust that contains droppings, urine or saliva from an infected rodent. That happens when someone sweeps a closed space with little fresh air. Touching a soiled surface or eating contaminated food can also do it. Bites are a rare cause.',
            'The strains found in Quebec rodents do not spread from person to person.',
          ],
        },
        {
          heading: 'Opening up a cottage or shed',
          blocks: [
            {
              steps: [
                'Open the doors and windows, then stay out for [30 minutes](https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html).',
                'Put on rubber or plastic gloves. In a closed space, add an N95 mask.',
                'Soak the droppings and nests with a disinfectant, or with one part bleach in nine parts water. Wait 10 minutes. Never mix bleach with another cleaner.',
                'Pick everything up with paper towels and seal it in two bags.',
                'Go over the surface with a damp mop and the same disinfectant. Wash your gloves before you take them off, then wash your hands.',
              ],
            },
            'Do not use a broom or a vacuum. The guide to [mouse droppings](guide/mouse-or-rat-droppings) covers bedding, dishes and food.',
            'If the building is heavily infested, the Agency suggests hiring a specialized company to clean it. Before the next winter, [seal the holes](guide/seal-out-mice) 6 mm and wider and move the firewood away from the wall.',
          ],
        },
        {
          heading: 'Symptoms and who to call',
          blocks: [
            'Symptoms start 1 to 8 weeks after contact. Fever, headache and muscle aches come first, sometimes with stomach pain, nausea or vomiting. A cough and shortness of breath can follow and get worse quickly.',
            {
              list: [
                'If you have trouble breathing, call 911.',
                'If you have a fever and muscle aches after cleaning up droppings, call Info-Santé at 811 or see a doctor right away. Say that you were in contact with rodents. The illness is so rare here that it may not come to mind.',
                'If you have no symptoms, write down the date you cleaned and watch for a fever for eight weeks.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Is there a treatment for hantavirus?',
          answer: 'There is no vaccine and no drug that targets the virus. Hospitals treat the symptoms, for example with oxygen. People who get care early have a better chance of recovering.',
        },
        {
          question: 'Can rats give you hantavirus?',
          answer: 'Rats can carry a different hantavirus, called Seoul virus. In the 2020 Canadian study, the only human infections with that virus in this country were linked to imported pet rats. Wear gloves anyway when you clean up after a [rat](pest/rats).',
        },
        {
          question: 'I have mice in my apartment. Should I worry?',
          answer: 'Hantavirus is not the main worry in the city. Mice soil food, and their allergens can make asthma worse. Put food away, clean as described above and follow the plan for [getting rid of mice](guide/get-rid-of-mice).',
        },
        {
          question: 'Do you clean up droppings in a cottage?',
          answer: 'We have a [cleaning and disinfection](cleaning) service. Send us photos and the location of the cottage, and we will tell you whether we can get there. Do not sweep anything in the meantime.',
        },
      ],
    },
  },
};

export default hantavirus;
