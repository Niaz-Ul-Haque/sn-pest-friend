import type { Guide, Localized } from '../types';

export const LANDLORD_LETTER: Localized = {
  fr: `[Ville et date]. Par courrier recommandé. À : [nom et adresse du propriétaire].

Objet : mise en demeure, présence de [parasite] au [adresse et numéro du logement]. Sous toutes réserves.

Depuis le [date], je vois des [souris, coquerelles ou punaises de lit] dans [pièces]. Je vous en ai parlé le [date] par [téléphone ou texto]. Des photos sont jointes.

Je vous demande de faire inspecter et traiter le logement par une entreprise de gestion parasitaire titulaire d'un permis, dans les 10 jours ouvrables suivant la réception de cette lettre. Je donnerai accès au logement après un avis de 24 heures et je suivrai les consignes de préparation.

Si rien n'est fait dans ce délai, je pourrai porter plainte à la Ville et m'adresser au Tribunal administratif du logement, sans autre avis.

[Nom, adresse, téléphone, courriel et signature]`,
  en: `[City and date]. By registered mail. To: [landlord name and address].

Subject: formal notice, [pest] at [address and unit number]. Without prejudice.

Since [date], I have been seeing [mice, cockroaches or bed bugs] in [rooms]. I told you about it on [date] by [phone or text]. Photos are attached.

I am asking you to have the dwelling inspected and treated by a pest control company that holds a permit, within 10 working days of receiving this letter. I will give access with 24 hours' notice and follow the preparation instructions.

If nothing is done by then, I may file a complaint with the city and apply to the Tribunal administratif du logement without further notice.

[Name, address, phone, email and signature]`,
};

