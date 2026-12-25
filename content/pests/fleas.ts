import type { Pest } from '../types';

const fleas: Pest = {
  updated: '2026-12-24',
  related: ['guide/bed-bug-bites', 'pest/bed-bugs', 'pest/ticks', 'guide/who-pays-exterminator', 'prices'],
  sources: [
    { label: 'Santé Canada, puces', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/puces.html' },
    { label: 'Health Canada, fleas', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/fleas.html' },
    { label: 'University of California IPM, fleas', url: 'https://ipm.ucanr.edu/home-and-landscape/fleas/' },
    { label: 'Mississippi State University Extension, fleas in a vacant house', url: 'https://extension.msstate.edu/newsletters/bugs-eye-view/2019/cat-flea-vol-5-no-19' },
    { label: 'University of Kentucky Entomology, flea control', url: 'https://entomology.mgcafe.uky.edu/ef602' },
    { label: 'Connecticut Agricultural Experiment Station, cat flea', url: 'https://portal.ct.gov/-/media/CAES/DOCUMENTS/Publications/Fact_Sheets/Entomology/Cat_Flea_Ctenocephalides.pdf' },
  ],
  text: {
    fr: {
      title: 'Puces à Montréal : traitement à partir de 120 $',
      description: "Puces dans le logement, avec ou sans animal : les reconnaître, quoi faire aujourd'hui et comment on les traite. Dès 120 $, taxes incluses. 514 582-4400.",
      heading: 'Puces dans la maison : comment vous en débarrasser',
      summary: "Les puces sont de petits insectes sauteurs qui piquent surtout les chevilles et le bas des jambes. Les piqûres démangent et peuvent causer une réaction allergique. Passez l'aspirateur tous les jours, lavez les literies à l'eau chaude et faites traiter l'animal par un vétérinaire en même temps que le logement.",
      imageAlt: "Puce brun foncé, aplatie sur les côtés, en train de piquer la peau d'une personne",
      imageCaption: "Une puce mesure de 1 à 4 mm. Son corps aplati se faufile entre les poils de l'animal.",
      facts: [
        { label: 'Taille', value: '1 à 4 mm' },
        { label: 'Couleur', value: 'Brun foncé à brun rougeâtre' },
        { label: 'Saut', value: '20 cm de haut, 41 cm de long' },
        { label: 'Saison forte', value: 'Début août à début octobre' },
      ],
      signs: [
        { title: 'Des piqûres aux chevilles', text: 'Petites bosses rouges et dures, avec un point au centre. Elles sont souvent en groupe ou en ligne.' },
        { title: "L'animal se gratte", text: 'Regardez autour des oreilles, sur les épaules et à la base de la queue.' },
        { title: 'Du « poivre » dans le pelage', text: "Ces grains noirs sont des excréments de puces, donc du sang digéré. Un peigne à puces les fait ressortir." },
        { title: 'Un point brun qui saute', text: "Il bondit du tapis ou d'un coussin quand vous vous approchez." },
        { title: 'Le test des chaussettes blanches', text: "Marchez en chaussettes blanches là où l'animal dort. S'il y a des puces, elles sautent dessus et vous les voyez." },
      ],
      actNow: [
        "Passez l'aspirateur sur les tapis, sous les meubles, entre les coussins et le long des plinthes. Mettez le sac de l'aspirateur dans un sac à ordures fermé et sortez-le.",
        "Lavez la literie de l'animal et la vôtre à l'eau chaude savonneuse. Ramassez les couvertures par les quatre coins pour ne pas semer les œufs en chemin.",
        "Peignez l'animal avec un peigne à puces, surtout au cou et à la queue. Noyez les puces dans l'eau chaude savonneuse.",
        "Appelez votre vétérinaire. Il choisira un produit selon l'espèce, l'âge et le poids de l'animal. Un produit qui contient de la perméthrine ne doit jamais aller sur un chat.",
        "Si vous êtes locataire, écrivez à votre propriétaire avant de payer. Notre guide explique [qui paie l'exterminateur](guide/who-pays-exterminator).",
      ],
      treatment: [
        "Le traitement d'un logement commence à 120 $, taxes incluses. L'inspection et la soumission sont gratuites. On regarde d'abord où l'animal dort, puis les tapis, les meubles rembourrés et les plinthes, parce que c'est là que tombent les œufs.",
        "On applique ensuite un insecticide homologué par Santé Canada, selon son étiquette. Les personnes et les animaux doivent être sortis pendant l'application, et le technicien vous dit à quelle heure rentrer. Aucun produit ne traverse le cocon. Vous verrez donc de nouvelles puces pendant environ deux semaines, le temps que les derniers cocons s'ouvrent. L'aspirateur accélère leur sortie, alors continuez à le passer.",
        "On ne traite pas les animaux. Prenez rendez-vous chez le vétérinaire pour la même journée, ou presque. Un chien qui rentre à la maison avec ses puces remet des œufs dans le tapis le soir même.",
        {
          list: [
            "Avant notre visite, passez l'aspirateur partout, y compris sous les lits et les divans.",
            'Ramassez ce qui traîne au sol, sous les lits et dans le bas des garde-robes.',
            "Lavez la literie de l'animal, ou jetez-la si elle est très infestée.",
            "Prévoyez un endroit où aller avec vos animaux pendant l'application.",
          ],
        },
      ],
      identification: [
        "Une puce n'a pas d'ailes et son corps est aplati sur les côtés, comme si on l'avait pincé. Si vous voyez de minuscules insectes gris sauter au sous-sol ou dans la terre d'une plante, et que personne ne se fait piquer, pensez aux collemboles. Ils vivent dans les endroits humides.",
        "La marque sur la peau ne suffit pas pour nommer l'insecte. Elle vous dit où chercher.",
        {
          table: {
            caption: 'Piqûres de puces, de punaises de lit et de moustiques',
            head: ['Indice', 'Puce', 'Punaise de lit', 'Moustique'],
            rows: [
              ['Aspect', 'Petite bosse rouge et dure, un point au centre', 'Bosse qui démange, en groupe ou en ligne', 'Bosse enflée, souvent isolée'],
              ['Endroit', 'Chevilles et bas des jambes', 'Visage, cou, bras, jambes, torse', "Peau que les vêtements ne couvrent pas"],
              ['Moment', 'De jour comme de nuit', "La nuit. La marque peut prendre jusqu'à 14 jours à paraître", 'De mai à septembre, surtout le soir'],
              ['À vérifier', "Grains noirs dans le pelage de l'animal", 'Taches noires dans les coutures du matelas', 'Eau stagnante et moustiquaires percées'],
            ],
          },
        },
        "Si vous avez des piqûres au réveil et que l'animal n'a rien, lisez notre guide sur les [piqûres de punaises de lit](guide/bed-bug-bites).",
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle pond de 20 à 50 œufs par jour sur l'animal. Ils glissent du pelage, tombent dans les tapis et éclosent en 2 à 5 jours." },
        { title: 'Larve', text: "Pendant 8 à 15 jours, elle vit au fond des fibres, à l'abri de la lumière. Elle mange le sang séché laissé par les adultes et ne pique personne." },
        { title: 'Cocon', text: "La puce peut y rester jusqu'à 12 mois s'il fait frais. La chaleur et les vibrations lui signalent qu'un hôte est arrivé." },
        { title: 'Adulte', text: "Elle vit de 30 à 40 jours sur l'animal. À la température d'une maison, le cycle complet peut prendre seulement 18 jours." },
      ],
      hidingPlaces: [
        "Le panier, le coussin ou le fauteuil préféré de l'animal",
        'Le fond des tapis, surtout sous les meubles',
        'Les plis des divans et le dessous des coussins',
        'Les fentes du plancher et le bas des plinthes',
        'Un grenier, une cheminée ou un vide sanitaire où un animal sauvage a niché',
        "Dehors, la niche et les coins d'ombre où l'animal se couche",
      ],
      health: [
        "Une piqûre de puce peut démanger pendant plusieurs semaines. Certaines personnes sont allergiques à la salive de l'insecte et font une éruption. Les chats et les chiens aussi, et ils peuvent perdre des poils à force de se gratter. Une grosse infestation peut même les rendre anémiques.",
        "Un animal qui avale une puce en se léchant peut attraper un ver solitaire. Ça arrive aussi à des enfants, à l'occasion.",
        "Appelez Info-Santé 811 si une piqûre s'infecte ou si la réaction est forte. Pour un animal faible ou qui perd son poil, voyez le vétérinaire.",
      ],
      prevention: [
        { title: "Traitez l'animal en saison", text: "Demandez au vétérinaire un produit préventif avant le mois d'août, quand les puces deviennent plus nombreuses." },
        { title: 'Lavez son coussin', text: "Santé Canada suggère de laver la literie de l'animal et celle de la famille à l'eau chaude savonneuse toutes les deux ou trois semaines." },
        { title: 'Méfiez-vous du tapis usagé', text: "Un tapis ou un divan acheté d'occasion peut contenir des œufs et des cocons. Nettoyez-le à fond avant de le rentrer." },
        { title: 'Éloignez la faune', text: "Les ratons laveurs, les écureuils et les chats errants transportent des puces. Ne laissez pas de nourriture dehors et faites réparer les trous dans le soffite." },
        { title: 'Dégagez la cour', text: "Tondez, ratissez et taillez les branches basses là où l'animal se couche. Les larves survivent mal en plein soleil." },
      ],
      extraSections: [
        {
          heading: 'Des puces sans animal à la maison',
          blocks: [
            "Ça arrive souvent après un déménagement. Les anciens occupants avaient un chat ou un chien, et les puces adultes sont parties avec lui. Les cocons, eux, sont restés dans les tapis. Une puce peut attendre des mois dans un logement vide, puis sortir quand elle sent vos pas et votre chaleur.",
            "L'autre cause fréquente est un animal sauvage. Un raton laveur ou un écureuil qui a niché dans le grenier, la cheminée ou sous la maison y laisse des puces. Il faut faire sortir l'animal et fermer son accès avant de traiter, sinon le problème recommence.",
            "La puce du chat vous pique, mais elle a besoin d'un chat, d'un chien ou d'un animal sauvage pour se reproduire. Sans lui, l'infestation finit par s'éteindre. Les cocons peuvent quand même s'ouvrir pendant des mois, et peu de gens ont envie d'attendre aussi longtemps.",
          ],
        },
        {
          heading: 'Ce qui fait perdre du temps',
          blocks: [
            {
              list: [
                "Les bombes insecticides. Elles sont interdites dans les logements au Québec, et le produit monte dans l'air sans atteindre le fond du tapis.",
                "Les appareils à ultrasons, les colliers aux herbes, la levure de bière et la vitamine B1. Selon l'Université de Californie, rien de tout ça ne repousse les puces.",
                "Traiter l'animal sans le logement, ou le logement sans l'animal.",
                "Remettre du produit après trois jours parce qu'on voit encore des puces. Elles viennent des cocons. Laissez passer les deux semaines et gardez l'aspirateur sorti.",
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: "Est-ce que les puces vivent sur les humains?",
          answer: "Non. Elles nous piquent et repartent. Les adultes s'installent dans le pelage d'un chat, d'un chien ou d'un animal sauvage, et les œufs tombent là où il dort. Une bestiole qui reste accrochée à votre peau est peut-être une [tique](pest/ticks).",
        },
        {
          question: 'Combien de temps faut-il pour se débarrasser des puces?',
          answer: "On ne peut pas promettre de date. Les cocons présents avant le traitement continuent de s'ouvrir pendant environ deux semaines, parfois un peu plus. Si vous voyez encore des puces quatre semaines plus tard, rappelez-nous.",
        },
        {
          question: 'Combien coûte un traitement contre les puces à Montréal?',
          answer: "Chez nous, à partir de 120 $ pour un logement, taxes incluses. Une infestation plus grave coûte plus cher. Le détail est sur la page des [prix](prices), et la soumission est gratuite.",
        },
        {
          question: 'Faut-il sortir de la maison pendant le traitement?',
          answer: "Oui. Au Québec, les personnes et les animaux doivent être à l'extérieur pendant l'application d'un pesticide. Le technicien vous dit quand vous pouvez rentrer.",
        },
        {
          question: "Est-ce que l'aspirateur suffit?",
          answer: "Pour quelques puces repérées tôt sur un animal déjà traité, parfois. L'aspirateur enlève des œufs, des larves et des adultes, et ses vibrations font ouvrir les cocons. Si vous vous faites encore piquer après deux semaines d'aspirateur quotidien, il faut traiter.",
        },
        {
          question: 'Qui paie, le propriétaire ou le locataire?',
          answer: "Le propriétaire est responsable par défaut. S'il prouve que les puces sont arrivées avec votre animal, il peut vous demander de payer. Avisez-le par écrit dès que vous voyez des puces et gardez une copie du message.",
        },
      ],
    },
    en: {
      title: 'Flea exterminator in Montreal, from $120',
      description: 'Fleas at home, with or without a pet: how to recognize them, what to do today and how we treat them. From $120, taxes included. Call 514 582-4400.',
      heading: 'Fleas in your home: how to get rid of them',
      summary: 'Fleas are small jumping insects that mostly bite ankles and lower legs. The bites itch and some people have an allergic reaction. Vacuum every day, wash bedding in hot water, and have a vet treat your pet at the same time as the home.',
      imageAlt: "Dark brown flea with a narrow body biting a person's skin",
      imageCaption: 'A flea is 1 to 4 mm long. Its narrow body slips easily between hairs.',
      facts: [
        { label: 'Size', value: '1 to 4 mm' },
        { label: 'Colour', value: 'Dark brown to reddish-brown' },
        { label: 'Jump', value: '20 cm high, 41 cm long' },
        { label: 'Peak season', value: 'Early August to early October' },
      ],
      signs: [
        { title: 'Bites around the ankles', text: 'Small, hard red bumps with a dot in the middle. They often come in clusters or lines.' },
        { title: 'A pet that keeps scratching', text: 'Look around the ears, on the shoulders and at the base of the tail.' },
        { title: '"Pepper" in the fur', text: 'The black specks are flea droppings, made of digested blood. A flea comb brings them out.' },
        { title: 'A brown speck that jumps', text: 'It springs off the carpet or a cushion when you come close.' },
        { title: 'The white sock test', text: 'Walk in white socks where your pet sleeps. If there are fleas, they hop on and you can see them.' },
      ],
      actNow: [
        'Vacuum carpets, under furniture, between cushions and along baseboards. Seal the vacuum bag in a garbage bag and take it outside.',
        "Wash your pet's bedding and your own in hot, soapy water. Lift blankets by all four corners so you don't scatter eggs on the way to the washer.",
        'Go over your pet with a flea comb, mostly at the neck and tail. Drown the fleas in hot, soapy water.',
        'Call your vet for a product that suits the species, age and weight of your pet. Anything that contains permethrin must never go on a cat.',
        'If you rent, write to your landlord before you pay for anything. Our guide explains [who pays the exterminator](guide/who-pays-exterminator).',
      ],
      treatment: [
        'Treating an apartment starts at $120, taxes included. The inspection and the quote are free. We start where your pet sleeps, then check carpets, upholstered furniture and baseboards, because that is where the eggs fall.',
        'We then apply an insecticide registered by Health Canada, following its label. People and pets have to be out during the application, and the technician tells you what time to come back. No product gets through the cocoon, so expect to see new fleas for about two weeks while the last ones hatch. Keep vacuuming. It makes them come out sooner.',
        'We do not treat animals. Book the vet for the same day, or close to it. A dog that comes home with its fleas will drop eggs in the carpet that same evening.',
        {
          list: [
            'Before we arrive, vacuum everywhere, including under beds and sofas.',
            'Pick up whatever is on the floor, under the beds and at the bottom of closets.',
            "Wash your pet's bedding, or throw it out if it is badly infested.",
            'Plan somewhere to go with your pets during the application.',
          ],
        },
      ],
      identification: [
        'A flea has no wings, and its body is flat from side to side, as if someone had pinched it. If you see tiny grey things jumping in the basement or in the soil of a houseplant and nobody is getting bitten, they are more likely springtails, which live in damp places.',
        'The mark on your skin is not enough to name the insect. It does tell you where to look.',
        {
          table: {
            caption: 'Flea bites, bed bug bites and mosquito bites',
            head: ['Clue', 'Flea', 'Bed bug', 'Mosquito'],
            rows: [
              ['Look', 'Small, hard red bump with a dot in the middle', 'Itchy bump, in a cluster or a line', 'Swollen bump, often on its own'],
              ['Where', 'Ankles and lower legs', 'Face, neck, arms, legs, chest', 'Skin that clothing does not cover'],
              ['When', 'Day or night', 'At night. The mark can take up to 14 days to show', 'May to September, mostly in the evening'],
              ['Check for', "Black specks in your pet's fur", 'Black spots in the mattress seams', 'Standing water and torn screens'],
            ],
          },
        },
        'If you wake up with bites and your pet is clean, read our guide to [bed bug bites](guide/bed-bug-bites).',
      ],
      lifecycle: [
        { title: 'Egg', text: 'A female lays 20 to 50 eggs a day on your pet. They slide off the fur into the carpet and hatch in 2 to 5 days.' },
        { title: 'Larva', text: 'For 8 to 15 days it lives deep in the fibres, away from light. It eats the dried blood that adults leave behind and bites nobody.' },
        { title: 'Cocoon', text: 'In a cool room a flea can stay inside for up to 12 months. Warmth and vibration tell it that a host has arrived.' },
        { title: 'Adult', text: 'It lives 30 to 40 days on the animal. At room temperature the whole cycle can take as little as 18 days.' },
      ],
      hidingPlaces: [
        "Your pet's bed, cushion or favourite armchair",
        'Deep in carpets, mostly under furniture',
        'Sofa creases and the underside of cushions',
        'Floor cracks and the bottom edge of baseboards',
        'An attic, chimney or crawl space where a wild animal has nested',
        'Outside, the doghouse and the shady spots where your pet lies down',
      ],
      health: [
        'A flea bite can itch for several weeks. Some people are allergic to flea saliva and break out in a rash. Cats and dogs can be allergic too, and may lose fur from scratching. A heavy infestation can even make them anemic.',
        'A pet that swallows a flea while grooming can pick up a tapeworm. It happens to children too, once in a while.',
        'Call Info-Santé 811 if a bite gets infected or the reaction is strong. If your pet is weak or losing fur, see the vet.',
      ],
      prevention: [
        { title: 'Protect your pet in season', text: 'Ask the vet for a preventive product before August, when flea numbers climb.' },
        { title: 'Wash the pet bed', text: 'Health Canada suggests washing pet and family bedding in hot, soapy water every two to three weeks.' },
        { title: 'Be careful with used rugs', text: 'A second-hand carpet or sofa can hold eggs and cocoons. Clean it thoroughly before you bring it in.' },
        { title: 'Keep wildlife away', text: 'Raccoons, squirrels and stray cats carry fleas. Do not leave food outside, and get holes in the soffit repaired.' },
        { title: 'Open up the yard', text: 'Mow, rake and trim low branches where your pet lies down. Larvae do poorly in full sun.' },
      ],
      extraSections: [
        {
          heading: 'Fleas in a home without pets',
          blocks: [
            'This often happens after a move. The people before you had a cat or a dog, and the adult fleas left with it. The cocoons stayed behind in the carpet. A flea can wait for months in an empty apartment, then come out when it feels your footsteps and your warmth.',
            'The other common cause is a wild animal. A raccoon or squirrel that nested in the attic, in the chimney or under the house leaves fleas there. The animal has to be out and its entry closed before anyone treats, or the problem starts again.',
            'Cat fleas will bite you, but they need a cat, a dog or a wild animal to reproduce. Without one, the infestation eventually dies out. Cocoons can still open for months, and few people want to wait that long.',
          ],
        },
        {
          heading: 'What wastes your time',
          blocks: [
            {
              list: [
                'Bug bombs. They are banned inside dwellings in Quebec, and the product goes up into the air without reaching the base of the carpet.',
                "Ultrasonic devices, herbal collars, brewer's yeast and vitamin B1. According to the University of California, none of them keeps fleas away.",
                'Treating the pet and skipping the home, or the reverse.',
                'Spraying again after three days because you still see fleas. Those are coming out of cocoons. Give it the two weeks and keep the vacuum handy.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Can fleas live on humans?',
          answer: 'No. They bite us and leave. Adults settle in the fur of a cat, a dog or a wild animal, and the eggs fall wherever it sleeps. Something that stays attached to your skin may be a [tick](pest/ticks).',
        },
        {
          question: 'How long does it take to get rid of fleas?',
          answer: 'We cannot promise a date. Cocoons that were there before the treatment keep opening for about two weeks, sometimes a bit longer. If you still see fleas four weeks later, call us back.',
        },
        {
          question: 'How much does flea treatment cost in Montreal?',
          answer: 'With us, from $120 for an apartment, taxes included. A heavier infestation costs more. The details are on our [prices](prices) page, and the quote is free.',
        },
        {
          question: 'Do I have to leave during the treatment?',
          answer: 'Yes. In Quebec, people and pets must be out while a pesticide is applied. The technician tells you when you can go back in.',
        },
        {
          question: 'Is vacuuming enough?',
          answer: 'Sometimes, if you caught a few fleas early on a pet that has already been treated. Vacuuming removes eggs, larvae and adults, and the vibration makes cocoons open. If you are still getting bitten after two weeks of daily vacuuming, the home needs treatment.',
        },
        {
          question: 'Who pays, the landlord or the tenant?',
          answer: 'The landlord is responsible by default. If they prove the fleas came in with your pet, they can ask you to pay. Tell them in writing as soon as you see fleas, and keep a copy.',
        },
      ],
    },
  },
};

export default fleas;
