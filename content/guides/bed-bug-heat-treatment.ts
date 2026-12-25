import type { Guide } from '../types';

const bedBugHeatTreatment: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'bed-bugs',
  related: ['pest/bed-bugs', 'guide/prepare-bed-bug-treatment', 'guide/get-rid-of-bed-bugs', 'guide/bed-bug-eggs', 'guide/who-pays-exterminator'],
  sources: [
    { label: 'Virginia Tech, bed bug heat treatments (2024)', url: 'https://www.pubs.ext.vt.edu/ENTO/ento-583/ento-583.html' },
    { label: 'Kells and Goblirsch, Insects (2011), heat and time needed to kill bed bugs', url: 'https://www.mdpi.com/2075-4450/2/3/412' },
    { label: 'Santé Canada, punaises de lit : comment s\'en débarrasser?', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-debarrasser.html' },
    { label: 'US Environmental Protection Agency, do-it-yourself bed bug control', url: 'https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control' },
    { label: 'University of Kentucky Entomology, bed bugs', url: 'https://entomology.mgcafe.uky.edu/ef636' },
    { label: 'Gouvernement du Québec, prévenir les intoxications au monoxyde de carbone', url: 'https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/prevenir-les-intoxications-au-monoxyde-de-carbone/' },
  ],
  text: {
    fr: {
      title: 'Traitement thermique contre les punaises de lit',
      description: "À quelle température meurent les punaises et leurs œufs, ce que la chaleur atteint mal, quoi sortir des pièces avant et les questions à poser sur le prix.",
      cardText: 'Les températures, les endroits qui chauffent mal, quoi sortir avant et ce qui change le prix.',
      heading: 'Le traitement thermique des punaises de lit : comment ça marche et où ça bloque',
      summary: "On chauffe les pièces jusqu'à ce que les fentes où les punaises se cachent atteignent 50 °C, ce qui tue aussi les œufs. Le travail se fait souvent en une journée. Il ne laisse aucune protection ensuite, et il est courant que quelques punaises survivent. N'essayez pas de le faire vous-même avec une chaufferette.",
      sections: [
        {
          heading: 'La température à atteindre, et pendant combien de temps',
          blocks: [
            {
              table: {
                caption: 'Chaleur nécessaire là où la punaise se cache',
                head: ['Source', 'Stade', 'Température', 'Durée'],
                rows: [
                  ['[Université du Minnesota](https://www.mdpi.com/2075-4450/2/3/412)', 'Adultes', '45 °C', '95 minutes'],
                  ['Même étude', 'Œufs', '45 °C', '7 heures'],
                  ['Même étude', 'Œufs', '48 °C', '72 minutes'],
                  ['Même étude', 'Tous', '50 °C', 'Dès que toutes les cachettes y sont'],
                  ["[EPA](https://www.epa.gov/bedbugs/controlling-bed-bugs-using-integrated-pest-management-ipm), l'agence américaine de l'environnement", 'Tous', '49 °C', '90 minutes'],
                ],
              },
            },
            "Les durées de l'étude du Minnesota sont celles qui tuent 99 % des insectes ou des œufs. L'EPA vise les œufs, le stade le plus résistant.",
            "Des appareils chauffent l'air et des ventilateurs le poussent partout. [Virginia Tech](https://www.pubs.ext.vt.edu/ENTO/ento-583/ento-583.html) rapporte que beaucoup de techniciens montent l'air à environ 57 °C et le gardent là de quatre à cinq heures. L'air se réchauffe bien avant le bas des murs, alors le thermomètre au milieu de la pièce ne dit pas grand-chose. Il faut mesurer dans les coins, et parfois chauffer plus longtemps.",
          ],
        },
        {
          heading: 'Ce que la chaleur atteint, et les endroits qui chauffent mal',
          blocks: [
            "Tout ce qui reste dans la pièce chauffe avec elle : matelas, divan, livres, vêtements dans les tiroirs ouverts. Un logement encombré n'empêche pas le traitement, mais il faut déplacer les choses pendant que ça chauffe. Virginia Tech rapporte que certains endroits ne deviennent jamais assez chauds pendant le traitement si le technicien ne les surveille pas. Voici ceux à surveiller :",
            {
              list: [
                'le joint entre le mur et le plancher, et le dessous des plinthes',
                "le plancher d'une garde-robe ou d'un placard",
                'le mur et le plancher derrière des boîtes ou des sacs de vêtements',
                "l'espace au-dessus d'un plafond suspendu, où les punaises peuvent fuir",
                "une pièce éloignée de l'appareil de chauffage",
              ],
            },
          ],
        },
        {
          heading: 'Les limites à connaître avant de choisir',
          blocks: [
            "Une fois la pièce refroidie, plus rien n'agit. Une punaise ramenée dans une valise le mois suivant peut s'installer.",
            "Les voisins comptent aussi. La [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) avertit qu'une infestation peut s'étendre aux logements de chaque côté, au-dessus et en dessous. Si le vôtre est le seul à être chauffé, elles peuvent revenir d'à côté.",
            "Il est très courant de trouver quelques survivantes après un traitement thermique. Virginia Tech recommande donc une visite de contrôle dans la semaine. Ne rangez pas vos intercepteurs.",
          ],
        },
        {
          heading: 'Quoi sortir des pièces avant',
          blocks: [
            {
              list: [
                'Les animaux, poissons compris, et les plantes',
                'Les aérosols et les briquets, qui peuvent prendre feu ou éclater',
                'Les médicaments',
                'Les bougies, le rouge à lèvres et tout ce qui fond',
                'Les fruits et légumes qui ne sont pas au frigo',
                'Les instruments à cordes, les photos et les souvenirs de famille',
              ],
            },
            "Débranchez les appareils électroniques. Pour la télé, les avis divergent : l'Université du Kentucky dit qu'elle peut rester, Virginia Tech parle de la sortir ou de l'envelopper. Suivez la consigne du technicien. Demandez-lui aussi quoi faire si votre logement a des gicleurs.",
            "Examinez chaque objet avant qu'il quitte la pièce, sinon vous risquez de sortir des punaises avec lui. Et ne faites pas un grand ménage la veille. Déplacer beaucoup de choses juste avant peut disperser les punaises. Notre liste de préparation vaut pour l'insecticide, qui demande beaucoup plus de travail.",
          ],
        },
        {
          heading: 'Chaleur ou insecticide',
          blocks: [
            {
              table: {
                caption: 'Ce que ça change pour vous',
                head: ['À comparer', 'Chaleur', 'Insecticide'],
                rows: [
                  ['Les visites', 'Souvent une journée, puis un contrôle', 'Une visite, et une deuxième au besoin'],
                  ['Le linge', 'Il peut rester dans la pièce', 'Sécheuse, puis sacs fermés'],
                  ['Le retour chez vous', 'Quand le technicien vous le dit', 'De 6 à 24 heures plus tard, [selon la personne](guide/prepare-bed-bug-treatment)'],
                  ['Les œufs', 'Ils meurent si leur cachette atteint 50 °C', 'Ils survivent à [plusieurs produits](guide/bed-bug-eggs)'],
                  ['Une punaise qui revient', "Rien ne l'arrête", 'Certains produits agissent encore un certain temps'],
                  ['Le coût', 'Peut être plus élevé', 'Peut être plus bas'],
                ],
              },
            },
            "Les deux peuvent se compléter. Virginia Tech conseille d'appliquer un produit après la chaleur, aux endroits difficiles à chauffer. Les délais de retour de l'insecticide s'appliquent alors aussi.",
            "On recommande la chaleur, un insecticide ou les deux après avoir inspecté le logement. Le nombre de pièces touchées, vos objets et l'accès aux logements voisins pèsent dans le choix. La page sur les [punaises de lit](pest/bed-bugs) explique la suite.",
          ],
        },
        {
          heading: 'Ce qui fait varier le prix',
          blocks: [
            "Selon Virginia Tech, le prix d'un traitement thermique dépend de la taille du logement et du nombre de techniciens qu'il faut pour installer et surveiller les appareils. L'Université du Kentucky ajoute qu'il peut coûter plus cher qu'un traitement fait surtout à l'insecticide. On vous donne un prix après l'inspection gratuite, avant de commencer. Si vous êtes locataire, lisez d'abord [qui paie l'exterminateur](guide/who-pays-exterminator).",
            "Peu importe l'entreprise, posez ces questions avant d'accepter :",
            {
              list: [
                'Où allez-vous mesurer la température, et à quelle fréquence?',
                'Est-ce que je recevrai les températures relevées?',
                'Votre appareil est-il électrique ou au propane, et où sera-t-il installé?',
                'Appliquez-vous un produit ensuite aux endroits mal chauffés?',
                'Quand revenez-vous vérifier?',
                'Qui inspecte les logements voisins?',
              ],
            },
          ],
        },
        {
          heading: "Chaufferette, propane et risque d'incendie",
          blocks: [
            "L'[EPA](https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control) dit de ne pas monter la température chez soi avec le thermostat, une chaufferette au propane ou un foyer. Ça ne fonctionne pas et c'est dangereux. Une chaufferette au propane allumée à l'intérieur dégage aussi du [monoxyde de carbone](https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/prevenir-les-intoxications-au-monoxyde-de-carbone/). Selon Santé Canada, les traitements thermiques devraient être confiés à des professionnels.",
            "Un traitement fait par une entreprise demande aussi de la surveillance. En juillet 2011, à Edmonton, l'appareil au propane d'un exterminateur a mis le feu à un immeuble du centre-ville et [six personnes ont été blessées](https://globalnews.ca/news/126990/heater-used-to-exterminate-bed-bugs-ruled-as-cause-for-royal-scot-apartment-fire/), dont deux enfants. L'entreprise a [plaidé coupable et reçu une amende de 10 000 $](https://www.firefightingincanada.com/bedbug-company-fined-in-edmonton-condo-fire-13117/).",
            "Chez vous, servez-vous de la sécheuse, 30 minutes au cycle le plus chaud. Les autres réglages sont dans le guide pour [se débarrasser des punaises de lit](guide/get-rid-of-bed-bugs).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Faut-il quitter le logement pendant un traitement thermique?',
          answer: "Oui, avec vos animaux. L'air reste autour de 50 °C ou plus pendant des heures. Prenez le moins de choses possible, parce qu'un sac ou un manteau peut transporter des punaises.",
        },
        {
          question: 'La chaleur abîme-t-elle les meubles et les appareils électroniques?',
          answer: "En général, non, si la température est bien contrôlée et si vous avez sorti ce qui fond ou éclate. L'Université du Kentucky décrit un air chauffé graduellement, entre 49 et 54 °C, avec des capteurs pour ne pas endommager les biens. Montrez au technicien les objets anciens ou fragiles.",
        },
        {
          question: 'Peut-on ouvrir les fenêtres en janvier pour geler les punaises?',
          answer: "Non. Santé Canada parle de quatre jours constants à -19 °C, et même là, certaines peuvent survivre. L'intérieur d'un mur ou d'un matelas n'arrive pas facilement à cette température, alors que vos tuyaux peuvent geler.",
        },
        {
          question: "J'ai vu une punaise vivante après la chaleur. Est-ce raté?",
          answer: "Pas forcément. Elle a pu survivre dans un coin mal chauffé ou arriver d'ailleurs. Attrapez-la, notez l'endroit et la date, et appelez l'entreprise tout de suite, pendant que la garantie est en cours.",
        },
      ],
    },
    en: {
      title: 'Bed bug heat treatment: temperature, limits, cost',
      description: 'What temperature kills bed bugs and their eggs, the spots heat struggles to reach, what to take out of the rooms first, and what affects the cost.',
      cardText: 'The temperatures, the spots that are hard to heat, what to take out first and what changes the price.',
      heading: 'Bed bug heat treatment: how it works and where it falls short',
      summary: 'The rooms are heated until the cracks where bed bugs hide reach 50 °C, which also kills the eggs. It can often be done in a day. It leaves no protection afterward, and it is common for a few bugs to survive. Do not try it yourself with a space heater.',
      sections: [
        {
          heading: 'How hot it has to get, and for how long',
          blocks: [
            {
              table: {
                caption: 'Heat needed in the spot where the bug is hiding',
                head: ['Source', 'Stage', 'Temperature', 'Time'],
                rows: [
                  ['[University of Minnesota](https://www.mdpi.com/2075-4450/2/3/412)', 'Adults', '45 °C', '95 minutes'],
                  ['Same study', 'Eggs', '45 °C', '7 hours'],
                  ['Same study', 'Eggs', '48 °C', '72 minutes'],
                  ['Same study', 'All', '50 °C', 'As soon as every hiding spot gets there'],
                  ['[US Environmental Protection Agency](https://www.epa.gov/bedbugs/controlling-bed-bugs-using-integrated-pest-management-ipm) (EPA)', 'All', '49 °C', '90 minutes'],
                ],
              },
            },
            'The times in the Minnesota study are the ones that kill 99% of the insects or eggs. The EPA figure is aimed at the eggs, the hardest stage to kill.',
            'Heaters warm the air and fans push it around the home. [Virginia Tech](https://www.pubs.ext.vt.edu/ENTO/ento-583/ento-583.html) reports that many technicians bring the air to about 57 °C and hold it there for four to five hours. The air heats up long before the bottom of the walls does, so a thermometer in the middle of the room tells you very little. Someone has to measure in the corners, and some jobs need more time.',
          ],
        },
        {
          heading: 'What heat reaches, and the spots that are hard to heat',
          blocks: [
            'Whatever stays in the room heats up with it: the mattress, the couch, books, clothes in open drawers. Clutter does not rule out heat, but things have to be moved around during the treatment. Virginia Tech reports that some spots never get hot enough during a treatment unless the technician keeps checking them. These are the ones to watch:',
            {
              list: [
                'the joint between wall and floor, and under the baseboards',
                'the floor of a closet',
                'the wall and floor behind boxes or bags of clothes',
                'the space above a drop ceiling, where bed bugs can escape the heat',
                'a room far from the heater',
              ],
            },
          ],
        },
        {
          heading: 'The limits to know before you choose',
          blocks: [
            'Once the room cools down, nothing is left to kill bed bugs. One that comes home in your suitcase the next month can settle in.',
            'The neighbours matter too. [Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French) warns that an infestation can spread to the units on each side, above and below. If yours is the only one heated, they can come back from next door.',
            'It is very common to find a few survivors after a heat treatment, so Virginia Tech recommends a follow-up inspection within a week. Leave your interceptors under the bed.',
          ],
        },
        {
          heading: 'What to take out of the rooms first',
          blocks: [
            {
              list: [
                'Pets, fish included, and houseplants',
                'Aerosol cans and lighters, which can catch fire or burst',
                'Medication',
                'Candles, lipstick and anything else that melts',
                'Fruit and vegetables that are not in the fridge',
                'Stringed instruments, photos and family heirlooms',
              ],
            },
            'Unplug your electronics. On televisions, the sources disagree: the University of Kentucky says they can usually stay, while Virginia Tech mentions removing or wrapping them. Go with what the technician tells you. If your unit has sprinklers, ask about those too.',
            'Check each item before it leaves the room, or you may carry bed bugs out with it. Skip the big cleanup the night before. Moving a lot of things right before treatment can scatter the bugs. Our preparation checklist is for insecticide, which takes a lot more work on your part.',
          ],
        },
        {
          heading: 'Heat or insecticide',
          blocks: [
            {
              table: {
                caption: 'What it changes for you',
                head: ['What to compare', 'Heat', 'Insecticide'],
                rows: [
                  ['Visits', 'Often one day, then a check', 'One visit, and a second if needed'],
                  ['Laundry', 'It can stay in the room', 'Dryer, then sealed bags'],
                  ['Going back in', 'When the technician tells you', '6 to 24 hours later, [depending on the person](guide/prepare-bed-bug-treatment)'],
                  ['Eggs', 'They die if their hiding spot reaches 50 °C', 'They survive [several products](guide/bed-bug-eggs)'],
                  ['A bug that comes back', 'Nothing stops it', 'Some products keep working for a while'],
                  ['Cost', 'Can be higher', 'Can be lower'],
                ],
              },
            },
            'The two can work together. Virginia Tech suggests applying a product after the heat, in the places that were hard to warm up. The insecticide waiting times then apply as well.',
            'We recommend heat, an insecticide or both once we have inspected your home. The number of rooms, what you own and access to the neighbouring units all affect the choice. The [bed bug page](pest/bed-bugs) explains what happens next.',
          ],
        },
        {
          heading: 'What affects the cost',
          blocks: [
            'Virginia Tech says the price of a heat treatment depends on the size of the home and on how many technicians it takes to set up and watch the equipment. The University of Kentucky adds that it may cost more than a treatment that relies mostly on insecticide. We give you a price after the free inspection, before any work starts. If you rent, read [who pays the exterminator](guide/who-pays-exterminator) first.',
            'Whichever company you call, ask these questions before you say yes:',
            {
              list: [
                'Where will you measure the temperature, and how often?',
                'Will I get a copy of the readings?',
                'Is your heater electric or propane, and where will it sit?',
                'Do you apply a product afterward in the spots that were hard to heat?',
                'When do you come back to check?',
                'Who inspects the units next door?',
              ],
            },
          ],
        },
        {
          heading: 'Space heaters, propane and the fire risk',
          blocks: [
            'The [EPA](https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control) says not to raise the temperature at home with a thermostat, a propane space heater or a fireplace. It does not work, and it is dangerous. Running a propane heater indoors also gives off [carbon monoxide](https://www.quebec.ca/en/health/advice-and-prevention/health-and-environment/preventing-carbon-monoxide-poisoning). Health Canada says heat treatments should be left to professionals.',
            "A treatment done by a company has to be watched closely too. In July 2011, an exterminator's propane heater set fire to a building in downtown Edmonton and [six people were hurt](https://globalnews.ca/news/126990/heater-used-to-exterminate-bed-bugs-ruled-as-cause-for-royal-scot-apartment-fire/), two of them children. The company [pleaded guilty and was fined $10,000](https://www.firefightingincanada.com/bedbug-company-fined-in-edmonton-condo-fire-13117/).",
            'At home, use the dryer, 30 minutes on the hottest cycle. The other settings are in our guide on how to [get rid of bed bugs](guide/get-rid-of-bed-bugs).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do I have to leave during a bed bug heat treatment?',
          answer: 'Yes, and so do your pets. The air stays around 50 °C or higher for hours. Take as little as you can with you, because a bag or a coat can carry bed bugs out.',
        },
        {
          question: 'Will the heat damage my furniture or electronics?',
          answer: 'Usually not, if the temperature is well controlled and you took out what melts or bursts. The University of Kentucky describes raising the air gradually to between 49 and 54 °C, with sensors, so that belongings are not damaged. Point out anything old or fragile to the technician.',
        },
        {
          question: 'Can I open the windows in January and freeze them instead?',
          answer: 'No. Health Canada talks about four days of constant cold at -19 °C, and even that may not kill them all. The inside of a wall or mattress does not easily get that cold, but your pipes can freeze.',
        },
        {
          question: 'I saw a live bed bug after the heat. Did it fail?',
          answer: 'Not necessarily. It may have survived in a corner that did not heat up enough, or come from somewhere else. Catch it, write down the place and date, and call the company right away, while the warranty is still running.',
        },
      ],
    },
  },
};

export default bedBugHeatTreatment;
