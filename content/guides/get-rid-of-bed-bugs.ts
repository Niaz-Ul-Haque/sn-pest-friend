import type { Guide } from '../types';

const getRidOfBedBugs: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'bed-bugs',
  related: ['pest/bed-bugs', 'guide/prepare-bed-bug-treatment', 'guide/bed-bug-bites', 'guide/bed-bug-eggs', 'guide/choose-exterminator', 'guide/bed-bug-heat-treatment'],
  sources: [
    { label: "Gouvernement du Québec, procéder à l'extermination de punaises de lit", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit' },
    { label: 'Ville de Montréal, comment se débarrasser des punaises de lit', url: 'https://montreal.ca/articles/comment-se-debarrasser-des-punaises-de-lit-98709' },
    { label: 'Direction régionale de santé publique de Montréal, guide sur les punaises de lit (2025)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
    { label: 'Health Canada, bedbugs: how do I get rid of them?', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-get-rid-them.html' },
    { label: 'US Environmental Protection Agency, do-it-yourself bed bug control', url: 'https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control' },
    { label: 'Virginia Tech, bed bug biology and behavior', url: 'https://www.pubs.ext.vt.edu/ENTO/ENTO-8/ENTO-8.html' },
  ],
  text: {
    fr: {
      title: 'Comment se débarrasser des punaises de lit à Montréal',
      description: "Sécheuse au plus chaud pendant 30 minutes, lit isolé, aucun insecticide du commerce : les étapes dans l'ordre et le moment d'appeler un exterminateur.",
      heading: 'Comment se débarrasser des punaises de lit',
      cardText: "Les étapes dans l'ordre, les bons réglages et ce qui empire la situation.",
      summary: "Avisez votre propriétaire, passez le linge à la sécheuse au cycle le plus chaud pendant au moins 30 minutes et gardez-le dans des sacs fermés. Aspirez le lit et isolez-le du mur et du plancher. Ne vaporisez rien : Santé Canada recommande fortement de confier le traitement à une entreprise titulaire d'un permis.",
      sections: [
        {
          heading: "Quoi faire aujourd'hui, dans l'ordre",
          blocks: [
            {
              steps: [
                "Confirmez que c'est bien une punaise de lit. Une piqûre ne suffit pas. Notre guide sur les [piqûres](guide/bed-bug-bites) montre où chercher l'insecte et ses traces.",
                "Écrivez à votre propriétaire, avec une photo et la date. La [Ville de Montréal](https://montreal.ca/articles/comment-se-debarrasser-des-punaises-de-lit-98709) demande au locataire de l'aviser immédiatement et de ne pas régler le problème seul.",
                "Continuez de dormir dans la même chambre. Si vous allez dormir au salon, des punaises peuvent vous suivre.",
                "Laissez les objets dans la pièce touchée. Ce qui doit en sortir part dans un sac de plastique fermé.",
                'Passez à la sécheuse les draps, les oreillers, les rideaux et les vêtements qui traînent au sol.',
                "Dégagez le dessous du lit. Mettez les boîtes de carton dans un sac fermé avant de les jeter, car les punaises s'y cachent.",
              ],
            },
          ],
        },
        {
          heading: 'Sécheuse, laveuse, vapeur ou congélateur',
          blocks: [
            "Mettez le linge directement dans la sécheuse, sans le laver d'abord. Un lavage ordinaire atteint rarement 60 °C et peut laisser des punaises et des œufs vivants. Lavez seulement ce qui est sale, puis séchez-le au plus chaud.",
            {
              table: {
                caption: "Quelle méthode pour quel objet",
                head: ['Méthode', 'Réglage', 'Pour quoi'],
                rows: [
                  ['Sécheuse', 'Cycle le plus chaud, au moins 30 minutes (50 °C ou plus)', 'Vêtements, literie, rideaux, toutous, souliers'],
                  ['Laveuse', "Eau à 60 °C qui recouvre tout, cycle complet. Une laveuse frontale n'en met souvent pas assez", "Linge sale, ou si vous n'avez pas de sécheuse"],
                  ['Vapeur', "Vapeur à 100 °C, embout déplacé d'environ 2 cm par seconde", 'Matelas, sommier, [divan](guide/bed-bugs-in-couch), fauteuil'],
                  ['Congélateur', '-18 °C ou moins, au moins 3,5 jours, objets étalés', 'Livres, jouets, petits objets'],
                  ['Sac scellé', "Jusqu'à un an", 'Ce qui ne supporte ni la chaleur ni le froid'],
                ],
              },
            },
            "Mettez un thermomètre dans le congélateur, car ceux des cuisines ne sont pas toujours assez froids. La vapeur abîme le cuir, le vinyle, le lin, les meubles laminés, le papier peint et tout ce qui est électronique. Une fois l'article traité, scellez-le dans un sac propre et gardez-le hors de la pièce jusqu'à la fin du traitement.",
          ],
        },
        {
          heading: "Passer l'aspirateur, puis isoler le lit",
          blocks: [
            "L'aspirateur retire des punaises, mais il ne les tue pas. Passez-le lentement sur les coutures du matelas, le sommier, les tiroirs et les plinthes. Une brosse dure aide à décoller les œufs. Jetez tout de suite le sac dans un sac de plastique fermé, dehors. Évitez les aspirateurs dont le sac ou le boyau est en tissu, parce que les punaises peuvent s'y loger.",
            'Isolez ensuite le lit :',
            {
              list: [
                "Éloignez-le d'au moins 15 cm du mur.",
                'Rentrez les draps et les couvertures sous le matelas. Rien ne doit toucher au plancher.',
                'Mettez un intercepteur sous chaque patte. Ces coupelles de plastique lisse retiennent les punaises qui essaient de monter ou de descendre.',
                'Enfermez le matelas et le sommier dans des housses antipunaises à fermeture éclair, et laissez-les en place pendant un an.',
              ],
            },
          ],
        },
        {
          heading: 'Ce qui empire la situation',
          blocks: [
            {
              list: [
                "Les insecticides du commerce. Mal utilisés, ils peuvent nuire à la santé et rendre les punaises plus résistantes, selon le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit).",
                "Les bombes insecticides. Le produit n'entre pas dans les fentes où les punaises se cachent.",
                "L'alcool à friction, le kérosène et l'essence. Une étincelle ou une cigarette suffit pour mettre le feu.",
                "Les générateurs d'ozone. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-debarrasser.html) dit de ne pas s'en servir : aucun n'est approuvé contre les punaises, et le gaz irrite les yeux et la gorge.",
                "Monter le thermostat ou brancher des chaufferettes. L'air n'atteint pas la température qui tue, et le risque d'incendie est réel.",
                "Partir quelques semaines. Une punaise peut survivre de quelques semaines à plus d'un an sans se nourrir, et elle sera là à votre retour.",
              ],
            },
          ],
        },
        {
          heading: 'Quand appeler un exterminateur',
          blocks: [
            "Dès que vous avez une preuve. Dans un immeuble, les punaises passent d'un logement à l'autre par les tuyaux et les murs. Demandez qu'on inspecte aussi les voisins de chaque côté, au-dessus et au-dessous.",
            "Notre inspection et notre soumission sont gratuites. Un deuxième traitement est parfois nécessaire : demandez-nous si votre prix le comprend et quand la garantie s'applique. La page sur les [punaises de lit](pest/bed-bugs) décrit les méthodes, et notre [liste de préparation](guide/prepare-bed-bug-treatment) dit quoi faire avant notre visite.",
            "À Montréal, l'entreprise doit [déclarer chaque intervention à la Ville](https://montreal.ca/declarer-une-intervention-dextermination-de-punaises-de-lit) dans les 5 jours. Demandez-lui si elle le fait, et vérifiez son permis. Notre guide explique [comment choisir un exterminateur](guide/choose-exterminator).",
          ],
        },
        {
          heading: "Comment savoir si c'est fini",
          blocks: [
            "La [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) parle de réussite après trois visites de contrôle, espacées de 14 jours, sans voir une seule punaise. Le guide vise les résidences de personnes âgées, mais le même suivi peut servir chez vous. Comptez plus d'un mois.",
            "Entre-temps, regardez chaque semaine dans les intercepteurs et les coutures du matelas. Une petite punaise pâle peut sortir d'un [œuf](guide/bed-bug-eggs) après le traitement. Si vous en voyez une, notez la date et l'endroit, puis appelez-nous. On explique ce qui est [normal après un traitement](guide/bed-bugs-after-treatment).",
            "Ne vous fiez pas aux bosses, puisqu'une marque peut prendre jusqu'à 14 jours à paraître. L'EPA, l'agence américaine de l'environnement, conseille de vérifier de temps en temps pendant un an.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Combien de temps faut-il pour se débarrasser des punaises de lit?',
          answer: "De quelques semaines à quelques mois, selon l'[EPA](https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control). Tout dépend du nombre de punaises, de ce qui encombre les pièces et des logements voisins. Méfiez-vous si on vous promet une date.",
        },
        {
          question: 'Faut-il jeter son matelas?',
          answer: "Rarement. Un matelas en bon état se traite à la vapeur, puis on le met dans une housse. Santé Canada suggère de jeter le lit si les punaises sont dans le sommier ou dans des trous du tissu. Demandez l'avis de l'exterminateur avant. S'il faut le jeter, emballez-le avant de le sortir. Une fois dehors, déchirez le tissu et écrivez « punaises » dessus.",
        },
        {
          question: 'Est-ce que les punaises de lit partent toutes seules?',
          answer: "Non. Tant que quelqu'un dort là, elles se nourrissent et pondent. Dans une pièce à plus de 21 °C, leur nombre peut doubler tous les 16 jours, selon [Virginia Tech](https://www.pubs.ext.vt.edu/ENTO/ENTO-8/ENTO-8.html).",
        },
        {
          question: 'La terre de diatomées fonctionne-t-elle contre les punaises de lit?',
          answer: "Rarement, selon l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef636), qui la juge salissante et peu utile contre une infestation. Celle qu'on vend pour les piscines ou l'alimentation est mauvaise à respirer. Peu importe le produit, cherchez le numéro d'homologation de Santé Canada sur l'étiquette.",
        },
        {
          question: "D'où viennent mes punaises de lit?",
          answer: "Souvent d'une valise, d'un sac, d'un meuble usagé ou d'un logement voisin. Une seule femelle fécondée suffit pour commencer. La propreté n'y est pour rien.",
        },
      ],
    },
    en: {
      title: 'How to get rid of bed bugs in Montreal',
      description: 'Hot dryer for 30 minutes, an isolated bed and no store-bought spray: the steps in order, what makes bed bugs worse, and when to call an exterminator.',
      heading: 'How to get rid of bed bugs',
      cardText: 'The steps in order, the right settings, and what makes the problem worse.',
      summary: 'Tell your landlord, run your laundry through the dryer on the hottest cycle for at least 30 minutes and keep it in sealed bags. Vacuum the bed and keep it away from the wall and floor. Do not spray anything: Health Canada strongly recommends hiring a licensed company for the treatment.',
      sections: [
        {
          heading: 'What to do today, in order',
          blocks: [
            {
              steps: [
                'Make sure it is a bed bug. A bite is not enough. Our guide to [bed bug bites](guide/bed-bug-bites) shows where to look for the insect and its traces.',
                'Write to your landlord, with a photo and the date. The [City of Montreal](https://montreal.ca/en/articles/how-to-get-rid-bed-bugs-98709) asks tenants to give notice immediately and not to try fixing it on their own.',
                'Stay in the same bedroom. If you move to the living room, bed bugs can follow you.',
                'Leave belongings in the affected room. Anything that has to come out goes into a sealed plastic bag first.',
                'Put sheets, pillows, curtains and any clothes on the floor through the dryer.',
                'Clear out the space under the bed. Bag cardboard boxes before you throw them out, since bed bugs hide in them.',
              ],
            },
          ],
        },
        {
          heading: 'Dryer, washer, steam or freezer',
          blocks: [
            'Put the laundry straight into the dryer without washing it first. An ordinary wash rarely reaches 60 °C and can leave bugs and eggs alive. Only wash what is dirty, then dry it on the hottest setting.',
            {
              table: {
                caption: 'Which method for which item',
                head: ['Method', 'Setting', 'Use it for'],
                rows: [
                  ['Dryer', 'Hottest cycle, at least 30 minutes (50 °C or more)', 'Clothes, bedding, curtains, stuffed toys, shoes'],
                  ['Washer', 'Water at 60 °C that covers everything, full cycle. Front-loaders often use too little', 'Dirty laundry, or if you have no dryer'],
                  ['Steam', 'Steam at 100 °C, nozzle moved about 2 cm per second', 'Mattress, box spring, [couch](guide/bed-bugs-in-couch), armchair'],
                  ['Freezer', '-18 °C or colder, at least 3.5 days, items spread out', 'Books, toys, small items'],
                  ['Sealed bag', 'Up to a year', 'Things that cannot take heat or cold'],
                ],
              },
            },
            'Check your freezer with a thermometer, because kitchen models are not always cold enough. Steam damages leather, vinyl, linen, laminate furniture, wallpaper and anything electronic. Once an item is treated, seal it in a clean bag and keep it out of the room until treatment is over.',
          ],
        },
        {
          heading: 'Vacuum, then isolate the bed',
          blocks: [
            'Vacuuming removes bed bugs but does not kill them. Go slowly over the mattress seams, box spring, drawers and baseboards. A stiff brush helps loosen the eggs. Put the vacuum bag in a sealed plastic bag right away and take it outside. Avoid vacuums with a cloth bag or fabric hose, since bed bugs can settle in there.',
            'Then isolate the bed:',
            {
              list: [
                'Pull it at least 15 cm away from the wall.',
                'Tuck sheets and blankets under the mattress. Nothing should touch the floor.',
                'Put an interceptor under each leg. These smooth plastic dishes hold bed bugs that try to climb up or down.',
                'Zip the mattress and box spring into bed bug encasements and leave them on for a year.',
              ],
            },
          ],
        },
        {
          heading: 'What makes it worse',
          blocks: [
            {
              list: [
                'Store-bought insecticide. Used the wrong way, it can harm your health and make bed bugs more resistant, according to the [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/exterminating-bed-bugs).',
                'Bug bombs. The spray does not get into the cracks where bed bugs hide.',
                'Rubbing alcohol, kerosene and gasoline. A spark or a cigarette is enough to start a fire.',
                'Ozone generators. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-get-rid-them.html) says not to use them: none is approved for bed bugs, and the gas irritates the eyes and throat.',
                'Turning up the thermostat or plugging in heaters. The air never gets hot enough to kill them, and the fire risk is real.',
                'Going away for a few weeks. A bed bug can last anywhere from several weeks to over a year without feeding, and it will be there when you get back.',
              ],
            },
          ],
        },
        {
          heading: 'When to call an exterminator',
          blocks: [
            'As soon as you have proof. In an apartment building, bed bugs travel between units along pipes and through walls. Ask for the neighbours on each side, above and below to be inspected too.',
            'Our inspection and quote are free. A second treatment is sometimes needed, so ask us whether your price includes it and when the warranty applies. The [bed bug page](pest/bed-bugs) describes the methods, and our [preparation checklist](guide/prepare-bed-bug-treatment) covers what to do before we arrive.',
            'In Montreal, the company must [declare each job to the City](https://montreal.ca/en/declare-bedbug-extermination-work) within 5 days. Ask whether they do, and check their permit. Our guide explains [how to choose an exterminator](guide/choose-exterminator).',
          ],
        },
        {
          heading: 'How to know it worked',
          blocks: [
            "[Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French) counts a treatment as successful after three follow-up checks, 14 days apart, with no bed bugs seen. The guide is meant for seniors' residences, but you can follow the same schedule at home. Plan on more than a month.",
            'Until then, look in the interceptors and along the mattress seams every week. A small pale bug may have come out of an [egg](guide/bed-bug-eggs) after the treatment. If you see one, note the date and place, then call us. We explain what is [normal after a treatment](guide/bed-bugs-after-treatment).',
            'Do not go by the bumps on your skin, since a bite can take up to 14 days to show. The US Environmental Protection Agency (EPA) suggests checking now and then for a full year.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How long does it take to get rid of bed bugs?',
          answer: 'Weeks to months, according to the [EPA](https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control). It depends on how many there are, how much clutter they can hide in and whether the neighbours have them. Be wary of anyone who promises you a date.',
        },
        {
          question: 'Do I have to throw out my mattress?',
          answer: 'Rarely. A mattress in good shape can be steamed and then encased. Health Canada suggests throwing the bed out if bugs are inside the box spring or in holes in the fabric. Ask the exterminator first. If it has to go, wrap it, slash it and write "bed bugs" on it.',
        },
        {
          question: 'Do bed bugs go away on their own?',
          answer: 'No. As long as someone sleeps there, they feed and lay eggs. In a room above 21 °C their number can double every 16 days, according to [Virginia Tech](https://www.pubs.ext.vt.edu/ENTO/ENTO-8/ENTO-8.html).',
        },
        {
          question: 'Does diatomaceous earth work on bed bugs?',
          answer: 'Rarely, according to the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef636), which calls it messy and little help against an infestation. The kind sold for pools or food use is bad to breathe in. Whatever the product, look for the Health Canada registration number on the label.',
        },
        {
          question: 'Where did my bed bugs come from?',
          answer: 'Often from a suitcase, a bag, second-hand furniture or the apartment next door. One mated female is enough to start. How clean you keep your home has nothing to do with it.',
        },
      ],
    },
  },
};

export default getRidOfBedBugs;
