import type { Pest } from '../types';

const stinkBugs: Pest = {
  updated: '2026-12-25',
  related: ['guide/winter-insects', 'pest/boxelder-bugs', 'pest/ladybugs', 'pest/bed-bugs', 'guide/bed-bug-look-alikes'],
  sources: [
    { label: 'Ville de Montréal, insectes nuisibles ou ravageurs', url: 'https://montreal.ca/sujets/insectes-nuisibles-ou-ravageurs' },
    { label: 'IRDA, les punaises pentatomides (PDF, 2024)', url: 'https://reseaupommier.irda.qc.ca/wp-content/uploads/2026/05/i19-les-punaises-pentatomides.pdf' },
    { label: "Gouvernement de l'Ontario, la punaise marbrée", url: 'https://www.ontario.ca/fr/page/la-punaise-marbree' },
    { label: 'Penn State Extension, Brown Marmorated Stink Bug', url: 'https://extension.psu.edu/brown-marmorated-stink-bug' },
    { label: "Service d'information entomologique de l'Insectarium de Montréal (article scientifique, en anglais)", url: 'https://doi.org/10.3390/insects12100921' },
    { label: 'Virginia Cooperative Extension, Green Stink Bug (PDF)', url: 'https://vtechworks.lib.vt.edu/bitstreams/af047ab9-498e-44b4-a490-56a766e72dd8/download' },
  ],
  text: {
    fr: {
      title: 'Punaise marbrée, verte ou des cônes : laquelle?',
      description: "Une grosse punaise brune ou verte chez vous? Un tableau pour distinguer la punaise marbrée, la punaise verte et la punaise des cônes, au Québec, l'automne.",
      heading: 'Punaise marbrée, punaise verte et punaise des cônes',
      summary: "La punaise marbrée est brune, en forme de bouclier, avec deux bandes pâles sur les antennes. Elle entre dans les maisons de Montréal l'automne. La punaise verte passe l'hiver dehors, et la punaise des cônes est plus longue, avec des pattes arrière aplaties. Aucune n'est une punaise de lit.",
      imageCaption: 'La punaise marbrée mesure de 12 à 17 mm.',
      facts: [
        { label: 'Taille', value: '12 à 17 mm' },
        { label: 'À Montréal', value: 'Établie (confirmé en 2018)' },
        { label: 'Danger', value: 'Aucun, selon la Ville' },
        { label: 'Odeur', value: "Forte si on l'écrase" },
      ],
      signs: [
        {
          title: 'Un bouclier brun près de la fenêtre',
          text: "La punaise marbrée est presque aussi large que longue. Dans la maison, elle sort par le tour des fenêtres, les plinthes, les ventilateurs de salle de bain et les plafonniers.",
        },
        {
          title: "Une odeur dans l'aspirateur",
          text: "L'insecte la dégage quand il est dérangé ou écrasé. L'appareil peut la garder un certain temps.",
        },
        {
          title: 'Un gros insecte qui bourdonne',
          text: "La punaise des cônes fait du bruit en volant, et on peut la prendre pour une abeille. Regardez ses pattes arrière, larges et plates comme une feuille.",
        },
        {
          title: 'Des punaises vertes au potager',
          text: "La punaise verte pique les tomates, les poivrons et les haricots. Certaines années, on en voit beaucoup dans des vergers du Québec à la fin d'août et en septembre.",
        },
      ],
      actNow: [
        "Aspirez-les, puis videz le contenant ou jetez le sac le jour même. La Ville de Montréal le conseille à cause de l'odeur.",
        "Ne les écrasez pas. En plus de sentir, elles peuvent tacher un rideau ou un mur pâle.",
        "Prenez une photo du dessus où l'on voit bien les antennes et les pattes arrière.",
        "Notez par où elles sortent, par exemple le tour d'un luminaire, et bouchez cette fente avec du scellant.",
        "Si l'insecte mesure moins de 7 mm, n'a pas d'ailes et se trouvait près du lit, lisez plutôt notre page sur les [punaises de lit](pest/bed-bugs).",
      ],
      treatment: [
        "Pour quelques punaises marbrées ou des cônes, un aspirateur suffit et vous n'avez pas besoin de nous. [Penn State](https://extension.psu.edu/brown-marmorated-stink-bug) déconseille l'insecticide à l'intérieur, parce qu'il en sort d'autres peu après. Sur un mur extérieur, un produit n'aide qu'un peu, et le soleil le dégrade en quelques jours ou une semaine.",
        "Une visite vaut la peine si elles reviennent chaque automne en nombre, ou si vous n'arrivez pas à dire ce que c'est. On identifie l'insecte et on regarde avec vous où il passe. S'il s'agit finalement d'une punaise de lit ou d'une [coquerelle](pest/cockroaches), la marche à suivre change.",
        "Pour savoir si une visite est utile, envoyez une photo [par WhatsApp](whatsapp) ou appelez au 514 582-4400. L'inspection et la soumission sont gratuites. Tout produit appliqué est homologué par Santé Canada et utilisé selon son étiquette, une fois les gens et les animaux sortis.",
      ],
      identification: [
        "Commencez par les antennes. Deux bandes blanches bien nettes désignent la punaise marbrée, et le [gouvernement de l'Ontario](https://www.ontario.ca/fr/page/la-punaise-marbree) s'en sert pour confirmer l'espèce. Ses épaules sont lisses, sans dents ni épines.",
        {
          table: {
            caption: 'Trois grosses punaises confondues au Québec',
            head: ['Indice', 'Punaise marbrée', 'Punaise verte', 'Punaise des cônes'],
            rows: [
              ['Taille', '12 à 17 mm', 'Environ 15 mm', '16 à 19 mm'],
              ['Couleur', 'Brun marbré, points noirs', 'Verte, liseré jaune orangé', 'Brun rougeâtre, zigzag blanc sur le dos'],
              ['Forme', 'Bouclier, presque aussi large que long', 'Bouclier', 'Allongée'],
              ['Antennes', 'Deux bandes pâles', 'Bandes noires', 'Longues et minces, sans ces bandes'],
              ['Pattes arrière', 'Minces', 'Minces', 'Aplaties comme une feuille'],
              ['Odeur', 'Forte et désagréable', 'Désagréable', 'De pin'],
              ["Passe l'hiver", 'Maisons, tas de bois, arbres morts', "Dehors, sous les feuilles et l'écorce", "Sous l'écorce, sous le revêtement, maisons"],
            ],
          },
        },
        "Deux autres punaises brunes du Québec compliquent les choses. La punaise brune, la plus commune dans les vergers d'ici, hiverne au sol sous les feuilles. La punaise à quatre bosses ressemble beaucoup à la marbrée, selon l'[IRDA](https://reseaupommier.irda.qc.ca/wp-content/uploads/2026/05/i19-les-punaises-pentatomides.pdf). Le gouvernement de l'Ontario précise que ni l'une ni l'autre n'a les deux bandes blanches aux antennes, et que le bord de leurs épaules est dentelé.",
        "Un insecte noir à lignes rouges est une [punaise de l'érable](pest/boxelder-bugs).",
      ],
      lifecycle: [
        { title: 'Mai et juin', text: 'Les adultes quittent leur abri et retournent aux plantes. Il y a une génération par année dans le Nord.' },
        { title: "Jusqu'au début d'août", text: "La femelle colle ses œufs sous les feuilles, par masses d'environ 28." },
        { title: 'Été', text: "Les jeunes passent de 2,4 à 12 mm. Leurs ailes ne sont pas encore complètes." },
        { title: 'Août et septembre', text: 'Les jours raccourcissent et les adultes cherchent un abri. Une fois chez vous, ils ne se reproduisent pas.' },
      ],
      hidingPlaces: [
        'Autour des cadres de portes et de fenêtres',
        'Autour d\'un climatiseur de fenêtre laissé en place',
        'Derrière les plinthes et les moulures',
        'Autour du ventilateur de salle de bain et des plafonniers',
        'Dans le bois de chauffage empilé dehors',
        'Dans une auto ou des boîtes qui ont voyagé',
      ],
      health: [
        "La Ville de Montréal écrit que la punaise marbrée ne présente aucun danger pour la santé humaine ou animale. Elle se nourrit de plantes. La punaise des cônes aussi, et [Penn State](https://extension.psu.edu/western-conifer-seed-bug) ne connaît qu'un cas de piqûre dans le monde.",
        "Son odeur dérange davantage certaines personnes. Penn State mentionne un nez qui coule ou des yeux irrités, surtout chez celles qui réagissent déjà aux coquerelles ou aux [coccinelles](pest/ladybugs). Une punaise écrasée sur la peau peut aussi l'irriter. Si ça ne passe pas, Info-Santé répond au 811.",
      ],
      prevention: [
        { title: 'Rentrez le climatiseur', text: "Retirez ou couvrez l'appareil de fenêtre avant l'automne. La Ville de Montréal le recommande." },
        { title: 'Bouchez et réparez', text: 'Scellez les fissures et remplacez les moustiquaires abîmées. Notre guide sur les [insectes d\'hiver](guide/winter-insects) indique par quels murs commencer.' },
        { title: 'Secouez les bûches dehors', text: "La punaise marbrée hiverne dans les tas de bois. Rentrez seulement ce que vous allez brûler." },
        { title: 'Regardez vos bagages', text: "Elle voyage dans les autos, les cargaisons et les conteneurs. Vérifiez une boîte ou une tente avant de la ranger." },
      ],
      extraSections: [
        {
          heading: 'Depuis quand la punaise marbrée est-elle au Québec?',
          blocks: [
            "Elle vient d'Asie de l'Est. Selon l'IRDA, les premières captures québécoises datent de 2016, dans un verger de l'ouest de la Montérégie, et son établissement à Montréal a été confirmé en 2018. Depuis, on en trouve quelques-unes chaque année en milieu agricole, en Montérégie et dans les Laurentides. En date d'avril 2024, aucun dommage n'y avait été rapporté.",
            "La punaise des cônes a fait le trajet inverse, de l'ouest de l'Amérique du Nord vers l'est, à partir des années 1950. Dans une [étude de l'Insectarium de Montréal](https://doi.org/10.3390/insects12100921) sur 4 163 demandes du public, elle figure parmi les cinq espèces les plus souvent soumises pour identification. Elle mange les graines des conifères sans nuire à l'arbre.",
          ],
        },
        {
          heading: 'Une punaise verte dans le jardin',
          blocks: [
            "Vous pouvez la retirer à la main, une option que mentionne la Virginia Cooperative Extension. Cherchez aussi ses œufs en grappe sous les feuilles, au début de l'été. D'autres punaises mangent des chenilles et des pucerons, alors identifiez avant d'éliminer.",
            "Avant d'acheter un insecticide pour le potager, lisez les [règles de Montréal sur les pesticides](https://montreal.ca/sujets/utilisation-des-pesticides). Plusieurs produits vendus ailleurs y sont interdits. Pour un insecte qui abîme vos plantes, la Ville suggère le service d'identification d'Espace pour la vie.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que la punaise marbrée pique?',
          answer: "Non, selon le [gouvernement de l'Ontario](https://www.ontario.ca/fr/page/la-punaise-marbree). Elle se nourrit de plantes. Si vous avez des piqûres au réveil, vérifiez le matelas avec notre guide sur les [sosies de la punaise de lit](guide/bed-bug-look-alikes).",
        },
        {
          question: 'Pourquoi y a-t-il une punaise verte dans la maison?',
          answer: "Elle est probablement entrée par une porte, avec une plante ou des légumes du jardin. Elle passe normalement l'hiver dehors, sous les feuilles mortes. Mettez-la dehors avec un verre et un carton.",
        },
        {
          question: "C'est quoi, un gros insecte brun et plat dans la maison?",
          answer: "Regardez la forme. Un bouclier large indique une punaise marbrée, un corps étroit à pattes arrière aplaties indique une punaise des cônes. S'il court vite et se cache quand vous allumez, pensez à une [coquerelle](guide/identify-cockroaches).",
        },
        {
          question: 'La punaise des cônes est-elle un triatome, la « kissing bug »?',
          answer: "Non. Les deux se ressemblent, et l'[Université d'État de l'Utah](https://extension.usu.edu/planthealth/ipm/structural-pest-id-guide/western-conifer-seed-bug) précise que la punaise des cônes ne menace pas la santé. Les pattes arrière en forme de feuille la trahissent.",
        },
        {
          question: 'Combien coûte un exterminateur pour des punaises marbrées?',
          answer: "Souvent rien, quand l'aspirateur et le scellant suffisent. Sinon, le prix dépend du nombre de punaises et du travail à faire. Envoyez une photo et on peut vous en donner une idée.",
        },
      ],
    },
    en: {
      title: 'Stink bugs in Canada: brown, green or conifer bug?',
      description: 'A big flat brown bug in the house in fall? A table to tell the brown marmorated stink bug, the green stink bug and the conifer seed bug apart in Montreal.',
      heading: 'Stink bugs and conifer seed bugs in your home',
      summary: 'The brown marmorated stink bug is shaped like a shield and has two pale bands on its antennae. It enters Montreal homes in the fall. The green stink bug winters outdoors, and the western conifer seed bug is longer, with flattened back legs. None of them is a bed bug.',
      imageCaption: 'A brown marmorated stink bug is 12 to 17 mm long.',
      facts: [
        { label: 'Size', value: '12 to 17 mm' },
        { label: 'In Montreal', value: 'Established (confirmed in 2018)' },
        { label: 'Danger', value: 'None, according to the City' },
        { label: 'Smell', value: 'Strong if you crush it' },
      ],
      signs: [
        {
          title: 'A brown shield near the window',
          text: 'The brown marmorated stink bug is almost as wide as it is long. Indoors it comes out around window trim, baseboards, exhaust fans and ceiling lights.',
        },
        {
          title: 'A smell in the vacuum',
          text: 'The bug gives it off when it is disturbed or crushed. The vacuum may hold on to it for a while.',
        },
        {
          title: 'A large insect that buzzes',
          text: 'The conifer seed bug is noisy in flight, and you could take it for a bee. Look at the back legs, which are wide and flat like a leaf.',
        },
        {
          title: 'Green bugs in the vegetable garden',
          text: 'Green stink bugs feed on tomatoes, peppers and beans. Some years they are numerous in certain Quebec orchards in late August and September.',
        },
      ],
      actNow: [
        'Vacuum them up, then empty the canister or throw out the bag the same day. The City of Montreal advises this because of the smell.',
        'Do not crush them. Besides the odour, they can stain a curtain or a pale wall.',
        'Take a photo from above that shows the antennae and the back legs clearly.',
        'Note where they come out, such as the edge of a light fixture, and close that gap with caulk.',
        'If the insect is under 7 mm, has no wings and was near the bed, read our page on [bed bugs](pest/bed-bugs) instead.',
      ],
      treatment: [
        'For a few stink bugs or conifer seed bugs a vacuum is enough, and you do not need us. [Penn State](https://extension.psu.edu/brown-marmorated-stink-bug) advises against insecticide indoors, because more bugs come out soon after. On an outside wall a product gives minor relief, and sunlight breaks it down within days or a week.',
        'A visit is worth it if they come back in numbers every fall, or if you cannot tell what you have. We identify the insect and look with you at where it gets in. If it turns out to be a bed bug or a [cockroach](pest/cockroaches), the plan is different.',
        'To find out if a visit is useful, send a photo [on WhatsApp](whatsapp) or call 514 582-4400. The inspection and quote are free. Any product we apply is registered by Health Canada and used according to its label, after people and pets have left.',
      ],
      identification: [
        'Start with the antennae. Two clear white bands point to the brown marmorated stink bug, and the [Government of Ontario](https://www.ontario.ca/page/brown-marmorated-stink-bug) uses them to confirm the species. Its shoulders are smooth, without teeth or spines.',
        {
          table: {
            caption: 'Three large bugs people mix up in Quebec',
            head: ['Clue', 'Brown marmorated stink bug', 'Green stink bug', 'Western conifer seed bug'],
            rows: [
              ['Size', '12 to 17 mm', 'About 15 mm', '16 to 19 mm'],
              ['Colour', 'Marbled brown, black dots', 'Green, orange-yellow edge', 'Reddish brown, white zigzag on the back'],
              ['Shape', 'Shield, almost as wide as long', 'Shield', 'Long and narrow'],
              ['Antennae', 'Two pale bands', 'Black bands', 'Long and thin, without those bands'],
              ['Back legs', 'Thin', 'Thin', 'Flattened like a leaf'],
              ['Smell', 'Strong and unpleasant', 'Unpleasant', 'Like pine'],
              ['Spends the winter', 'Houses, woodpiles, dead trees', 'Outdoors, under leaves and bark', 'Under bark, under siding, houses'],
            ],
          },
        },
        'Two other brown species found in Quebec make this harder. The brown stink bug is the most common one in orchards here, and it winters on the ground under leaves. The rough stink bug looks a lot like the marmorated one, according to [IRDA](https://reseaupommier.irda.qc.ca/wp-content/uploads/2026/05/i19-les-punaises-pentatomides.pdf), a Quebec farm research institute (PDF in French). The Ontario government notes that neither has the two white bands on the antennae, and that the edges of their shoulders are toothed.',
        'A black insect with red lines is a [boxelder bug](pest/boxelder-bugs).',
      ],
      lifecycle: [
        { title: 'May and June', text: 'Adults leave their shelter and go back to plants. There is one generation a year in the north.' },
        { title: 'Until early August', text: 'The female glues her eggs under leaves in masses of about 28.' },
        { title: 'Summer', text: 'The young grow from 2.4 to 12 mm. Their wings are not complete yet.' },
        { title: 'August and September', text: 'Days get shorter and the adults look for shelter. Once in your home, they do not breed.' },
      ],
      hidingPlaces: [
        'Around door and window frames',
        'Around a window air conditioner left in place',
        'Behind baseboards and trim',
        'Around exhaust fans and ceiling lights',
        'In firewood stacked outside',
        'In a car or boxes that have travelled',
      ],
      health: [
        'The City of Montreal says the brown marmorated stink bug is no danger to human or animal health. It feeds on plants. So does the conifer seed bug, and [Penn State](https://extension.psu.edu/western-conifer-seed-bug) knows of one recorded bite worldwide.',
        'The odour bothers some people more than others. Penn State mentions a runny nose or irritated eyes, mostly in people who already react to cockroaches or [ladybugs](pest/ladybugs). A stink bug crushed on skin can irritate it as well. If that does not clear up, Info-Santé answers at 811.',
      ],
      prevention: [
        { title: 'Take in the air conditioner', text: 'Remove or cover a window unit before fall. The City of Montreal recommends it.' },
        { title: 'Seal and repair', text: 'Close cracks and replace damaged screens. Our guide to [winter insects](guide/winter-insects) tells you which walls to start with.' },
        { title: 'Shake off firewood outside', text: 'Brown marmorated stink bugs winter in woodpiles. Bring in only what you are about to burn.' },
        { title: 'Check your luggage', text: 'They travel in cars, cargo and containers. Look over a box or a tent before you store it.' },
      ],
      extraSections: [
        {
          heading: 'How long has the brown marmorated stink bug been in Quebec?',
          blocks: [
            'It comes from East Asia. According to IRDA, the first Quebec captures date from 2016, in an orchard in the western Montérégie, and it was confirmed as established in Montreal in 2018. Since then a few have turned up every year on farms in the Montérégie and the Laurentians. As of April 2024, no damage had been reported there.',
            'The conifer seed bug came from the other direction. It spread east from western North America starting in the 1950s. In a [Montreal Insectarium study](https://doi.org/10.3390/insects12100921) of 4,163 requests from the public, it was among the five species people most often sent in to be identified. It eats conifer seeds and does not hurt the tree.',
          ],
        },
        {
          heading: 'A green stink bug in the garden',
          blocks: [
            'You can pick it off by hand, an option Virginia Cooperative Extension mentions. Look for its clusters of eggs under the leaves in early summer too. Some other stink bugs eat caterpillars and aphids, so identify before you remove.',
            "Before you buy an insecticide for the vegetable garden, read [Montreal's pesticide rules](https://montreal.ca/en/topics/using-pesticides). Several products sold elsewhere are banned here. For an insect that is damaging your plants, the City suggests the identification service at Espace pour la vie.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Do stink bugs bite?',
          answer: 'The brown marmorated stink bug does not, according to the [Government of Ontario](https://www.ontario.ca/page/brown-marmorated-stink-bug). It feeds on plants. If you wake up with bites, check the mattress with our guide to [bed bug look-alikes](guide/bed-bug-look-alikes).',
        },
        {
          question: 'Why is there a green stink bug in my house?',
          answer: 'It probably came in through a door, or on a plant or vegetables from the garden. It normally winters outside under dead leaves. Put it out with a glass and a piece of cardboard.',
        },
        {
          question: 'What is the big flat brown bug in my house?',
          answer: 'Go by the shape. A wide shield means a brown marmorated stink bug, and a narrow body with flattened back legs means a conifer seed bug. If it runs fast and hides when you turn on the light, think of a [cockroach](guide/identify-cockroaches).',
        },
        {
          question: 'Is the conifer seed bug a kissing bug?',
          answer: 'No. They look alike, and [Utah State University](https://extension.usu.edu/planthealth/ipm/structural-pest-id-guide/western-conifer-seed-bug) says the conifer seed bug is no threat to human health. The leaf-shaped back legs give it away.',
        },
        {
          question: 'How much does an exterminator cost for stink bugs?',
          answer: 'Often nothing, when a vacuum and a tube of caulk are enough. Otherwise it depends on how many there are and the work needed. Send a photo and we can give you an idea.',
        },
      ],
    },
  },
};

export default stinkBugs;
