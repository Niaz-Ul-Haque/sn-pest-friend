import type { Guide } from '../types';

const bedBugsTransit: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'bed-bugs',
  related: ['pest/bed-bugs', 'guide/bed-bug-look-alikes', 'guide/bed-bug-covers', 'guide/hotel-bed-bugs', 'guide/moving-day'],
  sources: [
    { label: 'Ville de New York, service de santé, punaises de lit (en anglais)', url: 'https://www.nyc.gov/site/doh/health/health-topics/bedbugs.page' },
    { label: "Santé publique de Montréal, guide d'intervention en milieu scolaire (2015)", url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_SalubriteMV_GuidePunaisesLitMilieuScolaire.pdf' },
    { label: 'Université du Kentucky, punaises de lit (en anglais)', url: 'https://entomology.mgcafe.uky.edu/ef636' },
    { label: 'Université de Californie, punaises de lit (en anglais)', url: 'https://ipm.ucanr.edu/home-and-landscape/bed-bugs/' },
    { label: "Gouvernement du Québec, reconnaître les punaises de lit et en prévenir l'infestation", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/reconnaitre-les-punaises-de-lit-et-en-prevenir-l-infestation' },
  ],
  text: {
    fr: {
      title: "Punaises de lit dans le métro et l'autobus : quel risque?",
      description: "Peut-on ramener des punaises de lit du métro, de l'autobus, du taxi, du cinéma ou de la bibliothèque? Le risque, et quoi faire du manteau et du sac.",
      cardText: "Le risque dans les transports et les lieux publics, et quoi faire de votre manteau et de votre sac.",
      heading: "Punaises de lit dans le métro, l'autobus, le taxi ou au cinéma",
      summary: "C'est possible d'en ramener une, mais le risque est faible. Les punaises vivent près des gens qui dorment, et le service de santé de New York dit qu'on en trouve rarement dans les trains et les véhicules. Gardez votre sac sur vos genoux et ne posez pas votre manteau sur votre lit.",
      sections: [
        {
          heading: 'Pourquoi le risque est faible',
          blocks: [
            "Le [service de santé de New York](https://www.nyc.gov/site/doh/health/health-topics/bedbugs.page) écrit que le risque d'attraper des punaises en voyageant est faible, et qu'on en trouve rarement dans les avions, les trains et les véhicules. L'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/bed-bugs/) dit que des gens en ramènent parfois du cinéma, de l'autobus ou du train.",
            "Les punaises de lit se nourrissent surtout la nuit, sur des gens endormis. Elles ne volent pas, ne sautent pas et ne vivent pas sur les personnes comme les poux. À propos des écoles et des bibliothèques, l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef636) écrit que quelques punaises risquent moins de se multiplier là où personne ne dort.",
            "On a cherché des chiffres pour le métro et les autobus de Montréal, et on n'a trouvé aucune donnée publiée par la STM. On ne peut donc pas vous donner un risque précis pour Montréal. En avril 2017, des insectes vus dans les trains de banlieue de la ligne Saint-Jérôme étaient en fait des charançons, selon les [analyses de l'AMT](https://www.newswire.ca/fr/news-releases/ligne-de-trains-de-banlieue-saint-jerome---lamt-rassure-les-usagers--aucune-punaise-a-bord-620845823.html), qui gérait alors ces trains.",
          ],
        },
        {
          heading: 'Métro, taxi, cinéma, bibliothèque : quoi faire',
          blocks: [
            {
              table: {
                caption: 'Un geste simple pour chaque endroit',
                head: ['Endroit', 'Où une punaise peut se cacher', 'Quoi faire'],
                rows: [
                  ['Métro et autobus', "Fentes autour du siège, ou tissu s'il y en a", 'Sac fermé sur les genoux'],
                  ['Taxi et covoiturage', 'Banquette en tissu, coffre', 'Sac sur les genoux, valise bien fermée dans le coffre'],
                  ['Cinéma et théâtre', 'Siège rembourré', 'Manteau sur vos genoux, rien sur le siège voisin ni au sol'],
                  ['Bibliothèque', 'Fauteuil en tissu, dos des livres', "Chaise dure, et un coup d'œil au livre avant de partir"],
                  ["École, bureau, salle d'attente", 'Chaise en tissu, manteaux en tas', 'Manteau sur un crochet, à part des autres'],
                ],
              },
            },
            "Les surfaces dures les cachent moins bien. En 2018, la Grande Bibliothèque a retiré ses 300 fauteuils en tissu après une infestation et les a remplacés par des chaises de plastique dur, selon un [reportage de Global News](https://globalnews.ca/news/4328272/montreal-grande-bibliotheque-bed-bugs-infestation/) (en anglais).",
          ],
        },
        {
          heading: 'En rentrant : le manteau et le sac',
          blocks: [
            "Pour un trajet ordinaire, accrochez votre manteau dans l'entrée et laissez votre sac sur un plancher dur, loin du lit et du divan. On ne conseille pas de tout laver après chaque trajet.",
            "Si vous avez vu une punaise, ou si vous sortez d'un logement que vous savez infesté, faites ceci :",
            {
              steps: [
                "Déshabillez-vous dans l'entrée ou la salle de bain et mettez les vêtements dans un sac fermé.",
                'Videz le sac dans la sécheuse au plus chaud, au moins 30 minutes.',
                "Videz votre sac à dos ou votre sacoche sur une surface pâle. Regardez les coutures, les poches et le dessous, puis passez l'aspirateur.",
                "Mettez au congélateur ce qui ne supporte pas la chaleur, à -18 °C pendant au moins 3 jours et demi. La santé publique de Montréal précise que le centre de l'objet doit atteindre cette température.",
              ],
            },
          ],
        },
        {
          heading: 'Vous voyez une punaise sur un siège ou sur vous',
          blocks: [
            {
              steps: [
                "Prenez une photo, ou attrapez l'insecte avec du ruban adhésif transparent.",
                "Changez de place et vérifiez vos manches, vos revers et votre sac.",
                "Dites-le au chauffeur ou au personnel, avec le numéro du véhicule, de la salle ou du siège.",
                "En arrivant, traitez vos vêtements comme plus haut.",
                "Regardez les coutures de votre matelas chaque semaine pendant au moins un mois. Un [intercepteur](guide/bed-bug-covers) sous chaque patte du lit aide aussi.",
              ],
            },
            "D'autres insectes lui ressemblent. [Envoyez-nous la photo](whatsapp) et on vous dira si c'en est une, ou comparez-la avec les [sosies de la punaise de lit](guide/bed-bug-look-alikes).",
          ],
        },
        {
          heading: 'Les autres pistes à vérifier',
          blocks: [
            "Avant d'accuser l'autobus, pensez à ce qui est entré chez vous depuis quelques semaines. Le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/reconnaitre-les-punaises-de-lit-et-en-prevenir-l-infestation) nomme les déménagements, les objets usagés et les bagages. Un appartement voisin infesté est une autre source possible.",
            {
              list: [
                "Si vous avez pris un meuble ou un matelas usagé, notre guide sur le [déménagement](guide/moving-day) dit quoi vérifier.",
                "Si vous avez dormi ailleurs, voyez comment [inspecter une chambre d'hôtel](guide/hotel-bed-bugs) et défaire la valise.",
                'Si un voisin en a, lisez quoi faire quand les [parasites viennent du voisin](guide/pests-from-neighbours).',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: "Peut-on se faire piquer dans l'autobus?",
          answer: "C'est possible, car une punaise affamée peut aussi piquer le jour. Par contre, une piqûre peut prendre jusqu'à 14 jours à paraître. Vous ne pouvez donc pas savoir où c'est arrivé en regardant la marque. Notre guide sur les [piqûres de punaises de lit](guide/bed-bug-bites) explique quoi chercher.",
        },
        {
          question: 'Je pense avoir une punaise dans un livre de bibliothèque. Quoi faire?',
          answer: "Mettez le livre dans un sac de plastique fermé et appelez la bibliothèque avant de le rapporter. Ne le vaporisez pas et ne le glissez pas dans la chute à livres avec les autres.",
        },
        {
          question: "Une collègue a des punaises de lit. Est-ce que je risque d'en ramener?",
          answer: "C'est possible si vos manteaux et vos sacs se touchent. Accrochez vos affaires à part. La santé publique de Montréal écrit, à propos des écoles, qu'une seule punaise trouvée sur place ne veut pas dire que le milieu est infesté.",
        },
        {
          question: "Est-ce que je peux laisser mon manteau geler sur le balcon?",
          answer: "Une nuit froide ne suffit pas. Il faut -18 °C au centre du manteau pendant 3 jours et demi sans arrêt, et la température remonte souvent le jour. Lisez l'étiquette d'entretien, et si le manteau va à la sécheuse, utilisez-la.",
        },
      ],
    },
    en: {
      title: 'Can you get bed bugs on the metro or the bus?',
      description: 'Can you bring bed bugs home from the metro, a bus, a taxi, the movies or the library? How likely it is, and what to do with your coat and your bag.',
      cardText: 'How likely it is on transit and in public places, and what to do with your coat and bag.',
      heading: 'Bed bugs on the metro, the bus, in a taxi or at the movies',
      summary: "You can bring one home, but the risk is low. Bed bugs live near people who are sleeping, and New York City's health department says they are rarely found in trains and motor vehicles. Keep your bag on your lap, and do not put your coat on your bed.",
      sections: [
        {
          heading: 'Why the risk is low',
          blocks: [
            "[New York City's health department](https://www.nyc.gov/site/doh/health/health-topics/bedbugs.page) writes that the chance of picking up bed bugs when you travel is low, and that they are rarely found in planes, trains and motor vehicles. The [University of California](https://ipm.ucanr.edu/home-and-landscape/bed-bugs/) says people occasionally pick them up in theatres or on buses and trains.",
            'Bed bugs feed mostly at night, on people who are asleep. They do not fly or jump, and they do not live on people the way lice do. Writing about schools and libraries, the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef636) says a few bed bugs are less likely to multiply where nobody sleeps.',
            'We looked for figures on the Montreal metro and buses and found nothing published by the STM, so we cannot give you a precise risk for Montreal. In April 2017, insects seen on commuter trains of the Saint-Jérôme line turned out to be weevils, according to [tests by the AMT](https://www.newswire.ca/fr/news-releases/ligne-de-trains-de-banlieue-saint-jerome---lamt-rassure-les-usagers--aucune-punaise-a-bord-620845823.html) (in French), which ran those trains at the time.',
          ],
        },
        {
          heading: 'Metro, taxi, movies, library: what to do',
          blocks: [
            {
              table: {
                caption: 'One simple habit for each place',
                head: ['Place', 'Where a bed bug can hide', 'What to do'],
                rows: [
                  ['Metro and bus', 'Gaps around the seat, or its fabric if it has any', 'Closed bag on your lap'],
                  ['Taxi and ride share', 'Fabric back seat, trunk', 'Bag on your lap, suitcase zipped shut in the trunk'],
                  ['Movies and theatre', 'Padded seat', 'Coat on your lap, nothing on the next seat or the floor'],
                  ['Library', 'Fabric armchair, book spines', 'A hard chair, and a quick look at the book before you leave'],
                  ['School, office, waiting room', 'Fabric chair, piled coats', 'Coat on a hook, apart from the others'],
                ],
              },
            },
            'Hard surfaces give them fewer places to hide. In 2018, the Grande Bibliothèque took out its 300 fabric armchairs after an infestation and replaced them with hard plastic chairs, according to a [Global News report](https://globalnews.ca/news/4328272/montreal-grande-bibliotheque-bed-bugs-infestation/).',
          ],
        },
        {
          heading: 'When you get home: your coat and bag',
          blocks: [
            'After an ordinary trip, hang your coat in the entrance and leave your bag on a hard floor, away from the bed and couch. We do not suggest washing everything after every ride.',
            'If you saw a bed bug, or you have been in a home you know is infested, do this:',
            {
              steps: [
                'Undress in the entrance or the bathroom and put your clothes in a sealed bag.',
                'Empty that bag into the dryer on the hottest cycle, for at least 30 minutes.',
                'Empty your backpack or purse onto something light-coloured. Check the seams, pockets and underside, then vacuum it.',
                'Put anything that cannot take heat in the freezer, at -18 °C for at least three and a half days. Montreal public health points out that the centre of the item has to reach that temperature.',
              ],
            },
          ],
        },
        {
          heading: 'If you see a bed bug on a seat or on you',
          blocks: [
            {
              steps: [
                'Take a photo, or catch the insect with clear tape.',
                'Move to another spot and check your sleeves, cuffs and bag.',
                'Tell the driver or the staff, with the number of the vehicle, room or seat.',
                'When you get home, treat your clothes as described above.',
                'Look at your mattress seams once a week for at least a month. An [interceptor](guide/bed-bug-covers) under each bed leg helps too.',
              ],
            },
            'Other insects look a lot like them. [Send us the photo](whatsapp) and we will tell you if it is one, or compare it with [bugs that look like bed bugs](guide/bed-bug-look-alikes).',
          ],
        },
        {
          heading: 'Other sources to check',
          blocks: [
            'Before you blame the bus, think about what came into your home over the past few weeks. The [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/recognising-bed-bugs-and-preventing-infestation) names moves, second-hand items and luggage. An infested apartment next door is another possible source.',
            {
              list: [
                'If you picked up used furniture or a mattress, our [moving guide](guide/moving-day) says what to check.',
                'If you slept somewhere else, see how to [check a hotel room](guide/hotel-bed-bugs) and unpack your suitcase.',
                'If a neighbour has them, read what to do when [pests come from next door](guide/pests-from-neighbours).',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Can a bed bug bite you on the bus?',
          answer: 'It can happen, since a hungry bed bug will also bite during the day. But a bite can take up to 14 days to show, so the mark cannot tell you where you got it. Our guide to [bed bug bites](guide/bed-bug-bites) explains what to look for.',
        },
        {
          question: 'I think there is a bed bug in my library book. What do I do?',
          answer: 'Put the book in a sealed plastic bag and call the library before you bring it back. Do not spray it, and do not drop it in the book chute with the others.',
        },
        {
          question: 'A coworker has bed bugs. Could I bring some home?',
          answer: 'It is possible if your coats and bags touch. Hang your things apart. Writing about schools, Montreal public health says that finding one bed bug does not mean the place is infested.',
        },
        {
          question: 'Can I leave my coat to freeze on the balcony?',
          answer: 'One cold night is not enough. The centre of the coat has to stay at -18 °C for three and a half days straight, and it often warms up during the day. Read the care label, and if the coat can go in the dryer, use that.',
        },
      ],
    },
  },
};

export default bedBugsTransit;
