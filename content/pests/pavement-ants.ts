import type { Pest } from '../types';

const pavementAnts: Pest = {
  updated: '2026-12-25',
  related: ['guide/get-rid-of-ants', 'pest/carpenter-ants', 'pest/pharaoh-ants', 'guide/flying-ants', 'guide/red-ants'],
  sources: [
    { label: 'Penn State Extension, pavement ant', url: 'https://extension.psu.edu/pavement-ant' },
    { label: 'Santé Canada, fourmis', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html' },
    { label: "Ville de Montréal, permis commercial pour l'utilisation de pesticides", url: 'https://montreal.ca/obtenir-un-permis-commercial-pour-lutilisation-de-pesticides' },
    { label: 'Ville de Montréal, utilisation des pesticides', url: 'https://montreal.ca/sujets/utilisation-des-pesticides' },
    { label: "Ville de Montréal, règlement 21-041 sur la vente et l'utilisation des pesticides", url: 'https://montreal.ca/reglements-municipaux/recherche/61576d182f8ac90011ca58b5' },
    { label: 'NC State Extension, pavement ant', url: 'https://content.ces.ncsu.edu/pavement-ant' },
    { label: 'Washington State University, pavement ants', url: 'https://pestsense.cahnrs.wsu.edu/fact-sheet/pavement-ants/' },
  ],
  text: {
    fr: {
      title: 'Fourmi de pavé : petits tas de sable et quoi faire',
      description: "Du sable entre les pavés ou au sous-sol trahit la fourmi de pavé. Quand la laisser tranquille, quand poser un appât et ce que Montréal permet dehors.",
      heading: 'Fourmis de pavé dans la cour ou la maison',
      summary: "La fourmi de pavé est brun foncé ou noire et mesure de 2,5 à 4 mm. Elle niche sous les dalles et laisse de petits tas de sable. Dehors, vous pouvez la laisser tranquille. Si elle entre, posez un appât près de la fissure et laissez-le au moins deux semaines.",
      imageCaption: 'La fourmi de pavé mesure de 2,5 à 4 mm.',
      facts: [
        { label: 'Taille', value: '2,5 à 4 mm' },
        { label: 'Indice', value: "Sable fin près d'une fissure" },
        { label: 'Dégâts au bois', value: 'Aucun' },
        { label: "Durée d'un appât", value: 'Au moins 2 semaines' },
      ],
      signs: [
        {
          title: 'Des tas de sable entre les pavés',
          text: "Quand il fait chaud, les fourmis sortent la terre du nid par les joints et les fissures du trottoir. Un petit tas se forme autour du trou.",
        },
        {
          title: 'Du sable sur le plancher du sous-sol',
          text: "Il apparaît le long d'une fissure de la dalle ou en haut du mur de fondation. Vous le balayez et il revient au même endroit.",
        },
        {
          title: 'De petites fourmis foncées dans la cuisine',
          text: "Elles ramassent à peu près tout ce qui tombe : sucre, gras, miettes, insectes morts.",
        },
        {
          title: "Des fourmis ailées près d'une fissure",
          text: "Elles sont environ deux fois plus longues que les autres. L'essaimage a surtout lieu au printemps, mais un bâtiment chauffé peut en voir en février.",
        },
      ],
      actNow: [
        "Balayez le sable et revenez voir le lendemain. S'il y en a de nouveau, vous avez trouvé l'entrée.",
        "Posez un appât à fourmis homologué près de la fissure, hors de portée des enfants et des animaux. Deux sortes en même temps donnent de meilleurs résultats, selon Santé Canada.",
        "Ne vaporisez rien autour. L'aérosol empêche l'appât de faire son travail.",
        'Ramassez les miettes, videz la poubelle et mettez les aliments sucrés ou gras dans des contenants fermés.',
        "Remplacez l'appât quand il est vide et tenez bon au moins deux semaines.",
      ],
      treatment: [
        "Quelques tas de sable au fond de la cour ne demandent pas d'exterminateur. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html) recommande de tolérer les fourmis autant que possible, parce qu'elles abîment peu le jardin et mangent d'autres insectes.",
        "Appelez si les fourmis entrent encore après deux ou trois semaines d'appât, si le sable revient au sous-sol ou si des fourmis ailées sortent du plancher. On identifie l'espèce, on suit la file jusqu'à la fissure et on place un appât homologué par Santé Canada. Les ouvrières le rapportent au nid, même quand il est sous la dalle.",
        "Si on doit appliquer un autre pesticide à l'intérieur, tout le monde sort, animaux compris, et le technicien vous dit quand rentrer. Avant la visite, dégagez les murs du sous-sol et laissez le sable en place, parce qu'il nous montre où chercher.",
      ],
      identification: [
        "Santé Canada l'appelle aussi fourmi des trottoirs. Mesurez-en une avec une règle. À la loupe, on voit aussi de fines lignes parallèles sur la tête, et deux petites bosses entre le thorax et l'abdomen.",
        {
          table: {
            caption: 'Fourmi de pavé, charpentière ou pharaon',
            head: ['Indice', 'De pavé', 'Charpentière', 'Pharaon'],
            rows: [
              ['Taille', '2,5 à 4 mm', '6 à 16 mm', '1,5 à 2 mm'],
              ['Couleur', 'Brun foncé à noire', 'Noire, parfois en partie rougeâtre', 'Jaune à rougeâtre'],
              ["Ce qu'on remarque", 'Petits tas de sable', 'Petits tas de sciure', "Files près des tuyaux d'eau chaude"],
              ['Nid', 'Sous une dalle, un trottoir ou une grosse pierre', 'Dans du bois humide', 'Dans les murs et les objets, au chaud'],
              ['Par où commencer', 'Un appât près de la fissure', '[Chercher le nid](guide/get-rid-of-carpenter-ants)', "[Avertir l'immeuble](pest/pharaoh-ants), ne rien vaporiser"],
            ],
          },
        },
        "D'autres fourmis nichent aussi sous les pavés. L'[Entomofaune du Québec](https://entomofaune.qc.ca/entomofaune/fourmis/Fourmis-Publications/FourmisnuisiblesQuebecv2.pdf) nomme entre autres une petite noire, Formica glacialis, fréquente dans les gazons. Tant qu'elles restent dehors, vous n'avez pas à savoir laquelle c'est.",
      ],
      lifecycle: [
        { title: 'Reine', text: "Après le vol, elle perd ses ailes, s'enfonce dans le sol et commence à pondre." },
        { title: 'Ouvrières', text: "Il leur faut de deux à trois mois pour devenir adultes. Seules celles qui sortent chercher à manger se montrent." },
        { title: 'Colonie', text: 'Elle compte souvent plus de 10 000 ouvrières.' },
        { title: 'Territoire', text: "Chaque colonie défend une zone d'environ 6 m de large contre ses voisines." },
      ],
      hidingPlaces: [
        'Joints entre les pavés et les dalles du patio',
        "Dessous du trottoir ou de l'asphalte",
        'Dalle du sous-sol ou du garage',
        'Fissures de la fondation',
        'Grosses pierres et murets',
        'Bois pourri au sol',
      ],
      health: [
        "La fourmi de pavé a un dard, mais elle s'en prend rarement aux gens, selon l'[Université d'État de Washington](https://pestsense.cahnrs.wsu.edu/fact-sheet/pavement-ants/). Une fourmi rougeâtre qui pique dès qu'on dérange le nid est probablement une autre espèce, décrite dans le guide sur les [fourmis rouges](guide/red-ants).",
        "Un appât reste un pesticide. Si un enfant en avale, appelez le Centre antipoison du Québec au 1 800 463-5060.",
      ],
      prevention: [
        { title: 'Réparez les fissures', text: "Fermez celles de la fondation et des murs extérieurs. Attendez que l'appât ait agi, sinon les fourmis sortiront ailleurs." },
        { title: 'Balayez souvent', text: "Passez le balai sous la table et autour du bol du chien, où les miettes s'accumulent." },
        { title: 'Éloignez le composteur', text: 'Santé Canada conseille de le garder à une bonne distance de la maison.' },
        { title: 'Dérangez le nid collé au mur', text: "Inondez-le plusieurs fois avec le boyau d'arrosage. La colonie peut s'installer plus loin." },
      ],
      extraSections: [
        {
          heading: "Fourmis dans l'entrée : agir ou les laisser",
          blocks: [
            {
              table: {
                caption: "Quoi faire selon l'endroit",
                head: ['Où vous les voyez', 'Quoi faire'],
                rows: [
                  ['Au fond de la cour', 'Rien'],
                  ["Entre les pavés de l'allée, loin de la maison", "Rien, ou le boyau d'arrosage si le sable vous dérange"],
                  ['Au pied de la fondation, aucune à l\'intérieur', "Boyau d'arrosage à répétition, puis réparez les fissures"],
                  ['Au pied de la fondation et dans la maison', "Appât à l'intérieur d'abord, fissures ensuite"],
                  ['Au sous-sol, avec du sable', 'Appât près de la fissure'],
                  ["Ailées, à l'intérieur, en hiver", 'Le nid est probablement sous le bâtiment, appelez'],
                ],
              },
            },
            "L'eau bouillante réduit la colonie pour un temps, sans la faire disparaître. La marche à suivre complète est dans le guide pour [se débarrasser des fourmis](guide/get-rid-of-ants).",
          ],
        },
        {
          heading: 'Ce que Montréal permet dehors',
          blocks: [
            "Depuis 2022, un [règlement municipal](https://montreal.ca/reglements-municipaux/recherche/61576d182f8ac90011ca58b5) interdit 33 ingrédients de pesticides. Un résident qui l'enfreint risque une amende de 500 $ à 1 000 $. La Ville suggère d'abord des solutions sans pesticide, puis un [biopesticide](https://montreal.ca/sujets/utilisation-des-pesticides) en dernier recours.",
            "Un insecticide domestique, celui qu'on trouve en magasin, reste permis dehors s'il porte un numéro d'homologation de Santé Canada et ne contient aucun des 33 ingrédients. Suivez l'étiquette et attendez une journée sans pluie, sous les 25 °C, sans avertissement de smog, avec un vent de 10 km/h ou moins.",
            "Pour les produits commerciaux, la Ville [énumère les cas](https://montreal.ca/obtenir-un-permis-commercial-pour-lutilisation-de-pesticides) où un exterminateur peut en appliquer dehors. La fourmi charpentière y est, la fourmi de pavé n'y est pas. Si quelqu'un vous propose d'arroser toute l'entrée, demandez le nom du produit et le permis annuel de la Ville.",
          ],
        },
      ],
      faqs: [
        {
          question: "Pourquoi ai-je de petites fourmis au sous-sol en hiver?",
          answer: "Le nid est probablement sous la dalle ou contre la fondation, et les fourmis montent par une fissure pour chercher à manger. Vous pouvez donc poser un appât en janvier comme en juillet.",
        },
        {
          question: 'Pourquoi des centaines de fourmis se battent-elles sur le trottoir?',
          answer: "Ce sont deux colonies voisines qui se disputent leur territoire. NC State décrit ces batailles chez la fourmi de pavé. Elles ne visent pas votre maison et vous n'avez rien à faire.",
        },
        {
          question: 'Est-ce que la fourmi de pavé abîme la maison?',
          answer: "Elle ne creuse pas le bois sain. Le sable que vous trouvez vient du sol, sous la dalle. Si vous voyez plutôt de la sciure et des fourmis de 6 mm ou plus, pensez à la fourmi charpentière.",
        },
        {
          question: 'Combien coûte un exterminateur pour des fourmis de pavé?',
          answer: "Ça dépend du travail à faire, et il n'y en a parfois aucun. L'inspection et la soumission sont gratuites, et on vous dira si un appât acheté en magasin suffit.",
        },
      ],
    },
    en: {
      title: 'Pavement ants: sand piles between pavers, what to do',
      description: 'Small piles of sand between pavers or on the basement floor point to pavement ants. When to leave them, when to use bait and what Montreal allows outside.',
      heading: 'Pavement ants in the yard or the house',
      summary: 'Pavement ants are dark brown or black and 2.5 to 4 mm long. They nest under slabs and leave small piles of sand. Outside, you can leave them alone. If they come in, put bait near the crack and keep it there for at least two weeks.',
      imageCaption: 'Pavement ants are 2.5 to 4 mm long.',
      facts: [
        { label: 'Size', value: '2.5 to 4 mm' },
        { label: 'Clue', value: 'Fine sand near a crack' },
        { label: 'Damage to wood', value: 'None' },
        { label: 'Bait time', value: 'At least 2 weeks' },
      ],
      signs: [
        {
          title: 'Sand piles between the pavers',
          text: 'In warm weather the ants push soil out of the nest through joints and sidewalk cracks. It piles up around the hole.',
        },
        {
          title: 'Sand on the basement floor',
          text: 'It shows up along a crack in the slab or at the top of the foundation wall. You sweep it and it comes back in the same spot.',
        },
        {
          title: 'Small dark ants in the kitchen',
          text: 'They pick up almost anything that falls: sugar, grease, crumbs, dead insects.',
        },
        {
          title: 'Winged ants near a crack',
          text: 'They are about twice as long as the others. Swarming is mostly a spring event, but a heated building can see one in February.',
        },
      ],
      actNow: [
        'Sweep up the sand and look again the next day. If there is more, you have found the way in.',
        'Put a registered ant bait near the crack, out of reach of children and pets. Two kinds at once work better, according to Health Canada.',
        'Do not spray anything around it. Spray stops the bait from doing its job.',
        'Pick up crumbs, empty the garbage and put sweet or greasy food in closed containers.',
        'Replace the bait when it runs out and keep going for at least two weeks.',
      ],
      treatment: [
        'A few sand piles at the back of the yard do not need an exterminator. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/ants.html) recommends tolerating ants as much as possible, because they do little damage in the garden and eat other insects.',
        'Call if ants still come in after two or three weeks of bait, if the sand keeps coming back in the basement or if winged ants come out of the floor. We identify the species, follow the trail to the crack and place a bait registered by Health Canada. The workers carry it back to the nest, even one under the slab.',
        'If we have to apply another pesticide indoors, everyone leaves, pets included, and the technician tells you when to come back. Before the visit, clear the basement walls and leave the sand where it is, because it shows us where to look.',
      ],
      identification: [
        'Measure one against a ruler. With a magnifier you can also see fine parallel lines on the head, and two small bumps between the thorax and the abdomen.',
        {
          table: {
            caption: 'Pavement, carpenter or pharaoh ant',
            head: ['Clue', 'Pavement', 'Carpenter', 'Pharaoh'],
            rows: [
              ['Size', '2.5 to 4 mm', '6 to 16 mm', '1.5 to 2 mm'],
              ['Colour', 'Dark brown to black', 'Black, sometimes partly reddish', 'Yellow to reddish'],
              ['What you notice', 'Small piles of sand', 'Small piles of sawdust', 'Trails near hot water pipes'],
              ['Nest', 'Under a slab, sidewalk or large rock', 'In damp wood', 'In walls and objects, somewhere warm'],
              ['Where to start', 'Bait near the crack', '[Find the nest](guide/get-rid-of-carpenter-ants)', '[Alert the building](pest/pharaoh-ants), do not spray'],
            ],
          },
        },
        'Other ants nest under pavers too. [Entomofaune du Québec](https://entomofaune.qc.ca/entomofaune/fourmis/Fourmis-Publications/FourmisnuisiblesQuebecv2.pdf) (in French) mentions a small black one, Formica glacialis, that is common in lawns. As long as they stay outside, you do not need to know which one you have.',
      ],
      lifecycle: [
        { title: 'Queen', text: 'After her flight she drops her wings, digs into the soil and starts laying.' },
        { title: 'Workers', text: 'They take two to three months to become adults. You only see the ones that go out for food.' },
        { title: 'Colony', text: 'It often has more than 10,000 workers.' },
        { title: 'Territory', text: 'Each colony defends an area about 6 m across against its neighbours.' },
      ],
      hidingPlaces: [
        'Joints between pavers and patio slabs',
        'Under the sidewalk or asphalt',
        'Basement or garage slab',
        'Cracks in the foundation',
        'Large rocks and garden walls',
        'Rotting wood on the ground',
      ],
      health: [
        'Pavement ants have a stinger but rarely go after people, according to [Washington State University](https://pestsense.cahnrs.wsu.edu/fact-sheet/pavement-ants/). A reddish ant that stings as soon as you disturb the nest is probably another species, covered in our guide to [red ants](guide/red-ants).',
        'Bait is still a pesticide. If a child swallows some, call the Quebec Poison Control Centre at 1 800 463-5060.',
      ],
      prevention: [
        { title: 'Repair the cracks', text: 'Close the ones in the foundation and outside walls. Wait until the bait has worked, or the ants will come out somewhere else.' },
        { title: 'Sweep often', text: 'Sweep under the table and around the dog bowl, where crumbs collect.' },
        { title: 'Move the composter', text: 'Health Canada suggests keeping it a reasonable distance from the house.' },
        { title: 'Disturb a nest against the wall', text: 'Flood it several times with the garden hose. The colony may settle farther away.' },
      ],
      extraSections: [
        {
          heading: 'Ants in the driveway: act or leave them',
          blocks: [
            {
              table: {
                caption: 'What to do depending on where they are',
                head: ['Where you see them', 'What to do'],
                rows: [
                  ['At the back of the yard', 'Nothing'],
                  ['Between driveway pavers, away from the house', 'Nothing, or the garden hose if the sand bothers you'],
                  ['At the foot of the foundation, none indoors', 'Garden hose, repeatedly, then repair the cracks'],
                  ['At the foot of the foundation and in the house', 'Bait indoors first, cracks after'],
                  ['In the basement, with sand', 'Bait near the crack'],
                  ['Winged, indoors, in winter', 'The nest is probably under the building, so call'],
                ],
              },
            },
            'Boiling water shrinks a colony for a while but does not wipe it out. The full steps are in our guide on how to [get rid of ants](guide/get-rid-of-ants).',
          ],
        },
        {
          heading: 'What Montreal allows outdoors',
          blocks: [
            'Since 2022, a [city by-law](https://montreal.ca/reglements-municipaux/recherche/61576d182f8ac90011ca58b5) (in French) has banned 33 pesticide ingredients. A resident who breaks it risks a fine of $500 to $1,000. The city suggests trying options without pesticide first, then a [biopesticide](https://montreal.ca/en/topics/using-pesticides) as a last resort.',
            'A domestic insecticide, the kind sold in stores, is still allowed outdoors if it has a Health Canada registration number and contains none of the 33 ingredients. Follow the label and wait for a day with no rain, below 25 °C and no smog warning, with wind of 10 km/h or less.',
            'For commercial products, the city [lists the cases](https://montreal.ca/en/get-commercial-permit-pesticide-use) in which an exterminator may apply them outdoors. Carpenter ants are on the list and pavement ants are not. If someone offers to spray your whole driveway, ask for the product name and the annual city permit.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Why do I have small ants in the basement in winter?',
          answer: 'The nest is probably under the slab or against the foundation, and the ants come up through a crack to look for food. You can put out bait in January just as you would in July.',
        },
        {
          question: 'Why are hundreds of ants fighting on the sidewalk?',
          answer: 'Two neighbouring colonies are fighting over territory. NC State describes these battles in pavement ants. They have nothing to do with your house and you can leave them to it.',
        },
        {
          question: 'Do pavement ants damage the house?',
          answer: 'They do not dig into sound wood. The sand you find comes from the soil under the slab. If you see sawdust and ants of 6 mm or more, think carpenter ants.',
        },
        {
          question: 'How much does an exterminator cost for pavement ants?',
          answer: 'It depends on the work needed, and sometimes there is none. The inspection and quote are free, and we will tell you if a store-bought bait is enough.',
        },
      ],
    },
  },
};

export default pavementAnts;
