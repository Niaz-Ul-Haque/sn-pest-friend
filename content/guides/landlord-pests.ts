import type { Guide } from '../types';

const landlordPests: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'cockroaches',
  related: ['guide/who-pays-exterminator', 'guide/pests-from-neighbours', 'guide/condo-pests', 'guide/after-treatment', 'guide/prepare-bed-bug-treatment', 'guide/whole-building', 'business/property-managers'],
  sources: [
    { label: 'Code civil du Québec, à jour au 9 septembre 2026 (PDF, Éditeur officiel du Québec)', url: 'https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf' },
    { label: 'Tribunal administratif du logement, accès au logement', url: 'https://www.tal.gouv.qc.ca/fr/le-logement/acces-au-logement-et-visite' },
    { label: 'Ville de Montréal, comment se débarrasser des punaises de lit', url: 'https://montreal.ca/articles/comment-se-debarrasser-des-punaises-de-lit-98709' },
    { label: 'Ville de Montréal, règlement 03-096 sur la salubrité des logements, codifié au 1er septembre 2026', url: 'https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96' },
    { label: 'Code de gestion des pesticides, article 48.4 (LégisQuébec)', url: 'https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201' },
    { label: 'Direction régionale de santé publique de Montréal, punaises de lit dans les résidences pour aînés (PDF)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
  ],
  text: {
    fr: {
      title: 'Parasites en logement locatif : guide du propriétaire',
      description: "Vos obligations au Québec, un avis de 24 heures bilingue à copier, un tableau de suivi par logement et quoi faire quand un locataire refuse l'accès.",
      cardText: "Obligations, avis d'accès bilingue à copier, suivi par logement et refus d'un locataire.",
      heading: "Souris, punaises ou coquerelles dans votre immeuble : quoi faire comme propriétaire",
      summary: "Au Québec, vous devez garder vos logements en bon état d'habitabilité, et l'extermination est en général à vos frais. Donnez un avis de 24 heures avant d'entrer, faites vérifier les logements autour et notez tout. Si un locataire refuse l'accès, le Tribunal administratif du logement peut l'ordonner.",
      sections: [
        {
          heading: 'Ce que la loi vous demande',
          blocks: [
            "Les articles 1854, 1864 et 1910 du [Code civil](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf) vous demandent de livrer le logement en bon état, de faire les réparations nécessaires et de le garder habitable pendant tout le bail. L'article 1913 interdit de louer un logement impropre à l'habitation. Pour [Éducaloi](https://educaloi.qc.ca/actualites-juridiques/des-souris-et-des-hommes-qui-est-responsable-lorsquun-logement-est-infeste-de-vermine-ou-de-rongeurs/), lutter contre les punaises de lit, les coquerelles et les souris est votre responsabilité.",
            "À Montréal, si un locataire vous signale des punaises de lit, vous devez [appeler immédiatement un exterminateur qualifié](https://montreal.ca/articles/comment-se-debarrasser-des-punaises-de-lit-98709) et le laisser visiter tout l'immeuble. Le [règlement 03-096](https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96) interdit les rongeurs, les insectes et la vermine dans un logement. Pour une première infraction, l'amende est de 675 $ à 2 700 $ pour un particulier et de 1 350 $ à 5 400 $ pour une entreprise (article 66). Laval a ses propres délais, résumés dans [qui paie l'exterminateur](guide/who-pays-exterminator).",
            {
              table: {
                caption: 'Qui fait quoi',
                head: ['Étape', 'Vous', "L'exterminateur", 'Le locataire'],
                rows: [
                  ['Signalement', "Appelez l'exterminateur", 'Inspecte, y compris autour du logement', 'Avise dans un délai raisonnable (article 1866)'],
                  ['Avant la visite', "Donnez l'avis de 24 heures et les consignes", 'Remet les consignes de préparation', 'Prépare le logement et laisse entrer'],
                  ['Après un pesticide', "Vérifiez que tous ont reçu l'avis", 'Avise les occupants concernés (article 48.4)', "Attend l'heure écrite sur l'avis"],
                  ['Punaises de lit à Montréal', "Donnez accès à tout l'immeuble", '[Déclare son intervention](https://montreal.ca/demarches/declarer-une-intervention-dextermination-de-punaises-de-lit) à la Ville, qui demande de le faire en 5 jours', "Signale tout retour de l'insecte"],
                ],
              },
            },
            "Ces règles ont été vérifiées le 25 décembre 2026, dans la codification du 1er septembre 2026 pour le règlement de Montréal. Ce guide donne de l'information générale et ne remplace pas un avis juridique.",
          ],
        },
        {
          heading: "Entrer dans un logement : l'avis de 24 heures",
          blocks: [
            "L'article 1931 demande un avis de 24 heures avant de vérifier l'état d'un logement loué ou d'y faire des travaux, sauf en cas d'urgence. Le [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/fr/le-logement/acces-au-logement-et-visite) (TAL) précise que l'avis peut être verbal ou écrit.",
            {
              list: [
                'Les travaux se font entre 7 h et 19 h (article 1933).',
                "Une vérification se fait entre 9 h et 21 h (article 1932).",
                "Ces articles ne nomment pas l'extermination. Un rendez-vous entre 9 h et 19 h respecte les deux plages.",
                "Le locataire peut refuser une visite si vous ne pouvez pas être présent (article 1932). Prévoyez d'être là.",
              ],
            },
            "Contre les punaises de lit, il faut laver et ranger beaucoup de choses. Donnez plusieurs jours au locataire, avec les [consignes de préparation](guide/prepare-bed-bug-treatment). À Montréal, l'exterminateur doit d'abord inspecter les logements et les espaces communs, puis aviser les résidents de l'immeuble par écrit au moins 3 jours avant le traitement (article 25.0.1 du règlement).",
          ],
        },
        {
          heading: 'Un avis bilingue à copier',
          blocks: [
            "Votre avis de 24 heures peut être verbal, mais un avis écrit laisse une preuve. Remplacez ce qui est entre crochets et gardez une copie ou une capture d'écran.",
            {
              letter: "AVIS D'ACCÈS AU LOGEMENT\n[Date]\n[Nom du locataire], [adresse et numéro du logement]\n\nNous entrerons dans votre logement le [date], entre [heure] et [heure], pour [inspecter ou traiter] contre [parasite].\nPersonnes présentes : [votre nom] et [entreprise d'extermination].\nAvant la visite : [consignes de préparation].\nSi un pesticide est appliqué, vous et vos animaux devrez sortir. Ne rentrez pas avant l'heure écrite sur l'avis de l'exterminateur.\nCette heure ne vous convient pas, ou vous avez besoin d'aide pour préparer? Appelez [nom] au [téléphone].\n\nNOTICE OF ACCESS TO YOUR DWELLING\n[Date]\n[Tenant's name], [address and unit number]\n\nWe will enter your dwelling on [date], between [time] and [time], to [inspect or treat] for [pest].\n[Your name] and [pest control company] will be there.\nBefore the visit, please [preparation instructions].\nIf a pesticide is applied, you and your pets will have to go out. Do not go back in before the time written on the exterminator's notice.\nIf the time does not suit you, or if you need help preparing, call [name] at [phone].\n\n[Signature]",
            },
            "Après l'application d'un pesticide, il faut un autre avis. L'article 48.4 du [Code de gestion des pesticides](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201) oblige la personne qui a fait le travail à aviser tous les occupants concernés, avec l'heure du retour, le nom du produit et le numéro de permis. Un produit solide dans un piège ou une station fermée en est dispensé. Le guide [après le traitement](guide/after-treatment) montre comment lire cet avis.",
          ],
        },
        {
          heading: 'Faites vérifier les logements autour',
          blocks: [
            "Quand une punaise de lit est trouvée, la [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) recommande d'inspecter les logements de chaque côté, au-dessus et en dessous. On recommence autour de chaque nouveau cas. Le guide est écrit pour les résidences d'aînés, mais la même méthode peut servir dans un immeuble locatif.",
            "Prévoyez aussi une visite de contrôle. À Montréal, l'exterminateur doit revenir entre le 15e et le 30e jour après un traitement contre les punaises (article 25.0.2). [Santé Montérégie](https://extranet.santemonteregie.qc.ca/app/uploads/2024/02/punaises-2020.pdf) recommande une deuxième visite après 2 à 4 semaines.",
            "La préparation compte dans chaque logement. En 2018, dans [Laroche c. SHDM](https://www.tal.gouv.qc.ca/fr/resumes-decisions-etat-logement), le propriétaire avait fait venir des exterminateurs plusieurs fois contre des coquerelles, sans s'assurer que les autres locataires suivaient les consignes. Le locataire a obtenu 30 % de moins de loyer et 2 500 $.",
            "On fait des [soumissions gratuites](commercialQuote) pour un logement ou pour tout l'immeuble. Le guide sur les [parasites du voisin](guide/pests-from-neighbours) explique par où ils passent.",
          ],
        },
        {
          heading: 'Quoi noter pour chaque logement',
          blocks: [
            "Copiez ce tableau dans un tableur ou un cahier, avec une ligne par logement. Gardez les photos, les avis et les factures au même endroit. Si la Ville ou le TAL vous questionne, vous aurez les dates.",
            {
              table: {
                caption: "Exemple inventé, pour un cas de coquerelles au 102",
                head: ['Logement', 'Signalé ou inspecté', 'Accès et préparation', 'Traitement', 'Contrôle'],
                rows: [
                  ['102', '3 mars, coquerelles dans la cuisine, photo', 'Avis remis le 4 mars par texto. Cuisine vidée', '6 mars, produit et heure de retour', '20 mars, 2 insectes au piège'],
                  ['101, à côté', 'Inspecté le 6 mars, rien vu', 'Avis remis le 4 mars en main propre', 'Aucun, pièges posés', '20 mars, pièges vides'],
                  ['202, au-dessus', 'Inspecté le 6 mars, traces sous l\'évier', 'Avis remis le 4 mars. Évier non vidé, nouvelle date donnée', '9 mars, produit et heure de retour', '23 mars, rien vu'],
                  ['[Numéro]', '[Date, insecte, pièce, photo]', '[Date et moyen, prêt ou non]', '[Date, produit, heure]', '[Date, résultat]'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Si un locataire refuse ou ne prépare rien',
          blocks: [
            {
              steps: [
                "Demandez-lui pourquoi. S'il travaille ce jour-là ou s'il a trop d'objets à déplacer, une autre date peut suffire.",
                "Si la préparation le dépasse, appelez le 311 à Montréal. La Ville et l'Office d'habitation [aident des ménages vulnérables](guide/help-to-pay) à préparer leur logement.",
                "Envoyez un avis écrit avec la nouvelle date. L'article 1933 dit que le locataire ne peut pas refuser l'accès quand vous devez faire des travaux. À Montréal, quand l'extermination est faite en vertu du règlement, l'article 10 oblige les occupants à laisser entrer l'exterminateur et à préparer les lieux au besoin.",
                "Signalez le manque de collaboration à la Ville. Montréal prend ces appels de propriétaires, y compris pour la [préparation avant une extermination](https://montreal.ca/demander-une-inspection-dans-un-logement), et décide ensuite si elle peut agir. Dans bien des arrondissements, elle demande une copie de l'avis écrit qui donne 10 jours ouvrables au locataire pour corriger la situation.",
                "Adressez-vous au TAL. Il peut ordonner l'accès, le désencombrement et la préparation, et dans les cas graves mettre fin au bail. [Éducaloi](https://educaloi.qc.ca/actualites-juridiques/des-souris-et-des-hommes-qui-est-responsable-lorsquun-logement-est-infeste-de-vermine-ou-de-rongeurs/) résume une décision de mars 2025 où des locataires dont le logement encombré bloquait le traitement ont perdu leur bail et dû payer environ 1 500 $.",
              ],
            },
            "Ne changez pas la serrure. L'article 1934 l'interdit sans l'accord du locataire.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Puis-je envoyer la facture au locataire?',
          answer: "Seulement si vous prouvez sa faute. En 2023, dans [Savard c. Clerveau](https://www.tal.gouv.qc.ca/fr/resumes-decisions-etat-logement), des locataires qui avaient tardé à signaler des coquerelles ont dû rembourser 605 $. Une clause du bail qui fait payer le locataire d'avance ne suffit pas. Le TAL en a annulé une en 2022.",
        },
        {
          question: 'Mon concierge peut-il faire le traitement?',
          answer: "Vérifiez d'abord auprès du ministère de l'Environnement, au 1 800 561-1616. Le [règlement](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%202) prévoit un permis D5 pour appliquer un pesticide en gestion parasitaire dans ses propres activités. Dans Diouf c. Étienne (2023), le propriétaire avait laissé son concierge traiter et n'avait engagé un exterminateur que sous la pression de la Ville. Le TAL a baissé le loyer de 200 $ par mois et accordé 2 000 $.",
        },
        {
          question: 'Dois-je parler des parasites à un futur locataire?',
          answer: "Oui, selon une décision de 2019, Lumande c. Raamco International Properties Canadian Ltd. Le Tribunal a jugé que le propriétaire devait annoncer à la signature du bail la présence de coquerelles et de punaises de lit dans l'immeuble. Faites-le par écrit.",
        },
        {
          question: "J'ai engagé un exterminateur. Peut-on quand même baisser le loyer?",
          answer: "Oui. En 2018, dans Sugisaka c. Freundlich, le Tribunal a écrit qu'appeler un exterminateur ne suffit pas si le problème revient toujours. Il faut alors prendre des moyens plus efficaces. La baisse accordée pour les coquerelles était de 3 %. Gardez vos notes de suivi, parce qu'elles montrent ce que vous avez fait.",
        },
      ],
    },
    en: {
      title: "Landlord's guide to pests in Quebec rental units",
      description: "Your duties in Quebec, a bilingual 24-hour access notice to copy, a tracking table for each unit, and what to do when a tenant won't let you in.",
      cardText: 'Your duties, a bilingual access notice to copy, a tracking table, and what to do if a tenant refuses.',
      heading: 'Mice, bed bugs or cockroaches in your building: what a landlord has to do',
      summary: "In Quebec you must keep your units fit to live in, and extermination is usually at your expense. Give 24 hours' notice before you enter, have the units around it checked, and write everything down. If a tenant refuses access, the Tribunal administratif du logement can order it.",
      sections: [
        {
          heading: 'What the law asks of you',
          blocks: [
            'Articles 1854, 1864 and 1910 of the [Civil Code](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf) (in French) require you to deliver the dwelling in good condition, make the necessary repairs and keep it habitable for the whole lease. Article 1913 forbids renting out a dwelling that is unfit to live in. [Éducaloi](https://educaloi.qc.ca/en/legal-news/of-mice-and-men-whos-responsible-when-a-home-is-infested-with-pests-or-rodents/) says dealing with bed bugs, cockroaches and mice is your responsibility.',
            'In Montreal, if a tenant tells you about bed bugs, you must [call a qualified exterminator immediately](https://montreal.ca/en/articles/how-to-get-rid-bed-bugs-98709) and let them visit the whole building. [By-law 03-096](https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96) (in French) prohibits rodents, insects and vermin in a dwelling. For a first offence the fine is $675 to $2,700 for an individual and $1,350 to $5,400 for a company (article 66). Laval has its own deadlines, summed up in [who pays the exterminator](guide/who-pays-exterminator).',
            {
              table: {
                caption: 'Who does what',
                head: ['Step', 'You', 'The exterminator', 'The tenant'],
                rows: [
                  ['Report', 'Call the exterminator', 'Inspects, including around the unit', 'Tells you within a reasonable time (article 1866)'],
                  ['Before the visit', "Give the 24 hours' notice and the instructions", 'Hands over the preparation instructions', 'Prepares the unit and lets you in'],
                  ['After a pesticide', 'Check that everyone got the notice', 'Notifies the occupants concerned (article 48.4)', 'Waits until the time on the notice'],
                  ['Bed bugs in Montreal', 'Give access to the whole building', '[Declares the work](https://montreal.ca/en/declare-bedbug-extermination-work) to the city, which asks for it within 5 days', 'Reports any new sighting'],
                ],
              },
            },
            'We checked these rules on December 25, 2026, using the September 1, 2026 consolidation of the Montreal by-law. This guide is general information and does not replace legal advice.',
          ],
        },
        {
          heading: "Entering a unit: 24 hours' notice",
          blocks: [
            "Article 1931 asks for 24 hours' notice before you check the condition of a rented unit or do work in it, except in an emergency. The [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/en/the-dwelling/access-to-the-dwelling-and-visiting-rights) (TAL), the rental board, says the notice can be spoken or written.",
            {
              list: [
                'Work is done between 7 a.m. and 7 p.m. (article 1933).',
                'A check of the unit takes place between 9 a.m. and 9 p.m. (article 1932).',
                'These articles do not mention extermination. An appointment between 9 a.m. and 7 p.m. fits both time slots.',
                'The tenant can refuse a visit if you cannot be present (article 1932). Plan to be there.',
              ],
            },
            'For bed bugs, there is a lot to wash and put away. Give the tenant several days, along with the [preparation instructions](guide/prepare-bed-bug-treatment). In Montreal, the exterminator must first inspect the units and common areas, then notify the residents of the building in writing at least 3 days before the treatment (article 25.0.1 of the by-law).',
          ],
        },
        {
          heading: 'A bilingual notice to copy',
          blocks: [
            "Your 24 hours' notice can be spoken, but a written notice leaves proof. Replace the parts in square brackets and keep a copy or a screenshot.",
            {
              letter: "NOTICE OF ACCESS TO YOUR DWELLING\n[Date]\n[Tenant's name], [address and unit number]\n\nWe will enter your dwelling on [date], between [time] and [time], to [inspect or treat] for [pest].\n[Your name] and [pest control company] will be there.\nBefore the visit, please [preparation instructions].\nIf a pesticide is applied, you and your pets will have to go out. Do not go back in before the time written on the exterminator's notice.\nIf the time does not suit you, or if you need help preparing, call [name] at [phone].\n\nAVIS D'ACCÈS AU LOGEMENT\n[Date]\n[Nom du locataire], [adresse et numéro du logement]\n\nNous entrerons dans votre logement le [date], entre [heure] et [heure], pour [inspecter ou traiter] contre [parasite].\nPersonnes présentes : [votre nom] et [entreprise d'extermination].\nAvant la visite : [consignes de préparation].\nSi un pesticide est appliqué, vous et vos animaux devrez sortir. Ne rentrez pas avant l'heure écrite sur l'avis de l'exterminateur.\nCette heure ne vous convient pas, ou vous avez besoin d'aide pour préparer? Appelez [nom] au [téléphone].\n\n[Signature]",
            },
            "Another notice is needed after a pesticide is applied. Article 48.4 of the [Pesticides Management Code](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201) (in French) requires the person who did the work to notify all the occupants concerned, with the re-entry time, the product and the permit number. A solid product in a trap or closed station is exempt. Our guide on [what to do after a treatment](guide/after-treatment) shows how to read that notice.",
          ],
        },
        {
          heading: 'Have the units around it checked',
          blocks: [
            "When a bed bug is found, [Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French) recommends inspecting the units on each side, above and below. The same is done around every new case. The guide is written for seniors' residences, but the same method can be used in a rental building.",
            'Plan a follow-up visit too. In Montreal, the exterminator must come back between day 15 and day 30 after a bed bug treatment (article 25.0.2). [Santé Montérégie](https://extranet.santemonteregie.qc.ca/app/uploads/2024/02/punaises-2020.pdf) (in French) recommends a second visit after 2 to 4 weeks.',
            "Preparation counts in every unit. In 2018, in [Laroche c. SHDM](https://www.tal.gouv.qc.ca/en/summary-decisions-condition-dwelling), the landlord had called in exterminators several times for cockroaches without making sure the other tenants followed the instructions. The tenant got 30% off the rent and $2,500.",
            'We give [free quotes](commercialQuote) for one unit or the whole building. Our guide to [pests from the neighbours](guide/pests-from-neighbours) explains how they get through.',
          ],
        },
        {
          heading: 'What to write down for each unit',
          blocks: [
            'Copy this table into a spreadsheet or a notebook, with one line per unit. Keep the photos, notices and invoices in the same place. If the city or the TAL asks, you will have the dates.',
            {
              table: {
                caption: 'Made-up example, for cockroaches in unit 102',
                head: ['Unit', 'Reported or inspected', 'Access and preparation', 'Treatment', 'Follow-up'],
                rows: [
                  ['102', 'March 3, cockroaches in the kitchen, photo', 'Notice sent March 4 by text. Kitchen emptied', 'March 6, product and re-entry time', 'March 20, 2 insects in the trap'],
                  ['101, next door', 'Inspected March 6, nothing seen', 'Notice handed over March 4', 'None, traps set', 'March 20, traps empty'],
                  ['202, above', 'Inspected March 6, traces under the sink', 'Notice given March 4. Sink not emptied, new date set', 'March 9, product and re-entry time', 'March 23, nothing seen'],
                  ['[Number]', '[Date, insect, room, photo]', '[Date and method, ready or not]', '[Date, product, time]', '[Date, result]'],
                ],
              },
            },
          ],
        },
        {
          heading: 'If a tenant refuses or does not prepare',
          blocks: [
            {
              steps: [
                'Ask why. If the tenant works that day or has too much to move, another date may be enough.',
                'If preparing is too much for them, call 311 in Montreal. The city and the housing office [help vulnerable households](guide/help-to-pay) get their unit ready.',
                'Send a written notice with the new date. Article 1933 says a tenant cannot refuse access when you have to do work. In Montreal, when the extermination is done under the by-law, article 10 requires occupants to let the exterminator in and to prepare the unit if needed.',
                'Report the lack of cooperation to the city. Montreal takes these calls from landlords, including for [preparation before an extermination](https://montreal.ca/en/request-dwelling-inspection), and then decides whether it can act. Many boroughs ask for a copy of the written notice giving the tenant 10 business days to correct the situation.',
                'Go to the TAL. It can order access, decluttering and preparation, and in serious cases end the lease. [Éducaloi](https://educaloi.qc.ca/en/legal-news/of-mice-and-men-whos-responsible-when-a-home-is-infested-with-pests-or-rodents/) sums up a March 2025 decision in which tenants whose cluttered unit blocked the treatment lost their lease and had to pay about $1,500.',
              ],
            },
            "Do not change the lock. Article 1934 forbids it without the tenant's consent.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Can I send the bill to the tenant?',
          answer: 'Only if you prove the tenant is at fault. In 2023, in [Savard c. Clerveau](https://www.tal.gouv.qc.ca/en/summary-decisions-condition-dwelling), tenants who were slow to report cockroaches had to pay back $605. A lease clause that makes the tenant pay in advance is not enough. The TAL struck one down in 2022.',
        },
        {
          question: 'Can my janitor do the treatment?',
          answer: "Check first with Quebec's environment ministry at 1 800 561-1616. The [regulation](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%202) (in French) has a D5 permit for applying pesticides for pest control in your own operations. In Diouf c. Étienne (2023), the landlord had let the janitor treat and hired an exterminator only when the city forced it. The TAL cut the rent by $200 a month and awarded $2,000.",
        },
        {
          question: 'Do I have to tell a future tenant about pests?',
          answer: 'Yes, according to a 2019 decision, Lumande c. Raamco International Properties Canadian Ltd. The Tribunal found that the landlord had to disclose the cockroaches and bed bugs in the building when the lease was signed. Do it in writing.',
        },
        {
          question: 'I hired an exterminator. Can the rent still be reduced?',
          answer: 'Yes. In 2018, in Sugisaka c. Freundlich, the Tribunal wrote that calling an exterminator is not enough if the problem keeps coming back. The landlord then has to use more effective means. The reduction granted for the cockroaches was 3%. Keep your tracking notes, because they show what you did.',
        },
      ],
    },
  },
};

export default landlordPests;
