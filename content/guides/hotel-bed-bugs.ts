import type { Guide } from '../types';

const hotelBedBugs: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'bed-bugs',
  related: ['pest/bed-bugs', 'guide/bed-bug-bites', 'guide/bed-bug-look-alikes', 'guide/bed-bugs-in-couch', 'guide/get-rid-of-bed-bugs', 'guide/hotel-bed-bug-plan'],
  sources: [
    { label: 'Santé Canada, punaises de lit : comment les éviter en voyage', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-eviter-voyage.html' },
    { label: "Gouvernement du Québec, reconnaître les punaises de lit et en prévenir l'infestation", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/reconnaitre-les-punaises-de-lit-et-en-prevenir-l-infestation' },
    { label: "Gouvernement du Québec, procéder à l'extermination de punaises de lit", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit' },
    { label: 'Université du Kentucky, Bed Bugs', url: 'https://entomology.mgcafe.uky.edu/ef636' },
    { label: 'Université de Californie, Bed Bugs', url: 'https://ipm.ucanr.edu/home-and-landscape/bed-bugs/' },
    { label: 'Santé publique de Montréal, guide sur les punaises de lit (2025)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
  ],
  text: {
    fr: {
      title: "Punaises de lit à l'hôtel : vérifier la chambre et la valise",
      description: "Où regarder avant de défaire la valise, quoi dire à la réception si vous en trouvez, et comment traiter vos bagages au retour : 30 minutes de sécheuse.",
      cardText: "La vérification à l'arrivée, quoi faire si vous en trouvez et comment défaire la valise au retour.",
      heading: "Punaises de lit à l'hôtel : quoi vérifier à l'arrivée et au retour",
      summary: "Laissez les valises dans la salle de bain et éclairez les coins du matelas, le sommier et l'arrière de la tête de lit. Si vous voyez des traces, demandez une chambre loin de celle-là ou changez d'hôtel. Au retour, videz la valise sur un plancher dur et passez les vêtements à la sécheuse 30 minutes.",
      sections: [
        {
          heading: 'Avant de partir',
          blocks: [
            "Mettez dans la valise une petite lampe de poche et quelques grands sacs de plastique qui ferment bien. Ils serviront au linge sale, ou à tout isoler si la chambre est infestée. Santé Canada suggère aussi de laisser votre oreiller à la maison.",
            "Une valise pâle en plastique rigide est le meilleur choix, parce que les punaises sont moins attirées par le plastique et s'y voient mieux. Si la vôtre est en tissu ou foncée, enfermez-la dans un sac blanc pendant le séjour. Le prix de la chambre ne vous protège pas : l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/bed-bugs/) signale qu'on trouve des punaises même dans les meilleurs hôtels.",
          ],
        },
        {
          heading: "Vérifier la chambre en arrivant",
          blocks: [
            "Faites le tour avant d'ouvrir la valise. Cet ordre suit les [conseils de Santé Canada pour les voyageurs](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-eviter-voyage.html).",
            {
              steps: [
                "Déposez les bagages dans la salle de bain, sur les tuiles ou dans le bain.",
                "Défaites le lit du côté des oreillers et regardez les draps, les oreillers et le haut du matelas.",
                'Soulevez les quatre coins du matelas. Éclairez les coutures et les replis, puis ceux du sommier.',
                "Glissez la lumière derrière la tête de lit et sur le mur. N'essayez pas de la décrocher, elle est lourde.",
                'Vérifiez le cadre et les pattes du lit, puis les coutures du fauteuil.',
                "Examinez le porte-bagages, surtout l'endroit où les sangles rejoignent le métal.",
                'Terminez par les fentes de la garde-robe.',
              ],
            },
            "Vous cherchez des points noirs ou bruns, des œufs blancs, des peaux vides ou l'insecte. Une punaise adulte est brune et plate. Nos [tableaux de comparaison](guide/bed-bug-look-alikes) aident à écarter les autres insectes.",
          ],
        },
        {
          heading: 'Où mettre vos affaires pendant le séjour',
          blocks: [
            {
              table: {
                caption: "Où ranger chaque chose à l'hôtel",
                head: ['Article', 'Bonne place', 'À éviter'],
                rows: [
                  ['Valise', 'Porte-bagages inspecté, bain ou plancher de tuiles', 'Le lit, le tapis, un fauteuil'],
                  ['Vêtements', 'Dans la valise fermée', 'Les tiroirs'],
                  ['Souliers', "À découvert, sur un plancher dur", 'Sous le lit ou dans la garde-robe'],
                  ['Linge sale', 'Dans un sac de plastique fermé', 'Par terre ou sur une chaise rembourrée'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Si vous trouvez des punaises',
          blocks: [
            {
              steps: [
                "Prenez une photo et avertissez la réception tout de suite, avant de déplacer vos affaires.",
                "Demandez une chambre dans une autre partie de l'hôtel, ou partez ailleurs. Une chambre voisine peut être touchée aussi.",
                "Enfermez dans des sacs scellés tout ce qui est sorti de la valise. Le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/reconnaitre-les-punaises-de-lit-et-en-prevenir-l-infestation) recommande de laisser vos affaires dans ces sacs jusqu'à ce que vous puissiez les traiter.",
                "Refaites la vérification au complet dans la nouvelle chambre.",
              ],
            },
            "Rien n'oblige à écourter le voyage. D'après l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef636), la plupart des infestations d'hôtel se limitent à quelques chambres.",
          ],
        },
        {
          heading: 'Défaire la valise au retour',
          blocks: [
            "Posez-la sur un plancher dur, dans l'entrée, le garage ou la salle de bain, jamais sur votre lit. Lavez tout le linge, porté ou non. Si vous manquez de temps, la sécheuse compte plus que la laveuse : le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit) la considère comme la meilleure méthode, et on peut y mettre le linge directement.",
            {
              table: {
                caption: 'Températures et durées pour chaque article',
                head: ['Article', 'Traitement', 'Réglage'],
                rows: [
                  ['Vêtements et tissus', 'Sécheuse', 'Au plus chaud, au moins 30 minutes'],
                  ['Linge sale à laver avant', 'Laveuse', "Eau à 60 °C qui recouvre tout, puis la sécheuse"],
                  ["Ce qui n'endure pas la chaleur", 'Congélateur', '-18 °C ou moins, étalé, au moins 3,5 jours'],
                  ['Trousse de toilette, brosse, livres', 'Inspection', 'Un article à la fois, à la lampe de poche'],
                  ['Valise', 'Aspirateur', 'Coutures et pochettes, puis le sac jeté dehors dans un plastique fermé'],
                ],
              },
            },
            "Si vous savez que la chambre était infestée, ne vous fiez pas à l'aspirateur pour la valise. L'Université du Kentucky rappelle qu'une punaise y est difficile à voir et conseille de la traiter à la chaleur ou de la jeter. À la maison, la chaleur veut dire un nettoyeur à vapeur qui atteint 100 °C, passé lentement sur les coutures, les pochettes et la doublure. En attendant, gardez-la dans un sac scellé, loin des chambres.",
          ],
        },
        {
          heading: 'Les semaines qui suivent',
          blocks: [
            "Une réaction à une piqûre peut prendre jusqu'à 14 jours à paraître. Des boutons au retour ne disent donc pas si vous avez été piqué là-bas ou chez vous, et notre guide sur les [piqûres](guide/bed-bug-bites) aide à s'y retrouver. Regardez les coutures de votre matelas une fois par semaine pendant quelque temps.",
            "Si vous trouvez une punaise à la maison, gardez l'insecte et, si vous êtes locataire, avisez votre propriétaire le jour même. Une infestation prise au début se limite souvent au lit. La page sur les [punaises de lit](pest/bed-bugs) explique la suite, et vous pouvez nous envoyer une photo par [WhatsApp](whatsapp).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Faut-il faire la même vérification dans un chalet ou un logement loué?',
          answer: "Oui. L'[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/bed-bugs/bed-bug-faqs) cite les auberges, les chalets, les bateaux de croisière et les trains parmi les endroits où l'on en trouve. Elles suivent le va-et-vient des dormeurs, et une chambre propre peut en avoir.",
        },
        {
          question: "Est-ce qu'une valise peut en ramener même si je n'ai pas été piqué?",
          answer: "Oui. Environ 3 personnes sur 10 ne réagissent pas aux piqûres, selon un [guide de la santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf). L'absence de boutons ne veut rien dire, alors passez tout à la sécheuse quand même.",
        },
        {
          question: "Puis-je vaporiser un insecticide dans la valise?",
          answer: "On ne le conseille pas. Santé Canada dit de [ne pas appliquer de pesticide](https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html) sur la literie ni sur une personne, sauf si l'étiquette le permet, et vos vêtements touchent votre peau toute la journée. La chaleur de la sécheuse règle la question pour tout ce qui peut y entrer.",
        },
      ],
    },
    en: {
      title: 'Bed bugs in hotels: how to check the room and your luggage',
      description: 'Where to look before you unpack, what to tell the front desk if you find bed bugs, and how to treat your luggage at home with 30 minutes in the dryer.',
      cardText: 'The check on arrival, what to do if you find them and how to unpack when you get home.',
      heading: 'Bed bugs in a hotel: what to check when you arrive and when you get home',
      summary: 'Leave your luggage in the bathroom and shine a light on the mattress corners, the box spring and behind the headboard. If you see signs, ask for a room far from that one or change hotels. Back home, unpack on a hard floor and run your clothes through the dryer for 30 minutes.',
      sections: [
        {
          heading: 'Before you leave',
          blocks: [
            'Pack a small flashlight and a few large plastic bags that seal. You can use them for dirty laundry, or to isolate everything if the room turns out to be infested. Health Canada also suggests leaving your own pillow at home.',
            'A light-coloured, hard plastic suitcase is the best choice, because bed bugs are less attracted to plastic and easier to spot on it. If yours is fabric or dark, keep it in a white bag during your stay. An expensive room is no protection: the [University of California](https://ipm.ucanr.edu/home-and-landscape/bed-bugs/) says bed bugs turn up in the finest hotels.',
          ],
        },
        {
          heading: 'Check the room when you arrive',
          blocks: [
            "Do this before you open your suitcase. The order follows [Health Canada's advice for travellers](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-avoid-them-when-travelling.html).",
            {
              steps: [
                'Put your bags in the bathroom, on the tiles or in the tub.',
                'Pull back the bedding at the pillow end and look at the sheets, the pillows and the top of the mattress.',
                'Lift all four corners of the mattress. Light up the seams and folds, then do the same with the box spring.',
                "Shine the light behind the headboard and along the wall. Don't try to take it down, it is heavy.",
                'Check the bed frame and legs, then the seams of the armchair.',
                'Look over the luggage rack, mostly where the straps meet the metal.',
                'Finish with the cracks inside the closet.',
              ],
            },
            'You are looking for black or brown dots, white eggs, empty skins or the insect itself. An adult bed bug is flat and brown. Our [comparison tables](guide/bed-bug-look-alikes) help you rule out other insects.',
          ],
        },
        {
          heading: 'Where to keep your things during the stay',
          blocks: [
            {
              table: {
                caption: 'Where each item goes in a hotel room',
                head: ['Item', 'Good spot', 'Avoid'],
                rows: [
                  ['Suitcase', 'An inspected luggage rack, the tub or a tile floor', 'The bed, the carpet, an armchair'],
                  ['Clothes', 'In the closed suitcase', 'The drawers'],
                  ['Shoes', 'Out in the open on a hard floor', 'Under the bed or in the closet'],
                  ['Dirty laundry', 'In a sealed plastic bag', 'The floor or an upholstered chair'],
                ],
              },
            },
          ],
        },
        {
          heading: 'If you find bed bugs',
          blocks: [
            {
              steps: [
                'Take a photo and tell the front desk right away, before you move your things.',
                'Ask for a room in another part of the hotel, or go somewhere else. The room next door may be affected too.',
                'Seal everything that came out of the suitcase in plastic bags. The [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/recognising-bed-bugs-and-preventing-infestation) recommends keeping your belongings in those bags until you can treat them.',
                'Do the full check again in the new room.',
              ],
            },
            "You don't have to cut the trip short. According to the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef636), most hotel infestations are limited to a few rooms.",
          ],
        },
        {
          heading: 'Unpacking when you get home',
          blocks: [
            'Set the suitcase on a hard floor in the entrance, the garage or the bathroom, never on your bed. Wash all your clothes, worn or not. If you are short on time, the dryer matters more than the washer: the [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/exterminating-bed-bugs) calls it the best method, and clothes can go straight in.',
            {
              table: {
                caption: 'Temperatures and times for each item',
                head: ['Item', 'Treatment', 'Setting'],
                rows: [
                  ['Clothes and fabrics', 'Dryer', 'Hottest setting, at least 30 minutes'],
                  ['Dirty laundry that needs a wash', 'Washer', 'Water at 60 °C covering everything, then the dryer'],
                  ["Things that can't take heat", 'Freezer', '-18 °C or colder, spread out, at least 3.5 days'],
                  ['Toiletry bag, hairbrush, books', 'Inspection', 'One item at a time, with a flashlight'],
                  ['Suitcase', 'Vacuum', 'Seams and pockets, then the vacuum bag goes outside in sealed plastic'],
                ],
              },
            },
            "If you know the room was infested, vacuuming the suitcase is not enough. The University of Kentucky points out that bed bugs are hard to see in luggage, and advises treating the suitcase with heat or discarding it. At home, heat means a steam cleaner that reaches 100 °C, moved slowly over the seams, pockets and lining. Until then, keep it in a sealed bag away from the bedrooms.",
          ],
        },
        {
          heading: 'The weeks after',
          blocks: [
            'A bite can take up to 14 days to show. Bumps after a trip do not tell you whether you were bitten there or at home, and our guide to [bed bug bites](guide/bed-bug-bites) can help you sort it out. Look at the seams of your mattress once a week for a while.',
            'If you find a bed bug at home, keep the insect and, if you rent, tell your landlord the same day. An infestation caught early is often limited to the bed. The [bed bug page](pest/bed-bugs) explains what comes next, and you can send us a photo on [WhatsApp](whatsapp).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Should I do the same check in a cottage or a short-term rental?',
          answer: 'Yes. [Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/bed-bugs/bed-bug-faqs) lists hostels, cabins, cruise ships and trains among the places where they turn up. They follow the turnover of sleepers, and a clean room can have them.',
        },
        {
          question: "Can I bring bed bugs home if I wasn't bitten?",
          answer: 'Yes. About 3 people in 10 do not react to the bites, according to a [Montreal public health guide](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French). Having no bumps proves nothing, so run the dryer anyway.',
        },
        {
          question: 'Can I spray insecticide in my suitcase?',
          answer: 'We advise against it. Health Canada says [not to apply a pesticide](https://www.canada.ca/en/health-canada/services/about-pesticides/use-pesticides-safely.html) to bedding or to a person unless the label allows it, and your clothes are against your skin all day. The heat of the dryer takes care of whatever fits inside.',
        },
      ],
    },
  },
};

export default hotelBedBugs;
