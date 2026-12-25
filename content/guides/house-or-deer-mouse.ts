import type { Guide } from '../types';

const houseOrDeerMouse: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'field-mice',
  related: ['pest/field-mice', 'pest/mice', 'guide/hantavirus', 'guide/rat-or-mouse', 'guide/seal-out-mice'],
  sources: [
    { label: 'Office québécois de la langue française, mulot', url: 'https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17067677/mulot' },
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'University of California IPM, Deer Mouse', url: 'https://ipm.ucanr.edu/home-and-landscape/deer-mouse/' },
    { label: 'Internet Center for Wildlife Damage Management, Deer and White-footed Mice', url: 'https://icwdm.org/species/rodents/deer-and-white-footed-mice/' },
    { label: 'State University of New York, Deer Mouse', url: 'https://www.esf.edu/aec/adks/mammals/deer_mouse.php' },
    { label: 'PLoS ONE, white-footed mouse and deer mouse in southern Quebec (2015)', url: 'https://doi.org/10.1371/journal.pone.0144112' },
  ],
  text: {
    fr: {
      title: 'Souris, mulot ou souris sylvestre : comment savoir',
      description: "Vous avez pris une souris à ventre blanc? Quoi regarder, ce que le mot mulot veut dire au Québec et ce que l'espèce change pour les trappes et le nettoyage.",
      cardText: "La queue, le ventre et les oreilles, puis ce que l'espèce change pour vous.",
      heading: 'Souris commune, mulot ou souris sylvestre?',
      summary: "Regardez le ventre. Il est blanc chez la souris sylvestre et la souris à pattes blanches, souvent appelées mulots. Chez la souris commune, il est gris-brun, et la queue est presque nue. Une queue foncée dessus et blanche dessous indique aussi un mulot. Les mêmes trappes les attrapent toutes.",
      sections: [
        {
          heading: 'Quoi regarder sur la souris que vous avez prise',
          blocks: [
            'Mettez des gants et ne la secouez pas. Retournez la trappe avec un bout de carton pour voir le dessous.',
            {
              steps: [
                "La queue. Selon l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/deer-mouse/), c'est le plus facile à vérifier. Deux couleurs bien nettes, foncé dessus et blanc dessous : ce n'est pas une souris commune. La différence est [souvent moins nette](https://www.esf.edu/aec/adks/mammals/deer_mouse.php) chez la souris à pattes blanches, alors regardez aussi le ventre.",
                'Le ventre et les pattes. Ils sont blancs chez la souris sylvestre et la souris à pattes blanches. Chez la souris commune, le ventre est gris-brun.',
                'Les yeux et les oreilles. Ils sont plus gros chez les deux souris à ventre blanc.',
                "L'odeur de l'endroit. La souris commune laisse une odeur musquée. [Les deux autres n'en ont pas](https://icwdm.org/species/rodents/deer-and-white-footed-mice/).",
              ],
            },
            "Ne vous fiez pas à la couleur du dos. Celui d'une souris sylvestre va du gris au brun foncé. Si la queue est courte et que les oreilles disparaissent dans le poil, vous avez pris un campagnol. Le tableau complet, avec les longueurs, est sur la page des [mulots](pest/field-mice).",
            'Vous hésitez encore? Prenez le ventre et la queue en photo et [envoyez-nous ça](whatsapp).',
          ],
        },
        {
          heading: 'Ce que « mulot » veut dire',
          blocks: [
            "Dans le dictionnaire de l'[Office québécois de la langue française](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17067677/mulot), une fiche de 1977 décrit un rongeur des champs aux longues pattes arrière, qui avance par bonds. Dans la vie de tous les jours, on l'emploie pour plusieurs animaux.",
            {
              table: {
                caption: 'Les noms en français et en anglais',
                head: ['Nom français', 'Nom anglais', "L'appelle-t-on mulot?"],
                rows: [
                  ['Souris sylvestre', 'Deer mouse', 'Oui'],
                  ['Souris à pattes blanches', 'White-footed mouse', 'Oui'],
                  ['Campagnol', 'Vole', 'Souvent, par confusion'],
                  ['Souris commune', 'House mouse', 'Pas souvent'],
                ],
              },
            },
            "Même un spécialiste a du mal à séparer les deux premières. Des chercheurs qui ont étudié les souris du sud du Québec ont utilisé [l'ADN](https://doi.org/10.1371/journal.pone.0144112). Chez vous, cette différence ne change rien.",
          ],
        },
        {
          heading: 'Où vit chacune',
          blocks: [
            {
              list: [
                "La souris commune vit dans les bâtiments toute l'année. C'est presque toujours elle dans un appartement de Montréal.",
                "La souris sylvestre et la souris à pattes blanches vivent dans les champs et les bois. Elles sont [peu communes en ville](https://ipm.ucanr.edu/home-and-landscape/deer-mouse/), sauf près d'un grand parc, d'un champ ou d'une forêt.",
                "Elles entrent souvent [à l'automne](https://www.esf.edu/aec/adks/mammals/deer_mouse.php) dans les chalets, les garages et les maisons près d'un boisé.",
              ],
            },
            "La souris à pattes blanches gagne du terrain au sud du Québec. L'étude de 2015 estime qu'elle avance vers le nord de 10 à 15 km par année.",
          ],
        },
        {
          heading: "Ce que l'espèce change pour vous",
          blocks: [
            {
              table: {
                caption: 'Souris commune ou souris à ventre blanc : quoi faire',
                head: ['Quoi faire', 'Souris commune', 'Souris à ventre blanc'],
                rows: [
                  ['Poser les [trappes](guide/mouse-traps)', 'Cuisine, salle de bain, le long des murs avec des crottes', 'Garage, sous-sol, mur le plus près du terrain'],
                  ["Chercher l'entrée", 'Autour des tuyaux, et chez le voisin dans un plex', 'Dehors : porte de garage, bas du revêtement, évents du toit'],
                  ['Ranger la nourriture', 'Tout ce qui se mange dans la cuisine', "Les graines d'oiseaux, la moulée et les noix d'abord"],
                  ['Nettoyer les crottes', 'Aérez 30 minutes, puis gants et désinfectant, sans balai', 'La même chose, avec un masque N95 dans un chalet ou un cabanon'],
                ],
              },
            },
            "Pour la santé, la différence est l'hantavirus. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html) écrit que la souris sylvestre en est le principal vecteur. La maladie est grave, mais très rare ici : six cas connus au Québec depuis 2005. Le guide sur l'[hantavirus](guide/hantavirus) explique le nettoyage et les symptômes.",
            'Si vous avez de la fièvre et mal aux muscles dans les huit semaines après avoir nettoyé des crottes, appelez Info-Santé au 811 et parlez-leur des souris. Si vous respirez mal, appelez le 911.',
          ],
        },
        {
          heading: "Si vous n'avez que des crottes",
          blocks: [
            "Les crottes et les nids [se ressemblent](https://icwdm.org/species/rodents/deer-and-white-footed-mice/) d'une espèce à l'autre. Nettoyez donc comme si c'était une souris sylvestre. Une cachette de graines ou de noix fait pencher vers elle, parce qu'elle fait des réserves.",
            'Pour en être sûr, il faut en attraper une. Si vous en prenez encore après deux semaines, demandez une [inspection gratuite](quote).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Comment dit-on mulot en anglais?',
          answer: '« Field mouse » est le mot courant. Si vous lisez un article en anglais, cherchez plutôt « deer mouse » pour la souris sylvestre et « vole » pour le campagnol.',
        },
        {
          question: 'Les mulots donnent-ils la maladie de Lyme?',
          answer: "Pas directement. On l'attrape par la piqûre d'une [tique](pest/ticks) infectée. La souris à pattes blanches est le principal animal chez qui les tiques prennent la bactérie, selon l'étude de 2015.",
        },
        {
          question: 'Est-ce que ça pourrait être un jeune rat?',
          answer: "Oui, les deux se confondent. Un jeune rat a de grosses pattes et une grosse tête pour son corps. Vérifiez avec le guide [rat ou souris](guide/rat-or-mouse), parce qu'une trappe à souris est trop petite pour un rat.",
        },
        {
          question: 'Faut-il un autre produit ou une autre trappe pour un mulot?',
          answer: "Non. Une trappe à ressort pour souris, avec un peu de beurre d'arachide, prend les deux. Posez-la plutôt au garage, au sous-sol ou près du mur qui donne sur le terrain.",
        },
      ],
    },
    en: {
      title: 'House mouse or deer mouse? How to tell them apart',
      description: 'Caught a mouse with a white belly? What to look at, which mouse people in Quebec call a mulot, and what the species changes for traps and clean-up.',
      cardText: 'The tail, the belly and the ears, then what the species changes for you.',
      heading: 'Is it a house mouse, a field mouse or a deer mouse?',
      summary: 'Look at the belly. It is white on deer mice and white-footed mice, often called field mice. On a house mouse it is grey-brown, and the tail is almost bare. A tail that is dark on top and white below also points to a field mouse. The same traps catch them all.',
      sections: [
        {
          heading: 'What to look at on the mouse you caught',
          blocks: [
            'Put on gloves and do not shake it. Turn the trap over with a piece of cardboard to see underneath.',
            {
              steps: [
                'The tail. The [University of California](https://ipm.ucanr.edu/home-and-landscape/deer-mouse/) says this is the easiest thing to check. If it has two clear colours, dark on top and white below, it is not a house mouse. The contrast is [often weaker](https://www.esf.edu/aec/adks/mammals/deer_mouse.php) on a white-footed mouse, so check the belly too.',
                'The belly and feet. They are white on deer mice and white-footed mice. A house mouse has a grey-brown belly.',
                'The eyes and ears. They are bigger on the two mice with white bellies.',
                'The smell of the place. House mice leave a musky odour. [The other two do not](https://icwdm.org/species/rodents/deer-and-white-footed-mice/).',
              ],
            },
            'Do not go by the colour of the back. On a deer mouse it runs from grey to dark brown. If the tail is short and the ears disappear into the fur, you caught a vole. The full table, with lengths, is on the [field mouse](pest/field-mice) page.',
            'Still not sure? Take a photo of the belly and tail and [send it to us](whatsapp).',
          ],
        },
        {
          heading: 'What "field mouse" and "mulot" mean',
          blocks: [
            "In the dictionary of Quebec's language office, the [OQLF](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17067677/mulot), a 1977 entry describes the mulot (field mouse) as a field rodent with long hind legs that moves in leaps. In everyday speech, people use it for several animals.",
            {
              table: {
                caption: 'The names in English and French',
                head: ['English name', 'French name', 'Do people call it a field mouse?'],
                rows: [
                  ['Deer mouse', 'Souris sylvestre', 'Yes'],
                  ['White-footed mouse', 'Souris à pattes blanches', 'Yes'],
                  ['Vole', 'Campagnol', 'Often, by mistake'],
                  ['House mouse', 'Souris commune', 'Not often'],
                ],
              },
            },
            'Even a specialist has trouble separating the first two. Researchers who studied the mice of southern Quebec used [DNA](https://doi.org/10.1371/journal.pone.0144112). At home, that difference changes nothing.',
          ],
        },
        {
          heading: 'Where each one lives',
          blocks: [
            {
              list: [
                'The house mouse lives in buildings all year. In a Montreal apartment, it is almost always this one.',
                'Deer mice and white-footed mice live in fields and woods. They are [uncommon in cities](https://ipm.ucanr.edu/home-and-landscape/deer-mouse/), except near a large park, a field or a forest.',
                'They often come [indoors in the fall](https://www.esf.edu/aec/adks/mammals/deer_mouse.php), into cottages, garages and houses near woods.',
              ],
            },
            'The white-footed mouse is gaining ground in southern Quebec. The 2015 study estimates that it moves north by 10 to 15 km a year.',
          ],
        },
        {
          heading: 'What the species changes for you',
          blocks: [
            {
              table: {
                caption: 'House mouse or white-bellied mouse: what to do',
                head: ['What to do', 'House mouse', 'White-bellied mouse'],
                rows: [
                  ['Set the [traps](guide/mouse-traps)', 'Kitchen, bathroom, along walls with droppings', 'Garage, basement, the wall closest to the yard'],
                  ['Look for the way in', "Around pipes, and at the neighbour's in a plex", 'Outside: garage door, bottom of the siding, roof vents'],
                  ['Put food away', 'Anything edible in the kitchen', 'Bird seed, pet food and nuts first'],
                  ['Clean up droppings', 'Air out for 30 minutes, then gloves and disinfectant, no broom', 'The same, with an N95 mask in a cottage or shed'],
                ],
              },
            },
            'For your health, the difference is hantavirus. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html) writes that the deer mouse is its most common carrier. The illness is serious but very rare here, with six known cases in Quebec since 2005. The guide to [hantavirus](guide/hantavirus) explains the clean-up and the symptoms.',
            'If you have a fever and sore muscles within eight weeks of cleaning up droppings, call Info-Santé at 811 and tell them about the mice. If you have trouble breathing, call 911.',
          ],
        },
        {
          heading: 'If all you have is droppings',
          blocks: [
            'Droppings and nests [look alike](https://icwdm.org/species/rodents/deer-and-white-footed-mice/) from one species to the next, so clean up as if it were a deer mouse. A hidden pile of seeds or nuts points to one, because deer mice store food.',
            'To be sure, you have to catch one. If you are still catching them after two weeks, ask for a [free inspection](quote).',
          ],
        },
      ],
      faqs: [
        {
          question: 'What is a mulot in English?',
          answer: 'The usual translation is "field mouse". When a Quebec neighbour says they have a mulot in the house, they most likely mean a deer mouse or a white-footed mouse, and sometimes a vole.',
        },
        {
          question: 'Do field mice give you Lyme disease?',
          answer: 'Not directly. People get it from the bite of an infected [tick](pest/ticks). The white-footed mouse is the main animal that ticks pick the bacteria up from, according to the 2015 study.',
        },
        {
          question: 'Could it be a young rat?',
          answer: 'Yes, people mix them up. A young rat has large feet and a large head for its body. Check with the guide [rat or mouse](guide/rat-or-mouse), because a mouse trap is too small for a rat.',
        },
        {
          question: 'Do I need a different trap or product for a field mouse?',
          answer: 'No. A mouse-size snap trap with a little peanut butter catches both. Put it in the garage, in the basement or near the wall closest to the yard.',
        },
      ],
    },
  },
};

export default houseOrDeerMouse;
