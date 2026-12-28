import type { Pest } from '../types';

const cockroaches: Pest = {
  updated: '2026-12-25',
  related: ['guide/get-rid-of-cockroaches', 'guide/identify-cockroaches', 'guide/who-pays-exterminator', 'pest/silverfish', 'guide/whole-building', 'guide/cockroach-eggs'],
  sources: [
    { label: 'Santé publique de Montréal, coquerelles', url: 'https://santepubliquemontreal.ca/conseils-et-prevention/conseils/coquerelles-blattes' },
    { label: 'Health Canada, cockroaches', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/cockroaches.html' },
    { label: 'NC State Extension, biology of the German cockroach', url: 'https://content.ces.ncsu.edu/biology-behavior-of-the-german-cockroach' },
    { label: 'NC State University, bug bombs are ineffective', url: 'https://news.ncsu.edu/2019/01/27/bug-bombs-are-ineffective' },
    { label: 'University of California IPM, cockroaches', url: 'https://ipm.ucanr.edu/home-and-landscape/cockroaches/' },
    { label: 'Penn State Extension, wood cockroaches', url: 'https://extension.psu.edu/wood-cockroaches' },
  ],
  text: {
    fr: {
      title: 'Exterminateur de coquerelles à Montréal | SN Pest Control',
      description: "Des coquerelles dans la cuisine? Reconnaissez l'espèce, posez des pièges ce soir et voyez comment agit le gel-appât. Inspection gratuite. 514 582-4400.",
      heading: 'Extermination de coquerelles à Montréal',
      summary: "Une petite coquerelle brun pâle avec deux lignes foncées derrière la tête vit et se reproduit à l'intérieur. Prenez-la en photo, posez des pièges collants derrière le frigo et sous l'évier, et laissez l'aérosol de côté. On vient ensuite placer du gel-appât dans leurs cachettes.",
      imageCaption: 'La coquerelle germanique se reconnaît aux deux lignes foncées derrière la tête.',
      facts: [
        { label: 'Taille', value: '13 à 16 mm pour la germanique' },
        { label: 'Active', value: 'La nuit, près de la nourriture et de l\'eau' },
        { label: 'Où', value: 'Cuisine et salle de bain' },
        { label: 'À Montréal', value: 'Environ 3 % des ménages en 2018' },
      ],
      signs: [
        {
          title: 'Elles fuient quand la lumière s\'allume',
          text: "Elles sortent la nuit. Si vous en voyez en plein jour, elles sont probablement trop nombreuses pour leurs cachettes.",
        },
        { title: 'Petits points foncés', text: "Leurs excréments s'accumulent dans les coins d'armoires, sur les pentures et le long des murs." },
        { title: "Étuis d'œufs", text: "Une capsule beige d'environ 8 mm, tombée derrière un électro ou au fond d'un tiroir." },
        { title: 'Peaux vides', text: 'Les jeunes muent 5 ou 6 fois. On trouve les peaux près des endroits où elles se regroupent.' },
        {
          title: 'Des petites sans ailes',
          text: "Une coquerelle de 3 mm vient de naître. Ça veut dire qu'elles se reproduisent chez vous ou tout près.",
        },
        { title: 'Odeur désagréable', text: 'Une senteur persistante dans une armoire fermée, quand il y en a beaucoup.' },
      ],
      actNow: [
        "Attrapez-en une dans un pot ou prenez une photo nette du dos. Le traitement dépend de l'espèce.",
        "Posez des pièges collants contre le mur, derrière le frigo, sous l'évier et à côté de la cuisinière. Numérotez-les et regardez le lendemain lequel en a attrapé le plus.",
        "Ce soir, lavez la vaisselle, essuyez la graisse autour de la cuisinière, sortez les déchets et rangez le bol du chat ou du chien.",
        'Réparez ou signalez les robinets et les tuyaux qui coulent.',
        "Si vous louez, avisez le propriétaire par écrit. N'utilisez ni aérosol ni bombe en attendant.",
      ],
      treatment: [
        "On identifie l'espèce, puis on inspecte la cuisine, la salle de bain et les passages de tuyaux. Pour la coquerelle germanique, on met du gel-appât en petites gouttes dans les fissures, sur les pentures d'armoires, sous l'évier et derrière les électros. Les coquerelles sortent la nuit, mangent l'appât et en meurent.",
        "L'appât prend du temps. Santé Canada donne de 48 à 96 heures entre le repas et la mort, et l'Université de Californie parle de 7 jours ou plus avant de voir une vraie différence. Un suivi peut être nécessaire, parce que la femelle porte ses œufs de 20 à 30 jours et que les petits naissent après la première application.",
        'Avant notre visite :',
        {
          list: [
            "Videz l'armoire sous l'évier et les tiroirs près de la cuisinière.",
            "Dégraissez autour et derrière la cuisinière, parce que la graisse leur fait délaisser l'appât.",
            'Rangez la nourriture dans des contenants fermés.',
            'Laissez vos pièges collants en place, avec leurs numéros.',
            "Dites-nous quels produits vous avez déjà vaporisés, et où.",
          ],
        },
        "Après, lavez les comptoirs et le plancher comme d'habitude, mais ne nettoyez pas les gouttes de gel et ne vaporisez rien autour. Au Québec, personnes et animaux doivent être sortis pendant qu'on applique un pesticide. Le technicien vous donne l'heure du retour. La garantie dure en général de 30 à 90 jours.",
      ],
      identification: [
        "Coquerelle et blatte désignent le même insecte. En ville, c'est presque toujours la germanique. Les deux grosses espèces arrivent plutôt par le sous-sol ou les drains, et le gel dans la cuisine ne suffit pas pour elles.",
        {
          table: {
            caption: 'Coquerelle germanique, américaine ou orientale',
            head: ['Ce que vous regardez', 'Germanique', 'Américaine', 'Orientale'],
            rows: [
              ['Taille', '13 à 16 mm', 'Environ 5 cm', 'Environ 3 cm'],
              ['Couleur', 'Brun pâle, deux lignes foncées derrière la tête', 'Brun rougeâtre, contour pâle derrière la tête', 'Presque noire'],
              ['Où elle vit', 'Cuisine et salle de bain, au chaud', "Égouts et rez-de-chaussée chauds et humides", 'Sous-sol, garage et drains frais'],
              ["Étui d'œufs", "Porté par la femelle jusqu'à l'éclosion ou presque", 'Collé dans un endroit abrité', "Déposé près de la nourriture ou dans les débris"],
              ['À vérifier en premier', 'Électros et armoires', 'Tuyaux brisés, grilles et siphons', 'Drains de plancher et humidité'],
            ],
          },
        },
        "Il arrive aussi qu'une coquerelle des bois, qui vit dehors, soit attirée par une lumière et entre par erreur. Le mâle vole, l'espèce ne se reproduit pas à l'intérieur et elle meurt en quelques jours. Le guide [reconnaître les coquerelles](guide/identify-cockroaches) compare les espèces en détail.",
      ],
      lifecycle: [
        { title: "Étui d'œufs", text: 'Il contient environ 40 œufs. La femelle le transporte de 20 à 30 jours.' },
        { title: 'Jeune', text: 'Il mesure 3 mm à la naissance et devient adulte en 40 à 60 jours.' },
        { title: 'Adulte', text: 'Une femelle vit de 140 à 280 jours, un mâle de 90 à 140.' },
        { title: 'Population', text: "Une seule femelle produit de 200 à 250 œufs. De l'œuf à l'adulte, il faut de 70 à 100 jours, donc gardez des pièges au moins trois mois." },
      ],
      hidingPlaces: [
        'Derrière et sous le frigo, près du moteur chaud',
        "Sous l'évier, là où les tuyaux entrent dans le mur",
        'Derrière la cuisinière et dans le tiroir du bas',
        "Dans les pentures et les fentes d'armoires",
        'Dans le micro-ondes, la cafetière et le grille-pain',
        'Sous le meuble-lavabo et autour du bain',
        'Dans les boîtes de carton et les sacs de papier',
      ],
      health: [
        "Leurs excréments et leurs débris se mêlent à la poussière et peuvent causer ou aggraver l'asthme et la rhinite allergique. Plus rarement, elles contaminent la nourriture avec des bactéries. La santé publique de Montréal parle aussi d'anxiété et de troubles du sommeil.",
        "Une cuisine propre peut en avoir. Santé Canada précise que leur présence n'est pas une preuve de saleté. Pour une question sur votre santé, appelez Info-Santé au 811.",
      ],
      prevention: [
        { title: 'Rien sur le comptoir la nuit', text: "La vaisselle sale et le bol du chat leur donnent à manger et à boire jusqu'au matin." },
        { title: 'Des contenants qui ferment', text: 'Verre ou plastique avec couvercle. Elles entrent dans le carton et le papier.' },
        { title: "Coupez l'eau", text: 'Réparez les fuites, isolez les tuyaux qui suintent et faites tourner le ventilateur de la salle de bain.' },
        { title: 'Calfeutrez les tuyaux', text: "Bouchez l'espace autour des tuyaux sous l'évier et derrière la toilette. C'est un passage entre les logements." },
        { title: 'Inspectez ce que vous rapportez', text: "Micro-ondes usagé, boîtes d'épicerie, caisses de bouteilles : ouvrez-les et sortez les cartons tout de suite." },
        { title: 'Gardez un piège collant', text: "Laissez-en un sous l'évier toute l'année. Il vous avertira avant que vous en voyiez une." },
      ],
      extraSections: [
        {
          heading: 'Le voisin a des coquerelles',
          blocks: [
            'Elles passent par les tuyaux et les fissures, et traiter un seul logement les laisse revenir. La santé publique de Montréal demande au propriétaire de faire traiter tout le bâtiment. Le guide sur les [parasites du voisin](guide/pests-from-neighbours) dit quoi écrire et à qui.',
            {
              steps: [
                'Avisez le propriétaire par écrit, même si vous n\'en avez vu qu\'une. Mentionnez que le voisin en a.',
                "Si rien ne bouge, renvoyez l'avis par courrier recommandé et gardez le reçu.",
                "Si rien n'a changé après 10 jours ouvrables, appelez le 311 pour porter plainte.",
                "En attendant, calfeutrez autour de vos tuyaux et posez des pièges collants contre le mur mitoyen.",
              ],
            },
            "Préparez votre logement et laissez entrer l'exterminateur. Un locataire qui bloque le traitement peut avoir à payer. Notre guide [qui paie l'exterminateur](guide/who-pays-exterminator) donne les détails.",
          ],
        },
        {
          heading: 'Pourquoi les bombes et les aérosols échouent',
          blocks: [
            "Des chercheurs de l'Université d'État de la Caroline du Nord ont testé quatre bombes insecticides dans 20 appartements infestés. Un mois plus tard, le nombre de coquerelles n'avait pas baissé. Dans 10 autres logements traités au gel, il avait nettement baissé. Le brouillard se dépose au milieu du plancher et sur les comptoirs, alors que les coquerelles sont dans les fissures.",
            "Au Québec, une entreprise n'a pas le droit d'[utiliser un brumisateur dans une habitation](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf). L'aérosol du magasin en tue quelques-unes et éparpille les autres dans les murs ou chez le voisin. Il peut aussi leur faire éviter les endroits où on place l'appât.",
            "Évitez aussi la craie insecticide. Santé Canada avertit qu'elle contient une substance très toxique. Un produit légal porte un numéro d'homologation.",
          ],
        },
      ],
      faqs: [
        {
          question: "J'ai trouvé une seule coquerelle, est-ce grave?",
          answer: "Ça dépend de l'espèce. Une germanique, petite avec deux lignes foncées, annonce souvent d'autres coquerelles cachées, parce qu'elle vit à l'intérieur. Posez des pièges collants et regardez-les le lendemain. Envoyez-nous une photo si vous n'êtes pas certain de l'espèce.",
        },
        {
          question: "Est-ce normal d'en voir après le traitement?",
          answer: "Oui, pendant quelques jours. Elles doivent d'abord manger l'appât, et des œufs peuvent éclore ensuite. Si vos pièges en attrapent encore autant après deux semaines, appelez-nous.",
        },
        {
          question: "Pourquoi j'en ai si mon logement est propre?",
          answer: "Elles arrivent par les murs, dans un électro usagé, dans une boîte d'épicerie ou par le logement voisin. Le ménage ne les empêche pas d'entrer. Il aide beaucoup au traitement, parce qu'elles mangent l'appât quand elles ne trouvent rien d'autre.",
        },
        {
          question: 'Est-ce que les coquerelles volent?',
          answer: "Pas la germanique. Elle a des ailes, mais elle ne peut pas voler. L'orientale non plus. Si un insecte a volé jusqu'à votre lampe, c'était peut-être un mâle de coquerelle des bois, une espèce qui vit dehors.",
        },
        {
          question: 'Combien coûte un exterminateur de coquerelles à Montréal?',
          answer: 'Le prix dépend du travail à faire. Une infestation avancée ou plusieurs logements en demandent plus. Le [calculateur](quote) donne une estimation. Pour un restaurant ou un immeuble, voyez nos pages pour les [restaurants](business/restaurants) et les [gestionnaires](business/property-managers).',
        },
      ],
    },
    en: {
      title: 'Cockroach exterminator in Montreal | SN Pest Control',
      description: 'Cockroaches in the kitchen? Identify the species, set sticky traps tonight and see how gel bait works. Free inspection. Call 514 582-4400.',
      heading: 'Cockroach extermination in Montreal',
      summary: 'A small, light brown cockroach with two dark lines behind its head lives and breeds indoors. Take a photo, put sticky traps behind the fridge and under the sink, and leave the spray can alone. We then place gel bait where they hide.',
      imageCaption: 'Two dark lines behind the head are the mark of a German cockroach.',
      facts: [
        { label: 'Size', value: '13 to 16 mm for the German cockroach' },
        { label: 'Active', value: 'At night, close to food and water' },
        { label: 'Where', value: 'Kitchens and bathrooms' },
        { label: 'In Montreal', value: 'About 3% of households in 2018' },
      ],
      signs: [
        {
          title: 'They scatter when the light goes on',
          text: 'They come out at night. If you see them in the middle of the day, there are probably too many for their hiding spots.',
        },
        { title: 'Small dark specks', text: 'Their droppings collect in cabinet corners, on hinges and along walls.' },
        { title: 'Egg cases', text: 'A beige capsule about 8 mm long, dropped behind an appliance or at the back of a drawer.' },
        { title: 'Empty skins', text: 'Young ones moult 5 or 6 times. The skins turn up near the places where they gather.' },
        {
          title: 'Tiny ones with no wings',
          text: 'A 3 mm cockroach has just hatched. It means they are breeding in your home or right next to it.',
        },
        { title: 'A bad smell', text: 'A stale odour in a closed cabinet when there are many of them.' },
      ],
      actNow: [
        'Catch one in a jar or take a clear photo of its back. The species decides the whole treatment.',
        'Put sticky traps against the wall behind the fridge, under the sink and beside the stove. Number them and see which one is fullest the next day.',
        'Tonight, wash the dishes, wipe the grease around the stove, take out the garbage and pick up the pet bowls.',
        'Fix or report dripping taps and leaking pipes.',
        'If you rent, tell your landlord in writing. Do not use a spray or a bug bomb in the meantime.',
      ],
      treatment: [
        'We identify the species, then inspect the kitchen, the bathroom and the pipe openings. For German cockroaches, we put small dots of gel bait in cracks, on cabinet hinges, under the sink and behind appliances. They come out at night, eat the bait and die from it.',
        'Bait takes time. Health Canada says cockroaches die 48 to 96 hours after eating it, and the University of California says it takes 7 days or longer to see a real difference. A follow-up may be needed because a female carries her eggs for 20 to 30 days, and the young hatch after the first application.',
        'Before we arrive:',
        {
          list: [
            'Empty the cabinet under the sink and the drawers near the stove.',
            'Clean the grease around and behind the stove, because it makes them ignore the bait.',
            'Put food in closed containers.',
            'Leave your sticky traps in place, with their numbers.',
            'Tell us which products you have already sprayed, and where.',
          ],
        },
        'Afterward, wash counters and floors as usual, but leave the dots of gel alone and do not spray anything near them. In Quebec, people and pets must be out while a pesticide is applied. The technician tells you when to come back. The warranty usually runs 30 to 90 days.',
      ],
      identification: [
        'In the city it is almost always the German cockroach. The two big species tend to come up from the basement or the drains, and gel in the kitchen is not enough for them.',
        {
          table: {
            caption: 'German, American or Oriental cockroach',
            head: ['What to look at', 'German', 'American', 'Oriental'],
            rows: [
              ['Size', '13 to 16 mm', 'About 5 cm', 'About 3 cm'],
              ['Colour', 'Light brown, two dark lines behind the head', 'Reddish brown, pale edge behind the head', 'Almost black'],
              ['Where it lives', 'Warm kitchens and bathrooms', 'Sewers and warm, humid ground floors', 'Basements, garages and cool drains'],
              ['Egg case', 'Carried by the female until just before hatching', 'Glued in a sheltered spot', 'Left near food or in debris'],
              ['Check first', 'Appliances and cabinets', 'Broken pipes, drain covers and drain traps', 'Floor drains and damp spots'],
            ],
          },
        },
        'A wood cockroach, which lives outdoors, is sometimes drawn to a light and wanders in by mistake. The male flies. The species does not breed indoors and dies within a few days. Our guide to [identifying cockroaches](guide/identify-cockroaches) compares the species in detail.',
      ],
      lifecycle: [
        { title: 'Egg case', text: 'It holds about 40 eggs. The female carries it for 20 to 30 days.' },
        { title: 'Young cockroach', text: 'It is 3 mm long when it hatches and becomes an adult in 40 to 60 days.' },
        { title: 'Adult', text: 'A female lives 140 to 280 days, a male 90 to 140.' },
        { title: 'Population', text: 'One female produces 200 to 250 eggs. Egg to adult takes 70 to 100 days, so keep traps out for at least three months.' },
      ],
      hidingPlaces: [
        'Behind and under the fridge, near the warm motor',
        'Under the sink, where pipes go into the wall',
        'Behind the stove and in its bottom drawer',
        'In cabinet hinges and cracks',
        'Inside the microwave, coffee maker and toaster',
        'Under the vanity and around the bathtub',
        'In cardboard boxes and paper bags',
      ],
      health: [
        'Their droppings and body parts mix with dust and can cause or worsen asthma and allergic rhinitis. Less often, they contaminate food with bacteria. Montreal public health also mentions anxiety and trouble sleeping.',
        'A clean kitchen can have them. Health Canada says their presence does not prove a home is dirty. If you have a question about your health, call Info-Santé at 811.',
      ],
      prevention: [
        { title: 'Nothing on the counter overnight', text: "Dirty dishes and the cat's bowl give them food and water until morning." },
        { title: 'Containers that close', text: 'Glass, or plastic with a lid. They get into cardboard and paper.' },
        { title: 'Remove their water source', text: 'Fix leaks, wrap pipes that sweat and run the bathroom fan.' },
        { title: 'Seal around pipes', text: 'Close the gap around pipes under the sink and behind the toilet. It is a route between units.' },
        { title: 'Check what you bring home', text: 'Open used microwaves, grocery boxes and cases of bottles, and take the cardboard out right away.' },
        { title: 'Keep one sticky trap', text: 'Leave one under the sink all year. It will warn you before you see one.' },
      ],
      extraSections: [
        {
          heading: 'The neighbour has cockroaches',
          blocks: [
            'They travel through pipes and cracks, and treating a single unit lets them come back. Montreal public health tells landlords to have the whole building treated. Our guide to [pests from a neighbour](guide/pests-from-neighbours) covers what to write and who to send it to.',
            {
              steps: [
                'Notify your landlord in writing, even if you have only seen one. Mention that the neighbour has them.',
                'If nothing happens, send the notice again by registered mail and keep the receipt.',
                'If nothing has changed after 10 working days, call 311 to file a complaint.',
                'In the meantime, caulk around your pipes and put sticky traps along the shared wall.',
              ],
            },
            'Prepare your unit and let the exterminator in. A tenant who blocks treatment may have to pay. Our guide on [who pays the exterminator](guide/who-pays-exterminator) has the details.',
          ],
        },
        {
          heading: 'Why bug bombs and sprays fail',
          blocks: [
            'Researchers at North Carolina State University tested four bug bombs in 20 infested apartments. A month later, the number of cockroaches had not dropped. In 10 other homes treated with gel bait, it had clearly gone down. The fog lands on the middle of the floor and on counters, while the cockroaches are inside cracks.',
            'In Quebec, a company is not allowed to [use a fogging machine inside a dwelling](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf). A store-bought spray kills a few and sends the rest into the walls or next door. It can also keep them away from the spots where we put bait.',
            'Avoid insecticide chalk as well. Health Canada warns that it contains a highly toxic substance. A legal product carries a registration number.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I found one cockroach. Is that serious?',
          answer: 'It depends on the species. A German cockroach, small with two dark lines, often means others are hiding, because it lives indoors. Set sticky traps and check them the next day. Send us a photo if you are not sure of the species.',
        },
        {
          question: 'Is it normal to see some after treatment?',
          answer: 'Yes, for a few days. They have to eat the bait first, and eggs can hatch afterward. If your traps are still catching as many after two weeks, call us.',
        },
        {
          question: 'Why do I have them if my home is clean?',
          answer: 'They come through walls, in a used appliance, in a grocery box or from the unit next door. Cleaning does not keep them out. It does help the treatment a lot, because they eat the bait when they find nothing else.',
        },
        {
          question: 'Do cockroaches fly?',
          answer: 'The German cockroach does not. It has wings but cannot fly, and neither can the Oriental. If an insect flew to your lamp, it may have been a male wood cockroach, a species that lives outdoors.',
        },
        {
          question: 'How much does a cockroach exterminator cost in Montreal?',
          answer: 'It depends on the work needed. There is more to do for a heavy infestation or several units. The [calculator](quote) gives an estimate. For a restaurant or building, see our pages for [restaurants](business/restaurants) and [property managers](business/property-managers).',
        },
      ],
    },
  },
};

export default cockroaches;
