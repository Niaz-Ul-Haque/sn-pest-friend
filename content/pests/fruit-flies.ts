import type { Pest } from '../types';

const fruitFlies: Pest = {
  updated: '2026-12-24',
  related: ['guide/get-rid-of-fruit-flies', 'pest/drain-flies', 'pest/house-flies', 'pest/pantry-moths', 'commercial'],
  sources: [
    { label: 'University of Kentucky, fruit flies', url: 'https://entomology.mgcafe.uky.edu/ef621' },
    { label: 'University of Kentucky, small flies', url: 'https://entomology.mgcafe.uky.edu/ef657' },
    { label: 'University of Nebraska, fall is the time for fruit flies', url: 'https://lancaster.unl.edu/fall-time-fruit-flies/' },
    { label: 'University of New Hampshire, fruit flies (PDF)', url: 'https://extension.unh.edu/sites/default/files/migrated_unmanaged_files/Resource000535_Rep557.pdf' },
    { label: 'Gouvernement du Québec, gestion des organismes indésirables à la maison', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/gestion-organismes-indesirables-maison' },
  ],
  text: {
    fr: {
      title: 'Mouches à fruits à Montréal : causes, solutions et prix',
      description: "Des mouches à fruits dans la cuisine? Trouvez ce qui fermente, posez un piège au vinaigre et elles meurent en deux semaines environ. Traitement dès 100 $.",
      heading: 'Mouches à fruits : trouver ce qui fermente et les éliminer',
      summary: "Les mouches à fruits pondent dans tout ce qui est humide et qui fermente : un fruit, un oignon, une canette vide, une vadrouille, un drain. Jetez ou nettoyez cette source et posez un piège au vinaigre de cidre. Les dernières meurent en deux semaines environ.",
      imageCaption: 'Environ 3 mm, le corps brun clair et souvent les yeux rouges.',
      facts: [
        { label: 'Taille', value: '3 mm environ' },
        { label: 'Reproduction', value: "Jusqu'à 500 œufs, adultes en une semaine" },
        { label: 'Saison', value: "Fin de l'été et automne, mais possible à l'année" },
        { label: 'Prix', value: 'À partir de 100 $, taxes incluses' },
      ],
      signs: [
        {
          title: 'Des petites mouches qui planent près des fruits',
          text: "Elles tournent au-dessus du bol à fruits, de l'évier ou du bac à compost, et reviennent dès que vous éloignez la main.",
        },
        {
          title: 'Un nuage quand vous ouvrez un bac',
          text: 'Le bac brun, le recyclage ou les bouteilles de la consigne : si elles en sortent en groupe, elles y pondent.',
        },
        {
          title: 'Des petits vers dans un fruit mou',
          text: 'Les larves sont crème et longues de quelques millimètres. Elles restent près de la surface qui fermente.',
        },
        {
          title: "Des mouches en plein hiver autour de l'évier",
          text: "Quand il n'y a plus de fruits du jardin, le drain devient le premier suspect.",
        },
      ],
      actNow: [
        "Mettez tous les fruits et légumes mûrs au frigo. Vérifiez un à un les oignons et les pommes de terre, car un seul qui pourrit au fond d'une armoire en nourrit des centaines.",
        'Sortez les poubelles, le compost et le recyclage. Rincez les canettes et les bouteilles vides, puis lavez les bacs.',
        "Lavez la vadrouille et les linges, et faites-les sécher. Nettoyez aussi le jus coulé sous le frigo.",
        'Posez un piège au vinaigre de cidre là où vous en voyez le plus.',
        'Testez le drain avec un sac transparent pendant la nuit. La méthode est plus bas.',
      ],
      treatment: [
        "Vous pouvez régler la plupart des cas vous-même, pour le prix d'un pot de vinaigre. Notre [guide étape par étape](guide/get-rid-of-fruit-flies) détaille le grand ménage. Une visite vaut son prix quand les mouches reviennent après, quand la source est introuvable ou quand vous tenez un café, un bar ou un [restaurant](guide/restaurant-pests).",
        "Le technicien cherche l'endroit où elles pondent, y compris derrière les comptoirs, dans les drains de plancher et sous les électros. Il vous montre quoi nettoyer ou réparer. Un insecticide tue les mouches qui volent, mais d'autres naissent tant que la source est là. C'est pourquoi on règle la source en premier. Si on applique un produit, il est homologué par Santé Canada, et tout le monde sort pendant ce temps, animaux compris.",
        "Le traitement commence à 100 $ pour un logement, taxes incluses. Les autres montants sont sur la page des [prix](prices).",
      ],
      identification: [
        "Quatre petites mouches vivent dans nos logements, et chacune a sa source. Le tableau en compare trois. La quatrième, le [phoride](pest/phorid-flies), a le dos bossu et court au lieu de s'envoler. Regardez l'insecte de près avant de nettoyer quoi que ce soit.",
        {
          table: {
            caption: 'Mouche à fruits, mouche de drain ou mouche de terreau',
            head: ['Indice', 'Mouche à fruits', 'Mouche de drain', 'Mouche de terreau (sciaride)'],
            rows: [
              ['Aspect', 'Brun clair, souvent les yeux rouges', 'Grise, poilue, ailes en forme de toit', 'Noire, mince, longues pattes'],
              ['Taille', '3 mm environ', '3 à 5 mm', '3 à 4 mm'],
              ['Où la voir', 'Bol à fruits, poubelle, évier', 'Murs et miroir de la salle de bain', 'Pots de plantes, fenêtres'],
              ['Où elle pond', 'Aliments et liquides qui fermentent', 'Dépôt visqueux dans le drain', 'Terre humide'],
              ['Solution', 'Jeter et rincer', 'Brosser le drain', 'Laisser sécher la terre'],
            ],
          },
        },
        "Si elle est poilue et se tient sur le mur de la salle de bain, passez à la page des [mouches de drain](pest/drain-flies). Une mouche plus grosse, de 4 mm et plus, est peut-être une [mouche domestique](pest/house-flies).",
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle peut en pondre environ 500, à la surface d'un aliment qui fermente. Ils éclosent en une journée environ." },
        { title: 'Larve', text: 'Elle mange pendant cinq ou six jours, puis cherche un endroit plus sec.' },
        { title: 'Pupe', text: "Elle ressemble à une petite graine brune collée au bord d'un bac ou d'un pot." },
        { title: 'Adulte', text: "Par temps chaud, il s'est écoulé une semaine à peine depuis la ponte. Deux jours plus tard, il peut se reproduire." },
      ],
      hidingPlaces: [
        'Bol à fruits, tomates du jardin, sac de pommes de terre ou d\'oignons',
        'Bac brun, petit bac de comptoir et poubelle sans couvercle',
        'Canettes et bouteilles gardées pour la consigne',
        "Drain de l'évier, broyeur à déchets et drain de plancher",
        'Vadrouille, éponge ou linge resté mouillé',
        'Jus renversé sous le frigo ou la cuisinière',
      ],
      health: [
        "La mouche à fruits ne pique pas. Elle passe toutefois des déchets à votre assiette et peut y déposer des bactéries. Couvrez les aliments prêts à manger et lavez les fruits.",
        "Vous pouvez garder un fruit abîmé si vous enlevez largement la partie molle : les larves restent près de la surface qui fermente.",
      ],
      prevention: [
        { title: 'Videz le compost souvent', text: "En été, sortez le petit bac de comptoir tous les jours ou gardez les restes au congélateur jusqu'à la collecte." },
        { title: 'Rincez avant la consigne', text: 'Un fond de bière ou de jus suffit. Rincez les contenants, puis rapportez-les toutes les semaines.' },
        { title: "Inspectez les récoltes", text: 'Tomates, raisins et courges du jardin entrent parfois avec des œufs. Mangez ou réfrigérez ce qui est fendu.' },
        { title: 'Posez des moustiquaires fines', text: 'Elles peuvent passer dans une moustiquaire ordinaire. Un grillage serré, de 16 mailles au pouce, en arrête davantage.' },
        { title: "Tenez l'évier propre", text: "Brossez l'intérieur du drain et ne laissez pas tremper la vaisselle toute la nuit." },
      ],
      extraSections: [
        {
          heading: 'Fabriquer un piège à mouches à fruits',
          blocks: [
            {
              steps: [
                "Versez environ 2,5 cm de vinaigre de cidre dans un petit pot de verre.",
                "Ajoutez une goutte de savon à vaisselle et remuez doucement. Sans savon, les mouches se posent sur le liquide et repartent.",
                'Couvrez d\'une pellicule plastique percée de quelques trous de cure-dent, ou posez un entonnoir de papier.',
                "Placez-le près de l'évier ou du bol à fruits, et changez le vinaigre quand il est plein de mouches.",
              ],
            },
            "Le piège attrape les adultes. Il ne touche ni les œufs ni les larves, alors il ne sert à rien si la source reste en place.",
          ],
        },
        {
          heading: 'Vérifier si elles viennent du drain',
          blocks: [
            "Le soir, collez un sac de plastique transparent sur l'ouverture du drain sec, avec du ruban tout le tour. Si des mouches s'y trouvent le matin, elles pondent dans le tuyau. Refaites le test sur chaque drain de la maison.",
            "Pour nettoyer, brossez les parois avec une brosse rigide, puis utilisez un nettoyant à enzymes ou en mousse. L'eau bouillante et l'eau de Javel n'enlèvent pas le dépôt visqueux et peuvent abîmer le tuyau.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Comment se débarrasser des mouches à fruits rapidement?',
          answer: "Sortez ce soir le compost, les fruits trop mûrs et les bouteilles vides, puis posez un piège au vinaigre. Vous en verrez moins en quelques jours. Les dernières peuvent vivre encore deux semaines.",
        },
        {
          question: "D'où viennent les mouches à fruits s'il n'y a pas de fruits?",
          answer: "Du drain, d'une vadrouille mouillée, d'un oignon oublié ou d'un fond de canette. Une mince couche humide qui fermente leur suffit. Le gouvernement du Québec les classe parmi les insectes les plus susceptibles d'envahir une maison.",
        },
        {
          question: 'Est-ce que les mouches à fruits partent en hiver?',
          answer: "Celles qui dépendent de l'extérieur disparaissent avec le froid. Dans une cuisine chauffée, elles se reproduisent toute l'année s'il reste une source.",
        },
        {
          question: 'Le vinaigre blanc fonctionne-t-il aussi?',
          answer: "Prenez plutôt du vinaigre de cidre. Ces mouches suivent l'odeur des fruits qui fermentent, et le vinaigre blanc ne sent pas le fruit. Une tranche de banane dans le pot marche aussi.",
        },
        {
          question: 'Combien coûte un exterminateur pour les mouches à fruits?',
          answer: "Chez nous, à partir de 100 $ pour un logement, taxes incluses. Essayez d'abord le ménage et le piège pendant deux semaines. Si ça continue, [demandez une soumission](quote), c'est gratuit.",
        },
      ],
    },
    en: {
      title: 'Fruit flies in Montreal: causes, fixes and price',
      description: 'Fruit flies in the kitchen? Find what is fermenting, set a cider vinegar trap and the rest die off in about two weeks. Treatment from $100, taxes included.',
      heading: 'Fruit flies: find what is fermenting and get rid of them',
      summary: 'Fruit flies lay eggs in anything damp and fermenting: fruit, an onion, an empty can, a mop, a drain. Throw out or clean that source and set a cider vinegar trap. The last ones die off within about two weeks.',
      imageCaption: 'About 3 mm long, with a light brown body and usually red eyes.',
      facts: [
        { label: 'Size', value: 'About 3 mm' },
        { label: 'Breeding', value: 'Up to 500 eggs, adults within a week' },
        { label: 'Season', value: 'Late summer and fall, possible all year' },
        { label: 'Price', value: 'From $100, taxes included' },
      ],
      signs: [
        {
          title: 'Tiny flies hovering near fruit',
          text: 'They circle the fruit bowl, the sink or the compost pail and come right back after you wave them off.',
        },
        {
          title: 'A cloud when you open a bin',
          text: 'If they come out in a group from the brown bin, the recycling or your empties, they are breeding in there.',
        },
        {
          title: 'Small worms in soft fruit',
          text: 'Larvae are cream-coloured and a few millimetres long. They stay near the surface that is fermenting.',
        },
        {
          title: 'Flies at the sink in January',
          text: 'With no garden fruit around, the drain is the first suspect.',
        },
      ],
      actNow: [
        'Put all ripe fruit and vegetables in the fridge. Check onions and potatoes one by one, because a single one rotting at the back of a cupboard feeds hundreds.',
        'Take out the garbage, compost and recycling. Rinse empty cans and bottles, then wash the bins.',
        'Wash the mop and dishcloths and let them dry. Clean up any juice that ran under the fridge.',
        'Set a cider vinegar trap where you see the most flies.',
        'Test the drain overnight with a clear bag. The method is further down.',
      ],
      treatment: [
        'You can fix most cases yourself for the price of a bottle of vinegar. Our [step-by-step guide](guide/get-rid-of-fruit-flies) covers the full cleanup. A visit is worth paying for when the flies return afterward, when you cannot find the source, or when you run a café, bar or [restaurant](guide/restaurant-pests).',
        'The technician looks for where they are breeding, including behind counters, in floor drains and under appliances, and shows you what to clean or repair. Insecticide kills the flies in the air, but more hatch as long as the source is there. That is why we deal with the source first. If we apply a product, it is registered by Health Canada, and everyone leaves during the application, pets included.',
        'Treatment starts at $100 for an apartment, taxes included. Other amounts are on the [prices](prices) page.',
      ],
      identification: [
        'Four kinds of small fly are common indoors, and each has its own source. The table compares three of them. The fourth, the [phorid fly](pest/phorid-flies), has a humped back and runs instead of flying off. Look at one up close before you clean anything.',
        {
          table: {
            caption: 'Fruit fly, drain fly or fungus gnat',
            head: ['Clue', 'Fruit fly', 'Drain fly', 'Fungus gnat'],
            rows: [
              ['Appearance', 'Light brown, usually red eyes', 'Grey, fuzzy, wings held like a roof', 'Black, thin, long legs'],
              ['Size', 'About 3 mm', '3 to 5 mm', '3 to 4 mm'],
              ['Where you see it', 'Fruit bowl, garbage, sink', 'Bathroom walls and mirror', 'Potted plants, windows'],
              ['Where it breeds', 'Fermenting food and liquids', 'Slime inside the drain', 'Wet potting soil'],
              ['Fix', 'Throw out and rinse', 'Scrub the drain', 'Let the soil dry'],
            ],
          },
        },
        'If it is fuzzy and sits on the bathroom wall, go to our [drain flies](pest/drain-flies) page. A bigger fly, 4 mm or more, may be a [house fly](pest/house-flies).',
      ],
      lifecycle: [
        { title: 'Egg', text: 'A female can lay about 500 eggs on the surface of fermenting food. They hatch in about a day.' },
        { title: 'Larva', text: 'It feeds for five or six days, then looks for a drier spot.' },
        { title: 'Pupa', text: 'It looks like a small brown seed stuck to the side of a bin or jar.' },
        { title: 'Adult', text: 'In warm weather, an egg becomes an adult in barely a week. Two days later it can breed.' },
      ],
      hidingPlaces: [
        'Fruit bowl, garden tomatoes, the bag of potatoes or onions',
        'Brown bin, countertop compost pail and open garbage can',
        'Cans and bottles saved for the deposit',
        'Kitchen drain, garburator and floor drain',
        'A mop, sponge or cloth left wet',
        'Juice spilled under the fridge or stove',
      ],
      health: [
        'Fruit flies do not bite. They do move from garbage to your plate and can leave bacteria there. Cover food that is ready to eat and wash your fruit.',
        'You can keep a damaged piece of fruit if you cut well around the soft part, because larvae stay near the fermenting surface.',
      ],
      prevention: [
        { title: 'Empty the compost often', text: 'In summer, take the countertop pail out every day, or keep scraps in the freezer until collection.' },
        { title: 'Rinse your empties', text: 'A little leftover beer or juice is enough for them. Rinse returnables and bring them back every week.' },
        { title: 'Check the harvest', text: 'Garden tomatoes, grapes and squash sometimes come in with eggs on them. Eat or refrigerate anything split.' },
        { title: 'Use fine screens', text: 'Fruit flies can get through ordinary screens. A tight 16-mesh screen stops more of them.' },
        { title: 'Keep the sink clean', text: 'Brush the inside of the drain and do not leave dishes soaking overnight.' },
      ],
      extraSections: [
        {
          heading: 'How to make a fruit fly trap',
          blocks: [
            {
              steps: [
                'Pour about an inch (2.5 cm) of apple cider vinegar into a small glass jar.',
                'Add one drop of dish soap and stir gently. Without soap, flies land on the liquid and take off again.',
                'Cover it with plastic wrap poked with a few toothpick holes, or set a paper funnel in the top.',
                'Put it by the sink or fruit bowl and change the vinegar when it fills with flies.',
              ],
            },
            'The trap catches adults. It does nothing to eggs or larvae, so it is useless while the source is still there.',
          ],
        },
        {
          heading: 'Check whether they come from the drain',
          blocks: [
            'In the evening, tape a clear plastic bag over the dry drain opening and seal it all the way around. If there are flies in it by morning, they are breeding in the pipe. Repeat the test on every drain in your home.',
            'To clean it, scrub the walls of the pipe with a stiff brush, then use an enzyme or foaming cleaner. Boiling water and bleach do not remove the slime and can damage the pipe.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How do I get rid of fruit flies fast?',
          answer: 'Take out the compost, overripe fruit and empty bottles tonight, then set a vinegar trap. You will see fewer within days. The last ones can hang on for two weeks.',
        },
        {
          question: 'Why do I have fruit flies when I have no fruit?',
          answer: 'Look at the drain, a wet mop, a forgotten onion or the bottom of a pop can. A thin film of something damp and fermenting is all they need. The Quebec government lists them among the insects most likely to get into a house.',
        },
        {
          question: 'Do fruit flies go away in winter?',
          answer: 'The ones that depend on the outdoors disappear with the cold. In a heated kitchen they breed all year if a source remains.',
        },
        {
          question: 'Does white vinegar work too?',
          answer: 'Use cider vinegar instead. These flies follow the smell of fermenting fruit, and white vinegar does not smell like fruit. A slice of banana in the jar also works.',
        },
        {
          question: 'How much does a fruit fly exterminator cost?',
          answer: 'It starts at $100 for an apartment, taxes included. Try the cleanup and the trap for two weeks first. If they are still there, [ask for a quote](quote). It is free.',
        },
      ],
    },
  },
};

export default fruitFlies;
