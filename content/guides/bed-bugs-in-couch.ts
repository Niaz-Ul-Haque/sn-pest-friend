import type { Guide } from '../types';

const bedBugsInCouch: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'bed-bugs',
  related: ['pest/bed-bugs', 'guide/moving-day', 'guide/bed-bug-look-alikes', 'guide/get-rid-of-bed-bugs', 'guide/hotel-bed-bugs'],
  sources: [
    { label: 'Santé Canada, punaises de lit : comment prévenir une infestation', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-prevenir-infestation.html' },
    { label: "Gouvernement du Québec, procéder à l'extermination de punaises de lit", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit' },
    { label: 'Ville de Montréal, collecte des encombrants', url: 'https://montreal.ca/articles/quoi-deposer-la-collecte-des-encombrants-et-residus-de-construction-100924' },
    { label: 'Université du Kentucky, Bed Bugs', url: 'https://entomology.mgcafe.uky.edu/ef636' },
    { label: 'Université Purdue, Bed Bug Furniture Inspection and Disposal Protocol', url: 'https://www.extension.entm.purdue.edu/bedbugs/furnitureDisposal.php' },
    { label: "Santé publique de Montréal, guide sur les punaises de lit (2025)", url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
  ],
  text: {
    fr: {
      title: 'Punaises de lit dans le divan : où regarder, quoi faire',
      description: "Les sept endroits à vérifier sur un divan, quoi faire avant de vous y asseoir, comment examiner un meuble usagé et la règle de Montréal pour en jeter un.",
      cardText: "Où regarder sur un divan, quand le garder et comment en examiner un avant de l'acheter.",
      heading: 'Punaises de lit dans un divan : le vérifier, le traiter ou le jeter',
      summary: "Enlevez les coussins et éclairez les coutures, les fermetures éclair, les fentes du siège, le dessous et les pattes. Si vous trouvez des punaises, n'utilisez plus le divan, mais continuez de dormir dans votre lit. Un divan en bon état se traite. Parlez à un exterminateur avant de le jeter.",
      sections: [
        {
          heading: 'Pourquoi elles vont dans un divan',
          blocks: [
            "Après le lit, les divans et les fauteuils sont les cachettes les plus probables, selon l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef636), surtout quand quelqu'un y dort. Pensez à la personne qui s'assoupit devant la télé ou à la visite qui couche au salon.",
            "Une punaise affamée pique aussi en plein jour. Elle peut marcher de 1,5 à 6 mètres entre sa cachette et vous, d'après l'[EPA](https://www.epa.gov/bedbugs/how-find-bed-bugs), l'agence américaine de l'environnement. Dans un petit logement, inspectez donc le lit et le divan le même jour.",
          ],
        },
        {
          heading: 'Inspecter le divan, étape par étape',
          blocks: [
            "Prenez une lampe de poche, une vieille carte de crédit coupée en triangle et une lingette humide. La méthode vient de [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-prevenir-infestation.html) et de l'Université Purdue.",
            {
              steps: [
                'Enlevez les coussins un à la fois et posez-les sur un sac de plastique blanc.',
                'Passez la carte le long des coutures de chaque coussin, puis ouvrez les fermetures éclair.',
                'Éclairez le siège vide. Regardez la fente qui en fait le tour, contre le dossier et les bras.',
                "Soulevez la jupe et les plis du tissu, s'il y en a.",
                'À deux, renversez le divan pour voir le dessous, là où le tissu est fixé au cadre.',
                'Examinez chaque patte à la jonction avec le rembourrage.',
                "S'il s'ouvre en lit, vérifiez les coins et les replis du matelas.",
              ],
            },
            "Vous cherchez des points noirs ou bruns, des points blancs (les œufs) et des insectes, vivants ou morts. Frottez un point foncé avec la lingette. S'il vire au brun-rouge, c'est probablement un excrément de punaise. Si vous tenez un insecte, comparez-le aux [insectes qui ressemblent à la punaise de lit](guide/bed-bug-look-alikes).",
          ],
        },
        {
          heading: 'Quoi faire selon ce que vous trouvez',
          blocks: [
            {
              table: {
                caption: 'Ce que vous voyez sur le divan et la prochaine étape',
                head: ['Vous trouvez', 'Quoi faire'],
                rows: [
                  ['Une punaise vivante', 'Gardez-la dans un sac fermé, prenez une photo et avisez votre propriétaire le jour même. Si la maison est à vous, appelez-nous.'],
                  ['Des points qui virent au brun-rouge', 'Inspectez aussi le lit et les autres fauteuils, puis faites confirmer.'],
                  ['Des peaux vides ou un insecte mort', "Cherchez une punaise vivante. Ces restes peuvent dater d'une infestation déjà réglée."],
                  ['Rien, mais vous avez des piqûres', 'Posez un intercepteur sous chaque patte et surveillez.'],
                ],
              },
            },
            "Un intercepteur est une coupelle qui piège les punaises en route vers vous. Éloignez le divan du mur et regardez dans les coupelles chaque semaine ou aux deux semaines, comme le suggère l'[Université Rutgers](https://extension.rutgers.edu/fs1326). Les marques sur la peau ne prouvent rien à elles seules, et notre guide sur les [piqûres de punaises de lit](guide/bed-bug-bites) explique pourquoi.",
          ],
        },
        {
          heading: 'Avant de vous y asseoir ou d\'y dormir',
          blocks: [
            "Si vous avez vu des punaises, laissez le divan libre jusqu'au traitement. Ne passez pas non plus vos nuits au salon pour fuir une chambre infestée. Santé Canada [déconseille de changer de pièce](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-assurer-qu-elles-reviendront-pas.html), parce que les punaises peuvent vous suivre.",
            {
              list: [
                "Passez l'aspirateur dans les coutures et les fentes, puis jetez le sac dehors, bien fermé. Il restera des punaises dans le meuble, et l'aspirateur ne tue pas celles qu'il ramasse.",
                'Mettez les housses amovibles et les couvertures à la sécheuse au plus chaud, au moins 30 minutes.',
                "Ne vaporisez rien sur le tissu. La santé publique de Montréal prévient qu'un insecticide qui n'est pas homologué pour les meubles rembourrés peut nuire à votre santé.",
                'La vapeur tue les punaises qu\'elle touche, si vous avancez lentement, à environ 2 cm par seconde. Oubliez-la sur le cuir, le vinyle ou le lin.',
              ],
            },
          ],
        },
        {
          heading: 'Faut-il jeter le divan?',
          blocks: [
            "Rarement, si le tissu est intact. Le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit) conseille de traiter sur place un meuble en bon état et de jeter celui qui est abîmé. Par un trou ou une déchirure, les punaises peuvent aller pondre dans la bourrure, où on les atteint mal.",
            "S'il doit partir, emballez-le dans du plastique scellé, tailladez le tissu et écrivez « punaises » dessus. À Montréal, un meuble rembourré est [refusé à la collecte des encombrants](https://montreal.ca/articles/quoi-deposer-la-collecte-des-encombrants-et-residus-de-construction-100924), sauf à Saint-Laurent. Vous pouvez l'apporter à l'écocentre, où il ne sera pas recyclé. En dernier recours, il part avec les ordures. Appelez d'abord le 311, dites que le meuble est infesté et demandez quoi en faire dans votre arrondissement.",
            "Attendez que l'infestation soit complètement réglée avant d'acheter le suivant. Notre page sur les [punaises de lit](pest/bed-bugs) décrit le traitement et le prix de départ.",
          ],
        },
        {
          heading: 'Examiner un divan usagé avant de le prendre',
          blocks: [
            "Au bord du trottoir, la réponse est non. Santé Canada dit de ne jamais ramasser un sofa abandonné, et vous ne saurez pas pourquoi il est là. Chez un vendeur, faites l'inspection avant de charger le divan dans la voiture.",
            {
              list: [
                "Demandez depuis quand il est entreposé et s'il y a déjà eu des punaises dans le logement.",
                'Refaites les étapes ci-dessus, y compris le dessous. Si on refuse que vous le renversiez, laissez-le là.',
                'Passez votre tour si le tissu est troué, parce que vous ne pouvez pas voir à l\'intérieur.',
                "Un seul point suspect suffit pour dire non. L'[Université Purdue](https://www.extension.entm.purdue.edu/bedbugs/furnitureDisposal.php) conseille de ne pas entrer un meuble qui montre des signes.",
                "Même s'il a l'air propre, passez-le à la vapeur avant de l'entrer chez vous.",
              ],
            },
            "Pour les matelas, les commodes et les vêtements usagés, voyez le tableau de notre guide sur le [déménagement](guide/moving-day).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Une housse antipunaises suffit-elle pour un divan?',
          answer: "Non, pas seule. Il existe des housses à l'épreuve des punaises pour les divans et les causeuses, et l'Université du Kentucky précise qu'un exterminateur peut en fournir. Elles enferment les punaises qui sont dans le meuble. Celles qui vivent dans le lit ou les plinthes peuvent encore grimper dessus et vous piquer.",
        },
        {
          question: "Peut-on laisser le divan dehors l'hiver pour tuer les punaises?",
          answer: "On ne s'y fierait pas. Le Québec demande -18 °C ou moins pendant au moins 3,5 jours, et précise que le froid doit saisir les punaises rapidement, sinon elles s'adaptent et survivent. L'Université du Kentucky parle d'une à deux semaines sous 0 °C. Dehors, vous ne contrôlez ni la température ni sa durée.",
        },
        {
          question: 'Je me suis assis sur un divan infesté. Est-ce que je les ramène chez moi?',
          answer: "C'est possible. [Virginia Tech](https://www.pubs.ext.vt.edu/ENTO/ENTO-31/ENTO-31.html) conseille de vérifier les coutures et le bord des pantalons, les semelles et les lacets. En arrivant, mettez vos vêtements directement à la sécheuse, au plus chaud, pendant 30 minutes. Une visite courte ne veut pas dire que votre logement est infesté.",
        },
      ],
    },
    en: {
      title: 'Bed bugs in the couch: where to look and what to do',
      description: 'Seven places to check on a couch, what to do before you sit or sleep on it, how to inspect a used one, and the Montreal rule for throwing one out.',
      cardText: 'Where to look on a couch, when to keep it and how to check a used one before you buy.',
      heading: 'Bed bugs in a couch: check it, treat it or throw it out',
      summary: 'Take off the cushions and shine a light on the seams, zippers, seat gaps, underside and legs. If you find bed bugs, stop using the couch but keep sleeping in your own bed. A couch in good shape can be treated, so talk to an exterminator before you get rid of it.',
      sections: [
        {
          heading: 'Why they end up in a couch',
          blocks: [
            'After the bed, sofas and recliners are the most likely hiding places, according to the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef636), especially when someone sleeps on them. Think of whoever dozes off in front of the TV, or the guest who had the living room last month.',
            'A hungry bed bug will bite in daylight too. It can travel 1.5 to 6 metres from its hiding place to reach you, says the U.S. [EPA](https://www.epa.gov/bedbugs/how-find-bed-bugs). In a small apartment, check the bed and the couch on the same day.',
          ],
        },
        {
          heading: 'How to inspect a couch, step by step',
          blocks: [
            'You need a flashlight, an old credit card cut into a triangle and a wet wipe. The method comes from [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-prevent-infestation.html) and Purdue University.',
            {
              steps: [
                'Take the cushions off one at a time and set them on a white plastic bag.',
                'Run the card along the seams of each cushion, then open the zippers.',
                'Shine the light on the bare seat and into the gap that runs along the back and arms.',
                'Lift the skirt and any folds in the fabric.',
                'With a second person, tip the couch over to see where the fabric is attached to the frame.',
                'Look at each leg where it meets the upholstery.',
                'If it folds out into a bed, check the corners and creases of the mattress.',
              ],
            },
            'You are looking for black or brown dots, white dots (eggs) and insects, dead or alive. Rub a dark dot with the wipe. If it turns brownish red, it is probably bed bug droppings. If you have caught an insect, compare it with the [bugs that look like bed bugs](guide/bed-bug-look-alikes).',
          ],
        },
        {
          heading: 'What to do with what you find',
          blocks: [
            {
              table: {
                caption: 'What you see on the couch and the next step',
                head: ['You find', 'What to do'],
                rows: [
                  ['A live bed bug', 'Keep it in a sealed bag, take a photo and tell your landlord the same day. If you own the home, call us.'],
                  ['Dots that turn brownish red', 'Check the bed and the other upholstered chairs too, then have it confirmed.'],
                  ['Empty skins or a dead insect', 'Look for a live one. These can be left over from an infestation that was already dealt with.'],
                  ['Nothing, but you have bites', 'Put an interceptor under each leg and keep watching.'],
                ],
              },
            },
            'An interceptor is a small dish that traps bed bugs on their way to you. Pull the couch away from the wall and look in the dishes every week or two, as [Rutgers University](https://extension.rutgers.edu/fs1326) suggests. Marks on your skin prove nothing on their own, and our guide to [bed bug bites](guide/bed-bug-bites) explains why.',
          ],
        },
        {
          heading: 'Before you sit or sleep on it',
          blocks: [
            'If you have seen bed bugs, leave the couch empty until it is treated. Moving to the living room to get away from an infested bedroom is a bad idea too. Health Canada [advises against changing rooms](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-make-sure-they-don-t-come-back.html), because the bugs may follow you.',
            {
              list: [
                'Vacuum the seams and gaps, then seal the bag and put it in an outside bin. Some bugs will be left, and vacuuming does not kill the ones it picks up.',
                'Put removable covers and blankets in the dryer on the hottest setting for at least 30 minutes.',
                "Don't spray the fabric. Montreal public health warns that an insecticide not registered for upholstered furniture can harm your health.",
                'Steam kills the bugs it touches if you go slowly, about 2 cm per second. Skip it on leather, vinyl or linen.',
              ],
            },
          ],
        },
        {
          heading: 'Should you throw the couch out?',
          blocks: [
            'Rarely, if the fabric is intact. The [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/exterminating-bed-bugs) says to treat furniture that is in good shape and discard what is damaged. Through a hole or a tear, bed bugs can get into the stuffing and lay eggs there, where they are hard to reach.',
            'If it has to go, wrap it in sealed plastic, slash the fabric and write "bed bugs" on it. Montreal [refuses upholstered furniture in the bulky item collection](https://montreal.ca/en/articles/items-can-be-disposed-bulky-objects-and-construction-material-100924), except in Saint-Laurent. You can take it to an ecocentre, where it will not be recycled. As a last resort it goes out with the garbage. Call 311 first, say the furniture is infested and ask what your borough wants you to do.',
            'Wait until the infestation is fully under control before you buy the next one. Our [bed bug page](pest/bed-bugs) covers the treatment and the starting price.',
          ],
        },
        {
          heading: 'How to check a used couch before you take it',
          blocks: [
            'If it is sitting at the curb, the answer is no. Health Canada says never to pick up an abandoned sofa, and you have no way of knowing why it is there. If you are buying from someone, do the inspection before the couch goes in your car.',
            {
              list: [
                'Ask how long it has been in storage and whether the home has ever had bed bugs.',
                'Go through the steps above, underside included. If the seller will not let you tip it over, leave it.',
                'Pass on a couch with holes in the fabric, because you cannot see inside.',
                'One suspicious dot is enough to say no. [Purdue University](https://www.extension.entm.purdue.edu/bedbugs/furnitureDisposal.php) advises against bringing in furniture that shows signs.',
                'Even if it looks clean, steam it before it comes into your home.',
              ],
            },
            'For used mattresses, dressers and clothes, see the table in our [moving day guide](guide/moving-day).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Is a bed bug cover enough for a couch?',
          answer: 'Not by itself. Bed bug proof covers exist for sofas and loveseats, and the University of Kentucky notes that pest control companies can supply them. A cover locks in the bugs that are already inside. The ones living in the bed or the baseboards can still climb on top and bite you.',
        },
        {
          question: 'Can I leave the couch outside in winter to kill the bed bugs?',
          answer: "We wouldn't count on it. Quebec asks for -18 °C or colder for at least 3.5 days, and says the bugs have to cool quickly or they adapt and survive. The University of Kentucky talks about one to two weeks below freezing. Outside, you don't control how cold it gets or how long it lasts.",
        },
        {
          question: 'I sat on an infested couch. Did I bring bed bugs home?',
          answer: 'You might have. [Virginia Tech](https://www.pubs.ext.vt.edu/ENTO/ENTO-31/ENTO-31.html) suggests checking the seams and cuffs of your pants, the soles of your shoes and the laces. When you get home, put your clothes straight into the dryer on the hottest setting for 30 minutes. One short visit does not mean your home is infested.',
        },
      ],
    },
  },
};

export default bedBugsInCouch;
