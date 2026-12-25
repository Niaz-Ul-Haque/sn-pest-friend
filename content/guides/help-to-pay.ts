import type { Guide } from '../types';

const helpToPay: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'bed-bugs',
  related: ['guide/who-pays-exterminator', 'guide/insurance', 'guide/choose-exterminator', 'guide/prepare-bed-bug-treatment', 'guide/get-rid-of-mice'],
  sources: [
    { label: 'Tribunal administratif du logement, insalubrité', url: 'https://www.tal.gouv.qc.ca/fr/le-logement/insalubrite' },
    { label: 'Ville de Montréal, demander une inspection dans un logement', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement' },
    { label: 'Gouvernement du Québec, prestations spéciales', url: 'https://www.quebec.ca/famille-et-soutien-aux-personnes/programmes-assistance-sociale-aide-financiere/montants-dates-versements-prestations/montants-supplementaires/obtenir-prestation-speciale' },
    { label: "CIUSSS du Centre-Sud-de-l'Île-de-Montréal, bottin des partenaires en salubrité, juin 2024 (PDF)", url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/SalubriteLogements_BottinDesPartenaires.pdf' },
    { label: "Office municipal d'habitation de Montréal, guide du locataire (PDF)", url: 'https://www.omhm.qc.ca/sites/default/files/publications/guidelocataire2023F_FINAL.pdf' },
    { label: 'Regroupement des comités logement et associations de locataires du Québec', url: 'https://rclalq.qc.ca/comites-logement/' },
  ],
  text: {
    fr: {
      title: 'Aide pour payer un exterminateur : ce qui existe',
      description: "On n'a trouvé aucune subvention générale au Québec. Si vous louez, c'est en général au propriétaire de payer. Voyez qui appeler et qui peut vous aider.",
      cardText: "Les programmes vérifiés un par un, qui appeler si vous louez et l'aide pour préparer le logement.",
      heading: "Pas les moyens de payer un exterminateur : l'aide qui existe au Québec",
      summary: "On n'a trouvé aucun programme du gouvernement du Québec, de Montréal ou de Laval qui paie l'exterminateur d'un particulier (vérifié le 25 décembre 2026). Si vous louez, la facture revient en général au propriétaire. Dans un logement de l'Office d'habitation de Montréal, le traitement est gratuit pour vous.",
      sections: [
        {
          heading: 'Si vous louez, écrivez au propriétaire avant de payer',
          blocks: [
            "Le propriétaire doit garder le logement en bon état d'habitabilité, et le [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/fr/le-logement/insalubrite) (TAL) cite les souris, les rats, les coquerelles, les fourmis et les punaises de lit comme exemples d'insalubrité. Montréal demande aux locataires de ne pas traiter eux-mêmes.",
            {
              steps: [
                "Écrivez au propriétaire aujourd'hui, avec des photos. Notre [modèle d'avis](guide/who-pays-exterminator) est prêt à copier.",
                "S'il ne fait rien, appelez le 311 à Montréal, à Laval ou à Longueuil. À Montréal, la Ville peut inspecter. En cas d'urgence ou de délai dépassé, elle [pourrait faire les travaux et lui envoyer la facture](https://montreal.ca/articles/inspection-dun-logement-locatif-quoi-sattendre-98463).",
                "Vous pouvez aussi faire une demande au TAL. Elle coûte [de 60 $ à 94 $](https://www.tal.gouv.qc.ca/fr/depot-d-une-demande/frais-exigibles) selon la demande et le loyer. C'est gratuit si vous recevez une aide financière de dernier recours.",
                "Dans un logement de l'Office municipal d'habitation de Montréal, appelez le 514 872-6646. L'inspection et l'extermination sont [gratuites pour les locataires](https://www.omhm.qc.ca/sites/default/files/publications/guidelocataire2023F_FINAL.pdf). Ailleurs, appelez votre propre office d'habitation.",
              ],
            },
          ],
        },
        {
          heading: "Les programmes qu'on a vérifiés",
          blocks: [
            {
              table: {
                caption: 'Pages officielles lues le 25 décembre 2026',
                head: ['Programme', "Ce qu'il paie", 'Extermination'],
                rows: [
                  ["[Prestations spéciales](https://www.quebec.ca/famille-et-soutien-aux-personnes/programmes-assistance-sociale-aide-financiere/montants-dates-versements-prestations/montants-supplementaires/obtenir-prestation-speciale) de l'aide sociale", 'Lunettes, soins dentaires, déménagement et autres besoins précis', 'Absente de la liste du [règlement](https://www.legisquebec.gouv.qc.ca/fr/document/rc/A-13.1.1,%20r.%201)'],
                  ['[RénoRégion](https://www.quebec.ca/habitation-territoire/construction-renovation/renovation-residentielle/programme-renoregion)', 'Défauts majeurs de la maison, en milieu rural', "Non. Montréal, Laval et Longueuil n'y ont pas droit"],
                  ['[RénoPlex](https://montreal.ca/programmes/renoplex-subventions-la-renovation-des-immeubles-de-1-5-logements), à Montréal', 'Fondations, toiture, portes et fenêtres, selon la valeur du bâtiment', 'Absente de la liste des travaux'],
                  ['[Aides aux propriétaires](https://www.laval.ca/aides-subventions/habitation-logement/aides-financieres-habitation/aides-financieres-proprietaires/) de Laval', 'Adaptation pour une personne handicapée, patrimoine, chauffage', 'Absente des quatre programmes'],
                  ["[Crédit d'impôt pour maintien à domicile](https://www.revenuquebec.ca/fr/citoyens/credits-dimpot/credit-dimpot-pour-maintien-a-domicile/maison-services-maintien-a-domicile/), 70 ans et plus", 'Ménage, déneigement, ramonage', "Pas nommée. Demandez à Revenu Québec avant d'y compter"],
                ],
              },
            },
            "On a aussi cherché « extermination » dans le répertoire du 211. Il donne quatre fiches, et aucune n'annonce d'argent pour un traitement chez vous. Pour Longueuil, on n'a rien trouvé, mais on n'a pas pu lire toutes les pages de la Ville. Demandez au 311.",
          ],
        },
        {
          heading: 'Qui peut vous aider à écrire, à préparer et à vous défendre',
          blocks: [
            {
              list: [
                "Si vous n'arrivez pas à préparer seul un logement infesté de punaises de lit ou d'autres insectes, la Ville de Montréal et l'Office d'habitation [aident des ménages vulnérables](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/SalubriteLogements_BottinDesPartenaires.pdf) qui n'ont personne autour d'eux. Appelez le 311 et demandez une inspection : c'est l'inspecteur qui peut faire la demande. Le document date de juin 2024 et ne parle pas de prix, alors posez la question.",
                "Un comité logement explique vos droits et peut vous aider à écrire la mise en demeure au propriétaire. [Trouvez celui de votre quartier](https://rclalq.qc.ca/comites-logement/).",
                "Le [211](https://www.211qc.ca/) cherche avec vous un organisme du Grand Montréal. L'appel est gratuit et confidentiel, à toute heure.",
                "S'il y a trop d'objets chez vous, ou si la situation vous dépasse, appelez l'accueil psychosocial de votre CLSC. On peut vous diriger vers un organisme.",
              ],
            },
          ],
        },
        {
          heading: 'Si vous êtes propriétaire et que le budget est serré',
          blocks: [
            "Faites d'abord confirmer l'insecte ou l'animal, pour ne pas payer un traitement inutile. [Envoyez-nous une photo](whatsapp). L'inspection et la soumission sont gratuites.",
            {
              list: [
                "Pour quelques souris, commencez par des [pièges bien placés](guide/get-rid-of-mice) et [bouchez les trous](guide/seal-out-mice).",
                "Contre les punaises de lit, n'achetez pas d'aérosol. L'insecticide peut les disperser dans d'autres pièces. Gardez cet argent pour le traitement.",
                "Avant de signer, demandez le prix total, le nombre de visites et la garantie par écrit. Notre guide pour [choisir un exterminateur](guide/choose-exterminator) donne les questions à poser.",
                "En condo, écrivez au syndicat. C'est lui qui s'occupe des [parties communes](guide/condo-pests).",
              ],
            },
            "Chez nous, un traitement commence à 120 $ pour des [souris](pest/mice), des rats, des coquerelles ou des fourmis, et à 150 $ pour des [punaises de lit](pest/bed-bugs), taxes incluses. Un deuxième traitement contre les punaises coûte 75 $. Les autres [prix](prices) sont en ligne.",
          ],
        },
      ],
      faqs: [
        {
          question: "Je reçois de l'aide sociale. Est-ce que quelque chose est prévu?",
          answer: "Le règlement ne prévoit rien pour l'exterminateur. Si vous devez déménager parce que le logement est insalubre, une prestation spéciale paie [jusqu'à 200 $](https://www.quebec.ca/famille-et-soutien-aux-personnes/programmes-assistance-sociale-aide-financiere/montants-dates-versements-prestations/montants-supplementaires/obtenir-prestation-speciale/demenagement). À l'aide sociale, il faut être prestataire depuis au moins 6 mois consécutifs. Cette condition ne s'applique pas à la solidarité sociale ([articles 93 et 161 du règlement](https://www.legisquebec.gouv.qc.ca/fr/document/rc/A-13.1.1,%20r.%201)). Obtenez d'abord l'autorisation de Services Québec, puis joignez vos preuves, comme un rapport sur l'insalubrité. Appelez le 514 873-4000 à Montréal ou le 1 877 767-8773 ailleurs.",
        },
        {
          question: 'Mon propriétaire peut-il me mettre dehors parce que je me plains?',
          answer: "Un locataire ne peut être évincé que dans les cas prévus par la loi, selon l'article 1936 du [Code civil](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf). L'article 1899 interdit aussi au propriétaire de refuser de vous maintenir dans vos droits pour le seul motif que vous avez exercé un droit prévu par les règles du bail résidentiel. Le Tribunal peut alors accorder des dommages punitifs. Gardez vos messages et parlez-en à un comité logement.",
        },
        {
          question: 'Puis-je payer moi-même et me faire rembourser?',
          answer: "Ne comptez pas dessus sans en parler au TAL avant. Les parasites ne figurent pas dans ses exemples de réparations urgentes qu'un locataire peut payer puis déduire du loyer. Le guide [qui paie l'exterminateur](guide/who-pays-exterminator) explique la règle.",
        },
        {
          question: "J'ai vu un remboursement pour les rats sur Internet. Est-ce que j'y ai droit?",
          answer: "Regardez de quelle ville il s'agit. [Lakeshore, en Ontario](https://www.lakeshore.ca/RatProgram), rembourse en 2026 la moitié de la facture, jusqu'à 200 $, aux propriétaires de cette municipalité, tant qu'il reste de l'argent dans le programme. On n'a rien trouvé de semblable à Montréal ou à Laval.",
        },
      ],
    },
    en: {
      title: 'Help paying for an exterminator in Quebec: what exists',
      description: 'We found no general subsidy in Quebec. If you rent, the landlord usually pays. See the programs we checked, who to call and where to get help preparing.',
      cardText: 'The programs we checked one by one, who to call if you rent, and help getting the home ready.',
      heading: "Can't afford an exterminator? The help that exists in Quebec",
      summary: 'We found no Quebec government, Montreal or Laval program that pays an exterminator to treat a private home (checked December 25, 2026). If you rent, the bill usually goes to the landlord. In a unit run by the Montreal housing office, treatment is free for you.',
      sections: [
        {
          heading: 'If you rent, write to the landlord before you pay',
          blocks: [
            'The landlord has to keep the dwelling fit to live in, and the [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/en/the-dwelling/unsanitary-conditions) (TAL), the rental board, names mice, rats, cockroaches, ants and bed bugs as examples of unsanitary conditions. Montreal asks tenants not to treat the problem themselves.',
            {
              steps: [
                'Write to your landlord today, with photos. Our [sample notice](guide/who-pays-exterminator) is ready to copy.',
                'If nothing happens, call 311 in Montreal, Laval or Longueuil. In Montreal, the city can inspect. In an emergency, or when a deadline has passed, it [may do the work and bill the owner](https://montreal.ca/en/articles/rental-unit-inspection-what-to-expect-98463).',
                'You can also apply to the TAL. It costs [$60 to $94](https://www.tal.gouv.qc.ca/en/filing-an-application/costs-exigible), depending on the application and your rent. It is free if you receive last-resort financial assistance.',
                "In a unit run by the Office municipal d'habitation de Montréal, call 514 872-6646. Inspection and extermination are [free for tenants](https://www.omhm.qc.ca/sites/default/files/publications/guidelocataire2023F_FINAL.pdf) (in French). Elsewhere, call your own housing office.",
              ],
            },
          ],
        },
        {
          heading: 'The programs we checked',
          blocks: [
            {
              table: {
                caption: 'Official pages read on December 25, 2026',
                head: ['Program', 'What it pays for', 'Extermination'],
                rows: [
                  ['Social assistance [special benefits](https://www.quebec.ca/en/family-and-support-for-individuals/social-assistance-programs-financial-assistance/benefit-amounts-and-payment-dates/additional-amounts/obtaining-special-benefits)', 'Glasses, dental care, moving and other specific needs', 'Not on the list in the [regulation](https://www.legisquebec.gouv.qc.ca/fr/document/rc/A-13.1.1,%20r.%201) (in French)'],
                  ['[RénoRégion](https://www.quebec.ca/habitation-territoire/construction-renovation/renovation-residentielle/programme-renoregion) (in French)', 'Major defects in a house, in rural areas', 'No. Montreal, Laval and Longueuil do not qualify'],
                  ['[RénoPlex](https://montreal.ca/en/programs/renoplex-renovation-subsidies-buildings-1-to-5-dwellings), in Montreal', 'Foundations, roofing, doors and windows, depending on the value of the building', 'Not on the list of work'],
                  ["Laval's [aid for owners](https://www.laval.ca/aides-subventions/habitation-logement/aides-financieres-habitation/aides-financieres-proprietaires/) (in French)", 'Adapting a home for a person with a disability, heritage, heating', 'Not in any of the four programs'],
                  ['[Home-support tax credit](https://www.revenuquebec.ca/en/citizens/tax-credits/tax-credit-for-home-support-services-for-seniors/house-eligible-services/), age 70 and over', 'Housekeeping, snow removal, chimney sweeping', 'Not mentioned. Ask Revenu Québec before you count on it'],
                ],
              },
            },
            'We also searched for "extermination" in the 211 directory. It returns four listings, and none of them offers money for a treatment in your home. For Longueuil we found nothing, but we could not read all of the city\'s pages. Ask 311.',
          ],
        },
        {
          heading: 'Help with letters, preparation and your rights',
          blocks: [
            {
              list: [
                'If you have bed bugs or other insects and cannot get the home ready on your own, the city of Montreal and its housing office [help vulnerable households](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/SalubriteLogements_BottinDesPartenaires.pdf) (in French) that have nobody around them. Call 311 and ask for an inspection, because the inspector is the one who can make the request. The document is from June 2024 and says nothing about cost, so ask.',
                'A housing committee explains your rights and can help you write the formal notice to your landlord. [Find the one for your area](https://rclalq.qc.ca/en/).',
                '[211](https://www.211qc.ca/en) helps you find a group in Greater Montreal. The call is free and confidential, at any hour.',
                'If there are too many things in your home, or if it is all too much, call the psychosocial intake desk at your CLSC. They can point you to a group.',
              ],
            },
          ],
        },
        {
          heading: 'If you own your home and money is tight',
          blocks: [
            'Get the insect or animal identified first, so that you do not pay for a treatment you do not need. [Send us a photo](whatsapp). The inspection and the quote are free.',
            {
              list: [
                'For a few mice, start with [well-placed traps](guide/get-rid-of-mice) and [seal the holes](guide/seal-out-mice).',
                'For bed bugs, do not buy a spray can. The insecticide can scatter them into other rooms. Keep that money for the treatment.',
                'Before you sign, ask for the total price, the number of visits and the warranty in writing. Our guide to [choosing an exterminator](guide/choose-exterminator) lists the questions.',
                'In a condo, write to the syndicate. It looks after the [common areas](guide/condo-pests).',
              ],
            },
            'With us, a treatment starts at $120 for [mice](pest/mice), rats, cockroaches or ants, and at $150 for [bed bugs](pest/bed-bugs), taxes included. A second bed bug treatment is $75. The other [prices](prices) are online.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I am on social assistance. Is there anything for me?',
          answer: "The regulation provides nothing for an exterminator. If you have to move because the dwelling is unsanitary, a special benefit pays [up to $200](https://www.quebec.ca/en/family-and-support-for-individuals/social-assistance-programs-financial-assistance/benefit-amounts-and-payment-dates/additional-amounts/obtaining-special-benefits/moving). Under the Social Assistance Program, you must have received benefits for at least 6 months in a row. That condition does not apply to the Social Solidarity Program ([sections 93 and 161 of the regulation](https://www.legisquebec.gouv.qc.ca/fr/document/rc/A-13.1.1,%20r.%201), in French). Get Services Québec's authorization first, then attach your proof, such as a report that the dwelling is unsanitary. Call 514 873-4000 in Montreal or 1 877 767-8773 elsewhere.",
        },
        {
          question: 'Can my landlord kick me out for complaining?',
          answer: 'A tenant can be evicted only in the cases set out in the law, under article 1936 of the [Civil Code](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf) (in French). Article 1899 also forbids a landlord from refusing to respect your rights as a tenant only because you used a right that the residential lease rules give you. The Tribunal can then award punitive damages. Keep your messages and talk to a housing committee.',
        },
        {
          question: 'Can I pay for it myself and get the money back?',
          answer: 'Do not count on it without asking the TAL first. Pests are not among its examples of urgent repairs that a tenant can pay for and then take off the rent. Our guide on [who pays the exterminator](guide/who-pays-exterminator) explains the rule.',
        },
        {
          question: 'I saw a rat control rebate online. Can I get it?',
          answer: 'Check which town it is for. [Lakeshore, Ontario](https://www.lakeshore.ca/RatProgram) is refunding half the bill in 2026, up to $200, for property owners in that municipality, as long as the program still has money. We found nothing like it in Montreal or Laval.',
        },
      ],
    },
  },
};

export default helpToPay;
