import type { Pest } from '../types';

const mealworms: Pest = {
  updated: '2026-12-25',
  related: ['pest/ground-beetles', 'pest/flour-beetles', 'guide/worms-in-house', 'guide/bugs-in-food', 'pest/mice'],
  sources: [
    { label: 'Commission canadienne des grains, ténébrion meunier', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/tenebrion-meunier.html' },
    { label: 'Commission canadienne des grains, ténébrion obscur', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/tenebrion-obscur.html' },
    { label: 'Commission canadienne des grains, petit ténébrion mat', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/petit-tenebrion-mat.html' },
    { label: 'Iowa State University, mealworm', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/mealworm' },
    { label: 'Utah State University, dark and yellow mealworms', url: 'https://extension.usu.edu/planthealth/ipm/notes_nuisance/dark-yellow-mealworms' },
    { label: 'University of Florida, yellow mealworm', url: 'https://entnemdept.ufl.edu/projex/gallery/dl/Stored_Product_Pests/text/yellow_mealworm.htm' },
  ],
  text: {
    fr: {
      title: "Ténébrion meunier : d'où sortent les vers de farine",
      description: "Un ver jaune et dur de 3 cm ou un coléoptère noir luisant au sous-sol vient souvent d'un sac de graines ou de moulée humide. Comment le trouver et nettoyer.",
      heading: 'Ténébrion meunier et vers de farine dans la maison',
      summary: "Le ver de farine est la larve du ténébrion meunier, un coléoptère noir de 12 à 18 mm. Il vit dans du grain humide ou oublié : graines d'oiseaux, moulée, vieux sac de farine. Trouvez ce sac et jetez-le. Les insectes que vous croisez ailleurs viennent de là.",
      imageCaption: 'Un ténébrion meunier adulte. Sa larve, jaune et lisse, est le ver de farine vendu en animalerie.',
      facts: [
        { label: 'Adulte', value: '12 à 18 mm, noir ou brun foncé luisant' },
        { label: 'Larve', value: "Jaune, dure, jusqu'à 30 mm" },
        { label: 'Cherche', value: 'Du grain humide, au noir' },
        { label: 'Saison', value: 'Adultes au début de l\'été' },
      ],
      signs: [
        {
          title: 'Un ver jaune et raide sur le plancher',
          text: "Il est lisse, rond comme un spaghetti et dur au toucher. Une larve velue est plutôt celle d'un [dermeste](pest/larder-beetles) ou d'un [anthrène](pest/carpet-beetles).",
        },
        {
          title: 'Un coléoptère noir au sous-sol, la nuit',
          text: "L'adulte sort quand il fait noir. Il vole aussi, et une lampe peut l'attirer.",
        },
        {
          title: 'Un sac de graines qui sent le moisi',
          text: "Le fond est humide ou pris en motte, et des vers bougent quand vous le brassez.",
        },
        {
          title: 'Des vers loin de la cuisine',
          text: "La larve se promène. On en trouve dans une chambre ou un garage alors que le sac est dans une autre pièce.",
        },
      ],
      actNow: [
        "Ouvrez tous les sacs de grain de la maison : graines d'oiseaux, moulée, nourriture du chien, avoine, son, farine.",
        'Videz le fond de chaque sac sur un plateau pâle. Les larves restent en bas, dans la poussière.',
        'Fermez le sac infesté dans un sac à ordures bien noué et sortez-le le jour même.',
        "Passez l'aspirateur sur la tablette, dans les coins et sous les meubles, puis videz l'appareil dehors.",
        "Regardez aussi les vieux blocs d'appât à souris. Certains sont faits de grain.",
      ],
      treatmentHeading: 'Quand appeler un exterminateur',
      treatment: [
        "Une fois le sac parti, il ne reste que des promeneurs à ramasser. N'arrosez pas la pièce où vous voyez un ver. L'[Université d'État de l'Iowa](https://yardandgarden.extension.iastate.edu/encyclopedia/mealworm) avertit que les larves et les adultes s'éloignent beaucoup de la source, et que l'endroit où on les voit n'est pas toujours celui à traiter.",
        "Appelez si vous avez tout vidé et que ça continue :",
        {
          list: [
            "vous trouvez encore des vers trois semaines après avoir jeté le sac;",
            "ils sortent d'un mur ou d'un plafond, où une [souris](pest/mice) a pu cacher du grain;",
            "vous gérez une animalerie, une boulangerie ou un [entrepôt](business/warehouses).",
          ],
        },
        "Une [photo par WhatsApp](whatsapp) nous permet de nommer l'insecte avant de nous déplacer.",
      ],
      identification: [
        "La taille règle presque tout. Selon la [Commission canadienne des grains](https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/tenebrion-meunier.html), le ténébrion meunier est le plus gros insecte qui s'attaque au grain entreposé.",
        {
          table: {
            caption: 'Ténébrion ou autre insecte foncé',
            head: ['Insecte', 'Taille', 'Adulte', 'Larve', 'Où'],
            rows: [
              ['Ténébrion meunier', '12 à 18 mm', 'Noir ou brun foncé, luisant', "Jaune doré, jusqu'à 30 mm", 'Grain et farine humides'],
              ['Ténébrion obscur', '12 à 18 mm', 'Brun ou noir, terne', 'Plus foncée, 25 à 30 mm', 'Sacs de moulée, poulailler, nichoir'],
              ['Petit ténébrion mat', '5,5 à 7 mm', 'Brun rougeâtre foncé à noir', "Brun jaune, jusqu'à 15 mm", 'Litière de poulailler'],
              ['[Tribolium](pest/flour-beetles)', '3 à 4 mm', 'Brun rougeâtre', "Blanchâtre, jusqu'à 8 mm", 'Farine et céréales'],
              ['[Carabe](pest/ground-beetles)', 'Souvent 10 à 15 mm', 'Noir, ligne droite au milieu du dos, court vite', 'Vit dehors', "Plancher, près d'une porte"],
            ],
          },
        },
        "Une [coquerelle](guide/identify-cockroaches) a le corps plat et de très longues antennes fines. Celles du ténébrion sont courtes.",
      ],
      lifecycle: [
        { title: 'Œufs', text: "La femelle en pond de 300 à 500, dans la nourriture même." },
        { title: 'Larve', text: "Blanche à la naissance, elle jaunit en grandissant. Elle supporte bien le froid et le sec." },
        { title: 'Adulte', text: "Il apparaît au printemps ou au début de l'été et vit deux ou trois mois." },
        { title: 'Rythme', text: "Une génération par année, dit l'Université de Floride. Une grosse quantité de vers indique donc un sac oublié depuis des mois." },
      ],
      hidingPlaces: [
        "Le sac de graines d'oiseaux au garage ou au cabanon",
        'Le fond du bac de nourriture pour chien ou pour chat',
        "La moulée et la litière des poules, des lapins ou d'un cheval",
        "Un paquet de farine ou de son au fond d'un sous-sol humide",
        'Les semences de jardin des années passées',
        "Un nid d'oiseau dans un mur ou un nichoir",
      ],
      health: [
        "L'Université d'État de l'Utah mentionne que des œufs ou des larves avalés avec des céréales du matin peuvent causer un inconfort digestif. L'[ACIA](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes) dit que les insectes trouvés dans un aliment sec emballé ne posent pas de risque pour la santé. Jetez tout de même l'aliment, car il est vieux ou humide.",
        "Si quelqu'un se sent mal après en avoir mangé, Info-Santé répond au 811.",
      ],
      prevention: [
        { title: 'Un contenant qui ferme', text: "Transvidez graines et moulée dans un bac rigide à couvercle étanche. Une poubelle de métal fait l'affaire au garage." },
        { title: 'Au sec', text: "Gardez le bac sur une tablette plutôt que sur le béton. Le grain qui prend l'humidité est ce qui les attire." },
        { title: 'De petits sacs', text: "Achetez ce que vos oiseaux ou votre chien mangent en un mois, et finissez le vieux sac avant d'ouvrir le nouveau." },
        { title: 'Un couvercle aux vers vivants', text: "Si vous en gardez pour un reptile ou des poules, prenez un bac à parois lisses et changez le son avant qu'il moisisse." },
      ],
      extraSections: [
        {
          heading: 'Congeler le sac ne suffit pas toujours',
          blocks: [
            "Pour la plupart des insectes de la farine, notre guide sur les [insectes dans la nourriture](guide/bugs-in-food) propose quatre jours au congélateur. Le ver de farine résiste mieux. D'après la Commission canadienne des grains, ses larves survivent jusqu'à trois semaines à -15 °C.",
            "Un sac laissé au cabanon en janvier peut donc encore contenir des vers vivants au printemps. Jetez-le. S'il s'agit d'un gros sac neuf que vous voulez garder, laissez-le plus d'un mois au congélateur et vérifiez avant de vous en servir.",
          ],
        },
        {
          heading: 'Des ténébrions dans le poulailler',
          blocks: [
            "Un petit coléoptère noir de 5,5 à 7 mm dans la litière est probablement le petit ténébrion mat. La [Commission canadienne des grains](https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/petit-tenebrion-mat.html) le décrit comme un ravageur connu des poulaillers. Il peut transmettre des maladies aux volailles, et il creuse dans les panneaux isolants.",
            "Changez la litière au complet plutôt que d'en ajouter par-dessus, et rangez la moulée hors du poulailler. Si vos poules semblent malades, parlez-en à un vétérinaire. N'appliquez aucun insecticide près d'elles sans que l'étiquette le permette.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que des vers de farine échappés vont infester ma maison?',
          answer: "Il leur faut du grain, du noir et de l'humidité. Quelques vers tombés sur un plancher sec et propre n'ont rien de tout ça. Ramassez-les et vérifiez qu'aucun n'est rendu dans un sac de nourriture.",
        },
        {
          question: 'Mangent-ils le bois ou les vêtements?',
          answer: "La liste d'aliments de la Commission canadienne des grains nomme surtout du grain, de la farine, du pain, des restes de viande, des plumes et des insectes morts. Des trous dans un lainage viennent plutôt des [mites de vêtements](pest/clothes-moths) ou des [anthrènes](pest/carpet-beetles).",
        },
        {
          question: 'Pourquoi en ai-je au sous-sol si je ne garde pas de grain?',
          answer: "Pensez à ce qu'un animal a pu apporter. Une réserve de souris, un nid d'oiseau dans un évent ou un vieux bloc d'appât nourrissent des larves. Regardez aussi derrière le congélateur et sous l'escalier.",
        },
        {
          question: "Est-ce un signe que ma maison est sale?",
          answer: "La Commission canadienne des grains y voit un signe de mauvais entretien, mais elle parle de silos et d'entrepôts. Chez vous, un seul sac oublié suffit, même dans une maison bien tenue.",
        },
        {
          question: 'Combien coûte un exterminateur pour des ténébrions?',
          answer: "Dans une maison, jeter le bon sac règle souvent le problème sans nous. Sinon, appelez au 514 582-4400. L'inspection est gratuite, et le prix dépend du travail à faire.",
        },
      ],
    },
    en: {
      title: 'Mealworms in the house: where they come from',
      description: 'A hard yellow worm 3 cm long or a shiny black beetle in the basement often comes from a damp bag of birdseed or feed. How to find it and clean up.',
      heading: 'Mealworms and mealworm beetles in the house',
      summary: 'A mealworm is the larva of the yellow mealworm beetle, a black beetle 12 to 18 mm long. It lives in damp or forgotten grain: birdseed, animal feed, an old bag of flour. Find that bag and throw it out. The ones you meet in other rooms come from there.',
      imageCaption: 'An adult mealworm beetle. Its smooth yellow larva is the mealworm sold in pet stores.',
      facts: [
        { label: 'Adult', value: '12 to 18 mm, shiny black or dark brown' },
        { label: 'Larva', value: 'Yellow, hard, up to 30 mm' },
        { label: 'Looks for', value: 'Damp grain in the dark' },
        { label: 'Season', value: 'Adults in early summer' },
      ],
      signs: [
        {
          title: 'A stiff yellow worm on the floor',
          text: 'It is smooth, round like spaghetti and hard to the touch. A hairy larva more likely belongs to a [larder beetle](pest/larder-beetles) or a [carpet beetle](pest/carpet-beetles).',
        },
        {
          title: 'A black beetle in the basement at night',
          text: 'The adult comes out in the dark. It also flies, and a lamp can attract it.',
        },
        {
          title: 'A bag of seed that smells musty',
          text: 'The bottom is damp or clumped together, and worms move when you stir it.',
        },
        {
          title: 'Worms far from the kitchen',
          text: 'The larva wanders. People find them in a bedroom or a garage when the bag is in another room.',
        },
      ],
      actNow: [
        'Open every bag of grain in the house: birdseed, animal feed, dog food, oats, bran, flour.',
        'Empty the bottom of each bag onto a pale tray. The larvae stay low down, in the dust.',
        'Tie the infested bag inside a garbage bag and take it out the same day.',
        'Vacuum the shelf, the corners and under the furniture, then empty the vacuum outside.',
        'Check old mouse bait blocks too. Some are made of grain.',
      ],
      treatmentHeading: 'When to call an exterminator',
      treatment: [
        'Once the bag is gone, all that is left is a few wanderers to pick up. Do not spray the room where you see a worm. [Iowa State University](https://yardandgarden.extension.iastate.edu/encyclopedia/mealworm) warns that larvae and adults crawl a long way from the source, and that the place you see them is not always the place to treat.',
        'Call if you have emptied everything and it keeps going:',
        {
          list: [
            'you still find worms three weeks after throwing out the bag;',
            'they come out of a wall or ceiling, where a [mouse](pest/mice) may have hidden grain;',
            'you run a pet store, a bakery or a [warehouse](business/warehouses).',
          ],
        },
        'A [photo on WhatsApp](whatsapp) lets us name the insect before we make the trip.',
      ],
      identification: [
        'Size settles almost everything. According to the [Canadian Grain Commission](https://www.canada.ca/en/grain-commission/services/grain-quality/manage-stored-grain/identify-insect/secondary-insect-pests/yellow-mealworm.html), the yellow mealworm is the largest insect that attacks stored grain.',
        {
          table: {
            caption: 'Mealworm beetle or another dark insect',
            head: ['Insect', 'Size', 'Adult', 'Larva', 'Where'],
            rows: [
              ['Yellow mealworm', '12 to 18 mm', 'Black or dark brown, shiny', 'Golden yellow, up to 30 mm', 'Damp grain and flour'],
              ['Dark mealworm', '12 to 18 mm', 'Brown or black, dull', 'Darker, 25 to 30 mm', 'Feed bags, chicken coop, birdhouse'],
              ['Lesser mealworm', '5.5 to 7 mm', 'Dark reddish brown to black', 'Yellow-brown, up to 15 mm', 'Chicken coop litter'],
              ['[Flour beetle](pest/flour-beetles)', '3 to 4 mm', 'Reddish brown', 'Whitish, up to 8 mm', 'Flour and cereal'],
              ['[Ground beetle](pest/ground-beetles)', 'Often 10 to 15 mm', 'Black, straight line down the back, runs fast', 'Lives outdoors', 'Floor, near a door'],
            ],
          },
        },
        'A [cockroach](guide/identify-cockroaches) has a flat body and very long, thin antennae. A mealworm beetle has short ones.',
      ],
      lifecycle: [
        { title: 'Eggs', text: 'The female lays 300 to 500, right in the food.' },
        { title: 'Larva', text: 'White at first, it turns yellow as it grows. It stands up well to cold and dry conditions.' },
        { title: 'Adult', text: 'It appears in spring or early summer and lives two or three months.' },
        { title: 'Pace', text: 'One generation a year, says the University of Florida. A large number of worms therefore points to a bag forgotten for months.' },
      ],
      hidingPlaces: [
        'The bag of birdseed in the garage or shed',
        'The bottom of the dog or cat food bin',
        'Feed and bedding for chickens, rabbits or a horse',
        'A bag of flour or bran at the back of a damp basement',
        'Garden seeds from past years',
        'A bird nest in a wall or a birdhouse',
      ],
      health: [
        'Utah State University mentions that eggs or larvae swallowed with breakfast cereal can cause some digestive discomfort. The [CFIA](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food) says insects found in packaged dry food do not pose a health risk. Throw the food out all the same, because it is old or damp.',
        'If someone feels unwell after eating some, Info-Santé answers at 811.',
      ],
      prevention: [
        { title: 'A container that closes', text: 'Pour seed and feed into a rigid bin with a tight lid. A metal garbage can works in the garage.' },
        { title: 'Keep it dry', text: 'Put the bin on a shelf rather than on concrete. Grain that takes on moisture is what attracts them.' },
        { title: 'Small bags', text: 'Buy what your birds or your dog eat in a month, and finish the old bag before you open the new one.' },
        { title: 'A lid on live mealworms', text: 'If you keep some for a reptile or for chickens, use a bin with smooth sides and change the bran before it goes mouldy.' },
      ],
      extraSections: [
        {
          heading: 'Freezing the bag does not always work',
          blocks: [
            'For most flour insects, our guide to [bugs in food](guide/bugs-in-food) suggests four days in the freezer. Mealworms are tougher. The Canadian Grain Commission says their larvae survive up to three weeks at -15 °C.',
            'A bag left in the shed in January can therefore still hold live worms in spring. Throw it out. If it is a large new bag you want to keep, leave it in the freezer for more than a month and check it before you use it.',
          ],
        },
        {
          heading: 'Mealworm beetles in the chicken coop',
          blocks: [
            'A small black beetle 5.5 to 7 mm long in the litter is probably the lesser mealworm. The [Canadian Grain Commission](https://www.canada.ca/en/grain-commission/services/grain-quality/manage-stored-grain/identify-insect/secondary-insect-pests/lesser-mealworm.html) describes it as a known pest of poultry houses. It can transmit poultry diseases, and it burrows into insulation panels.',
            'Change all of the litter rather than adding more on top, and store feed outside the coop. If your hens seem sick, talk to a veterinarian. Do not apply any insecticide near them unless the label allows it.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Will escaped mealworms infest my house?',
          answer: 'They need grain, darkness and moisture. A few worms dropped on a clean, dry floor have none of that. Pick them up and check that none has reached a bag of food.',
        },
        {
          question: 'Do they eat wood or clothes?',
          answer: 'The Canadian Grain Commission lists mostly grain, flour, bread, meat scraps, feathers and dead insects among their foods. Holes in wool are more likely the work of [clothes moths](pest/clothes-moths) or [carpet beetles](pest/carpet-beetles).',
        },
        {
          question: 'Why are they in my basement if I keep no grain there?',
          answer: 'Think about what an animal may have carried in. A mouse stash, a bird nest in a vent or an old bait block will feed larvae. Look behind the freezer and under the stairs too.',
        },
        {
          question: 'Does it mean my house is dirty?',
          answer: 'The Canadian Grain Commission treats them as a sign of poor sanitation, but it is talking about grain bins and warehouses. At home one forgotten bag is enough, even in a well-kept house.',
        },
        {
          question: 'How much does an exterminator cost for mealworms?',
          answer: 'In a house, throwing out the right bag often solves the problem without us. If not, call 514 582-4400. The inspection is free, and the price depends on the work needed.',
        },
      ],
    },
  },
};

export default mealworms;
