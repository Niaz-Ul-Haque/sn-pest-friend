import type { Pest } from '../types';

const flourBeetles: Pest = {
  updated: '2026-12-24',
  related: ['guide/bugs-in-food', 'pest/weevils', 'pest/pantry-moths', 'pest/booklice', 'guide/restaurant-pests'],
  sources: [
    { label: 'Commission canadienne des grains, tribolium rouge de la farine', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-primaires/tribolium-rouge-farine.html' },
    { label: 'Commission canadienne des grains, tribolium brun de la farine', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-primaires/tribolium-brun-farine.html' },
    { label: 'Commission canadienne des grains, stégobie des pharmacies', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/stegobie-pharmacies.html' },
    { label: 'University of California, pantry pests', url: 'https://ipm.ucanr.edu/home-and-landscape/pantry-pests/' },
    { label: 'University of Maine, grain beetles', url: 'https://extension.umaine.edu/ipm/ipddl/publications/5034e/' },
    { label: 'Oregon State University, food and pantry pests', url: 'https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests' },
  ],
  text: {
    fr: {
      title: 'Tribolium : petit insecte brun dans la farine',
      description: "De petits insectes bruns dans la farine ou les armoires? Tribolium, cucujide ou stégobie : un tableau pour les distinguer, puis comment trouver le paquet.",
      heading: 'Triboliums et petits insectes bruns dans la farine',
      summary: "Un petit insecte brun rougeâtre de 3 à 4 mm dans la farine est probablement un tribolium. Il ne transmet pas de maladie connue, mais il donne une mauvaise odeur à la farine. Jetez le paquet infesté, vérifiez les autres et passez l'aspirateur dans l'armoire.",
      imageCaption: "Le tribolium est plat, brun rougeâtre et sans museau. Il se glisse facilement sous le rabat d'un sac de farine.",
      facts: [
        { label: 'Taille', value: '3 à 4 mm' },
        { label: 'Vit dans', value: 'Farine, mélanges, épices, moulée' },
        { label: 'Danger', value: 'Aucune maladie connue' },
        { label: 'Durée de vie', value: 'Environ un an, parfois plus' },
      ],
      signs: [
        {
          title: 'Une odeur âcre dans la farine',
          text: "Dérangés, les triboliums libèrent une sécrétion qui sent fort. Selon la Commission canadienne des grains, elle rend la farine impropre à la consommation.",
        },
        {
          title: 'Une farine un peu rosée',
          text: "La teinte apparaît quand ils sont très nombreux. Rendu là, jetez le sac sans essayer de le tamiser.",
        },
        {
          title: 'Des vers minces, blanc jaunâtre',
          text: "Ce sont les larves. Elles ont l'air de petits bouts de fil de fer et restent cachées dans la farine.",
        },
        {
          title: "Des insectes loin de l'armoire",
          text: "Un adulte sur le comptoir ou sur un mur peut venir d'un paquet rangé à l'autre bout de la cuisine. Commencez par les produits qui servent le moins.",
        },
      ],
      actNow: [
        "Prenez-en un avec du ruban adhésif et comparez-le au tableau plus bas. L'insecte vous dit quel aliment chercher.",
        "Tamisez un peu de chaque farine sur une feuille blanche, attendez quelques minutes et regardez si ça bouge.",
        "Jetez le paquet infesté dans un sac fermé, dehors. Notre guide sur les [insectes dans la nourriture](guide/bugs-in-food) explique quoi garder et comment congeler le reste.",
        "Passez l'aspirateur dans les trous de tablettes, les joints et sous le papier d'armoire.",
        "Rangez ce qui reste dans des pots séparés. Si un pot se remplit d'insectes, vous saurez lequel était touché.",
      ],
      treatmentHeading: 'Quand appeler un exterminateur',
      treatment: [
        "Dans la plupart des cuisines, vous n'en avez pas besoin. L'Université de Californie déconseille les insecticides contre les insectes du garde-manger, et un produit vaporisé n'atteint pas ceux qui sont dans un sac. Une fois le paquet sorti, il reste des adultes égarés pendant quelque temps. Continuez l'aspirateur.",
        "Selon l'Université d'État de l'Oregon, si vous en voyez encore plus de trois semaines après le ménage, il reste une source. C'est le bon moment pour nous écrire. On regarde derrière les électros, sous les armoires et dans les murs où des [souris](pest/mice) ont pu entreposer de la nourriture.",
        "Dans un logement, avertissez le propriétaire si les insectes arrivent d'une fissure ou d'une armoire vide. Pour un restaurant ou une boulangerie, voyez la page des [commerces](commercial). L'inspection est gratuite et le prix se donne par téléphone.",
      ],
      identification: [
        "La Commission canadienne des grains signale ces cinq petits coléoptères bruns au Canada. Une loupe ou le zoom du téléphone suffit pour les séparer.",
        {
          table: {
            caption: 'Les petits coléoptères bruns de la cuisine',
            head: ['Insecte', 'Taille', 'Forme', 'Vole?', 'Ce qu\'il mange'],
            rows: [
              ['Tribolium rouge', 'Environ 4 mm', 'Allongé, plat, lisse', 'Oui, par temps chaud', 'Farine, épices, fruits séchés, chocolat'],
              ['Tribolium brun', 'Environ 4 mm', 'Pareil au rouge', 'Non', 'Farine, poussière et grains brisés'],
              ['Cucujide dentelé', 'Environ 3 mm', 'Très mince, six dents de chaque côté du thorax', 'Non', 'Avoine, céréales, fruits séchés'],
              ['Stégobie des pharmacies', '2,5 à 3 mm', 'Ovale, dos rayé de lignes fines', 'Oui, vers la lumière', 'Épices, chocolat, nourriture pour chien, cuir'],
              ['Lasioderme du tabac', '2 à 3,5 mm', 'Ovale, plus rond, dos lisse', 'Oui, vers la lumière', 'Tabac, épices, herbes séchées, riz'],
            ],
          },
        },
        "Si le vôtre a un long museau, c'est un [charançon](pest/weevils), et il faut chercher un sac de grains entiers. Un insecte beige et mou de 1 à 2 mm fait plutôt penser aux [psoques](pest/booklice).",
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle du tribolium rouge en pond de 400 à 500 dans la nourriture. Ils sont collants et s'accrochent aux sacs et aux boîtes." },
        { title: 'Larve', text: "Blanchâtre avec des bandes brunes, elle atteint 8 mm. Elle mange la même chose que l'adulte." },
        { title: 'Adulte', text: "Il vit un an en moyenne et parfois presque quatre, d'après l'Université de Californie." },
        { title: 'Vitesse', text: "Il faut 28 jours de l'œuf à l'adulte autour de 31 °C. Le tribolium brun se reproduit dès 19 °C, donc à la température d'une cuisine." },
      ],
      hidingPlaces: [
        "Le sac de farine entamé, sous le rabat plié",
        "Les mélanges à gâteau, à crêpes et à pain oubliés au fond",
        "Les pots d'épices, piment compris",
        "Le sac de moulée ou de graines d'oiseaux",
        "Le grille-pain et l'espace sous la cuisinière",
        "Les joints et les trous de tablettes",
      ],
      health: [
        "L'[Agence canadienne d'inspection des aliments](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes) dit que les insectes trouvés dans les aliments emballés ne présentent aucun risque pour la santé. L'Université d'État de l'Oregon précise qu'ils ne transmettent aucune maladie connue.",
        "Si vous en avez trouvé un ou deux et que la farine sent normal, vous pouvez la tamiser, puis la cuire ou la congeler, selon la même université. Jetez une farine qui sent fort ou qui a rosi. Certaines personnes peuvent réagir aux morceaux d'insectes, selon l'[Université de l'Alaska](https://uaf.edu/ces/publications/database/insects-pests/pantry-pests.php). En cas de symptômes, appelez Info-Santé au 811, ou le 911 si la personne a du mal à respirer.",
      ],
      prevention: [
        { title: 'Datez vos farines', text: "Écrivez le mois d'achat sur le pot. Les insectes s'installent surtout dans ce qui dort longtemps sur la tablette." },
        { title: 'Fermez pour vrai', text: "Un pot de verre à joint de caoutchouc ou un contenant rigide étanche. Un sac roulé avec une pince laisse passer un insecte de 3 mm." },
        { title: 'Videz avant de remplir', text: "Nettoyez le contenant entre deux sacs. Un fond de vieille farine suffit pour repartir la colonie." },
        { title: 'Regardez à l\'épicerie', text: "Laissez sur la tablette un emballage percé, déchiré ou poussiéreux. Vous pouvez rapporter au magasin un paquet infesté." },
      ],
      extraSections: [
        {
          heading: "Quand on ne trouve pas d'où ils viennent",
          blocks: [
            "Vous avez tout jeté et il en sort encore. Suivez cet ordre, du plus simple au plus long.",
            {
              steps: [
                "Ouvrez les paquets scellés. Ces insectes entrent dans le papier, le carton et le plastique mince.",
                "Vérifiez ce qui n'est pas rangé avec la nourriture : fleurs séchées, pot-pourri, thé, moulée au sous-sol.",
                "Tirez la cuisinière et le frigo, puis aspirez la farine tombée derrière.",
                "Mettez un carton collant dans chaque armoire et notez la date. Celle qui en attrape le plus est la plus proche de la source.",
                "S'il n'y a rien dans la cuisine, pensez aux murs. L'appât à rongeurs et les réserves des souris nourrissent aussi ces insectes.",
              ],
            },
            "Les pièges à mites alimentaires attirent des papillons. Ils n'attrapent les coléoptères que si l'étiquette le dit.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les triboliums mordent ou piquent?',
          answer: "Non, selon l'[Université de Floride](https://journals.flvc.org/edis/article/download/114186/109497/158903). Si vous avez des piqûres, cherchez une autre cause, comme les [punaises de lit](pest/bed-bugs).",
        },
        {
          question: 'Sont-ils arrivés parce que ma cuisine est sale?',
          answer: "Non. Ils arrivent généralement dans un paquet. L'ACIA explique qu'un insecte peut entrer dans un aliment à n'importe quelle étape, de la récolte jusqu'à la maison.",
        },
        {
          question: "Est-ce qu'ils survivent à l'hiver au Québec?",
          answer: "À l'intérieur, oui. La Commission canadienne des grains dit que les triboliums rouges et bruns sont présents partout au Canada et qu'ils survivent à l'hiver dans des endroits chauffés et protégés. Un garage gelé ne leur convient pas, une cuisine oui.",
        },
        {
          question: 'Combien coûte un traitement contre les triboliums?',
          answer: "On n'affiche pas de prix pour ces insectes, parce que le ménage suffit souvent. Envoyez une photo [par WhatsApp](whatsapp). Si une visite est utile, l'inspection est gratuite et on vous dit le prix par téléphone.",
        },
      ],
    },
    en: {
      title: 'Flour beetles: tiny brown beetles in the kitchen',
      description: 'Tiny brown beetles in your flour or cupboards? A table to tell flour, grain, drugstore and cigarette beetles apart, and how to find the source package.',
      heading: 'Flour beetles and other tiny brown beetles in the kitchen',
      summary: 'A reddish-brown beetle 3 to 4 mm long in your flour is probably a flour beetle. It is not known to carry disease, but it makes flour smell bad. Throw out the infested package, check the others and vacuum the cupboard.',
      imageCaption: 'A flour beetle is flat and reddish brown, with no snout. It slips easily under the folded top of a flour bag.',
      facts: [
        { label: 'Size', value: '3 to 4 mm' },
        { label: 'Lives in', value: 'Flour, mixes, spices, pet food' },
        { label: 'Danger', value: 'No known disease' },
        { label: 'Lifespan', value: 'About a year, sometimes longer' },
      ],
      signs: [
        {
          title: 'Flour with a sharp smell',
          text: 'Disturbed flour beetles release a strong-smelling secretion. The Canadian Grain Commission says it makes flour unfit to eat.',
        },
        {
          title: 'Flour with a pink tinge',
          text: 'The colour shows up when there are a great many of them. At that point throw out the bag instead of sifting it.',
        },
        {
          title: 'Thin, yellowish-white worms',
          text: 'These are the larvae. They look like short bits of wire and stay hidden in the flour.',
        },
        {
          title: 'Beetles far from the cupboard',
          text: 'One on the counter or on a wall may have come from a package at the other end of the kitchen. Start with the food you use least.',
        },
      ],
      actNow: [
        'Pick one up with clear tape and compare it with the table below. The insect tells you which food to look for.',
        'Sift a little of each flour onto white paper, wait a few minutes and watch for movement.',
        'Put the infested package in a sealed bag outside. Our guide to [bugs in food](guide/bugs-in-food) explains what to keep and how to freeze the rest.',
        'Vacuum the shelf-pin holes, the joints and under the shelf liner.',
        'Store what is left in separate jars. If beetles show up in one of them, you know which food had them.',
      ],
      treatmentHeading: 'When to call an exterminator',
      treatment: [
        'In most kitchens you do not need one. The University of California advises against insecticide for pantry insects, and a spray cannot reach the ones inside a bag. After the package is gone, a few stray adults will keep turning up for a while. Keep vacuuming.',
        'Oregon State University says that if you still see them more than three weeks after the cleanup, there is still a source. That is a good time to write to us. We look behind appliances, under cabinets and in walls where [mice](pest/mice) may have stored food.',
        'If you rent, tell your landlord when the beetles come out of a crack or an empty cupboard. For a restaurant or bakery, see our [commercial](commercial) page. The inspection is free and we give the price by phone.',
      ],
      identification: [
        'The Canadian Grain Commission reports all five of these small brown beetles in Canada. A magnifying glass or the zoom on your phone is enough to separate them.',
        {
          table: {
            caption: 'Small brown beetles in the kitchen',
            head: ['Insect', 'Size', 'Shape', 'Flies?', 'What it eats'],
            rows: [
              ['Red flour beetle', 'About 4 mm', 'Long, flat, smooth', 'Yes, in warm weather', 'Flour, spices, dried fruit, chocolate'],
              ['Confused flour beetle', 'About 4 mm', 'Same as the red one', 'No', 'Flour, grain dust and broken grain'],
              ['Sawtoothed grain beetle', 'About 3 mm', 'Very slim, six teeth on each side of the thorax', 'No', 'Oats, cereal, dried fruit'],
              ['Drugstore beetle', '2.5 to 3 mm', 'Oval, fine lines down the back', 'Yes, toward light', 'Spices, chocolate, dog food, leather'],
              ['Cigarette beetle', '2 to 3.5 mm', 'Rounder oval, smooth back', 'Yes, toward light', 'Tobacco, spices, dried herbs, rice'],
            ],
          },
        },
        'If yours has a long snout, it is a [weevil](pest/weevils), and you should be looking for a bag of whole grain. A soft, tan insect 1 to 2 mm long is more likely one of the [booklice](pest/booklice).',
      ],
      lifecycle: [
        { title: 'Egg', text: 'A female red flour beetle lays 400 to 500 in the food. They are sticky and cling to bags and boxes.' },
        { title: 'Larva', text: 'Whitish with brown bands, it grows up to 8 mm. It eats the same food as the adult.' },
        { title: 'Adult', text: 'It lives a year on average and sometimes almost four, according to the University of California.' },
        { title: 'Speed', text: 'Egg to adult takes 28 days at about 31 °C. Confused flour beetles breed from 19 °C, so a normal kitchen is warm enough.' },
      ],
      hidingPlaces: [
        'The open bag of flour, under the folded top',
        'Cake, pancake and bread mixes forgotten at the back',
        'Spice jars, including red pepper',
        'The bag of kibble or birdseed',
        'The toaster and the space under the stove',
        'Cupboard joints and shelf-pin holes',
      ],
      health: [
        'The [Canadian Food Inspection Agency](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food) (CFIA) says insects in packaged food do not pose a health risk. Oregon State University says they are not known to spread any disease.',
        'If you found one or two and the flour smells normal, Oregon State says you can sift it, then cook or freeze it. Throw out flour that smells strong or has turned pink. Some people may react to insect parts, according to the [University of Alaska](https://uaf.edu/ces/publications/database/insects-pests/pantry-pests.php). If you have symptoms, call Info-Santé at 811, or 911 for trouble breathing.',
      ],
      prevention: [
        { title: 'Date your flour', text: 'Write the month you bought it on the jar. These insects mostly settle in food that sits on the shelf for a long time.' },
        { title: 'Close it properly', text: 'Use a glass jar with a rubber seal or a hard airtight container. A rolled bag with a clip lets a 3 mm insect through.' },
        { title: 'Empty before you refill', text: 'Clean the container between bags. A layer of old flour at the bottom is enough to start them again.' },
        { title: 'Look before you buy', text: 'Leave a pierced, torn or dusty package on the store shelf. You can take an infested one back.' },
      ],
      extraSections: [
        {
          heading: 'When you cannot find where they come from',
          blocks: [
            'You threw everything out and they are still coming. Work in this order, from the quickest check to the longest.',
            {
              steps: [
                'Open the sealed packages. These insects get into paper, cardboard and thin plastic.',
                'Check what is not stored with the food, such as dried flowers, potpourri, tea or kibble in the basement.',
                'Pull out the stove and fridge, then vacuum up the flour that fell behind them.',
                'Put a sticky card in each cupboard and write the date on it. The one that catches the most is closest to the source.',
                'If the kitchen is clear, think about the walls. Rodent bait and food stored by mice also feed these insects.',
              ],
            },
            'Pantry moth traps attract moths. They only catch beetles if the label says so.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do flour beetles bite or sting?',
          answer: 'No, according to the [University of Florida](https://journals.flvc.org/edis/article/download/114186/109497/158903). If you have bites, look for another cause, such as [bed bugs](pest/bed-bugs).',
        },
        {
          question: 'Did they come because my kitchen is dirty?',
          answer: 'No. They usually arrive in a package. The CFIA explains that insects can get into food at any stage, from harvest to your home.',
        },
        {
          question: 'Do they survive the winter in Quebec?',
          answer: 'Indoors, yes. The Canadian Grain Commission says red and confused flour beetles are found across Canada and survive the winter in heated, protected places. A freezing garage does not suit them, but a kitchen does.',
        },
        {
          question: 'How much does treatment for flour beetles cost?',
          answer: 'We do not post a price for these insects, because cleaning is often enough. Send us a photo [on WhatsApp](whatsapp). If a visit would help, the inspection is free and we tell you the price by phone.',
        },
      ],
    },
  },
};

export default flourBeetles;
