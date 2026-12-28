import type { Guide } from '../types';

const wholeBuilding: Guide = {
  published: '2026-12-27',
  updated: '2026-12-27',
  photo: 'cockroaches',
  related: ['business/property-managers', 'guide/landlord-pests', 'guide/pests-from-neighbours', 'guide/condo-pests', 'guide/prepare-cockroach-treatment'],
  sources: [
    { label: 'Journal of Economic Entomology, gestion des coquerelles dans deux ensembles de logements, 2009 (résumé, en anglais)', url: 'https://doi.org/10.1603/029.102.0428' },
    { label: 'Journal of Economic Entomology, coquerelles dans une tour de 188 logements, 2019 (résumé, en anglais)', url: 'https://doi.org/10.1093/jee/toz128' },
    { label: "Pest Management Science, programme contre les punaises à l'échelle d'un ensemble, 2016 (résumé, en anglais)", url: 'https://doi.org/10.1002/ps.3982' },
    { label: 'Journal of Medical Entomology, punaises de lit dans 2 372 logements, 2016 (résumé, en anglais)', url: 'https://doi.org/10.1093/jme/tjw018' },
    { label: 'Université Rutgers, coquerelle germanique (en anglais)', url: 'https://extension.rutgers.edu/fs1322' },
    { label: 'Santé publique de Montréal, guide sur les punaises de lit (2025)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
    { label: 'Ville de Montréal, règlement 03-096 sur la salubrité des logements, codifié au 1er septembre 2026', url: 'https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96' },
  ],
  text: {
    fr: {
      title: "Coquerelles ou punaises : traiter l'immeuble au complet",
      description: "Coquerelles ou punaises de lit dans plusieurs logements? Des pièges partout, les voisins regroupés, l'ordre des travaux, un avis et un tableau à copier.",
      cardText: "Inspecter chaque logement, regrouper, traiter, suivre et savoir quand c'est fini.",
      heading: "Traiter l'immeuble au complet contre les coquerelles ou les punaises de lit",
      summary: "Inspectez tous les logements, mais traitez surtout ceux qui sont touchés et leurs voisins, ensemble et le même jour. Si vous traitez seulement ceux qui se plaignent, il en reste d'infestés à côté. Revenez jusqu'à ce que les pièges restent vides.",
      sections: [
        {
          heading: 'Pourquoi un logement à la fois ne suffit pas',
          blocks: [
            "Les plaintes ne montrent qu'une partie du problème. Les chiffres qui suivent viennent d'immeubles à logements aux États-Unis.",
            {
              list: [
                "Dans un ensemble de logements abordables du New Jersey, le [gestionnaire ignorait 71 % des logements](https://doi.org/10.1002/ps.3982) où l'on a trouvé des punaises à la première inspection. En un an, la part des logements infestés est passée de 15 % à 2,2 %.",
                "Dans [43 immeubles](https://doi.org/10.1093/jme/tjw018) de quatre villes du New Jersey, 49 % des infestations de punaises étaient chez des locataires qui ne le savaient pas.",
                "Dans une tour de 188 logements à Paterson, au New Jersey, les [coquerelles se concentraient dans des logements voisins](https://doi.org/10.1093/jee/toz128).",
                "Dans deux ensembles de Gary, en Indiana, un [programme contre les coquerelles](https://doi.org/10.1603/029.102.0428) a réduit de 74 % le nombre de logements touchés en 12 mois. Le manque d'entretien et de collaboration a nui aux résultats.",
              ],
            },
          ],
        },
        {
          heading: 'Inspecter chaque logement',
          blocks: [
            "Posez les pièges partout la même semaine, espaces communs compris, hors de portée des enfants et des animaux. Écrivez le numéro du logement sur chacun. Il faut entrer deux fois, pour les poser puis pour les lire : annoncez les deux dates.",
            {
              table: {
                caption: 'Quoi poser dans chaque logement',
                head: ['Parasite', 'Quoi poser', 'Où', 'Quand lire'],
                rows: [
                  ['Coquerelles', '6 pièges collants, comme à Gary', "Près de la cuisinière et du frigo, sous l'évier, derrière la toilette", 'Le lendemain'],
                  ['Punaises de lit', 'Intercepteurs et inspection visuelle', 'Sous les pattes des lits et des divans', 'Après environ deux semaines'],
                ],
              },
            },
            "À Paterson, les pièges près de la cuisinière et du frigo ont pris le plus de coquerelles. Pour les punaises, les intercepteurs ont détecté 89 % des infestations, et un examen visuel rapide 72 %. Faites les deux.",
          ],
        },
        {
          heading: 'Regrouper les logements voisins',
          blocks: [
            "Sur un plan, marquez chaque logement : positif, négatif ou pas encore vu. Un logement positif entraîne ceux d'à côté, du dessus, du dessous et d'en face. Quand deux groupes se touchent, réunissez-les.",
            {
              table: {
                caption: "Exemple inventé : numéros impairs d'un côté du corridor, pairs de l'autre",
                head: ['Groupe', 'Positifs', 'À inspecter de nouveau ou à traiter avec eux', 'Jour'],
                rows: [
                  ['A', '203 et 303', '103, 403, 201, 205, 301, 305 et, en face, 204 et 304', 'Lundi'],
                  ['B', '511', '411, 611, 509, 513 et, en face, 512', 'Mardi'],
                  ['Communs', 'Buanderie du sous-sol', 'Local à déchets, casiers, corridors', 'Lundi'],
                ],
              },
            },
          ],
        },
        {
          heading: "L'ordre des travaux",
          blocks: [
            {
              steps: [
                "Envoyez l'avis général, puis l'avis d'accès de chaque logement.",
                'Inspectez les logements et les espaces communs, et remplissez le plan.',
                'Faites réparer les fuites et boucher les trous et les fissures, comme le recommande la [santé publique de Montréal](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/coquerelles-blattes) contre les coquerelles.',
                'Donnez la date du traitement et les consignes de préparation, pour les [coquerelles](guide/prepare-cockroach-treatment) ou les [punaises](guide/prepare-bed-bug-treatment).',
                'Traitez un groupe au complet le même jour, et les espaces communs dans la même période. On a déjà traité de 60 à 100 logements en une seule journée.',
                'Reprenez les logements manqués avant la fin de la semaine.',
                'Revenez pour les contrôles, avec de nouveaux pièges.',
              ],
            },
            "Pour un prix, demandez une [estimation](commercialQuote). La page [pour les gestionnaires immobiliers](business/property-managers) décrit notre travail.",
          ],
        },
        {
          heading: "L'avis à tout l'immeuble",
          blocks: [
            "Le délai, les heures, les règles de Montréal et un modèle d'avis d'accès sont dans le [guide du propriétaire](guide/landlord-pests).",
            {
              letter: "AVIS À TOUS LES LOCATAIRES\n[Adresse de l'immeuble]\n[Date]\n\nDes [coquerelles ou punaises de lit] ont été trouvées dans l'immeuble. Tous les logements seront inspectés, même ceux où personne n'a rien vu.\n\nPose des pièges à votre étage : [date], entre [heure] et [heure].\nLecture des pièges : [date], entre [heure] et [heure].\nSi votre logement doit être traité, vous recevrez la date et les consignes à part.\n\nD'ici là, n'utilisez aucun insecticide et ne déplacez pas de meubles vers un autre logement ou le corridor.\n\nMême un logement propre peut en avoir. Si vous en avez vu, dites-le à [nom].\nBesoin d'aide pour vous préparer, ou absent ce jour-là? Appelez [nom] au [téléphone].\n\n[Signature]",
            },
          ],
        },
        {
          heading: 'Les logements qui ne sont pas prêts',
          blocks: [
            {
              list: [
                "Si l'avis d'accès a été donné, entrez quand même et demandez à l'exterminateur ce qui peut se faire. Pour un gel contre les coquerelles, il suffit souvent de vider sous l'évier et les tiroirs près de la cuisinière.",
                "Demandez ce qui bloque : l'horaire, la maladie, la langue, le manque de sacs. Fournissez des sacs, de l'aide ou des consignes traduites.",
                "À Montréal, appelez le 311. La Ville et l'Office d'habitation peuvent [aider des ménages vulnérables](guide/help-to-pay) qui n'ont personne autour d'eux.",
                "Donnez une nouvelle date en quelques jours et inscrivez « pas traité » dans le tableau.",
                "Si l'accès est refusé, suivez les étapes du [guide du propriétaire](guide/landlord-pests).",
              ],
            },
          ],
        },
        {
          heading: 'Les suivis, et quand fermer le dossier',
          blocks: [
            {
              table: {
                caption: 'Repères pour les contrôles',
                head: ['Parasite', 'Contrôles', "C'est fini quand"],
                rows: [
                  ['Coquerelles', 'Toutes les 2 à 4 semaines ([Université Rutgers](https://extension.rutgers.edu/fs1322))', "On n'en voit et n'en attrape aucune pendant au moins un mois"],
                  ['Punaises de lit', "Tous les 14 jours ([santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf), pour les résidences d'aînés)", 'Trois contrôles de suite sans punaise, intercepteurs compris'],
                ],
              },
            },
            "Après une extermination de punaises de lit à Montréal, l'exterminateur doit faire un contrôle sur place entre le 15e et le 30e jour ([règlement 03-096](https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96), article 25.0.2). Un contrôle au 14e jour arrive donc trop tôt.",
            "Contrôlez aussi les voisins négatifs, et gardez ensuite une inspection périodique. Dans l'ensemble du New Jersey, 14 autres logements infestés ont été trouvés pendant l'année de suivi.",
            {
              table: {
                caption: 'Tableau de suivi, une ligne par logement (exemple inventé)',
                head: ['Logement', 'Inspection', 'Préparé', 'Traitement', 'Contrôles'],
                rows: [
                  ['203', '3 mai, 14 coquerelles', 'Oui', '10 mai', '24 mai : 3. 14 juin : 0'],
                  ['205', '3 mai, 0', 'Sans objet', 'Aucun', '24 mai : 0'],
                  ['303', '3 mai, 6 coquerelles', 'Non, sacs remis', 'Reporté au 13 mai', '27 mai : 1'],
                ],
              },
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Faut-il traiter tous les logements, même les négatifs?',
          answer: "Pas toujours. Il faut les inspecter tous. L'exterminateur décide ensuite, selon les pièges, s'il traite les voisins négatifs ou s'il les contrôle de plus près.",
        },
        {
          question: 'Peut-on étaler les travaux sur plusieurs jours?',
          answer: "Oui, un grand immeuble peut se faire par blocs. Gardez ensemble les logements qui se touchent, pour que les insectes n'aient pas un voisin non traité où aller.",
        },
        {
          question: 'Les bombes insecticides des locataires nuisent-elles au programme?',
          answer: "Oui. Elles peuvent pousser les insectes chez les voisins, et l'étiquette des modèles encore homologués interdit de les vider dans une habitation. Voyez le guide sur les [bombes insecticides](guide/bug-bombs).",
        },
      ],
    },
    en: {
      title: 'Cockroaches or bed bugs: treat the whole building',
      description: 'Cockroaches or bed bugs in several units? Traps in every unit, neighbours grouped, the order of work, a notice to tenants and a tracking table to copy.',
      cardText: 'Survey every unit, group them, treat, follow up and know when it is over.',
      heading: 'Treating a whole building for cockroaches or bed bugs',
      summary: 'Inspect every unit, but focus treatment on the infested ones and their neighbours, together and on the same day. If you treat only the units that complain, infested ones stay next door. Keep going back until the traps stay empty.',
      sections: [
        {
          heading: 'Why one unit at a time fails',
          blocks: [
            'Complaints show only part of the problem. The figures below come from apartment buildings in the United States.',
            {
              list: [
                'In an affordable housing community in New Jersey, the [manager did not know about 71% of the units](https://doi.org/10.1002/ps.3982) where the first inspection found bed bugs. In a year, the share of infested units went from 15% to 2.2%.',
                'In [43 buildings](https://doi.org/10.1093/jme/tjw018) in four New Jersey cities, 49% of bed bug infestations were in homes where the residents did not know.',
                'In a 188-unit high-rise in Paterson, New Jersey, [cockroaches clustered in neighbouring units](https://doi.org/10.1093/jee/toz128).',
                'In two complexes in Gary, Indiana, a [cockroach program](https://doi.org/10.1603/029.102.0428) cut the number of infested units by 74% in 12 months. Poor maintenance and weak cooperation held back the results.',
              ],
            },
          ],
        },
        {
          heading: 'Survey every unit',
          blocks: [
            'Set the traps everywhere in the same week, common areas included, out of reach of children and pets. Write the unit number on each one. You need to go in twice, once to set them and once to read them, so announce both dates.',
            {
              table: {
                caption: 'What to set in each unit',
                head: ['Pest', 'What to set', 'Where', 'When to read'],
                rows: [
                  ['Cockroaches', '6 sticky traps, as in Gary', 'By the stove and fridge, under the sink, behind the toilet', 'The next day'],
                  ['Bed bugs', 'Interceptors and a visual inspection', 'Under bed and sofa legs', 'After about two weeks'],
                ],
              },
            },
            'In Paterson, traps by the stove and fridge caught the most cockroaches. For bed bugs, interceptors detected 89% of infestations and a brief visual check 72%. Do both.',
          ],
        },
        {
          heading: 'Group neighbouring units',
          blocks: [
            'On a floor plan, mark every unit: positive, negative or not seen yet. A positive unit brings in the ones beside it, above, below and across the hall. When two groups touch, merge them.',
            {
              table: {
                caption: 'Made-up example: odd numbers on one side of the hall, even on the other',
                head: ['Group', 'Positive', 'Recheck or treat with them', 'Day'],
                rows: [
                  ['A', '203 and 303', '103, 403, 201, 205, 301, 305 and, across the hall, 204 and 304', 'Monday'],
                  ['B', '511', '411, 611, 509, 513 and, across the hall, 512', 'Tuesday'],
                  ['Common', 'Basement laundry room', 'Garbage room, lockers, hallways', 'Monday'],
                ],
              },
            },
          ],
        },
        {
          heading: 'The order of work',
          blocks: [
            {
              steps: [
                "Send the general notice, then each unit's access notice.",
                'Inspect the units and common areas, and fill in the plan.',
                'Get leaks repaired and holes and cracks sealed, as [Montreal public health](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/coquerelles-blattes) (in French) recommends against cockroaches.',
                'Give the treatment date and the preparation instructions, for [cockroaches](guide/prepare-cockroach-treatment) or [bed bugs](guide/prepare-bed-bug-treatment).',
                'Treat a whole group on the same day, and the common areas in the same period. We have treated 60 to 100 units in a single day.',
                'Catch up on missed units before the week ends.',
                'Go back for follow-ups, with fresh traps.',
              ],
            },
            'For a price, ask for an [estimate](commercialQuote). The page [for property managers](business/property-managers) describes our work.',
          ],
        },
        {
          heading: 'The notice to the whole building',
          blocks: [
            'Notice periods, hours, the Montreal rules and an access notice to copy are in the [landlord guide](guide/landlord-pests).',
            {
              letter: 'NOTICE TO ALL TENANTS\n[Building address]\n[Date]\n\n[Cockroaches or bed bugs] have been found in the building. Every unit will be inspected, including those where nobody has seen anything.\n\nTraps set on your floor: [date], between [time] and [time].\nTraps read: [date], between [time] and [time].\nIf your unit needs treatment, you will get the date and instructions separately.\n\nUntil then, do not use any insecticide and do not move furniture to another unit or into the hallway.\n\nEven a clean home can have them. If you have seen any, tell [name].\nNeed help getting ready, or away that day? Call [name] at [phone].\n\n[Signature]',
            },
          ],
        },
        {
          heading: 'Units that are not ready',
          blocks: [
            {
              list: [
                'If the access notice was given, go in anyway and ask the exterminator what can still be done. For cockroach gel bait, emptying under the sink and the drawers near the stove is often enough.',
                'Ask what is in the way: work hours, illness, language, no bags. Provide bags, help or translated instructions.',
                'In Montreal, call 311. The City and the housing office can [help vulnerable households](guide/help-to-pay) that have nobody around them.',
                'Set a new date within days and write "not treated" in the table.',
                'If access is refused, follow the steps in the [landlord guide](guide/landlord-pests).',
              ],
            },
          ],
        },
        {
          heading: 'Follow-ups, and when to close the file',
          blocks: [
            {
              table: {
                caption: 'Benchmarks for the checks',
                head: ['Pest', 'Checks', 'It is over when'],
                rows: [
                  ['Cockroaches', 'Every 2 to 4 weeks ([Rutgers University](https://extension.rutgers.edu/fs1322))', 'None are seen or trapped for at least a month'],
                  ['Bed bugs', "Every 14 days ([Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf), for seniors' residences, in French)", 'Three checks in a row find no bed bug, interceptors included'],
                ],
              },
            },
            'After a bed bug treatment in Montreal, the exterminator must do an on-site check between day 15 and day 30 ([by-law 03-096](https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96), in French, section 25.0.2). A check on day 14 is too early to count.',
            'Check the negative neighbours too, and keep a periodic inspection afterwards. In the New Jersey community, 14 more infested units were found during the year of follow-up.',
            {
              table: {
                caption: 'Tracking table, one line per unit (made-up example)',
                head: ['Unit', 'Inspection', 'Ready', 'Treatment', 'Checks'],
                rows: [
                  ['203', 'May 3, 14 cockroaches', 'Yes', 'May 10', 'May 24: 3. June 14: 0'],
                  ['205', 'May 3, 0', 'Not needed', 'None', 'May 24: 0'],
                  ['303', 'May 3, 6 cockroaches', 'No, bags given', 'Moved to May 13', 'May 27: 1'],
                ],
              },
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Do we have to treat every unit, even the negative ones?',
          answer: 'Not always. You do need to inspect them all. The exterminator then decides from the traps whether to treat the negative neighbours or check them more closely.',
        },
        {
          question: 'Can the work be spread over several days?',
          answer: 'Yes, a large building can be done in blocks. Keep units that touch each other together, so insects have no untreated neighbour to move into.',
        },
        {
          question: "Do tenants' bug bombs get in the way?",
          answer: 'Yes. They can push insects into the neighbouring units, and the labels of the ones still registered forbid setting them off in a dwelling. See our guide to [bug bombs](guide/bug-bombs).',
        },
      ],
    },
  },
};

export default wholeBuilding;
