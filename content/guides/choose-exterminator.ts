import type { Guide } from '../types';

const chooseExterminator: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'rats',
  related: ['guide/who-pays-exterminator', 'prices', 'about', 'guide/prepare-bed-bug-treatment'],
  sources: [
    { label: "Gouvernement du Québec, recourir aux services d'une entreprise de gestion parasitaire", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire' },
    { label: "Gouvernement du Québec, gestion parasitaire à l'intérieur des habitations (PDF)", url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf' },
    { label: 'Gouvernement du Québec, avis écrit aux occupants (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf' },
    { label: "Ministère de l'Environnement, registre public de la Loi sur les pesticides", url: 'https://www.registres.environnement.gouv.qc.ca/index_SEAP.asp' },
    { label: 'Ville de Montréal, permis commercial pour les pesticides', url: 'https://montreal.ca/obtenir-un-permis-commercial-pour-lutilisation-de-pesticides' },
    { label: 'Ville de Montréal, utilisation des pesticides', url: 'https://montreal.ca/sujets/utilisation-des-pesticides' },
  ],
  text: {
    fr: {
      title: 'Choisir un exterminateur à Montréal : quoi vérifier',
      description: "Permis C5, certificat CD5, registre public, contrat et avis écrit : ce qu'il faut vérifier avant d'engager un exterminateur et comment comparer deux prix.",
      cardText: 'Le permis à vérifier, ce que le contrat doit dire et comment comparer deux prix.',
      heading: 'Comment choisir un exterminateur?',
      summary: "Vérifiez le permis avant le prix. L'entreprise qui traite chez vous doit avoir un permis C5, et le technicien un certificat CD5 ou la surveillance de quelqu'un qui en a un. Demandez ensuite une inspection et un contrat qui nomme chaque produit et les endroits à traiter.",
      sections: [
        {
          heading: 'Le permis C5 et le certificat CD5',
          blocks: [
            "Au Québec, c'est le ministère de l'Environnement qui délivre les deux. L'entreprise affiche son permis dans son établissement. Le technicien garde son certificat sur lui pendant le travail, alors vous pouvez demander à le voir à la porte.",
            {
              table: {
                caption: 'Les documents à demander',
                head: ['Document', "Qui doit l'avoir", 'Durée'],
                rows: [
                  ['Permis C5', "L'entreprise qui applique des pesticides chez ses clients", '3 ans'],
                  ['Certificat CD5', "Le technicien, ou la personne qui le surveille. Il faut réussir un examen.", '5 ans'],
                  ['Permis commercial de la Ville de Montréal', "L'entreprise qui utilise des pesticides à l'extérieur d'un bâtiment, par exemple contre des rats ou un nid de guêpes", '1 an'],
                ],
              },
            },
            "Vous verrez parfois « D5 ». Ce permis sert à un organisme qui traite ses propres immeubles.",
          ],
        },
        {
          heading: 'Vérifier un permis dans le registre public',
          blocks: [
            {
              steps: [
                "Demandez le nom inscrit sur le permis et son numéro. Faites-le avec toutes les entreprises, la nôtre comprise.",
                "Ouvrez le [registre de la Loi sur les pesticides](https://www.registres.environnement.gouv.qc.ca/index_SEAP.asp) et choisissez « Permis délivrés ».",
                "Cherchez par nom du demandeur ou par numéro de document. Les vieux permis sortent aussi, alors regardez la date d'expiration et la mention C5.",
                "Refaites la recherche sous « Certificats délivrés » avec le nom du technicien. La mention à trouver est CD5.",
                "Pour un travail à l'extérieur à Montréal, consultez aussi la [liste de la Ville](https://donnees.montreal.ca/dataset/applicateurs-commerciaux-pesticides-titulaires-permis).",
              ],
            },
            "Si rien ne sort, l'entreprise est peut-être inscrite sous un autre nom que celui de son site. Demandez lequel avant de signer.",
          ],
        },
        {
          heading: "Exigez une inspection d'abord",
          blocks: [
            "Selon le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire), l'entreprise doit inspecter les lieux avant d'intervenir et s'entendre avec vous sur la méthode. Les pesticides viennent en dernier recours, et seulement aux endroits nécessaires. Elle devrait aussi s'occuper de la cause.",
            'Pendant la visite, demandez :',
            {
              list: [
                "Quel parasite est-ce, et qu'est-ce qui vous le montre?",
                "Par où est-ce qu'il entre?",
                'Peut-on le régler sans pesticide?',
                'Quand revenez-vous vérifier?',
              ],
            },
            "On peut vous donner un prix de départ au téléphone. Méfiez-vous d'un prix final pour des punaises de lit ou des coquerelles si personne n'a vu le logement.",
          ],
        },
        {
          heading: 'Ce que le contrat doit préciser',
          blocks: [
            "Québec demande qu'un contrat de gestion parasitaire soit détaillé. On doit y trouver :",
            {
              list: [
                'la nature des travaux et leur raison',
                "le nom exact des produits et leur numéro d'homologation",
                'les endroits à traiter',
              ],
            },
            "On vous conseille d'y faire ajouter le nombre de visites, les taxes, la durée de la garantie et ce qui peut l'annuler. Une promesse faite au téléphone est difficile à prouver trois semaines plus tard.",
          ],
        },
        {
          heading: "L'avis écrit laissé après le traitement",
          blocks: [
            "Quand un pesticide est appliqué dans un bâtiment d'habitation, les occupants concernés doivent recevoir un avis écrit. Il porte la mention « TRAITEMENT AVEC PESTICIDES », puis la date et l'heure avant lesquelles il ne faut pas toucher aux endroits traités.",
            "L'[avis réglementaire](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf) nomme aussi le produit, son numéro d'homologation, le titulaire du permis et son numéro. Gardez-le sur le frigo. Si quelqu'un se sent mal, le Centre antipoison du Québec répond au 1 800 463-5060, et il faut apporter l'avis à l'hôpital.",
            "Un appât solide dans une station fermée ne demande pas cet avis. Les traitements par aérosol ou par fumigation ont leur propre affiche.",
          ],
        },
        {
          heading: 'Ce qui est interdit dans une habitation',
          blocks: [
            {
              list: [
                "Le brumisateur, un appareil qui remplit la pièce d'un brouillard d'insecticide. Seule une bonbonne pressurisée à usage unique est permise.",
                "Les produits qui contiennent du dichlorvos ou du propoxur, depuis le 6 juillet 2025.",
                "Le poison à rongeurs laissé en vrac. L'appât doit être solide et placé dans un dispositif qui empêche les gens et les autres animaux d'y toucher.",
                "Une application de pesticide pendant qu'un occupant ou un animal de compagnie est sur les lieux.",
              ],
            },
            "Montréal a aussi sa propre liste de [33 molécules interdites](https://montreal.ca/sujets/utilisation-des-pesticides), dont plusieurs rodenticides.",
          ],
        },
        {
          heading: 'Comparer deux soumissions',
          blocks: [
            {
              table: {
                caption: 'Ce qui distingue une soumission claire',
                head: ['Point à lire', 'Clair', 'À faire préciser'],
                rows: [
                  ['Visites', 'Un nombre de visites et le prix de la suivante', '« Selon les besoins »'],
                  ['Taxes', 'Incluses ou ajoutées, écrit noir sur blanc', 'Un chiffre seul'],
                  ['Produits', "Un nom et un numéro d'homologation", '« Un produit puissant »'],
                  ['Garantie', 'Une durée, un parasite et les conditions', '« Satisfaction garantie »'],
                  ['Accès des rongeurs', 'Les trous à boucher et qui les bouche', 'Seulement des pièges ou des appâts'],
                ],
              },
            },
            "Chez nous, les [prix de départ](prices) sont affichés avec les taxes, l'inspection est gratuite et la garantie dure en général de 30 à 90 jours selon le parasite. Ce qu'elle couvre est écrit dans nos [conditions](terms).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Peut-on faire annuler un contrat avec un exterminateur sans permis?',
          answer: "Oui, en s'adressant à un tribunal. La Loi sur les pesticides le permet si l'entreprise n'a pas de permis, si la personne n'est ni certifiée ni surveillée, ou si les travaux ne respectent pas le Code de gestion des pesticides. Vous pourriez être dédommagé. Il faut aussi en informer sans délai la direction régionale du ministère de l'Environnement.",
        },
        {
          question: "L'exterminateur doit-il déclarer les punaises de lit à la Ville?",
          answer: "Oui, à Montréal et à Laval, mais les règles diffèrent. À Montréal, chaque intervention est déclarée dans un délai de 5 jours, et un contrôle sur place est obligatoire entre le 15e et le 30e jour. À Laval, l'entreprise envoie sa déclaration au plus tard 7 jours après l'extermination, puis fait un contrôle sur place entre le 15e et le 22e jour.",
        },
        {
          question: 'Un exterminateur peut-il promettre que tout sera réglé en une visite?',
          answer: "Non. Le gouvernement du Québec rappelle que plus d'une intervention peut être nécessaire. Des œufs de [punaises de lit](pest/bed-bugs), par exemple, peuvent éclore après le premier passage. Demandez plutôt ce qui arrive si vous en revoyez pendant la garantie.",
        },
        {
          question: "Je suis locataire, est-ce à moi de choisir l'entreprise?",
          answer: "En général, c'est le propriétaire qui l'engage et qui la paie. Avisez-le par écrit et proposez-lui cette liste de vérification. Notre guide explique [qui paie l'exterminateur](guide/who-pays-exterminator) et contient un modèle de lettre.",
        },
      ],
    },
    en: {
      title: 'How to choose an exterminator in Montreal',
      description: 'C5 permit, CD5 certificate, public register, contract, written notice: what to check before you hire an exterminator, and how to compare two quotes.',
      cardText: 'Which permit to check, what the contract must say and how to compare quotes.',
      heading: 'How do I choose an exterminator?',
      summary: 'Check the permit before the price. A company that treats your home needs a C5 permit, and the technician needs a CD5 certificate or supervision by someone who has one. Then ask for an inspection and a contract that names each product and the areas to be treated.',
      sections: [
        {
          heading: 'The C5 permit and the CD5 certificate',
          blocks: [
            "In Quebec, both are issued by the environment ministry. The company displays its permit at its place of business. Technicians carry their certificate while they work, so you can ask to see it at the door.",
            {
              table: {
                caption: 'Documents to ask for',
                head: ['Document', 'Who needs it', 'Valid for'],
                rows: [
                  ['C5 permit', "The company that applies pesticides in its customers' homes", '3 years'],
                  ['CD5 certificate', 'The technician, or the person supervising them. It requires passing an exam.', '5 years'],
                  ['City of Montreal commercial permit', 'A company that uses pesticides outside a building, for example against rats or a wasp nest', '1 year'],
                ],
              },
            },
            'You may also see "D5". That permit is for an organization treating its own buildings.',
          ],
        },
        {
          heading: 'Look up a permit in the public register',
          blocks: [
            {
              steps: [
                'Ask for the name on the permit and its number. Do this with every company, ours included.',
                'Open the [Pesticides Act register](https://www.registres.environnement.gouv.qc.ca/index_SEAP.asp), which is in French, and choose "Permis délivrés" (permits issued).',
                'Search by applicant name ("Nom du demandeur") or document number. Old permits come up too, so check the expiry date and look for C5.',
                'Search again under "Certificats délivrés" with the name of the technician. This time look for CD5.',
                'For outdoor work in Montreal, check the [city list](https://donnees.montreal.ca/dataset/applicateurs-commerciaux-pesticides-titulaires-permis) as well.',
              ],
            },
            'If nothing comes up, the company may be registered under a different name from the one on its website. Ask which one before you sign.',
          ],
        },
        {
          heading: 'Insist on an inspection first',
          blocks: [
            'According to the [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company), a company must inspect before it treats and agree with you on the method. Pesticides are a last resort, used only where they are needed. The company should deal with the cause as well.',
            'During the visit, ask:',
            {
              list: [
                'What pest is it, and what tells you that?',
                'How is it getting in?',
                'Can this be solved without a pesticide?',
                'When are you coming back to check?',
              ],
            },
            'A starting price by phone is normal. Be careful with a final price for bed bugs or cockroaches from someone who has not seen your place.',
          ],
        },
        {
          heading: 'What the contract has to spell out',
          blocks: [
            'Quebec says a pest control contract should be detailed. It must give:',
            {
              list: [
                'the type of work and the reason for it',
                'the exact product names and their registration numbers',
                'the areas to be treated',
              ],
            },
            'We suggest you also get these in writing: the number of visits, the taxes, the length of the warranty and anything that voids it. A promise made on the phone is hard to prove three weeks later.',
          ],
        },
        {
          heading: 'The written notice after treatment',
          blocks: [
            'When a pesticide is applied inside a residential building, the occupants affected must receive a written notice. It is headed "TRAITEMENT AVEC PESTICIDES" and gives the date and time before which you must not touch the treated areas.',
            'The [required notice](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf) (in French) also names the product, its registration number, the permit holder and the permit number. Keep it on the fridge. If someone feels unwell, call the Quebec Poison Control Centre at 1 800 463-5060, and bring the notice if you go to the hospital.',
            'Solid bait in a closed station does not require this notice. Aerosol and fumigation treatments have their own posted sign.',
          ],
        },
        {
          heading: 'What is banned inside a home',
          blocks: [
            {
              list: [
                'Fogging machines, which fill the room with an insecticide mist. Only a single-use pressurized can is allowed.',
                'Products containing dichlorvos or propoxur, since July 6, 2025.',
                'Loose rodent poison. Bait must be solid and placed in a device that keeps people and other animals from touching it.',
                'Applying a pesticide while an occupant or a pet is still there.',
              ],
            },
            'Montreal also has its own list of [33 banned pesticide ingredients](https://montreal.ca/en/topics/using-pesticides), several of them rodenticides.',
          ],
        },
        {
          heading: 'Comparing two quotes',
          blocks: [
            {
              table: {
                caption: 'What a clear quote looks like',
                head: ['Look for', 'Clear', 'Ask for details'],
                rows: [
                  ['Visits', 'A number of visits and the price of the next one', '"As needed"'],
                  ['Taxes', 'Included or added, in writing', 'A figure on its own'],
                  ['Products', 'A name and a registration number', '"A strong product"'],
                  ['Warranty', 'A length, a pest and the conditions', '"Satisfaction guaranteed"'],
                  ['Rodent entry points', 'Which holes get sealed, and by whom', 'Only traps or bait'],
                ],
              },
            },
            'To compare with ours: our [starting prices](prices) are posted with taxes included, the inspection is free, and the warranty usually runs 30 to 90 days depending on the pest. What it covers is written in our [terms](terms).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can I cancel a contract with an exterminator who has no permit?',
          answer: "Yes, by going to court. The Pesticides Act allows it if the company has no permit, if the person is neither certified nor supervised, or if the work breaks the Pesticides Management Code. You could be compensated. You also have to inform the environment ministry's regional office without delay.",
        },
        {
          question: 'Do exterminators have to report bed bugs to the city?',
          answer: 'Yes in Montreal and Laval, but the rules differ. In Montreal, each treatment must be declared within 5 days, and an on-site check is required between day 15 and day 30. In Laval, the company files its declaration no later than 7 days after the treatment, then does an on-site check between day 15 and day 22.',
        },
        {
          question: 'Can an exterminator promise to solve it in one visit?',
          answer: 'No. The Quebec government notes that more than one treatment may be needed. [Bed bug](pest/bed-bugs) eggs, for example, can hatch after the first visit. Ask what happens if you see them again during the warranty.',
        },
        {
          question: 'I rent. Is it up to me to pick the company?',
          answer: 'Usually the landlord hires and pays the company. Notify your landlord in writing and pass along this checklist. Our guide explains [who pays the exterminator](guide/who-pays-exterminator) and has a letter you can copy.',
        },
      ],
    },
  },
};

export default chooseExterminator;
