import type { Guide } from '../types';

const holesInWood: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'powderpost-beetles',
  related: ['pest/powderpost-beetles', 'pest/carpenter-ants', 'guide/get-rid-of-carpenter-ants', 'guide/winter-insects', 'contact'],
  sources: [
    { label: 'Institut canadien de conservation, insectes et signes de présence', url: 'https://www.canada.ca/fr/institut-conservation/services/agents-deterioration/ravageurs/insectes-signes-presence.html' },
    { label: "Agence canadienne d'inspection des aliments, zones réglementées pour l'agrile du frêne", url: 'https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/directives/produits-forestiers/03-08/zones-reglementees' },
    { label: "Agence canadienne d'inspection des aliments, déplacement du bois de chauffage", url: 'https://inspection.canada.ca/fr/protection-vegetaux/forets/dangers-lies-au-deplacement-du-bois-chauffage' },
    { label: 'University of California, wood-boring beetles in homes', url: 'https://ipm.ucanr.edu/home-and-landscape/wood-boring-beetles-in-homes/' },
    { label: 'Iowa State University, firewood insects', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/firewood-insects' },
    { label: 'University of Kentucky, firewood insects', url: 'https://entomology.mgcafe.uky.edu/ef626' },
  ],
  text: {
    fr: {
      title: 'Petits trous dans le bois : quel insecte les a faits?',
      description: "Taille du trou, poudre ou sciure, meuble ou bûche : un tableau pour trouver l'insecte, un test au stylo et la règle sur le bois de chauffage.",
      cardText: "Un tableau et un test au stylo pour nommer l'insecte à partir du trou et de la poudre.",
      heading: "Petits trous ou sciure dans le bois : trouver l'insecte",
      summary: "Un trou rond de 3 mm ou moins avec de la poudre vient d'un petit coléoptère du bois. Un tas de sciure grossière sans trou rond fait plutôt penser aux fourmis charpentières. Quant aux coléoptères sortis d'une bûche, ils n'attaquent presque jamais la maison.",
      sections: [
        {
          heading: "Du trou à l'insecte",
          blocks: [
            {
              table: {
                caption: "Quel insecte, selon le trou, ce qui en tombe et l'endroit",
                head: ['Le trou', 'Ce qui en tombe', 'Où', "L'insecte"],
                rows: [
                  ['Rond, de 1 à 3 mm', 'Poudre douce comme du talc', 'Meuble, plancher ou moulure en bois franc', '[Lycte](pest/powderpost-beetles)'],
                  ['Rond, de 1,5 à 3 mm', 'Poudre granuleuse', "Bois humide, vieux meuble venu d'Europe", 'Petite vrillette'],
                  ['Une fente, ou rien de visible', "Sciure grossière avec des bouts d'insectes", 'Bois humide ou pourri', '[Fourmi charpentière](pest/carpenter-ants)'],
                  ['Rond, large comme le petit doigt', 'Sciure grossière au sol', "Bois nu à l'extérieur : soffite, fascia, terrasse", '[Abeille charpentière](guide/wasp-or-bee)'],
                  ['Grand et ovale', 'Parfois de la sciure', 'Poutre ou bûche', 'Longicorne ou bupreste'],
                  ["Minuscule et rond, dans l'écorce", 'Poussière fine sous les bûches', 'Bois de chauffage', 'Scolyte'],
                  ['Aucun trou, des tubes de boue', 'Pas de tas de sciure', 'Bois relié au sol', '[Termite](pest/termites)'],
                ],
              },
            },
            "Le termite est l'hypothèse la moins probable. L'Institut canadien de conservation le situe dans le sud de l'Ontario, de la Colombie-Britannique et du Manitoba, et on n'a trouvé aucune source officielle qui confirme une population établie à Montréal. L'abeille charpentière est présente au Québec, selon l'inventaire [Bees of Canada](https://www.beesofcanada.com/species/xylocopa-virginica-virginica-linnaeus-1771).",
          ],
        },
        {
          heading: 'Le test du stylo',
          blocks: [
            "Le lycte et la vrillette font des trous presque pareils. L'Université de Californie les départage avec un stylo à bille rétractable. Sortez la pointe et présentez-la devant un trou, sans forcer.",
            {
              list: [
                "Seule la fine pointe entre : c'est la taille d'un trou de lycte.",
                'Une partie du cône suit la pointe. Pensez à la vrillette.',
                'Le bout du stylo passe au complet, et le trou est donc trop gros pour ces deux insectes. [Envoyez-nous une photo](whatsapp) avec une pièce de monnaie à côté.',
              ],
            },
            "Frottez ensuite un peu de poudre entre vos doigts. Celle du lycte glisse, celle de la vrillette gratte.",
          ],
        },
        {
          heading: 'Sciure sous un meuble ou une fenêtre : ancienne ou récente',
          blocks: [
            "Passez l'aspirateur, notez la date et revenez voir. Un tas qui se reforme au même endroit dès le lendemain indique des fourmis charpentières au travail, et le guide pour [s'en débarrasser](guide/get-rid-of-carpenter-ants) explique comment chercher le nid.",
            "Les petits coléoptères sont plus lents. Il faut compter les trous et vérifier de nouveau au printemps et en été, quand les adultes sortent.",
            "De grands trous ovales dans une poutre sont souvent très vieux. L'Institut canadien de conservation rapporte que des buprestes sont sortis de poutres bien des années après la coupe de l'arbre, et qu'ils ont peu de chances de s'attaquer au bois sec.",
          ],
        },
        {
          heading: 'Les insectes du bois de chauffage',
          blocks: [
            "Dehors, le froid les garde immobiles. Rentrez les bûches, et ils se réveillent en deux jours environ.",
            {
              list: [
                "Des scolytes, bruns ou noirs, en forme de petit cylindre de 3 mm ou moins. Une seule bûche peut en contenir des centaines.",
                'Des longicornes, plus gros, avec de longues antennes.',
                "Des cloportes, des centipèdes et des carabes qui passaient l'hiver sous l'écorce.",
                'Des fourmis charpentières, si la bûche abritait une partie de leur nid.',
              ],
            },
            "Vous les trouverez surtout près du foyer, des fenêtres et des lampes. L'aspirateur suffit. L'Université de Californie précise que les coléoptères des bûches sont des insectes de forêt, qui n'attaquent ni la charpente ni les meubles. Une exception existe : le lycte vit parfois dans une bûche de bois franc, mais il est [rarement la cause](https://entomology.ca.uky.edu/files/ef616.pdf) d'une infestation dans la maison.",
            "Des fourmis charpentières rentrées avec une bûche ont très peu de chances de s'établir, d'après l'Université d'État de l'Iowa. Une corde de bois appuyée contre le mur est plus risquée, parce qu'une colonie peut passer du tas à la maison.",
            "N'arrosez jamais les bûches d'insecticide. En brûlant, elles pourraient libérer le produit dans l'air de la pièce.",
          ],
        },
        {
          heading: 'Où ranger les bûches',
          blocks: [
            {
              steps: [
                'Cordez le bois dehors, surélevé et loin du mur de la maison.',
                "Couvrez-le l'été et l'automne pour le garder sec.",
                "Brûlez les plus vieilles bûches en premier. Ce sont elles qui risquent le plus d'être infestées.",
                "Frappez les bûches l'une contre l'autre avant de les rentrer, pour que les insectes tombent dehors.",
                'Ne rentrez que le bois de la journée.',
              ],
            },
          ],
        },
        {
          heading: 'Apporter son bois au chalet : la règle',
          blocks: [
            "Montréal, Laval, Longueuil et une grande partie du sud du Québec forment une zone réglementée à cause de l'agrile du frêne. Un particulier [ne peut pas en sortir du bois de chauffage](https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/directives/produits-forestiers/03-08/zones-reglementees), peu importe l'essence, même pour un chalet ou un camping. L'amende peut atteindre 50 000 $.",
            "L'interdiction vise le bois qui sort de la zone, et celle-ci comprend aussi des MRC de villégiature comme Les Laurentides et Brome-Missisquoi. Cherchez la MRC de votre chalet dans la liste de l'Agence canadienne d'inspection des aliments avant de charger l'auto.",
            "Une bûche d'apparence propre peut cacher des œufs ou des larves. L'Agence conseille d'acheter du bois coupé à moins de 80 km de l'endroit où il est vendu.",
          ],
        },
        {
          heading: 'Quand un exterminateur est utile',
          blocks: [
            "Vous n'avez pas besoin de nous pour des insectes sortis d'une bûche ni pour de vieux trous ovales dans une poutre. Appelez si la sciure revient, si de grosses fourmis noires se promènent chez vous en hiver ou si les petits trous sont dans la charpente d'un sous-sol humide. L'inspection est gratuite.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Un gros coléoptère est sorti du bois de ma maison neuve. Est-ce grave?',
          answer: "Probablement pas. Des insectes de forêt sont parfois encore dans l'arbre quand on le scie, et ils sortent une fois la maison construite. L'Université de Californie indique qu'ils ne peuvent pas réinfester ce bois. Gardez l'insecte dans un pot pour le faire identifier.",
        },
        {
          question: 'Faut-il jeter un meuble percé de petits trous?',
          answer: "Pas tout de suite. Vérifiez d'abord si de nouveaux trous apparaissent. Un petit objet peut être traité au congélateur, et la page sur les [lyctes](pest/powderpost-beetles) donne la température et la durée.",
        },
        {
          question: "Je suis locataire et de la sciure tombe d'un cadre de fenêtre. Qui dois-je appeler?",
          answer: "Avisez votre propriétaire par écrit, avec une photo datée du tas de sciure. Le guide [qui paie l'exterminateur](guide/who-pays-exterminator) explique la suite.",
        },
      ],
    },
    en: {
      title: 'Tiny holes in wood: which insect made them?',
      description: 'Hole size, powder or sawdust, furniture or firewood: a table to find the insect, a quick pen test and the rule on moving firewood out of Montreal.',
      cardText: 'A table and a pen test to name the insect from the hole and the powder.',
      heading: 'Tiny holes or sawdust in wood: find the insect',
      summary: 'A round hole 3 mm wide or less, with powder, comes from a small wood beetle. A pile of coarse sawdust with no round hole points to carpenter ants. Beetles that crawl out of firewood almost never attack the house.',
      sections: [
        {
          heading: 'From the hole to the insect',
          blocks: [
            {
              table: {
                caption: 'Which insect, based on the hole, what falls out and the place',
                head: ['The hole', 'What falls out', 'Where', 'The insect'],
                rows: [
                  ['Round, 1 to 3 mm', 'Powder as soft as talc', 'Hardwood furniture, floor or moulding', '[Powderpost beetle](pest/powderpost-beetles)'],
                  ['Round, 1.5 to 3 mm', 'Gritty powder', 'Damp wood, old furniture from Europe', 'Furniture beetle'],
                  ['A crack, or nothing you can see', 'Coarse sawdust with bits of insects', 'Damp or rotten wood', '[Carpenter ant](pest/carpenter-ants)'],
                  ['Round, as wide as your little finger', 'Coarse sawdust on the ground', 'Bare wood outdoors: soffit, fascia, deck', '[Carpenter bee](guide/wasp-or-bee)'],
                  ['Large and oval', 'Sometimes sawdust', 'Beam or log', 'Longhorned or metallic wood borer'],
                  ['Tiny and round, in the bark', 'Fine dust under the logs', 'Firewood', 'Bark beetle'],
                  ['No hole, tubes made of mud', 'No piles of sawdust', 'Wood connected to the soil', '[Termite](pest/termites)'],
                ],
              },
            },
            'Termites are the least likely answer. The Canadian Conservation Institute places them in the south of Ontario, British Columbia and Manitoba, and we found no official source that confirms an established population in Montreal. Carpenter bees do live in Quebec, according to the [Bees of Canada](https://www.beesofcanada.com/species/xylocopa-virginica-virginica-linnaeus-1771) inventory.',
          ],
        },
        {
          heading: 'The pen test',
          blocks: [
            'Powderpost beetles and furniture beetles leave nearly identical holes. The University of California tells them apart with a click ballpoint pen. Click the tip out and hold it to a hole without forcing it.',
            {
              list: [
                'Only the fine tip goes in: that is the size of a powderpost beetle hole.',
                'Part of the cone follows the tip. Think of a furniture beetle.',
                'The whole point slides in, so the hole is too big for either of them. [Send us a photo](whatsapp) with a coin beside it.',
              ],
            },
            'Then rub some of the powder between your fingers. Powderpost beetle dust feels slick, and furniture beetle dust feels gritty.',
          ],
        },
        {
          heading: 'Sawdust under furniture or a window: old or recent',
          blocks: [
            'Vacuum it up, write down the date and come back to look. A pile that forms again in the same spot by the next day means carpenter ants are at work, and our guide on [getting rid of them](guide/get-rid-of-carpenter-ants) explains how to look for the nest.',
            'The small beetles are slower. Count the holes and check again in spring and summer, when the adults come out.',
            'Large oval holes in a beam are often very old. The Canadian Conservation Institute reports that metallic wood borers have come out of beams many years after the tree was cut, and that they are unlikely to attack dry wood.',
          ],
        },
        {
          heading: 'Bugs in firewood',
          blocks: [
            'Outdoors, the cold keeps them still. Bring the logs in and they wake up in about two days.',
            {
              list: [
                'Bark beetles, brown or black, shaped like a small cylinder 3 mm long or less. One log can hold hundreds.',
                'Longhorned beetles, which are bigger and have long antennae.',
                'Woodlice, centipedes and ground beetles that were spending the winter under the bark.',
                'Carpenter ants, if part of their nest was in the log.',
              ],
            },
            'You will mostly find them near the fireplace, windows and lamps. A vacuum is enough. The University of California says the beetles in firewood are forest insects that do not attack framing or furniture. There is one exception: powderpost beetles sometimes live in hardwood logs, but they are [seldom the reason](https://entomology.ca.uky.edu/files/ef616.pdf) other things in the house become infested.',
            'Carpenter ants carried in with a log have a very slim chance of settling, according to Iowa State University. A woodpile leaning on the wall is a bigger risk, because a colony can move from the pile into the house.',
            'Never spray logs with insecticide. When they burn, they could release the product into the air of the room.',
          ],
        },
        {
          heading: 'Where to keep the logs',
          blocks: [
            {
              steps: [
                'Stack the wood outside, off the ground and away from the house wall.',
                'Cover it in summer and fall to keep it dry.',
                'Burn the oldest logs first. They are the most likely to be infested.',
                'Knock logs together before you bring them in, so the insects fall off outside.',
                'Bring in only the wood you will burn that day.',
              ],
            },
          ],
        },
        {
          heading: 'Taking your wood to the cottage: the rule',
          blocks: [
            'Montreal, Laval, Longueuil and much of southern Quebec are a regulated area because of the emerald ash borer. A resident [cannot take firewood out of it](https://inspection.canada.ca/en/plant-health/invasive-pests-and-plants/directives/forest-products/03-08/regulated-areas), whatever the kind of tree, even for a cottage or a campsite. The penalty can reach $50,000.',
            'The ban covers wood that leaves the area, and the area also takes in cottage country such as the MRCs of Les Laurentides and Brome-Missisquoi. Look for the MRC of your cottage on the Canadian Food Inspection Agency list before you load the car.',
            'A log that looks clean can hide eggs or larvae. The agency suggests [buying wood](https://inspection.canada.ca/en/plant-health/forestry/hazards-moving-firewood) that was cut less than 80 km from where it is sold.',
          ],
        },
        {
          heading: 'When an exterminator helps',
          blocks: [
            'You do not need us for insects that came out of a log, or for old oval holes in a beam. Call if the sawdust keeps coming back, if big black ants walk around your home in winter, or if the small holes are in the framing of a damp basement. The inspection is free.',
          ],
        },
      ],
      faqs: [
        {
          question: 'A big beetle came out of the wood in my new house. Is it serious?',
          answer: 'Probably not. Forest insects are sometimes still in the tree when it is milled, and they come out once the house is built. The University of California says they cannot reinfest that wood. Keep the insect in a jar so someone can identify it.',
        },
        {
          question: 'Should I throw out furniture with tiny holes?',
          answer: 'Not yet. First check whether new holes appear. A small object can be treated in a freezer, and our page on [powderpost beetles](pest/powderpost-beetles) gives the temperature and the time.',
        },
        {
          question: 'I rent, and sawdust is falling from a window frame. Who do I call?',
          answer: 'Tell your landlord in writing, with a dated photo of the pile. Our guide on [who pays the exterminator](guide/who-pays-exterminator) explains what comes next.',
        },
      ],
    },
  },
};

export default holesInWood;
