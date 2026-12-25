import type { Pest } from '../types';

const fieldMice: Pest = {
  updated: '2026-12-25',
  related: ['pest/mice', 'guide/hantavirus', 'guide/seal-out-mice', 'guide/rat-or-mouse', 'pest/ticks'],
  sources: [
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'Santé Canada, taupes et campagnols', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/taupes-et-campagnols.html' },
    { label: 'Université de Montréal, McGill and Quebec wildlife ministry, white-footed and deer mice in Québec (PLoS ONE, 2015)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4669108/' },
    { label: 'Iowa State University Extension, mice damage management', url: 'https://naturalresources.extension.iastate.edu/encyclopedia/mice-damage-management' },
    { label: 'State University of New York (ESF), deer mouse', url: 'https://www.esf.edu/aec/adks/mammals/deer_mouse.php' },
    { label: 'University of California IPM, deer mouse', url: 'https://ipm.ucanr.edu/home-and-landscape/deer-mouse/' },
  ],
  text: {
    fr: {
      title: "Mulot dans la maison : comment s'en débarrasser",
      description: "Ventre blanc et queue de deux couleurs : c'est un mulot. Comment le distinguer d'une souris ou d'un campagnol, où poser les trappes et par où il entre.",
      heading: 'Mulots dans la maison ou au chalet',
      summary: "Au Québec, on appelle mulot la souris sylvestre, la souris à pattes blanches et souvent le campagnol. Les deux premières ont le ventre blanc et entrent dans les bâtiments à l'automne. Le campagnol reste presque toujours dehors. Posez des trappes le long des murs, bouchez l'entrée et aérez avant de nettoyer les crottes.",
      imageCaption: 'La souris sylvestre a le ventre et les pattes blancs.',
      facts: [
        { label: 'Longueur', value: 'Environ 18 cm avec la queue' },
        { label: 'À reconnaître', value: 'Ventre et pattes blancs' },
        { label: 'Entre', value: "À l'automne, près d'un champ ou d'un boisé" },
        { label: 'Risque', value: "Peut porter l'hantavirus, rare au Québec" },
      ],
      signs: [
        {
          title: 'Un ventre blanc sous la trappe',
          text: "Les pattes sont blanches aussi. La queue est foncée sur le dessus et pâle en dessous. La ligne est nette chez la souris sylvestre et moins visible chez la souris à pattes blanches.",
        },
        {
          title: 'Des graines cachées dans un coin',
          text: "Le mulot fait des réserves de graines, de glands et de noix bien plus que la souris commune. Un tas de graines d'oiseaux derrière une boîte vient probablement de lui.",
        },
        {
          title: 'Des meubles grignotés au chalet',
          text: "Dans un bâtiment vide, il déchire les fauteuils, les matelas, les vêtements et le papier pour bâtir son nid.",
        },
        {
          title: "Rien de l'été, des crottes à l'automne",
          text: "La souris commune vit à l'intérieur toute l'année. Le mulot passe la belle saison dehors et cherche un abri pour l'hiver.",
        },
      ],
      actNow: [
        "Ouvrez les portes et les fenêtres, puis sortez pendant 30 minutes avant de toucher aux crottes. N'utilisez ni balai ni aspirateur. Les étapes du nettoyage et les symptômes à surveiller sont dans le guide sur l'[hantavirus](guide/hantavirus).",
        "Placez une trappe à ressort par mètre le long du mur, avec un peu de beurre d'arachide. Vérifiez-les chaque jour.",
        "Mettez les graines d'oiseaux, la moulée et les aliments secs dans des contenants de métal ou de verre.",
        "Faites le tour du bâtiment et notez chaque trou de 6 mm ou plus : bas du revêtement, passage des tuyaux, porte de garage, évents du toit.",
        "Si vous en attrapez un, prenez une photo du ventre et de la queue. Mettez ensuite des gants et jetez-le dans deux sacs fermés.",
      ],
      treatment: [
        "Comme le mulot vient de dehors, on commence par l'extérieur. On regarde la fondation, les portes et les évents, puis on suit les crottes en dedans. On installe des pièges et on bouche les entrées qu'on peut atteindre.",
        "L'[Université d'État de l'Iowa](https://naturalresources.extension.iastate.edu/encyclopedia/mice-damage-management) déconseille de commencer par le poison, parce que la souris meurt souvent dans un endroit inaccessible. Si un appât est nécessaire, il est solide, homologué par Santé Canada et enfermé dans une station verrouillée.",
        "Sur le terrain, la [Ville de Montréal](https://montreal.ca/obtenir-un-permis-commercial-pour-lutilisation-de-pesticides) limite les pesticides. Les mulots sont parmi les cas où un exterminateur qui a son permis annuel de la Ville peut en utiliser.",
        "Si vous en avez pris un dans le garage et que les crottes ont cessé, remettez les trappes deux ou trois semaines plus tard, comme le conseille Santé Canada. Vous n'aurez peut-être pas besoin de nous. Appelez si vous continuez d'en prendre, si le bruit vient des murs ou si vous ne trouvez pas l'entrée.",
      ],
      identification: [
        "Dans la langue courante, « mulot » désigne le campagnol et divers autres petits rongeurs des champs, selon le dictionnaire québécois [Usito](https://usito.usherbrooke.ca/d%C3%A9finitions/mulot). La longueur ne vous aidera pas, puisqu'elle est presque la même pour les trois animaux. Regardez le ventre et la queue.",
        {
          table: {
            caption: 'Mulot, souris commune ou campagnol',
            head: ['À regarder', 'Mulot (souris sylvestre ou à pattes blanches)', 'Souris commune', 'Campagnol'],
            rows: [
              ['Longueur avec la queue', 'Environ 18 cm', '15 à 17 cm', '16 à 18 cm'],
              ['Ventre', 'Blanc, comme les pattes', 'Gris-brun', "Grisâtre, plus pâle l'hiver"],
              ['Queue', 'Poilue, foncée dessus et blanche dessous', 'Presque nue, 7 à 10 cm', 'Courte, environ le tiers de la longueur'],
              ['Oreilles et yeux', 'Grandes oreilles, gros yeux noirs', 'Grandes oreilles, yeux plus petits', 'Oreilles presque cachées dans le poil'],
              ['Crottes', 'Semblables à celles de la souris commune', '3 à 6 mm', "Brunes ou vertes, dans les sentiers d'herbe"],
              ['Où', "Chalet, garage, maison près d'un champ ou d'un boisé", "Cuisine, murs et sous-sol, toute l'année", "Dehors, dans l'herbe haute et sous la neige"],
            ],
          },
        },
        "La souris sylvestre et la souris à pattes blanches se ressemblent tellement que [même un spécialiste a du mal à les distinguer](https://icwdm.org/species/rodents/deer-and-white-footed-mice/). Les pièges et le nettoyage sont les mêmes pour les deux.",
      ],
      lifecycle: [
        { title: 'Portées', text: 'Dans la nature, la femelle a de deux à quatre portées par année, de la fin de mars à octobre.' },
        { title: 'Petits', text: 'Ils naissent de 3 à 11 à la fois, le plus souvent 5 ou 6.' },
        { title: 'Adultes', text: "Une jeune femelle peut se reproduire dès l'âge de 35 à 60 jours. Peu d'adultes dépassent deux ans et demi." },
        { title: 'Hiver', text: "Le mulot n'hiberne pas. Il niche en famille et mange les graines qu'il a cachées." },
      ],
      hidingPlaces: [
        'Tas de bois ou de branches appuyé sur la maison',
        'Souches, billes de bois et arbres creux du boisé',
        'Garage ou cabanon où il y a des graines',
        'Murs et grenier, par une fente du revêtement ou un évent',
        "Matelas et meubles rembourrés d'un chalet fermé",
        'Boîtes de papier et de vêtements rarement ouvertes',
      ],
      health: [
        "La souris sylvestre est la principale porteuse de l'hantavirus au pays, et la souris à pattes blanches peut l'avoir aussi. La maladie est grave, mais le Québec n'a signalé que six cas depuis 2005. Si vous faites de la fièvre dans les huit semaines après avoir nettoyé des crottes, appelez Info-Santé au 811. Si vous respirez mal, appelez le 911.",
        "La souris à pattes blanches est le principal réservoir de la bactérie de la maladie de Lyme. C'est la [tique](pest/ticks) qui transmet cette bactérie aux gens, alors examinez votre peau après avoir déplacé du bois ou coupé des broussailles.",
      ],
      prevention: [
        { title: 'Éloignez le bois de chauffage', text: 'Santé Canada recommande de le garder à environ 30 cm du sol et loin de la maison.' },
        { title: 'Dégagez les murs', text: "Coupez l'herbe et ramassez ce qui encombre les alentours de la maison et du garage. Les souris nichent dans ce fouillis." },
        { title: 'Grillagez les évents du toit', text: "Un grillage de métal fin laisse passer l'air et bloque les souris. N'en posez pas sur la sortie de sécheuse, parce que la charpie s'y accumule." },
        { title: 'Bouchez avant les premiers froids', text: "Notre guide pour [empêcher les souris d'entrer](guide/seal-out-mice) dit quel matériau mettre dans chaque trou." },
        { title: 'Videz le chalet avant de le fermer', text: 'Rapportez toute la nourriture, même les graines pour les oiseaux, et rangez la literie dans des bacs fermés.' },
      ],
      extraSections: [
        {
          heading: 'Quel mulot vit autour de Montréal',
          blocks: [
            "Dans la région, c'est probablement la souris à pattes blanches. En 2011, des chercheurs ont capturé des mulots à plusieurs endroits du sud du Québec pour une [étude publiée en 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4669108/). Ceux de Longueuil, de Beauharnois, de L'Assomption et de Saint-Polycarpe étaient tous des souris à pattes blanches. Ceux de Lanoraie, de Nicolet et du mont Orford étaient tous des souris sylvestres.",
            "Dans un appartement loin d'un grand parc ou d'un boisé, une souris dans la cuisine est presque toujours une [souris commune](pest/mice).",
          ],
        },
        {
          heading: "Des sentiers dans l'herbe à la fonte des neiges",
          blocks: [
            "De petits chemins de 2,5 à 5 cm de large dans le gazon, au printemps, sont l'œuvre du campagnol. Il a passé l'hiver sous la neige. Selon [Penn State](https://extension.psu.edu/voles), il part en général avec elle et le gazon se rétablit. Vous n'avez pas besoin d'un exterminateur pour ça.",
            "Protégez plutôt vos jeunes arbres, parce que le campagnol ronge l'écorce à leur base. Santé Canada suggère un grillage à petites mailles autour du tronc, légèrement enfoncé dans le sol, et pas de paillis au pied des arbres fruitiers en hiver.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Un mulot dans la maison, est-ce qu\'il y en a d\'autres?',
          answer: "C'est possible, surtout en hiver, quand les mulots nichent en famille. Laissez plusieurs trappes en place après la première prise. Si elles restent vides et qu'aucune nouvelle crotte n'apparaît, vous en aviez sans doute un seul.",
        },
        {
          question: "Est-ce que les mulots se reproduisent dans la maison l'hiver?",
          answer: "D'habitude, non. L'Université de Californie précise toutefois qu'ils peuvent continuer quand la nourriture est abondante. Commencez donc par les graines d'oiseaux et la moulée du sous-sol.",
        },
        {
          question: 'Puis-je relâcher un mulot dehors?',
          answer: "Il risque de revenir. L'[Université d'État de New York](https://www.esf.edu/aec/adks/mammals/deer_mouse.php) rapporte que des souris sylvestres déplacées sont retournées à leur nid, dont une qui a fait 3,2 km en deux jours. Tant que le trou reste ouvert, le relâcher ne règle rien.",
        },
        {
          question: 'Les appareils à ultrasons éloignent-ils les mulots?',
          answer: "Non. L'Université d'État de l'Iowa écrit qu'ils ne font pas ce que l'emballage promet. On a vérifié les autres produits du même genre dans le guide sur les [répulsifs à souris](guide/rodent-repellents).",
        },
        {
          question: 'Combien coûte un exterminateur pour des mulots?',
          answer: "Le travail ressemble à celui pour les souris. Le prix dépend surtout des trous à boucher et de la grandeur de la maison. L'inspection est gratuite. Si vous êtes locataire, écrivez d'abord à votre propriétaire. Le guide [qui paie l'exterminateur](guide/who-pays-exterminator) explique ses obligations et contient un modèle d'avis.",
        },
      ],
    },
    en: {
      title: 'Field mice in the house: how to get rid of them',
      description: 'A white belly and a two-toned tail mean a field mouse. How to tell it from a house mouse or a vole, where to set traps and how it gets into the house.',
      heading: 'Field mice in your home or cottage',
      summary: 'In Quebec, "field mouse" usually means the deer mouse or the white-footed mouse, and often the vole. The first two have white bellies and move into buildings in fall. Voles almost always stay outside. Set traps along the walls, seal the way in and air out the room before you clean up droppings.',
      imageCaption: 'Deer mice have a white belly and white feet.',
      facts: [
        { label: 'Length', value: 'About 18 cm with the tail' },
        { label: 'Look for', value: 'White belly and feet' },
        { label: 'Comes in', value: 'In fall, near fields or woods' },
        { label: 'Risk', value: 'Can carry hantavirus, rare in Quebec' },
      ],
      signs: [
        {
          title: 'A white belly in the trap',
          text: 'The feet are white too. The tail is dark on top and pale underneath. The line is sharp on a deer mouse and harder to see on a white-footed mouse.',
        },
        {
          title: 'Seeds hidden in a corner',
          text: 'Field mice store seeds, acorns and nuts far more than house mice do. A pile of bird seed behind a box is probably theirs.',
        },
        {
          title: 'Chewed furniture at the cottage',
          text: 'In an empty building they tear up armchairs, mattresses, clothes and paper to build a nest.',
        },
        {
          title: 'Nothing all summer, droppings in fall',
          text: 'House mice live indoors all year. Field mice spend the warm months outside and look for shelter before winter.',
        },
      ],
      actNow: [
        'Open the doors and windows, then stay out for 30 minutes before you touch any droppings. Do not sweep or vacuum. Our [hantavirus](guide/hantavirus) guide has the cleaning steps and the symptoms to watch for.',
        'Set one snap trap per metre along the wall, with a little peanut butter. Check them every day.',
        'Move bird seed, pet food and dry goods into metal or glass containers.',
        'Walk around the building and note every hole of 6 mm or more: bottom of the siding, pipe openings, garage door, roof vents.',
        'If you catch one, take a photo of the belly and tail. Then put on gloves and throw it out in two closed bags.',
      ],
      treatment: [
        'Field mice come from outside, so that is where we start. We check the foundation, doors and vents, then follow the droppings indoors. We set traps and seal the entry points we can reach.',
        '[Iowa State University](https://naturalresources.extension.iastate.edu/encyclopedia/mice-damage-management) advises against starting with poison, because the mice often die where nobody can reach them. If bait is needed, it is solid, registered by Health Canada and locked in a station.',
        'Pesticides are restricted outdoors in [Montreal](https://montreal.ca/en/get-commercial-permit-pesticide-use). Field mice are one of the cases where an exterminator who holds the annual city permit may use them.',
        'If you caught one in the garage and the droppings stopped, set the traps again two or three weeks later, as Health Canada suggests. You may not need us. Call if you keep catching them, if the noise comes from the walls or if you cannot find the way in.',
      ],
      identification: [
        'Voles are often called field mice too, and [Penn State](https://extension.psu.edu/voles) notes the confusion. Length will not help you, because it is nearly the same for all three animals. Look at the belly and the tail.',
        {
          table: {
            caption: 'Field mouse, house mouse or vole',
            head: ['What to check', 'Field mouse (deer or white-footed mouse)', 'House mouse', 'Vole'],
            rows: [
              ['Length with tail', 'About 18 cm', '15 to 17 cm', '16 to 18 cm'],
              ['Belly', 'White, like the feet', 'Grey-brown', 'Greyish, paler in winter'],
              ['Tail', 'Furry, dark on top and white underneath', 'Nearly bare, 7 to 10 cm', 'Short, about a third of its length'],
              ['Ears and eyes', 'Large ears, big black eyes', 'Large ears, smaller eyes', 'Ears almost hidden in the fur'],
              ['Droppings', 'Similar to a house mouse', '3 to 6 mm', 'Brown or green, in paths through the grass'],
              ['Where', 'Cottage, garage, house near a field or woods', 'Kitchen, walls and basement, all year', 'Outside, in tall grass and under snow'],
            ],
          },
        },
        'Deer mice and white-footed mice look so much alike that [even an expert has trouble telling them apart](https://icwdm.org/species/rodents/deer-and-white-footed-mice/). Traps and cleanup are the same for both.',
      ],
      lifecycle: [
        { title: 'Litters', text: 'In the wild, a female has two to four litters a year, from late March to October.' },
        { title: 'Young', text: 'There are 3 to 11 in a litter, most often 5 or 6.' },
        { title: 'Adults', text: 'A young female can breed at 35 to 60 days old. Few adults live past two and a half years.' },
        { title: 'Winter', text: 'Field mice do not hibernate. They nest as a family and eat the seeds they stored.' },
      ],
      hidingPlaces: [
        'Wood or brush piled against the house',
        'Stumps, logs and hollow trees in the woods',
        'A garage or shed with seed in it',
        'Walls and attic, through a gap in the siding or a vent',
        'Mattresses and padded furniture in a closed cottage',
        'Boxes of paper and clothes that nobody opens',
      ],
      health: [
        'The deer mouse is the main carrier of hantavirus in Canada, and the white-footed mouse can have it too. The disease is serious, but Quebec has reported only six cases since 2005. If you get a fever within eight weeks of cleaning up droppings, call Info-Santé at 811. If you have trouble breathing, call 911.',
        'The white-footed mouse is the main host of the bacteria that cause Lyme disease. People get it from a [tick](pest/ticks) bite, so check your skin after moving firewood or cutting brush.',
      ],
      prevention: [
        { title: 'Move the firewood', text: 'Health Canada recommends storing it about 30 cm off the ground and away from the house.' },
        { title: 'Clear along the walls', text: 'Cut the grass and pick up clutter around the house and garage, because mice nest in it.' },
        { title: 'Screen the roof vents', text: 'Fine metal mesh lets air through and keeps mice out. Do not put any on the dryer vent, because lint builds up on it.' },
        { title: 'Seal before the first cold nights', text: 'Our guide to [keeping mice out](guide/seal-out-mice) tells you which material goes in each hole.' },
        { title: 'Empty the cottage before you close it', text: 'Take all the food home, bird seed included, and store bedding in closed bins.' },
      ],
      extraSections: [
        {
          heading: 'Which field mouse lives around Montreal',
          blocks: [
            'In this area it is probably the white-footed mouse. In 2011, researchers trapped field mice at several places in southern Quebec for a [study published in 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4669108/). The ones from Longueuil, Beauharnois, L\'Assomption and Saint-Polycarpe were all white-footed mice. Those from Lanoraie, Nicolet and Mont Orford were all deer mice.',
            'In an apartment far from a large park or woods, a mouse in the kitchen is almost always a [house mouse](pest/mice).',
          ],
        },
        {
          heading: 'Paths in the grass when the snow melts',
          blocks: [
            'Narrow paths in the lawn in spring, 2.5 to 5 cm wide, are the work of voles that spent the winter under the snow. According to [Penn State](https://extension.psu.edu/voles), they usually leave with the snow and the lawn recovers. You do not need an exterminator for that.',
            'Protect your young trees instead, because voles gnaw the bark at the base. Health Canada suggests fine wire mesh around the trunk, pushed slightly into the soil, and no mulch at the foot of fruit trees in winter.',
          ],
        },
      ],
      faqs: [
        {
          question: 'If I have one field mouse in the house, are there more?',
          answer: 'There may be, especially in winter, when they nest as a family. Leave several traps out after the first catch. If they stay empty and no new droppings show up, you probably had just the one.',
        },
        {
          question: 'Do field mice breed indoors in winter?',
          answer: 'Usually not. The University of California adds that they can keep going when food is plentiful. Deal with the bird seed and pet food in the basement first.',
        },
        {
          question: 'Can I release a field mouse outside?',
          answer: 'It may come back. The [State University of New York](https://www.esf.edu/aec/adks/mammals/deer_mouse.php) reports that relocated deer mice returned to their nests, and one covered 3.2 km in two days. As long as the hole is open, releasing it solves nothing.',
        },
        {
          question: 'Do ultrasonic devices keep field mice away?',
          answer: 'No. Iowa State University says they do not do what the package claims. We checked the other products of that kind in our guide to [mouse repellents](guide/rodent-repellents).',
        },
        {
          question: 'How much does an exterminator cost for field mice?',
          answer: 'The work is much like a house mouse job. The price depends mostly on the gaps to seal and the size of the house. The inspection is free. If you rent, write to your landlord first. Our guide on [who pays the exterminator](guide/who-pays-exterminator) explains what they owe you and includes a sample notice.',
        },
      ],
    },
  },
};

export default fieldMice;
