import type { Pest } from '../types';

const earwigs: Pest = {
  updated: '2026-12-24',
  related: ['pest/woodlice', 'pest/spiders', 'pest/centipedes', 'guide/pest-calendar'],
  sources: [
    { label: 'Espace pour la vie, perce-oreilles', url: 'https://espacepourlavie.ca/insectes-arthropodes/perce-oreilles' },
    { label: 'Santé Canada, perce-oreilles', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/perce-oreilles.html' },
    { label: 'Health Canada, earwigs', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/earwigs.html' },
    { label: 'Penn State Extension, European earwigs', url: 'https://extension.psu.edu/european-earwigs' },
    { label: 'City of Montreal, pesticide use', url: 'https://montreal.ca/en/topics/pesticide-use' },
  ],
  text: {
    fr: {
      title: 'Perce-oreilles à Montréal : quoi faire en été',
      description: "Le perce-oreille n'entre pas dans les oreilles et mange surtout des débris au jardin. Comment le piéger, quand il entre dans la maison et quoi boucher.",
      heading: 'Perce-oreilles dans la maison et au jardin',
      summary: "Le perce-oreille (forficule) peut pincer si vous le prenez dans la main, mais il ne cherche pas vos oreilles. Il vit dehors et entre par accident, surtout en juin et en juillet. Posez des pièges près de la fondation, retirez les débris humides et bouchez le bas des portes.",
      imageAlt: "Perce-oreille commun avec ses deux pinces au bout de l'abdomen",
      imageCaption: 'Les pinces du mâle sont courbées, celles de la femelle sont presque droites.',
      facts: [
        { label: 'Taille', value: '15 à 20 mm' },
        { label: 'Danger', value: 'Peut pincer si on le manipule' },
        { label: 'Entre dans la maison', value: 'Surtout en juin et en juillet' },
        { label: 'Vit', value: 'Dehors, sous ce qui est humide' },
      ],
      signs: [
        {
          title: 'Des pinces au bout du corps',
          text: "Aucun autre insecte de la maison n'en a de pareilles. Si vous voyez deux pinces brunes à l'arrière, c'est un perce-oreille.",
        },
        {
          title: 'Un ou deux par matin, au même endroit',
          text: "Près d'une porte-patio, dans la buanderie, sous un tapis d'entrée. L'accès est à quelques pas.",
        },
        {
          title: 'Un groupe sous un pot de fleurs',
          text: "Soulevez les pots, les planches et le bac de compost le long du mur. S'ils sont des dizaines dehors, il y en aura toujours quelques-uns dedans.",
        },
        {
          title: 'Des feuilles et des pétales grugés',
          text: "Vérifiez la nuit, à la lampe de poche. Les limaces font des trous semblables, mais elles laissent une trace luisante.",
        },
      ],
      actNow: [
        "Aspirez ceux qui sont dans la maison, ou balayez-les dans un contenant d'eau savonneuse.",
        "Roulez des bandes de carton ondulé, attachez-les avec un élastique et laissez-les debout au sol près de la fondation pour la nuit.",
        "Le matin, secouez les rouleaux au-dessus d'un seau d'eau savonneuse. Recommencez tous les jours, ou au moins deux fois par semaine.",
        "Ramassez les feuilles, les planches et les pots appuyés contre le mur.",
        "Secouez dehors les fleurs coupées et les légumes du jardin avant de les rentrer.",
      ],
      treatment: [
        "Quelques perce-oreilles en juin ne justifient pas un traitement. Ils sont entrés par erreur. Santé Canada recommande de s'attaquer à la source, dehors, parce que c'est la solution qui dure.",
        "Appelez-nous si vous en trouvez chaque jour malgré les pièges, dans plusieurs pièces ou dans les lits. On fait le tour de la fondation, on repère les accès et les endroits humides, puis on applique au besoin un produit homologué par Santé Canada le long des plinthes et des tuyaux. Tout le monde sort pendant l'application. Le meilleur moment est juin ou le début de juillet, quand ils sont jeunes. Plus tard en été, ça fonctionne moins bien.",
        "Dehors, la [Ville de Montréal](https://montreal.ca/en/topics/pesticide-use) encadre l'usage des pesticides et en interdit plusieurs. On commence donc par les pièges et le nettoyage. Pour la visite, dégagez un passage le long des murs, à l'intérieur comme à l'extérieur, et gardez une photo des endroits où vous en trouvez.",
      ],
      identification: [
        "Le perce-oreille est brun rougeâtre, luisant et aplati, avec des pattes jaunâtres. Ses antennes font environ la moitié de la longueur du corps. Il a des ailes, mais vole rarement.",
        {
          table: {
            caption: 'Perce-oreille ou autre insecte brun',
            head: ['Insecte', 'Taille', 'Au bout du corps', 'Où on le trouve'],
            rows: [
              ['Perce-oreille mâle', '15 à 20 mm', 'Pinces fortes et courbées', 'Jardin, seuil de porte, sous-sol'],
              ['Perce-oreille femelle', '15 à 20 mm', 'Pinces plus petites, presque droites', 'Jardin, seuil de porte, sous-sol'],
              ['[Coquerelle germanique](pest/cockroaches)', '13 à 16 mm', 'Pas de pinces, deux lignes foncées derrière la tête', 'Cuisine et salle de bain, toute l\'année'],
              ["[Poisson d'argent](pest/silverfish)", '10 à 15 mm', 'Trois filaments fins', 'Salle de bain et buanderie'],
            ],
          },
        },
        "La coquerelle est la confusion à éviter. Un perce-oreille vit dehors, une coquerelle se multiplie dans la cuisine. En cas de doute, envoyez-nous une photo par WhatsApp.",
      ],
      lifecycle: [
        { title: 'Œufs', text: "La femelle pond de 30 à 55 œufs dans un trou du sol et monte la garde. Pondus dans la terre froide, ils mettent environ 70 jours à éclore." },
        { title: 'Juin', text: "Les jeunes quittent le nid et cherchent leur nourriture la nuit. C'est à ce moment-là que les premiers entrent dans les maisons." },
        { title: 'Août et septembre', text: "Ils sont adultes et s'accouplent. Il y a une génération par année, parfois avec deux pontes." },
        { title: 'Hiver', text: "Les adultes passent l'hiver dans le sol. Un perce-oreille vit environ un an." },
      ],
      hidingPlaces: [
        'Sous les pots, les dalles et les planches',
        'Dans le paillis et les feuilles mortes contre la fondation',
        'Sous une galerie ou un tapis extérieur',
        'Autour d\'une gouttière ou d\'un robinet qui fuit',
        'Dans les fentes du seuil de porte et du revêtement',
        'Dans la buanderie et le sous-sol, sous les tapis',
      ],
      health: [
        "Santé Canada dit qu'il ne représente pas de danger direct pour l'humain. Les mâles peuvent pincer fort quand on les manipule, selon [Espace pour la vie](https://espacepourlavie.ca/insectes-arthropodes/perce-oreilles). Utilisez un balai ou un papier au lieu de vos doigts.",
        "Quand on le dérange, il peut aussi dégager une mauvaise odeur. On en trouve parfois dans le linge, le pain ou les draps, parce qu'il se glisse dans la première fente sombre qu'il rencontre.",
      ],
      prevention: [
        { title: 'Asséchez le pied du mur', text: 'Réparez les gouttières et les robinets extérieurs qui coulent, et envoyez l\'eau loin de la fondation.' },
        { title: 'Dégagez la fondation', text: 'Tassez les feuilles, le bois et les pots à l\'écart du mur. Le compost aussi.' },
        { title: 'Bouchez le bas des portes', text: "Posez un coupe-froid neuf sur la porte-patio et la porte du sous-sol. Si vous voyez le jour en dessous, ils passent." },
        { title: 'Calfeutrez avant juin', text: 'Fermez les fentes autour des fenêtres du sous-sol et des tuyaux qui traversent le mur.' },
        { title: 'Piégez tôt', text: "Commencez au printemps. Les jeunes sont regroupés près du nid et il y en a moins à attraper en juillet." },
      ],
      extraSections: [
        {
          heading: 'Trois pièges à faire soi-même',
          blocks: [
            {
              list: [
                "Roulez du carton ondulé, attachez-le et posez-le debout près des plantes. Ils s'y cachent à l'aube.",
                "Remplissez un pot de fleurs de papier journal humide, retournez-le et soulevez un bord avec un caillou.",
                "Gardez un peu d'huile au fond d'une boîte de thon et enfoncez-la dans la terre jusqu'au rebord. L'odeur de poisson les attire.",
              ],
            },
            "Relevez les pièges le matin et videz-les dans l'eau savonneuse. N'en mettez pas à l'huile dans la maison : Santé Canada déconseille les appâts à l'intérieur.",
          ],
        },
        {
          heading: 'Les perce-oreilles au jardin',
          blocks: [
            "Le perce-oreille mange des pousses tendres et des pétales, mais aussi des pucerons et des œufs de limaces. Penn State juge ses dégâts au jardin habituellement minimes. Espace pour la vie conseille de réduire leur nombre sans chercher à les éliminer.",
            "Si vos semis disparaissent, sortez avec une lampe de poche avant de les accuser. Commencer le potager tôt aide aussi, parce que les plants sont plus gros quand les perce-oreilles sortent en juin.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les perce-oreilles entrent dans les oreilles?',
          answer: "Non, c'est une vieille croyance. Ils cherchent des petites cavités sombres, et l'Insectarium admet que l'un d'eux s'est peut-être déjà réfugié dans une oreille par exception. Votre oreille ne fait pas partie de leurs habitats.",
        },
        {
          question: 'Est-ce que les perce-oreilles pincent?',
          answer: "Oui, si vous les prenez dans la main. Le mâle peut pincer fort avec ses pinces courbées. Il s'en sert surtout pour se défendre et pour attraper ses proies.",
        },
        {
          question: 'Pourquoi y a-t-il autant de perce-oreilles cet été?',
          answer: "Les étés chauds et humides leur conviennent, et chaque femelle pond des dizaines d'œufs. Regardez aussi votre terrain : du paillis épais, des feuilles ou une gouttière qui coule près du mur en gardent beaucoup au même endroit.",
        },
        {
          question: 'Comment se débarrasser des perce-oreilles dans la maison?',
          answer: "Aspirez-les, puis cherchez l'accès le plus proche et bouchez-le. Mettez des pièges de carton dehors, le long du mur. Tant que l'extérieur reste humide et encombré, d'autres vont entrer.",
        },
        {
          question: 'Les perce-oreilles vont-ils se reproduire chez moi?',
          answer: "C'est peu probable. La femelle pond dans le sol. Ceux que vous voyez viennent du terrain et sont entrés par accident.",
        },
        {
          question: 'Combien coûte un traitement contre les perce-oreilles?',
          answer: "À partir de 100 $ pour un logement, taxes incluses. L'inspection et la soumission sont gratuites. Les prix par type de bâtiment sont sur la page des [prix](prices).",
        },
      ],
    },
    en: {
      title: 'Earwigs in the House: What to Do in Montreal',
      description: 'Earwigs do not crawl into ears and mostly eat garden debris. How to trap them, when they come inside Montreal homes and which gaps to close first.',
      heading: 'Earwigs in the house and garden',
      summary: 'An earwig can pinch if you pick it up, but it is not after your ears. It lives outdoors and gets inside by accident, mostly in June and July. Set traps near the foundation, clear away damp debris and close the gap under your doors.',
      imageAlt: 'European earwig with two pincers at the end of its abdomen',
      imageCaption: 'Male pincers are curved. Female pincers are almost straight.',
      facts: [
        { label: 'Size', value: '15 to 20 mm' },
        { label: 'Danger', value: 'May pinch if handled' },
        { label: 'Comes indoors', value: 'Mostly June and July' },
        { label: 'Lives', value: 'Outside, under damp things' },
      ],
      signs: [
        {
          title: 'Pincers at the back end',
          text: 'No other insect in your house has them like this. Two brown pincers at the rear means earwig.',
        },
        {
          title: 'One or two each morning, same spot',
          text: 'By the patio door, in the laundry room, under the entrance mat. The way in is a few steps away.',
        },
        {
          title: 'A cluster under a flower pot',
          text: 'Lift the pots, boards and compost bin along the wall. If there are dozens outside, a few will keep turning up inside.',
        },
        {
          title: 'Chewed leaves and petals',
          text: 'Check at night with a flashlight. Slugs make similar holes, but they leave a shiny trail.',
        },
      ],
      actNow: [
        'Vacuum the ones indoors, or sweep them into a container of soapy water.',
        'Roll up strips of corrugated cardboard, hold them with an elastic and stand them on the ground near the foundation overnight.',
        'In the morning, shake the rolls out over a bucket of soapy water. Do it daily, or at least twice a week.',
        'Pick up leaves, boards and pots that lean against the wall.',
        'Shake out cut flowers and garden vegetables before you bring them in.',
      ],
      treatment: [
        'A few earwigs in June are not worth a treatment. They came in by mistake. Health Canada recommends dealing with the source outside because that is the fix that lasts.',
        'Call us if you find them every day despite the traps, in several rooms or in the beds. We walk the foundation, find the openings and the damp spots, then apply a product registered by Health Canada along baseboards and pipes if it is needed. Everyone leaves during the application. June and early July are the best time, while the earwigs are young. Later in the summer it works less well.',
        'Outdoors, the [City of Montreal](https://montreal.ca/en/topics/pesticide-use) regulates pesticides and bans several of them, so we start with traps and cleanup. For the visit, clear a path along the walls inside and out, and keep a photo of where you find them.',
      ],
      identification: [
        'Earwigs are reddish brown, shiny and flat, with yellowish legs. Their antennae are about half as long as the body. They have wings but rarely fly.',
        {
          table: {
            caption: 'Earwig or another brown insect',
            head: ['Insect', 'Size', 'At the back end', 'Where you find it'],
            rows: [
              ['Male earwig', '15 to 20 mm', 'Strong, curved pincers', 'Garden, doorsills, basement'],
              ['Female earwig', '15 to 20 mm', 'Smaller pincers, almost straight', 'Garden, doorsills, basement'],
              ['[German cockroach](pest/cockroaches)', '13 to 16 mm', 'No pincers, two dark lines behind the head', 'Kitchen and bathroom, all year'],
              ['[Silverfish](pest/silverfish)', '10 to 15 mm', 'Three thin bristles', 'Bathroom and laundry room'],
            ],
          },
        },
        'The cockroach is the mix-up to avoid. An earwig lives outside, while a cockroach breeds in your kitchen. If you are not sure, send us a photo on WhatsApp.',
      ],
      lifecycle: [
        { title: 'Eggs', text: 'The female lays 30 to 55 eggs in a hole in the ground and guards them. In cold soil they take about 70 days to hatch.' },
        { title: 'June', text: 'The young leave the nest and look for food at night. The first ones get into houses around then.' },
        { title: 'August and September', text: 'They are adults and mating. There is one generation a year, sometimes with two batches of eggs.' },
        { title: 'Winter', text: 'Adults spend the winter in the soil. An earwig lives about a year.' },
      ],
      hidingPlaces: [
        'Under pots, paving stones and boards',
        'In mulch and dead leaves against the foundation',
        'Under a porch or an outdoor mat',
        'Around a leaking downspout or outdoor tap',
        'In gaps at the doorsill and siding',
        'In the laundry room and basement, under rugs',
      ],
      health: [
        'Health Canada says earwigs are not directly harmful to humans. Males can pinch hard when you handle them, according to [Space for Life](https://espacepourlavie.ca/insectes-arthropodes/perce-oreilles), which runs the Montreal Insectarium. Use a broom or a sheet of paper instead of your fingers.',
        'They can also give off a bad smell when disturbed. People find them in laundry, bread or bedding because an earwig slips into the first dark gap it meets.',
      ],
      prevention: [
        { title: 'Dry out the base of the wall', text: 'Fix leaking gutters and outdoor taps, and send the water away from the foundation.' },
        { title: 'Clear the foundation', text: 'Keep leaves, wood and pots off the wall. Compost too.' },
        { title: 'Close the gap under doors', text: 'Put new weatherstripping on the patio door and basement door. If you can see daylight underneath, earwigs fit through.' },
        { title: 'Caulk before June', text: 'Seal around basement windows and any pipe that goes through the wall.' },
        { title: 'Trap early', text: 'Start in spring. The young are still close to the nest, and there will be fewer to catch in July.' },
      ],
      extraSections: [
        {
          heading: 'Three traps you can make',
          blocks: [
            {
              list: [
                'Roll up corrugated cardboard, tie it and stand it near the plants. Earwigs hide in it at dawn.',
                'Stuff a flower pot with damp newspaper, turn it over and prop up one edge with a pebble.',
                'Leave a little oil in the bottom of a tuna can and sink it into the soil up to the rim. The fish smell draws them.',
              ],
            },
            'Check the traps in the morning and empty them into soapy water. Keep the oil ones outside: Health Canada advises against using baits in the home.',
          ],
        },
        {
          heading: 'Earwigs in the garden',
          blocks: [
            'Earwigs eat tender shoots and petals, but they also eat aphids and slug eggs. Penn State rates their garden damage as usually minimal. Space for Life suggests bringing their numbers down without trying to wipe them out.',
            'If your seedlings are vanishing, go out with a flashlight before you blame them. Planting early helps too, since the plants are bigger by the time earwigs emerge in June.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do earwigs go in your ears?',
          answer: 'No, that is an old superstition. They look for small dark spaces, and the Insectarium grants that one may have ended up in an ear at some point. Ears are not where they live.',
        },
        {
          question: 'Do earwigs pinch?',
          answer: 'Yes, if you hold one. A male can pinch hard with his curved pincers. He mostly uses them for defence and to catch prey.',
        },
        {
          question: 'Why are there so many earwigs this summer?',
          answer: 'Warm, humid summers suit them, and each female lays dozens of eggs. Look at your yard too: thick mulch, leaves or a dripping downspout near the wall keeps a lot of them in one place.',
        },
        {
          question: 'How do I get rid of earwigs in the house?',
          answer: 'Vacuum them up, then find the nearest opening and close it. Put cardboard traps outside along the wall. As long as the yard stays damp and cluttered, more will come in.',
        },
        {
          question: 'Will earwigs breed in my house?',
          answer: 'It is unlikely. Females lay their eggs in soil. The ones you see came from the yard and got in by accident.',
        },
        {
          question: 'How much does earwig treatment cost?',
          answer: 'It starts at $100 for an apartment, taxes included. The inspection and quote are free. Prices by type of building are on the [prices](prices) page.',
        },
      ],
    },
  },
};

export default earwigs;
