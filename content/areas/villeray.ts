import type { Area } from '../types';

const villeray: Area = {
  updated: '2026-12-25',
  pests: ['mice', 'rats', 'bed-bugs', 'cockroaches', 'carpenter-ants', 'wasps'],
  nearby: ['rosemont', 'ahuntsic', 'saint-leonard'],
  sources: [
    { label: 'Ville de Montréal, Villeray, Saint-Michel et Parc-Extension', url: 'https://montreal.ca/apropos/villeray-saint-michel-parc-extension' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de Villeray, Saint-Michel et Parc-Extension', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/26_evaluation_patrimoine_villeray.pdf' },
    { label: "Ville de Montréal, ménages et logements de l'arrondissement en 2021", url: 'https://donnees.montreal.ca/dataset/8e35e633-cec1-44c2-9a88-8aca9f41e3fd/resource/352d01d8-f3c3-4fa1-a0da-2f8ba5a72526/download/vsmpe.html' },
    { label: 'Ville de Montréal, demander une inspection dans un logement (Villeray, Saint-Michel et Parc-Extension)', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement?arrondissement=VSMPE' },
    { label: 'Ville de Montréal, réaménagement de la rue de Louvain Est', url: 'https://montreal.ca/articles/reamenagement-de-la-rue-de-louvain-est-93624' },
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Villeray, Saint-Michel et Parc-Extension',
      description: 'Souris dans un plex de Villeray, coquerelles à Parc-Extension, fourmis dans une maison de Saint-Michel : quoi vérifier ce soir. 514 582-4400.',
      heading: 'Exterminateur à Villeray, à Saint-Michel et à Parc-Extension',
      summary: "Dans un plex de Villeray, regardez d'abord la porte arrière. À Parc-Extension, avertissez le propriétaire et les voisins de palier. Dans une petite maison de Saint-Michel, piquez le bois de la galerie avec un tournevis. Pour une inspection gratuite, appelez au 514 582-4400, 7 jours sur 7.",
      facts: [
        { label: 'Distance', value: 'De LaSalle, environ 15 km au métro Parc et 21 km au métro Saint-Michel' },
        { label: 'Logements', value: '9 sur 10 sont dans un duplex ou un immeuble de moins de 5 étages (2021)' },
        { label: 'Avis au propriétaire', value: 'Par écrit, avec 10 jours ouvrables pour agir' },
        { label: 'Plainte à la Ville', value: "Copie de l'avis et copie du bail" },
      ],
      sections: [
        {
          heading: 'Villeray : la porte arrière avant tout',
          blocks: [
            "Dans Villeray, les rangées de plex ont surtout été bâties pendant les années 1920. L'étude patrimoniale de la Ville raconte que la vie s'y passait dans les cours, des deux côtés de la ruelle, et que l'image de la ruelle montréalaise vient de là. Pour des [souris](pest/mice), commencez par ce côté, où se trouvent souvent la porte de la cuisine et les poubelles.",
            'Ce soir, avec une lampe de poche :',
            {
              list: [
                "Éteignez la cuisine et regardez le bas de la porte arrière depuis l'intérieur. Si la lumière du balcon passe par une fente de 6 mm, une souris passe aussi.",
                "Suivez le tuyau de gaz et les fils jusqu'au mur. Le trou est souvent plus grand que ce qui le traverse.",
                'Descendez voir la fondation. La Ville signale les fissures de plus de 15 mm comme une entrée possible pour les [rats](pest/rats).',
              ],
            },
            "Si vous louez au rez-de-chaussée, demandez aussi à voir la cave. Le guide [boucher les trous](guide/seal-out-mice) dit quel matériau tient et lequel se fait ronger.",
          ],
        },
        {
          heading: 'Parc-Extension : préparer un traitement quand on manque de place',
          blocks: [
            "En 2021, 22,7 % des logements de Parc-Extension n'avaient pas assez de chambres pour le ménage qui y vivait, contre 8,6 % dans toute la ville. Si c'est votre cas, vider une chambre avant un traitement de [punaises de lit](pest/bed-bugs) demande de l'organisation. Au téléphone, dites combien de personnes dorment dans chaque pièce et demandez par laquelle commencer.",
            {
              list: [
                "Gardez les matelas chez vous. Si vous les entreposez chez un ami pour faire de la place, des punaises peuvent partir avec.",
                "Séchez le linge 30 minutes au plus chaud, puis fermez les sacs et écrivez « traité » dessus. Ils peuvent attendre dans le bain.",
                "On parle près d'une quarantaine de langues dans le quartier. Si quelqu'un chez vous est plus à l'aise dans une autre langue que le français ou l'anglais, traduisez-lui la [liste de préparation](guide/prepare-bed-bug-treatment) quelques jours avant.",
              ],
            },
            "Pour les [coquerelles](pest/cockroaches), le logement d'à côté compte autant que le vôtre, parce qu'elles suivent les tuyaux. Le guide sur les [insectes qui viennent du voisin](guide/pests-from-neighbours) explique comment demander que tout l'étage soit inspecté.",
          ],
        },
        {
          heading: "Saint-Michel : les maisons d'après-guerre et leur bois",
          blocks: [
            "Après la guerre, le gouvernement fédéral a bâti plusieurs centaines de maisons de vétérans à Saint-Michel. L'étude de la Ville donne la 23e Avenue en exemple pour ce modèle. Une galerie ou un cadre de fenêtre des années 1950 a pu prendre l'eau bien des fois depuis, et les [fourmis charpentières](pest/carpenter-ants) creusent dans le bois humide. Piquez le bas des poteaux avec un tournevis. S'il s'enfonce, envoyez-nous une photo.",
            "Au sud de la Métropolitaine, autour du parc François-Perrault, les rues sont bordées de grands arbres. Des pas rapides au plafond en plein jour font penser à un écureuil. On ne s'occupe pas des animaux sauvages, mais le guide [écureuil dans le grenier](guide/squirrels-in-attic) vous dira qui appeler. Des [guêpes](pest/wasps) qui entrent toujours par le même joint du revêtement, par contre, c'est pour nous.",
          ],
        },
        {
          heading: "Rue de Louvain Est : un chantier jusqu'à l'été 2028",
          blocks: [
            "Entre le parc Frédéric-Back et le boulevard Saint-Michel, la Ville a refait des conduites d'égout et d'eau en 2026. Après la pause d'hiver, le chantier reprend au printemps 2027, surtout en surface, et doit finir à l'été 2028 (page de la Ville du 20 novembre 2026).",
            "La Ville écrit que des rats peuvent se montrer pendant des excavations. Elle ne dit pas qu'il y en a eu ici. Si vous habitez à côté, vérifiez la grille du drain de plancher et faites boucher les vieux trous de plomberie au sous-sol.",
          ],
        },
      ],
      faqs: [
        {
          question: "À Parc-Extension, combien de temps dois-je attendre avant d'appeler le 311?",
          answer: "Dix jours ouvrables après votre avis écrit, comme dans tout l'arrondissement. L'avis peut partir par texto ou par courriel. Si vous pensez aller au Tribunal administratif du logement, envoyez-le aussi par courrier recommandé, une preuve que la Ville qualifie d'essentielle. Ayez en main une copie de l'avis et une copie du bail, car la Ville demande les deux. Si vous avez besoin d'aide pour écrire la lettre, faites le 211.",
        },
        {
          question: 'Mon propriétaire vit au-dessus et veut régler ça lui-même. A-t-il le droit?',
          answer: "Selon la Ville, il doit faire venir un exterminateur, y compris pour des punaises de lit. La Ville vous demande aussi de ne pas essayer vous-même. S'il a déjà vaporisé quelque chose, notez le nom du produit et la date, puis dites-le-nous avant la visite. Voyez aussi [qui paie l'exterminateur](guide/who-pays-exterminator).",
        },
        {
          question: "J'habite près du parc Frédéric-Back. L'ancien dépotoir attire-t-il des rats?",
          answer: "La page de la Ville sur le parc n'en parle pas. Le terrain a été une carrière, puis un site d'enfouissement, avant de devenir un parc. Un rat vu dans le parc se signale au 311. S'il y a des rats sur votre terrain, faites vérifier la conduite d'égout, parce que c'est là que la Ville situe le problème.",
        },
      ],
    },
    en: {
      title: 'Exterminator in Villeray, Saint-Michel and Parc-Extension',
      description: 'Mice in a Villeray plex, cockroaches in Parc-Ex, ants in a postwar house in Saint-Michel: what to check tonight in each one. Call 514 582-4400.',
      heading: 'Exterminator for Villeray, Saint-Michel and Parc-Ex',
      summary: 'In a Villeray plex, look at the back door first. In Parc-Extension, tell your landlord and the people across the hall. In a small Saint-Michel house, push a screwdriver into the porch wood. For a free inspection, call 514 582-4400, any day of the week.',
      facts: [
        { label: 'Distance', value: 'From LaSalle, about 15 km to Parc metro and 21 km to Saint-Michel metro' },
        { label: 'Homes', value: '9 in 10 are in a duplex or a building under 5 storeys (2021)' },
        { label: 'Notice to landlord', value: 'In writing, with 10 business days to act' },
        { label: 'Complaint to the city', value: 'A copy of the notice and a copy of your lease' },
      ],
      sections: [
        {
          heading: 'Villeray: start at the back door',
          blocks: [
            "Villeray's rows of plexes mostly went up in the 1920s. The city's heritage study says daily life happened in the yards on both sides of the lane, and that the classic picture of a Montreal alley comes from here. For [mice](pest/mice), start on that side, where you often find the kitchen door and the garbage.",
            'Tonight, with a flashlight:',
            {
              list: [
                'Turn off the kitchen light and look at the bottom of the back door from inside. If the balcony light shows through a 6 mm gap, a mouse fits too.',
                'Follow the gas pipe and the wires to the wall. The hole is often bigger than what goes through it.',
                'Go down and look at the foundation. The city lists cracks wider than 15 mm as a way in for [rats](pest/rats).',
              ],
            },
            'If you rent the ground floor, ask to see the cellar as well. Our guide to [sealing out mice](guide/seal-out-mice) says which materials hold and which get chewed.',
          ],
        },
        {
          heading: 'Parc-Extension: getting ready for treatment with no spare room',
          blocks: [
            'In 2021, 22.7% of homes in Parc-Extension did not have enough bedrooms for the household living there, compared with 8.6% across the city. If yours is one of them, emptying a bedroom before a [bed bug](pest/bed-bugs) treatment takes some planning. When you call, say how many people sleep in each room and ask which one to start with.',
            {
              list: [
                "Keep your mattresses at home. If you store them at a friend's place to free up space, bed bugs may go along.",
                'Dry laundry for 30 minutes on the hottest setting, then close the bags and write "treated" on them. They can wait in the bathtub.',
                'Nearly forty languages are spoken in the neighbourhood. If someone at home is more comfortable in a language other than English or French, translate the [preparation list](guide/prepare-bed-bug-treatment) for them a few days ahead.',
              ],
            },
            'With [cockroaches](pest/cockroaches), the apartment next door matters as much as yours, because they follow the pipes. Our guide on [pests coming from a neighbour](guide/pests-from-neighbours) explains how to ask for the whole floor to be inspected.',
          ],
        },
        {
          heading: 'Saint-Michel: postwar houses and their wood',
          blocks: [
            "After the war, the federal government built several hundred veterans' houses in Saint-Michel. The city's study gives 23e Avenue as an example of the style. A porch or window frame from the 1950s may have been soaked many times since, and [carpenter ants](pest/carpenter-ants) dig into damp wood. Poke the bottom of the posts with a screwdriver. If it sinks in, send us a photo.",
            'South of the Metropolitan, around Parc François-Perrault, the streets are lined with big trees. Quick footsteps above the ceiling during the day sound like a squirrel. We do not handle wildlife, but the guide on [squirrels in the attic](guide/squirrels-in-attic) tells you who does. [Wasps](pest/wasps) that keep going in at the same joint in the siding are a job for us.',
          ],
        },
        {
          heading: 'Rue de Louvain Est: roadwork until summer 2028',
          blocks: [
            'Between Parc Frédéric-Back and boulevard Saint-Michel, the city rebuilt sewer and water pipes in 2026. After the winter break, work starts again in spring 2027, mostly at street level, and should finish in summer 2028 (city page dated November 20, 2026).',
            'The city says rats can surface during excavation. It does not say that happened here. If you live beside the site, check the grate on your floor drain and have old plumbing holes in the basement closed.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How long do I have to wait before calling 311 in Parc-Ex?',
          answer: "Ten business days after your written notice, as in the rest of the borough. You can send the notice by text or email. If you may end up at the rental board (TAL), send it by registered mail too, which the city calls essential proof. Have a copy of the notice and a copy of your lease ready. The city's French page asks for both. If you need help writing the letter, call 211.",
        },
        {
          question: 'My landlord lives upstairs and wants to deal with it alone. Is that allowed?',
          answer: 'The city says a landlord has to bring in an exterminator, and that includes bed bugs. It also asks tenants not to try fixing it themselves. If something has already been sprayed, write down the product name and the date and tell us before the visit. See also [who pays the exterminator](guide/who-pays-exterminator).',
        },
        {
          question: 'I live near Parc Frédéric-Back. Does the old landfill attract rats?',
          answer: "The city's page on the park does not mention it. The land was a quarry, then a landfill, before it became a park. Report a rat seen in the park to 311. If there are rats on your own property, have the sewer line checked, because that is where the city says the problem lies.",
        },
      ],
    },
  },
};

export default villeray;
