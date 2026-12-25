import type { Guide } from '../types';

const pestCalendar: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'boxelder-bugs',
  imageAlt: {
    fr: "Gros plan d'une punaise de l'érable noire à lignes orange",
    en: 'Close-up of a black boxelder bug with orange lines',
  },
  related: ['guide/wasp-nest', 'guide/get-rid-of-mice', 'guide/get-rid-of-ants', 'guide/moving-day', 'pest/boxelder-bugs'],
  sources: [
    { label: 'Santé Canada, conseils pour le contrôle des parasites', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites.html' },
    { label: 'Health Canada, wasps', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/wasps.html' },
    { label: 'Health Canada, fleas', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/fleas.html' },
    { label: 'CAA-Québec, la souris et le rat', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat' },
    { label: 'Direction régionale de santé publique de Montréal, maladie de Lyme', url: 'https://santepubliquemontreal.ca/conseils-et-prevention/conseils/maladie-de-lyme' },
    { label: 'University of Wisconsin-Madison Extension, boxelder bugs', url: 'https://hort.extension.wisc.edu/articles/boxelder-bugs/' },
  ],
  text: {
    fr: {
      title: 'Calendrier des parasites à Montréal, mois par mois',
      description: "Fourmis en avril, guêpes en août, souris en octobre : un tableau des parasites qu'on voit à Montréal chaque mois, où regarder et quoi faire à chaque saison.",
      cardText: 'Un tableau mois par mois : ce que vous voyez, où regarder et quoi faire.',
      heading: 'Quels parasites voit-on à Montréal selon la saison?',
      summary: "Les fourmis et les tiques sortent au printemps. Les guêpes sont les plus nombreuses à la fin de l'été, et les souris cherchent la chaleur aux premiers froids de l'automne. Les punaises de lit et les coquerelles restent à l'intérieur toute l'année.",
      sections: [
        {
          heading: 'Le calendrier, mois par mois',
          blocks: [
            {
              table: {
                caption: 'Parasites à surveiller à Montréal',
                head: ['Mois', 'Ce que vous voyez', 'Où regarder', 'Quoi faire'],
                rows: [
                  ['Janvier et février', 'Des [fourmis](pest/ants) dans la maison', 'Cuisine, salle de bain, boiseries', "Faites chercher le nid, il est probablement à l'intérieur"],
                  ['Mars', 'De grosses [mouches lentes](pest/house-flies)', 'Fenêtres et grenier', "Passez l'aspirateur et jetez le sac"],
                  ['Avril et mai', 'Des [fourmis charpentières](pest/carpenter-ants) ailées et les premières [tiques](pest/ticks)', 'Fenêtres et bois humide, herbes hautes', 'Cherchez de la sciure. Examinez votre peau après une sortie'],
                  ['Juin', 'De petits nids de [guêpes](pest/wasps) et des [perce-oreilles](pest/earwigs)', 'Avant-toit, cabanon, pots de fleurs', 'Faites le tour de la maison'],
                  ['Juillet', 'Des [moustiques](pest/mosquitoes), et des [punaises de lit](pest/bed-bugs) après un déménagement', 'Eau stagnante, boîtes, meubles usagés', "Videz l'eau et inspectez les meubles avant de les entrer"],
                  ['Août', 'Beaucoup de guêpes, les premières [puces](pest/fleas)', "Terrasse, poubelles, coussin de l'animal", "Fermez les poubelles et protégez l'animal"],
                  ['Septembre', "Des [punaises de l'érable](pest/boxelder-bugs) en groupe", 'Murs ensoleillés, cadres de fenêtres', 'Finissez le calfeutrage'],
                  ['Octobre', 'Des [souris](pest/mice), des [rats](pest/rats), des [scutigères](pest/centipedes) et des [araignées](pest/spiders)', 'Bas de portes, fondation, sous-sol', 'Bouchez les trous de 6 mm et plus'],
                  ['Novembre et décembre', 'Des nids de guêpes déserts', 'Avant-toit, arbres, cabanon', 'Enlevez-les maintenant'],
                ],
              },
            },
            "Ces mois sont des repères. Un printemps tardif ou un automne doux les décale.",
          ],
        },
        {
          heading: 'Printemps : une fourmi seule ou une nuée',
          blocks: [
            "Une fourmi seule dans la cuisine en avril est souvent une éclaireuse partie chercher de la nourriture. Essuyez son trajet et rangez le sucre. Si une file se forme, suivez les étapes de notre guide sur les [fourmis](guide/get-rid-of-ants).",
            "Des fourmis ailées qui cherchent à sortir par une fenêtre, c'est plus sérieux. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis-charpentieres.html) situe ces essaims au printemps en général. Cherchez une fuite ou un cadre de fenêtre qui reste mouillé, parce que les [fourmis charpentières](pest/carpenter-ants) préfèrent le bois humide.",
            "Les tiques, elles, sont actives dès qu'il fait environ 4 °C et que la neige a fondu. Après une marche dans l'herbe haute, prenez une douche dans les deux heures. Passez aussi vos vêtements secs à la sécheuse à température élevée pendant 10 minutes.",
          ],
        },
        {
          heading: "Été : le nid de juin est plus facile que celui d'août",
          blocks: [
            "Au début de l'été, un nid de guêpes est encore petit. Regardez sous le balcon, sous l'avant-toit et dans le cabanon. À la fin de l'été, les guêpes sont plus nombreuses et plus actives. Notre guide sur les [nids de guêpes](guide/wasp-nest) dit quand on peut laisser un nid tranquille.",
            "Les perce-oreilles entrent dans les maisons en juin et en juillet. Un bout de carton ondulé, roulé et laissé debout dehors près de la fondation, leur sert de cachette. Videz-le régulièrement dans de l'eau savonneuse.",
            "Dans la plupart des régions du Canada, les puces sont à leur sommet du début août au début octobre, selon Santé Canada. Parlez au vétérinaire en juillet, avant que votre chat ou votre chien en rapporte.",
            "Du côté des moustiques, le premier cas de virus du Nil occidental de 2024 au Québec a débuté à la fin juin et le dernier à la mi-octobre ([INSPQ](https://www.inspq.qc.ca/zoonoses/moustiques/surveillance/2024)). Videz les soucoupes et les seaux pendant tout ce temps. Si vous déménagez le 1er juillet, lisez d'abord comment [éviter d'apporter des punaises de lit](guide/moving-day).",
          ],
        },
        {
          heading: 'Automne : bouchez les trous avant octobre',
          blocks: [
            "Presque tout ce qui entre en automne cherche un endroit pour passer l'hiver. Faites ces travaux à la fin août :",
            {
              list: [
                "Calfeutrez le tour des fenêtres et des portes, et réparez les moustiquaires. Les punaises de l'érable se rassemblent sur les murs ensoleillés en septembre et en octobre. Les pollénies, ces grosses mouches lentes, cherchent un abri dès la fin de l'été.",
                "Ramassez les feuilles mortes contre la fondation et bouchez ses fissures. La scutigère entre quand il fait plus froid, surtout au sous-sol.",
                'Posez un coupe-froid en métal au bas des portes.',
                "Bouchez avec de la laine d'acier et du calfeutrant tout trou de 6 mm ou plus. C'est assez grand pour une souris.",
              ],
            },
            "[CAA-Québec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat) recommande aussi de garder les portes bien fermées aux premiers jours froids. Si vous trouvez déjà des crottes, passez au guide sur les [souris](guide/get-rid-of-mice). L'araignée-loup entre à la même période. L'aspirateur suffit.",
          ],
        },
        {
          heading: 'Hiver : ce que vous voyez est déjà chez vous',
          blocks: [
            "En janvier, des fourmis dans la cuisine ont presque sûrement leur nid dans le bâtiment chauffé. Selon [Protégez-Vous](https://www.protegez-vous.ca/habitation/fourmis-charpentieres), une colonie qui se promène sous votre toit l'hiver est assurément faite de fourmis charpentières. Faites inspecter sans attendre le printemps. Chez nous, [l'inspection est gratuite](quote).",
            "Un nid de guêpes qui ne dérangeait personne se vide en novembre ou en décembre. On peut alors l'enlever avec peu de risque.",
            "Par une journée ensoleillée, des punaises de l'érable et des pollénies cachées dans les murs peuvent se réveiller et se rendre aux fenêtres. Aspirez-les, puis videz l'aspirateur dehors sans attendre, car les punaises en ressortent.",
          ],
        },
        {
          heading: "Toute l'année : coquerelles et punaises de lit",
          blocks: [
            "Les [coquerelles](pest/cockroaches), les [punaises de lit](pest/bed-bugs) et les [poissons d'argent](pest/silverfish) vivent à l'intérieur, au chaud, en janvier comme en juillet. Attendre une autre saison leur donne seulement le temps de se multiplier. Agissez dès la première, et si vous êtes locataire, [avisez votre propriétaire](guide/who-pays-exterminator).",
            "Si vous hésitez entre deux insectes, [envoyez-nous une photo](contact) et on vous dira ce que c'est.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que le froid tue les punaises de lit si je laisse la fenêtre ouverte?',
          answer: "Non, ne comptez pas là-dessus. Pour traiter des objets au congélateur, le [guide de la santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) demande moins de -18 °C pendant trois jours et demi. Une chambre n'atteint pas ça. Pour le linge, la sécheuse au plus chaud pendant 30 minutes est plus sûre.",
        },
        {
          question: 'Pourquoi y a-t-il des rats dans la ruelle en plein été?',
          answer: "Selon la Ville, les rats sortent quand un égout est endommagé ou pendant des travaux d'excavation. Ça peut donc arriver en été. Pour une ruelle ou un parc, [signalez-les au 311](guide/report-rats). S'ils sont dans la maison, le propriétaire doit engager un exterminateur et faire vérifier le raccordement à l'égout.",
        },
        {
          question: 'Faut-il faire traiter la maison chaque printemps, par prévention?',
          answer: "Pas avec un pesticide. Québec le présente comme un dernier recours, seulement là où c'est nécessaire. Un tour de la maison au printemps et un autre à la fin de l'été vous serviront davantage. Regardez les fissures, le bois mouillé, les moustiquaires et le bas des portes.",
        },
        {
          question: 'Les insectes ailés du printemps sont-ils des termites?',
          answer: "Probablement pas. Aucune source officielle qu'on a trouvée ne montre que les termites sont établis au Québec. Regardez le milieu du corps : la fourmi est très étranglée à cet endroit, et le [termite](pest/termites) est large partout. Le termite a aussi des antennes droites. Celles de la fourmi sont coudées.",
        },
      ],
    },
    en: {
      title: 'Montreal Pest Calendar: What Shows Up Each Month',
      description: 'Ants in April, wasps in August, mice in October: a month-by-month table of the pests you see in Montreal, where to look and what to do each season.',
      cardText: 'A month-by-month table: what you see, where to look and what to do.',
      heading: 'Which pests show up in Montreal, and when?',
      summary: 'Ants and ticks come out in spring. Wasps are most numerous in late summer, and mice look for heat on the first cold days of fall. Bed bugs and cockroaches stay indoors all year.',
      sections: [
        {
          heading: 'The calendar, month by month',
          blocks: [
            {
              table: {
                caption: 'Pests to watch for in Montreal',
                head: ['Month', 'What you see', 'Where to look', 'What to do'],
                rows: [
                  ['January and February', '[Ants](pest/ants) in the house', 'Kitchen, bathroom, woodwork', 'Have someone find the nest, it is probably indoors'],
                  ['March', 'Large, [slow flies](pest/house-flies)', 'Windows and attic', 'Vacuum them up and throw out the bag'],
                  ['April and May', 'Winged [carpenter ants](pest/carpenter-ants) and the first [ticks](pest/ticks)', 'Windows and damp wood, tall grass', 'Look for sawdust. Check your skin after time outside'],
                  ['June', 'Small [wasp](pest/wasps) nests and [earwigs](pest/earwigs)', 'Eaves, shed, flower pots', 'Walk around the house'],
                  ['July', '[Mosquitoes](pest/mosquitoes), and [bed bugs](pest/bed-bugs) after a move', 'Standing water, boxes, used furniture', 'Empty the water and check furniture before it comes in'],
                  ['August', 'Lots of wasps, the first [fleas](pest/fleas)', "Patio, garbage bins, your pet's bed", 'Close the bins and protect your pet'],
                  ['September', 'Clusters of [boxelder bugs](pest/boxelder-bugs)', 'Sunny walls, window frames', 'Finish caulking'],
                  ['October', '[Mice](pest/mice), [rats](pest/rats), [house centipedes](pest/centipedes) and [spiders](pest/spiders)', 'Door bottoms, foundation, basement', 'Seal holes of 6 mm and up'],
                  ['November and December', 'Empty wasp nests', 'Eaves, trees, shed', 'Take them down now'],
                ],
              },
            },
            'Treat the months as a guide. A late spring or a mild fall will shift them.',
          ],
        },
        {
          heading: 'Spring: one ant or a swarm',
          blocks: [
            'A single ant in the kitchen in April is often a scout out looking for food. Wipe down its path and put the sugar away. If a line of ants forms, follow the steps in our [ant guide](guide/get-rid-of-ants).',
            'Winged ants trying to get out through a window are a bigger concern. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/carpenter-ants.html) says these swarms usually happen in spring. Look for a leak or a window frame that stays wet, because [carpenter ants](pest/carpenter-ants) prefer damp wood.',
            'Ticks are active once it is about 4 °C and the snow has melted. After walking in tall grass, shower within two hours. Put your dry clothes in the dryer on high heat for 10 minutes too.',
          ],
        },
        {
          heading: 'Summer: a June nest is easier than an August one',
          blocks: [
            'In early summer a wasp nest is still small. Look under the balcony, under the eaves and in the shed. By late summer there are more wasps and they are more active. Our [wasp nest guide](guide/wasp-nest) covers when you can leave a nest alone.',
            'Earwigs wander into homes in June and July. A piece of corrugated cardboard, rolled up and left standing outside near the foundation, gives them a place to hide. Empty it into soapy water regularly.',
            'In most of Canada, fleas peak from early August to early October, according to Health Canada. Talk to your vet in July, before your cat or dog brings some home.',
            "As for mosquitoes, Quebec's first West Nile case of 2024 began in late June and the last in mid-October ([INSPQ](https://www.inspq.qc.ca/zoonoses/moustiques/surveillance/2024), in French). Keep emptying plant saucers and buckets that whole time. If you are moving on July 1, first read how to [avoid bringing bed bugs along](guide/moving-day).",
          ],
        },
        {
          heading: 'Fall: seal the house before October',
          blocks: [
            'Almost everything that comes in during the fall wants a place to spend the winter. Do these jobs in late August:',
            {
              list: [
                'Caulk around windows and doors, and repair the screens. Boxelder bugs gather on sunny walls in September and October. Cluster flies, the big slow ones, start looking for shelter in late summer.',
                'Clear dead leaves away from the foundation and seal its cracks. House centipedes come in when it gets colder, mostly to the basement.',
                'Put metal weatherstripping at the bottom of doors.',
                'Pack steel wool and caulk into any hole of 6 mm or more. That is big enough for a mouse.',
              ],
            },
            '[CAA-Québec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat) also recommends keeping doors firmly shut on the first cold days. If you are already finding droppings, go to our [mouse guide](guide/get-rid-of-mice). Wolf spiders come in around the same time. A vacuum is enough for those.',
          ],
        },
        {
          heading: 'Winter: what you see is already inside',
          blocks: [
            'Ants in the kitchen in January almost certainly have their nest in the heated building. According to the consumer magazine [Protégez-Vous](https://www.protegez-vous.ca/habitation/fourmis-charpentieres), a colony walking around under your roof in winter is sure to be carpenter ants. Get an inspection now instead of waiting for spring. [Ours is free](quote).',
            'A wasp nest that bothered nobody will be empty by November or December. You can then remove it with little risk.',
            'On a sunny day, boxelder bugs and cluster flies hidden in the walls may wake up and head for the windows. Vacuum them, then empty the vacuum outside right away, because the boxelder bugs crawl back out.',
          ],
        },
        {
          heading: 'All year: cockroaches and bed bugs',
          blocks: [
            '[Cockroaches](pest/cockroaches), [bed bugs](pest/bed-bugs) and [silverfish](pest/silverfish) live indoors where it is warm, in January as much as in July. Waiting for another season only gives them time to multiply. Act on the first one, and if you rent, [tell your landlord](guide/who-pays-exterminator).',
            'If you cannot tell two insects apart, [send us a photo](contact) and we will tell you what it is.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Will the cold kill bed bugs if I leave a window open?',
          answer: 'No, do not count on it. To treat items in a freezer, the [Montreal public health guide](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) calls for below -18 °C for three and a half days. A bedroom does not get that cold. For clothes and bedding, 30 minutes in the dryer on the hottest cycle is more reliable.',
        },
        {
          question: 'Why are there rats in my alley in the middle of summer?',
          answer: 'According to the city, rats surface when a sewer is damaged or during excavation work, so it can happen in summer. For an alley or a park, [report them to 311](guide/report-rats). If they are inside a house, the owner has to hire an exterminator and get the sewer connection checked.',
        },
        {
          question: 'Should I have my home treated every spring as prevention?',
          answer: 'Not with a pesticide. Quebec describes those as a last resort, used only where needed. A walk around the house in spring and another in late summer will do more for you. Look at cracks, wet wood, screens and the bottoms of doors.',
        },
        {
          question: 'Are the winged insects I see in spring termites?',
          answer: 'Probably not. No official source we found shows termites established in Quebec. Look at the waist: an ant has a very narrow one, a [termite](pest/termites) has a wide one. Termites also have straight antennae, while ant antennae are bent.',
        },
      ],
    },
  },
};

export default pestCalendar;
