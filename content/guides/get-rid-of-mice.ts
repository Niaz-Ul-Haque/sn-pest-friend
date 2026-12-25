import type { Guide } from '../types';

const getRidOfMice: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'mice',
  related: ['pest/mice', 'guide/mouse-or-rat-droppings', 'guide/who-pays-exterminator', 'guide/pest-calendar', 'prices', 'guide/mice-in-car'],
  sources: [
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'University of California IPM, House Mouse', url: 'https://ipm.ucanr.edu/home-and-landscape/house-mouse/' },
    { label: 'CDC, How to Trap Up to Remove Rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/trap-up.html' },
    { label: 'Ville de Montréal, utilisation des pesticides', url: 'https://montreal.ca/sujets/utilisation-des-pesticides' },
    { label: 'CAA-Québec, souris ou rat dans la maison', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat' },
  ],
  text: {
    fr: {
      title: 'Comment se débarrasser des souris à Montréal',
      description: "Posez une trappe par mètre de mur là où il y a des crottes, bouchez les trous à la laine d'acier et vérifiez chaque matin. Le plan sur cinq semaines.",
      cardText: 'Combien de trappes poser, où les mettre et quoi faire semaine après semaine.',
      heading: 'Comment se débarrasser des souris?',
      summary: "Posez une trappe par mètre le long des murs où vous voyez des crottes, avec très peu de beurre d'arachide. Vérifiez-les chaque matin et bouchez tout trou de 6 mm ou plus. Après une semaine sans prise ni nouvelle crotte, elles sont probablement parties.",
      sections: [
        {
          heading: 'Trouvez où elles vivent',
          blocks: [
            "Une souris s'éloigne rarement à plus de 10 m de son nid. Si vos trappes sont dans la mauvaise pièce, elles resteront vides.",
            {
              steps: [
                'Tirez la cuisinière et le frigo. Ouvrez les tiroirs du bas et les armoires sous les éviers.',
                'Notez les pièces où il y a des crottes de 3 à 6 mm. Si elles sont beaucoup plus grosses, [ce sont peut-être des rats](pest/rats).',
                "Nettoyez-les [de la bonne façon](guide/mouse-or-rat-droppings), sans balayer à sec.",
                'Regardez aux mêmes endroits le lendemain. Les nouvelles crottes montrent où poser les trappes.',
              ],
            },
          ],
        },
        {
          heading: 'Posez assez de trappes',
          blocks: [
            "Deux trappes ne suffisent pas. Santé Canada recommande une trappe par mètre de mur, ou de 5 à 10 autour d'un trou visible.",
            {
              steps: [
                'Prenez des trappes à ressort pour souris, avec une large plaque de déclenchement.',
                "Appuyez le bout appâté contre le mur, pour que la trappe forme un T avec lui. Deux trappes côte à côte, à 3 à 5 cm l'une de l'autre, en attrapent plus.",
                "Mettez une trace de beurre d'arachide. En cas d'allergie, prenez un bout de coton : les souris s'en servent pour leur nid.",
                "Réglez la plaque pour qu'elle parte au moindre contact.",
                "Placez-les derrière les électros, sous l'évier et au fond des armoires, hors de portée des enfants et des animaux.",
              ],
            },
            "Si elles restent vides après quelques jours, laissez-les appâtées sans les armer pendant 3 ou 4 jours. Armez-les ensuite toutes le même soir.",
          ],
        },
        {
          heading: 'Le plan sur cinq semaines',
          blocks: [
            {
              table: {
                caption: 'Quoi faire et quand',
                head: ['Quand', 'Quoi faire', 'Ce que ça veut dire'],
                rows: [
                  ['Jour 1', 'Nettoyer, poser les trappes, ranger la nourriture dans du verre ou du métal', 'Toute nouvelle crotte sera facile à voir'],
                  ['Jours 2 à 7', 'Vérifier chaque matin, boucher les trous trouvés', 'Chaque prise vous montre un passage'],
                  ['Semaine 2', "Changer l'appât, déplacer les trappes vides", 'Une trappe vide est souvent au mauvais endroit'],
                  ['Après 7 jours sans prise ni crotte', "Laisser les trappes jusqu'au jour 15 au moins", 'Les souris sont probablement parties'],
                  ['2 à 3 semaines après la dernière prise', 'Réarmer les trappes quelques nuits', 'Vous attrapez les jeunes devenus adultes'],
                ],
              },
            },
            "Pour enlever une souris morte, mettez des gants, vaporisez-la de désinfectant et attendez 10 minutes. Placez-la dans deux sacs fermés, puis dans une poubelle à couvercle. Une trappe déjà utilisée attire mieux les souris, alors gardez-la.",
          ],
        },
        {
          heading: 'Bouchez les trous pour de bon',
          blocks: [
            {
              steps: [
                "Passez un crayon le long des tuyaux, des plinthes et du bas des portes. S'il entre, une souris entre aussi.",
                "Tassez de la laine d'acier dans le trou, puis couvrez-la de calfeutrant ou de plâtre.",
                "Pour une ouverture plus large, vissez une plaque de métal ou mettez du ciment.",
                'Posez un coupe-froid en métal sous les portes qui donnent dehors.',
              ],
            },
            "La mousse isolante, le plastique, le caoutchouc et le bois ne servent à rien ici, car les souris les rongent. La page [extermination de souris](pest/mice) montre les accès les plus fréquents dans un plex.",
          ],
        },
        {
          heading: 'Si vous êtes locataire',
          blocks: [
            "Écrivez au propriétaire avant de dépenser, parce que c'est à lui de faire venir l'exterminateur. La Ville de Montréal demande d'ailleurs aux locataires de ne pas traiter eux-mêmes. Le modèle d'avis de notre guide pour [signaler des rats](guide/report-rats) convient aussi pour des souris.",
            "Les souris passent d'un logement à l'autre par les murs. Demandez aux voisins s'ils en voient et dites-le dans votre avis. Traiter un seul logement ne suffit pas toujours.",
          ],
        },
        {
          heading: 'Ce qui empire le problème',
          blocks: [
            {
              list: [
                "Le poison acheté en ligne. Montréal [interdit aux citoyens](https://montreal.ca/sujets/utilisation-des-pesticides) les produits qui contiennent du brodifacoum, de la bromadiolone ou un autre des poisons sur sa liste. Une souris empoisonnée peut aussi mourir dans un mur et sentir pendant des jours, parfois des semaines.",
                "Un appât permis, mais posé sans station. Il doit être solide, homologué par Santé Canada et enfermé dans sa station.",
                "Les pièges collants. Une souris prise vivante urine de peur, et le CDC américain les déconseille pour cette raison.",
                "La nourriture du chat laissée au sol la nuit.",
                "Boucher les trous avec de la mousse et arrêter là.",
              ],
            },
          ],
        },
        {
          heading: 'Quand nous appeler',
          blocks: [
            {
              list: [
                'Vous en attrapez encore après deux ou trois semaines.',
                "Vous en voyez plusieurs, ou dans plus d'une pièce.",
                "Vous entendez gratter dans un mur et vous ne trouvez pas l'accès.",
                "Les trappes ne sont pas possibles à cause de jeunes enfants ou d'animaux.",
              ],
            },
            "On inspecte gratuitement et on bouche les accès. Le [prix](prices) dépend entre autres de la taille du logement et du nombre d'ouvertures à fermer. [Demandez une soumission](quote) ou appelez-nous au 514 582-4400.",
          ],
        },
      ],
      faqs: [
        {
          question: "Est-ce que les souris partent d'elles-mêmes au printemps?",
          answer: "Rarement. Dans une maison où elles ont de quoi manger, elles se reproduisent toute l'année. Une femelle peut avoir de 5 à 10 portées de 5 ou 6 petits par année.",
        },
        {
          question: "Est-ce qu'un chat suffit pour chasser les souris?",
          answer: "Pas souvent. Un chat en attrape quelques-unes, mais les autres restent dans les murs, où il ne peut pas aller. Selon l'Université de Californie, il peut même les rendre plus difficiles à trouver.",
        },
        {
          question: 'Où relâcher une souris attrapée vivante?',
          answer: "Une souris relâchée peut revenir, même d'assez loin. L'Université de Californie parle d'une distance allant jusqu'à 800 m. Une trappe à ressort règle le cas tout de suite et vous évite de manipuler une souris vivante.",
        },
        {
          question: "L'assurance habitation paie-t-elle les dégâts des souris?",
          answer: "En général, non. Selon CAA-Québec, les contrats de base ne couvrent pas les dommages causés par les souris et les rats. Vérifiez le vôtre avant de réparer un fil ou un isolant rongé.",
        },
      ],
    },
    en: {
      title: 'How to get rid of mice in a Montreal home',
      description: 'One trap per metre of wall where you see droppings, steel wool in every hole and a check each morning. A five-week plan, and when to call for help.',
      cardText: 'How many traps to set, where to put them and what to do week by week.',
      heading: 'How do I get rid of mice?',
      summary: 'Set one trap per metre along the walls where you see droppings, with a tiny bit of peanut butter. Check them every morning and seal any hole of 6 mm or more. After a week with nothing caught and no new droppings, they are probably gone.',
      sections: [
        {
          heading: 'Find where they live',
          blocks: [
            'A mouse rarely goes more than 10 m from its nest. Traps in the wrong room will stay empty.',
            {
              steps: [
                'Pull out the stove and the fridge. Open the bottom drawers and the cabinets under the sinks.',
                'Note the rooms with droppings 3 to 6 mm long. If they are much bigger, [you may have rats](pest/rats).',
                'Clean them up [the right way](guide/mouse-or-rat-droppings), without dry sweeping.',
                'Look in the same places the next day. New droppings show you where the traps should go.',
              ],
            },
          ],
        },
        {
          heading: 'Set enough traps',
          blocks: [
            'Two traps are not enough. Health Canada recommends one trap per metre of wall, or 5 to 10 around a hole you can see.',
            {
              steps: [
                'Use mouse-sized snap traps with a wide trigger plate.',
                'Press the baited end against the wall so the trap makes a T with it. Two traps side by side, 3 to 5 cm apart, catch more.',
                'Add a smear of peanut butter. If someone has an allergy, use a bit of cotton ball, which mice take for their nests.',
                'Set the plate so it goes off at the lightest touch.',
                'Put them behind the appliances, under the sink and at the back of cabinets, where children and pets cannot reach.',
              ],
            },
            'If they stay empty after a few days, leave them baited but unset for 3 or 4 days. Then arm them all on the same evening.',
          ],
        },
        {
          heading: 'The five-week plan',
          blocks: [
            {
              table: {
                caption: 'What to do and when',
                head: ['When', 'What to do', 'What it tells you'],
                rows: [
                  ['Day 1', 'Clean up, set the traps, move food into glass or metal', 'Any new dropping will be easy to spot'],
                  ['Days 2 to 7', 'Check every morning, seal the holes you find', 'Each catch shows you a route'],
                  ['Week 2', 'Change the bait, move the empty traps', 'An empty trap is often in the wrong spot'],
                  ['After 7 days with nothing caught and no droppings', 'Leave the traps out until at least day 15', 'The mice are probably gone'],
                  ['2 to 3 weeks after the last catch', 'Arm the traps again for a few nights', 'You catch young mice that have grown up'],
                ],
              },
            },
            'To remove a dead mouse, put on gloves, spray it with disinfectant and wait 10 minutes. Put it in two closed bags, then in a garbage bin with a lid. A used trap attracts mice better, so keep it.',
          ],
        },
        {
          heading: 'Seal the holes for good',
          blocks: [
            {
              steps: [
                'Run a pencil along pipes, baseboards and the bottom of doors. If it fits in a gap, so does a mouse.',
                'Pack steel wool into the hole, then cover it with caulk or plaster.',
                'For a larger opening, screw on a metal plate or use cement.',
                'Put metal weatherstripping under the doors that lead outside.',
              ],
            },
            'Spray foam, plastic, rubber and wood are useless here because mice chew through them. Our [mouse extermination](pest/mice) page shows the usual entry points in a plex.',
          ],
        },
        {
          heading: 'If you rent',
          blocks: [
            'Write to your landlord before you spend money. The City of Montreal tells tenants not to deal with a pest problem themselves, and the landlord has to bring in the exterminator. The notice in our guide to [reporting rats](guide/report-rats) works for mice too.',
            'Mice move between apartments through the walls. Ask your neighbours if they see any and say so in your notice. Treating one apartment is not always enough.',
          ],
        },
        {
          heading: 'What makes it worse',
          blocks: [
            {
              list: [
                'Poison bought online. Montreal [bans residents from using](https://montreal.ca/en/topics/using-pesticides) products with brodifacoum, bromadiolone or any other poison on its list. A poisoned mouse can also die inside a wall and smell for days, sometimes weeks.',
                'A legal bait used without a station. It has to be solid, registered by Health Canada and closed inside its station.',
                'Glue traps. A mouse caught alive urinates out of fear, which is why the US CDC advises against them.',
                'Cat food left on the floor overnight.',
                'Filling the holes with foam and stopping there.',
              ],
            },
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            {
              list: [
                'You are still catching mice after two or three weeks.',
                'You see several, or see them in more than one room.',
                'You hear scratching in a wall and cannot find the way in.',
                'Traps are not possible because of young children or pets.',
              ],
            },
            'We inspect for free and seal the entry points. The [price](prices) depends partly on the size of the home and how many openings there are to close. [Ask for a quote](quote) or call 514 582-4400.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do mice leave on their own in spring?',
          answer: 'Rarely. In a house with enough to eat, they breed all year. One female can have 5 to 10 litters of 5 or 6 pups in a year.',
        },
        {
          question: 'Will a cat get rid of mice?',
          answer: 'Not often. A cat catches a few, but the rest stay inside the walls where it cannot go. According to the University of California, a cat can even make them harder to find.',
        },
        {
          question: 'Where should I release a mouse I caught alive?',
          answer: 'Releasing it may not solve the problem, because a mouse can find its way back. The University of California puts the distance at up to 800 m. A snap trap settles it right away and saves you from handling a live mouse.',
        },
        {
          question: 'Does home insurance cover mouse damage?',
          answer: 'Usually not. CAA-Québec says basic policies do not cover damage caused by mice and rats. Read yours before you repair a chewed wire or torn insulation.',
        },
      ],
    },
  },
};

export default getRidOfMice;
