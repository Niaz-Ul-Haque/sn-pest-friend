import type { Guide } from '../types';

const pestsAtWork: Guide = {
  published: '2026-12-27',
  updated: '2026-12-27',
  photo: 'cockroaches',
  related: ['commercial', 'pest/cockroaches', 'pest/mice', 'pest/bed-bugs', 'guide/pest-log'],
  sources: [
    { label: 'CNESST, droits et obligations en santé et sécurité du travail, présentation (PDF)', url: 'https://www.cnesst.gouv.qc.ca/sites/default/files/documents/jsst-2025_droits-et-obligations.pdf' },
    { label: 'CNESST, Règlement sur la santé et la sécurité du travail, ancienne copie (PDF)', url: 'https://risquesdelesions.cnesst.gouv.qc.ca/SiteCollectionDocuments/www.csst.qc.ca/portail/fr/multimedias/RSST.pdf' },
    { label: "CNESST, situations justifiant le dépôt d'une plainte", url: 'https://www.cnesst.gouv.qc.ca/fr/service-clientele/plaintes-recours/situations-justifiant-depot-dune-plainte' },
    { label: 'CNESST, différend avec votre employeur en matière de santé et de sécurité', url: 'https://www.cnesst.gouv.qc.ca/fr/service-clientele/plaintes-recours/plaintes-recours-en-sante-securite-travail/differend-avec-votre-employeur-en-matiere-sante' },
    { label: 'Centre canadien d\'hygiène et de sécurité au travail, punaises de lit au travail', url: 'https://www.cchst.ca/oshanswers/biol_hazards/bed_bugs.html' },
    { label: 'Gouvernement du Canada, industries sous réglementation fédérale', url: 'https://www.canada.ca/fr/services/emplois/milieu-travail/milieux-reglementation-federale.html' },
  ],
  text: {
    fr: {
      title: 'Coquerelles ou souris au travail au Québec : quoi faire',
      description: "Coquerelles, souris ou punaises de lit au travail : ce que l'employeur doit faire, ce que dit la loi, un signalement à copier et le numéro de la CNESST.",
      cardText: 'Ce que dit la loi, comment les signaler par écrit et qui appeler.',
      heading: 'Coquerelles, souris ou punaises de lit au travail : vos droits et quoi faire',
      summary: "Signalez les coquerelles, les souris ou les punaises de lit par écrit à votre employeur, avec l'endroit, l'heure et une photo. La loi l'oblige à protéger votre santé et à voir à la tenue des lieux de travail. Si rien ne bouge, appelez un inspecteur de garde de la CNESST au 1 844 838-0808, option 1.",
      sections: [
        {
          heading: 'Ce que disent la loi et le règlement',
          blocks: [
            {
              table: {
                caption: 'Résumé de la Loi sur la santé et la sécurité du travail (LSST) et de son règlement (RSST)',
                head: ['Article', "Ce qu'il prévoit"],
                rows: [
                  ['LSST, art. 9', 'Vous avez droit à des conditions de travail qui respectent votre santé, votre sécurité et votre intégrité physique et psychique.'],
                  ['LSST, art. 51', "L'employeur doit prendre les mesures nécessaires pour protéger votre santé, votre sécurité et votre intégrité physique et psychique."],
                  ['LSST, art. 51, par. 4', "Il doit voir à la tenue des lieux, fournir des installations sanitaires et faire en sorte que les repas pris au travail le soient dans de bonnes conditions d'hygiène."],
                  ['LSST, art. 51, par. 8', "Il doit s'assurer qu'aucun contaminant et aucune matière dangereuse ne nuit à la santé ou à la sécurité des personnes sur place."],
                  ['RSST, art. 165', 'Les toilettes doivent être entretenues de façon à éliminer la vermine, les rongeurs et les insectes.'],
                  ['RSST, art. 153', "La salle à manger mise à la disposition du personnel doit être nettoyée après les repas, désinfectée chaque jour et munie de poubelles couvertes. L'article ne vise pas les bureaux."],
                  ['RSST, art. 156', 'Les vestiaires et les autres installations communes doivent rester propres et être nettoyés chaque jour.'],
                ],
              },
            },
            "L'article 49 de la LSST demande aussi aux travailleurs d'aider à repérer et à éliminer les risques d'accident et de maladie au travail. Un signalement écrit est une bonne façon de le faire.",
            "Ce tableau résume les textes sans les citer. La partie sur la LSST vient d'une [présentation de la CNESST de 2025](https://www.cnesst.gouv.qc.ca/sites/default/files/documents/jsst-2025_droits-et-obligations.pdf). La partie sur le RSST vient d'une [ancienne copie du règlement](https://risquesdelesions.cnesst.gouv.qc.ca/SiteCollectionDocuments/www.csst.qc.ca/portail/fr/multimedias/RSST.pdf) sur le site de la CNESST. Avant de citer un article à votre employeur, lisez la version à jour sur LégisQuébec. Cette page donne de l'information générale et ne remplace pas un avis juridique.",
          ],
        },
        {
          heading: 'Comment le signaler',
          blocks: [
            {
              steps: [
                "Notez la date, l'heure et l'endroit. Prenez une photo.",
                "Ne vaporisez rien. Si c'est un insecte, gardez-en un dans un contenant fermé. Ne touchez ni aux souris ni aux crottes à mains nues.",
                "Avisez votre supérieur par écrit et gardez une copie.",
                "S'il y en a, avisez aussi le comité de santé et de sécurité, le représentant en santé et en sécurité ou votre syndicat.",
                "Notez ce qui est fait, et à quelle date.",
              ],
            },
            {
              letter: "Objet : présence de [coquerelles / souris / punaises de lit] au travail\n\nBonjour [nom],\n\nLe [date] à [heure], j'ai vu [ce que vous avez vu] à [endroit exact]. [J'ai joint une photo.] [D'autres collègues en ont vu le (date).]\n\nJe vous le signale pour que les lieux soient inspectés et traités. Pouvez-vous me dire d'ici le [date] ce qui est prévu, à quel moment et quelles précautions prendre?\n\nMerci,\n[nom, poste, date]",
            },
          ],
        },
        {
          heading: "Ce que l'employeur devrait faire cette semaine",
          blocks: [
            {
              checklist: [
                "Répondre par écrit et dire qui s'en occupe.",
                "Faire inspecter les lieux par une entreprise titulaire d'un permis C5.",
                'Ranger la nourriture laissée à découvert, vider les poubelles et fermer les contenants.',
                "Faire nettoyer la salle à manger, les toilettes et les vestiaires, et faire réparer les fuites d'eau.",
                "Prévoir le traitement en l'absence du personnel et lui dire quand il peut revenir.",
                "Dire à l'équipe ce qui a été trouvé et ce qu'elle doit faire.",
                'Tenir un registre des signalements et des visites.',
                "Fixer une date pour vérifier que c'est réglé.",
              ],
            },
            "Cette liste est notre conseil. Pour le registre, copiez notre [modèle](guide/pest-log). Si l'employeur loue ses locaux, il doit aviser le propriétaire le plus vite possible : le gouvernement du Québec le demande au [locataire d'un immeuble ou d'un établissement](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire). Notre page pour les [entreprises](commercial) décrit ce qu'on fait sur place.",
          ],
        },
        {
          heading: 'Si rien ne se passe',
          blocks: [
            "Un travailleur peut porter plainte ou signaler un danger en appelant un [inspecteur de garde de la CNESST au 1 844 838-0808, option 1](https://www.cnesst.gouv.qc.ca/fr/service-clientele/plaintes-recours/situations-justifiant-depot-dune-plainte). Un citoyen peut le faire aussi. La démarche est volontaire et confidentielle. La CNESST évalue le risque et vérifie si des mesures sont en place pour le réduire.",
            "Dans un restaurant ou un commerce d'alimentation, la Ville de Montréal reçoit aussi les [plaintes sur un établissement alimentaire](https://montreal.ca/porter-plainte-contre-un-etablissement-alimentaire).",
            "Si vous subissez un congédiement, une suspension, un déplacement ou une autre sanction pour avoir exercé un droit prévu par la loi, vous avez [30 jours pour porter plainte à la CNESST](https://www.cnesst.gouv.qc.ca/fr/service-clientele/plaintes-recours/plaintes-recours-en-sante-securite-travail/differend-avec-votre-employeur-en-matiere-sante). Si vous êtes syndiqué, vous pouvez choisir la procédure de grief à la place.",
          ],
        },
        {
          heading: 'Des punaises de lit au travail',
          blocks: [
            "Les punaises de lit voyagent dans les sacs et sur les vêtements. Le [Centre canadien d'hygiène et de sécurité au travail](https://www.cchst.ca/oshanswers/biol_hazards/bed_bugs.html) donne ces conseils quand il y en a au travail :",
            {
              list: [
                'Rangez vos effets à part, dans votre propre bac de plastique.',
                "S'il y a un risque d'infestation, mettez vos vêtements et vos chaussures de travail en arrivant et enlevez-les avant de partir.",
                "Surveillez les salles de repos, les aires d'entreposage et les meubles rembourrés.",
                "Lavez les vêtements infestés à l'eau chaude et séchez-les à la température la plus élevée.",
                'Passez les petits articles non lavables à la sécheuse, à air chaud, pendant au moins 30 minutes.',
              ],
            },
            "Aux employeurs, le même organisme propose une procédure de signalement, un registre des infestations, de l'information au personnel, des contenants étanches pour les effets et le recours à une firme autorisée. Si vous en trouvez chez vous, apprenez à les [reconnaître](pest/bed-bugs) avant de traiter.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Puis-je refuser de travailler?',
          answer: "Vous pouvez [refuser une tâche](https://www.cnesst.gouv.qc.ca/fr/conditions-travail/horaire-travail/droit-refus/droit-refuser-faire-une-tache) si vous croyez qu'elle représente un danger pour vous ou pour d'autres. Avisez tout de suite votre supérieur, dites-lui pourquoi et restez sur place, disponible pour d'autres tâches. Si vous ne trouvez pas de solution avec l'employeur, un inspecteur de la CNESST peut décider si le refus est justifié. Le refus n'est pas permis s'il met d'autres personnes en danger immédiat ou si les conditions sont normales pour ce genre de travail. Voir une coquerelle ne prouve pas qu'il y a un danger, alors on vous conseille d'appeler la CNESST avant de refuser.",
        },
        {
          question: "Je travaille dans une banque ou pour une compagnie aérienne. Est-ce que la CNESST s'en occupe?",
          answer: "Non. Les banques, le transport aérien, les télécommunications et la radiodiffusion, entre autres, relèvent du [Code canadien du travail](https://www.canada.ca/fr/services/emplois/milieu-travail/milieux-reglementation-federale.html). Adressez-vous au Programme du travail du gouvernement fédéral.",
        },
        {
          question: "Comment savoir qu'un pesticide sera appliqué au travail?",
          answer: "Demandez à votre employeur de vous prévenir par écrit, avec le nom et le numéro d'homologation du produit, les endroits traités et l'heure du retour. L'article 51 de la LSST oblige l'employeur à s'assurer qu'une matière dangereuse ne nuit pas aux personnes sur place. Pour les punaises de lit, le Centre canadien d'hygiène et de sécurité au travail recommande de traiter quand les employés sont absents.",
        },
        {
          question: 'Des souris dans un bureau, est-ce assez grave pour le signaler?',
          answer: "Oui. Les souris contaminent les surfaces et la nourriture avec leurs crottes et leur urine. Signalez-les, et ne balayez pas les crottes à sec. Le guide explique [comment les nettoyer](guide/mouse-or-rat-droppings).",
        },
      ],
    },
    en: {
      title: 'Cockroaches or mice at work in Quebec: what to do',
      description: 'Cockroaches, mice or bed bugs at work: what the employer must do, what the law says, a report you can copy and the CNESST phone number.',
      cardText: 'What the law says, how to report them in writing and who to call.',
      heading: 'Cockroaches, mice or bed bugs at work: your rights and what to do',
      summary: 'Report the cockroaches, mice or bed bugs to your employer in writing, with the place, the time and a photo. The law requires your employer to protect your health and look after the upkeep of the workplace. If nothing happens, call a CNESST inspector at 1 844 838-0808, option 1.',
      sections: [
        {
          heading: 'What the act and the regulation say',
          blocks: [
            {
              table: {
                caption: 'Summary of the Act respecting occupational health and safety (LSST) and its regulation (RSST)',
                head: ['Section', 'What it provides'],
                rows: [
                  ['LSST, s. 9', 'You have a right to working conditions that respect your health, your safety and your physical and psychological integrity.'],
                  ['LSST, s. 51', 'Your employer must take the steps needed to protect your health, your safety and your physical and psychological integrity.'],
                  ['LSST, s. 51, par. 4', 'The employer must look after the upkeep of the workplace, provide sanitary facilities and see that meals taken at work are eaten in hygienic conditions.'],
                  ['LSST, s. 51, par. 8', 'The employer must make sure that no contaminant or dangerous substance harms the health or safety of anyone on site.'],
                  ['RSST, s. 165', 'Toilet rooms must be maintained in a way that eliminates vermin, rodents and insects.'],
                  ['RSST, s. 153', 'The dining room provided for staff must be cleaned after meals, disinfected every day and equipped with covered garbage bins. The section does not apply to offices.'],
                  ['RSST, s. 156', 'Changing rooms and other common facilities must be kept hygienic and cleaned every day.'],
                ],
              },
            },
            'Section 49 of the LSST also asks workers to help identify and eliminate the risks of accidents and illness at work. A written report is a good way to do that.',
            'This table sums up the texts and does not quote them. The LSST part comes from a [2025 CNESST presentation](https://www.cnesst.gouv.qc.ca/sites/default/files/documents/jsst-2025_droits-et-obligations.pdf). The RSST part comes from an [old copy of the regulation](https://risquesdelesions.cnesst.gouv.qc.ca/SiteCollectionDocuments/www.csst.qc.ca/portail/fr/multimedias/RSST.pdf) on the CNESST site (both in French). Before you cite a section to your employer, read the current version on LégisQuébec. This page gives general information and does not replace legal advice.',
          ],
        },
        {
          heading: 'How to report it',
          blocks: [
            {
              steps: [
                'Note the date, time and place. Take a photo.',
                'Do not spray anything. If it is an insect, keep one in a closed container. Do not touch mice or droppings with bare hands.',
                'Tell your supervisor in writing and keep a copy.',
                'If there is one, also tell the health and safety committee, the health and safety representative or your union.',
                'Note what is done, and on what date.',
              ],
            },
            {
              letter: 'Subject: [cockroaches / mice / bed bugs] at work\n\nHello [name],\n\nOn [date] at [time], I saw [what you saw] at [exact place]. [I have attached a photo.] [Other colleagues saw some on (date).]\n\nI am reporting it so the premises can be inspected and treated. Could you tell me by [date] what is planned, when, and what precautions to take?\n\nThank you,\n[name, position, date]',
            },
          ],
        },
        {
          heading: 'What the employer should do this week',
          blocks: [
            {
              checklist: [
                'Answer in writing and say who is handling it.',
                'Have the premises inspected by a company that holds a C5 permit.',
                'Put away food left out, empty the garbage and close containers.',
                'Have the lunchroom, toilets and changing rooms cleaned, and have water leaks repaired.',
                'Schedule the treatment while staff are away and tell them when they can come back.',
                'Tell the team what was found and what they need to do.',
                'Keep a log of reports and visits.',
                'Set a date to check that it is solved.',
              ],
            },
            'This list is our advice. For the log, copy our [template](guide/pest-log). An employer who rents the space must tell the owner as soon as possible: the Quebec government asks this of the [tenant of a building or an establishment](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company). Our page for [businesses](commercial) describes what we do on site.',
          ],
        },
        {
          heading: 'If nothing happens',
          blocks: [
            'A worker can file a complaint or report a hazard by calling a [CNESST inspector on call at 1 844 838-0808, option 1](https://www.cnesst.gouv.qc.ca/en/client-services/complaints-recourses/situations-where-there-are-grounds-filing). A member of the public can do so too. The process is voluntary and confidential. The CNESST assesses the risk and looks at whether measures are in place to reduce it.',
            'In a restaurant or food shop, the City of Montreal also takes [complaints about food establishments](https://montreal.ca/en/file-complaint-against-food-facility).',
            'If you are dismissed, suspended, transferred or otherwise penalized for exercising a right under the law, you have [30 days to file a complaint with the CNESST](https://www.cnesst.gouv.qc.ca/en/client-services/complaints-recourses/occupational-health-and-safety-complaints-and/dispute-your-employer-regarding-occupational). If you are unionized, you can choose the grievance procedure instead.',
          ],
        },
        {
          heading: 'Bed bugs at work',
          blocks: [
            'Bed bugs travel in bags and on clothing. The [Canadian Centre for Occupational Health and Safety](https://www.ccohs.ca/oshanswers/biol_hazards/bed_bugs.html) gives this advice when a workplace has them:',
            {
              list: [
                'Keep your belongings apart, in your own plastic bin.',
                'Where there is a risk of infestation, change into work clothes and shoes when you arrive and take them off before you leave.',
                'Watch break rooms, storage areas and upholstered furniture.',
                'Wash infested clothes in hot water and dry them on the hottest setting.',
                'Put small items that cannot be washed through a hot dryer for at least 30 minutes.',
              ],
            },
            'For employers, the same centre suggests a reporting procedure, a record of infestations, information for staff, sealable containers for belongings and a licensed company. If you find some at home, learn to [recognize them](pest/bed-bugs) before you treat.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can I refuse to work?',
          answer: 'You can [refuse a task](https://www.cnesst.gouv.qc.ca/en/working-conditions/work-schedule-and-termination-employment/work-schedule/right-refuse-work/right-refuse-perform-task) if you believe it is a danger to you or to others. Tell your supervisor right away, explain why and stay on site, available for other tasks. If you cannot find a solution with your employer, a CNESST inspector can decide whether the refusal is justified. You cannot refuse if that puts other people in immediate danger or if the conditions are normal for that kind of work. Seeing a cockroach does not prove there is a danger, so we suggest calling the CNESST before you refuse.',
        },
        {
          question: 'I work for a bank or an airline. Does the CNESST handle it?',
          answer: "No. Banks, air transport, telecommunications and broadcasting, among others, fall under the [Canada Labour Code](https://www.canada.ca/en/services/jobs/workplace/federally-regulated-industries.html). Contact the federal government's Labour Program.",
        },
        {
          question: 'How do I find out that a pesticide will be applied at work?',
          answer: 'Ask your employer to tell you in writing, with the product name and registration number, the areas treated and the time you can return. Section 51 of the LSST requires the employer to make sure that a dangerous substance does not harm people on site. For bed bugs, the Canadian Centre for Occupational Health and Safety recommends treating while employees are away.',
        },
        {
          question: 'Are mice in an office serious enough to report?',
          answer: 'Yes. Mice contaminate surfaces and food with their droppings and urine. Report them, and do not dry sweep the droppings. The guide explains [how to clean them up](guide/mouse-or-rat-droppings).',
        },
      ],
    },
  },
};

export default pestsAtWork;
