import type { Guide } from '../types';

const daycarePests: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'mice',
  related: ['area/montreal-nord', 'guide/pesticide-rules', 'guide/get-rid-of-bed-bugs', 'guide/get-rid-of-mice', 'commercial', 'guide/pests-at-work'],
  sources: [
    { label: 'LégisQuébec, Code de gestion des pesticides', url: 'https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201' },
    { label: 'LégisQuébec, règlement sur les permis et les certificats de pesticides', url: 'https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%202' },
    { label: 'LégisQuébec, règlement sur les services de garde éducatifs à l\'enfance', url: 'https://www.legisquebec.gouv.qc.ca/fr/document/rc/S-4.1.1,%20r.%202' },
    { label: 'Gouvernement du Québec, contrôler les organismes indésirables en garderie et à l\'école (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf' },
    { label: 'Santé publique de Montréal, guide sur les punaises de lit en service de garde (2012, PDF)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_SalubriteMV_GuidePunaisesLitInterventionServiceGarde.pdf' },
  ],
  text: {
    fr: {
      title: 'Parasites en garderie ou en CPE : qui traite et comment',
      description: 'En CPE, en garderie ou en milieu familial, Québec limite les produits et impose des avis et un délai avant le retour des enfants. Quoi dire aux parents.',
      cardText: 'Les produits permis, les avis, le délai et quoi dire aux parents.',
      heading: 'Parasites en CPE, en garderie ou en milieu familial : que faire?',
      summary: "Dans un CPE, une garderie ou un milieu familial régi par la Loi, seuls les biopesticides et trois produits au bore sont permis d'emblée. Un exterminateur titulaire du permis C5 peut en ajouter quelques-uns. On traite hors des heures d'activité, et les services ne reprennent dans une pièce traitée qu'après 24 heures, sauf pour les appâts à rongeurs en station.",
      sections: [
        {
          heading: 'Qui peut traiter',
          blocks: [
            "Pour que ses employés appliquent un pesticide, le service de garde a besoin d'un permis D5, en gestion parasitaire ([règlement](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%202), article 15).",
            "Même avec ce permis, le personnel ne peut employer que les [produits permis à l'article 32](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201), même achetés en magasin (article 4). Pour les produits du tableau plus bas, il faut une entreprise titulaire du permis C5 ([comment le vérifier](guide/choose-exterminator)).",
            "Si vous louez, avisez le propriétaire tout de suite. C'est lui qui fait venir l'exterminateur, selon la santé publique de Montréal.",
          ],
        },
        {
          heading: 'Ce que le Code exige',
          blocks: [
            "L'article 32 permet les biopesticides et trois produits au bore : l'acide borique, le borax et l'octaborate disodique tétrahydrate (annexe II). Vérifié le 25 décembre 2026. Ce résumé ne remplace pas un avis juridique.",
            {
              table: {
                caption: "Ce qu'un exterminateur C5 peut ajouter (article 32.1)",
                head: ['Problème', 'Produit', 'Condition'],
                rows: [
                  ['Insectes volants, rampants, du bois ou des denrées', 'Bêta-cyfluthrine, cyfluthrine, imidaclopride ou lambda-cyhalothrine', "Surface hors de portée des enfants. Pour les rampants et les insectes du bois, un produit permis d'emblée doit avoir été appliqué au moins 7 jours avant."],
                  ["Nids de guêpes, de frelons ou d'abeilles", 'D-phénothrine ou tétraméthrine', 'Aucun avis préalable exigé'],
                  ['Rats et souris', 'Rodenticide', 'Sous forme solide, dans un piège, une station ou un contenant qui empêche tout contact'],
                  ['Fourmis charpentières ou termites', 'Perméthrine', 'Surface hors de portée des enfants'],
                ],
              },
            },
            "À Montréal, un règlement interdit en plus l'imidaclopride et plusieurs poisons à rongeurs ([liste de la Ville](https://montreal.ca/sujets/utilisation-des-pesticides)). Prévoyez aussi ceci :",
            {
              list: [
                "avant un produit du tableau, un avis écrit à la personne responsable, de 24 heures à 5 jours d'avance, avec le produit, ses ingrédients actifs, son numéro d'homologation, la raison, l'endroit, la date et l'heure (sauf pour les nids de guêpes)",
                "si cet avis part plus de 48 heures d'avance, un rappel de l'heure au moins 1 heure avant",
                "aucune application pendant les activités, dedans comme dehors (article 33)",
                "après une application à l'intérieur, 24 heures sans reprise des services dans le lieu traité (article 33)",
                "les appâts à rongeurs du tableau échappent à ces deux règles de l'article 33",
                "une affiche pour certains aérosols (article 43) et après un traitement de la pelouse ou des plantes de la cour (articles 71 et 72)",
                "en milieu familial, dans un logement, un avis écrit aux occupants après l'application (article 48.4)",
              ],
            },
            "L'entreprise garde pendant 5 ans un [registre](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%202) de chaque traitement. Avec un D5, vous tenez le vôtre (articles 50 à 52 du règlement).",
          ],
        },
        {
          heading: 'Punaises de lit, souris et fourmis',
          blocks: [
            "Un [guide de santé publique sur les punaises de lit en service de garde](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_SalubriteMV_GuidePunaisesLitInterventionServiceGarde.pdf), publié en 2012, demande de nommer une personne responsable, d'agir vite et discrètement et de ne jamais retirer un enfant. À l'arrivée, les effets d'un enfant touché vont dans un sac de plastique pâle bien fermé, puis à la sécheuse, au plus chaud, au moins 30 minutes, si vous en avez une. Ses consignes sur les produits sont dépassées. En milieu familial à Montréal, l'exterminateur doit inspecter, puis aviser les résidents de l'immeuble par écrit au moins 3 jours avant de traiter ([règles à Montréal](guide/landlord-pests)).",
            "Contre les rongeurs, le [guide du gouvernement pour les garderies](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf) demande des pièges hors de portée des enfants, sans beurre d'arachide à cause des allergies. Ne balayez jamais les crottes sèches : mouillez-les d'abord avec de l'eau javellisée.",
            "Contre les fourmis, nettoyez chaque jour les lieux de collation, scellez les fissures et placez les appâts hors de portée. N'ajoutez pas de traitement direct : les fourmis doivent retourner au nid avec l'appât.",
          ],
        },
        {
          heading: 'Quoi dire aux parents',
          blocks: [
            "Dites à tous les parents comment éviter de ramener des punaises à la maison et ce que vous faites, sans nommer la famille touchée. Un modèle à adapter :",
            {
              letter: "Objet : punaises de lit à la garderie\n\nBonjour,\n\nDes punaises de lit ont été repérées [à quel endroit] le [date]. [Nom de l'entreprise] viendra [inspecter ou traiter] le [date].\n\nÀ la maison, vérifiez le matelas et la literie de votre enfant. Passez à la sécheuse, au plus chaud, pendant au moins 30 minutes, les vêtements et la doudou qui viennent à la garderie.\n\nSi vous voyez des punaises chez vous, dites-le-nous en privé. Aucun enfant ne sera retiré pour cette raison.\n\n[Nom], [fonction], [téléphone]",
            },
          ],
        },
        {
          heading: 'La prévention, à cocher',
          blocks: [
            {
              checklist: [
                'Literie de chaque enfant identifiée et rangée sans toucher celle des autres (règlement sur les services de garde, article 103.1)',
                'Effets personnels dans des casiers ou des contenants fermés',
                'Personnel capable de reconnaître les punaises de lit et leurs traces',
                'Lieux de collation nettoyés et planchers balayés chaque jour',
                'Nourriture hors du frigo dans des contenants fermés',
                'Restes sortis chaque jour et bacs de recyclage propres',
                'Fissures et cadres de portes et de fenêtres scellés',
                "Fuites d'eau réparées",
                'Un plan des endroits où des insectes ont été vus',
              ],
            },
            "Dites dès l'appel qu'il s'agit d'une garderie. L'inspection et la soumission sont gratuites : [demandez une soumission](commercialQuote).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Un enfant a des punaises chez lui. Faut-il faire traiter la garderie?',
          answer: "Pas d'emblée. Selon la santé publique, voir une punaise ne veut pas dire que le service de garde est infesté. Il est rarement nécessaire de traiter une installation, parce que personne n'y habite. Le risque est plus élevé en milieu familial. Vérifiez les locaux et les effets, et faites venir un exterminateur si vous soupçonnez une infestation sur place.",
        },
        {
          question: 'Et dans une école, combien de temps avant le retour?',
          answer: "Au moins 12 heures sans activités dans le local traité. C'est 24 heures, avec une bonne aération, pour un produit à base de bêta-cyfluthrine, de cyfluthrine, d'imidaclopride, de lambda-cyhalothrine ou de perméthrine (article 33). L'appât à rongeurs placé en station par un exterminateur C5 n'est pas visé par ces délais.",
        },
        {
          question: 'Le voisin peut-il faire arroser juste à côté de notre cour?',
          answer: "Une entreprise titulaire d'un permis ne peut pas appliquer de pesticide à moins de 3 m de la limite du terrain pendant vos activités (article 50 du Code).",
        },
      ],
    },
    en: {
      title: 'Pests in a daycare or CPE: who treats and how',
      description: 'In a CPE, daycare or home daycare, Quebec limits the products and requires notices and a wait before children return. Also what to tell parents.',
      cardText: 'Permitted products, notices, the wait and what to tell parents.',
      heading: 'Pests in a CPE, a daycare or a home daycare: what do you do?',
      summary: 'In a CPE, a daycare or a home daycare governed by the Act, only biopesticides and three boron products are allowed by default. An exterminator holding a C5 permit may add a few others. Treatment happens outside activity hours, and services do not resume in a treated room for 24 hours, except for rodent bait in stations.',
      sections: [
        {
          heading: 'Who may treat',
          blocks: [
            'For its employees to apply a pesticide, a daycare needs a D5 permit, for pest management ([regulation](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%202), section 15).',
            'Even with that permit, staff may use only the [products allowed by section 32](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%201), even when bought in a store (section 4). For the products in the table below, you need a company holding a C5 permit ([how to check it](guide/choose-exterminator)).',
            'If you rent, tell the landlord right away. The landlord is the one who calls in the exterminator, according to Montreal public health.',
          ],
        },
        {
          heading: 'What the Code requires',
          blocks: [
            'Section 32 allows biopesticides and three boron products: boric acid, borax and disodium octaborate tetrahydrate (Schedule II). Checked on December 25, 2026. This summary does not replace legal advice.',
            {
              table: {
                caption: 'What a C5 exterminator may add (section 32.1)',
                head: ['Problem', 'Product', 'Condition'],
                rows: [
                  ['Flying, crawling, wood or stored-food insects', 'Beta-cyfluthrin, cyfluthrin, imidacloprid or lambda-cyhalothrin', 'Surface out of children\'s reach. For crawling and wood insects, a product allowed by default must have been applied at least 7 days before.'],
                  ['Wasp, hornet or bee nests', 'D-phenothrin or tetramethrin', 'No advance notice required'],
                  ['Rats and mice', 'Rodenticide', 'In solid form, in a trap, station or container that prevents any contact'],
                  ['Carpenter ants or termites', 'Permethrin', 'Surface out of children\'s reach'],
                ],
              },
            },
            'In Montreal, a by-law also bans imidacloprid and several rodent poisons ([city list](https://montreal.ca/en/topics/using-pesticides)). Plan for this too:',
            {
              list: [
                'before a product from the table, written notice to the person in charge, 24 hours to 5 days ahead, with the product, its active ingredients, its registration number, the reason, the place, the date and the time (except for wasp nests)',
                'if that notice goes out more than 48 hours ahead, a reminder of the time at least 1 hour before',
                'no application during activities, indoors or outdoors (section 33)',
                'after an indoor application, 24 hours without services in the treated place (section 33)',
                'the rodent bait in the table is exempt from these two rules of section 33',
                'a sign for certain aerosols (section 43) and after treating the lawn or plants in the yard (sections 71 and 72)',
                'in a home daycare, which is a dwelling, a written notice to occupants after application (section 48.4)',
              ],
            },
            'The company keeps a [register](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%202) of each treatment for 5 years. With a D5, you keep your own (sections 50 to 52 of the regulation).',
          ],
        },
        {
          heading: 'Bed bugs, mice and ants',
          blocks: [
            'A [public health guide on bed bugs in daycares](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_SalubriteMV_GuidePunaisesLitInterventionServiceGarde.pdf) (in French), published in 2012, asks you to name a person in charge, act quickly and discreetly and never withdraw a child. On arrival, an affected child\'s belongings go into a well-closed, light-coloured plastic bag, then through the dryer on the hottest setting for at least 30 minutes, if you have one. Its advice on products is out of date. For a home daycare in Montreal, the exterminator must inspect, then notify the building\'s residents in writing at least 3 days before treating ([Montreal rules](guide/landlord-pests)).',
            'For rodents, the [government guide for daycares](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf) (in French) asks for traps out of children\'s reach, without peanut butter because of allergies. Never sweep dry droppings: wet them first with water and bleach.',
            'For ants, clean snack areas daily, seal cracks and put bait out of reach. Do not add a direct treatment, because the ants need to get back to the nest with the bait.',
          ],
        },
        {
          heading: 'What to tell parents',
          blocks: [
            'Tell all parents how to avoid carrying bed bugs home and what you are doing, without naming the affected family. A model to adapt:',
            {
              letter: "Subject: bed bugs at the daycare\n\nHello,\n\nBed bugs were found [where] on [date]. [Company name] will [inspect or treat] on [date].\n\nAt home, check your child's mattress and bedding. Put the clothes and comfort blanket that come to daycare through the dryer, on the hottest setting, for at least 30 minutes.\n\nIf you see bed bugs at home, tell us in private. No child will be withdrawn for that reason.\n\n[Name], [role], [phone]",
            },
          ],
        },
        {
          heading: 'Prevention checklist',
          blocks: [
            {
              checklist: [
                "Each child's bedding labelled and stored without touching the others (childcare regulation, section 103.1)",
                'Personal belongings in cubbies or closed containers',
                'Staff able to recognize bed bugs and their traces',
                'Snack areas cleaned and floors swept every day',
                'Food kept outside the fridge in closed containers',
                'Scraps taken out every day and recycling bins kept clean',
                'Cracks and door and window frames sealed',
                'Water leaks repaired',
                'A floor plan noting where insects have been seen',
              ],
            },
            'Say it is a daycare as soon as you call. The inspection and quote are free: [request a quote](commercialQuote).',
          ],
        },
      ],
      faqs: [
        {
          question: 'A child has bed bugs at home. Does the daycare need treatment?',
          answer: 'Not automatically. According to public health, seeing a bed bug does not mean the daycare is infested. A centre rarely needs treatment, because nobody lives there. The risk is higher in a home daycare. Check the rooms and belongings, and call an exterminator if you suspect an infestation on site.',
        },
        {
          question: 'How long before people return to a school?',
          answer: 'At least 12 hours without activities in the treated room. It is 24 hours, with good airing, for a product containing beta-cyfluthrin, cyfluthrin, imidacloprid, lambda-cyhalothrin or permethrin (section 33). These waits do not apply to rodent bait placed in stations by a C5 exterminator.',
        },
        {
          question: 'Can a neighbour have spraying done right beside our yard?',
          answer: 'A company holding a permit may not apply a pesticide within 3 m of the edge of the lot during your activities (section 50 of the Code).',
        },
      ],
    },
  },
};

export default daycarePests;
