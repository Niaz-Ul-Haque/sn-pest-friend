import type { Guide } from '../types';

const movingDay: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'bed-bugs',
  imageAlt: {
    fr: "Gros plan d'une punaise de lit brune et plate, de la forme d'un pépin de pomme, sur la peau",
    en: 'Close-up of a flat brown bed bug, shaped like an apple seed, on skin',
  },
  related: ['pest/bed-bugs', 'guide/get-rid-of-bed-bugs', 'guide/bed-bug-eggs', 'guide/prepare-bed-bug-treatment', 'guide/who-pays-exterminator'],
  sources: [
    { label: "Gouvernement du Québec, reconnaître les punaises de lit et en prévenir l'infestation", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/reconnaitre-les-punaises-de-lit-et-en-prevenir-l-infestation' },
    { label: 'Santé publique et Ville de Montréal, vous déménagez? Attention aux punaises de lit', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_PunaisesLit_VousDemenagezAttPunaisesLit.pdf' },
    { label: 'Santé Québec Lanaudière, conseils pour déménager sans punaises (juin 2026)', url: 'https://www.cisss-lanaudiere.gouv.qc.ca/fileadmin/internet/cisss_lanaudiere/Documentation/Communiques/2026/6/CP_2026-06-25_Punaises_de_lit.pdf' },
    { label: 'Health Canada, bedbugs: how do I prevent an infestation?', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-prevent-infestation.html' },
    { label: 'Tribunal administratif du logement, insalubrité', url: 'https://www.tal.gouv.qc.ca/fr/le-logement/insalubrite' },
    { label: 'Ville de Montréal, collecte des encombrants', url: 'https://montreal.ca/articles/quoi-deposer-la-collecte-des-encombrants-et-residus-de-construction-100924' },
  ],
  text: {
    fr: {
      title: 'Déménagement et punaises de lit : quoi vérifier',
      description: "Avant le 1er juillet : quoi demander au propriétaire, comment inspecter le logement et le camion, et quels meubles usagés laisser sur le trottoir.",
      heading: 'Comment déménager sans rapporter de punaises de lit',
      cardText: 'Le logement, le camion, les boîtes et les meubles usagés à vérifier avant le 1er juillet.',
      summary: "Inspectez le nouveau logement à la lampe de poche avant d'y entrer un seul meuble. Vérifiez le camion et ses couvertures, et emballez le linge, les matelas et les divans dans du plastique fermé. Si vous avez déjà des punaises, faites traiter avant de partir, sinon elles déménagent avec vous.",
      sections: [
        {
          heading: 'Avant de signer le bail',
          blocks: [
            "Demandez par écrit s'il y a eu des punaises de lit dans le logement ou dans l'immeuble, et ce qui a été fait. Dans une [décision de 2019](https://www.tal.gouv.qc.ca/fr/resumes-decisions-etat-logement), le tribunal du logement a conclu qu'un propriétaire qui ne pouvait pas ignorer la présence de punaises dans son immeuble devait le dire aux locataires à la signature du bail.",
            "La Ville publie aussi les [déclarations d'extermination de punaises de lit](https://donnees.montreal.ca/dataset/declarations-exterminations-punaises-de-lit). Pour protéger la vie privée, chaque cas est placé à une intersection voisine, et la Ville précise qu'elle ne valide pas ces données. Vous y verrez si le secteur est touché, sans savoir pour votre immeuble.",
          ],
        },
        {
          heading: "Inspecter le logement avant d'entrer les meubles",
          blocks: [
            {
              steps: [
                'Arrivez avant le camion avec une lampe de poche, une vieille carte de crédit et un aspirateur.',
                'Commencez par les chambres. Éclairez les fissures des murs, les moulures et les plinthes.',
                'Regardez derrière les calorifères et autour des prises de courant, sans rien démonter.',
                'Ouvrez la garde-robe et vérifiez les coins, les tablettes et les trous de vis.',
                'Soulevez le bord des tapis, un endroit où les punaises se cachent bien.',
                "Débarrassez-vous de ce que l'ancien locataire a laissé, surtout un matelas ou un divan.",
                "Passez l'aspirateur partout et jetez le sac dans une poubelle à l'extérieur.",
              ],
            },
            "Cherchez des points noirs, des peaux vides, des [œufs blancs d'un millimètre](guide/bed-bug-eggs) ou l'insecte lui-même. Si vous en trouvez, prenez des photos, écrivez au propriétaire le jour même et laissez vos affaires dans leurs sacs. C'est à lui d'appeler un exterminateur. N'utilisez pas d'insecticide en attendant.",
          ],
        },
        {
          heading: 'Emballer et vérifier le camion',
          blocks: [
            {
              list: [
                "Mettez le linge, la literie et les rideaux dans des sacs de plastique, fermés par un nœud ou du ruban.",
                'Glissez les matelas, les sommiers et les divans dans de grandes housses de plastique scellées.',
                'Bouchez les trous, les poignées et les joints des boîtes de carton avec du gros ruban adhésif. Refusez les boîtes ramassées dehors.',
                "Avant de réserver des déménageurs, demandez ce qu'ils font contre les punaises et comment ils nettoient leurs couvertures.",
                "Inspectez un camion loué avant de le charger : le plancher, les coins, les couvertures. Passez l'aspirateur, ou au moins le balai.",
              ],
            },
            "Gardez les sacs fermés jusqu'à ce que vous ayez vérifié le nouveau logement. C'est tentant de tout ouvrir le premier soir, mais sortez seulement les draps et les vêtements du lendemain.",
          ],
        },
        {
          heading: 'Meubles usagés : quoi prendre, quoi laisser',
          blocks: [
            "Autour du 1er juillet, il y a des divans sur tous les coins de rue. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-prevenir-infestation.html) dit de ne jamais ramasser un matelas ou un sofa sur le trottoir. Pour le reste, ça dépend de ce que vous pouvez inspecter et chauffer.",
            {
              table: {
                caption: 'Quoi faire avec chaque objet',
                head: ['Objet', 'Quoi faire'],
                rows: [
                  ['Matelas ou sommier usagé', "Laissez-le. On ne peut pas voir ce qu'il y a dedans."],
                  ['Divan ou fauteuil usagé', "À éviter. Sinon, examinez les coutures, les fermetures éclair et le dessous, puis passez-le à la vapeur avant de l'entrer."],
                  ['Meuble en bois', 'Sortez les tiroirs. Vérifiez les joints, les glissières et les fentes, puis nettoyez-le.'],
                  ['Vêtements, rideaux, toutous', 'Transportez-les dans un sac fermé, puis 30 minutes à la sécheuse au plus chaud en arrivant.'],
                  ['Livres et cadres', 'Inspectez-les. En cas de doute, congélateur à -18 °C pendant 3,5 jours.'],
                  ['Matelas neuf', "Exigez qu'il soit livré scellé. Le même camion ramasse souvent les vieux matelas."],
                ],
              },
            },
          ],
        },
        {
          heading: 'Si votre logement actuel a des punaises',
          blocks: [
            "Déménager ne règle rien, parce que les punaises suivent dans les meubles, les boîtes et les vêtements. Avisez votre propriétaire tout de suite, avant de commencer les boîtes. Le traitement et les contrôles prennent plus d'un mois. Notre [liste de préparation](guide/prepare-bed-bug-treatment) aide à ne pas perdre de temps, et la page sur les [punaises de lit](pest/bed-bugs) explique ce qu'on fait sur place.",
            "S'il reste un doute le jour du départ, passez tout le linge à la sécheuse, scellez le reste et avertissez les déménageurs. En 2025, le Tribunal administratif du logement a condamné une locataire et son frère à verser près de 1 725 $ à leur propriétaire, après qu'un expert a établi que l'infestation venait de la chambre du frère. C'est [Éducaloi](https://educaloi.qc.ca/actualites-juridiques/des-souris-et-des-hommes-qui-est-responsable-lorsquun-logement-est-infeste-de-vermine-ou-de-rongeurs/) qui rapporte la décision.",
          ],
        },
        {
          heading: 'Jeter un matelas ou un divan infesté',
          blocks: [
            "Demandez d'abord l'avis de l'exterminateur, car la plupart des matelas et des meubles infestés peuvent être traités. S'il faut le jeter :",
            {
              steps: [
                'Emballez-le dans du plastique fermé avant de le sortir de la chambre.',
                'Une fois dehors, déchirez le tissu et écrivez « punaises » dessus pour que personne ne le ramasse.',
                'Appelez le 311 pour savoir quel jour le sortir. À Montréal, les matelas et les meubles rembourrés sont refusés à la [collecte des encombrants](https://montreal.ca/articles/quoi-deposer-la-collecte-des-encombrants-et-residus-de-construction-100924), sauf à Saint-Laurent. En dernier recours, ils vont avec les ordures.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Puis-je refuser un logement qui a des punaises de lit?',
          answer: "Un locataire peut refuser un logement impropre à l'habitation, c'est-à-dire dont l'état menace sérieusement la santé ou la sécurité, selon le [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/fr/le-logement/insalubrite). Mais le Tribunal a déjà jugé, en 2020, que des punaises de lit ne rendaient pas un logement impropre. Informez-vous auprès de lui avant de renoncer au bail.",
        },
        {
          question: 'Les punaises de lit peuvent-elles se cacher dans une auto?',
          answer: "Oui, si vous y avez transporté un meuble ou un sac infesté. Santé Canada conseille de vérifier l'auto après avoir aidé quelqu'un à déménager. Regardez les coutures des bancs et le coffre, passez l'aspirateur et jetez le sac.",
        },
        {
          question: 'Faut-il faire traiter le nouveau logement par précaution?',
          answer: "Non. Selon le gouvernement du Québec, un exterminateur devrait appliquer un pesticide [en dernier recours seulement](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire). Si l'inspection n'a rien donné, mettez une housse sur le matelas et des intercepteurs sous les pattes du lit, puis regardez dedans chaque semaine.",
        },
        {
          question: 'Combien de temps surveiller après le déménagement?',
          answer: "Au moins un mois. Un œuf peut prendre 17 jours à éclore, et une piqûre jusqu'à 14 jours à paraître. Si une marque vous inquiète, lisez notre guide sur les [piqûres de punaises de lit](guide/bed-bug-bites).",
        },
      ],
    },
    en: {
      title: 'Moving in Montreal without bringing bed bugs',
      description: 'Before July 1: what to ask the landlord, how to check the new apartment and the truck, and which used furniture to leave on the curb in Montreal.',
      heading: 'How to move without bringing bed bugs along',
      cardText: 'The new apartment, the truck, the boxes and used furniture to check before July 1.',
      summary: 'Go over the new apartment with a flashlight before a single piece of furniture goes in. Check the truck and its blankets, and seal laundry, mattresses and couches in plastic. If you already have bed bugs, get treated before you leave, or they will move with you.',
      sections: [
        {
          heading: 'Before you sign the lease',
          blocks: [
            "Ask in writing whether the apartment or the building has had bed bugs, and what was done about it. In a [2019 decision](https://www.tal.gouv.qc.ca/fr/resumes-decisions-etat-logement) (in French), Quebec's housing tribunal found that a landlord who could not have been unaware of bed bugs in the building had to tell tenants when they signed the lease.",
            'The City also publishes [bed bug extermination declarations](https://donnees.montreal.ca/dataset/declarations-exterminations-punaises-de-lit) (in French). For privacy, each case is placed at a nearby intersection, and the City states that it does not validate the data. It will show you whether the area is affected, but not whether your building is.',
          ],
        },
        {
          heading: 'Check the apartment before the furniture goes in',
          blocks: [
            {
              steps: [
                'Get there before the truck with a flashlight, an old credit card and a vacuum.',
                'Start with the bedrooms. Shine the light into wall cracks, mouldings and baseboards.',
                'Look behind the radiators and around the electrical outlets, without taking anything apart.',
                'Open the closet and check the corners, shelves and screw holes.',
                'Lift the edges of any carpet, a spot where bed bugs hide well.',
                'Get rid of whatever the last tenant left, especially a mattress or a couch.',
                'Vacuum everywhere and put the bag in an outdoor bin.',
              ],
            },
            'Look for black spots, empty skins, [white eggs a millimetre long](guide/bed-bug-eggs) or the insect itself. If you find any, take photos, write to the landlord the same day and leave your things in their bags. It is up to the landlord to call an exterminator. Do not use insecticide in the meantime.',
          ],
        },
        {
          heading: 'Packing, and checking the truck',
          blocks: [
            {
              list: [
                'Put laundry, bedding and curtains in plastic bags and close them with a knot or tape.',
                'Slide mattresses, box springs and couches into large plastic covers and seal them.',
                'Tape over the holes, handles and seams of cardboard boxes. Turn down boxes someone picked up outside.',
                'Before you book movers, ask what they do about bed bugs and how they clean their blankets.',
                'Inspect a rental truck before you load it: floor, corners, blankets. Vacuum it, or at least sweep it.',
              ],
            },
            "Keep the bags closed until you have checked the new place. It is tempting to open everything the first night, but take out only the sheets and the next day's clothes.",
          ],
        },
        {
          heading: 'Used furniture: what to take, what to leave',
          blocks: [
            'Around July 1 there is a couch on every street corner. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-prevent-infestation.html) says never to take a mattress or sofa from a curb. For everything else, it depends on what you can inspect and heat.',
            {
              table: {
                caption: 'What to do with each item',
                head: ['Item', 'What to do'],
                rows: [
                  ['Used mattress or box spring', 'Leave it. You cannot see what is inside.'],
                  ['Used couch or armchair', 'Best avoided. If you must, check the seams, zippers and underside, then steam it before it comes in.'],
                  ['Wood furniture', 'Pull out the drawers. Check the joints, slides and cracks, then clean it.'],
                  ['Clothes, curtains, stuffed toys', 'Carry them in a sealed bag, then 30 minutes in the hottest dryer cycle when you get home.'],
                  ['Books and picture frames', 'Inspect them. If in doubt, freeze at -18 °C for 3.5 days.'],
                  ['New mattress', 'Insist that it arrive sealed. The same truck often hauls away old ones.'],
                ],
              },
            },
          ],
        },
        {
          heading: 'If your current place has bed bugs',
          blocks: [
            'Moving does not solve it, because bed bugs come along in furniture, boxes and clothes. Tell your landlord right away, before you start packing. Treatment and follow-up checks take more than a month. Our [preparation checklist](guide/prepare-bed-bug-treatment) helps you avoid losing time, and the [bed bug page](pest/bed-bugs) explains what we do on site.',
            "If you are still unsure on the day you leave, put all the laundry through the dryer, seal the rest and warn the movers. In 2025, Quebec's housing tribunal ordered a tenant and her brother to pay their landlord close to $1,725 after an expert traced the infestation to the brother's bedroom. [Éducaloi](https://educaloi.qc.ca/en/legal-news/of-mice-and-men-whos-responsible-when-a-home-is-infested-with-pests-or-rodents/) reported the decision.",
          ],
        },
        {
          heading: 'Throwing out an infested mattress or couch',
          blocks: [
            'Ask the exterminator first, because most infested mattresses and furniture can be treated. If it has to go:',
            {
              steps: [
                'Seal it in plastic before you take it out of the bedroom.',
                'Once it is outside, slash the fabric and write "bed bugs" on it so nobody takes it home.',
                'Call 311 to find out which day to put it out. In Montreal, mattresses and upholstered furniture are refused in the [bulky item collection](https://montreal.ca/en/articles/items-can-be-disposed-bulky-objects-and-construction-material-100924), except in Saint-Laurent. As a last resort, they go out with the garbage.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Can I refuse an apartment that has bed bugs?',
          answer: "A tenant can refuse a dwelling that is unfit for habitation, meaning its condition is a serious threat to health or safety, according to Quebec's [housing tribunal](https://www.tal.gouv.qc.ca/fr/le-logement/insalubrite) (in French). In a 2020 case, though, the tribunal found that bed bugs did not make a dwelling unfit. Get information from the tribunal before you walk away from a lease.",
        },
        {
          question: 'Can bed bugs live in your car?',
          answer: 'They can hide there if you carried infested furniture or bags. Health Canada suggests checking your vehicle after you help a friend move. Look along the seat seams and in the trunk, vacuum, and throw out the bag.',
        },
        {
          question: 'Should I have the new apartment treated just in case?',
          answer: 'No. The Quebec government says an exterminator should apply pesticides [only as a last resort](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire) (in French). If you checked and found nothing, put an encasement on the mattress and interceptors under the bed legs, and check them every week.',
        },
        {
          question: 'How long should I keep checking after the move?',
          answer: 'At least a month. An egg can take 17 days to hatch and a bite up to 14 days to show. If a mark worries you, read our guide to [bed bug bites](guide/bed-bug-bites).',
        },
      ],
    },
  },
};

export default movingDay;
