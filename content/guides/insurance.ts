import type { Guide } from '../types';

const insurance: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'squirrels',
  related: ['guide/who-pays-exterminator', 'guide/get-rid-of-mice', 'guide/squirrels-in-attic', 'guide/get-rid-of-carpenter-ants', 'guide/condo-pests'],
  sources: [
    { label: "Bureau d'assurance du Canada, types d'assurance habitation", url: 'https://bac.ibc.ca/principes-de-base-de-l-assurance/assurance-habitation/types-d-assurance-habitation' },
    { label: 'CAA-Québec, 5 dommages jamais couverts par les assureurs', url: 'https://www.caaquebec.com/fr/conseils/assurer-une-propriete/5-dommages-jamais-couverts-par-les-assureurs-les-connaissez-vous' },
    { label: 'Desjardins, modèle de contrat du propriétaire, mars 2025 (PDF)', url: 'https://www.desjardins.com/content/dam/pdf/fr/particuliers/assurances/habitation/Assurance_Habitation_Proprietaire_FR.pdf' },
    { label: "Chambre de l'assurance de dommages, un refus et l'exclusion des animaux (2017)", url: 'https://chad.ca/actualites/2017/12/quand-un-expert-en-sinistre-ninvoque-pas-la-bonne-clause/' },
    { label: "Chambre de l'assurance, assurance habitation", url: 'https://www.chambreassurance.ca/comprendre-lassurance-de-dommages/assurance-habitation' },
    { label: 'Code civil du Québec, à jour au 9 septembre 2026 (PDF, Éditeur officiel du Québec)', url: 'https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf' },
  ],
  text: {
    fr: {
      title: 'Assurance habitation : souris, fourmis, punaises de lit',
      description: "Au Québec, l'assurance habitation exclut en général les dégâts des rongeurs et des insectes. Voyez ce qui peut être payé et quoi demander à l'assureur.",
      cardText: 'Ce qui est exclu, le cas du fil rongé qui prend feu et les questions à poser à votre assureur.',
      heading: "L'assurance habitation paie-t-elle pour les souris, les fourmis ou les punaises de lit?",
      summary: "En général, non. Les dommages causés par les insectes et les rongeurs sont exclus, écureuils compris. Si un fil rongé déclenche un incendie, le feu peut être couvert, parce que c'est un risque assuré. Lisez les exclusions de votre contrat et appelez votre assureur avant de faire réparer.",
      sections: [
        {
          heading: 'Ce que disent les contrats',
          blocks: [
            "Le [Bureau d'assurance du Canada](https://bac.ibc.ca/principes-de-base-de-l-assurance/assurance-habitation/types-d-assurance-habitation) place les dommages causés par des insectes ou des rongeurs dans la liste des exclusions. Certaines polices font une exception pour les vitres.",
            "Un formulaire type du Bureau, cité en 2017 par la [Chambre de l'assurance de dommages](https://chad.ca/actualites/2017/12/quand-un-expert-en-sinistre-ninvoque-pas-la-bonne-clause/), nomme la vermine, les insectes, les oiseaux, les rongeurs, les ratons laveurs et les chauves-souris. On retrouve la même liste dans les modèles de contrat que [Desjardins](https://www.desjardins.com/content/dam/pdf/fr/particuliers/assurances/habitation/Assurance_Habitation_Proprietaire_FR.pdf) publie pour les propriétaires, les locataires et les copropriétaires (version de mars 2025).",
            "L'écureuil est un rongeur, donc il entre dans l'exclusion. La punaise de lit n'est nommée dans aucun de ces textes, mais c'est un insecte.",
            "On a vérifié ces pages le 25 décembre 2026. C'est de l'information générale : seul votre contrat dit ce qui est couvert chez vous.",
          ],
        },
        {
          heading: 'Ce qui peut être couvert quand même',
          blocks: [
            "L'exclusion vise le dégât fait par l'animal. Quand ce dégât provoque un sinistre assuré, la suite peut être payée. [CAA-Québec](https://www.caaquebec.com/fr/conseils/assurer-une-propriete/5-dommages-jamais-couverts-par-les-assureurs-les-connaissez-vous) donne l'exemple d'un écureuil qui ronge un fil électrique et cause un incendie : les dommages du feu seraient couverts.",
            {
              table: {
                caption: 'Quelques cas, selon les textes consultés',
                head: ['Situation', 'En général', 'Pourquoi'],
                rows: [
                  ['Isolant, fils ou boîtes rongés par des souris', 'Exclu', 'Dommage causé par un rongeur'],
                  ["Incendie parti d'un fil rongé", 'Couvert', 'Le feu est un risque assuré'],
                  ['Bois creusé par des fourmis charpentières', 'Exclu', 'Dommage causé par un insecte'],
                  ['Matelas infesté de punaises de lit', 'Probablement exclu', 'Les insectes sont exclus'],
                  ['Vitre cassée par un oiseau', 'Peut être couvert', 'Certaines polices font une exception pour les vitres. Il reste la franchise à payer'],
                  ["Tuyau rongé qui coule", 'À demander', "L'eau qui coule longtemps ou à répétition est exclue"],
                  ["Pluie qui entre par un trou d'écureuil", 'Exclu dans le modèle de Desjardins', "L'eau de pluie qui passe par le toit ou les murs n'y est pas couverte"],
                ],
              },
            },
          ],
        },
        {
          heading: 'Locataire, condo ou maison',
          blocks: [
            "Si vous louez, votre assurance protège vos meubles et vos autres biens. Le bâtiment [relève du propriétaire](https://www.chambreassurance.ca/comprendre-lassurance-de-dommages/assurance-habitation). L'exclusion des insectes et des rongeurs s'applique à vos biens aussi. Pour l'extermination, c'est en général au propriétaire de payer, comme l'explique notre guide [qui paie l'exterminateur](guide/who-pays-exterminator).",
            "En condo, la Chambre de l'assurance dit que les exclusions sont essentiellement les mêmes que pour une maison. Si les souris viennent d'un mur ou d'une conduite commune, écrivez au syndicat. Le guide sur les [parasites en condo](guide/condo-pests) montre par où commencer.",
            "Dans votre maison, vous payez l'exterminateur et les réparations exclues. Pour limiter les dégâts, [bouchez les trous](guide/seal-out-mice) par où les souris entrent.",
          ],
        },
        {
          heading: 'Quoi demander à votre assureur',
          blocks: [
            'Cherchez les mots « vermine », « insectes », « rongeurs » et « animaux » dans votre contrat. Appelez ensuite avec ces questions.',
            {
              checklist: [
                'Quels animaux et quels insectes sont exclus?',
                "Si un fil rongé cause un incendie, est-ce que je suis couvert?",
                "Si un tuyau rongé coule, payez-vous les dégâts d'eau?",
                "Une vitre brisée par un animal est-elle couverte, et avec quelle franchise?",
                'Payez-vous un hébergement si je dois quitter le logement?',
                'Y a-t-il un avenant qui change une de ces réponses?',
                'Pouvez-vous me répondre par écrit, avec le numéro de la clause?',
              ],
            },
            "Pour une question générale, le [Bureau d'assurance du Canada](https://www.bac-quebec.qc.ca/fr/intervenants-en-assurance/assurance-habitation/) a un centre d'information au 514 500-2713 à Montréal et au 1 877 212-6072 ailleurs au Québec.",
          ],
        },
        {
          heading: 'Vous venez de trouver des dégâts',
          blocks: [
            {
              steps: [
                "Prenez des photos des fils, du bois, de l'isolant et des crottes avant de nettoyer.",
                "Si un fil est dénudé, coupez ce circuit et appelez un électricien.",
                "Appelez votre assureur avant de faire réparer. L'article 2470 du [Code civil](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf) demande de déclarer un sinistre qui peut être couvert dès que vous l'apprenez.",
                "Réglez ensuite la cause. Pour des souris, des rats ou des fourmis, [envoyez-nous une photo](whatsapp). On ne capture pas les écureuils, mais notre [guide sur les écureuils](guide/squirrels-in-attic) dit qui appeler.",
                'Gardez les factures et les photos ensemble.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: "L'assurance rembourse-t-elle l'exterminateur?",
          answer: "N'y comptez pas. Les textes qu'on a lus parlent de dommages aux biens, et aucun ne mentionne l'extermination parmi les frais remboursés. Chez nous, un traitement contre les souris ou les fourmis coûte à partir de 120 $, taxes incluses. Contre les punaises de lit, c'est à partir de 150 $. Tous les [prix](prices) sont en ligne.",
        },
        {
          question: "L'hôtel est-il payé si j'ai des punaises de lit?",
          answer: "Probablement pas. Le [modèle de contrat pour locataires](https://www.desjardins.com/content/dam/pdf/fr/particuliers/assurances/habitation/Assurance_Habitation_Locataire_FR.pdf) de Desjardins paie l'hébergement quand un sinistre couvert rend le logement inhabitable, et les dommages des insectes sont exclus. Après un traitement, on parle en général d'heures dehors. Voyez [quand rentrer chez vous](guide/after-treatment).",
        },
        {
          question: "L'assureur refuse de payer. Qu'est-ce que je peux faire?",
          answer: "Demandez par écrit quelle clause il applique. La Chambre de l'assurance de dommages raconte le cas d'une cliente dont les arbustes avaient été rongés par un lapin. L'assureur a invoqué l'exclusion des rongeurs, mais un lapin n'en est pas un. Le refus a quand même tenu, à cause d'une autre clause. Si l'explication ne vous convient pas, déposez une plainte auprès de l'assureur.",
        },
        {
          question: "Et si les souris ont rongé les fils de mon auto?",
          answer: "Votre auto a son propre contrat, avec d'autres règles. Le guide sur les [souris dans l'auto](guide/mice-in-car) en parle.",
        },
      ],
    },
    en: {
      title: 'Does home insurance cover mice or bed bugs in Quebec?',
      description: 'Home insurance in Quebec usually excludes damage by rodents and insects. See what can still be paid, such as a fire from a chewed wire, and what to ask.',
      cardText: 'What is excluded, what happens if a chewed wire starts a fire, and what to ask your insurer.',
      heading: 'Does home insurance pay for mice, ants, bed bugs or squirrels?',
      summary: 'Usually not. Damage caused by insects and rodents is excluded, and squirrels are rodents. If a chewed wire starts a fire, the fire can be covered because fire is an insured risk. Read the exclusions in your policy and call your insurer before you have anything repaired.',
      sections: [
        {
          heading: 'What the policies say',
          blocks: [
            'The [Insurance Bureau of Canada](https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage) lists damage by insects and rodents as excluded. Some policies make an exception for the glass in the building.',
            "One of the bureau's standard forms, quoted in 2017 by the [Chambre de l'assurance de dommages](https://chad.ca/actualites/2017/12/quand-un-expert-en-sinistre-ninvoque-pas-la-bonne-clause/) (in French), names vermin, insects, birds, rodents, raccoons and bats. The same list is in the sample policies that [Desjardins](https://www.desjardins.com/content/dam/pdf/en/personal/insurance/home/Assurance_Habitation_Proprietaire_EN.pdf) publishes for homeowners, tenants and condo owners (March 2025 version).",
            'A squirrel is a rodent, so the exclusion applies to squirrels. None of these texts names bed bugs, but a bed bug is an insect.',
            'We checked these pages on December 25, 2026. This is general information, and only your own policy says what you are covered for.',
          ],
        },
        {
          heading: 'What can still be covered',
          blocks: [
            'The exclusion is about the damage the animal does. When that damage leads to an insured loss, what follows can be paid. [CAA-Quebec](https://www.caaquebec.com/en/advices/insuring-a-property/5-things-no-insurance-company-will-cover) gives the example of a squirrel that chews an electrical wire and starts a fire: the fire damage would be covered.',
            {
              table: {
                caption: 'Some cases, based on the texts we read',
                head: ['Situation', 'In general', 'Why'],
                rows: [
                  ['Insulation, wires or boxes chewed by mice', 'Excluded', 'Damage by a rodent'],
                  ['Fire started by a chewed wire', 'Covered', 'Fire is an insured risk'],
                  ['Wood hollowed out by carpenter ants', 'Excluded', 'Damage by an insect'],
                  ['Mattress infested with bed bugs', 'Probably excluded', 'Insects are excluded'],
                  ['Window broken by a bird', 'May be covered', 'Some policies make an exception for glass. You still pay the deductible'],
                  ['Chewed pipe that leaks', 'Ask', 'Water that leaks continuously or repeatedly is excluded'],
                  ['Rain coming in through a squirrel hole', 'Excluded in the Desjardins sample', 'It does not cover rain that enters through the roof or walls'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Renters, condos and houses',
          blocks: [
            "If you rent, your insurance protects your furniture and other belongings. The building is the [landlord's to insure](https://www.chambreassurance.ca/comprendre-lassurance-de-dommages/assurance-habitation) (in French). The insect and rodent exclusion applies to your belongings too. The extermination itself is usually paid by the landlord, as our guide on [who pays the exterminator](guide/who-pays-exterminator) explains.",
            "In a condo, the Chambre de l'assurance says the exclusions are essentially the same as for a house. If the mice are coming from a shared wall or pipe, write to the syndicate. Our guide to [pests in a condo](guide/condo-pests) shows where to start.",
            'In your own house, you pay for the exterminator and for any repairs that are excluded. To limit the damage, [seal the holes](guide/seal-out-mice) where mice get in.',
          ],
        },
        {
          heading: 'What to ask your insurer',
          blocks: [
            'Look for the words "vermin", "insects", "rodents" and "animals" in your policy. Then call with these questions.',
            {
              checklist: [
                'Which animals and insects are excluded?',
                'If a chewed wire starts a fire, am I covered?',
                'If a chewed pipe leaks, do you pay for the water damage?',
                'Is a window broken by an animal covered, and with what deductible?',
                'Do you pay for somewhere to stay if I have to leave?',
                'Is there an endorsement that changes any of these answers?',
                'Can you answer in writing, with the clause number?',
              ],
            },
            'For a general question, the [Insurance Bureau of Canada](https://www.bac-quebec.qc.ca/en/insurance-stakeholders/home-insurance/) has a Quebec information centre at 514 500-2713 in Montreal and 1 877 212-6072 elsewhere in the province.',
          ],
        },
        {
          heading: 'You have just found damage',
          blocks: [
            {
              steps: [
                'Take photos of the wires, wood, insulation and droppings before you clean up.',
                'If a wire is bare, switch off that circuit and call an electrician.',
                'Call your insurer before you repair. Article 2470 of the [Civil Code](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf) (in French) asks you to report a loss that may be covered as soon as you learn of it.',
                'Then deal with the cause. For mice, rats or ants, [send us a photo](whatsapp). We do not trap squirrels, but our [squirrel guide](guide/squirrels-in-attic) says who to call.',
                'Keep the invoices and photos together.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Will my insurance reimburse the exterminator?',
          answer: 'Do not count on it. The texts we read are about damage to property, and none of them lists extermination among the costs that are paid back. With us, a treatment for mice or ants costs from $120, taxes included. For bed bugs it is from $150. All our [prices](prices) are online.',
        },
        {
          question: 'Is a hotel covered if I have bed bugs?',
          answer: 'Probably not. The Desjardins [sample policy for tenants](https://www.desjardins.com/content/dam/pdf/en/personal/insurance/home/Assurance_Habitation_Locataire_EN.pdf) pays for a place to stay when a covered loss makes the home unfit to live in, and insect damage is excluded. After a treatment you are usually out for a matter of hours. See [when you can go back in](guide/after-treatment).',
        },
        {
          question: 'My insurer refuses to pay. What can I do?',
          answer: "Ask in writing which clause it is applying. The Chambre de l'assurance de dommages describes a client whose shrubs had been chewed by a rabbit. The insurer relied on the rodent exclusion, but a rabbit is not a rodent. The refusal still stood because of another clause. If the explanation does not satisfy you, file a complaint with the insurer.",
        },
        {
          question: 'What if mice chewed the wires in my car?',
          answer: 'Your car has its own policy, with different rules. Our guide to [mice in the car](guide/mice-in-car) covers it.',
        },
      ],
    },
  },
};

export default insurance;
