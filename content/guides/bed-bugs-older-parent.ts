import type { Guide } from '../types';

const bedBugsOlderParent: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'bed-bugs',
  related: ['guide/prepare-bed-bug-treatment', 'guide/bed-bugs-in-couch', 'guide/help-to-pay', 'guide/after-treatment', 'pest/bed-bugs'],
  sources: [
    { label: 'Direction régionale de santé publique de Montréal, guide sur les punaises de lit chez les aînés (2025)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
    { label: 'Direction régionale de santé publique de Montréal, vermine dans les résidences privées pour aînés (2019)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_SalubriteMV_FicheInformationVerificationVermine.pdf' },
    { label: "CIUSSS du Centre-Sud-de-l'Île-de-Montréal, bottin des partenaires en salubrité, juin 2024 (PDF)", url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/SalubriteLogements_BottinDesPartenaires.pdf' },
    { label: 'Gouvernement du Québec, résidences privées pour aînés', url: 'https://www.quebec.ca/habitation-territoire/location/residences-privees-aines' },
    { label: 'Ville de Montréal, comment se débarrasser des punaises de lit', url: 'https://montreal.ca/articles/comment-se-debarrasser-des-punaises-de-lit-98709' },
    { label: 'Gouvernement du Québec, services de soutien à domicile', url: 'https://www.quebec.ca/famille-et-soutien-aux-personnes/inaptitude-perte-autonomie/services-soutien-domicile' },
  ],
  text: {
    fr: {
      title: 'Punaises de lit chez un parent âgé : comment aider',
      description: "Quoi vérifier chez un parent âgé qui a peut-être des punaises de lit, qui prévenir et qui peut préparer le logement s'il ne peut pas le faire.",
      cardText: 'Quoi regarder pendant une visite, qui prévenir et qui peut préparer le logement à sa place.',
      heading: "Punaises de lit chez un parent âgé : comment l'aider",
      summary: "Regardez son lit et son fauteuil vous-même, car une personne âgée réagit souvent moins aux piqûres. Prévenez ensuite le propriétaire ou la résidence, qui doit faire venir un exterminateur. Si votre parent ne peut pas préparer le logement, un proche, un employé de la résidence ou, dans certains cas, la Ville peut aider.",
      sections: [
        {
          heading: "Quoi vérifier, même s'il n'a aucune piqûre",
          blocks: [
            "Selon la [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf), les aînés sont moins susceptibles de réagir aux piqûres. Un problème de vision ou un trouble cognitif peut aussi les empêcher de repérer les insectes. Demandez à votre parent si vous pouvez regarder. Mettez des vêtements pâles et apportez une lampe de poche.",
            {
              checklist: [
                'Draps et taies : petites taches de sang séché',
                'Matelas, de tous les côtés et sous les plis : points noirs, peaux vides, œufs',
                'Cadre et tête de lit : joints et trous de vis',
                "Fauteuil où il s'assoit le plus souvent : coutures, plis et dessous du siège",
                'Marchette, canne ou fauteuil roulant : joints, siège et sacoche',
                'Plinthes, prises de courant et calorifère près du lit',
                'Insecte trouvé : le garder dans un pot de pilules vide ou un sac Ziploc',
              ],
            },
            "Une punaise adulte est brune, plate et grosse comme un pépin de pomme. En cas de doute, [envoyez-nous une photo](whatsapp). Vous risquez très peu d'en rapporter chez vous après avoir regardé, d'après la santé publique, puisqu'elles ne sautent pas et ne volent pas.",
          ],
        },
        {
          heading: 'En parler sans lui faire honte',
          blocks: [
            "Dites-lui d'abord que la propreté n'a rien à y voir. Les punaises arrivent dans une valise, sur un meuble usagé ou par le logement voisin. Dans un [sondage](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_SalubriteMV_FicheInformationVerificationVermine.pdf) de la santé publique de Montréal publié en 2019, 64 % des résidences pour aînés avaient eu des punaises, des rongeurs ou des coquerelles en cinq ans.",
            "La honte et l'anxiété sont fréquentes, et votre parent peut craindre de perdre ses meubles ou vos visites. Expliquez-lui la suite :",
            {
              list: [
                "le propriétaire ou la résidence appelle l'exterminateur",
                "on ne jette ni le lit ni le fauteuil avant d'avoir demandé au technicien",
                "quelqu'un l'aide à préparer les pièces",
                'il sort pendant quelques heures, puis il revient dormir dans son lit',
              ],
            },
            "Ne vaporisez pas de produit acheté au magasin, même pour le rassurer. La [Ville de Montréal](https://montreal.ca/articles/comment-se-debarrasser-des-punaises-de-lit-98709) demande aux locataires de ne pas traiter eux-mêmes.",
          ],
        },
        {
          heading: 'Qui prévenir, et ce que la résidence doit faire',
          blocks: [
            {
              table: {
                caption: 'Le premier appel, selon le logement',
                head: ['Où il habite', 'Qui prévenir', 'La suite'],
                rows: [
                  ['Appartement loué à Montréal', 'Le propriétaire, tout de suite', "Il doit appeler un exterminateur qualifié. S'il ne fait rien, appelez le 311"],
                  ['Résidence privée pour aînés (RPA)', 'La direction de la résidence', "La résidence agit comme propriétaire, et l'extermination est à ses frais"],
                  ['HLM à Montréal', "L'Office municipal d'habitation, 514 872-6646", "Demandez l'inspection et l'aide à la préparation"],
                  ['Sa propre maison', 'Un exterminateur', "Faites inspecter avant d'accepter un traitement"],
                ],
              },
            },
            "Dans une RPA, votre parent doit laisser l'exterminateur entrer et préparer son logement. La santé publique recommande à la résidence de s'assurer qu'il reçoit de l'aide pour le faire, et d'inspecter les logements de chaque côté, au-dessus et en dessous.",
            "Vous pouvez envoyer ce message au propriétaire ou à la résidence :",
            {
              letter: "Objet : punaises de lit, logement [numéro]\n\nBonjour,\n\nLe [date], nous avons trouvé [un insecte / des points noirs] dans [la pièce], chez [nom], au [adresse]. Une photo est jointe.\n\nMerci de faire venir un exterminateur et de faire vérifier les logements voisins. [Nom] ne peut pas soulever de sacs ni déplacer de meubles. Dites-nous qui l'aidera à préparer le logement et quel jour le traitement est prévu.\n\nJ'écris avec son accord. Vous pouvez me joindre au [téléphone] ou au [courriel].\n\n[Votre nom]",
            },
            "Si une RPA ne fait rien, votre parent peut [porter plainte](https://www.quebec.ca/habitation-territoire/location/residences-privees-aines) au commissaire aux plaintes et à la qualité des services. Un centre d'assistance et d'accompagnement aux plaintes l'aide gratuitement à écrire sa plainte.",
          ],
        },
        {
          heading: "S'il ne peut pas soulever les sacs ni les meubles",
          blocks: [
            "Dites-le à l'exterminateur avant de fixer la date. La [liste de préparation](guide/prepare-bed-bug-treatment) demande de vider les tiroirs, de passer le linge à la sécheuse et d'éloigner les meubles des murs. Pour trouver des bras :",
            {
              list: [
                "À la résidence, demandez si un employé peut aider et si c'est facturé.",
                "À Montréal, la Ville et l'Office d'habitation [aident les ménages vulnérables](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/SalubriteLogements_BottinDesPartenaires.pdf) qui n'ont personne autour d'eux. Appelez le 311 et demandez une inspection. L'inspecteur peut ensuite faire la demande d'aide.",
                "Le CLSC évalue les besoins de [soutien à domicile](https://www.quebec.ca/famille-et-soutien-aux-personnes/inaptitude-perte-autonomie/services-soutien-domicile), qui peut comprendre de l'aide domestique. Demandez si la préparation est couverte.",
                "Le [211](https://www.211qc.ca/) répond jour et nuit et cherche un organisme dans son quartier.",
                "Si vous êtes à bout, [Info-aidant](https://www.lappui.org/fr/) écoute et dirige les proches aidants au 1 855 852-7784, du lundi au vendredi, de 8 h à 18 h. C'est gratuit.",
              ],
            },
          ],
        },
        {
          heading: 'Médicaments, marchette et sommeil le jour du traitement',
          blocks: [
            "Préparez un sac avec ses médicaments, ses lunettes, ses appareils auditifs et des vêtements sortis de la sécheuse. Pour un [traitement à la chaleur](guide/bed-bug-heat-treatment), on sort d'habitude les médicaments du logement, selon [Virginia Tech](https://www.pubs.ext.vt.edu/ENTO/ento-583/ento-583.html). Demandez la liste complète à l'entreprise. Pour un médicament qui se garde au frigo, demandez à son pharmacien comment le transporter.",
            "Une marchette ou un fauteuil roulant infesté promène les punaises dans l'immeuble. Montrez-les au technicien et demandez comment les traiter. La santé publique parle d'un congélateur sous -18 °C pendant 3,5 jours, mais ceux des maisons ne sont généralement pas assez froids.",
            "Demandez un rendez-vous le matin, comme la santé publique le conseille, pour qu'il puisse dormir chez lui. Elle demande d'attendre au moins 6 heures avant de rentrer, et jusqu'à 12 heures avec un problème respiratoire ou une allergie. Santé Canada conseille [12 heures à tout le monde](guide/after-treatment). Si le technicien donne un délai plus long, respectez-le. Votre parent devrait ensuite éviter de marcher pieds nus dans les pièces traitées pendant au moins 48 heures.",
            "Chez nous, l'inspection est gratuite et on vous donne le prix du traitement contre les [punaises de lit](pest/bed-bugs) avant de commencer. Personne n'est obligé de l'accepter.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Peut-il venir dormir chez moi en attendant?',
          answer: "Pour les heures d'attente, oui, avec des vêtements passés à la sécheuse au cycle le plus chaud pendant 30 minutes. Pour les semaines qui suivent, Santé Canada conseille de [garder la même chambre](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-assurer-qu-elles-reviendront-pas.html), car les punaises qui restent peuvent suivre la personne ailleurs.",
        },
        {
          question: "Une résidence peut-elle refuser quelqu'un qui a des punaises?",
          answer: "La santé publique de Montréal écrit que l'accès à un logement ne devrait en aucun cas être refusé pour cette raison. Son guide propose plutôt de vérifier les biens avant l'emménagement. Si on vous dit non, demandez la raison par écrit.",
        },
        {
          question: "Mon parent ne veut pas laisser entrer l'exterminateur. Que faire?",
          answer: "Demandez-lui ce qui l'inquiète et proposez d'être là ce jour-là. Un locataire doit permettre le traitement. Si la situation vous dépasse ou s'il y a trop d'objets dans le logement, l'accueil psychosocial de son CLSC peut l'évaluer et le diriger vers un organisme.",
        },
        {
          question: 'Combien de traitements faut-il prévoir?',
          answer: "Au moins deux dans la plupart des cas, parce que les pesticides ne détruisent généralement pas les œufs. La santé publique recommande un suivi environ tous les 15 jours. Pour elle, le problème est réglé après trois contrôles sans punaise, à 14 jours d'intervalle.",
        },
      ],
    },
    en: {
      title: "Bed bugs at an older parent's home: how to help",
      description: 'What to check when an older parent may have bed bugs, who to notify, and who can get the home ready if they cannot lift bags or furniture.',
      cardText: 'What to check on a visit, who to notify, and who can get the home ready for them.',
      heading: "Bed bugs at an older parent's home: how to help",
      summary: 'Check the bed and the armchair yourself, because older people often react less to bites. Then tell the landlord or the residence, who must bring in an exterminator. If your parent cannot get the home ready, a relative, a residence employee or, in some cases, the City can help.',
      sections: [
        {
          heading: 'What to check, even if there are no bites',
          blocks: [
            'Older people are less likely to react to bites, according to [Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French). Poor eyesight or a cognitive impairment can also keep them from spotting the insects. Ask your parent if you can take a look. Wear light-coloured clothes and bring a flashlight.',
            {
              checklist: [
                'Sheets and pillowcases: small stains of dried blood',
                'Mattress, on every side and under the folds: black dots, empty skins, eggs',
                'Bed frame and headboard: joints and screw holes',
                'The armchair they use most: seams, folds and the underside of the seat',
                'Walker, cane or wheelchair: joints, seat and bag',
                'Baseboards, electrical outlets and the heater near the bed',
                'Any insect you find: keep it in an empty pill bottle or a Ziploc bag',
              ],
            },
            'An adult bed bug is brown, flat and the size of an apple seed. If you are not sure, [send us a photo](whatsapp). The risk of taking any home after looking is very low, public health says, since they do not jump or fly.',
          ],
        },
        {
          heading: 'Talking about it without shame',
          blocks: [
            "Start by saying that this has nothing to do with being clean. Bed bugs arrive in a suitcase, on used furniture or from the unit next door. In a Montreal public health [survey](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_SalubriteMV_FicheInformationVerificationVermine.pdf) published in 2019 (in French), 64% of seniors' residences had had bed bugs, rodents or cockroaches within five years.",
            'Shame and anxiety are common, and your parent may be afraid of losing their furniture or your visits. Explain what happens next:',
            {
              list: [
                'the landlord or the residence calls the exterminator',
                'nobody throws out the bed or the armchair before asking the technician',
                'someone helps get the rooms ready',
                'they go out for a few hours, then come back and sleep in their own bed',
              ],
            },
            'Do not spray a store-bought product, even to reassure them. The [City of Montreal](https://montreal.ca/en/articles/how-to-get-rid-bed-bugs-98709) asks tenants not to do the treatment themselves.',
          ],
        },
        {
          heading: 'Who to notify, and what a residence must do',
          blocks: [
            {
              table: {
                caption: 'The first call, by type of home',
                head: ['Where they live', 'Who to notify', 'What comes next'],
                rows: [
                  ['Rented apartment in Montreal', 'The landlord, right away', 'They must call a qualified exterminator. If they do nothing, call 311'],
                  ["Private seniors' residence (RPA)", 'The management', 'The residence is the landlord and pays for the extermination'],
                  ['Low-rental housing (HLM) in Montreal', 'The municipal housing office, 514 872-6646', 'Ask for an inspection and for help getting ready'],
                  ['Their own house', 'An exterminator', 'Get an inspection before agreeing to a treatment'],
                ],
              },
            },
            'In an RPA, your parent has to let the exterminator in and get the unit ready. Public health recommends that the residence make sure they get help with that, and that it inspect the units on each side, above and below.',
            'You can send this message to the landlord or the residence:',
            {
              letter: 'Subject: bed bugs, unit [number]\n\nHello,\n\nOn [date], we found [an insect / black dots] in [the room] at the home of [name], [address]. A photo is attached.\n\nPlease bring in an exterminator and have the neighbouring units checked. [Name] cannot lift bags or move furniture. Tell us who will help get the unit ready and what day the treatment is planned.\n\nI am writing with their consent. You can reach me at [phone] or [email].\n\n[Your name]',
            },
            'If an RPA does nothing, your parent can [file a complaint](https://www.quebec.ca/en/housing-territory/renting/private-seniors-residences) with the service quality and complaints commissioner. A complaint assistance and support centre will help write it, free of charge.',
          ],
        },
        {
          heading: 'If they cannot lift bags or furniture',
          blocks: [
            'Tell the exterminator before you set the date. The [preparation checklist](guide/prepare-bed-bug-treatment) involves emptying drawers, putting the laundry through the dryer and pulling furniture away from the walls. To find extra hands:',
            {
              list: [
                'At a residence, ask whether an employee can help and whether there is a charge.',
                'In Montreal, the City and the housing office [help vulnerable households](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/SalubriteLogements_BottinDesPartenaires.pdf) (in French) that have nobody around them. Call 311 and ask for an inspection. The inspector can then put in the request for help.',
                'The CLSC, the local community health centre, assesses needs for [home support](https://www.quebec.ca/en/family-and-support-for-individuals/loss-of-independence/loss-of-independence), which can include domestic help. Ask whether getting ready for a treatment is covered.',
                '[211](https://www.211qc.ca/en) answers day and night and looks for a community group in their area.',
                'If you are worn out, the [Caregiver Support Helpline](https://www.lappui.org/en/) listens and refers family caregivers at 1 855 852-7784, Monday to Friday, 8 a.m. to 6 p.m. It is free.',
              ],
            },
          ],
        },
        {
          heading: 'Medication, walkers and sleep on treatment day',
          blocks: [
            'Pack a bag with their medication, glasses, hearing aids and clothes straight from the dryer. For a [heat treatment](guide/bed-bug-heat-treatment), medication is usually taken out of the home, according to [Virginia Tech](https://www.pubs.ext.vt.edu/ENTO/ento-583/ento-583.html). Ask the company for its full list. If a drug has to stay in the fridge, ask their pharmacist how to carry it.',
            'An infested walker or wheelchair carries bed bugs around the building. Show it to the technician and ask how to treat it. Public health mentions a freezer below -18 °C for 3.5 days, but says home freezers are generally not cold enough.',
            'Ask for a morning appointment, as public health advises, so your parent can sleep at home that night. It asks people to wait at least 6 hours before going back in, and up to 12 with a breathing problem or allergies. Health Canada advises [12 hours for everyone](guide/after-treatment). If the technician gives a longer time, follow it. After that, your parent should avoid walking barefoot in the treated rooms for at least 48 hours.',
            'With us, the inspection is free, and you hear the price of the [bed bug](pest/bed-bugs) treatment before anything starts. Nobody has to accept it.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can they sleep at my place in the meantime?',
          answer: "For the waiting hours, yes, in clothes that went through the hottest dryer cycle for 30 minutes. For the weeks after that, Health Canada advises [keeping the same bedroom](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-make-sure-they-don-t-come-back.html), because any surviving bugs can follow a person elsewhere.",
        },
        {
          question: 'Can a residence turn someone away because of bed bugs?',
          answer: 'Montreal public health writes that access to a unit should never be refused for that reason. Its guide suggests checking belongings before the move instead. If you are told no, ask for the reason in writing.',
        },
        {
          question: 'My parent will not let the exterminator in. What can I do?',
          answer: "Ask what worries them and offer to be there that day. A tenant has to allow the treatment. If it is more than you can handle, or there are too many things in the home, the psychosocial intake desk at their CLSC can assess the situation and refer them to a group.",
        },
        {
          question: 'How many treatments should we plan for?',
          answer: 'At least two in most cases, because pesticides generally do not kill the eggs. Public health recommends a follow-up about every 15 days. It considers the problem solved after three checks with no bed bugs, 14 days apart.',
        },
      ],
    },
  },
};

export default bedBugsOlderParent;
