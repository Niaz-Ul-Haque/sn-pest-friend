import type { Guide } from '../types';

const hotelBedBugPlan: Guide = {
  published: '2026-12-27',
  updated: '2026-12-27',
  photo: 'bed-bugs',
  related: ['business/hotels', 'guide/hotel-bed-bugs', 'guide/bed-bug-look-alikes', 'guide/bed-bug-covers', 'pest/bed-bugs'],
  sources: [
    { label: 'Santé publique de Montréal, guide sur les punaises de lit (2025)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
    { label: "Safer Pest Control Project, liste de vérification pour les hôtels, sur le site de l'Université Purdue (PDF, en anglais)", url: 'https://extension.entm.purdue.edu/bedbugs/pdf/Hotel_Checklist.pdf' },
    { label: "Gouvernement du Québec, procéder à l'extermination de punaises de lit", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit' },
    { label: 'Ville de Montréal, règlement 03-096 sur la salubrité des logements, codifié au 1er septembre 2026', url: 'https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96' },
    { label: 'Université Rutgers, étude sur les déplacements des punaises de lit (2015)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4564232/' },
  ],
  text: {
    fr: {
      title: "Punaises de lit à l'hôtel : le protocole du gestionnaire",
      description: "Un client signale une punaise de lit à l'hôtel? Que faire la première heure, les chambres à inspecter, la lessive, la remise en vente et une réponse à copier.",
      cardText: "La première heure, les chambres voisines, la lessive, la remise en vente et la réponse à un avis.",
      heading: 'Punaises de lit signalées dans votre hôtel : que faire',
      summary: "Retirez la chambre de la vente, même sans preuve, et installez le client dans une chambre vérifiée qui ne touche pas la sienne. Faites ensuite inspecter la chambre et toutes celles qui l'entourent. Elle reste fermée jusqu'à l'accord de l'exterminateur.",
      sections: [
        {
          heading: 'La première heure',
          blocks: [
            {
              steps: [
                "Écoutez sans argumenter et sans chercher qui les a apportées. Notez l'heure et ce qui a été vu.",
                "Si elle a gardé l'insecte, mettez-le dans un pot transparent ou un sac à glissière. Sinon, demandez une photo.",
                "Trouvez une chambre qui n'est ni à côté, ni au-dessus, ni au-dessous, ni en face. Vérifiez-la avant d'y installer le client.",
                'Offrez de passer ses vêtements à la sécheuse et de faire inspecter ses bagages. En attendant, gardez les valises fermées, dans de grands sacs.',
                "Retirez la chambre de la vente dans le système, pour que la réception et l'entretien le voient.",
                "Laissez tout sur place : matelas, fauteuil, rideaux. La literie va dans des sacs bien fermés, qui restent dans la chambre jusqu'à l'inspection.",
                'Appelez votre exterminateur.',
              ],
            },
            "Une [liste pour les hôteliers](https://extension.entm.purdue.edu/bedbugs/pdf/Hotel_Checklist.pdf) du Safer Pest Control Project, publiée sur le site de l'Université Purdue, conseille de fermer la chambre dès la plainte, confirmée ou non.",
          ],
        },
        {
          heading: 'Quelles chambres inspecter',
          blocks: [
            "La [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) recommande une inspection « en boîte » dans les résidences d'aînés : les côtés et les étages voisins. Ajoutez les chambres d'en face, car dans une [étude de Rutgers](https://pmc.ncbi.nlm.nih.gov/articles/PMC4564232/) en immeuble, des punaises marquées ont traversé le corridor.",
            {
              table: {
                caption: 'Exemple pour la chambre 512',
                head: ['Position', 'Chambres'],
                rows: [
                  ['La chambre signalée', '512'],
                  ['De chaque côté', '510 et 514'],
                  ['Au-dessus et au-dessous', '612 et 412'],
                  ['En face', '511 et 513'],
                  ['Sur le trajet du linge', "Chariot et lingerie de l'étage"],
                ],
              },
            },
            "Ne louez pas celles qui sont libres avant leur inspection. Si l'une d'elles est positive, inspectez aussi ses voisines : la source est parfois une chambre peu touchée à côté.",
          ],
        },
        {
          heading: "La vérification par l'entretien ménager",
          blocks: [
            "Au changement des draps, avec une lampe de poche, une loupe, une pince et des sacs à glissière :",
            {
              checklist: [
                'Matelas : coutures, plis, étiquettes et déchirures, sur tous les côtés.',
                'Sommier et cadre : sous le matelas, les lattes, les joints.',
                'Tête de lit et mur : derrière, les cadres, les prises électriques.',
                'Fauteuils et divan : sous les coussins et le long des coutures.',
                'Plinthes, bas des murs, calorifères, fissures.',
                'Porte-bagages, garde-robe et tables de chevet.',
                "Signes à chercher : l'insecte brun et plat, de petits points noirs, des œufs blancs, des peaux vides, des taches de sang sur les draps.",
              ],
            },
            "Montrez à l'équipe [à quoi ressemble l'insecte](guide/bed-bug-look-alikes). Au moindre doute, on ferme la porte, on ne sort rien et on avise la réception.",
          ],
        },
        {
          heading: "Ce qu'il faut noter",
          blocks: [
            {
              table: {
                caption: 'Une fiche par chambre, même si on ne trouve rien (exemple inventé)',
                head: ['Champ', 'Exemple'],
                rows: [
                  ['Signalement', '8 juin, 22 h 10, chambre 512, client à la réception'],
                  ['Ce qui a été vu', 'Un insecte brun sur le drap, gardé dans un sac'],
                  ['Chambre fermée', '8 juin, 22 h 20, par le superviseur de soir'],
                  ['Chambres inspectées', '510, 514, 412, 612, 511, 513, avec le résultat de chacune'],
                  ['Traitement et contrôles', 'Dates, méthode, produit, résultat'],
                  ['Remise en vente', "Date et nom de la personne qui l'a autorisée"],
                ],
              },
            },
          ],
        },
        {
          heading: 'La lessive et les tissus',
          blocks: [
            "Transportez le linge dans des sacs fermés et videz-les directement dans la machine. Jetez ensuite le sac, ou passez-le à la sécheuse s'il est en tissu. Si une buanderie externe lave pour vous, avisez-la avant l'envoi.",
            {
              table: {
                caption: 'Réglages du gouvernement du Québec',
                head: ['Méthode', 'Réglage', 'Pour quoi'],
                rows: [
                  ['Sécheuse', 'Très haute température, au moins 30 minutes', 'Draps, couvertures, rideaux, vêtements'],
                  ['Laveuse', 'Eau à 60 °C qui recouvre tout, cycle complet', 'Linge sale, avant la sécheuse'],
                  ['Vapeur', '100 °C, en avançant lentement', 'Coutures de matelas, fauteuils, plinthes'],
                ],
              },
            },
            "Une laveuse à chargement frontal ne met pas toujours assez d'eau pour recouvrir le linge. Dans ce cas, [Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit) dit de le passer aussi à la sécheuse.",
          ],
        },
        {
          heading: 'Remettre la chambre en vente',
          blocks: [
            "Après un traitement, personne n'entre avant l'heure écrite sur l'avis de l'exterminateur. La liste du Safer Pest Control Project garde ensuite la chambre fermée jusqu'à ce qu'un exterminateur la déclare libre de punaises, puis la fait réinspecter avec ses voisines pendant au moins deux à trois mois.",
            "Dans les résidences d'aînés, la santé publique de Montréal juge le traitement réussi après trois contrôles à 14 jours d'intervalle, sans punaise à l'inspection ni dans les intercepteurs. Un hôtel peut s'en servir comme repère. Convenez par écrit avec l'exterminateur des contrôles à faire avant de relouer.",
          ],
        },
        {
          heading: 'Répondre à un avis en ligne',
          blocks: [
            "Ne nommez ni la personne ni la chambre, et ne laissez pas entendre qu'elle a apporté les insectes. N'écrivez que ce qui a été fait. Le remboursement se discute en privé.",
            {
              letter: "Bonjour,\nMerci de nous avoir écrit. Nous sommes désolés que votre séjour se soit passé ainsi.\nQuand un client nous signale une punaise, nous fermons la chambre et la faisons inspecter. Dans ce cas, nous avons [ce qui a été fait, avec la date].\nNous aimerions en parler avec vous. Écrivez à [courriel] ou appelez au [téléphone] et demandez [nom].\n[Signature]",
            },
          ],
        },
        {
          heading: 'Le règlement de Montréal vise-t-il les hôtels?',
          blocks: [
            "Le [règlement 03-096](https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96) interdit les punaises de lit dans les logements. Il ne s'applique pas à un bâtiment occupé exclusivement par un établissement touristique comme un hôtel, un motel ou une auberge de jeunesse (article 5). Il s'applique aux gîtes touristiques, aux résidences de tourisme et aux maisons de chambres (texte à jour au 1er septembre 2026).",
            "La page [pour les hôtels](business/hotels) décrit notre travail. Pour un prix, demandez une [estimation](commercialQuote).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Faut-il jeter le matelas?',
          answer: "Pas d'emblée. Un matelas traité peut être gardé sous une [housse antipunaise](guide/bed-bug-covers). S'il faut le jeter, emballez-le ou tailladez-le pour que personne ne le ramasse.",
        },
        {
          question: 'Peut-on vaporiser un insecticide en attendant?',
          answer: "Ne le faites pas. Un insecticide mal placé peut disperser les punaises, et un établissement qui applique des pesticides dans ses propres locaux peut avoir besoin d'un permis D5.",
        },
        {
          question: "Une personne de l'équipe craint d'en rapporter chez elle. Que faire?",
          answer: "La santé publique de Montréal juge ce risque très faible pendant une inspection : les punaises ne sautent pas et ne volent pas. Des vêtements clairs aident à les voir, et l'uniforme peut passer 30 minutes à la sécheuse, au plus chaud.",
        },
      ],
    },
    en: {
      title: "Hotel bed bug protocol: a manager's guide",
      description: 'A guest reports bed bugs in your hotel? What to do in the first hour, which rooms to inspect, laundry settings, reopening the room and a review reply to copy.',
      cardText: 'The first hour, the rooms around it, laundry, reopening and answering a review.',
      heading: 'Bed bugs reported in your hotel: what to do',
      summary: 'Take the room off sale, even without proof, and move the guest to a room you have checked that does not touch theirs. Then have that room and all those around it inspected. It stays closed until your exterminator clears it.',
      sections: [
        {
          heading: 'The first hour',
          blocks: [
            {
              steps: [
                'Listen without arguing or asking who brought them. Note the time and what the guest saw.',
                'If they kept the insect, put it in a clear jar or a zip bag. If not, ask for a photo.',
                'Find a room that is not beside, above, below or across from this one. Check it before the guest goes in.',
                'Offer to run their clothes through the dryer and have their luggage inspected. Until then, keep the suitcases closed, inside large bags.',
                'Take the room off sale in your system, where the front desk and housekeeping can see it.',
                'Leave everything in place: mattress, chair, curtains. Bedding goes into tightly closed bags that stay in the room until the inspection.',
                'Call your exterminator.',
              ],
            },
            'A [checklist for hotel managers](https://extension.entm.purdue.edu/bedbugs/pdf/Hotel_Checklist.pdf) by the Safer Pest Control Project, posted on Purdue University\'s site, says to close the room as soon as the complaint comes in, confirmed or not.',
          ],
        },
        {
          heading: 'Which rooms to inspect',
          blocks: [
            '[Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French) recommends a "box" inspection in seniors\' residences: the units on each side and on the floors above and below. Add the rooms across the hall, because in a [Rutgers study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4564232/) of apartments, marked bed bugs crossed the hallway.',
            {
              table: {
                caption: 'Example for room 512',
                head: ['Position', 'Rooms'],
                rows: [
                  ['The reported room', '512'],
                  ['On each side', '510 and 514'],
                  ['Above and below', '612 and 412'],
                  ['Across the hall', '511 and 513'],
                  ['Where the linen went', 'Cart and linen room on that floor'],
                ],
              },
            },
            'If any of these rooms are empty, do not rent them before they are inspected. When one is positive, inspect its neighbours too. The source is sometimes a lightly infested room next door.',
          ],
        },
        {
          heading: 'The housekeeping check',
          blocks: [
            'At each sheet change, with a flashlight, a magnifier, tweezers and zip bags:',
            {
              checklist: [
                'Mattress: seams, folds, labels and tears, on every side.',
                'Box spring and frame: under the mattress, the slats, the joints.',
                'Headboard and wall: behind it, picture frames, electrical outlets.',
                'Chairs and sofa: under the cushions and along the seams.',
                'Baseboards, foot of the walls, heaters, cracks.',
                'Luggage rack, closet and bedside tables.',
                'Signs to look for: a flat brown insect, small black dots, white eggs, empty skins, blood spots on the sheets.',
              ],
            },
            'Show the team [what the insect looks like](guide/bed-bug-look-alikes). If in doubt, they close the door, take nothing out and tell the front desk.',
          ],
        },
        {
          heading: 'What to write down',
          blocks: [
            {
              table: {
                caption: 'One record per room, even when nothing turns up (made-up example)',
                head: ['Field', 'Example'],
                rows: [
                  ['Report', 'June 8, 10:10 p.m., room 512, guest at the front desk'],
                  ['What was seen', 'A brown insect on the sheet, kept in a bag'],
                  ['Room closed', 'June 8, 10:20 p.m., by the evening supervisor'],
                  ['Rooms inspected', '510, 514, 412, 612, 511, 513, with a result for each'],
                  ['Treatment and checks', 'Dates, method, product, result'],
                  ['Back on sale', 'Date and name of who approved it'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Laundry and fabrics',
          blocks: [
            'Carry linen in closed bags and empty them straight into the machine. Then throw the bag out, or put it through the dryer if it is cloth. If an outside laundry washes for you, warn them before you send it.',
            {
              table: {
                caption: 'Settings from the Quebec government',
                head: ['Method', 'Setting', 'Used for'],
                rows: [
                  ['Dryer', 'Very high heat, at least 30 minutes', 'Sheets, blankets, curtains, clothes'],
                  ['Washer', 'Water at 60 °C covering everything, full cycle', 'Dirty laundry, before the dryer'],
                  ['Steam', '100 °C, moving slowly', 'Mattress seams, chairs, baseboards'],
                ],
              },
            },
            'A front-loading washer does not always use enough water to cover the linen. In that case, [Quebec](https://www.quebec.ca/en/housing-territory/healthy-living-environment/exterminating-bed-bugs) says to run it through the dryer as well.',
          ],
        },
        {
          heading: 'Putting the room back on sale',
          blocks: [
            "After a treatment, nobody goes in before the time written on the exterminator's notice. The Safer Pest Control Project checklist then keeps the room closed until an exterminator declares it free of bed bugs, and has it reinspected with its neighbours for at least two to three months.",
            "In seniors' residences, Montreal public health counts a treatment as successful after three checks, 14 days apart, with no bed bug found by inspection or in the interceptors. A hotel can use that as a benchmark. Agree in writing with the exterminator on the checks to do before you rent the room again.",
          ],
        },
        {
          heading: 'Answering an online review',
          blocks: [
            'Do not name the guest or the room, and do not suggest that they brought the insects. Write only what was done. Discuss a refund in private.',
            {
              letter: 'Hello,\nThank you for writing to us. We are sorry your stay went this way.\nWhen a guest reports a bed bug, we close the room and have it inspected. In this case, we have [what was done, with the date].\nWe would like to talk it over with you. Write to [email] or call [phone] and ask for [name].\n[Signature]',
            },
          ],
        },
        {
          heading: "Does Montreal's by-law cover hotels?",
          blocks: [
            '[By-law 03-096](https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96) (in French) prohibits bed bugs in dwellings. It does not apply to a building occupied exclusively by a tourist establishment such as a hotel, motel or youth hostel (section 5). It does apply to bed and breakfasts, tourist homes and rooming houses (text as updated to September 1, 2026).',
            'The page [for hotels](business/hotels) describes our work. For a price, ask for an [estimate](commercialQuote).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do we have to throw out the mattress?',
          answer: 'Not automatically. A treated mattress can be kept inside a [bed bug cover](guide/bed-bug-covers). If it has to go, wrap it or slash it so nobody takes it home.',
        },
        {
          question: 'Can we spray something while we wait?',
          answer: 'No. Insecticide in the wrong place can scatter bed bugs, and a business that applies pesticides on its own premises may need a D5 permit.',
        },
        {
          question: 'An employee is worried about carrying them home. What do we do?',
          answer: 'Montreal public health rates that risk as very low during an inspection, because bed bugs do not jump or fly. Light-coloured clothes make them easier to spot, and the uniform can go in the dryer for 30 minutes on the hottest setting.',
        },
      ],
    },
  },
};

export default hotelBedBugPlan;
