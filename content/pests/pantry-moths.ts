import type { Pest } from '../types';

const pantryMoths: Pest = {
  updated: '2026-12-24',
  related: ['pest/clothes-moths', 'pest/fruit-flies', 'pest/cockroaches', 'commercial', 'pest/weevils'],
  sources: [
    { label: 'Protégez-Vous, prévenez les invasions de mites alimentaires', url: 'https://www.protegez-vous.ca/Nouvelles/Maison-et-environnement/prevenez-les-invasions-de-mites-alimentaires' },
    { label: 'Oregon State University, food and pantry pests', url: 'https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests' },
    { label: 'University of California IPM, pantry pests', url: 'https://ipm.ucanr.edu/home-and-landscape/pantry-pests/' },
    { label: 'Clemson University, Indian meal moth', url: 'https://hgic.clemson.edu/factsheet/indian-meal-moth/' },
    { label: 'Iowa State University, Indianmeal moth', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/indianmeal-moth' },
  ],
  text: {
    fr: {
      title: 'Mites alimentaires à Montréal : signes et traitement',
      description: "Des papillons dans la cuisine et des fils dans la farine? Ce sont des mites alimentaires. Comment trouver le sac infesté, le jeter et nettoyer l'armoire.",
      heading: 'Mites alimentaires : trouver la source et vider le garde-manger',
      summary: "La mite alimentaire est un petit papillon dont les larves vivent dans la farine, les céréales, les noix et la nourriture pour animaux. Trouvez l'emballage infesté et jetez-le, passez l'aspirateur dans les armoires, puis gardez vos aliments secs dans des pots fermés. La plupart des cuisines s'en sortent sans exterminateur.",
      imageCaption: "Les ailes de deux couleurs trahissent la pyrale indienne de la farine, la mite de cuisine la plus courante.",
      facts: [
        { label: 'Vrai nom', value: 'Pyrale indienne de la farine' },
        { label: 'Taille', value: '8 à 10 mm, ailes de deux couleurs' },
        { label: 'Mange', value: 'Farine, céréales, noix, graines, moulée' },
        { label: 'Santé', value: "Ne pique pas, mais gâte la nourriture" },
      ],
      signs: [
        {
          title: 'Des papillons le soir',
          text: 'Ils volent en zigzag dans la cuisine ou la pièce voisine quelques heures après le coucher du soleil.',
        },
        {
          title: 'Des fils dans la nourriture',
          text: 'Les larves tissent de la soie. La farine ou les flocons forment des mottes qui pendent au couvercle.',
        },
        {
          title: 'Des petites chenilles au plafond',
          text: "Blanchâtres ou rosées, elles quittent l'aliment pour faire leur cocon et montent aux murs. Elles peuvent finir loin de l'armoire. Si la vôtre est différente, comparez-la aux autres [petits vers](guide/worms-in-house).",
        },
        {
          title: "Des trous d'épingle dans un emballage",
          text: 'Les larves percent le plastique mince, le papier et le carton. Un sac jamais ouvert peut être infesté.',
        },
      ],
      actNow: [
        "Videz complètement le garde-manger. Ouvrez tout, y compris les épices, le chocolat, la nourriture du chat, les graines d'oiseaux et le maïs décoratif.",
        'Versez les produits douteux sur une plaque à biscuits et cherchez des fils, des larves ou des grumeaux.',
        "Mettez ce qui est infesté dans un sac fermé et sortez-le de la maison aujourd'hui.",
        "Passez l'aspirateur sur les tablettes, dans les coins, les fentes et les trous de tablettes. Essuyez, laissez sécher, puis videz l'aspirateur dehors.",
        'Rangez le reste dans du verre, du métal ou du plastique rigide à couvercle étanche.',
      ],
      treatment: [
        "Une infestation de mites alimentaires se règle en trouvant le bon sac, et vous pouvez le faire sans nous. Un insecticide n'atteint pas les larves dans un emballage, et il n'a rien à faire près de la nourriture.",
        'Appelez-nous si :',
        {
          list: [
            'vous voyez encore des papillons plus de trois semaines après un ménage complet;',
            'vous avez tout vidé sans trouver la source;',
            'les papillons viennent du logement voisin, de la chute à déchets ou d\'un local commun;',
            "c'est une épicerie, un restaurant ou un entrepôt. Voyez notre page pour les [commerces](commercial).",
          ],
        },
        "On inspecte alors la cuisine et ce qui l'entoure : derrière les électros, sous les plinthes d'armoires, dans la réserve du sous-sol, et parfois dans un vieux nid de rongeur plein de grains. Le prix se donne par téléphone, et la soumission est gratuite.",
      ],
      identification: [
        "Au repos, la mite alimentaire replie ses ailes le long du corps. Le tiers avant est gris pâle, le reste est brun cuivré. Si votre papillon est d'une seule couleur et sort d'une garde-robe, vous avez une [mite de vêtements](pest/clothes-moths), et la solution change complètement.",
        {
          table: {
            caption: 'Quel insecte est dans votre cuisine?',
            head: ['Indice', 'Mite alimentaire', 'Mite de vêtements', 'Mouche à fruits'],
            rows: [
              ['Aspect', 'Papillon gris et brun cuivré', 'Papillon doré uni', 'Petite mouche aux yeux rouges'],
              ['Taille', '8 à 10 mm', '6 à 8 mm', '3 mm'],
              ['Où', 'Garde-manger, plafond', 'Garde-robe, tapis de laine', 'Fruits, compost, bouteilles vides'],
              ['Source', 'Aliments secs', 'Laine, fourrure, plumes', 'Tout ce qui fermente'],
              ['Premier geste', "Trouver et jeter l'emballage", 'Laver ou congeler les lainages', 'Sortir les fruits et rincer les bouteilles'],
            ],
          },
        },
        'Les petites mouches qui tournent autour du bol de fruits ont leur propre page : [mouches à fruits](pest/fruit-flies).',
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle pond de 200 à 300 œufs directement sur l'aliment. Ils sont trop petits pour que vous les voyiez." },
        { title: 'Larve', text: "Elle mange et tisse sa soie dans l'emballage, puis part chercher un coin pour se transformer." },
        { title: 'Cocon', text: 'Il se cache dans une fente, sous une tablette ou au bord du plafond.' },
        { title: 'Papillon', text: "Il apparaît de six à huit semaines après la ponte quand il fait chaud, et la femelle commence à pondre trois jours plus tard." },
      ],
      hidingPlaces: [
        "Le sac de farine ou de riz ouvert, au fond de l'armoire du haut",
        "Les gros sacs de moulée ou de graines d'oiseaux au garage ou au sous-sol",
        'Les noix, les fruits séchés, le chocolat et les tisanes',
        'Les épices rouges : paprika, piment, poudre de chili',
        'Les couronnes et le maïs décoratif gardés pour les Fêtes',
        "Les trous de tablettes, les charnières et le dessous du papier d'étagère",
      ],
      health: [
        "Protégez-Vous rapporte que la pyrale indienne de la farine n'est pas dangereuse pour la santé. Elle ne pique pas et ne transmet pas de maladie connue. L'Université d'État de l'Oregon ajoute qu'on ne connaît aucune maladie causée par un aliment infesté qui a été cuit ou congelé.",
        "Jetez-le quand même. Les larves y laissent de la soie et des excréments, et un aliment gardé à l'humidité peut aussi moisir. Si vous en avez mangé et que vous ne vous sentez pas bien, appelez Info-Santé au 811.",
      ],
      prevention: [
        { title: "Regardez l'emballage au magasin", text: "Laissez sur la tablette un sac percé ou plein de fils. Les œufs arrivent souvent avec l'épicerie." },
        { title: 'Congelez les gros sacs', text: 'De quatre à sept jours à -18 °C à leur arrivée, puis dans un contenant.' },
        { title: 'Choisissez le bon pot', text: 'Du verre, du métal ou du plastique épais. Un sac à fermeture coulissante se fait percer.' },
        { title: 'Achetez pour deux à quatre mois', text: "La farine oubliée depuis l'an dernier est la source la plus banale." },
        { title: 'Surveillez la moulée', text: 'La nourriture pour animaux et les graines d\'oiseaux restent longtemps au même endroit. Gardez-les dans une chaudière à couvercle étanche.' },
      ],
      extraSections: [
        {
          heading: 'Pourquoi il reste des papillons après le ménage',
          blocks: [
            "Des larves étaient déjà parties faire leur cocon dans une fente quand vous avez jeté le sac. Elles sortent en papillons dans les deux ou trois semaines qui suivent. Écrasez-les ou aspirez-les, et surveillez le calendrier.",
            "Après trois semaines, un papillon veut dire qu'un aliment infesté vous a échappé. Recommencez par les endroits qu'on oublie : la boîte à lunch, la réserve d'urgence, les graines à germer, la nourriture du hamster.",
            "Un piège à phéromones, vendu en quincaillerie, attire les mâles et montre où l'activité est la plus forte. Quand il reste vide de quatre à six semaines, l'infestation est finie.",
          ],
        },
        {
          heading: 'Quoi jeter et quoi garder',
          blocks: [
            {
              list: [
                'Jetez tout ce qui contient des fils, des larves ou des mottes.',
                "Congelez de quatre à sept jours, à -18 °C, les produits d'apparence normale qui étaient à côté. Une entomologiste de l'Insectarium de Montréal conseille d'alterner un ou deux séjours au congélateur avec quelques jours au chaud.",
                'Gardez les conserves et les pots de verre à couvercle vissé, une fois essuyés.',
              ],
            },
            "L'eau de Javel et les détergents n'ont aucun effet sur ces insectes, selon l'Université d'État de l'Iowa. Comptez sur l'aspirateur, surtout dans les fentes.",
          ],
        },
      ],
      faqs: [
        {
          question: "D'où viennent les mites alimentaires?",
          answer: "De l'épicerie, la plupart du temps. Les œufs sont déjà dans l'emballage ou collés dessus, et ils éclosent quelques semaines plus tard dans votre armoire. Votre ménage n'y est pour rien.",
        },
        {
          question: "J'ai mangé de la farine avec des mites. Est-ce dangereux?",
          answer: "Aucune maladie connue n'est liée à un aliment infesté qui a été cuit ou congelé. C'est désagréable, sans plus. Jetez le reste du sac et vérifiez ce qui était rangé à côté.",
        },
        {
          question: "Combien de temps faut-il pour s'en débarrasser?",
          answer: "Une fois l'aliment infesté parti et les armoires aspirées, vous verrez encore quelques papillons pendant environ trois semaines. S'il en vient toujours après, il reste une source. Le guide sur les [mites alimentaires](guide/get-rid-of-pantry-moths) dit où la chercher.",
        },
        {
          question: 'Est-ce que les mites alimentaires mangent les vêtements?',
          answer: "Non. Leurs larves vivent dans la nourriture sèche. Des trous dans la laine viennent d'une [mite de vêtements](pest/clothes-moths) ou d'un [anthrène](pest/carpet-beetles).",
        },
        {
          question: 'Les pièges à mites suffisent-ils?',
          answer: "Non. Ils prennent seulement les mâles, et les femelles déjà fécondées continuent de pondre. Servez-vous-en pour trouver la source et pour vérifier que c'est bien fini.",
        },
      ],
    },
    en: {
      title: 'Pantry moths in Montreal: signs and treatment',
      description: 'Moths in the kitchen and webbing in the flour? Those are pantry moths. How to find the infested bag, clean the cupboard and know when the problem is over.',
      heading: 'Pantry moths: find the source and clear the cupboard',
      summary: 'Pantry moths are small moths whose larvae live in flour, cereal, nuts and pet food. Find the infested package and throw it out, vacuum the cupboards, then keep dry food in sealed jars. Most kitchens get through it without an exterminator.',
      imageCaption: 'Two-tone wings give away the Indian meal moth, the usual moth in kitchens.',
      facts: [
        { label: 'Real name', value: 'Indian meal moth' },
        { label: 'Size', value: '8 to 10 mm, two-tone wings' },
        { label: 'Eats', value: 'Flour, cereal, nuts, seeds, pet food' },
        { label: 'Health', value: 'Does not bite, but spoils food' },
      ],
      signs: [
        {
          title: 'Moths in the evening',
          text: 'They zigzag around the kitchen or the next room a few hours after sunset.',
        },
        {
          title: 'Webbing in food',
          text: 'Larvae spin silk. Flour or oats form clumps that hang from the lid.',
        },
        {
          title: 'Small caterpillars on the ceiling',
          text: 'Off-white or pinkish, they leave the food to spin a cocoon and climb the walls. They can end up far from the cupboard. If yours looks different, compare it with other [small worms](guide/worms-in-house).',
        },
        {
          title: 'Pinholes in a package',
          text: 'Larvae chew through thin plastic, paper and cardboard. A bag you never opened can be infested.',
        },
      ],
      actNow: [
        'Empty the pantry completely. Open everything, including spices, chocolate, cat food, birdseed and decorative corn.',
        'Pour anything doubtful onto a cookie sheet and look for threads, larvae or clumps.',
        'Seal infested food in a bag and get it out of the house today.',
        'Vacuum shelves, corners, cracks and shelf peg holes. Wipe down, let it dry, then empty the vacuum outside.',
        'Store the rest in glass, metal or hard plastic with a tight lid.',
      ],
      treatment: [
        'A pantry moth problem is solved by finding the infested bag, and we would rather tell you that before you pay. Insecticide cannot reach larvae inside a package, and it should not be used near food.',
        'Call us if:',
        {
          list: [
            'you still see moths more than three weeks after a full cleaning;',
            'you emptied everything and never found the source;',
            'the moths come from next door, the garbage chute or a shared room;',
            'it is a grocery store, restaurant or warehouse. See our page for [businesses](commercial).',
          ],
        },
        'We then check behind the appliances, under the cabinet kickplates, in basement storage and sometimes in an old rodent nest full of grain. We give the price by phone, and the quote is free.',
      ],
      identification: [
        'At rest, a pantry moth folds its wings along its body. The front third is pale grey and the rest is coppery brown. If your moth is one solid colour and came out of a closet, it is a [clothes moth](pest/clothes-moths), and the fix is completely different.',
        {
          table: {
            caption: 'Which insect is in your kitchen?',
            head: ['Clue', 'Pantry moth', 'Clothes moth', 'Fruit fly'],
            rows: [
              ['Appearance', 'Grey and coppery brown moth', 'Plain gold moth', 'Tiny fly with red eyes'],
              ['Size', '8 to 10 mm', '6 to 8 mm', '3 mm'],
              ['Where', 'Pantry, ceiling', 'Closet, wool rugs', 'Fruit, compost, empty bottles'],
              ['Source', 'Dry food', 'Wool, fur, feathers', 'Anything fermenting'],
              ['First move', 'Find the package and toss it', 'Wash or freeze the wool', 'Take out the fruit and rinse the bottles'],
            ],
          },
        },
        'For tiny flies circling the fruit bowl, see our [fruit flies](pest/fruit-flies) page.',
      ],
      lifecycle: [
        { title: 'Egg', text: 'A female lays 200 to 300 eggs right on the food. They are too small for you to see.' },
        { title: 'Larva', text: 'It eats and spins silk inside the package, then leaves to find a corner where it can change.' },
        { title: 'Cocoon', text: 'It hides in a crack, under a shelf or along the edge of the ceiling.' },
        { title: 'Moth', text: 'It shows up six to eight weeks after the egg was laid in warm weather, and a female starts laying about three days later.' },
      ],
      hidingPlaces: [
        'The open bag of flour or rice at the back of the top cupboard',
        'Big sacks of pet food or birdseed in the garage or basement',
        'Nuts, dried fruit, chocolate and herbal tea',
        'Red spices: paprika, chili powder, crushed peppers',
        'Wreaths and decorative corn kept for the holidays',
        'Shelf peg holes, hinges and the underside of shelf paper',
      ],
      health: [
        'Protégez-Vous, the Quebec consumer magazine, reports that the Indian meal moth is not dangerous to your health. It does not bite and is not known to carry disease. Oregon State University adds that infested food which has been cooked or frozen is not known to cause illness.',
        'Throw it out anyway. Larvae leave silk and droppings behind, and food kept damp can also go mouldy. If you ate some and feel unwell, call Info-Santé at 811.',
      ],
      prevention: [
        { title: 'Check the package in the store', text: 'Leave a punctured or webbed bag on the shelf. Eggs often come home with the groceries.' },
        { title: 'Freeze the big bags', text: 'Freeze them for four to seven days at -18 °C when you bring them home, then move them into a container.' },
        { title: 'Pick the right jar', text: 'Glass, metal or thick plastic. Larvae can chew through a zip bag.' },
        { title: 'Buy two to four months at a time', text: "Flour forgotten since last year is the most common source." },
        { title: 'Watch the pet food', text: 'Kibble and birdseed sit in one place for a long time. Keep them in a pail with a tight lid.' },
      ],
      extraSections: [
        {
          heading: 'Why you still see moths after cleaning',
          blocks: [
            'Some larvae had already left to spin a cocoon in a crack when you threw out the bag. They come out as moths over the next two or three weeks. Squash or vacuum them, and keep an eye on the calendar.',
            'After three weeks, a moth means you missed something. Start again with the places people forget: the lunch box, the emergency supplies, the sprouting seeds, the hamster food.',
            'A pheromone trap from the hardware store attracts males and shows where activity is highest. When it stays empty for four to six weeks, the infestation is over.',
          ],
        },
        {
          heading: 'What to throw out and what to keep',
          blocks: [
            {
              list: [
                'Throw out anything with threads, larvae or clumps.',
                'Freeze normal-looking products that sat nearby for four to seven days at -18 °C. An entomologist at the Montreal Insectarium suggests alternating one or two stays in the freezer with a few days at room temperature.',
                'Keep cans and screw-top glass jars once you have wiped them.',
              ],
            },
            'Bleach and detergent have no effect on these insects, according to Iowa State University. Rely on the vacuum, especially in cracks.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Where do pantry moths come from?',
          answer: 'Usually the grocery store. Eggs are already in the package or stuck to it, and they hatch in your cupboard a few weeks later. It says nothing about your housekeeping.',
        },
        {
          question: 'I ate flour with moths in it. Is that dangerous?',
          answer: 'No known illness is linked to infested food that was cooked or frozen. It is unpleasant and that is about all. Throw out the rest of the bag and check whatever was stored beside it.',
        },
        {
          question: 'How long does it take to get rid of pantry moths?',
          answer: 'Once the infested food is gone and the cupboards are vacuumed, expect a few stray moths for about three weeks. If they keep coming, there is still a source. Our guide on [getting rid of pantry moths](guide/get-rid-of-pantry-moths) says where to look.',
        },
        {
          question: 'Do pantry moths eat clothes?',
          answer: 'No. Their larvae live in dry food. Holes in wool come from a [clothes moth](pest/clothes-moths) or a [carpet beetle](pest/carpet-beetles).',
        },
        {
          question: 'Are moth traps enough?',
          answer: 'No. They catch only males, and females that have already mated keep laying. Use them to find the source and to check that it is really over.',
        },
      ],
    },
  },
};

export default pantryMoths;
