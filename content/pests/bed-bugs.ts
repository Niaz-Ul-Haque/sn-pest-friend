import type { Pest } from '../types';

const bedBugs: Pest = {
  updated: '2026-12-25',
  related: ['guide/bed-bug-bites', 'guide/prepare-bed-bug-treatment', 'guide/get-rid-of-bed-bugs', 'guide/bed-bug-eggs', 'guide/moving-day'],
  sources: [
    { label: 'Ville de Montréal, punaises de lit', url: 'https://montreal.ca/sujets/punaises-de-lit' },
    { label: 'Gouvernement du Québec, reconnaître les punaises de lit', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/reconnaitre-les-punaises-de-lit-et-en-prevenir-l-infestation' },
    { label: 'Direction régionale de santé publique de Montréal, guide sur les punaises de lit (2025)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
    { label: 'Health Canada, bed bugs', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-what-are-they.html' },
    { label: 'US EPA, controlling bed bugs', url: 'https://www.epa.gov/bedbugs/controlling-bed-bugs-using-integrated-pest-management-ipm' },
    { label: 'Virginia Tech, bed bug heat treatments', url: 'https://www.pubs.ext.vt.edu/ENTO/ento-583/ento-583.html' },
  ],
  text: {
    fr: {
      title: 'Exterminateur de punaises de lit à Montréal',
      description: 'Taches noires sur le matelas, piqûres au réveil? Les signes à vérifier, quoi faire ce soir et comment on traite. Inspection gratuite. 514 582-4400.',
      heading: 'Extermination de punaises de lit à Montréal',
      summary: "Une punaise vivante, une peau vide ou des points noirs dans les coutures du matelas veulent dire que vous en avez. Continuez de dormir dans la même chambre, ne vaporisez rien et mettez une punaise dans un sac transparent. Appelez-nous ensuite, l'inspection est gratuite.",
      imageCaption: "Avant son repas, la punaise est plate et brune. Après, elle s'allonge et devient rouge foncé.",
      facts: [
        { label: 'Taille', value: '4 à 7 mm, comme un pépin de pomme' },
        { label: 'Traces', value: 'Points noirs sur les coutures' },
        { label: 'Active', value: 'La nuit' },
        { label: 'Cachette', value: "Une fente de l'épaisseur d'une carte de crédit suffit" },
      ],
      signs: [
        {
          title: 'Points noirs sur le matelas',
          text: 'Ce sont des excréments. On les voit sur les coutures, le sommier et les draps, comme des marques de stylo-feutre.',
        },
        { title: 'Peaux vides', text: "Une jeune punaise mue cinq fois avant d'être adulte. Les peaux, pâles et légères, restent dans les plis du matelas." },
        {
          title: 'Œufs collés',
          text: "Blancs, longs d'environ 1 mm, collés dans une fente ou un pli. Le guide sur [les œufs de punaises de lit](guide/bed-bug-eggs) montre où chercher.",
        },
        { title: 'Punaises vivantes', text: 'Elles marchent à la vitesse d\'une fourmi. Elles ne sautent pas et ne volent pas.' },
        { title: 'Petites taches de sang', text: 'Des points de sang séché sur le drap ou la taie, là où vous avez dormi.' },
        {
          title: 'Piqûres au réveil',
          text: "Elles ressemblent à celles des moustiques et ne suffisent pas pour conclure. Environ 3 personnes sur 10 ne réagissent pas du tout. Comparez avec [d'autres piqûres](guide/bed-bug-bites).",
        },
      ],
      actNow: [
        'Prenez une lampe de poche. Regardez les coutures et le dessous du matelas, le sommier, la tête de lit, puis les plinthes.',
        'Si vous trouvez un insecte, glissez-le dans un sac de type Ziploc et photographiez-le. Envoyez-nous la photo [par WhatsApp](whatsapp).',
        "Si vous louez, avisez le propriétaire par écrit aujourd'hui. La Ville de Montréal demande aux locataires de ne pas traiter eux-mêmes.",
        "Mettez draps et vêtements dans des sacs fermés avant de sortir de la chambre. Passez-les à la sécheuse au cycle le plus chaud pendant au moins 30 minutes.",
        "Laissez le matelas et le divan où ils sont. Les déplacer, ou aller dormir au salon, peut étendre le problème à une autre pièce. Si le divan est touché, lisez [quoi faire avec le divan](guide/bed-bugs-in-couch).",
      ],
      treatment: [
        "On inspecte le lit, les divans, les plinthes et les prises de courant pour savoir jusqu'où les punaises se sont rendues. Dans un immeuble, on recommande aussi de vérifier les logements de chaque côté, au-dessus et en dessous. On vous explique ensuite le traitement qu'on propose et son prix.",
        "Les produits qu'on applique sont homologués par Santé Canada et utilisés selon leur étiquette. Personnes et animaux doivent être sortis pendant l'application. La santé publique de Montréal conseille d'attendre au moins 6 heures avant de rentrer, jusqu'à 12 heures pour les enfants et les personnes qui ont des allergies ou des problèmes respiratoires, et jusqu'à 24 heures pour les bébés et les femmes enceintes. Le technicien vous donne l'heure exacte pour le produit utilisé.",
        'Voici le minimum à faire avant notre visite. La liste complète est dans [comment préparer le logement](guide/prepare-bed-bug-treatment).',
        {
          list: [
            'Passez literie, vêtements et rideaux à la sécheuse, puis gardez-les dans des sacs fermés.',
            'Videz les tiroirs et les garde-robes des chambres.',
            'Éloignez les meubles des murs.',
            "Passez l'aspirateur sur le matelas, le sommier et les plinthes, puis jetez le sac dans un autre sac fermé.",
            "Dites-nous s'il y a chez vous des animaux, un aquarium ou une personne qui se déplace difficilement.",
          ],
        },
        "Au retour, aérez et ne marchez pas pieds nus pendant 48 heures. Un œuf peut éclore jusqu'à 17 jours après la ponte, alors un deuxième traitement peut être nécessaire. Demandez-nous si votre prix le comprend et dans quels cas la garantie s'applique. La garantie dure en général de 30 à 90 jours.",
      ],
      identification: [
        "Le premier insecte qu'on trouve dans une chambre n'est pas toujours une punaise de lit. Les puces et les anthrènes sont souvent en cause, et le traitement change.",
        {
          table: {
            caption: 'Punaise de lit, puce ou anthrène',
            head: ['Ce que vous regardez', 'Punaise de lit', 'Puce', 'Anthrène'],
            rows: [
              ['Taille', '4 à 7 mm', '1 à 4 mm', 'Environ 2,5 mm'],
              ['Forme', 'Ovale et plate', 'Plate, sans ailes', 'Ronde, comme une mini-coccinelle'],
              ['Couleur', 'Brune, rouge après un repas', 'Brun foncé à brun rouge', 'Noire ou tachetée de blanc et de brun'],
              ['Déplacement', 'Marche', "Saute jusqu'à 20 cm de haut", 'Marche, souvent au bord des fenêtres'],
              ['Où on la trouve', 'Matelas, sommier, tête de lit', "Sur l'animal et sur son coussin", 'Tapis, garde-robe, lainages'],
              ['Ce qui la trahit', 'Points noirs sur les coutures', "Grains noirs dans le poil de l'animal", 'Larves poilues et trous dans la laine'],
            ],
          },
        },
        'Si vous avez un chat ou un chien qui se gratte, commencez par [les puces](pest/fleas).',
      ],
      lifecycle: [
        { title: 'Œuf', text: "Il éclot de 6 à 17 jours après la ponte. Plus il fait chaud dans la chambre, plus c'est rapide." },
        { title: 'Jeune', text: 'Elle mesure 1,5 mm à la sortie de l\'œuf et prend un repas de sang avant chacune de ses cinq mues.' },
        { title: 'Adulte', text: 'Elle est prête à pondre après 5 à 8 semaines. Une femelle pond de 1 à 7 œufs par jour et au moins 200 dans sa vie, selon Santé Canada.' },
        { title: 'Sans se nourrir', text: 'Elle tient plusieurs mois, parfois plus d\'un an au froid. Quitter le logement quelques semaines ne règle rien.' },
      ],
      hidingPlaces: [
        'Coutures, poignées et dessous du matelas',
        'Bois et tissu du sommier',
        'Tête de lit et trous de vis du cadre',
        'Divan, fauteuil et chaise près du lit',
        'Derrière les plinthes chauffantes et les prises de courant',
        'Cadres, affiches et papier peint décollé',
        'Valises, sacs, livres et réveille-matin',
      ],
      health: [
        "Les punaises de lit ne sont pas reconnues pour transmettre des maladies, selon Santé Canada. Leurs piqûres démangent et peuvent mettre jusqu'à 14 jours à paraître. Évitez de vous gratter pour ne pas les infecter. Les réactions graves sont rares. Si la peau s'infecte ou enfle beaucoup, appelez Info-Santé au 811.",
        "Le manque de sommeil et l'anxiété sont les effets les plus courants. Avoir des punaises ne veut pas dire que votre logement est sale. La chaleur et le sang les attirent.",
        "Les mauvais produits font aussi des dégâts. La santé publique de Montréal déconseille les insecticides en vente libre, qui peuvent irriter la peau et les poumons et faire fuir les punaises ailleurs dans l'immeuble. Pour une exposition à un pesticide, appelez le Centre antipoison au 1 800 463-5060.",
      ],
      prevention: [
        { title: 'Méfiez-vous des meubles usagés', text: "Ne ramassez ni matelas, ni sommier, ni divan au bord du trottoir. Si vous prenez un meuble usagé, inspectez chaque fente à la lampe de poche et passez-le à la vapeur s'il la supporte." },
        { title: 'Emballez avant de déménager', text: "Fermez vêtements et literie dans des sacs et inspectez le camion avant de charger. Notre guide [déménager sans punaises](guide/moving-day) détaille les étapes." },
        { title: 'Gardez la valise en hauteur', text: "[À l'hôtel](guide/hotel-bed-bugs), laissez-la sur le support ou dans le bain, jamais sur le lit. Au retour, videz-la sur un plancher dur et passez le linge à la sécheuse." },
        { title: 'Fermez les sacs à la buanderie', text: 'Transportez le linge dans un sac fermé, à l\'aller comme au retour. Ne posez rien sur les chaises ou les divans.' },
        { title: 'Isolez le lit', text: "Placez-le à 15 cm du mur et mettez des intercepteurs sous les pattes. Une housse antipunaises sur le matelas et le sommier facilite l'inspection." },
        { title: 'Réduisez les cachettes', text: 'Dégagez le dessous du lit et calfeutrez les fissures autour des plinthes.' },
      ],
      extraSections: [
        {
          heading: 'Chaleur ou traitement chimique?',
          blocks: [
            "On offre les deux. On choisit après l'inspection, selon le nombre de pièces touchées, vos objets et la possibilité de traiter les logements voisins.",
            {
              table: {
                caption: 'Ce qui change entre les deux',
                head: ["Ce qu'on compare", 'Chaleur', 'Chimique'],
                rows: [
                  ['Principe', "On chauffe la pièce jusqu'à une température mortelle", 'On applique un insecticide dans les fissures, le cadre de lit et les plinthes'],
                  ['Œufs', "Meurent si l'endroit où ils sont atteint environ 50 °C", 'Résistent à plusieurs produits, donc un suivi est souvent nécessaire'],
                  ['Après le traitement', "Aucune protection : une punaise qui revient peut s'installer", 'Certains produits restent actifs quelque temps'],
                  ['Points faibles', 'Coins froids, bas des murs, piles de vêtements', 'Punaises résistantes, fissures oubliées'],
                  ['À prévoir', 'Sortir plantes, médicaments, aérosols et bougies', "Vider les tiroirs et attendre l'heure de retour"],
                ],
              },
            },
            "Aucune des deux méthodes ne suffit à elle seule. L'aspirateur, la sécheuse et la vérification des logements voisins restent nécessaires. N'essayez pas de chauffer la pièce vous-même : l'agence américaine EPA avertit que c'est dangereux et que ça ne fonctionne pas.",
          ],
        },
        {
          heading: 'Vous en voyez encore après le traitement',
          blocks: [
            "C'est possible dans les [jours qui suivent](guide/bed-bugs-after-treatment). Des œufs ont pu éclore, et certains produits prennent du temps à agir. Notez la date et l'endroit, gardez l'insecte dans un sac et prévenez-nous.",
            "Entre-temps, continuez de dormir dans votre lit, laissez les intercepteurs en place et ne lavez pas les surfaces traitées sans nous en parler. N'ajoutez pas d'insecticide du magasin.",
            "Pour la santé publique de Montréal, un traitement a réussi quand trois visites de contrôle, à 14 jours d'intervalle, ne montrent aucune punaise. Quand il échoue, les causes habituelles sont une préparation incomplète, des logements voisins traités à un autre moment ou des punaises ramenées de l'extérieur.",
          ],
        },
        {
          heading: 'Déclaration obligatoire à la Ville',
          blocks: [
            "À Montréal, un exterminateur doit [déclarer chaque traitement de punaises de lit](https://montreal.ca/demarches/declarer-une-intervention-dextermination-de-punaises-de-lit) à la Ville dans un délai de 5 jours. Le locataire n'a pas de formulaire à remplir.",
            "Un propriétaire qui a reçu l'avis doit appeler un exterminateur tout de suite et lui donner accès à tout l'immeuble. S'il ne bouge pas, le locataire peut appeler le 311.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Combien de visites faut-il pour éliminer les punaises de lit?',
          answer: "Ça dépend du nombre de pièces touchées, de la préparation et des voisins. On prévoit un deuxième traitement au besoin, parce que des œufs peuvent éclore après le premier. L'inspection sert à vous donner une réponse pour votre logement.",
        },
        {
          question: 'Est-ce que la sécheuse tue les punaises de lit?',
          answer: "Oui, c'est la meilleure méthode pour les vêtements et la literie. Réglez-la au cycle le plus chaud et comptez au moins 30 minutes, à 50 °C ou plus. Un lavage seul peut en laisser en vie.",
        },
        {
          question: 'Faut-il jeter son matelas?',
          answer: "Pas nécessairement. On peut l'aspirer, le traiter à la vapeur et l'enfermer dans une housse antipunaises. S'il est déchiré et que vous le jetez, emballez-le, tailladez-le et écrivez « punaises » dessus pour que personne ne le ramasse.",
        },
        {
          question: 'Peut-on dormir dans son lit après le traitement?',
          answer: "Oui, une fois passé le délai de retour donné par le technicien. Mettez des draps sortis de la sécheuse et gardez le lit loin du mur. Dormir ailleurs risque d'attirer les punaises dans une autre pièce.",
        },
        {
          question: 'Qui paie, le locataire ou le propriétaire?',
          answer: "Le propriétaire, par défaut. Un locataire peut devoir rembourser une partie si le tribunal juge qu'il a causé l'infestation ou nui au traitement. Notre guide [qui paie l'exterminateur](guide/who-pays-exterminator) explique les règles et l'avis écrit.",
        },
        {
          question: "Combien coûte l'extermination de punaises de lit?",
          answer: "Le prix dépend surtout du nombre de pièces à traiter, en particulier celles où on dort, et de l'ampleur de l'infestation. Un deuxième traitement peut être nécessaire, alors demandez s'il est compris. On vous donne le prix après l'inspection, avant de commencer.",
        },
      ],
    },
    en: {
      title: 'Bed bug exterminator in Montreal | SN Pest Control',
      description: 'Black spots on the mattress or bites in the morning? Signs to check, what to do tonight and how a treatment works. Free inspection. 514 582-4400.',
      heading: 'Bed bug extermination in Montreal',
      summary: 'A live bug, an empty skin or black dots along the mattress seams mean you have bed bugs. Keep sleeping in the same bedroom, do not spray anything and put one bug in a clear bag. Then call us for a free inspection.',
      imageCaption: 'Before a meal a bed bug is flat and brown. Afterward it is longer and dark red.',
      facts: [
        { label: 'Size', value: '4 to 7 mm, like an apple seed' },
        { label: 'Marks', value: 'Black dots along the seams' },
        { label: 'Active', value: 'At night' },
        { label: 'Hiding spot', value: 'A crack as thin as a credit card is enough' },
      ],
      signs: [
        {
          title: 'Black dots on the mattress',
          text: 'These are droppings. You see them on the seams, box spring and sheets, and they look like marks from a felt pen.',
        },
        { title: 'Empty skins', text: 'A young bed bug moults five times before it is an adult. The pale, light skins stay in the folds of the mattress.' },
        {
          title: 'Eggs stuck in place',
          text: 'White, about 1 mm long, glued into a crack or fold. Our guide to [bed bug eggs](guide/bed-bug-eggs) shows where to look.',
        },
        { title: 'Live bugs', text: 'They walk about as fast as an ant. They cannot jump or fly.' },
        { title: 'Small blood stains', text: 'Dots of dried blood on the sheet or pillowcase where you slept.' },
        {
          title: 'Bites in the morning',
          text: 'They look like mosquito bites, so they are not proof on their own. About 3 people in 10 do not react at all. Compare them with [other bites](guide/bed-bug-bites).',
        },
      ],
      actNow: [
        'Take a flashlight. Check the seams and underside of the mattress, the box spring, the headboard and then the baseboards.',
        'If you find an insect, slip it into a resealable bag and take a photo. Send it to us [on WhatsApp](whatsapp).',
        'If you rent, tell your landlord in writing today. The City of Montreal asks tenants not to treat the problem themselves.',
        'Put sheets and clothes in closed bags before they leave the bedroom. Run them in the dryer on the hottest cycle for at least 30 minutes.',
        'Leave the mattress and sofa where they are. Moving them, or going to sleep in the living room, can spread the problem to another room. If the sofa has them too, read [what to do with the couch](guide/bed-bugs-in-couch).',
      ],
      treatment: [
        'We check the bed, sofas, baseboards and electrical outlets to see how far they have spread. In an apartment building, we also recommend checking the units on each side, above and below. Then we explain the treatment we propose and what it costs.',
        'The products we apply are registered by Health Canada and used according to the label. People and pets must be out during the application. Montreal public health advises waiting at least 6 hours before going back in, up to 12 hours for children and people with allergies or breathing problems, and up to 24 hours for babies and pregnant women. The technician tells you exactly when you can go back in, based on the product used.',
        'Your home has to be ready before we start. This is the minimum, and the full list is in [how to prepare your home](guide/prepare-bed-bug-treatment).',
        {
          list: [
            'Put bedding, clothes and curtains through the dryer, then keep them in closed bags.',
            'Empty the drawers and closets in the bedrooms.',
            'Pull furniture away from the walls.',
            'Vacuum the mattress, box spring and baseboards, then throw the vacuum bag out inside another closed bag.',
            'Tell us if you have pets, an aquarium or someone who has trouble getting around.',
          ],
        },
        'When you return, air the place out and do not go barefoot for 48 hours. An egg can hatch up to 17 days after it is laid, so a second treatment may be needed. Ask us whether your price includes it and when the warranty applies. The warranty usually runs 30 to 90 days.',
      ],
      identification: [
        'The first insect you find in a bedroom is not always a bed bug. Fleas and carpet beetles are common suspects, and each needs a different treatment.',
        {
          table: {
            caption: 'Bed bug, flea or carpet beetle',
            head: ['What to look at', 'Bed bug', 'Flea', 'Carpet beetle'],
            rows: [
              ['Size', '4 to 7 mm', '1 to 4 mm', 'About 2.5 mm'],
              ['Shape', 'Oval and flat', 'Flat, wingless', 'Round, like a tiny ladybug'],
              ['Colour', 'Brown, red after a meal', 'Dark brown to reddish brown', 'Black, or patchy white and brown'],
              ['Movement', 'Walks', 'Jumps up to 20 cm high', 'Walks, often along windowsills'],
              ['Where you find it', 'Mattress, box spring, headboard', 'On the pet and its bed', 'Rugs, closets, wool'],
              ['What gives it away', 'Black dots along the seams', "Black specks in the pet's fur", 'Hairy larvae and holes in wool'],
            ],
          },
        },
        'If you have a cat or dog that keeps scratching, start with [fleas](pest/fleas).',
      ],
      lifecycle: [
        { title: 'Egg', text: 'It hatches 6 to 17 days after it is laid. The warmer the bedroom, the faster it goes.' },
        { title: 'Young bed bug', text: 'It is 1.5 mm long when it hatches and needs a blood meal before each of its five moults.' },
        { title: 'Adult', text: 'It is ready to breed after 5 to 8 weeks. A female lays 1 to 7 eggs a day and at least 200 in her life, according to Health Canada.' },
        { title: 'Without feeding', text: 'It survives several months, sometimes more than a year in the cold. Leaving home for a few weeks will not fix anything.' },
      ],
      hidingPlaces: [
        'Mattress seams, handles and underside',
        'The wood and fabric of the box spring',
        'The headboard and screw holes in the frame',
        'A sofa, armchair or chair near the bed',
        'Behind baseboard heaters and electrical outlets',
        'Picture frames, posters and peeling wallpaper',
        'Suitcases, bags, books and alarm clocks',
      ],
      health: [
        'Bed bugs are not known to spread disease, according to Health Canada. Their bites itch and can take up to 14 days to show. Try not to scratch, so they do not get infected. A severe reaction is rare. If the skin becomes infected or swells a lot, call Info-Santé at 811.',
        'Poor sleep and anxiety are the most common effects. Having bed bugs does not mean your home is dirty. They are drawn by warmth and blood.',
        'The wrong product does harm too. Montreal public health advises against over-the-counter insecticides, which can irritate skin and lungs and drive the bugs into other parts of the building. If someone is exposed to a pesticide, call the Quebec Poison Control Centre at 1 800 463-5060.',
      ],
      prevention: [
        { title: 'Be careful with used furniture', text: 'Leave mattresses, box springs and sofas on the curb. If you do take a used piece, check every crack with a flashlight and steam it if the finish allows.' },
        { title: 'Bag everything before a move', text: 'Close clothes and bedding in bags and look over the truck before you load it. Our guide to [moving without bed bugs](guide/moving-day) goes through the steps.' },
        { title: 'Keep your suitcase off the bed', text: '[At a hotel](guide/hotel-bed-bugs), leave it on the rack or in the bathtub, never on the bed. Back home, unpack on a hard floor and put the clothes through the dryer.' },
        { title: 'Close bags at the laundromat', text: 'Carry laundry in a closed bag both ways. Do not put anything down on the chairs or sofas.' },
        { title: 'Isolate the bed', text: 'Keep it 15 cm from the wall and put interceptors under the legs. A bed bug cover on the mattress and box spring makes checking easier.' },
        { title: 'Leave fewer hiding spots', text: 'Clear out the space under the bed and caulk the cracks around the baseboards.' },
      ],
      extraSections: [
        {
          heading: 'Heat or chemical treatment?',
          blocks: [
            'We offer both. We choose after the inspection, based on how many rooms are affected, what you own and whether the neighbouring units can be treated.',
            {
              table: {
                caption: 'How the two compare',
                head: ['What changes', 'Heat', 'Chemical'],
                rows: [
                  ['How it works', 'The room is heated to a lethal temperature', 'Insecticide goes into cracks, the bed frame and baseboards'],
                  ['Eggs', 'Die if their hiding spot reaches about 50 °C', 'Survive several products, so a follow-up is often needed'],
                  ['Afterward', 'No protection: a bug that comes back can settle in', 'Some products keep working for a while'],
                  ['Weak points', 'Cold corners, the bottom of walls, piles of clothes', 'Resistant bugs, cracks that were missed'],
                  ['What to plan for', 'Taking out plants, medication, aerosols and candles', 'Emptying drawers and waiting for the return time'],
                ],
              },
            },
            'Neither works alone. You still need the vacuum, the dryer and a check of the neighbouring units. Do not try to heat the room yourself. The US Environmental Protection Agency warns that it is dangerous and does not work.',
          ],
        },
        {
          heading: 'If you still see bed bugs after treatment',
          blocks: [
            'It can happen in the [days that follow](guide/bed-bugs-after-treatment). Eggs may have hatched, and some products take time to act. Write down the date and place, keep the bug in a bag and let us know.',
            'Until then, keep sleeping in your bed, leave the interceptors in place and do not wash treated surfaces without checking with us. Do not add store-bought insecticide.',
            'Montreal public health considers a treatment successful when three follow-up inspections, 14 days apart, find no bed bugs. When a treatment fails, the usual causes are incomplete preparation, neighbouring units treated at a different time or bugs brought back in from outside.',
          ],
        },
        {
          heading: 'Mandatory declaration to the City',
          blocks: [
            'In Montreal, an exterminator must [declare every bed bug treatment](https://montreal.ca/en/declare-bedbug-extermination-work) to the City within 5 days. The tenant has no form to fill out.',
            'Once notified, the landlord must call an exterminator right away and give them access to the whole building. If nothing happens, the tenant can call 311.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How many visits does it take to get rid of bed bugs?',
          answer: 'It depends on how many rooms are affected, the preparation and the neighbours. We plan a second treatment if needed, because eggs can hatch after the first. After the inspection, we can tell you what to expect in your home.',
        },
        {
          question: 'Does the dryer kill bed bugs?',
          answer: 'Yes, and it is the best method for clothes and bedding. Set it to the hottest cycle for at least 30 minutes, at 50 °C or more. Washing alone can leave some alive.',
        },
        {
          question: 'Do I have to throw out my mattress?',
          answer: 'Not necessarily. It can be vacuumed, steamed and sealed in a bed bug cover. If it is torn and you do get rid of it, wrap it, slash it and write "bed bugs" on it so nobody takes it home.',
        },
        {
          question: 'Can I sleep in my bed after the treatment?',
          answer: 'Yes, once the return time given by the technician has passed. Use sheets fresh from the dryer and keep the bed away from the wall. Sleeping elsewhere may draw the bugs into another room.',
        },
        {
          question: 'Who pays, the tenant or the landlord?',
          answer: 'The landlord, by default. A tenant may have to pay some of it back if the tribunal finds they caused the infestation or got in the way of treatment. Our guide on [who pays the exterminator](guide/who-pays-exterminator) covers the rules and the written notice.',
        },
        {
          question: 'How much does bed bug treatment cost?',
          answer: 'It depends mostly on how many rooms need treatment, bedrooms above all, and on how far the infestation has spread. A second treatment may be needed, so ask whether it is included. You get the price after the inspection, before we start.',
        },
      ],
    },
  },
};

export default bedBugs;
