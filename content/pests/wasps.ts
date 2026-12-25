import type { Pest } from '../types';

const wasps: Pest = {
  updated: '2026-12-24',
  related: ['guide/wasp-nest', 'pest/hornets', 'guide/pest-calendar', 'prices'],
  sources: [
    { label: 'Santé Canada, guêpes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/guepes.html' },
    { label: 'CAA-Québec, la guêpe', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-guepe' },
    { label: 'Gouvernement du Québec, frelons, guêpes et abeilles', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles' },
    { label: "Ville de Montréal, signaler un essaim d'abeilles", url: 'https://montreal.ca/signaler-un-essaim-dabeilles' },
    { label: 'Penn State Extension, European hornet (nests in walls)', url: 'https://extension.psu.edu/european-hornet' },
  ],
  text: {
    fr: {
      title: 'Nid de guêpes à Montréal : traitement et enlèvement',
      description: "Nid de guêpes près d'une porte, dans le sol ou dans un mur? Ne bouchez pas le trou. À partir de 150 $, taxes incluses. Appelez au 514 582-4400.",
      heading: 'Nid de guêpes à la maison',
      summary: "Si personne ne passe près du nid, vous pouvez le laisser : la colonie meurt à la fin de l'automne. Appelez s'il est près d'une porte, dans le sol ou dans un mur, ou si quelqu'un chez vous est allergique aux piqûres. Quand les guêpes entrent par un trou du mur, laissez ce trou ouvert.",
      imageCaption: 'La guêpe germanique est jaune et noire. Santé Canada la considère comme la plus agressive des guêpes communes.',
      facts: [
        { label: 'Taille', value: 'De 10 à 25 mm' },
        { label: 'Pic de la saison', value: "Fin de l'été" },
        { label: 'Fin de la colonie', value: 'Novembre ou décembre' },
        { label: 'Piqûre', value: 'La même guêpe peut piquer plusieurs fois' },
      ],
      signs: [
        {
          title: 'Un va-et-vient vers un même trou',
          text: "Des guêpes entrent et sortent d'une fente dans la brique, d'un soffite ou d'un trou dans la pelouse. Le nid est derrière, et vous n'en voyez que la porte.",
        },
        {
          title: 'Un petit nid ouvert, en forme de parasol',
          text: 'Ce sont des polistes. Le nid a la taille d\'une main et abrite de 15 à 200 guêpes, généralement calmes.',
        },
        {
          title: 'Une boule de papier gris',
          text: "Ce nid fermé pend sous un avant-toit ou dans un arbre. S'il est gros et que les insectes sont noir et blanc, lisez la page sur les [frelons](pest/hornets).",
        },
        {
          title: 'Des guêpes dans la maison tous les jours',
          text: "Une seule est entrée par la porte. Plusieurs par jour, à la même fenêtre, peuvent venir d'un nid dans le mur ou le plafond. Allez voir s'il y a un va-et-vient dehors.",
        },
        {
          title: 'Des guêpes autour de la poubelle',
          text: "Elles cherchent de la viande, du sucre ou des fruits mûrs. Sans nid en vue, elles viennent peut-être d'une autre cour, et une poubelle bien fermée peut suffire.",
        },
      ],
      actNow: [
        "Restez loin du nid et éloignez les enfants et le chien. Ne passez pas la tondeuse près d'un nid dans le sol.",
        "Regardez à distance par où les guêpes entrent. Prenez une photo avec le zoom.",
        "Laissez le trou ouvert. Un trou bouché n'arrête pas la colonie, et les insectes peuvent ronger le mur jusqu'à l'intérieur.",
        "Fermez la poubelle et le compost, rincez les bouteilles sucrées et rentrez la nourriture du chien.",
        "Ne versez jamais d'essence dans un nid. Elle s'enflamme facilement et ses vapeurs sont dangereuses.",
      ],
      treatment: [
        "On regarde d'abord l'insecte et l'entrée du nid. Si ce sont des abeilles, on ne traite pas, et on vous dit qui appeler. Si ce sont des guêpes, on vérifie la hauteur, l'accès et ce qu'il y a derrière le mur.",
        "On applique ensuite dans le nid un produit homologué par Santé Canada, selon son étiquette. Quand le nid est accessible, on l'enlève. Dans un mur ou un soffite, on passe par l'entrée des guêpes et on la laisse ouverte tant qu'il en sort.",
        'Avant notre arrivée :',
        {
          list: [
            'Fermez les fenêtres et les portes du côté du nid.',
            "Prévoyez un endroit où attendre. Les personnes et les animaux doivent être ailleurs pendant l'application, et on vous dit quand revenir.",
            "Dites-nous à quelle hauteur est le nid et si quelqu'un est allergique.",
            "Déplacez les meubles de patio seulement si vous pouvez le faire loin du nid.",
          ],
        },
        "Des guêpes parties manger peuvent revenir tourner autour de l'emplacement après la visite. Gardez vos distances tant que vous en voyez. Si la colonie est encore active pendant la garantie, on revient sans frais.",
      ],
      identification: [
        "La guêpe est mince, presque sans poils, avec des rayures jaunes et noires bien nettes. L'abeille est plus ronde et velue.",
        {
          table: {
            caption: 'Guêpe jaune, poliste ou abeille',
            head: ['Indice', 'Guêpe jaune', 'Poliste', 'Abeille domestique'],
            rows: [
              ['Corps', 'Mince, peu de poils', 'Mince, peu de poils', 'Velu, plutôt brun'],
              ['Nid ou groupe', 'Fermé ou caché, dans le sol ou une cavité', 'Petit, ouvert, en parasol', 'Une ruche, ou un essaim qui se déplace'],
              ['Piqûre', 'Plusieurs fois', 'Plusieurs fois', 'Une fois, puis elle meurt'],
              ['Caractère', "Défend le nid si on s'approche", 'Généralement calme', 'Un essaim est généralement inoffensif'],
              ['Quoi faire', 'Laisser ou traiter, selon l\'endroit', 'Laisser si personne ne passe à côté', "Signaler l'essaim pour qu'on le récupère"],
            ],
          },
        },
        "Vous verrez peut-être aussi des guêpes solitaires creuser dans le sable d'un parc. La [Ville de Montréal](https://montreal.ca/sujets/insectes-nuisibles-ou-ravageurs) dit que le risque de piqûre est très faible et qu'il ne faut pas les éliminer.",
      ],
      lifecycle: [
        {
          title: 'Printemps : une reine seule',
          text: "Elle a passé l'hiver cachée et commence seule un petit nid. C'est le moment où il est le plus facile à enlever.",
        },
        {
          title: "Début de l'été : un petit nid",
          text: 'Les premières ouvrières prennent la relève. Faites le tour de la maison en regardant sous les avant-toits et le balcon.',
        },
        {
          title: "Fin de l'été : le pic",
          text: "Un gros nid fermé peut contenir jusqu'à 5 000 guêpes. Elles cherchent du sucre, donc votre jus et vos fruits.",
        },
        {
          title: "Fin de l'automne : un nid vide",
          text: "La colonie meurt. Les nouvelles reines passent l'hiver ailleurs, sous des feuilles mortes ou dans un autre abri.",
        },
      ],
      hidingPlaces: [
        "Sous l'avant-toit, le soffite ou le toit de la galerie",
        'Dans le sol, avec une entrée au ras de la pelouse',
        'Dans un mur, derrière une fente de la brique ou du revêtement',
        'Dans un arbre ou un arbuste',
        'Sous les marches et dans les autres recoins sombres',
      ],
      health: [
        "Une piqûre fait mal et passe d'elle-même chez la plupart des gens. De la glace ou une pâte de bicarbonate de soude soulage. Plusieurs piqûres peuvent être dangereuses même sans allergie connue.",
        "Composez le 911 si la personne a de la difficulté à respirer, si ses lèvres ou sa langue enflent, si elle vomit ou si elle perd connaissance. Consultez tout de suite pour une autre enflure inhabituelle, des démangeaisons ou des étourdissements. Pour une question moins urgente, Info-Santé répond au 811.",
      ],
      prevention: [
        {
          title: 'Faites le tour de la maison en juin',
          text: "Un nid gros comme une balle de golf se règle plus facilement qu'un nid du mois d'août.",
        },
        {
          title: 'Fermez ce qui sent bon',
          text: 'Poubelle et compost avec couvercle, recyclage rincé, fruits tombés ramassés.',
        },
        {
          title: 'Couvrez les verres dehors',
          text: "Gardez la nourriture fermée jusqu'au moment de manger, surtout en août et en septembre.",
        },
        {
          title: 'Placez les pièges loin des gens',
          text: "Un piège attire des guêpes dans la cour et en capture peu. Si vous en posez un, utilisez une protéine, comme de la nourriture pour chiens, afin d'épargner les abeilles.",
        },
        {
          title: 'Bouchez les trous en hiver',
          text: "Quand la colonie est morte, calfeutrez les fentes du revêtement et le tour des fenêtres et des tuyaux.",
        },
      ],
      extraSections: [
        {
          heading: 'Quand laisser le nid tranquille',
          blocks: [
            "Les guêpes mangent beaucoup d'insectes du jardin. Vous pouvez attendre l'hiver si ces trois conditions sont vraies :",
            {
              list: [
                "personne ne passe à côté, ni pour entrer, ni pour jouer, ni pour tondre;",
                "personne à la maison n'est allergique aux piqûres;",
                "le nid est dehors et les guêpes n'entrent pas dans un mur.",
              ],
            },
            "En novembre ou en décembre, le nid est abandonné et vous pouvez le jeter. Les guêpes qui restent dedans sont mortes. Notre guide [nid de guêpes, que faire](guide/wasp-nest) explique aussi comment enlever un petit nid accessible.",
          ],
        },
        {
          heading: 'Si ce sont des abeilles',
          blocks: [
            "Un nuage ou une grappe d'abeilles sur une branche est un essaim qui cherche un logis. Ne l'arrosez pas et ne vaporisez rien.",
            "De mai à août, la coopérative Polliflora récupère les essaims en collaboration avec la Ville. La page [signaler un essaim d'abeilles](https://montreal.ca/signaler-un-essaim-dabeilles) explique comment la joindre et envoyer une photo. Polliflora ne s'occupe ni des nids de guêpes ni des abeilles installées dans un mur. Le reste de l'année, cherchez un apiculteur.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Quel est le prix pour enlever un nid de guêpes?',
          answer: "À partir de 150 $, taxes incluses, pour un logement ou une maison. La hauteur du nid et l'accès peuvent faire monter le montant. Voyez les [prix](prices) ou appelez avec une photo.",
        },
        {
          question: 'Quand faut-il enlever un nid de guêpes?',
          answer: "Tout de suite s'il est près d'une porte, d'un patio ou d'une aire de jeux. Sinon, attendez novembre ou décembre, quand il est vide. Un petit nid trouvé au printemps est plus simple à enlever qu'un gros nid en août.",
        },
        {
          question: 'Les guêpes reviennent-elles dans le même nid?',
          answer: "Non, le vieux nid ne ressert généralement pas. Une nouvelle reine peut toutefois s'installer au même endroit au printemps suivant. Enlevez le nid vide et bouchez les fentes pendant l'hiver.",
        },
        {
          question: 'Que faire si le nid est dans un mur ou un soffite?',
          answer: "Ne bouchez pas l'ouverture et n'y vaporisez rien. Les insectes coincés peuvent ronger la cloison et sortir dans une pièce. Fermez la porte de la pièce si vous en voyez à l'intérieur, puis appelez-nous.",
        },
        {
          question: 'Comment éliminer un nid de guêpes dans le sol?',
          answer: "[Ne creusez pas et n'y versez rien](guide/ground-wasp-nest). CAA-Québec recommande un exterminateur pour les nids dans la terre, qui sont plus risqués que les autres. Si le nid est loin de tout, laissez-le mourir à l'automne.",
        },
        {
          question: 'Pourquoi les guêpes dérangent-elles plus en août?',
          answer: "La colonie est à son plus gros et les ouvrières cherchent du sucre. Elles vont donc vers les boissons, les fruits et les poubelles. Leur nombre baisse avec les froids de l'automne.",
        },
      ],
    },
    en: {
      title: 'Wasp nest removal in Montreal | SN Pest Control',
      description: 'Wasp nest near a door, in the ground or inside a wall? Do not plug the hole. Treatment starts at $150, taxes included. Call us at 514 582-4400.',
      heading: 'Wasp nests at home',
      summary: 'If nobody walks near the nest, you can leave it, because the colony dies in late fall. Call us if it is near a door, in the ground or in a wall, or if someone at home is allergic to stings. When wasps are using a hole in the wall, leave that hole open.',
      imageCaption: 'The German yellowjacket is yellow and black. Health Canada considers it the most aggressive of the common wasps.',
      facts: [
        { label: 'Size', value: '10 to 25 mm' },
        { label: 'Peak of the season', value: 'Late summer' },
        { label: 'Colony dies', value: 'November or December' },
        { label: 'Sting', value: 'One wasp can sting several times' },
      ],
      signs: [
        {
          title: 'Steady traffic to one hole',
          text: 'Wasps go in and out of a gap in the brick, a soffit or a hole in the lawn. The nest is behind it, and all you can see is the front door.',
        },
        {
          title: 'A small open nest shaped like an umbrella',
          text: 'These are paper wasps. The nest is about the size of a hand and holds 15 to 200 wasps, which are usually calm.',
        },
        {
          title: 'A ball of grey paper',
          text: 'This closed nest hangs under an eave or in a tree. If it is large and the insects are black and white, read our page on [hornets](pest/hornets).',
        },
        {
          title: 'Wasps indoors every day',
          text: 'One wasp probably came in through a door. Several a day at the same window may be coming from a nest in the wall or ceiling. Go outside and look for wasps going in and out.',
        },
        {
          title: 'Wasps around the garbage',
          text: 'They want meat, sugar or ripe fruit. If there is no nest in sight, they may come from another yard, and a tight lid can be enough.',
        },
      ],
      actNow: [
        'Stay away from the nest and keep children and the dog away too. Do not mow near a nest in the ground.',
        'Watch from a distance to see where the wasps go in. Use the zoom to take a photo.',
        'Leave the hole open. Plugging it does not stop the colony, and the insects can chew through the wall into the house.',
        'Close the garbage and compost, rinse sugary bottles and bring the dog food inside.',
        'Never pour gasoline into a nest. It catches fire easily and the fumes are dangerous.',
      ],
      treatment: [
        'We look at the insect and the nest entrance first. If they are bees, we do not treat them, and we tell you who to call. If they are wasps, we check the height, the access and what is behind the wall.',
        'Then we apply a product registered by Health Canada inside the nest, following its label. If the nest can be reached, we take it down. In a wall or soffit, we work through the entrance the wasps use and leave it open for as long as any come out.',
        'Before we arrive:',
        {
          list: [
            'Close the windows and doors on the side where the nest is.',
            'Plan somewhere to wait. People and pets must be out during the application, and we tell you when to come back.',
            'Tell us how high the nest is and if anyone is allergic.',
            'Move patio furniture only if you can do it well away from the nest.',
          ],
        },
        'Wasps that were out feeding may come back and circle the spot after we leave. Keep your distance while you still see any. If the colony is still active during the warranty, we return at no charge.',
      ],
      identification: [
        'A wasp is slim and almost hairless, with sharp yellow and black stripes. A bee is rounder and fuzzy.',
        {
          table: {
            caption: 'Yellowjacket, paper wasp or bee',
            head: ['Clue', 'Yellowjacket', 'Paper wasp', 'Honey bee'],
            rows: [
              ['Body', 'Slim, few hairs', 'Slim, few hairs', 'Hairy, mostly brown'],
              ['Nest or group', 'Closed or hidden, in the ground or a cavity', 'Small, open, umbrella-shaped', 'A hive, or a swarm on the move'],
              ['Sting', 'Several times', 'Several times', 'Once, and then it dies'],
              ['Temper', 'Defends the nest if you come close', 'Usually calm', 'A swarm is generally harmless'],
              ['What to do', 'Leave or treat, depending on the spot', 'Leave it if nobody walks by', 'Report the swarm so it can be collected'],
            ],
          },
        },
        'You may also see solitary wasps digging in the sand at a playground. The [City of Montreal](https://montreal.ca/en/topics/insect-pests) says the risk of being stung is very low and that they should not be eradicated.',
      ],
      lifecycle: [
        {
          title: 'Spring: one queen',
          text: 'She spent the winter in hiding and starts a small nest alone. This is when it is easiest to remove.',
        },
        {
          title: 'Early summer: a small nest',
          text: 'The first workers take over. Walk around the house and look under the eaves and the balcony.',
        },
        {
          title: 'Late summer: the peak',
          text: 'A large closed nest can hold up to 5,000 wasps. They are after sugar, so they come for your juice and fruit.',
        },
        {
          title: 'Late fall: an empty nest',
          text: 'The colony dies. New queens spend the winter somewhere else, under dead leaves or in another shelter.',
        },
      ],
      hidingPlaces: [
        'Under an eave, a soffit or a porch roof',
        'In the ground, with an entrance level with the lawn',
        'In a wall, behind a gap in the brick or siding',
        'In a tree or a shrub',
        'Under steps and in other dark corners',
      ],
      health: [
        'A sting hurts and goes away by itself for most people. Ice or a baking soda paste helps. Several stings can be dangerous even without a known allergy.',
        'Call 911 if the person has trouble breathing, if their lips or tongue swell, if they vomit or if they pass out. Get medical help right away for other unusual swelling, itching or dizziness. For a less urgent question, call Info-Santé at 811.',
      ],
      prevention: [
        {
          title: 'Walk around the house in June',
          text: 'A nest the size of a golf ball is easier to deal with than the same nest in August.',
        },
        {
          title: 'Close whatever smells good',
          text: 'Keep lids on the garbage and compost, rinse the recycling and pick up fallen fruit.',
        },
        {
          title: 'Cover drinks outside',
          text: 'Keep food closed until you eat, especially in August and September.',
        },
        {
          title: 'Put traps far from people',
          text: 'A trap draws wasps into the yard and catches few of them. If you set one, bait it with protein such as dog food so that it does not attract bees.',
        },
        {
          title: 'Seal gaps in winter',
          text: 'Once the colony is dead, caulk the gaps in the siding and around windows and pipes.',
        },
      ],
      extraSections: [
        {
          heading: 'When to leave the nest alone',
          blocks: [
            'Wasps eat a lot of garden insects. You can wait for winter if these three things are true:',
            {
              list: [
                'nobody passes close to it to get in, play or mow;',
                'nobody at home is allergic to stings;',
                'the nest is outside and the wasps are not going into a wall.',
              ],
            },
            'By November or December the nest is abandoned and you can throw it out. Any wasps left inside are dead. Our guide on [what to do about a wasp nest](guide/wasp-nest) also covers how to take down a small one you can reach.',
          ],
        },
        {
          heading: 'If they are bees',
          blocks: [
            'A cloud or a cluster of bees on a branch is a swarm looking for a home. Do not hose it down and do not spray it.',
            'From May to August, the Polliflora co-op collects swarms in partnership with the City. The page to [report a swarm of bees](https://montreal.ca/en/report-swarm-bees) explains how to reach them and send a photo. Polliflora does not deal with wasp nests or with bees living inside a wall. The rest of the year, look for a beekeeper.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How much does wasp nest removal cost?',
          answer: 'From $150, taxes included, for an apartment or a house. The price goes up if the nest is high or hard to reach. See our [prices](prices) or call with a photo.',
        },
        {
          question: 'When should I remove a wasp nest?',
          answer: 'Right away if it is near a door, a patio or a play area. If it is not, wait for November or December, when it is empty. A small nest found in spring is simpler to remove than a big one in August.',
        },
        {
          question: 'Do wasps come back to the same nest?',
          answer: 'No, the old nest is generally not used again. A new queen may still build in the same spot the next spring. Take down the empty nest and seal the gaps over the winter.',
        },
        {
          question: 'What if the nest is inside a wall or soffit?',
          answer: 'Do not plug the opening and do not spray into it. Trapped insects can chew through the drywall and come out in a room. If you see some indoors, close the door to that room and call us.',
        },
        {
          question: 'How do I get rid of a wasp nest in the ground?',
          answer: '[Do not dig and do not pour anything in](guide/ground-wasp-nest). CAA-Québec recommends an exterminator for ground nests, which are riskier than the others. If the nest is far from everything, let it die off in the fall.',
        },
        {
          question: 'Why are wasps worse in August?',
          answer: 'The colony is at its biggest and the workers are looking for sugar. That brings them to drinks, fruit and garbage cans. Their numbers drop as the fall gets colder.',
        },
      ],
    },
  },
};

export default wasps;
