import type { Pest } from '../types';

const spiders: Pest = {
  updated: '2026-12-24',
  related: ['pest/centipedes', 'pest/earwigs', 'pest/woodlice', 'guide/bed-bug-bites'],
  sources: [
    { label: 'Santé Canada, araignées', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/araignees.html' },
    { label: 'INSPQ, appels au Centre antipoison pour la veuve noire ou la recluse brune, 2009 à 2014', url: 'https://www.inspq.qc.ca/sites/default/files/toxicologie-clinique/bit/2015bit_v31_n1_p_16-22.pdf' },
    { label: 'Space for Life, northern black widow in southern Quebec', url: 'https://newswire.ca/news-releases/the-northern-black-widow-spider-is-now-established-in-quebec-690380991.html' },
    { label: 'Protégez-Vous, araignées dans votre résidence', url: 'https://www.protegez-vous.ca/nouvelles/habitation/araignees-pour-ou-contre-ces-intruses-dans-votre-residence' },
    { label: 'Penn State Extension, common house spider', url: 'https://extension.psu.edu/common-house-spider' },
    { label: 'Penn State Extension, wolf spiders', url: 'https://extension.psu.edu/wolf-spiders' },
  ],
  text: {
    fr: {
      title: 'Araignée loup et araignées de maison à Montréal',
      description: "Grosse araignée brune au sous-sol ou toiles dans les coins : comment savoir laquelle c'est, ce qu'elle peut vous faire et quand un traitement vaut la peine.",
      heading: 'Araignées dans la maison à Montréal',
      summary: "Les araignées des maisons de Montréal mordent rarement et ne transmettent pas de maladie. Passez l'aspirateur sur les toiles et les sacs d'œufs, asséchez le sous-sol et bouchez le bas des portes. Payez un traitement seulement si elles reviennent dans plusieurs pièces.",
      imageAlt: 'Araignée commune des maisons du Québec, vue de près',
      imageCaption: 'Une araignée reste là où elle trouve des insectes à manger.',
      facts: [
        { label: 'Taille', value: 'De 5 à 30 mm, sans les pattes' },
        { label: 'Danger', value: 'Morsure rare, aucune maladie transmise' },
        { label: 'Période', value: "Surtout d'août à la fin de l'automne" },
        { label: 'Où', value: 'Sous-sol, garage, coins de fenêtres' },
      ],
      signs: [
        {
          title: 'Des toiles qui se refont',
          text: "L'araignée domestique abandonne souvent sa toile pour en tisser une autre juste à côté. Un plafond plein de toiles peut donc être l'œuvre de quelques araignées.",
        },
        {
          title: 'Des petits sacs bruns',
          text: "Des boules de 6 à 9 mm, à l'enveloppe papier, accrochées dans la toile. Chacune contient de 140 à 380 œufs, alors aspirez-les en premier.",
        },
        {
          title: 'Une grosse araignée qui court au sol',
          text: "Sans toile, brune et rapide : c'est probablement une araignée loup entrée par une porte ou une fente. Elle ne s'installe pas dans les maisons.",
        },
        {
          title: 'Des insectes morts sous la toile',
          text: "Mouches, fourmis, cloportes. Regardez ce qui est tombé, parce que c'est ce qui garde les araignées chez vous.",
        },
      ],
      actNow: [
        "Passez l'aspirateur sur les toiles, les sacs d'œufs et les araignées, puis videz le contenant dehors.",
        "Pour une araignée seule, posez un verre dessus, glissez une feuille de papier dessous et sortez-la.",
        "Le soir, éteignez l'entrée et regardez si la lumière du balcon passe sous la porte. Si oui, une araignée passe aussi.",
        'Ramassez ce qui traîne sur le plancher du sous-sol et du garage, surtout les boîtes de carton.',
        "Éteignez les lumières extérieures la nuit. Elles attirent les insectes, et les araignées tissent là où il y en a.",
      ],
      treatment: [
        "[Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/araignees.html) déconseille d'éliminer toutes les araignées avec des produits chimiques, parce qu'elles mangent d'autres insectes. Pour une araignée loup égarée ou deux toiles au sous-sol, vous n'avez pas besoin de nous.",
        "Un traitement se justifie quand les toiles reviennent chaque semaine dans plusieurs pièces, quand un hall d'immeuble ou un commerce en est couvert, ou quand quelqu'un chez vous en a une peur qui l'empêche de dormir. On cherche d'abord ce qu'elles mangent et par où elles entrent. Au besoin, on applique un produit homologué par Santé Canada le long des plinthes, dans les fissures et autour des cadres de portes et de fenêtres. Tout le monde sort pendant l'application, animaux compris, et le technicien vous dit quand rentrer.",
        'Avant la visite :',
        {
          list: [
            "Dégagez le bas des murs et ramassez ce qui est rangé par terre, y compris sous les lits.",
            "Passez l'aspirateur sur les toiles que vous pouvez atteindre.",
            'Notez les pièces où vous en voyez le plus, ou prenez une photo.',
            "Prévoyez un endroit où aller avec vos animaux pendant l'application.",
          ],
        },
      ],
      identification: [
        "Regardez la toile avant l'araignée. Sa forme règle la question dans la plupart des cas.",
        {
          table: {
            caption: 'Araignées courantes dans les maisons du Québec',
            head: ['Araignée', 'Taille', 'Toile', 'Où on la voit'],
            rows: [
              ['Araignée domestique', '5 à 6 mm (femelle)', 'Désordonnée, dans un coin', 'Sous-sol, vide sanitaire, fenêtres'],
              ['Araignée de cave', '7 à 8 mm, pattes avant de 50 mm', "Fils emmêlés, l'araignée pend à l'envers", 'Coins frais et humides'],
              ['Araignée loup', "Jusqu'à 30 mm", 'Aucune, elle chasse au sol', 'Plancher du sous-sol, garage, jardin'],
              ['Dolomède', "Jusqu'à 75 mm de largeur", 'Aucune', "Chalets et bord de l'eau"],
            ],
          },
        },
        "L'araignée de cave tremble dans sa toile quand on l'approche. On la confond avec le faucheux, qui a lui aussi de très longues pattes, mais dont le corps est d'un seul morceau. Le faucheux ne fait pas de soie et n'est pas une araignée.",
      ],
      lifecycle: [
        { title: 'Œufs', text: "Une araignée domestique peut faire une douzaine de sacs d'œufs dans sa vie. Aspirer les sacs compte plus que d'écraser les adultes." },
        { title: 'Petits', text: "La femelle de l'araignée loup traîne son sac d'œufs avec elle, puis transporte ses petits sur son dos pendant l'été." },
        { title: 'Adultes', text: "Nées au printemps, beaucoup d'araignées atteignent leur pleine taille en août et en septembre. C'est à ce moment-là qu'on les remarque." },
        { title: 'Hiver', text: "Dehors, le froid en tue beaucoup et les œufs prennent la relève au printemps. Dans un bâtiment chauffé, l'araignée de cave vit à l'année." },
      ],
      hidingPlaces: [
        'Coins de plafond et solives du sous-sol',
        'Cadres de fenêtres, là où la lumière attire les moucherons',
        "Derrière les meubles qu'on ne déplace jamais",
        'Garage, cabanon et chambre froide',
        'Vide sanitaire et dessous de galerie',
        'Bois de chauffage et piles de boîtes',
      ],
      health: [
        "Une araignée fuit bien avant de mordre, et les crochets de plusieurs espèces ne traversent pas la peau. De 2009 à 2014, le Centre antipoison du Québec a reçu 140 appels pour des morsures d'araignée possibles. Six ont été attribuées à une veuve noire ou à une recluse brune, et aucune des six n'a été grave, selon l'[INSPQ](https://www.inspq.qc.ca/sites/default/files/toxicologie-clinique/bit/2015bit_v31_n1_p_16-22.pdf).",
        "Le même rapport précise que la plupart des lésions prises pour une morsure d'araignée ont une autre cause. Si vous vous réveillez avec plusieurs boutons qui piquent, cherchez d'abord des [punaises de lit](guide/bed-bug-bites).",
      ],
      prevention: [
        { title: 'Asséchez le sous-sol', text: "L'araignée de cave vit dans les coins humides. Réparez les fuites et faites tourner un déshumidificateur." },
        { title: 'Fermez le bas des portes', text: "Posez un coupe-froid ou un balai de porte, sans oublier la porte du garage." },
        { title: 'Réparez les moustiquaires', text: 'Un trou ou un cadre mal ajusté laisse entrer les araignées et ce qu\'elles mangent.' },
        { title: "Changez l'éclairage extérieur", text: 'Une ampoule jaune ou un détecteur de mouvement attire moins d\'insectes près de la porte.' },
        { title: 'Coupez leur nourriture', text: "Réglez les [mouches à fruits](pest/fruit-flies), les [fourmis](pest/ants) ou les [cloportes](pest/woodlice), et les araignées perdent leur raison de rester." },
        { title: 'Dégagez les murs extérieurs', text: 'Éloignez le bois de chauffage et taillez les branches qui touchent la maison.' },
      ],
      extraSections: [
        {
          heading: 'Une araignée loup dans la maison',
          blocks: [
            "C'est celle qui fait crier. Elle est brun foncé, elle peut atteindre 3 cm et elle traverse le plancher d'un trait. À l'automne, elle cherche un endroit plus chaud pour l'hiver et se retrouve au sous-sol ou dans le garage. Elle chasse à l'intérieur sans s'y installer pour de bon.",
            "Elle peut mordre si on la serre dans la main ou si elle est coincée contre la peau. [Penn State](https://extension.psu.edu/wolf-spiders) décrit une douleur, une rougeur et parfois une enflure qui passent en général en moins de 24 heures. Sortez-la avec un verre et un papier, puis cherchez la fente par où elle est entrée.",
          ],
        },
        {
          heading: 'Veuve noire et recluse brune au Québec',
          blocks: [
            "La veuve noire du Nord existe bel et bien ici. En 2018, l'[Insectarium de Montréal](https://newswire.ca/news-releases/the-northern-black-widow-spider-is-now-established-in-quebec-690380991.html) a annoncé qu'on l'avait trouvée dans la nature à trois endroits du sud du Québec. Elle est noire et luisante, avec un sablier rouge incomplet et une rangée de points rouges sur le dos. Elle se tient sous les vieilles souches et dans les recoins sombres. L'Insectarium juge ses morsures extrêmement rares et dit qu'il n'y a pas lieu de s'inquiéter.",
            "Des veuves noires arrivent aussi, à l'occasion, dans les raisins importés. Détachez les raisins de la grappe et lavez-les avant de les servir à un enfant.",
            "La recluse brune vit dans le centre et le sud des États-Unis. [Penn State](https://extension.psu.edu/brown-recluse-spiders) nomme seize États où elle est établie, et aucun ne touche au Québec. Ailleurs, elle voyage dans des boîtes ou des meubles déménagés.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Y a-t-il des araignées dangereuses au Québec?',
          answer: "Environ 700 espèces sont répertoriées au Québec, et une biologiste de l'Insectarium de Montréal citée par [Protégez-Vous](https://www.protegez-vous.ca/nouvelles/habitation/araignees-pour-ou-contre-ces-intruses-dans-votre-residence) dit qu'aucune de celles qui vivent dans les maisons ne pose de danger. La veuve noire du Nord a été trouvée à quelques endroits du sud de la province, mais ses morsures sont extrêmement rares.",
        },
        {
          question: 'Est-ce que l\'araignée loup est dangereuse?',
          answer: "Non. Elle mord seulement si on la manipule ou si on la coince, et la douleur passe en général en une journée. Prenez-la avec un verre et une feuille de papier plutôt qu'avec les doigts.",
        },
        {
          question: "Pourquoi y a-t-il plus d'araignées à l'automne?",
          answer: "Deux raisons s'additionnent. Les araignées nées au printemps ont atteint leur taille adulte, donc vous les voyez mieux. Et les araignées loups cherchent un endroit chaud pour l'hiver.",
        },
        {
          question: "Que faire en cas de piqûre d'araignée?",
          answer: "Une araignée mord, elle ne pique pas. Mettez de la glace dans une serviette sur la morsure et appelez le Centre antipoison du Québec au 1 800 463-5060. Allez à l'hôpital si la douleur est intense ou si vous vous sentez mal. Une photo de l'araignée aide à savoir laquelle c'était.",
        },
        {
          question: 'Faut-il tuer les araignées dans la maison?',
          answer: "Ce n'est pas nécessaire. Quelques araignées au sous-sol mangent des insectes dont vous ne voulez pas. Sortez celles qui vous dérangent et aspirez les sacs d'œufs pour éviter la prochaine génération.",
        },
        {
          question: 'Combien coûte un traitement contre les araignées?',
          answer: "Chez nous, à partir de 100 $ pour un logement, taxes incluses. L'inspection et la soumission sont gratuites. Tous les montants sont sur la page des [prix](prices).",
        },
      ],
    },
    en: {
      title: 'House Spiders and Wolf Spiders in Montreal',
      description: 'A big brown spider in the basement, or webs that keep coming back: how to tell which one it is, whether it can hurt you and when treatment is worth it.',
      heading: 'Spiders in your Montreal home',
      summary: 'Spiders in Montreal homes rarely bite and do not spread disease. Vacuum the webs and egg sacs, dry out the basement and close the gaps under your doors. Only pay for a treatment if they keep coming back in several rooms.',
      imageAlt: 'Close-up of a spider commonly found in Quebec homes',
      imageCaption: 'A spider stays where it finds insects to eat.',
      facts: [
        { label: 'Size', value: '5 to 30 mm, not counting legs' },
        { label: 'Danger', value: 'Bites are rare, no disease spread' },
        { label: 'Season', value: 'Mostly August to late fall' },
        { label: 'Where', value: 'Basement, garage, window corners' },
      ],
      signs: [
        {
          title: 'Webs that keep coming back',
          text: 'The common house spider often drops its web and spins a new one right beside it. A ceiling full of webs can be the work of a few spiders.',
        },
        {
          title: 'Small brown sacs',
          text: 'Papery balls, 6 to 9 mm wide, hanging in the web. Each one holds 140 to 380 eggs, so vacuum those first.',
        },
        {
          title: 'A big spider running on the floor',
          text: 'Brown, fast and no web anywhere. It is probably a wolf spider that came in under a door or through a gap. They do not settle in houses.',
        },
        {
          title: 'Dead insects under the web',
          text: 'Flies, ants, woodlice. Look at what has dropped to the floor, because that is what keeps the spiders fed.',
        },
      ],
      actNow: [
        'Vacuum the webs, egg sacs and spiders, then empty the canister outside.',
        'For a single spider, put a glass over it, slide a sheet of paper underneath and carry it out.',
        'After dark, turn off the hall light and see if the porch light shows under the door. If light gets in, so can a spider.',
        'Clear the basement and garage floor, starting with cardboard boxes.',
        'Turn off outdoor lights at night. They draw insects, and spiders build where the insects are.',
      ],
      treatment: [
        '[Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/spiders.html) advises against trying to wipe out spiders with chemicals, since they eat other insects. For one lost wolf spider or a couple of webs in the basement, you do not need us.',
        'Treatment makes sense when webs return every week in several rooms, when a building lobby or a business is covered in them, or when someone at home is scared enough to lose sleep. We start by finding what the spiders eat and how they get in. If a product is needed, we apply one registered by Health Canada along baseboards, in cracks and around door and window frames. Everyone leaves during the application, pets included, and the technician tells you when you can go back in.',
        'Before the visit:',
        {
          list: [
            'Clear the base of the walls and pick up anything stored on the floor, including under beds.',
            'Vacuum the webs you can reach.',
            'Write down which rooms are worst, or take a photo.',
            'Plan somewhere to go with your pets during the application.',
          ],
        },
      ],
      identification: [
        'Look at the web before you look at the spider. Its shape settles the question most of the time.',
        {
          table: {
            caption: 'Common spiders in Quebec homes',
            head: ['Spider', 'Size', 'Web', 'Where you see it'],
            rows: [
              ['House spider', '5 to 6 mm (female)', 'Messy, in a corner', 'Basement, crawl space, windows'],
              ['Cellar spider', '7 to 8 mm, with 50 mm front legs', 'Tangled threads, spider hangs upside down', 'Cool, damp corners'],
              ['Wolf spider', 'Up to 30 mm', 'None, it hunts on the ground', 'Basement floor, garage, garden'],
              ['Fishing spider', 'Up to 75 mm across', 'None', 'Cottages and shorelines'],
            ],
          },
        },
        'A cellar spider shakes in its web when you get close. People mix it up with the harvestman, or daddy longlegs, which also has very long legs but a body in one piece. A harvestman makes no silk and is not a spider.',
      ],
      lifecycle: [
        { title: 'Eggs', text: 'One house spider can make a dozen egg sacs in her life. Vacuuming the sacs does more good than squashing the adults.' },
        { title: 'Young', text: 'A female wolf spider drags her egg sac around with her, then carries the young on her back through the summer.' },
        { title: 'Adults', text: 'Many spiders hatch in spring and reach full size in August and September, which is when you notice them.' },
        { title: 'Winter', text: 'Outside, the cold kills many of them and the eggs take over in spring. In a heated building, cellar spiders live year round.' },
      ],
      hidingPlaces: [
        'Ceiling corners and basement joists',
        'Window frames, where light draws small flies',
        'Behind furniture that never gets moved',
        'Garage, shed and cold room',
        'Crawl space and under the porch',
        'Firewood and stacks of boxes',
      ],
      health: [
        "Spiders run long before they bite, and the fangs of many species cannot get through skin. From 2009 to 2014, Quebec's poison centre took 140 calls about possible spider bites. Six were put down to a black widow or a brown recluse, and none of the six was severe, according to the [INSPQ](https://www.inspq.qc.ca/sites/default/files/toxicologie-clinique/bit/2015bit_v31_n1_p_16-22.pdf), Quebec's public health institute.",
        'The same report says most marks blamed on spiders turn out to be something else. If you wake up with several itchy bumps, check for [bed bugs](guide/bed-bug-bites) first.',
      ],
      prevention: [
        { title: 'Dry out the basement', text: 'Cellar spiders live in damp corners. Fix leaks and run a dehumidifier.' },
        { title: 'Close the gap under doors', text: 'Add weatherstripping or a door sweep, and do the garage door too.' },
        { title: 'Repair window screens', text: 'A hole or a loose frame lets in spiders and the insects they eat.' },
        { title: 'Change the outdoor light', text: 'A yellow bulb or a motion sensor draws fewer insects to the door.' },
        { title: 'Cut off their food', text: 'Deal with the [fruit flies](pest/fruit-flies), [ants](pest/ants) or [woodlice](pest/woodlice) and the spiders have no reason to stay.' },
        { title: 'Clear the outside walls', text: 'Move firewood away and trim branches that touch the house.' },
      ],
      extraSections: [
        {
          heading: 'A wolf spider in the house',
          blocks: [
            'This is the one that makes people scream. It is dark brown, it can reach 3 cm and it crosses a floor in one dash. In fall it looks for somewhere warmer to spend the winter and ends up in a basement or garage. It will hunt indoors for a while, but it does not set up house there.',
            'It can bite if you grab it or if it gets trapped against your skin. [Penn State](https://extension.psu.edu/wolf-spiders) describes pain, redness and sometimes swelling that usually fade within 24 hours. Take it out with a glass and a sheet of paper, then look for the gap it came through.',
          ],
        },
        {
          heading: 'Black widows and brown recluses in Quebec',
          blocks: [
            'The northern black widow does live here. In 2018 the [Montreal Insectarium](https://newswire.ca/news-releases/the-northern-black-widow-spider-is-now-established-in-quebec-690380991.html) reported finds in the wild at three places in southern Quebec. It is shiny black, with a broken red hourglass and a row of red dots on its back. It stays under old stumps and in dark, quiet corners. The Insectarium calls its bites extremely rare and says people have no grounds for worry.',
            'Black widows also turn up now and then in imported grapes. Take the grapes off the stem and wash them before giving them to a child.',
            'The brown recluse belongs to the central and southern United States. [Penn State](https://extension.psu.edu/brown-recluse-spiders) lists sixteen states where it is established, and none of them borders Quebec. Anywhere else, it has travelled in moving boxes or furniture.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are there dangerous spiders in Quebec?',
          answer: 'About 700 species have been recorded in Quebec, and a Montreal Insectarium biologist quoted by [Protégez-Vous](https://www.protegez-vous.ca/nouvelles/habitation/araignees-pour-ou-contre-ces-intruses-dans-votre-residence) says none of the ones that live in houses is a danger to people. The northern black widow has been found at a few sites in the south of the province, but its bites are extremely rare.',
        },
        {
          question: 'Are wolf spiders dangerous?',
          answer: 'No. A wolf spider bites only if it is handled or trapped, and the pain usually passes within a day. Use a glass and a sheet of paper to move it, and keep your fingers out of the way.',
        },
        {
          question: 'Why are there more spiders in fall?',
          answer: 'Two things happen at once. Spiders that hatched in spring have reached adult size, so you see them more easily. And wolf spiders are looking for a warm place to spend the winter.',
        },
        {
          question: 'What should I do about a spider bite?',
          answer: "Put ice wrapped in a towel on the bite and call Quebec's poison centre at 1 800 463-5060. Go to the hospital if the pain is severe or you feel unwell. A photo of the spider helps work out which one it was.",
        },
        {
          question: 'Should I kill the spiders in my house?',
          answer: 'You do not have to. A few spiders in the basement eat insects you do not want either. Carry out the ones that bother you and vacuum the egg sacs so there is no next generation.',
        },
        {
          question: 'How much does spider treatment cost?',
          answer: 'Ours starts at $100 for an apartment, taxes included. The inspection and quote are free. Every starting price is on our [prices](prices) page.',
        },
      ],
    },
  },
};

export default spiders;