const whoPaysExterminator: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'mice',
  related: ['guide/choose-exterminator', 'guide/prepare-bed-bug-treatment', 'pest/bed-bugs', 'pest/cockroaches', 'pest/mice'],
  sources: [
    { label: 'Tribunal administratif du logement, insalubrité', url: 'https://www.tal.gouv.qc.ca/fr/le-logement/insalubrite' },
    { label: "Tribunal administratif du logement, résumés de décisions sur l'état du logement", url: 'https://www.tal.gouv.qc.ca/fr/resumes-decisions-etat-logement' },
    { label: 'Éducaloi, qui est responsable quand un logement est infesté', url: 'https://educaloi.qc.ca/actualites-juridiques/des-souris-et-des-hommes-qui-est-responsable-lorsquun-logement-est-infeste-de-vermine-ou-de-rongeurs/' },
    { label: 'Ville de Montréal, demander une inspection dans un logement', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement' },
    { label: 'Ville de Laval, règlement L-12519 sur le logement (PDF)', url: 'https://www.laval.ca/wp-content/uploads/2024/12/reglement-l-12519.pdf' },
    { label: 'Direction régionale de santé publique de Montréal, punaises de lit', url: 'https://santepubliquemontreal.ca/conseils-et-prevention/conseils/punaises-de-lit' },
  ],
  text: {
    fr: {
      title: "Qui paie l'exterminateur, locataire ou propriétaire?",
      description: "Au Québec, le propriétaire paie dans la plupart des cas. Voyez les exceptions, les délais à Montréal, Laval et Longueuil, et un modèle d'avis à copier.",
      cardText: 'La règle au Québec, les exceptions et un avis à copier pour votre propriétaire.',
      heading: "Qui doit payer l'exterminateur, le propriétaire ou le locataire?",
      summary: "Au Québec, c'est en général le propriétaire, parce qu'il doit garder le logement habitable. Le locataire doit l'aviser dès qu'il voit un parasite et préparer les pièces. Il peut avoir à rembourser la facture si sa faute est prouvée, par exemple s'il a trop attendu avant d'en parler.",
      sections: [
        {
          heading: 'La règle de base',
          blocks: [
            "Le propriétaire doit maintenir le logement en bon état d'habitabilité pendant tout le bail. Le [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/fr/le-logement/insalubrite) (TAL) cite les coquerelles, les punaises de lit, les fourmis, les rats et les souris comme exemples d'insalubrité. [Éducaloi](https://educaloi.qc.ca/actualites-juridiques/des-souris-et-des-hommes-qui-est-responsable-lorsquun-logement-est-infeste-de-vermine-ou-de-rongeurs/) le dit directement aux propriétaires : lutter contre ces nuisibles est leur responsabilité.",
            "De son côté, le locataire garde le logement propre et signale un problème sérieux dès qu'il le voit. Il doit aussi laisser entrer l'exterminateur.",
            "Ce guide donne de l'information générale et ne remplace pas un avis juridique. Pour votre situation, adressez-vous au TAL ou consultez Éducaloi.",
          ],
        },
        {
          heading: 'Quatre décisions du Tribunal',
          blocks: [
            {
              table: {
                caption: 'Causes résumées par le TAL sur son site',
                head: ['Cause', "Ce qui s'est passé", 'Résultat'],
                rows: [
                  ['Savard c. Clerveau, 2023', "Des locataires n'ont pas signalé les coquerelles dans un délai raisonnable.", "Ils ont dû rembourser la facture d'extermination de 605 $."],
                  ['Dhayne c. Ratto, 2024', 'Une propriétaire reprochait la vermine à ses locataires, sans prouver leur négligence.', 'Le Tribunal a rejeté ce reproche et refusé de mettre fin au bail.'],
                  ['Royer c. Groupe immobilier Eddy Savoie inc., 2022', "Selon le bail, la locataire payait si des punaises de lit étaient trouvées dans les 6 mois après son arrivée.", 'La clause était sans effet. La locataire a aussi obtenu 15 % de moins de loyer pour cinq mois, parce que le problème avait trop duré.'],
                  ['Diouf c. Étienne, 2023', "Le propriétaire a laissé son concierge traiter. Il a engagé un exterminateur seulement quand la Ville l'y a obligé.", "Loyer réduit de 200 $ par mois jusqu'à la fin de l'infestation, plus 2 000 $ en dommages."],
                ],
              },
            },
            "Tous les [résumés du TAL](https://www.tal.gouv.qc.ca/fr/resumes-decisions-etat-logement) sont en ligne. Chaque cause dépend de la preuve, alors gardez vos photos et vos messages.",
          ],
        },
        {
          heading: 'Comment aviser votre propriétaire',
          blocks: [
            {
              steps: [
                "Prenez des photos. Notez la date, la pièce et ce que vous avez vu.",
                "Appelez ou textez le propriétaire le jour même. Pour des punaises de lit, Montréal demande de l'aviser immédiatement.",
                "Envoyez ensuite un avis écrit. À LaSalle, à Lachine et sur le Plateau, la [page de la Ville](https://montreal.ca/demander-une-inspection-dans-un-logement) demande un courrier recommandé et un délai de 10 jours ouvrables.",
                "Gardez une copie, le reçu de Postes Canada et les photos. La Ville prévient que sans preuve de l'avis, votre cause au TAL pourrait être rejetée.",
                "Ne traitez pas vous-même. La Ville le demande aux locataires, y compris pour les punaises de lit.",
                "Si le propriétaire ne bouge pas, appelez le 311. Vous pouvez saisir le TAL en même temps ou après.",
              ],
            },
            "Si la lettre vous bloque, composez le 211. On vous dirigera vers un organisme qui peut vous aider à l'écrire.",
          ],
        },
        {
          heading: "Un modèle d'avis à copier",
          blocks: [
            "Remplacez ce qui est entre crochets. Pour une [mise en demeure](https://www.tal.gouv.qc.ca/fr/le-logement/mise-en-demeure), le TAL considère 10 jours comme un délai raisonnable.",
            { letter: LANDLORD_LETTER.fr },
          ],
        },
        {
          heading: 'Les délais à Montréal, à Laval et à Longueuil',
          blocks: [
            {
              table: {
                caption: 'Qui fait quoi, selon la ville',
                head: ['Ville', 'Le locataire', 'Le propriétaire', 'Plainte'],
                rows: [
                  ['Montréal', "Avis écrit avec un délai de 10 jours ouvrables dans la plupart des arrondissements. Dans Rosemont-La Petite-Patrie et Ahuntsic-Cartierville, on demande plutôt d'agir dans les meilleurs délais.", "Pour des punaises de lit, il appelle un exterminateur immédiatement et le laisse visiter tout l'immeuble.", '311'],
                  ['Laval', "Pour des punaises de lit, il avise le propriétaire sans délai.", "Il avise la Ville par écrit et engage une entreprise certifiée en 7 jours au plus. Le traitement a lieu de 7 à 10 jours après la signature.", '311 ou 450 978-8000'],
                  ['Longueuil', 'Avis écrit si le propriétaire ne répond pas. Il faut prévoir 10 jours.', "Il fait corriger le problème.", '311'],
                ],
              },
            },
            "Les règles de Laval viennent du [règlement L-12519](https://www.laval.ca/wp-content/uploads/2024/12/reglement-l-12519.pdf), dans sa version codifiée de janvier 2019. Celles de Longueuil viennent d'un [dépliant de Santé Montérégie](https://extranet.santemonteregie.qc.ca/app/uploads/2024/02/depliant-trajectoire-logement-insalubre.pdf). À Longueuil, il peut s'écouler plusieurs semaines entre deux étapes après l'appel au 311.",
          ],
        },
        {
          heading: 'Accès au logement et jour du traitement',
          blocks: [
            "Pour inspecter ou faire des travaux, le propriétaire donne un avis de 24 heures, verbal ou écrit. Les travaux se font entre 7 h et 19 h. Une réparation urgente ne demande pas d'avis ([règles du TAL](https://www.tal.gouv.qc.ca/fr/le-logement/acces-au-logement-et-visite)). Si un locataire refuse l'accès ou ne prépare rien, le TAL peut lui ordonner de collaborer.",
            "Pendant l'application d'un pesticide, seules les personnes qui font le travail restent sur place. Les animaux sortent aussi. Après un traitement contre les punaises de lit, la [santé publique de Montréal](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/punaises-de-lit) recommande en général d'attendre au moins 6 heures. Ce délai peut monter à 12 heures pour les enfants et les personnes qui ont des problèmes respiratoires ou des allergies, et à 24 heures pour les bébés et les femmes enceintes. Si l'[avis laissé par l'exterminateur](guide/after-treatment) donne une heure plus tardive, suivez l'avis.",
            "Un propriétaire peut nous demander une [soumission gratuite](commercialQuote) pour un seul logement ou pour tout l'immeuble.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Puis-je engager un exterminateur et déduire la facture du loyer?',
          answer: "Parlez-en au TAL avant. Un locataire peut faire faire des [réparations urgentes et nécessaires](https://www.tal.gouv.qc.ca/fr/le-logement/reparations-urgentes-et-necessaires) si le propriétaire, avisé, n'agit pas, puis retenir le montant sur le loyer s'il refuse de rembourser. Les exemples du TAL sont des fuites, du câblage défectueux ou une panne de chauffage. Les parasites n'y figurent pas.",
        },
        {
          question: 'Puis-je partir ou arrêter de payer mon loyer à cause des punaises de lit?',
          answer: "C'est risqué. On peut quitter un logement impropre à l'habitation si on avise le propriétaire avant le départ ou dans les 10 jours suivants. Mais en 2019, dans Chabot-Fournier c. Gagné, le Tribunal a jugé que les punaises ne rendaient pas le logement impropre et que le propriétaire avait bien géré la situation. Les locataires partis ont dû payer trois mois de loyer. Demandez plutôt une baisse de loyer au TAL.",
        },
        {
          question: 'Des souris rendent-elles un logement insalubre?',
          answer: "Parfois. Le TAL les cite parmi ses exemples d'insalubrité, mais il distingue un logement en mauvais état d'un logement impropre à l'habitation. En 2018, dans Mabrouki c. Assad, des rats et des souris menaçaient sérieusement la santé et la sécurité des occupants. Le bail a pris fin et les locataires ont été dédommagés.",
        },
        {
          question: "Le propriétaire doit-il déclarer une infestation avant la signature du bail?",
          answer: "Oui, selon une décision de 2019, Lumande c. Raamco International Properties Canadian Ltd. Il y avait des coquerelles et des punaises de lit dans l'immeuble, et le propriétaire devait en informer les locataires à la signature. Posez la question avant de signer et gardez la réponse par écrit.",
        },
      ],
    },
    en: {
      title: 'Who pays the exterminator in Quebec, landlord or tenant?',
      description: 'In Quebec the landlord usually pays. See the exceptions, the deadlines in Montreal, Laval and Longueuil, and a notice you can copy and send today.',
      cardText: 'The rule in Quebec, the exceptions, and a notice you can copy for your landlord.',
      heading: 'Who has to pay for the exterminator, the landlord or the tenant?',
      summary: 'In Quebec it is usually the landlord, who must keep the dwelling fit to live in. The tenant has to report pests right away and prepare the rooms. A tenant who is proven at fault can be made to pay the bill, for example after waiting too long to report the problem.',
      sections: [
        {
          heading: 'The basic rule',
          blocks: [
            'A landlord must keep the dwelling in good habitable condition for the whole lease. The [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/en/the-dwelling/unsanitary-conditions) (TAL), the rental board, names cockroaches, bed bugs, ants, rats and mice as examples of unsanitary conditions. [Éducaloi](https://educaloi.qc.ca/en/legal-news/of-mice-and-men-whos-responsible-when-a-home-is-infested-with-pests-or-rodents/) tells landlords plainly that pest control is their responsibility.',
            'Tenants have duties too. They keep the place clean and report a serious problem when they notice it. They also have to let the exterminator in.',
            'This guide is general information and does not replace legal advice. For your own case, contact the TAL or read Éducaloi.',
          ],
        },
        {
          heading: 'Four rental board decisions',
          blocks: [
            {
              table: {
                caption: 'Cases summarized by the TAL on its website',
                head: ['Case', 'What happened', 'Result'],
                rows: [
                  ['Savard c. Clerveau, 2023', 'Tenants did not report cockroaches within a reasonable time.', 'They had to pay back the $605 extermination bill.'],
                  ['Dhayne c. Ratto, 2024', 'A landlord blamed the tenants for vermin but could not prove they were negligent.', 'The Tribunal rejected that claim and refused to end the lease.'],
                  ['Royer c. Groupe immobilier Eddy Savoie inc., 2022', 'The lease made the tenant pay if bed bugs were found within 6 months of moving in.', 'The clause had no effect. The tenant also got 15% off the rent for five months because the problem had dragged on.'],
                  ['Diouf c. Étienne, 2023', 'The landlord let the janitor do the treatments and hired an exterminator only when the city ordered it.', 'Rent cut by $200 a month until the infestation ended, plus $2,000 in damages.'],
                ],
              },
            },
            'You can read all the [TAL summaries](https://www.tal.gouv.qc.ca/en/summary-decisions-condition-dwelling) online. Each case turns on the evidence, so keep your photos and messages.',
          ],
        },
        {
          heading: 'How to notify your landlord',
          blocks: [
            {
              steps: [
                'Take photos. Write down the date, the room and what you saw.',
                'Call or text your landlord the same day. For bed bugs, Montreal tells tenants to do it immediately.',
                'Follow up in writing. In LaSalle, Lachine and the Plateau, the [city page](https://montreal.ca/en/request-dwelling-inspection) asks for registered mail and a deadline of 10 working days.',
                'Keep a copy, the Canada Post receipt and the photos. The city warns that without proof of notice, your TAL case could be dismissed.',
                'Do not treat it yourself. The city asks tenants not to, and that includes bed bugs.',
                'If your landlord does nothing, call 311. You can go to the TAL at the same time or later.',
              ],
            },
            'If you get stuck on the letter, dial 211. They will refer you to a group that can help you write it.',
          ],
        },
        {
          heading: 'A notice you can copy',
          blocks: [
            'Replace the parts in square brackets. The TAL considers 10 days a reasonable time limit in a [formal notice](https://www.tal.gouv.qc.ca/en/the-dwelling/formal-notice).',
            { letter: LANDLORD_LETTER.en },
          ],
        },
        {
          heading: 'Deadlines in Montreal, Laval and Longueuil',
          blocks: [
            {
              table: {
                caption: 'Who does what, by city',
                head: ['City', 'Tenant', 'Landlord', 'Complaint'],
                rows: [
                  ['Montreal', 'Written notice with a deadline of 10 working days in most boroughs. In Rosemont-La Petite-Patrie and Ahuntsic-Cartierville, you ask for action as soon as possible instead.', 'For bed bugs, calls an exterminator immediately and lets them check the whole building.', '311'],
                  ['Laval', 'For bed bugs, tells the landlord without delay.', 'Tells the city in writing and hires a certified company within 7 days. Treatment takes place 7 to 10 days after the contract is signed.', '311 or 450 978-8000'],
                  ['Longueuil', 'Written notice if the landlord does not respond. Allow 10 days.', 'Has the problem fixed.', '311'],
                ],
              },
            },
            'The Laval rules come from [by-law L-12519](https://www.laval.ca/wp-content/uploads/2024/12/reglement-l-12519.pdf), in the version consolidated in January 2019. The Longueuil ones come from a [Santé Montérégie leaflet](https://extranet.santemonteregie.qc.ca/app/uploads/2024/02/depliant-trajectoire-logement-insalubre.pdf). Both are in French. In Longueuil, several weeks can pass between steps once you have called 311.',
          ],
        },
        {
          heading: 'Access and treatment day',
          blocks: [
            "To inspect or do work, a landlord gives 24 hours' notice, spoken or written. Work happens between 7 a.m. and 7 p.m. Urgent repairs need no notice ([TAL rules](https://www.tal.gouv.qc.ca/en/the-dwelling/access-to-the-dwelling-and-visiting-rights)). If a tenant refuses access or does not prepare the unit, the TAL can order them to cooperate.",
            'Only the people doing the work stay inside while a pesticide is applied. Pets go out too. After a bed bug treatment, [Montreal public health](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/punaises-de-lit) generally recommends waiting at least 6 hours. That can go up to 12 hours for children and people with respiratory problems or allergies, and up to 24 hours for babies and pregnant women. If the [notice your exterminator leaves](guide/after-treatment) gives a later time, follow the notice.',
            'Landlords can ask us for a [free quote](commercialQuote) for one unit or a whole building.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can I hire an exterminator and take the cost off my rent?',
          answer: 'Talk to the TAL first. A tenant can pay for [urgent and necessary repairs](https://www.tal.gouv.qc.ca/en/the-dwelling/urgent-and-necessary-repairs) when the landlord has been told and does not act, then hold back that amount if the landlord refuses to reimburse it. The TAL gives examples such as leaks, faulty wiring and heating failures. Pests are not on its list.',
        },
        {
          question: 'Can I move out or stop paying rent because of bed bugs?',
          answer: 'It is risky. You can leave a dwelling that is unfit to live in if you notify the landlord before you go or within 10 days after. But in 2019, in Chabot-Fournier c. Gagné, the Tribunal found that bed bugs did not make the unit unfit and that the landlord had handled things diligently. The tenants who left owed three months of rent. Ask the TAL for a rent reduction instead.',
        },
        {
          question: 'Do mice make an apartment unfit to live in?',
          answer: 'Sometimes. The TAL lists mice as an unsanitary condition, but it separates a dwelling in poor condition from one that is unfit for habitation. In 2018, in Mabrouki c. Assad, rats and mice were a serious threat to the health and safety of the occupants. The lease ended and the tenants were compensated.',
        },
        {
          question: 'Does a landlord have to disclose pests before I sign?',
          answer: 'Yes, according to a 2019 decision, Lumande c. Raamco International Properties Canadian Ltd. There were cockroaches and bed bugs in the building, and the landlord had to tell the tenants when they signed. Ask before you sign, and get the answer in writing.',
        },
      ],
    },
  },
};

export default whoPaysExterminator;
