import type { Guide } from '../types';

const pestsFromNeighbours: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'cockroaches',
  related: ['guide/who-pays-exterminator', 'pest/cockroaches', 'pest/bed-bugs', 'guide/condo-pests', 'guide/seal-out-mice', 'guide/whole-building'],
  sources: [
    { label: "Ville de Montréal, demander une inspection dans un logement", url: 'https://montreal.ca/demander-une-inspection-dans-un-logement' },
    { label: "Ville de Montréal, inspection d'un logement locatif : à quoi s'attendre", url: 'https://montreal.ca/articles/inspection-dun-logement-locatif-quoi-sattendre-98463' },
    { label: 'Tribunal administratif du logement, insalubrité', url: 'https://www.tal.gouv.qc.ca/fr/le-logement/insalubrite' },
    { label: 'Santé publique de Montréal, coquerelles', url: 'https://santepubliquemontreal.ca/conseils-et-prevention/conseils/coquerelles-blattes' },
    { label: 'Université Purdue, étude sur les déplacements de la coquerelle germanique', url: 'https://docs.lib.purdue.edu/dissertations/AAI8423418/' },
    { label: 'Université Rutgers, étude sur les déplacements des punaises de lit (2015)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4564232/' },
  ],
  text: {
    fr: {
      title: 'Coquerelles ou punaises qui viennent du voisin : que faire?',
      description: "Boucher autour des tuyaux, poser des pièges, écrire au propriétaire : quoi faire quand le logement voisin est infesté, et ce que la Ville peut exiger.",
      cardText: "Comment elles passent d'un logement à l'autre, quoi boucher et qui peut obliger le propriétaire à agir.",
      heading: 'Le logement voisin est infesté : protéger le vôtre et faire bouger le propriétaire',
      summary: "Les coquerelles et les punaises de lit passent d'un logement à l'autre par les tuyaux, les murs et le corridor. Bouchez les ouvertures de votre côté, posez des pièges et écrivez au propriétaire en demandant qu'on inspecte tous les logements voisins. À Montréal, la Ville peut intervenir s'il ne fait rien.",
      sections: [
        {
          heading: "Comment elles passent d'un logement à l'autre",
          blocks: [
            "Des chercheurs de l'[Université Purdue](https://docs.lib.purdue.edu/dissertations/AAI8423418/) ont marqué des coquerelles germaniques dans des immeubles. Parmi celles qui entraient dans un logement, 75 sur 100 venaient d'un logement voisin relié à la même plomberie. Votre cuisine et celle d'à côté partagent souvent un mur et des tuyaux, et c'est là qu'il faut regarder en premier.",
            "Les punaises de lit voyagent aussi. Dans une [étude de l'Université Rutgers](https://pmc.ncbi.nlm.nih.gov/articles/PMC4564232/), des punaises marquées ont été retrouvées chez les voisins de cinq logements infestés sur six.",
            {
              table: {
                caption: 'Ce qui change selon l\'insecte',
                head: ['Point', 'Coquerelles', 'Punaises de lit'],
                rows: [
                  ['Passages', 'Tuyaux, murs communs, conduits, corridor', 'Fentes des murs et des planchers, fils, tuyaux, corridor'],
                  ['Premier endroit à vérifier', "Sous l'évier, à côté de la cuisinière", 'Le lit et le divan'],
                  ['Piège', 'Piège collant', 'Intercepteur sous chaque patte de lit'],
                  ['À éviter', "L'aérosol, qui nuit à l'appât", "L'insecticide, qui peut les disperser"],
                ],
              },
            },
            "Il est difficile de prouver qui les a eues en premier. Pour les punaises de lit, la [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) signale que le logement d'à côté peut être la source même si son infestation n'est pas importante. Pour les rongeurs, voyez plutôt notre guide sur les [souris dans les murs](guide/mice-in-walls).",
          ],
        },
        {
          heading: 'Quoi boucher de votre côté',
          blocks: [
            "Le calfeutrage ralentit le passage et ne règle pas une infestation. Avant de percer ou de remplir quoi que ce soit de permanent, demandez l'accord du propriétaire.",
            {
              list: [
                "Autour des tuyaux, sous l'évier et derrière la toilette, l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef614) suggère du scellant, de la mousse ou un treillis de cuivre.",
                "L'[EPA](https://www.epa.gov/bedbugs/protecting-your-home-bed-bugs), l'agence américaine de l'environnement, conseille aussi de sceller les fentes des plinthes et le tour des prises et des luminaires. Coupez le courant avant d'enlever une plaque.",
                "Sous la porte du corridor, posez un bas de porte. La [santé publique de Montréal](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/coquerelles-blattes) recommande aux propriétaires d'en poser pour limiter le va-et-vient des coquerelles.",
                "Sur une bouche d'aération, il faut un grillage à mailles fines. Parlez-en au propriétaire, parce que le conduit peut desservir plusieurs logements.",
              ],
            },
          ],
        },
        {
          heading: 'Quoi surveiller, et où',
          blocks: [
            "Des pièges datés vous donnent une preuve et montrent si ça empire. Pour les coquerelles, l'[Université Rutgers](https://extension.rutgers.edu/fs1322) les place dans l'armoire sous l'évier, à côté de la cuisinière, près du frigo et derrière la toilette. Gardez-les hors de portée des enfants et des animaux.",
            {
              steps: [
                "Écrivez la date et l'endroit sur chaque piège.",
                "Prenez une photo chaque semaine, même s'il est vide.",
                "Comparez le mur mitoyen avec les autres murs. Si les prises sont presque toutes du même côté, dites-le au propriétaire.",
                "Pour les punaises, vérifiez les intercepteurs et les coutures du matelas la même journée.",
              ],
            },
          ],
        },
        {
          heading: 'Écrire au propriétaire',
          blocks: [
            "N'attendez pas d'en voir beaucoup. Votre avis devrait dire ce que vous avez trouvé, où et quand, avec les photos. Notre guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) contient un modèle à copier et les délais à respecter.",
            "Ajoutez une demande précise : faire inspecter les logements de chaque côté, au-dessus et au-dessous, puis traiter en même temps ceux qui sont touchés. La santé publique de Montréal compte les logements voisins traités à un autre moment parmi les causes d'échec contre les punaises. Écrivez « le logement voisin » sans accuser personne, puisque vous ne savez pas où ça a commencé.",
            "En copropriété, c'est au syndicat qu'il faut écrire, et notre guide sur les [parasites dans un condo](guide/condo-pests) explique le partage.",
          ],
        },
        {
          heading: 'Qui peut obliger qui à agir',
          blocks: [
            {
              table: {
                caption: 'Vos recours à Montréal',
                head: ['Qui', 'Ce qu\'il peut faire', 'Ce qu\'il vous faut'],
                rows: [
                  ['Le propriétaire', "Faire venir l'exterminateur dans tous les logements touchés", 'Un avis écrit'],
                  ['La Ville, au 311', 'Inspecter, exiger des corrections, donner une amende ou faire les travaux et envoyer la facture au propriétaire', "Une copie de l'avis resté sans réponse"],
                  ['Le Tribunal administratif du logement', 'Ordonner des travaux, baisser le loyer, accorder des dommages ou mettre fin au bail', "La preuve de l'avis, idéalement par courrier recommandé"],
                ],
              },
            },
            "Pour des rongeurs, des insectes ou des punaises de lit, l'amende pour une première infraction va de 675 $ à 2 700 $ pour un particulier et de 1 350 $ à 5 400 $ pour une entreprise (article 66 du [règlement 03-096](https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96)). L'inspecteur peut aussi demander aux autres locataires s'ils ont vu des insectes.",
            "Vous pouvez vous adresser au [Tribunal](https://www.tal.gouv.qc.ca/fr/le-logement/insalubrite) en même temps qu'à la Ville ou plus tard, selon la [page de la Ville sur les inspections](https://montreal.ca/demander-une-inspection-dans-un-logement). Si vous avez besoin d'aide pour écrire la lettre, le 211 vous dirigera vers un organisme.",
            "Continuez de payer votre loyer pendant ce temps. Après [trois semaines de retard](https://www.tal.gouv.qc.ca/fr/etre-locataire/paiement-du-loyer), le propriétaire peut demander la fin du bail et votre expulsion. C'est au Tribunal de décider d'une baisse de loyer.",
          ],
        },
      ],
      faqs: [
        {
          question: "Et si le voisin refuse de laisser entrer l'exterminateur?",
          answer: "C'est au propriétaire de s'en occuper. Le [Tribunal](https://www.tal.gouv.qc.ca/fr/resumes-decisions-troubles-de-voisinage) a déjà mis fin au bail de locataires qui nuisaient à l'extermination, en décembre 2019 et en janvier 2021. Dans les deux cas, il y avait aussi d'autres problèmes de comportement. Notez les dates des visites refusées si vous les connaissez.",
        },
        {
          question: 'Devrais-je en parler au voisin?',
          answer: "Oui, si vous êtes à l'aise de le faire. Un centre américain d'information sur les pesticides, le [NPIC](https://npic.orst.edu/pest/bedbug/index.html), suggère aux locataires d'en parler entre eux et avec le propriétaire pour traiter ensemble. Le voisin ne sait peut-être pas qu'il en a.",
        },
        {
          question: "Je n'ai rien vu chez moi. Faut-il traiter quand même?",
          answer: "Commencez par une inspection. Pour les punaises, [Virginia Tech](https://vtechworks.lib.vt.edu/server/api/core/bitstreams/cb6b60e9-2ad8-4a75-b2b6-da57ce6e8a08/content) conseille de vérifier les logements voisins toutes les deux semaines pendant quatre semaines. Si on ne trouve rien, gardez les pièges en place et continuez de regarder. Notre [inspection](quote) est gratuite.",
        },
        {
          question: 'Est-ce que ça arrive parce que mon logement est sale?',
          answer: "Non. L'Université du Kentucky rappelle que même une maison propre peut être infestée. Le ménage aide quand même contre les coquerelles, parce qu'elles trouvent moins à manger et vont plus facilement vers l'appât.",
        },
      ],
    },
    en: {
      title: "Pests coming from a neighbour's apartment: what to do",
      description: 'Seal around pipes, set traps, write to your landlord: what to do when the unit next door is infested, and what the City can make the owner do.',
      cardText: 'How they get from one unit to the next, what to seal and who can make a landlord act.',
      heading: 'The unit next door is infested: protect yours and get the landlord moving',
      summary: 'Cockroaches and bed bugs move between apartments through pipes, walls and hallways. Seal the openings on your side, set traps and write to your landlord to ask for an inspection of every neighbouring unit. In Montreal, the City can step in if nothing gets done.',
      sections: [
        {
          heading: 'How they get from one unit to the next',
          blocks: [
            '[Purdue University](https://docs.lib.purdue.edu/dissertations/AAI8423418/) researchers marked German cockroaches in apartment buildings. Of those moving into a unit, 75 out of 100 came from a neighbouring one that shared the same plumbing. Your kitchen and the one next door often share a wall and pipes, so look there first.',
            'Bed bugs travel too. In a [Rutgers University study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4564232/), marked bed bugs turned up in the units next to five out of six infested apartments.',
            {
              table: {
                caption: 'What changes with the insect',
                head: ['Detail', 'Cockroaches', 'Bed bugs'],
                rows: [
                  ['Ways in', 'Pipes, shared walls, ducts, hallway', 'Cracks in walls and floors, wires, pipes, hallway'],
                  ['First place to check', 'Under the sink, beside the stove', 'The bed and the couch'],
                  ['Trap', 'Sticky trap', 'Interceptor under each bed leg'],
                  ['Avoid', 'Spray cans, which spoil the bait', 'Insecticide, which can scatter them'],
                ],
              },
            },
            'It is hard to prove who had them first. For bed bugs, [Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French) notes that the unit next door can be the source even if its infestation is not a large one. For rodents, read our guide to [mice in the walls](guide/mice-in-walls) instead.',
          ],
        },
        {
          heading: 'What to seal on your side',
          blocks: [
            'Sealing slows them down, but it will not end an infestation. Get your landlord to agree before you drill or fill anything permanently.',
            {
              list: [
                'Around pipes, under the sink and behind the toilet, the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef614) suggests caulk, foam or copper mesh.',
                'The U.S. [EPA](https://www.epa.gov/bedbugs/protecting-your-home-bed-bugs) also advises sealing gaps along baseboards and around outlets and light fixtures. Turn the power off before you remove a cover plate.',
                'Put a door sweep on the door to the hallway. [Montreal public health](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/coquerelles-blattes) (in French) recommends this to landlords to limit cockroach traffic.',
                'An air vent needs fine mesh. Talk to your landlord about that one, because the duct may serve several units.',
              ],
            },
          ],
        },
        {
          heading: 'What to watch, and where',
          blocks: [
            'Dated traps give you proof and show whether things are getting worse. For cockroaches, [Rutgers University](https://extension.rutgers.edu/fs1322) puts them in the cabinet under the sink, beside the stove, near the fridge and behind the toilet. Keep them out of reach of children and pets.',
            {
              steps: [
                'Write the date and location on each trap.',
                'Take a photo every week, even if the trap is empty.',
                'Compare the shared wall with the others. If nearly all the catches are on one side, tell your landlord.',
                'For bed bugs, check the interceptors and the mattress seams on the same day.',
              ],
            },
          ],
        },
        {
          heading: 'Write to your landlord',
          blocks: [
            "Don't wait until you see a lot of them. Your notice should say what you found, where and when, with the photos. Our guide on [who pays for the exterminator](guide/who-pays-exterminator) has a letter you can copy and the deadlines that apply.",
            'Add a specific request: have the units on each side, above and below inspected, then treat all the affected ones at the same time. Montreal public health lists neighbouring units treated at different times among the reasons bed bug treatments fail. Write "the neighbouring unit" and leave blame out of it, since you do not know where it started.',
            'In a condo you write to the syndicate, and our guide to [pests in a condo](guide/condo-pests) explains who handles what.',
          ],
        },
        {
          heading: 'Who can make whom act',
          blocks: [
            {
              table: {
                caption: 'Your options in Montreal',
                head: ['Who', 'What they can do', 'What you need'],
                rows: [
                  ['The landlord', 'Bring an exterminator into every affected unit', 'A written notice'],
                  ['The City, at 311', 'Inspect, require corrections, issue a fine, or do the work and bill the owner', 'A copy of the notice that went unanswered'],
                  ['The rental board (Tribunal administratif du logement)', 'Order work, lower the rent, award damages or end the lease', 'Proof of the notice, ideally by registered mail'],
                ],
              },
            },
            'For rodents, insects or bed bugs, the fine for a first offence is $675 to $2,700 for an individual and $1,350 to $5,400 for a company (article 66 of [by-law 03-096](https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96), in French). The inspector may also ask other tenants whether they have seen insects.',
            'You can apply to the [rental board](https://www.tal.gouv.qc.ca/en/the-dwelling/unsanitary-conditions) when you contact the City or later, according to the [City page on inspections](https://montreal.ca/en/request-dwelling-inspection). If you need help with the letter, 211 will refer you to an organization.',
            'Keep paying your rent in the meantime. Once you are [more than three weeks late](https://www.tal.gouv.qc.ca/en/being-a-lessee/paying-the-rent), the landlord can ask to end the lease and have you evicted. A rent reduction is up to the rental board.',
          ],
        },
      ],
      faqs: [
        {
          question: "What if the neighbour won't let the exterminator in?",
          answer: 'That is for the landlord to deal with. The [rental board](https://www.tal.gouv.qc.ca/en/summary-decisions-neighbourhood-disturbances) ended the leases of tenants who got in the way of pest treatment in December 2019 and January 2021. Both cases involved other behaviour problems as well. Keep a note of the refused visits if you know the dates.',
        },
        {
          question: 'Should I talk to my neighbour about it?',
          answer: 'Yes, if you are comfortable doing so. [NPIC](https://npic.orst.edu/pest/bedbug/index.html), a U.S. pesticide information centre, suggests that tenants talk to each other and to the landlord so everyone treats together. Your neighbour may not know they have them.',
        },
        {
          question: "I haven't seen anything in my unit. Should it be treated anyway?",
          answer: 'Start with an inspection. For bed bugs, [Virginia Tech](https://vtechworks.lib.vt.edu/server/api/core/bitstreams/cb6b60e9-2ad8-4a75-b2b6-da57ce6e8a08/content) advises checking neighbouring units every two weeks for four weeks. If nothing turns up, leave the traps in place and keep looking. Our [inspection](quote) is free.',
        },
        {
          question: 'Is this happening because my place is dirty?',
          answer: 'No. The University of Kentucky points out that even clean homes can become infested. Cleaning still helps against cockroaches, because they find less to eat and go to the bait more readily.',
        },
      ],
    },
  },
};

export default pestsFromNeighbours;
