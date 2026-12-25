import type { Guide } from '../types';

const miceInCar: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'mice',
  related: ['pest/mice', 'guide/mouse-traps', 'guide/seal-out-mice', 'guide/rodent-repellents', 'guide/hantavirus'],
  sources: [
    { label: 'King County Public Health, Cleaning Infested Vehicles', url: 'https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/getting-rid-of-rats-mice/cleaning-infested-vehicles' },
    { label: 'CAA-Québec, remisage de véhicule', url: 'https://www.caaquebec.com/fr/conseils/assurer-un-vehicule/remisage-et-deremisage-de-vehicule' },
    { label: 'University of Illinois Extension, Mouse in the House', url: 'https://extension.illinois.edu/blogs/illinois-wildside/2026-02-19-mouse-house' },
    { label: 'Consumer Reports, Protect Your Car From Rodents', url: 'https://www.consumerreports.org/cars/car-maintenance/how-to-protect-your-car-from-rodents-a5816950285/' },
    { label: 'Santé Canada, boules à mites', url: 'https://recalls-rappels.canada.ca/fr/avis-rappel/nouvelles-exigences-etiquetage-et-emballage-boules-mites-contenant-du-naphtalene' },
    { label: 'Ville de Montréal, abris temporaires', url: 'https://montreal.ca/sujets/abris-temporaires' },
  ],
  text: {
    fr: {
      title: 'Souris dans la voiture : signes, nettoyage et hiver',
      description: "Nid dans le filtre, fils rongés, odeur dans l'habitacle : où regarder, comment nettoyer sans respirer la poussière et comment remiser l'auto pour l'hiver.",
      cardText: "Où elles font leur nid, comment nettoyer et comment protéger une auto remisée.",
      heading: "Des souris dans la voiture ou dans le moteur, que faire?",
      summary: "Ne démarrez pas une auto qui n'a pas roulé depuis longtemps avant d'avoir regardé sous le capot et dans les filtres. Nettoyez avec des gants et un désinfectant, sans aspirateur. Posez ensuite des trappes à ressort autour de la voiture et roulez plus souvent.",
      sections: [
        {
          heading: 'Où regarder en premier',
          blocks: [
            "Une auto qui roule peu est un abri tranquille. Les souris y entrent par les trous de rouille, le passage des fils et les conduits d'air. Le service de santé publique du [comté de King](https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/getting-rid-of-rats-mice/cleaning-infested-vehicles), à Seattle, donne la liste des endroits où elles s'installent.",
            {
              table: {
                caption: 'Où chercher un nid ou des dégâts',
                head: ["L'endroit", 'Ce que vous pouvez trouver'],
                rows: [
                  ['Filtre à air du moteur', "Un nid posé sur le filtre, un moteur faible ou qui ne part pas"],
                  ["Filtre d'habitacle et conduits de ventilation", 'Une odeur quand vous allumez le chauffage'],
                  ['Entre la batterie et la carrosserie, près des essuie-glaces', "Des feuilles, du papier ou de l'isolant déchiqueté"],
                  ['Fils et boyaux sous le capot', 'Une gaine rongée, du cuivre visible'],
                  ['Coffre et puits de la roue de secours', "Des crottes, du tissu arraché aux sièges"],
                  ['Phares et feux arrière', 'Un petit nid derrière le boîtier'],
                ],
              },
            },
            "Votre manuel indique où se trouve le filtre d'habitacle. Pour savoir si ce sont bien des souris, comparez les [crottes](guide/mouse-or-rat-droppings).",
          ],
        },
        {
          heading: 'Des fils rongés : ne prenez pas la route tout de suite',
          blocks: [
            "Quand la gaine est partie et que le fil est à nu, l'auto peut être dangereuse à conduire, selon [Consumer Reports](https://www.consumerreports.org/cars/car-maintenance/how-to-protect-your-car-from-rodents-a5816950285/). Le magazine suggère un mécanicien qui se déplace. Il précise que remplacer le câblage du moteur peut coûter des milliers de dollars. Prenez des photos avant de toucher à quoi que ce soit.",
            "Un mécanicien répare les fils et change les filtres. Un exterminateur s'occupe des souris du garage ou de la maison d'où elles viennent. Si vous réparez l'auto sans régler le garage, elles peuvent revenir.",
          ],
        },
        {
          heading: 'Nettoyer les crottes et le nid',
          blocks: [
            "N'allumez ni le chauffage ni la ventilation avant d'avoir nettoyé. Selon le comté de King, les bouches d'air peuvent souffler des particules de virus sur les passagers.",
            {
              steps: [
                "Sortez l'auto à l'air libre. Ouvrez le capot, les portières et le coffre, puis éloignez-vous pendant 20 minutes.",
                "Débranchez les câbles de la batterie.",
                "Mettez des gants de caoutchouc ou de plastique et un chandail à manches longues. Pour travailler dans l'habitacle, ajoutez un masque N95.",
                "Mouillez les crottes, le nid et le filtre souillé avec un désinfectant, ou une part d'eau de Javel dans neuf parts d'eau. Attendez 10 minutes.",
                "Ramassez avec des essuie-tout et mettez le tout dans deux sacs fermés. Jetez aussi le filtre et posez-en un neuf.",
                "Lavez vos gants avant de les enlever, puis lavez-vous les mains. Rebranchez la batterie quand tout est sec.",
              ],
            },
            "Ces étapes viennent du comté de King. Le masque et les 10 minutes d'attente viennent de l'[Agence de la santé publique du Canada](https://www.canada.ca/fr/sante-publique/services/maladies/hantavirus/prevention-infection-hantavirus.html). N'utilisez ni aspirateur ni laveuse à pression, qui envoient la poussière du nid dans l'air. Si les conduits sont pleins, confiez le travail à un garage et parlez-lui du risque d'[hantavirus](guide/hantavirus). Ce risque est faible, mais l'auto d'un chalet près d'un boisé mérite plus de prudence.",
          ],
        },
        {
          heading: "Remiser l'auto pour l'hiver",
          blocks: [
            {
              table: {
                caption: "Quoi faire selon l'endroit où dort la voiture",
                head: ["L'endroit", 'À faire avant décembre'],
                rows: [
                  ['Garage', "[Bouchez les trous](guide/seal-out-mice) autour des portes et des fenêtres. Sortez les graines pour oiseaux, les poubelles et le carton."],
                  ['Abri de type Tempo', "Laissez-y seulement la voiture. À Montréal, un abri temporaire [ne peut pas servir à l'entreposage](https://montreal.ca/sujets/abris-temporaires), et des boîtes empilées font un bon nid."],
                  ['Chalet ou terrain boisé', "Évitez l'herbe haute, les champs et le bord du bois. Demandez à quelqu'un de lever le capot de temps en temps."],
                  ['Stationnement extérieur', "Éloignez-vous des conteneurs à déchets et roulez souvent. Si l'auto ne roule plus de l'hiver, CAA-Québec conseille un endroit sec, hors de la voie publique."],
                ],
              },
            },
            "[CAA-Québec](https://www.caaquebec.com/fr/conseils/assurer-un-vehicule/remisage-et-deremisage-de-vehicule) conseille de couvrir les ouvertures du moteur et les prises d'air avec un grillage ou un filet fin. Collez une note sur le volant pour penser à les enlever au printemps. Videz aussi l'habitacle. L'[assureur public du Manitoba](https://mpi.mb.ca/wp-content/uploads/2022/10/Rodent-Claims-fr.pdf) avertit que même l'odeur de quelques miettes peut attirer des rongeurs.",
          ],
        },
        {
          heading: 'Ce qui les éloigne et ce qui ne fonctionne pas',
          blocks: [
            {
              list: [
                "Rouler souvent. L'[Université de l'Illinois](https://extension.illinois.edu/blogs/illinois-wildside/2026-02-19-mouse-house) écrit que c'est peut-être une des meilleures préventions.",
                "Des [trappes à ressort](guide/mouse-traps) dans le garage ou autour de l'auto, hors de portée des enfants et des animaux. C'est le moyen que Consumer Reports place en premier.",
                "L'huile de menthe n'est pas fiable. Il faut en remettre régulièrement, selon Consumer Reports, et l'Illinois juge que l'effet des répulsifs reste incertain.",
                "Les boules à mites, qu'on conseille encore pour les autos, sont à éviter. [Santé Canada](https://recalls-rappels.canada.ca/fr/avis-rappel/nouvelles-exigences-etiquetage-et-emballage-boules-mites-contenant-du-naphtalene) les permet seulement à l'intérieur, dans un contenant hermétique. Leurs vapeurs peuvent donner mal à la tête et des nausées, et vous les respireriez en conduisant.",
              ],
            },
            "On a comparé les autres produits dans le guide sur les [répulsifs à souris](guide/rodent-repellents).",
          ],
        },
      ],
      faqs: [
        {
          question: "L'assurance auto paie-t-elle pour des fils rongés?",
          answer: "Ça dépend de votre contrat. Au Québec, la partie qui couvre les dommages à votre propre auto est facultative, et le [contrat type](https://www.desjardins.com/content/dam/pdf/fr/particuliers/assurances/auto/formulaire-police-assurance-auto-proprietaires-FPQ1.pdf) ne parle pas des rongeurs. Appelez votre assureur avant de faire réparer. CAA-Québec suggère aussi de lui demander si une couverture minimale s'applique pendant le remisage.",
        },
        {
          question: 'Est-ce que les souris rongent les fils parce qu\'ils contiennent du soya?',
          answer: "Une étude citée par Consumer Reports indique le contraire. Les souris ont rongé presque autant de plastique avec soya que sans soya. Elles rongent pour user leurs dents, qui poussent toujours.",
        },
        {
          question: "Une souris est morte dans la ventilation. L'odeur va-t-elle partir?",
          answer: "Elle finira par sécher, mais dans une auto vous respirez l'air qui passe dessus. Laissez la ventilation fermée et vérifiez d'abord les deux filtres. Si la souris est plus loin dans les conduits, un mécanicien devra les démonter. Le guide sur l'[odeur de souris morte](guide/dead-mouse-smell) explique combien de temps ça peut durer.",
        },
      ],
    },
    en: {
      title: 'Mice in your car: signs, cleaning and winter storage',
      description: 'A nest in the cabin filter, chewed wires, a smell from the vents: where to look, how to clean without breathing the dust, and how to store a car for winter.',
      cardText: 'Where they nest, how to clean up, and what keeps them out of a stored car.',
      heading: 'Mice in your car or engine: what should you do?',
      summary: 'If the car has been sitting for a long time, look under the hood and in the filters before you start it. Clean with gloves and disinfectant, and leave the vacuum alone. Then set snap traps around the car and drive it more often.',
      sections: [
        {
          heading: 'Where to look first',
          blocks: [
            'A car that rarely moves makes a quiet shelter. Mice get in through rust holes, wiring channels and air ducts. The public health department in [King County](https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/getting-rid-of-rats-mice/cleaning-infested-vehicles), Seattle, lists the spots they pick.',
            {
              table: {
                caption: 'Where to check for a nest or damage',
                head: ['Spot', 'What you may find'],
                rows: [
                  ['Engine air filter', 'A nest on top of the filter, a weak engine or one that will not start'],
                  ['Cabin air filter and vents', 'A smell when you turn on the heat'],
                  ['Between the battery and the frame, near the wiper motors', 'Leaves, paper or shredded insulation'],
                  ['Wires and hoses under the hood', 'Chewed coating, bare copper'],
                  ['Trunk and spare tire well', 'Droppings, stuffing pulled from the seats'],
                  ['Headlights and tail lights', 'A small nest behind the housing'],
                ],
              },
            },
            "Your owner's manual shows where the cabin filter is. To be sure you have mice, compare the [droppings](guide/mouse-or-rat-droppings).",
          ],
        },
        {
          heading: 'Chewed wires: hold off on driving',
          blocks: [
            'Once the coating is gone and the wire is bare, the car may not be safe to drive, according to [Consumer Reports](https://www.consumerreports.org/cars/car-maintenance/how-to-protect-your-car-from-rodents-a5816950285/). It suggests a mechanic who comes to you, and says new engine wiring can cost thousands of dollars. Take photos before you touch anything.',
            'A mechanic repairs the wires and changes the filters. An exterminator takes care of the mice in the garage or house they came from. If you fix only the car, they can come back and chew the new wires.',
          ],
        },
        {
          heading: 'Clean up droppings and nests',
          blocks: [
            'Keep the heat and the fan off until the car is clean. King County warns that the vents can blow virus particles onto passengers.',
            {
              steps: [
                'Move the car into the open air. Open the hood, doors and trunk, then stay away for 20 minutes.',
                'Disconnect the battery cables.',
                'Put on rubber or plastic gloves and long sleeves. To work inside the car, add an N95 mask.',
                'Soak the droppings, the nest and the soiled filter with a disinfectant, or with one part bleach in nine parts water. Wait 10 minutes.',
                'Pick everything up with paper towels and seal it in two bags. Throw out the filter too, and put in a new one.',
                'Wash your gloves before you take them off, then wash your hands. Reconnect the battery once everything is dry.',
              ],
            },
            'These steps come from King County. The mask and the 10-minute wait come from the [Public Health Agency of Canada](https://www.canada.ca/en/public-health/services/diseases/hantaviruses/prevention-hantavirus-infection.html). Do not use a vacuum or a pressure washer, because both blow nest dust into the air. If the ducts are full, give the job to a garage and mention [hantavirus](guide/hantavirus). The risk is low, but take more care with a car kept at a cottage near the woods.',
          ],
        },
        {
          heading: 'Store the car for winter',
          blocks: [
            {
              table: {
                caption: 'What to do, by where the car spends the winter',
                head: ['Where', 'Before December'],
                rows: [
                  ['Garage', '[Seal the gaps](guide/seal-out-mice) around doors and windows. Take out birdseed, garbage cans and cardboard.'],
                  ['Tempo-style shelter', 'Keep only the car in it. In Montreal a temporary shelter [cannot be used for storage](https://montreal.ca/en/topics/temporary-shelters), and stacked boxes make a good nest.'],
                  ['Cottage or wooded lot', 'Stay away from tall grass, fields and the edge of the woods. Ask someone to lift the hood now and then.'],
                  ['Outdoor parking', 'Park away from dumpsters and drive often. If the car will sit all winter, CAA-Quebec suggests a dry spot off the public road.'],
                ],
              },
            },
            '[CAA-Quebec](https://www.caaquebec.com/en/advices/insuring-a-vehicle/putting-your-vehicle-in-taking-it-out-of-storage) says to cover the engine and air intake openings with mesh or fine netting. Tape a note to the steering wheel so you remember to take it off in spring. Empty the inside of the car as well. [Manitoba Public Insurance](https://mpi.mb.ca/wp-content/uploads/2022/10/Rodent-Claims.pdf) warns that even the smell of a few crumbs can attract rodents.',
          ],
        },
        {
          heading: 'What keeps mice away and what does not',
          blocks: [
            {
              list: [
                'Driving often. The [University of Illinois](https://extension.illinois.edu/blogs/illinois-wildside/2026-02-19-mouse-house) says it may be one of the most effective preventive steps.',
                '[Snap traps](guide/mouse-traps) in the garage or around the car, out of reach of children and pets. Consumer Reports puts them first.',
                'Peppermint oil is not reliable. You have to keep reapplying it, according to Consumer Reports, and Illinois says it is unclear how well repellents work.',
                'Mothballs still get recommended for cars, and you should pass on them. [Health Canada](https://recalls-rappels.canada.ca/en/alert-recall/new-labelling-and-packaging-requirements-naphthalene-containing-mothballs) allows them only indoors, in an airtight container. The vapours can cause headaches and nausea, and you would be breathing them as you drive.',
              ],
            },
            'We went through the other products in our guide to [mouse repellents](guide/rodent-repellents).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Does car insurance cover chewed wires?',
          answer: 'It depends on your policy. In Quebec, the part that covers damage to your own car is optional, and the [standard policy](https://www.desjardins.com/content/dam/pdf/en/personal/insurance/auto/auto-insurance-policy-form-owners-QPF1.pdf) does not mention rodents. Call your insurer before you have anything repaired. CAA-Quebec also suggests asking whether minimum coverage applies while the car is in storage.',
        },
        {
          question: 'Do mice chew the wires because they contain soy?',
          answer: 'A study cited by Consumer Reports points the other way. Mice gnawed nearly as much plastic made with soy as plastic made without it. They chew to wear down their teeth, which never stop growing.',
        },
        {
          question: 'A mouse died in the vents. Will the smell go away?',
          answer: 'The body will dry out in time, but in a car you breathe the air that blows over it. Keep the fan off and check both filters first. If the mouse is deeper in the ducts, a mechanic will have to take them apart. Our guide to [dead mouse smell](guide/dead-mouse-smell) says how long it can last.',
        },
      ],
    },
  },
};

export default miceInCar;
