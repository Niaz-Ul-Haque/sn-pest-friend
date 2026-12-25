import type { Pest } from '../types';

const clothesMoths: Pest = {
  updated: '2026-12-24',
  related: ['pest/pantry-moths', 'pest/carpet-beetles', 'pest/silverfish', 'guide/moving-day'],
  sources: [
    { label: 'University of California IPM, clothes moths', url: 'https://ipm.ucanr.edu/home-and-landscape/clothes-moths/' },
    { label: 'Penn State Extension, clothes moth', url: 'https://extension.psu.edu/clothes-moth' },
    { label: 'Protégez-Vous, faites fuir les mites de vos tiroirs', url: 'https://www.protegez-vous.ca/habitation/faites-fuir-les-mites-de-vos-tiroirs' },
    { label: 'Gouvernement du Québec, entretenir des textiles', url: 'https://www.quebec.ca/culture/patrimoine-archeologie/proteger/conserver-restaurer/conservation-preventive/objets-valeur/textiles' },
    { label: 'Institut canadien de conservation, lutte contre les insectes par exposition au froid', url: 'https://www.canada.ca/fr/institut-conservation/services/publications-conservation-preservation/notes-institut-canadien-conservation/lutte-contre-insectes-exposition-froid.html' },
  ],
  text: {
    fr: {
      title: 'Mites de vêtements à Montréal : signes et traitement',
      description: 'Des trous dans vos lainages? Ce sont les larves de la mite de vêtements. Quoi laver, à quelle température, combien de temps congeler et quand nous appeler.',
      heading: 'Mites de vêtements : arrêter les trous dans vos lainages',
      summary: "Les larves de la mite de vêtements mangent la laine, la soie, la fourrure et les plumes. Videz la garde-robe, lavez à l'eau chaude, nettoyez à sec ou congelez chaque lainage, puis passez l'aspirateur dans les fentes. Un papillon qui vole dans la cuisine est plutôt une [mite alimentaire](pest/pantry-moths).",
      imageCaption: 'La mite de vêtements est dorée et unie. Elle fuit la lumière et reste près des lainages.',
      facts: [
        { label: 'Taille', value: '6 à 8 mm, ailes repliées' },
        { label: 'Couleur', value: 'Doré uni, touffe rousse sur la tête' },
        { label: 'Mange', value: 'Laine, soie, fourrure, plumes, feutre' },
        { label: 'Ce qui la tue', value: "Eau à 49 °C, nettoyage à sec ou congélation" },
      ],
      signs: [
        {
          title: 'Des petits trous dispersés',
          text: "Regardez sous le col, à l'intérieur des poignets et dans les plis. Les larves mangent à l'abri de la lumière.",
        },
        {
          title: 'De la soie sur le tissu',
          text: 'Des tubes ou des plaques de fils blancs collés à la laine, avec des grains de la couleur du vêtement mêlés dedans.',
        },
        {
          title: 'Des étuis qui se déplacent',
          text: "Une des deux espèces transporte un fourreau de soie long de 1 cm environ. Il prend la teinte du tissu mangé, alors on le confond avec une mousse.",
        },
        {
          title: 'Un petit papillon doré qui se sauve',
          text: 'Il volette près de la garde-robe ou court se cacher dans un pli quand vous allumez.',
        },
      ],
      actNow: [
        "Sortez tout de la garde-robe touchée. Examinez chaque morceau de laine, de soie, de fourrure et de duvet, coutures comprises.",
        "Lavez à 49 °C ou plus, de 20 à 30 minutes, ce qui le supporte. Envoyez le reste au nettoyeur ou au congélateur.",
        'Brossez dehors, au soleil, ce que vous ne pouvez ni laver ni congeler. Insistez sur les plis et les poches.',
        "Passez l'aspirateur sur les tablettes, dans les fentes, le long des plinthes et dans la grille de chauffage, puis videz-le dehors.",
        'Remettez seulement les vêtements traités, dans des housses ou des bacs fermés.',
      ],
      treatment: [
        "Trois chandails troués et une garde-robe à vider, vous pouvez régler ça vous-même. Le nettoyeur et l'aspirateur font le travail. Une visite se justifie quand les mites sont dans plusieurs pièces, dans un tapis de laine mur à mur ou dans un meuble rembourré, ou quand les papillons reviennent après un ménage complet.",
        "Sur place, on cherche ce qui les nourrit hors de la garde-robe. Un vieux nid de guêpes, des insectes morts dans un mur ou des poils de chien tassés sous une plinthe suffisent. Au besoin, on traite les fentes et le pourtour des tapis avec un produit homologué par Santé Canada. Aucun insecticide ne va sur les vêtements ni sur la literie.",
        "Vous sortez avec vos animaux pendant l'application, et le technicien vous dit quand revenir. Le prix pour les mites n'est pas affiché : on vous le donne [au téléphone](contact) après quelques questions sur les pièces touchées.",
      ],
      identification: [
        "Pour distinguer les deux mites, regardez où elles sont et la couleur de leurs ailes. La mite de vêtements ne s'intéresse pas à votre farine, et la mite alimentaire laisse vos chandails tranquilles.",
        {
          table: {
            caption: 'Mite de vêtements ou mite alimentaire',
            head: ['Indice', 'Mite de vêtements', 'Mite alimentaire'],
            rows: [
              ['Où', 'Garde-robe, tiroirs, tapis de laine', 'Cuisine, garde-manger, plafond'],
              ['Ailes', 'Dorées, unies', 'Grises près du corps, brun cuivré au bout'],
              ['Taille au repos', '6 à 8 mm', '8 à 10 mm'],
              ['Comportement', 'Fuit la lumière, volette sur place', 'Vole dans la pièce, surtout le soir'],
              ['Larve', 'Blanche, dans un tube ou un étui de soie', 'Blanchâtre ou rosée, dans la nourriture'],
              ['Quoi faire', 'Laver ou congeler les lainages', "Jeter l'aliment infesté"],
            ],
          },
        },
        "Pas de soie, mais des peaux brunes et poilues? Vous avez sans doute des [anthrènes](pest/carpet-beetles).",
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle en pond de 40 à 50 en deux ou trois semaines. Par temps chaud, ils éclosent en 4 à 10 jours." },
        { title: 'Larve', text: 'Elle mange de 35 jours à deux ans et demi, selon la température et la nourriture.' },
        { title: 'Cocon', text: "Il dure de 8 à 10 jours l'été, de 3 à 4 semaines l'hiver." },
        { title: 'Papillon', text: "Il ne troue rien. La femelle pond près des lainages, puis meurt. Dans un logement chauffé, comptez environ deux générations par année." },
      ],
      hidingPlaces: [
        'Sous les cols, dans les poignets et au fond des poches',
        'Fentes du plancher et des tablettes de la garde-robe',
        'Tapis de laine, là où un meuble le couvre',
        'Plis des fauteuils et des divans rembourrés',
        'Plinthes et retours d\'air où les poils d\'animaux se tassent',
        'Feutres de piano et brosses en poils naturels',
      ],
      health: [
        "La mite de vêtements ne pique pas. Elle abîme des vêtements, des tapis et parfois un piano.",
        "Le produit qu'on achète pour la chasser pose plus de problèmes. Le gouvernement du Québec déconseille les boules à mites, parce qu'elles sont dangereuses pour la santé. Elles tuent seulement dans un contenant étanche. Accrochées dans une garde-robe, elles laissent les larves continuer de manger pendant que vous respirez les vapeurs.",
      ],
      prevention: [
        { title: "Lavez avant de ranger", text: "Les larves préfèrent un tissu taché de sueur ou de nourriture. Un manteau porté tout l'hiver se nettoie avant d'aller au fond de la garde-robe." },
        { title: 'Fermez hermétiquement', text: 'Un bac de plastique à joint ou une housse bien fermée protège mieux que n\'importe quelle odeur.' },
        { title: 'Isolez les achats usagés', text: "Un manteau de friperie ou un tapis de laine passe au nettoyeur ou au congélateur avant d'entrer dans la garde-robe." },
        { title: 'Faites bouger les lainages', text: "Deux ou trois fois par année, sortez-les, secouez-les et brossez-les à la lumière." },
        { title: 'Posez un piège à phéromones', text: "Il attire seulement les mâles. Il ne règle pas une infestation, mais il vous dit tôt qu'elle commence." },
      ],
      extraSections: [
        {
          heading: 'Laver, nettoyer à sec ou congeler?',
          blocks: [
            {
              list: [
                "Eau chaude : 49 °C ou plus pendant 20 à 30 minutes. Bon pour les couvertures et les tissus solides, trop chaud pour bien des lainages.",
                'Nettoyage à sec : la solution pour les complets, les manteaux et la laine fine.',
                "Congélateur : une semaine à -20 °C dans un sac scellé, selon l'Institut canadien de conservation. Si vous ne connaissez pas la température de votre congélateur, laissez deux semaines, la durée que recommande Québec.",
                'Chaleur sèche : au moins 30 minutes à plus de 49 °C, si le tissu ne rétrécit pas.',
              ],
            },
            "Après la congélation, laissez le sac fermé une journée à la température de la pièce. Sinon, l'humidité se condense sur la laine froide.",
          ],
        },
        {
          heading: 'Cèdre et lavande',
          blocks: [
            "L'huile du cèdre peut tuer de très petites larves, pas les grosses, et elle s'épuise après quelques années. Un coffre protège surtout parce qu'il ferme bien. Québec le déconseille d'ailleurs pour les textiles de valeur : ce bois est acide et peut jaunir le tissu.",
            "Protégez-Vous suggère des sachets de lavande, une odeur que les mites n'aiment pas. À notre connaissance, rien ne montre que la lavande tue les larves déjà installées. Lavez d'abord, parfumez ensuite si vous aimez l'odeur.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les mites mangent le coton?',
          answer: "Rarement. Le coton propre et les tissus synthétiques ne les nourrissent pas. Un coton très taché ou mélangé à de la laine peut y passer. Si vos t-shirts de coton ont des trous, cherchez une autre cause, comme l'usure ou un accroc. L'Université Cornell donne l'exemple de la boucle d'une ceinture de sécurité ou d'un bouton de pantalon appuyé contre le comptoir. Le guide sur les [mites de vêtements](guide/get-rid-of-clothes-moths) compare les trous.",
        },
        {
          question: 'Les mites de vêtements disparaissent-elles en hiver?',
          answer: "Pas dans un logement chauffé. Les cocons mettent plus de temps à éclore, mais les larves continuent de manger.",
        },
        {
          question: "J'ai vu un seul papillon. Est-ce grave?",
          answer: "Regardez d'abord où il était. Près d'une garde-robe, vérifiez les lainages le jour même, parce que le papillon reste habituellement tout près de l'endroit où il est né. Dans la cuisine, ouvrez plutôt la farine et les noix.",
        },
        {
          question: 'Faut-il jeter les vêtements troués?',
          answer: "Non, sauf si le trou les rend inutilisables. Une fois lavé, nettoyé ou congelé, le vêtement ne contient plus rien de vivant et peut être reprisé.",
        },
        {
          question: 'Combien coûte un traitement contre les mites?',
          answer: "Le prix dépend du nombre de pièces et de la présence de tapis ou de meubles touchés, alors on le donne par téléphone. L'inspection et la soumission ne coûtent rien. Les services à prix affiché sont sur la page des [prix](prices).",
        },
      ],
    },
    en: {
      title: 'Clothes moths in Montreal: signs and treatment',
      description: 'Holes in your wool sweaters? Clothes moth larvae made them. What to wash and how hot, how long to freeze it, and when a visit from us is worth paying for.',
      heading: 'Clothes moths: stop the holes in your wool',
      summary: 'Clothes moth larvae eat wool, silk, fur and feathers. Empty the closet, wash each woollen in hot water, dry-clean it or freeze it, then vacuum the cracks. A moth flying around the kitchen is more likely a [pantry moth](pest/pantry-moths).',
      imageCaption: 'Clothes moths are plain gold. They avoid light and stay close to the wool.',
      facts: [
        { label: 'Size', value: '6 to 8 mm, wings folded' },
        { label: 'Colour', value: 'Plain gold, reddish tuft on the head' },
        { label: 'Eats', value: 'Wool, silk, fur, feathers, felt' },
        { label: 'What kills it', value: '49 °C water, dry cleaning or freezing' },
      ],
      signs: [
        {
          title: 'Small scattered holes',
          text: 'Check under collars, inside cuffs and along folds. Larvae feed where it is dark.',
        },
        {
          title: 'Silk on the fabric',
          text: 'Tubes or patches of white thread stuck to the wool, with grains the colour of the garment mixed in.',
        },
        {
          title: 'Cases that move',
          text: 'One of the two species carries a silk case about 1 cm long. It takes on the colour of the fabric it eats, so it passes for lint.',
        },
        {
          title: 'A small gold moth running away',
          text: 'It flutters near the closet or scurries into a fold when you turn on the light.',
        },
      ],
      actNow: [
        'Take everything out of the affected closet. Check each piece of wool, silk, fur and down, seams included.',
        'Wash what can take it at 49 °C or hotter for 20 to 30 minutes. Send the rest to the dry cleaner or the freezer.',
        'If something cannot be washed or frozen, brush it outside in the sun. Work on the folds and pockets.',
        'Vacuum shelves, cracks, baseboards and the heating vent, then empty the vacuum outside.',
        'Put back treated clothes only, in garment bags or closed bins.',
      ],
      treatment: [
        'Three chewed sweaters and one closet to empty is a job you can do yourself. The dry cleaner and the vacuum will handle it. A visit makes sense when moths are in several rooms, in wall-to-wall wool carpet or in upholstered furniture, or when they come back after a full cleaning.',
        'On site, we look for whatever is feeding them outside the closet. An old wasp nest, dead insects in a wall or dog hair packed under a baseboard is enough to feed them. If needed, we treat cracks and carpet edges with a product registered by Health Canada. No insecticide goes on clothing or bedding.',
        'You and your pets leave during the application, and the technician tells you when to return. We do not post a price for moths. You get it [by phone](contact) after a few questions about the rooms affected.',
      ],
      identification: [
        'You can tell the two moths apart by where you see them and by the colour of the wings. A clothes moth has no interest in your flour, and a pantry moth leaves your sweaters alone.',
        {
          table: {
            caption: 'Clothes moth or pantry moth',
            head: ['Clue', 'Clothes moth', 'Pantry moth'],
            rows: [
              ['Where', 'Closet, drawers, wool rugs', 'Kitchen, pantry, ceiling'],
              ['Wings', 'Gold, one colour', 'Grey near the body, coppery brown at the ends'],
              ['Size at rest', '6 to 8 mm', '8 to 10 mm'],
              ['Behaviour', 'Avoids light, flutters in one spot', 'Flies around the room, mostly in the evening'],
              ['Larva', 'White, in a silk tube or case', 'Off-white or pinkish, inside food'],
              ['What to do', 'Wash or freeze the wool', 'Throw out the infested food'],
            ],
          },
        },
        'No silk, but brown hairy skins? You probably have [carpet beetles](pest/carpet-beetles).',
      ],
      lifecycle: [
        { title: 'Egg', text: 'A female lays 40 to 50 eggs over two or three weeks. In warm weather they hatch in 4 to 10 days.' },
        { title: 'Larva', text: 'It feeds for anywhere between 35 days and two and a half years, depending on temperature and food.' },
        { title: 'Cocoon', text: 'It lasts 8 to 10 days in summer and 3 to 4 weeks in winter.' },
        { title: 'Moth', text: 'It makes no holes. The female lays her eggs near wool, then dies. A heated home sees about two generations a year.' },
      ],
      hidingPlaces: [
        'Under collars, inside cuffs and at the bottom of pockets',
        'Cracks in the closet floor and shelves',
        'Wool carpet, wherever furniture covers it',
        'Folds in upholstered chairs and couches',
        'Baseboards and air returns where pet hair packs in',
        'Piano felts and natural bristle brushes',
      ],
      health: [
        'Clothes moths do not bite. They damage clothing, rugs and the occasional piano.',
        'Do not use mothballs. The Quebec government advises against them because they are dangerous to your health. They only kill inside an airtight container. Hung in a closet, they let larvae keep eating while you breathe the fumes.',
      ],
      prevention: [
        { title: 'Wash before storing', text: 'Larvae prefer fabric stained with sweat or food. A coat worn all winter gets cleaned before it goes to the back of the closet.' },
        { title: 'Seal it', text: 'A plastic bin with a gasket or a tightly closed garment bag protects better than any scented product.' },
        { title: 'Quarantine second-hand finds', text: 'A thrift store coat or a wool rug goes to the cleaner or the freezer before it goes near your closet.' },
        { title: 'Move your woollens around', text: 'Two or three times a year, take them out, shake them and brush them in daylight.' },
        { title: 'Set a pheromone trap', text: 'It attracts males only. It will not end an infestation, but it tells you early that one has started.' },
      ],
      extraSections: [
        {
          heading: 'Wash, dry-clean or freeze?',
          blocks: [
            {
              list: [
                'Hot water: 49 °C or more for 20 to 30 minutes. Good for blankets and sturdy blends, too hot for many woollens.',
                'Dry cleaning: the answer for suits, coats and fine wool.',
                'Freezer: one week at -20 °C in a sealed bag, according to the Canadian Conservation Institute. If you do not know how cold your freezer gets, leave it two weeks, the time Quebec recommends.',
                'Dry heat: at least 30 minutes above 49 °C, if the fabric will not shrink.',
              ],
            },
            'After freezing, leave the bag closed at room temperature for a day. Otherwise moisture condenses on the cold wool.',
          ],
        },
        {
          heading: 'Cedar and lavender',
          blocks: [
            'Cedar oil can kill very small larvae but does nothing to the big ones, and it loses strength after a few years. A chest protects mostly because it closes tightly. Quebec advises against cedar for valuable textiles because the wood is acidic and can yellow the fabric.',
            'The consumer magazine Protégez-Vous suggests lavender sachets, a smell moths dislike. We found no source saying lavender kills larvae that have already moved in. Wash first, then add a sachet if you like the smell.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do clothes moths eat cotton?',
          answer: 'Rarely. Clean cotton and synthetics do not feed them. Heavily stained cotton, or cotton blended with wool, can be eaten. If your cotton T-shirts have holes, look for another cause, such as wear or a snag. Cornell University gives the examples of a seat belt buckle or a pant button pressed against the counter. Our guide on [getting rid of clothes moths](guide/get-rid-of-clothes-moths) compares the holes.',
        },
        {
          question: 'Do clothes moths go away in winter?',
          answer: 'Not in a heated home. Cocoons take longer to open, but larvae keep eating.',
        },
        {
          question: 'I saw one moth. Is that a problem?',
          answer: 'Start with where it was. If it was near a closet, check the woollens that day, because these moths usually stay close to where they hatched. If it was in the kitchen, open the flour and the nuts instead.',
        },
        {
          question: 'Do I have to throw out clothes with holes?',
          answer: 'Only if the hole makes them unwearable. Once a garment has been washed, dry-cleaned or frozen, nothing in it is alive and it can be mended.',
        },
        {
          question: 'How much does clothes moth treatment cost?',
          answer: 'It depends on the number of rooms and whether carpet or furniture is affected, so we give the price by phone. The inspection and quote cost nothing. Services with a posted price are on our [prices](prices) page.',
        },
      ],
    },
  },
};

export default clothesMoths;
