import type { Guide } from '../types';

const condoPests: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'mice',
  related: ['guide/pests-from-neighbours', 'guide/who-pays-exterminator', 'guide/seal-out-mice', 'pest/cockroaches', 'pest/bed-bugs', 'guide/whole-building'],
  sources: [
    { label: 'Code civil du Québec, à jour au 9 septembre 2026 (PDF, Éditeur officiel du Québec)', url: 'https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf' },
    { label: "Société d'habitation du Québec, guide sur la copropriété divise (PDF)", url: 'https://cdn-contenu.quebec.ca/cdn-contenu/adm/org/shq/Documents/publications/Guide-Explicatif-Mesures-Copropriete-Divise.pdf' },
    { label: 'Direction régionale de santé publique de Montréal, punaises de lit dans les résidences pour aînés (PDF)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
    { label: 'Direction de santé publique de Montréal, dépliant de 2011 sur les coquerelles, les rongeurs et la santé respiratoire (PDF)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf' },
    { label: 'Ville de Montréal, règlement 03-096 sur la salubrité des logements, texte de 2003 (PDF)', url: 'https://portail-m4s.s3.montreal.ca/pdf/reglement_sur_la_salubrite_et_lentretien_des_logements_-_ville_de_montreal.pdf' },
    { label: 'Tribunal administratif du logement, accès au logement', url: 'https://www.tal.gouv.qc.ca/fr/le-logement/acces-au-logement-et-visite' },
  ],
  text: {
    fr: {
      title: "Souris ou coquerelles dans un condo : qui paie?",
      description: "Partie privative ou partie commune, copropriétaire ou syndicat : ce que dit le Code civil, quoi lire dans votre déclaration et à qui écrire en premier.",
      cardText: 'Copropriétaire ou syndicat : ce que dit le Code civil et à qui écrire en premier.',
      heading: 'Parasites dans un condo : à vous de payer, ou au syndicat?',
      summary: "En principe, vous entretenez votre partie privative et le syndicat s'occupe des parties communes avec les charges de tous. Votre déclaration de copropriété fixe la limite. Aucun texte officiel qu'on a lu ne dit qui paie l'exterminateur. Écrivez au conseil dès le premier insecte, parce que les voisins peuvent être touchés aussi.",
      sections: [
        {
          heading: 'Privatif ou commun',
          blocks: [
            "Votre partie privative vous appartient, et la [Société d'habitation du Québec](https://cdn-contenu.quebec.ca/cdn-contenu/adm/org/shq/Documents/publications/Guide-Explicatif-Mesures-Copropriete-Divise.pdf) précise que vous êtes responsable de son entretien. Les parties communes appartiennent à tous. L'article 1039 du [Code civil](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf) confie leur entretien au syndicat, avec la conservation de l'immeuble. L'article 1044 dresse la liste de ce qui est présumé commun, dont les canalisations, « y compris celles qui traversent les parties privatives ».",
            {
              table: {
                caption: 'Où vous voyez le parasite, et par où commencer',
                head: ['Endroit', 'Au départ', 'Qui joindre'],
                rows: [
                  ['Cuisine, chambre ou salle de bain du condo', 'Partie privative', "Un exterminateur, et le conseil d'administration par écrit"],
                  ['Conduite qui traverse plusieurs logements', 'Présumée commune', "Le conseil d'administration"],
                  ['Cloison entre deux condos, hors du gros œuvre', 'Présumée mitoyenne (article 1045)', 'Le conseil, qui prévient le voisin'],
                  ['Corridor, garage, local à déchets, cave', 'Présumé commun, sauf si la déclaration dit autre chose', 'Le conseil ou le gestionnaire'],
                  ['Balcon', "Présumé commun, parfois réservé à votre usage", 'Le conseil, après lecture de la déclaration'],
                ],
              },
            },
            "Pour une partie commune réservée à certains copropriétaires, l'article 1064 leur fait payer seuls l'entretien et les réparations courantes.",
            "Ce guide donne de l'information générale, et le tableau est un point de départ. Si vous ne vous entendez pas sur la facture, faites lire votre déclaration par un notaire ou un avocat en droit de la copropriété.",
          ],
        },
        {
          heading: 'Quoi chercher dans la déclaration de copropriété',
          blocks: [
            'Elle réunit trois documents. Le syndicat les garde dans son registre, que vous pouvez consulter.',
            {
              list: [
                "L'acte constitutif dit à quoi servent les parties privatives et communes, et fixe votre part des charges.",
                "Le règlement de l'immeuble porte sur l'usage et l'entretien. Cherchez les mots « vermine », « accès » et « clé ».",
                "L'état descriptif contient la désignation cadastrale de chaque partie.",
              ],
            },
            "Lisez aussi les procès-verbaux du conseil, qui sont dans le même registre. Des souris au garage y ont peut-être déjà été signalées.",
          ],
        },
        {
          heading: 'À qui écrire en premier',
          blocks: [
            {
              steps: [
                "Photographiez l'insecte ou les crottes. Notez la date, la pièce et le mur le plus proche.",
                "Écrivez au conseil d'administration ou au gestionnaire le jour même. Gardez une copie.",
                "Demandez si d'autres logements ont signalé la même chose et si un exterminateur est déjà engagé.",
                "Ne vaporisez rien en attendant. L'aérosol éparpille les [coquerelles](pest/cockroaches) dans les murs.",
              ],
            },
            "Un message à copier : « Le [date], j'ai trouvé des [coquerelles, souris ou punaises de lit] dans [pièce] du condo [numéro]. Je demande au conseil de faire vérifier les logements voisins et les conduites communes, et de me dire si d'autres cas ont été signalés. Photos jointes. »",
          ],
        },
        {
          heading: 'Pourquoi traiter un seul condo ne suffit pas toujours',
          blocks: [
            "Des punaises de lit mal maîtrisées peuvent gagner les logements de chaque côté, au-dessus et en dessous. Dans son guide pour les résidences d'aînés, la [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) recommande d'inspecter tous ces logements quand une punaise est trouvée, puis de recommencer autour de chaque nouveau cas.",
            "Pour les coquerelles et les rongeurs, son dépliant de 2011 demande aux propriétaires d'immeubles de faire [traiter tout le bâtiment](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf) et de boucher les trous et les fissures. En copropriété, le syndicat est bien placé pour l'organiser, puisqu'il peut joindre tout le monde. Si la source est clairement à côté, voyez le guide sur les [parasites du voisin](guide/pests-from-neighbours).",
          ],
        },
        {
          heading: "L'accès à votre condo",
          blocks: [
            "L'article 1066 empêche un copropriétaire de bloquer, même chez lui, des travaux urgents ou des travaux nécessaires à la conservation de l'immeuble que le syndicat a décidés. Pour des travaux non urgents, le syndicat remet à l'occupant un avis écrit avec la nature des travaux, la date et la durée prévue. Un locataire reçoit plutôt les avis prévus par les règles du bail (articles 1922 et 1931). Aucun de ces articles ne nomme l'extermination. Si quelqu'un refuse l'accès, le syndicat peut consulter un avocat.",
            "À Montréal, le [règlement sur la salubrité](https://portail-m4s.s3.montreal.ca/pdf/reglement_sur_la_salubrite_et_lentretien_des_logements_-_ville_de_montreal.pdf) interdit la présence de vermine, de rongeurs et d'insectes dans un bâtiment résidentiel. Quand une extermination est faite en vertu de ce règlement, les occupants ne peuvent pas refuser l'accès, et ils doivent préparer les lieux au besoin.",
          ],
        },
        {
          heading: 'Votre condo est loué',
          blocks: [
            "Pour le locataire, le copropriétaire est son propriétaire. C'est à lui qu'il écrit, et le copropriétaire avertit ensuite le syndicat. Le guide [qui paie l'exterminateur](guide/who-pays-exterminator) donne les règles entre locataire et propriétaire.",
            "En condo, il faut aussi aviser le syndicat d'une location dans les 15 jours, avec le nom du locataire, la durée du bail et la date où vous lui avez remis le règlement de l'immeuble (article 1065). L'avis de 24 heures pour entrer dans le logement peut venir du syndicat, selon le [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/fr/le-logement/acces-au-logement-et-visite).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Puis-je engager mon propre exterminateur?',
          answer: "En principe oui, pour l'intérieur de votre partie privative. Vérifiez d'abord le règlement de l'immeuble et prévenez le conseil avant la visite. Il pourra faire inspecter les logements voisins en même temps et vous dire s'il autorise des trous à boucher dans un mur commun.",
        },
        {
          question: 'Le syndicat ne répond pas. Que faire?',
          answer: "Renvoyez votre demande par courrier recommandé et demandez une réponse écrite. L'article 1077 du Code civil rend le syndicat responsable des dommages causés aux copropriétaires par le défaut d'entretien des parties communes. Un avocat vous dira si votre situation s'y prête.",
        },
        {
          question: "Combien coûte le traitement d'un condo?",
          answer: "Ça dépend du travail à faire : le parasite, le nombre de pièces et les ouvertures à boucher. Pour des [punaises de lit](pest/bed-bugs), chaque pièce où on dort est à traiter. Pour plusieurs logements, le conseil peut demander une [soumission](commercialQuote) pour l'immeuble.",
        },
        {
          question: "J'achète un condo. Comment savoir s'il y a eu des parasites?",
          answer: "Une fois votre promesse d'achat faite, l'article 1068.2 vous permet de demander au syndicat les documents utiles à votre décision, à vos frais. Il doit vous les fournir, dans les limites de la vie privée. Demandez les procès-verbaux et les factures d'extermination. Si le vendeur passe par un courtier, son [formulaire de déclarations](https://oaciq.com/media/juclrtmo/declarations-vendeur-copropriete-divise.pdf) demande aussi si le syndicat a déjà fait venir un exterminateur. Le guide sur les [parasites et l'achat d'une maison](guide/buying-house-pests) couvre la visite.",
        },
      ],
    },
    en: {
      title: 'Condo pest control in Quebec: who pays?',
      description: 'Mice, cockroaches or bed bugs in a condo? What the Civil Code leaves to the co-owner and to the syndicate, and who to write to first.',
      cardText: 'Co-owner or syndicate: what the Civil Code says and who to write to first.',
      heading: 'Pests in a condo: do you pay, or does the syndicate?',
      summary: "In principle, you maintain your private portion and the syndicate looks after the common portions with everyone's condo fees. Your declaration of co-ownership sets the line. No official text we read says who pays the exterminator. Write to the board at the first insect, because the units next door may have them too.",
      sections: [
        {
          heading: 'Private or common',
          blocks: [
            "Your private portion belongs to you, and the [Société d'habitation du Québec](https://cdn-contenu.quebec.ca/cdn-contenu/adm/org/shq/Documents/publications/Guide-Explicatif-Mesures-Copropriete-Divise.pdf) (in French) says you are responsible for maintaining it. The common portions belong to everyone. Article 1039 of the [Civil Code](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CQQ_complet.pdf) (French text) puts the syndicate in charge of maintaining them and preserving the building. Article 1044 lists what is presumed to be common, and that includes piping, even where it runs through private portions.",
            {
              table: {
                caption: 'Where you see the pest, and where to start',
                head: ['Place', 'Starting point', 'Who to contact'],
                rows: [
                  ['Kitchen, bedroom or bathroom of the unit', 'Private portion', 'An exterminator, and the board in writing'],
                  ['Pipe that runs through several units', 'Presumed common', 'The board of directors'],
                  ['Partition between two units, outside the main structure', 'Presumed shared by both sides (article 1045)', 'The board, which tells the neighbour'],
                  ['Hallway, garage, garbage room, cellar', 'Presumed common, unless the declaration says otherwise', 'The board or the property manager'],
                  ['Balcony', 'Presumed common, sometimes reserved for your use', 'The board, after reading the declaration'],
                ],
              },
            },
            'When a common portion is reserved for certain co-owners, article 1064 has them alone pay for its upkeep and routine repairs.',
            'This guide is general information, and the table is a starting point. If you cannot agree on the bill, have a notary or a co-ownership lawyer read your declaration.',
          ],
        },
        {
          heading: 'What to look for in the declaration of co-ownership',
          blocks: [
            'It is made up of three documents. The syndicate keeps them in its register, which you can consult.',
            {
              list: [
                'The constituting act says what the private and common portions are used for, and sets your share of the common expenses.',
                'The by-laws of the immovable deal with use and maintenance. Look for the words "vermin", "access" and "key".',
                'The description of the fractions gives the cadastral designation of each portion.',
              ],
            },
            "Read the board's minutes too. They are in the same register, and mice in the garage may already have been reported.",
          ],
        },
        {
          heading: 'Who to write to first',
          blocks: [
            {
              steps: [
                'Take a photo of the insect or the droppings. Write down the date, the room and the nearest wall.',
                'Write to the board or the property manager the same day. Keep a copy.',
                'Ask whether other units have reported the same thing and whether an exterminator has already been hired.',
                'Spray nothing in the meantime. Aerosols scatter [cockroaches](pest/cockroaches) into the walls.',
              ],
            },
            'A message you can copy: "On [date], I found [cockroaches, mice or bed bugs] in the [room] of unit [number]. I am asking the board to have the neighbouring units and the common pipes checked, and to tell me if other cases have been reported. Photos attached."',
          ],
        },
        {
          heading: 'Why treating one condo is not always enough',
          blocks: [
            'Bed bugs that are not brought under control can move into the units on each side, above and below. In its guide for senior residences, [Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French) recommends inspecting all of those units once a bed bug is found, then doing the same around each new case.',
            'For cockroaches and rodents, its 2011 leaflet asks building owners to have [the whole building treated](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf) (in French) and to plug holes and cracks. In a co-ownership, the syndicate is well placed to organize that, since it can reach everyone. If the source is clearly next door, see the guide on [pests from neighbours](guide/pests-from-neighbours).',
          ],
        },
        {
          heading: 'Access to your unit',
          blocks: [
            'Under article 1066, a co-owner cannot block urgent work, or work the syndicate has decided on to preserve the building, even inside their own unit. For work that is not urgent, the syndicate gives the occupant a written notice with the nature of the work, the date and the expected duration. A tenant gets the notices set out in the lease rules instead (articles 1922 and 1931). None of these articles names extermination. If someone refuses access, the syndicate can talk to a lawyer.',
            'In Montreal, the [by-law on sanitation](https://portail-m4s.s3.montreal.ca/pdf/reglement_sur_la_salubrite_et_lentretien_des_logements_-_ville_de_montreal.pdf) (in French) prohibits vermin, rodents and insects in a residential building. When an extermination is carried out under that by-law, occupants cannot refuse access, and they have to prepare the unit if needed.',
          ],
        },
        {
          heading: 'Your condo is rented out',
          blocks: [
            'To the tenant, the co-owner is the landlord. The tenant writes to the landlord, who then tells the syndicate. The guide on [who pays the exterminator](guide/who-pays-exterminator) covers the rules between tenant and landlord.',
            "In a condo, you also have to tell the syndicate about a lease within 15 days, with the tenant's name, the length of the lease and the date you gave them a copy of the by-laws of the immovable (article 1065). The 24-hour notice to enter the unit can come from the syndicate, according to the [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/en/the-dwelling/access-to-the-dwelling-and-visiting-rights).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Can I hire my own exterminator?',
          answer: 'In principle yes, for the inside of your private portion. Check the by-laws of the immovable first and tell the board before the visit. It can have the neighbouring units inspected at the same time and tell you whether you may seal holes in a common wall.',
        },
        {
          question: 'The syndicate is not answering. What can I do?',
          answer: 'Send your request again by registered mail and ask for a written reply. Article 1077 of the Civil Code makes the syndicate liable for damage caused to co-owners by a lack of maintenance of the common portions. A lawyer can tell you whether your situation fits.',
        },
        {
          question: 'How much does it cost to treat a condo?',
          answer: 'It depends on the work: which pest, how many rooms and which openings need sealing. For [bed bugs](pest/bed-bugs), every room where someone sleeps has to be treated. For several units, the board can ask for a [quote](commercialQuote) for the building.',
        },
        {
          question: 'I am buying a condo. How do I find out about past pests?',
          answer: 'Once you have made a promise to purchase, article 1068.2 lets you ask the syndicate for the documents you need to decide, at your expense. It has to provide them, within the limits of privacy rules. Ask for the minutes and any extermination invoices. If the seller has a broker, the [declarations form](https://oaciq.com/media/juclrtmo/declarations-vendeur-copropriete-divise.pdf) (in French) also asks whether the syndicate has ever called an exterminator. The guide on [pests when buying a house](guide/buying-house-pests) covers the visit.',
        },
      ],
    },
  },
};

export default condoPests;
