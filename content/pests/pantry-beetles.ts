import type { Pest } from '../types';

const pantryBeetles: Pest = {
  updated: '2026-12-25',
  related: ['guide/bugs-in-food', 'pest/flour-beetles', 'pest/weevils', 'pest/larder-beetles', 'pest/pantry-moths'],
  sources: [
    { label: 'Commission canadienne des grains, stégobie des pharmacies', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/stegobie-pharmacies.html' },
    { label: 'Commission canadienne des grains, lasioderme du tabac', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/lasioderme-tabac.html' },
    { label: 'Commission canadienne des grains, cucujide des grains oléagineux', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-primaires/cucujide-oleagineux.html' },
    { label: 'Commission canadienne des grains, bruche du haricot', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-primaires/bruche-haricot.html' },
    { label: 'Virginia Tech, drugstore beetle and cigarette beetle', url: 'https://www.pubs.ext.vt.edu/3101/3101-1526/3101-1526.html' },
    { label: 'University of California, pantry pests', url: 'https://ipm.ucanr.edu/home-and-landscape/pantry-pests/' },
  ],
  text: {
    fr: {
      title: 'Petit insecte brun dans la cuisine : lequel est-ce?',
      description: "Stégobie, lasioderme, cucujide ou bruche du haricot : un tableau pour les reconnaître, l'aliment à fouiller pour chacun et quoi faire s'ils reviennent.",
      heading: 'Petits coléoptères bruns dans le garde-manger',
      summary: "Un coléoptère brun de 2 à 4 mm, sans long museau, vient le plus souvent d'un aliment sec : épices, céréales, noix, nourriture pour animaux ou haricots. Sa forme vous dit quel paquet ouvrir en premier. Jetez ce paquet et passez l'aspirateur, sans insecticide dans l'armoire.",
      imageCaption: "La stégobie des pharmacies a le dos rayé de fines lignes. C'est ce qui la sépare du lasioderme, dont le dos est lisse.",
      facts: [
        { label: 'Taille', value: '2 à 4 mm' },
        { label: 'Danger', value: "Aucun risque pour la santé, selon l'ACIA" },
        { label: 'Vient de', value: "Épices, avoine, noix, haricots secs, nourriture d'animaux" },
        { label: 'Insecticide', value: "Déconseillé dans l'armoire à nourriture" },
      ],
      signs: [
        {
          title: 'Des coléoptères à la fenêtre',
          text: "La stégobie et le lasioderme volent vers la lumière. Virginia Tech note qu'on les remarque souvent à ce moment-là, quand ils sont déjà nombreux. L'aliment touché peut être dans une autre pièce.",
        },
        {
          title: 'De petits trous dans un emballage',
          text: "Ces deux-là percent le papier, le tissu et l'aluminium pour atteindre la nourriture. Regardez les sachets d'épices et de tisane des deux côtés.",
        },
        {
          title: "Des insectes plats dans l'avoine",
          text: "Le cucujide est assez mince pour entrer dans une boîte fermée. Versez les flocons, le son ou les céréales sur une plaque foncée et attendez une minute.",
        },
        {
          title: 'Des trous ronds dans les haricots',
          text: "Chaque trou net marque la sortie d'une bruche. Dans un pot très infesté, il ne reste parfois que de la poussière.",
        },
      ],
      actNow: [
        "Attrapez un insecte avec du ruban adhésif transparent et comparez-le au tableau plus bas.",
        "Ouvrez d'abord ce que vous utilisez rarement : paprika, gingembre moulu, tisane, noix, vieux mélange à gâteau.",
        "Fouillez ensuite hors de la cuisine : croquettes, graines d'oiseaux, fleurs séchées, vieux appât à souris.",
        "Mettez ce qui est infesté dans un sac bien fermé et sortez-le aujourd'hui.",
        "Passez l'aspirateur dans les coins, les fentes et les trous de tablettes, puis videz-le dehors.",
      ],
      treatmentHeading: 'Quand appeler un exterminateur',
      treatment: [
        "Pour un paquet d'épices ou un sac de croquettes, gardez votre argent. L'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/pantry-pests/) dit que retirer l'aliment touché suffit, même quand l'infestation est grosse, et qu'un insecticide vaporisé près de la nourriture peut faire plus de tort que l'insecte.",
        'Appelez-nous dans ces situations :',
        {
          list: [
            "plus de trois semaines après le ménage, il en sort encore;",
            "ils arrivent d'un mur, d'une prise ou du plafond;",
            'vos voisins de palier en trouvent aussi;',
            "vous avez un commerce où l'on garde de la nourriture sèche. La page [pour les commerces alimentaires](business/groceries) explique ce qu'on fait.",
          ],
        },
        "Envoyez une [photo par WhatsApp](whatsapp) avec une pièce de monnaie à côté de l'insecte. On vous dit lequel c'est et si une visite servirait à quelque chose. L'inspection est gratuite.",
      ],
      identification: [
        "Commencez par le profil. Un insecte bombé, avec la tête cachée sous le corps, est une stégobie ou un lasioderme. Plat et étroit, c'est un cucujide. Rond avec de longues pattes, c'est une bruche.",
        {
          table: {
            caption: 'Cinq petits coléoptères du garde-manger',
            head: ['Insecte', 'Taille', 'À quoi on le reconnaît', 'Vole?', 'Où chercher'],
            rows: [
              ['Stégobie des pharmacies', '2,5 à 3 mm', "Bombée, dos rayé, antennes finies par trois gros segments", 'Oui', 'Épices, farine, chocolat, croquettes, cuir'],
              ['Lasioderme du tabac', '2 à 3,5 mm', 'Bombé et plus rond, dos lisse, antennes en dents de scie', 'Oui', 'Paprika, gingembre, riz, tabac, fleurs séchées'],
              ['Cucujide dentelé des grains', '3 mm', 'Plat, six dents de chaque côté derrière la tête', 'Non', 'Avoine, orge, fruits séchés, aliments emballés'],
              ['Cucujide des grains oléagineux', '3 mm', 'Presque identique, tempes plus étroites', 'Oui', 'Gruau, son, riz brun, noix, noix de coco'],
              ['Bruche du haricot', '3 à 4 mm', 'Ronde, longues pattes, ailes plus courtes que le corps', 'Oui', 'Haricots secs, lentilles, pois chiches'],
            ],
          },
        },
        "Ne perdez pas de temps à départager les deux cucujides, on s'en débarrasse de la même façon. Si l'insecte a un long museau, voyez les [charançons](pest/weevils). S'il est brun rougeâtre et vit dans la farine, ce sont probablement des [triboliums](pest/flour-beetles). Un insecte plus gros, noir avec une bande pâle, est un [dermeste](pest/larder-beetles).",
      ],
      lifecycle: [
        { title: 'Œuf', text: "Le lasioderme pond jusqu'à 100 œufs, un à un sur l'aliment. Le cucujide des grains oléagineux en pond de 200 à 300 en trois mois." },
        { title: 'Larve', text: "Elle creuse dans la nourriture et passe inaperçue. Celle de la bruche grandit à l'intérieur du haricot." },
        { title: 'Adulte', text: 'Le lasioderme vit de deux à quatre semaines. Un cucujide vit en moyenne de six à dix mois.' },
        { title: 'Vitesse', text: "Il faut de trois à quatre semaines au cucujide en été pour passer de l'œuf à l'adulte, et de six à huit au lasioderme." },
      ],
      hidingPlaces: [
        'Les pots de paprika, de poivre et de gingembre moulu',
        'Le gruau, le son et les noix au fond du garde-manger',
        'Le sac de croquettes au garage ou au sous-sol',
        "Les graines d'oiseaux et les semences de jardin",
        'Les bouquets de fleurs séchées et le tabac en vrac',
        "Un nid de souris dans un mur, avec les réserves qu'elles y ont mises",
      ],
      health: [
        "Vous en avez probablement mangé avant de les voir. L'[ACIA](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes) dit que les insectes trouvés dans un aliment sec emballé ne posent pas de risque pour la santé. L'Université du Maine ajoute qu'aucune maladie n'est associée aux cucujides.",
        "La stégobie doit son nom aux pharmacies, où elle mangeait des médicaments. Si vous en trouvez dans un flacon de comprimés ou de produits à base de plantes, appelez votre pharmacien avant la prochaine dose. Pour un malaise, appelez Info-Santé au 811.",
      ],
      prevention: [
        { title: 'Des pots étanches', text: "Prenez du verre ou du plastique rigide avec un couvercle étanche, même pour un mélange à gâteau jamais ouvert. Un paquet neuf peut être infesté sans que rien paraisse, selon [Penn State](https://extension.psu.edu/cigarette-beetle)." },
        { title: 'Les épices rares au congélateur', text: "Le paprika qu'on sort deux fois par année est l'endroit idéal pour un lasioderme. Au congélateur, il ne le nourrit plus." },
        { title: 'Les croquettes dans un bac', text: "Versez-les dans un bac rigide à couvercle. Videz et lavez ce bac avant d'y mettre un sac neuf." },
        { title: "Réglez les souris d'abord", text: "Des graines cachées dans un mur nourrissent ces insectes longtemps. Notre guide sur les [souris dans les murs](guide/mice-in-walls) aide à les repérer." },
      ],
      extraSections: [
        {
          heading: "En appartement, ils peuvent venir d'à côté",
          blocks: [
            "Le cucujide des grains oléagineux est surtout un problème de maison. La Commission canadienne des grains écrit qu'il passe parfois d'un logement à l'autre dans les immeubles d'habitation et qu'il y devient un problème chronique. Elle précise aussi qu'il ne survit pas à nos hivers dans un bâtiment non chauffé.",
            "Si votre garde-manger est vide, propre, et qu'il en entre encore, parlez-en au propriétaire et aux voisins d'à côté, d'en haut et d'en bas. Traiter votre cuisine seule ne réglera pas grand-chose si l'aliment touché est de l'autre côté du mur. Notre guide sur les [parasites qui viennent des voisins](guide/pests-from-neighbours) dit quoi écrire et à qui.",
          ],
        },
        {
          heading: 'Quand la cuisine est propre et que ça continue',
          blocks: [
            "Il reste un aliment oublié. Ces insectes mangent des choses auxquelles on ne pense pas, alors cherchez dans cet ordre :",
            {
              checklist: [
                'Sous et derrière la cuisinière et le frigo, où tombent les céréales',
                'Les appâts à souris au grain, même ceux du locataire précédent',
                'La décoration : fleurs séchées et épis de maïs',
                'Le garage et la remise, avec les croquettes et les graines',
                'Les vieux meubles rembourrés avec de la fibre de lin',
              ],
            },
            "Un piège à phéromones de quincaillerie dit si ça continue et dans quelle pièce. Vérifiez sur la boîte qu'il vise votre insecte, car certains n'attirent que les [mites alimentaires](pest/pantry-moths).",
          ],
        },
      ],
      faqs: [
        {
          question: "D'où viennent-ils si ma cuisine est propre?",
          answer: "De l'épicerie, le plus souvent. Ils entrent dans un paquet déjà infesté, à l'usine, à l'entrepôt ou au magasin. Un paquet neuf et scellé peut en contenir. Rapportez-le au commerce avec le reçu.",
        },
        {
          question: 'Est-ce que je peux garder les haricots qui ont des trous?',
          answer: "Jetez-les. Pour ceux qui ont l'air intacts, congelez-les au moins quatre jours. L'œuf peut avoir été pondu au champ et la larve se cache dans le haricot, alors un tri à l'œil ne suffit pas.",
        },
        {
          question: 'Combien de temps vais-je encore en voir?',
          answer: "Quelques semaines. Les adultes cachés dans les fentes vivent longtemps sans manger. Après trois semaines, l'[Université d'État de l'Oregon](https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests) conclut qu'une source est restée quelque part.",
        },
        {
          question: "Est-ce que l'eau de Javel ou le vinaigre les tue?",
          answer: "Laver les tablettes enlève les miettes, rien de plus. L'[Université d'État de l'Iowa](https://yardandgarden.extension.iastate.edu/encyclopedia/sawtoothed-grain-beetle) dit que l'eau de Javel, l'ammoniaque et les détergents n'ont aucun effet sur ces insectes. L'aspirateur fait mieux.",
        },
        {
          question: 'Combien coûte un exterminateur pour ces insectes?',
          answer: "La plupart des gens n'ont pas besoin d'une visite et n'ont donc rien à payer. S'il en faut une, l'inspection et la soumission sont gratuites, et le prix dépend du travail à faire.",
        },
      ],
    },
    en: {
      title: 'Tiny brown bugs in the pantry that are not weevils',
      description: 'Drugstore, cigarette, grain or bean beetle: a table to tell them apart, which food to search for each one, and what to do if they keep coming back.',
      heading: 'Tiny brown beetles in the pantry',
      summary: 'A brown beetle 2 to 4 mm long with no snout usually comes from dry food: spices, cereal, nuts, pet food or beans. Its shape tells you which package to open first. Throw that package out and vacuum, with no insecticide in the cupboard.',
      imageCaption: 'A drugstore beetle has fine lines down its back. A cigarette beetle has a smooth one.',
      facts: [
        { label: 'Size', value: '2 to 4 mm' },
        { label: 'Danger', value: 'No health risk, says the CFIA' },
        { label: 'Comes from', value: 'Spices, oats, nuts, dried beans, pet food' },
        { label: 'Insecticide', value: 'Not advised in a food cupboard' },
      ],
      signs: [
        {
          title: 'Beetles at the window',
          text: 'Drugstore and cigarette beetles fly to light. Virginia Tech says that is often when people first notice them, once there are plenty. The food they came from may be in another room.',
        },
        {
          title: 'Pinholes in a package',
          text: 'Those same two tunnel through paper, fabric and foil to reach food. Check both sides of spice packets and tea bags.',
        },
        {
          title: 'Flat bugs in the oats',
          text: 'Grain beetles are thin enough to slip into a closed box. Pour oats, bran or cereal onto a dark tray and wait a minute.',
        },
        {
          title: 'Round holes in beans',
          text: 'Each neat hole is where a bean weevil came out. In a badly infested jar there may be nothing left but dust.',
        },
      ],
      actNow: [
        'Catch one with clear tape and compare it with the table below.',
        'Open the things you rarely use first: paprika, ground ginger, herbal tea, nuts, an old cake mix.',
        'Then look outside the kitchen: kibble, birdseed, dried flowers, old mouse bait.',
        'Seal anything infested in a bag and take it out today.',
        'Vacuum the corners, cracks and shelf-pin holes, then empty the vacuum outdoors.',
      ],
      treatmentHeading: 'When to call an exterminator',
      treatment: [
        'For one jar of spice or a bag of kibble, keep your money. The [University of California](https://ipm.ucanr.edu/home-and-landscape/pantry-pests/) says removing the infested food works even in a large infestation, and that spraying insecticide near food may do you more harm than the insects.',
        'Call us if:',
        {
          list: [
            'more than three weeks after the cleanup, they are still showing up;',
            'they come out of a wall, an outlet or the ceiling;',
            'your neighbours on the same floor have them too;',
            'you run a business that stores dry food. Our page [for food shops](business/groceries) explains what we do.',
          ],
        },
        'Send a [photo on WhatsApp](whatsapp) with a coin next to the bug. We will tell you which one it is and whether a visit would help. The inspection is free.',
      ],
      identification: [
        'Start with the side view. A humped bug with its head tucked under is a drugstore or cigarette beetle. Flat and narrow means a grain beetle. Round with long legs means a bean weevil.',
        {
          table: {
            caption: 'Five tiny pantry beetles',
            head: ['Insect', 'Size', 'How to tell', 'Flies?', 'Where to look'],
            rows: [
              ['Drugstore beetle', '2.5 to 3 mm', 'Humped, lined back, antennae ending in three big segments', 'Yes', 'Spices, flour, chocolate, kibble, leather'],
              ['Cigarette beetle', '2 to 3.5 mm', 'Humped and rounder, smooth back, saw-edged antennae', 'Yes', 'Paprika, ginger, rice, tobacco, dried flowers'],
              ['Sawtoothed grain beetle', '3 mm', 'Flat, six teeth on each side behind the head', 'No', 'Oats, barley, dried fruit, packaged food'],
              ['Merchant grain beetle', '3 mm', 'Almost identical, narrower temples', 'Yes', 'Oatmeal, bran, brown rice, nuts, coconut'],
              ['Bean weevil', '3 to 4 mm', 'Round, long legs, wings shorter than the body', 'Yes', 'Dried beans, lentils, chickpeas'],
            ],
          },
        },
        'Do not bother telling the two grain beetles apart, since you deal with both the same way. If it has a long snout, see [weevils](pest/weevils). If it is reddish brown and lives in flour, you probably have [flour beetles](pest/flour-beetles). A bigger black one with a pale band is a [larder beetle](pest/larder-beetles).',
      ],
      lifecycle: [
        { title: 'Egg', text: 'A cigarette beetle lays up to 100 eggs, one at a time on the food. A merchant grain beetle lays 200 to 300 over three months.' },
        { title: 'Larva', text: 'It tunnels through the food and goes unseen. A bean weevil larva grows inside the bean.' },
        { title: 'Adult', text: 'Cigarette beetles live two to four weeks. Grain beetles live six to ten months on average.' },
        { title: 'Speed', text: 'In summer a grain beetle goes from egg to adult in three to four weeks. A cigarette beetle takes six to eight.' },
      ],
      hidingPlaces: [
        'Jars of paprika, pepper and ground ginger',
        'Oatmeal, bran and nuts at the back of the pantry',
        'The bag of kibble in the garage or basement',
        'Birdseed and garden seeds',
        'Dried flower arrangements and loose tobacco',
        'A mouse nest inside a wall, with the food the mice stored there',
      ],
      health: [
        'You probably ate a few before you noticed. The [CFIA](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food) says insects found in packaged dry food do not pose a health risk. The University of Maine adds that no diseases are associated with grain beetles.',
        'The drugstore beetle got its name by eating medicine in pharmacies. If you find some in a bottle of tablets or herbal products, call your pharmacist before the next dose. If someone feels unwell, call Info-Santé at 811.',
      ],
      prevention: [
        { title: 'Jars instead of bags', text: 'Use glass or hard plastic with a tight lid, even for a cake mix you never opened. A new package can be infested with nothing to see on the outside, says [Penn State](https://extension.psu.edu/cigarette-beetle).' },
        { title: 'Rarely used spices in the freezer', text: 'The paprika that comes out twice a year is an ideal home for cigarette beetles. In the freezer it stops feeding them.' },
        { title: 'Kibble in a bin', text: 'Pour it into a hard bin with a lid. Empty and wash that bin before you add a new bag.' },
        { title: 'Deal with mice first', text: 'Seeds hidden inside a wall can feed these beetles for a long time. Our guide to [mice in the walls](guide/mice-in-walls) helps you find them.' },
      ],
      extraSections: [
        {
          heading: 'In an apartment, they can come from next door',
          blocks: [
            'The merchant grain beetle is mainly a household problem. The Canadian Grain Commission writes that in apartment buildings it sometimes moves from unit to unit and becomes a chronic pest. It also says this beetle does not survive our winters in an unheated building.',
            'If your pantry is empty and clean and they still come in, talk to your landlord and to the neighbours beside, above and below you. Treating your kitchen alone will not solve much if the infested food is on the other side of the wall. Our guide to [pests that come from the neighbours](guide/pests-from-neighbours) covers what to write and to whom.',
          ],
        },
        {
          heading: 'When the kitchen is clean and it goes on',
          blocks: [
            'Some food has been missed. These beetles eat things you would not think of, so search in this order:',
            {
              checklist: [
                'Under and behind the stove and fridge, where cereal falls',
                'Grain-based mouse bait, including bait a previous tenant left',
                'Decorations: dried flowers and ears of corn',
                'The garage and shed, where kibble and seed are kept',
                'Old upholstered furniture stuffed with flax fibre',
              ],
            },
            'A pheromone trap from the hardware store shows whether it is still going on and in which room. Check on the box that it is made for your beetle, because some only attract [pantry moths](pest/pantry-moths).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Where do they come from if my kitchen is clean?',
          answer: 'The grocery store, most often. They arrive in a package that was infested at the plant, in a warehouse or on the shelf. A new, sealed package can have them. Take it back to the store with the receipt.',
        },
        {
          question: 'Can I keep the beans that have holes?',
          answer: 'Throw them out. Freeze the ones that look fine for at least four days. The egg may have been laid in the field and the larva hides inside the bean, so sorting by eye will not catch them all.',
        },
        {
          question: 'How long will I keep seeing them?',
          answer: 'A few weeks. Adults hiding in cracks can go a long time without food. After three weeks, [Oregon State University](https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests) concludes that a source is still there somewhere.',
        },
        {
          question: 'Does bleach or vinegar kill them?',
          answer: 'Washing the shelves removes crumbs and nothing more. [Iowa State University](https://yardandgarden.extension.iastate.edu/encyclopedia/sawtoothed-grain-beetle) says bleach, ammonia and detergent have no effect on these insects. The vacuum does a better job.',
        },
        {
          question: 'How much does an exterminator cost for these beetles?',
          answer: 'Most people do not need a visit, so they have nothing to pay. If you do need one, the inspection and the quote are free, and the price depends on the work.',
        },
      ],
    },
  },
};

export default pantryBeetles;
