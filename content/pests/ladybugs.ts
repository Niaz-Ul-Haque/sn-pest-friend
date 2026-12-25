import type { Pest } from '../types';

const ladybugs: Pest = {
  updated: '2026-12-24',
  related: ['guide/winter-insects', 'pest/stink-bugs', 'pest/boxelder-bugs', 'pest/cluster-flies', 'pest/carpet-beetles'],
  sources: [
    { label: 'Santé Canada, coccinelles', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/coccinelles.html' },
    { label: 'MAPAQ, coccinelles asiatiques', url: 'https://www.quebec.ca/blogue/details/coccinelles-asiatiques-quand-malheur-uns-fait-bonheur-autres' },
    { label: 'Penn State Extension, Multicolored Asian Lady Beetle', url: 'https://extension.psu.edu/multicolored-asian-lady-beetle' },
    { label: 'University of Kentucky, Asian Lady Beetle Infestation of Structures', url: 'https://entomology.mgcafe.uky.edu/ef416' },
    { label: 'COSEPAC, coccinelle à neuf points, 2016', url: 'https://www.canada.ca/fr/environnement-changement-climatique/services/registre-public-especes-peril/evaluations-rapports-situations-cosepac/coccinelle-neuf-points-2016.html' },
    { label: "Toxicon, 2008, cas d'un chien (résumé consulté sur PubMed)", url: 'https://doi.org/10.1016/j.toxicon.2008.05.010' },
  ],
  text: {
    fr: {
      title: 'Coccinelle dans la maison : est-ce une asiatique?',
      description: "Reconnaître une coccinelle asiatique au M derrière sa tête, savoir si elle mord, et la ramasser dans la maison en novembre sans laisser de tache jaune.",
      heading: 'Coccinelles asiatiques dans la maison',
      summary: "La coccinelle asiatique entre dans les maisons à l'automne pour y passer l'hiver. On la reconnaît au M juste derrière sa tête. Elle ne se reproduit pas à l'intérieur et n'abîme ni le bois ni la nourriture. Ramassez-la à l'aspirateur, parce que son liquide jaunâtre tache quand on l'écrase.",
      imageCaption: 'La coccinelle asiatique mesure de 6 à 10 mm.',
      facts: [
        { label: 'Taille', value: '6 à 10 mm' },
        { label: 'Signe distinctif', value: 'Un M juste derrière la tête' },
        { label: 'Morsure', value: 'Possible, rarement grave' },
        { label: 'Pourquoi elle entre', value: "Pour passer l'hiver au sec" },
      ],
      signs: [
        {
          title: 'Des coccinelles au plafond et aux fenêtres',
          text: 'Une fois entrées, elles se regroupent sur les murs, au plafond et près des vitres. Elles cherchent une sortie.',
        },
        {
          title: "Un mur couvert d'insectes à l'automne",
          text: "Par un après-midi doux et ensoleillé, après une nuit froide, elles se posent en grand nombre sur les façades au sud et au sud-ouest.",
        },
        {
          title: 'Des taches jaunes et une odeur',
          text: "Quand on la dérange, la coccinelle asiatique lâche un liquide malodorant qui tache les murs et les tissus.",
        },
        {
          title: "Une autre vague à la fin de l'hiver",
          text: "Celles qui ont hiverné dans le grenier ou dans un mur veulent ressortir. Selon Santé Canada, ça peut durer plusieurs jours.",
        },
      ],
      actNow: [
        "Passez l'aspirateur sur celles que vous voyez. Fermez ensuite le sac hermétiquement et jetez-le, sinon elles ressortent.",
        "Pour les relâcher dehors, coincez un mouchoir de tissu entre le boyau et le sac. Il les retient, et vous le videz où vous voulez.",
        "Gardez le balai en dernier recours. Une coccinelle bousculée lâche son liquide sur le mur ou le rideau.",
        "Lavez-vous les mains après en avoir touché, et évitez de vous frotter les yeux entre-temps.",
        "Photographiez le dessus de l'insecte, tête comprise, si vous n'êtes pas certain de ce que c'est.",
      ],
      treatment: [
        "Quelques coccinelles dans une fenêtre ne demandent pas d'exterminateur. Santé Canada écrit que le seul moyen de lutter contre elles est de les empêcher d'entrer. À l'intérieur, l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef416) déconseille en général les insecticides, qui donnent peu de résultats et peuvent tacher. Notre guide sur les [insectes d'hiver](guide/winter-insects) explique ce qui arrive quand on vaporise un mur plein d'insectes endormis.",
        "Appelez-nous si elles sortent par dizaines semaine après semaine et que vous ne trouvez pas d'où, ou si l'insecte ne correspond pas au tableau plus bas. On l'identifie et on cherche par où il passe. L'inspection est gratuite.",
        "On n'affiche pas de prix pour les coccinelles : il se donne par téléphone, au 514 582-4400. Une photo envoyée [par WhatsApp](whatsapp) suffit souvent pour nommer l'insecte. Si un produit s'avère utile, il doit être homologué par Santé Canada et appliqué selon son étiquette, et tout le monde sort pendant l'application, animaux compris.",
      ],
      identification: [
        "Le nombre de points ne vous aidera pas beaucoup. Une coccinelle asiatique peut en avoir 18 ou aucun, et ils pâlissent avec l'âge. Regardez plutôt la plaque blanche juste derrière la tête. Des marques noires y dessinent un M, ou un W selon le côté d'où vous la regardez. Chez certaines, le M est rempli et ressemble à une grosse tache.",
        {
          table: {
            caption: 'Coccinelle asiatique ou autre insecte aux fenêtres',
            head: ['Insecte', 'Taille', 'Dos', 'Derrière la tête', 'Où'],
            rows: [
              ['Coccinelle asiatique', '6 à 10 mm', 'Jaune moutarde à orangé rougeâtre foncé, de 0 à 18 points', 'Blanc avec un M noir', "Murs ensoleillés, fenêtres, plafonds"],
              ['Coccinelle à neuf points, indigène', '4,7 à 7 mm', 'Orange pâle à rouge, neuf points le plus souvent', "Noir, bordé de pâle à l'avant", 'Dehors, et devenue rare'],
              ['[Anthrène](pest/carpet-beetles)', '2,5 mm', 'Moucheté de noir, de blanc et de jaune foncé', 'Moucheté aussi, sans M', 'Fenêtres, tapis, lainages'],
              ["[Punaise de l'érable](pest/boxelder-bugs)", 'Environ 13 mm', 'Noir, liseré de rouge, corps allongé', 'Trois lignes rouges', 'Murs ensoleillés, fenêtres'],
            ],
          },
        },
        "Il en existe aussi des noires, avec 2, 4 ou 12 taches rouge orangé. Vous avez peut-être vu en ligne une image qui oppose la « vraie » coccinelle à l'asiatique. C'est une erreur, et [Penn State](https://extension.psu.edu/multicolored-asian-lady-beetle) rappelle que les deux appartiennent à la même famille.",
      ],
      lifecycle: [
        { title: 'Œufs', text: "La femelle pond de 10 à 50 œufs jaune pâle à la fois, dehors, près d'une colonie de pucerons." },
        { title: 'Larves', text: "Noires à rayures orangées et couvertes d'épines, elles font penser à un petit alligator. Elles mangent des pucerons." },
        { title: 'Nymphes', text: "Orange à points noirs. Il faut environ un mois pour passer de l'œuf à l'adulte." },
        { title: 'Adultes', text: 'Ils peuvent vivre deux ou trois ans si les conditions sont bonnes. Il y a plusieurs générations par année.' },
      ],
      hidingPlaces: [
        "Le grenier et l'entretoit",
        'Le vide des murs, du côté ensoleillé',
        'Les cadres de portes et de fenêtres',
        'Les fentes du revêtement et de la fondation',
        'Le tour des tuyaux et des fils qui traversent le mur',
        'Les évents et les avant-toits',
      ],
      health: [
        "Selon Santé Canada, les coccinelles ne transmettent pas de maladie. L'asiatique peut mordre quand elle se pose sur la peau. L'Université du Kentucky compare la sensation à une piqûre d'épingle.",
        "Une maison infestée peut par contre déclencher des allergies. Penn State mentionne le nez et les yeux irrités, l'asthme et même une enflure du visage. Certaines personnes sensibles aux [coquerelles](pest/cockroaches) réagissent aussi aux coccinelles. Si vos symptômes reviennent quand il y en a, parlez-en à un médecin ou à Info-Santé, au 811. Si quelqu'un a de la difficulté à respirer, composez le 911.",
      ],
      prevention: [
        { title: 'Commencez par le sud-ouest', text: "Les façades au soleil en attirent beaucoup plus que celles à l'ombre. Calfeutrez ces fenêtres-là en premier." },
        { title: 'Cherchez les petites fentes', text: "Une ouverture d'environ 3 mm leur suffit. Vérifiez sous les portes, autour des fils et à l'arrière des évents." },
        { title: "Faites-le avant la fin de l'été", text: "En octobre, elles sont déjà sur le mur. Le calfeutrage se fait à la fin du printemps ou pendant l'été." },
        { title: 'Grillagez les évents du grenier', text: "C'est une entrée courante, selon l'Université du Kentucky. Réparez aussi les moustiquaires percées." },
      ],
      extraSections: [
        {
          heading: 'Votre chien a mangé des coccinelles',
          blocks: [
            "Le liquide de la coccinelle asiatique peut brûler l'intérieur de la gueule d'un animal qui en croque. En 2008, la revue [Toxicon](https://doi.org/10.1016/j.toxicon.2008.05.010) a décrit le cas d'un chien de six ans qui avait 16 coccinelles collées au palais et une brûlure chimique. Il a fallu les retirer à la main, et le chien s'est rétabli.",
            "Si votre chien en a attrapé plusieurs, ouvrez-lui la gueule et regardez le palais. Appelez votre vétérinaire si vous en voyez de collées, si la peau est rouge ou s'il refuse de manger. Le [MAPAQ](https://www.quebec.ca/blogue/details/coccinelles-asiatiques-quand-malheur-uns-fait-bonheur-autres) écrit que les coccinelles sont toxiques pour les humains et les animaux qui les avalent.",
          ],
        },
        {
          heading: 'Laissez tranquilles celles du jardin',
          blocks: [
            "Dehors, une coccinelle asiatique peut manger jusqu'à 250 pucerons par jour, selon le MAPAQ. C'est pour cet appétit qu'on l'a introduite en Amérique du Nord. Santé Canada situe son arrivée dans les années 1970.",
            "Celle que vous voyez sur un rosier est peut-être d'une autre espèce. La coccinelle à neuf points, commune ici avant 1975, a été évaluée en voie de disparition en 2016 par le [COSEPAC](https://www.canada.ca/fr/environnement-changement-climatique/services/registre-public-especes-peril/evaluations-rapports-situations-cosepac/coccinelle-neuf-points-2016.html), le comité qui évalue les espèces en péril au Canada. Entre 2005 et 2014, on l'a signalée 13 fois dans tout le Canada, dont une fois à Mont-Saint-Hilaire. Le comité soupçonne la coccinelle asiatique d'avoir contribué à ce déclin.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Pourquoi y a-t-il des coccinelles dans ma maison en novembre?',
          answer: "Elles sont entrées par les fentes d'un mur ensoleillé pour hiverner. Elles redeviennent actives vers 10 °C, selon le MAPAQ, donc une journée douce ou un mur chauffé peut les faire sortir. La plupart de celles qui se retrouvent dans les pièces meurent peu après.",
        },
        {
          question: 'Vont-elles pondre dans la maison?',
          answer: "Non. Elles pondent dehors, près des pucerons. Celles que vous voyez en mars sont entrées l'automne d'avant, elles ne sont pas nées dans votre salon.",
        },
        {
          question: 'Est-ce que la coccinelle asiatique mord?',
          answer: "Oui, à l'occasion, quand elle est sur la peau. C'est désagréable et rarement grave. Des piqûres en ligne ou en groupe au réveil ont une autre cause. Comparez-les dans notre guide sur les [piqûres d'insectes](guide/identify-bug-bites).",
        },
        {
          question: 'Faut-il un exterminateur pour une invasion de coccinelles?',
          answer: "Pas pour celles que l'aspirateur peut ramasser. Une visite devient utile si elles reviennent chaque automne et que vous ne trouvez pas l'ouverture. Le prix se donne par téléphone et l'inspection est gratuite.",
        },
      ],
    },
    en: {
      title: 'Ladybugs in your house: are they Asian beetles?',
      description: 'How to spot an Asian lady beetle by the M behind its head, whether it bites, and how to clear ladybugs out of the house without leaving yellow stains.',
      heading: 'Asian lady beetles in your home',
      summary: 'Asian lady beetles move into houses in the fall to spend the winter. Look for the M just behind the head. They do not breed indoors, and they do not damage wood or food. Use a vacuum to collect them, because the yellowish fluid they release stains.',
      imageCaption: 'An Asian lady beetle is 6 to 10 mm long.',
      facts: [
        { label: 'Size', value: '6 to 10 mm' },
        { label: 'Telltale mark', value: 'An M just behind the head' },
        { label: 'Bite', value: 'Possible, seldom serious' },
        { label: 'Why it comes in', value: 'To spend the winter somewhere dry' },
      ],
      signs: [
        {
          title: 'Ladybugs on ceilings and windows',
          text: 'Once inside, they gather on walls, on ceilings and around the glass. They are looking for a way out.',
        },
        {
          title: 'A wall covered in beetles in the fall',
          text: 'On a mild, sunny afternoon after a cold night, large numbers land on walls that face south or southwest.',
        },
        {
          title: 'Yellow stains and a bad smell',
          text: 'When something disturbs it, an Asian lady beetle releases a foul fluid that marks walls and fabric.',
        },
        {
          title: 'A second wave as winter ends',
          text: 'The ones that spent the winter in the attic or inside a wall want out. Health Canada says this can go on for several days.',
        },
      ],
      actNow: [
        'Vacuum up the ones you see. Then seal the bag and throw it out, or they will crawl back.',
        'If you want to release them outdoors, tuck a cloth handkerchief between the hose and the bag. It holds the beetles until you shake it out.',
        'Use a broom only if you have no vacuum. A beetle that gets knocked around leaks on the wall or the curtain.',
        'Wash your hands after touching them, and keep your fingers away from your eyes until you do.',
        'Take a photo from above that includes the head if you are not sure what the insect is.',
      ],
      treatment: [
        'A few ladybugs on a window do not call for an exterminator. Health Canada says the only way to control them is to keep them from getting in. Indoors, the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef416) generally advises against insecticide, which does little and may stain. Our guide to [winter insects](guide/winter-insects) covers what happens when you spray a wall full of sleeping bugs.',
        'Call us if dozens keep coming out week after week and you cannot find where from, or if your insect does not match the table below. We identify it and look for the way in. The inspection is free.',
        'We do not post a price for ladybugs. We give it by phone at 514 582-4400. A photo [on WhatsApp](whatsapp) is often enough to put a name on the insect. If a product turns out to be useful, it has to be registered by Health Canada and applied according to its label, and people and pets leave while that is done.',
      ],
      identification: [
        'Counting spots will not get you far. An Asian lady beetle can have 18 of them or none, and they fade with age. Check the white plate just behind the head. Black marks there form an M, or a W if you look from the other side. On some beetles the M is filled in and looks like one large blotch.',
        {
          table: {
            caption: 'Asian lady beetle or another insect at the window',
            head: ['Insect', 'Size', 'Back', 'Behind the head', 'Where'],
            rows: [
              ['Asian lady beetle', '6 to 10 mm', 'Mustard yellow to dark reddish orange, 0 to 18 spots', 'White with a black M', 'Sunny walls, windows, ceilings'],
              ['Nine-spotted lady beetle, native', '4.7 to 7 mm', 'Pale orange to red, usually nine spots', 'Black with a pale front edge', 'Outdoors, and now rare'],
              ['[Carpet beetle](pest/carpet-beetles)', '2.5 mm', 'Speckled black, white and dark yellow', 'Speckled too, no M', 'Windows, carpets, woollens'],
              ['[Boxelder bug](pest/boxelder-bugs)', 'About 13 mm', 'Black with red edges, long body', 'Three red lines', 'Sunny walls, windows'],
            ],
          },
        },
        'Some are black with 2, 4 or 12 orange-red spots. You may also have seen a post that sets "real" ladybugs against Asian lady beetles. It is wrong. [Penn State](https://extension.psu.edu/multicolored-asian-lady-beetle) points out that both belong to the same family, and that ladybug and lady beetle are names for all of them.',
      ],
      lifecycle: [
        { title: 'Eggs', text: 'The female lays 10 to 50 light yellow eggs at a time, outdoors, next to a colony of aphids.' },
        { title: 'Larvae', text: 'Black with orange stripes and covered in spines, they look like tiny alligators. They eat aphids.' },
        { title: 'Pupae', text: 'Orange with black spots. Going from egg to adult takes about a month.' },
        { title: 'Adults', text: 'They can live two or three years in good conditions. There are several generations a year.' },
      ],
      hidingPlaces: [
        'The attic and the space under the roof',
        'Wall cavities on the sunny side',
        'Door and window frames',
        'Cracks in the siding and the foundation',
        'Around pipes and wires that go through the wall',
        'Vents and eaves',
      ],
      health: [
        'Health Canada says ladybugs do not transmit disease. The Asian lady beetle may bite when it lands on skin. The University of Kentucky compares the feeling to a pinprick.',
        'An infested home can set off allergies, though. Penn State lists irritated eyes and nose, asthma and even swelling of the face. Some people who react to [cockroaches](pest/cockroaches) react to ladybugs too. If your symptoms come back whenever the beetles do, talk to a doctor or call Info-Santé at 811. Call 911 if someone has trouble breathing.',
      ],
      prevention: [
        { title: 'Start on the southwest side', text: 'Walls in the sun draw far more of them than walls in the shade. Caulk those windows first.' },
        { title: 'Look for small gaps', text: 'An opening of about 3 mm is enough. Check under doors, around wires and behind vents.' },
        { title: 'Finish before summer ends', text: 'By October they are already on the wall. Late spring and summer are the time to seal.' },
        { title: 'Screen the attic vents', text: 'They are a common way in, according to the University of Kentucky. Repair torn window screens as well.' },
      ],
      extraSections: [
        {
          heading: 'Your dog ate ladybugs',
          blocks: [
            "The fluid from an Asian lady beetle can burn the inside of an animal's mouth. In 2008 the journal [Toxicon](https://doi.org/10.1016/j.toxicon.2008.05.010) described a six-year-old dog with 16 beetles stuck to the roof of its mouth and a chemical burn. They had to be taken off by hand, and the dog recovered.",
            "If your dog has caught several, open its mouth and look at the palate. Call your vet if you see beetles stuck there, if the skin is red or if the dog will not eat. Quebec's agriculture ministry, [MAPAQ](https://www.quebec.ca/blogue/details/coccinelles-asiatiques-quand-malheur-uns-fait-bonheur-autres) (page in French), says ladybugs are toxic to people and animals that swallow them.",
          ],
        },
        {
          heading: 'Leave the garden ones alone',
          blocks: [
            'Outdoors, one Asian lady beetle can eat up to 250 aphids a day, according to MAPAQ. It was brought to North America for that appetite. Health Canada dates its arrival to the 1970s.',
            'The one on your rose bush may be another species. The nine-spotted lady beetle was common here before 1975, and [COSEWIC](https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/nine-spotted-lady-beetle-2016.html), the committee that assesses species at risk in Canada, listed it as endangered in 2016. From 2005 to 2014 it was recorded 13 times in all of Canada, including once at Mont-Saint-Hilaire. The committee suspects the Asian lady beetle played a part in the decline.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Why are there ladybugs in my house in November?',
          answer: 'They came in through cracks in a sunny wall to spend the winter. MAPAQ says they become active again at around 10 °C, so a mild day or a heated wall can bring them out. Most of the ones that end up in your rooms die soon after.',
        },
        {
          question: 'Will they lay eggs in the house?',
          answer: 'No. They lay eggs outdoors, near aphids. The ones you see in March came in the previous fall, and none of them hatched in your living room.',
        },
        {
          question: 'Do Asian lady beetles bite?',
          answer: 'Yes, now and then, when they are on your skin. It is unpleasant and seldom serious. Bites in a row or a cluster when you wake up have another cause. Compare them in our guide to [bug bites](guide/identify-bug-bites).',
        },
        {
          question: 'Do I need an exterminator for a ladybug infestation?',
          answer: 'Not for the ones a vacuum can handle. A visit makes sense if they return every fall and you cannot find the opening. We give the price by phone, and the inspection is free.',
        },
      ],
    },
  },
};

export default ladybugs;
