import type { Pest } from '../types';

const hornets: Pest = {
  updated: '2026-12-24',
  related: ['pest/wasps', 'guide/wasp-nest', 'guide/pest-calendar', 'contact'],
  sources: [
    { label: 'Gouvernement du Québec, frelons, guêpes et abeilles', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles' },
    { label: 'Penn State Extension, baldfaced hornet', url: 'https://extension.psu.edu/baldfaced-hornet' },
    { label: 'Penn State Extension, European hornet', url: 'https://extension.psu.edu/european-hornet' },
    { label: "L'Encyclopédie canadienne, frelon", url: 'https://www.thecanadianencyclopedia.ca/fr/article/hornet' },
    { label: 'Santé Canada, guêpes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/guepes.html' },
    { label: 'CAA-Québec, la guêpe', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-guepe' },
  ],
  text: {
    fr: {
      title: 'Frelons à Montréal : à qui est ce gros nid gris?',
      description: "Le gros nid gris dans l'arbre appartient d'habitude à la guêpe à taches blanches, pas à un frelon. Quand le laisser et quand appeler : 514 582-4400.",
      heading: 'Frelon ou guêpe à taches blanches?',
      summary: "Le gros nid de papier gris dans un arbre ou sous un toit est le plus souvent celui de la guêpe à taches blanches. Le seul vrai frelon du Québec vit dans l'ouest de la province. Laissez le nid s'il est loin des gens et appelez-nous s'il est à moins de 3 m d'une porte.",
      imageAlt: 'Guêpe à taches blanches, noire et blanche, vue de près',
      imageCaption: "La guêpe à taches blanches est noire avec des marques blanches sur la face et le bout de l'abdomen. En anglais on l'appelle « bald-faced hornet ».",
      facts: [
        { label: 'Taille', value: 'De 13 à 20 mm' },
        { label: 'Couleur', value: 'Noire et blanche' },
        { label: 'Colonie', value: 'De 100 à 400 ouvrières' },
        { label: 'Fin de la colonie', value: 'Aux premières fortes gelées' },
      ],
      signs: [
        {
          title: 'Un gros nid gris fermé',
          text: "Il ressemble à un ballon de papier mâché, avec une ouverture vers le bas. Il peut atteindre 60 cm de haut et 45 cm de large.",
        },
        {
          title: 'Des insectes noirs à face blanche',
          text: "S'ils n'ont aucune rayure jaune, ce sont probablement des guêpes à taches blanches.",
        },
        {
          title: 'Un va-et-vient dans une haie',
          text: "Le nid est souvent caché dans un arbuste, à un mètre du sol ou plus. Regardez avant de sortir le taille-haie.",
        },
        {
          title: 'Un nid qui apparaît à la chute des feuilles',
          text: "Il était là tout l'été. Après les fortes gelées, il est vide et ne présente plus de danger.",
        },
        {
          title: 'Un très gros insecte roux et jaune',
          text: 'Le frelon européen peut atteindre 25 mm, et la reine 35 mm. Il vole aussi la nuit et vient aux lumières. Prenez une photo, car ce serait inhabituel à Montréal.',
        },
      ],
      actNow: [
        'Gardez au moins 3 m entre le nid et tout le monde, animaux compris.',
        "Remettez à plus tard la tonte, la taille de la haie et la peinture de ce côté de la maison.",
        "Prenez une photo au zoom qui montre le nid, l'insecte et la distance jusqu'à la porte.",
        "Ne lancez rien et ne secouez pas la branche. Un nid dérangé peut rester agité pendant plusieurs jours.",
        '[Envoyez-nous la photo](contact) si le nid est proche d\'une entrée, bas sous un toit, ou si quelqu\'un est allergique.',
      ],
      treatment: [
        "Une photo nous dit déjà si le nid est actif, à quelle hauteur il est et par où l'approcher. S'il est haut dans un arbre et loin de tout, on vous dira peut-être de le laisser jusqu'à l'hiver.",
        "Sinon, on traite par l'ouverture du nid. Un produit appliqué sur la paroi seulement laisse la colonie en vie et la met en colère. On utilise un produit homologué par Santé Canada, selon l'étiquette, puis on enlève le nid s'il est accessible.",
        'Pour préparer la visite :',
        {
          list: [
            'Fermez les fenêtres qui donnent sur le nid.',
            "Avertissez les voisins si le nid est près de la clôture.",
            "Personne ne reste sur place pendant l'application, ni les animaux. On vous donne l'heure du retour.",
            "Dites-nous si vous avez déjà vaporisé ou frappé le nid.",
          ],
        },
        "Le prix est donné au téléphone, parce qu'il dépend de la hauteur et de l'accès. L'inspection et la soumission sont gratuites. Après le traitement, attendez de ne plus voir d'insectes avant de reprendre la tonte ou la taille.",
      ],
      identification: [
        "En français, on appelle souvent « frelon » toute grosse guêpe. La guêpe à taches blanches est pourtant de la même famille que les guêpes jaunes. L'anglais entretient la confusion avec le nom « bald-faced hornet ».",
        {
          table: {
            caption: 'Guêpe à taches blanches, frelon européen ou guêpe jaune',
            head: ['Indice', 'Guêpe à taches blanches', 'Frelon européen', 'Guêpe jaune'],
            rows: [
              ['Couleur', 'Noire et blanche', "Tête rousse et jaune, arrière surtout jaune", 'Jaune et noire'],
              ['Taille', 'De 13 à 20 mm', "Jusqu'à 25 mm, reine jusqu'à 35 mm", 'Bien plus petite que le frelon'],
              ['Nid', 'Gris, fermé, suspendu', 'Dans un arbre creux, une grange ou un grenier', 'Dans le sol ou une cavité'],
              ['Au Québec', 'Espèce indigène au Canada', "Ouest de la province", 'Courante en ville'],
              ['Vrai frelon?', 'Non', 'Oui, le seul au Québec', 'Non'],
            ],
          },
        },
        "Si l'insecte est jaune et noir et sort d'un trou dans la pelouse ou la brique, passez à la page sur les [guêpes](pest/wasps).",
      ],
      lifecycle: [
        {
          title: 'La reine fondatrice',
          text: 'Au printemps, elle sort de sa cachette et construit seule les premières cellules du nid.',
        },
        {
          title: "Le nid d'été",
          text: "Les ouvrières ajoutent des couches de papier pendant tout l'été. Elles le fabriquent avec du bois mâché.",
        },
        {
          title: 'Les premières gelées',
          text: 'La colonie meurt un peu avant ou un peu après la première forte gelée.',
        },
        {
          title: "Les reines d'hiver",
          text: "Seules les nouvelles reines survivent. Elles se cachent dans un arbre creux, sous l'écorce, dans un tas de pierres ou parfois dans un mur ou un grenier.",
        },
      ],
      hidingPlaces: [
        "Dans un arbre, parfois à 18 m de haut ou plus",
        'Dans une haie ou un arbuste, à un mètre du sol ou plus',
        "Sous un avant-toit ou dans un autre coin abrité de la maison",
        "Frelon européen, dans l'ouest du Québec : arbre creux, grange ou grenier",
      ],
      health: [
        "Une piqûre fait mal, comme celle d'une autre guêpe. Celle du frelon européen se compare à celle d'une abeille, selon l'université Penn State. Ces insectes défendent leur nid quand on le dérange et s'occupent peu de vous le reste du temps.",
        "Le danger vient des allergies et des piqûres multiples. Consultez tout de suite en cas d'enflure inhabituelle, d'étourdissements ou de difficulté à respirer, et composez le 911 si la personne respire mal.",
      ],
      prevention: [
        {
          title: 'Inspectez les arbustes avant de tailler',
          text: "Regardez une minute de loin. Si des insectes entrent et sortent toujours au même endroit, rangez les outils.",
        },
        {
          title: "Enlevez le nid vide l'hiver",
          text: "Il ne ressert généralement pas, mais une autre reine peut choisir le même coin au printemps.",
        },
        {
          title: 'Fermez les fentes de la maison',
          text: "Calfeutrez le revêtement, les fenêtres et le tour des tuyaux en hiver pour garder les reines dehors.",
        },
        {
          title: 'Ne comptez pas sur un faux nid',
          text: "CAA-Québec dit que leur effet est incertain. Au mieux, ils pourraient décourager une reine au début du printemps.",
        },
      ],
      extraSections: [
        {
          heading: 'Laisser le nid ou appeler?',
          blocks: [
            "Cette guêpe chasse d'autres insectes et visite les fleurs. L'université Penn State conseille d'ignorer le nid, sauf dans les cas suivants :",
            {
              list: [
                "il est à environ 3 m ou moins d'une entrée;",
                'il est bas, sous un avant-toit;',
                'il est dans un arbuste au bord d\'une pelouse que vous tondez;',
                "une personne allergique vit ou travaille à côté.",
              ],
            },
            "S'il ne répond à aucun de ces cas, attendez les fortes gelées. Notre guide [nid de guêpes, que faire](guide/wasp-nest) vous aide à décider.",
          ],
        },
        {
          heading: 'Le frelon asiatique et le frelon géant',
          blocks: [
            "Le gouvernement du Québec dit que ni l'un ni l'autre ne vit ici. Le frelon géant du nord a été détecté en Colombie-Britannique. Le frelon à pattes jaunes, aussi appelé « frelon asiatique », se trouve en Asie et en Europe.",
            "Si vous pensez en avoir vu un, prenez une photo et appelez le ministère de l'Agriculture au 1 844 264-6289. La page du [gouvernement du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles) montre des photos pour comparer.",
          ],
        },
      ],
      faqs: [
        {
          question: "Est-ce qu'il y a des frelons à Montréal?",
          answer: "Pas de vrais frelons à notre connaissance. Le frelon européen vit dans l'ouest du Québec et en Ontario. À Montréal, ce qu'on appelle frelon est le plus souvent une guêpe à taches blanches.",
        },
        {
          question: 'Quelle est la différence entre une guêpe et un frelon?',
          answer: "Un frelon est une grosse guêpe du genre Vespa. Une seule espèce vit au Québec, le frelon européen, roux et jaune, qui mesure jusqu'à 35 mm pour la reine. Le nom ne change rien à la prudence à garder près du nid.",
        },
        {
          question: 'Les frelons sont-ils plus dangereux que les guêpes?',
          answer: "Rien dans nos sources ne le montre pour les espèces d'ici. La piqûre du frelon européen fait à peu près aussi mal que celle d'une abeille. Le risque vient surtout d'une allergie ou d'un grand nombre de piqûres.",
        },
        {
          question: "Puis-je enlever moi-même le nid gris en hiver?",
          answer: "Oui, après plusieurs fortes gelées, si vous pouvez l'atteindre sans risquer une chute. Les guêpes trouvées dedans en hiver sont mortes. Pour un nid haut perché, laissez-le tomber tout seul.",
        },
        {
          question: "Combien coûte l'enlèvement d'un gros nid gris?",
          answer: "On donne le prix au téléphone ou sur photo, selon la hauteur et l'accès. La soumission est gratuite. Pour les autres guêpes, le prix de départ est sur la page des [prix](prices).",
        },
      ],
    },
    en: {
      title: 'Bald-Faced Hornet Nest in Montreal: What to Do',
      description: 'The big grey nest in the tree usually belongs to bald-faced hornets, which are wasps. When you can leave it and when to call us: 514 582-4400.',
      heading: 'Hornets in Montreal: that big grey nest',
      summary: 'A big grey paper nest in a tree or under a roof usually belongs to the bald-faced hornet, which is a wasp despite its name. The only true hornet in Quebec lives in the west of the province. Leave the nest if it is far from people, and call us if it is within 3 m of a door.',
      imageAlt: 'Close-up of a black and white bald-faced hornet',
      imageCaption: 'The bald-faced hornet is black with white marks on its face and the tip of its abdomen. In French it is called "guêpe à taches blanches".',
      facts: [
        { label: 'Size', value: '13 to 20 mm' },
        { label: 'Colour', value: 'Black and white' },
        { label: 'Colony', value: '100 to 400 workers' },
        { label: 'Colony dies', value: 'Around the first hard frosts' },
      ],
      signs: [
        {
          title: 'A large, closed grey nest',
          text: 'It looks like a papier-mâché ball with an opening near the bottom. It can reach 60 cm high and 45 cm wide.',
        },
        {
          title: 'Black insects with a white face',
          text: 'If they have no yellow stripes at all, they are probably bald-faced hornets.',
        },
        {
          title: 'Traffic in a hedge',
          text: 'The nest is often hidden in a shrub, a metre or more off the ground. Look before you bring out the trimmer.',
        },
        {
          title: 'A nest that shows up when the leaves fall',
          text: 'It was there all summer. After the hard frosts it is empty and no longer a danger.',
        },
        {
          title: 'A very large reddish and yellow insect',
          text: 'European hornet workers reach 25 mm and queens 35 mm. They also fly at night and come to lights. Take a photo, because one in Montreal would be unusual.',
        },
      ],
      actNow: [
        'Keep everyone at least 3 m from the nest, pets included.',
        'Put off mowing, hedge trimming and painting on that side of the house.',
        'Zoom in and take a photo that shows the nest, the insect and how far it is from the door.',
        'Do not throw anything or shake the branch. A disturbed nest can stay on edge for several days.',
        '[Send us the photo](contact) if the nest is close to an entrance or low under a roof, or if someone is allergic.',
      ],
      treatment: [
        'A photo already tells us if the nest is active, how high it is and how to get to it. If it is high in a tree and far from everything, we may tell you to leave it until winter.',
        'If it has to go, we treat it through the opening. Product on the outer shell alone leaves the colony alive and angry. We use a product registered by Health Canada, following the label, and then take the nest down if it can be reached.',
        'To get ready for the visit:',
        {
          list: [
            'Close the windows that face the nest.',
            'Warn the neighbours if the nest is near the fence.',
            'Nobody stays on site during the application, and neither do pets. We give you a time to return.',
            'Tell us if you have already sprayed or hit the nest.',
          ],
        },
        'We give the price by phone, because it depends on the height and the access. The inspection and the quote are free. After treatment, wait until you see no more insects before you mow or trim again.',
      ],
      identification: [
        'People call almost any big wasp a hornet, and the name "bald-faced hornet" does not help. It belongs to the same group as yellowjackets. The French name, "guêpe à taches blanches", means white-spotted wasp.',
        {
          table: {
            caption: 'Bald-faced hornet, European hornet or yellowjacket',
            head: ['Clue', 'Bald-faced hornet', 'European hornet', 'Yellowjacket'],
            rows: [
              ['Colour', 'Black and white', 'Red and yellow head, rear mostly yellow', 'Yellow and black'],
              ['Size', '13 to 20 mm', 'Up to 25 mm, queens up to 35 mm', 'Much smaller than a European hornet'],
              ['Nest', 'Grey, closed, hanging', 'In a hollow tree, a barn or an attic', 'In the ground or a cavity'],
              ['In Quebec', 'Native to Canada', 'West of the province', 'Common in the city'],
              ['True hornet?', 'No', 'Yes, the only one in Quebec', 'No'],
            ],
          },
        },
        'If the insect is yellow and black and comes out of a hole in the lawn or the brick, go to our page on [wasps](pest/wasps).',
      ],
      lifecycle: [
        {
          title: 'The founding queen',
          text: 'In spring she leaves her shelter and builds the first cells of the nest alone.',
        },
        {
          title: 'The summer nest',
          text: 'Workers add layers of paper all summer. They make it from chewed wood.',
        },
        {
          title: 'The first frosts',
          text: 'The colony dies shortly before or after the first hard frost.',
        },
        {
          title: 'The winter queens',
          text: 'Only new queens survive. They hide in a hollow tree, under bark, in a rock pile or sometimes in a wall or an attic.',
        },
      ],
      hidingPlaces: [
        'In a tree, sometimes 18 m up or higher',
        'In a hedge or shrub, a metre or more off the ground',
        'Under an eave or in another sheltered corner of the house',
        'European hornet, in western Quebec: hollow tree, barn or attic',
      ],
      health: [
        'The sting hurts, like that of any wasp. Penn State University compares a European hornet sting to one from a honey bee. These insects defend the nest when it is disturbed and mostly ignore you the rest of the time.',
        'The danger comes from allergies and multiple stings. Get medical help right away for unusual swelling, dizziness or trouble breathing, and call 911 if the person is struggling to breathe.',
      ],
      prevention: [
        {
          title: 'Check shrubs before trimming',
          text: 'Watch from a distance for a minute. If insects keep going in and out at the same spot, put the tools away.',
        },
        {
          title: 'Take down the empty nest in winter',
          text: 'It is generally not used again, but another queen may pick the same corner in spring.',
        },
        {
          title: 'Close gaps in the house',
          text: 'Caulk siding, windows and the area around pipes in winter to keep queens out.',
        },
        {
          title: 'Do not count on a decoy nest',
          text: 'CAA-Québec says it is uncertain that they work. At most, they might put off a queen in early spring.',
        },
      ],
      extraSections: [
        {
          heading: 'Leave the nest or call?',
          blocks: [
            'This wasp hunts other insects and visits flowers. Penn State University suggests ignoring the nest, except in these cases:',
            {
              list: [
                'it is within about 3 m of an entrance;',
                'it is low, under an eave;',
                'it is in a shrub beside a lawn you mow;',
                'someone with an allergy lives or works next to it.',
              ],
            },
            'If none of these apply, wait for the hard frosts. Our guide on [what to do about a wasp nest](guide/wasp-nest) can help you decide.',
          ],
        },
        {
          heading: 'The Asian hornet and the giant hornet',
          blocks: [
            'The Quebec government says neither one lives here. The northern giant hornet was detected in British Columbia. The yellow-legged hornet, also called the "Asian hornet", is found in Asia and Europe.',
            'If you think you saw one, take a photo and call the agriculture ministry at 1 844 264-6289. The [Quebec government page](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles) (in French) has pictures to compare.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are there hornets in Montreal?',
          answer: 'No true hornets that we know of. The European hornet lives in western Quebec and in Ontario. In Montreal, what people call a hornet is usually a bald-faced hornet, which is a wasp.',
        },
        {
          question: 'What is the difference between a wasp and a hornet?',
          answer: 'A hornet is a large wasp of the genus Vespa. Quebec has one species, the European hornet, which is reddish and yellow with queens up to 35 mm long. The name changes nothing about how careful to be near the nest.',
        },
        {
          question: 'Are hornets more dangerous than wasps?',
          answer: 'Nothing in our sources shows that for the species found here. A European hornet sting hurts about as much as a honey bee sting. The risk comes mostly from an allergy or a large number of stings.',
        },
        {
          question: 'Can I take down the grey nest myself in winter?',
          answer: 'Yes, after several hard frosts, if you can reach it without risking a fall. Wasps found inside in winter are dead. If the nest is high up, let it come down by itself.',
        },
        {
          question: 'How much does it cost to remove a big grey nest?',
          answer: 'We price it by phone or from a photo, based on height and access. The quote is free. For other wasps, the starting price is on our [prices](prices) page.',
        },
      ],
    },
  },
};

export default hornets;
