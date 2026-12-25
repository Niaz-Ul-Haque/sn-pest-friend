import type { Guide } from '../types';

const bugsInBasement: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'centipedes',
  related: ['guide/mice-in-basement', 'guide/get-rid-of-silverfish', 'guide/small-bugs', 'pest/centipedes', 'pest/woodlice'],
  sources: [
    { label: 'Santé Canada, scolopendres, mille-pattes et cloportes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/scolopendres-mille-pattes-et-cloportes.html' },
    { label: "Santé Canada, problèmes d'humidité et moisissure", url: 'https://www.canada.ca/fr/sante-canada/services/publications/vie-saine/prendre-charge-problemes-humidite-et-moisissure-votre-demeure.html' },
    { label: "Gouvernement du Québec, humidité dans l'habitation", url: 'https://www.quebec.ca/habitation-territoire/chauffage-consommation-energie/conseils-consommation-energie-maison/isolation-etancheite-ventilation/humidite' },
    { label: 'Penn State Extension, Oriental Cockroaches', url: 'https://extension.psu.edu/oriental-cockroaches' },
    { label: 'University of Kentucky Entomology, Millipedes and Centipedes', url: 'https://entomology.mgcafe.uky.edu/ef645' },
    { label: 'Cornell University, Moisture Pests', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/moisture-pests' },
  ],
  text: {
    fr: {
      title: 'Bibittes au sous-sol : lesquelles et pourquoi',
      description: "Cloporte, scutigère, grillon ou coquerelle? Deux tableaux pour reconnaître les insectes d'un sous-sol humide, par où ils entrent et quoi vérifier ce soir.",
      cardText: "Ceux qui entrent et meurent, ceux qui restent, et la coquerelle, qu'il ne faut pas laisser attendre.",
      heading: "Insectes au sous-sol : d'où ils viennent et quoi faire",
      summary: "La plupart des bibittes du sous-sol suivent l'humidité ou entrent par une fissure, et plusieurs meurent d'elles-mêmes dans une pièce sèche. Asséchez, enlevez les boîtes de carton du plancher et posez des pièges collants. Pour une grosse coquerelle foncée près du drain, agissez tout de suite.",
      sections: [
        {
          heading: 'Ceux qui entrent par accident',
          blocks: [
            {
              table: {
                caption: 'Insectes et autres bestioles de passage au sous-sol',
                head: ['Ce que vous voyez', 'Probablement', "Ce qui lui arrive à l'intérieur"],
                rows: [
                  ['Gris, ovale, en plaques, moins de 20 mm', '[Cloporte](pest/woodlice)', 'Il se dessèche en quelques jours'],
                  ["Brun, rond, s'enroule, environ 25 mm", '[Mille-pattes](pest/millipedes)', 'Il meurt en 2 ou 3 jours'],
                  ['Noir, ligne droite au milieu du dos, souvent 10 à 15 mm', '[Carabe](pest/ground-beetles)', 'Il ne se reproduit pas. Mettez-le dehors'],
                  ['Brun rougeâtre, deux pinces au bout, 15 à 20 mm', '[Perce-oreille](pest/earwigs)', 'Il finit par mourir. Il entre surtout en juin et juillet'],
                  ['Noir, saute et chante, 15 à 24 mm', "[Grillon d'automne](pest/crickets)", 'Il ne se reproduit pas dans la maison'],
                ],
              },
            },
            "Un aspirateur suffit pour ceux-là. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/scolopendres-mille-pattes-et-cloportes.html) ne recommande pas de pesticide contre les cloportes et les mille-pattes qui sont entrés, parce qu'ils se dessèchent vite. S'il en arrive toujours, le ministère y voit le signe possible d'un grave problème d'humidité ou de bois pourri.",
            "Les mille-pattes arrivent parfois en masse au moment de fortes pluies, note l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef645). Balayez-les, puis cherchez l'ouverture du côté où ils étaient.",
          ],
        },
        {
          heading: 'Ceux qui peuvent y rester',
          blocks: [
            {
              table: {
                caption: 'Insectes et araignées qui peuvent vivre au sous-sol, du plus petit au plus gros',
                head: ['Ce que vous voyez', 'Probablement', 'Ce que ça indique'],
                rows: [
                  ['Blanchâtre, gris ou noir, saute, 1 à 2 mm', '[Collembole](pest/springtails)', "De l'eau ou de la moisissure tout près"],
                  ['Beige et mou, sur un mur ou un livre, 1 à 2 mm', '[Psoque](pest/booklice)', 'De la moisissure à cet endroit'],
                  ["Fourmi brun foncé, sable fin près d'une fissure, 2,5 à 4 mm", '[Fourmi de pavé](pest/pavement-ants)', 'Un nid sous la dalle'],
                  ['Grosse fourmi noire, parfois un tas de sciure, 6 à 16 mm', '[Fourmi charpentière](pest/carpenter-ants)', 'Du bois humide'],
                  ['Pâle, longues pattes fines, toile dans un coin, corps de 7 à 8 mm', '[Araignée de cave](pest/spiders)', 'Un coin frais et humide'],
                  ['Argenté, trois filaments au bout, 10 à 15 mm', "[Poisson d'argent](pest/silverfish)", 'Un air très humide'],
                  ['Brun, bossu, sans ailes, saute, 13 à 33 mm', '[Grillon des caves](pest/crickets)', 'Un coin sombre et humide'],
                  ['Jaunâtre, longues pattes rayées, très rapide, corps de 25 à 50 mm', '[Scutigère](pest/centipedes)', "D'autres insectes, qu'elle mange"],
                  ['Presque noir ou brun rougeâtre, plat, longues antennes, 25 à 50 mm', '[Grosse coquerelle](pest/cockroaches)', 'Un drain ou un tuyau à vérifier'],
                ],
              },
            },
            "Occupez-vous de la coquerelle en premier. L'orientale, presque noire, aime les endroits sombres et mouillés comme les drains de plancher, selon l'[Université Penn State](https://extension.psu.edu/oriental-cockroaches). Attrapez-en une avec un piège collant et comparez-la avec notre guide pour [identifier une coquerelle](guide/identify-cockroaches). La fourmi charpentière mérite aussi un appel, à cause du bois.",
          ],
        },
        {
          heading: 'Ce qui les attire, coin par coin',
          blocks: [
            {
              table: {
                caption: 'Ce qui attire les insectes dans un sous-sol, et comment le corriger',
                head: ['Endroit', 'Problème', 'Quoi faire'],
                rows: [
                  ['Drain de plancher, puisard', 'Un passage vers le tuyau ou la terre', 'Une grille fine sur le drain, un couvercle scellé sur le puisard'],
                  ['Murs extérieurs', 'Fissures, gouttière qui se vide au pied du mur', "Éloignez l'eau et réparez avant l'automne"],
                  ['Fenêtres', 'Margelle pleine de feuilles, cadre fendu', 'Videz la margelle, refaites le joint'],
                  ["Tuyaux d'eau froide", "Condensation l'été", 'Isolez-les'],
                  ['Boîtes sur le béton', 'Carton humide', 'Des bacs à couvercle, sur une tablette'],
                  ['Fournaise, chauffe-eau', "Chaleur, que cherche la thermobie, une cousine tachetée du [poisson d'argent](pest/silverfish)", 'Aspirez autour et derrière'],
                ],
              },
            },
            "[Santé Canada](https://www.canada.ca/fr/sante-canada/services/publications/vie-saine/prendre-charge-problemes-humidite-et-moisissure-votre-demeure.html) recommande une humidité de 30 à 50 %. L'été, n'ouvrez pas les fenêtres pour assécher si l'air dehors dépasse 70 % d'humidité. Le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/chauffage-consommation-energie/conseils-consommation-energie-maison/isolation-etancheite-ventilation/humidite) conseille alors le déshumidificateur.",
          ],
        },
        {
          heading: 'Quoi faire en premier',
          blocks: [
            {
              steps: [
                'Ce soir, descendez avec une lampe de poche sans allumer le plafonnier. Éclairez le drain de plancher, puis le bas des murs.',
                'Posez cinq ou six pièges collants le long des murs, dont un près du drain, un à la fournaise et un sous une fenêtre.',
                "Lisez l'humidité avec un hygromètre. Au-dessus de 50 %, fermez les fenêtres et partez le déshumidificateur.",
                "Après deux semaines, comptez ce qu'il y a dans chaque piège. Commencez les réparations par le mur où il y en a le plus.",
              ],
            },
            "Si vous ne reconnaissez pas ce qui est collé sur un piège, [envoyez-nous une photo](whatsapp) et on vous dira ce que c'est.",
          ],
        },
        {
          heading: 'Quand il faut un exterminateur',
          blocks: [
            {
              list: [
                'Une coquerelle est prise dans un piège.',
                'Du sable fin ou de la sciure revient au même endroit après un coup de balai.',
                'Les pièges se remplissent encore un mois après que vous avez asséché la pièce.',
              ],
            },
            "Pour un logement, le prix commence à 100 $ pour les scutigères, les poissons d'argent et les araignées, et à 120 $ pour les coquerelles et les fourmis, taxes incluses. L'inspection est gratuite. Si vous louez, avisez d'abord le propriétaire par écrit, photos à l'appui, et voyez [qui paie l'exterminateur](guide/who-pays-exterminator).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Quelle bibitte du sous-sol a plein de pattes?',
          answer: "Il y en a trois. La [scutigère](pest/centipedes) a 15 paires de longues pattes et file sur le mur. Le [mille-pattes](pest/millipedes) est rond, avec deux paires de pattes courtes par segment. Le [cloporte](pest/woodlice) en a sept paires sous une carapace grise.",
        },
        {
          question: 'Un gros insecte noir au sous-sol, est-ce une coquerelle?',
          answer: "Regardez la tête. Sur un [carabe](pest/ground-beetles), elle se voit bien et une ligne droite sépare les deux ailes dures. Sur une coquerelle, elle est cachée sous une plaque et le corps est aplati.",
        },
        {
          question: "Les insectes du sous-sol montent-ils à l'étage?",
          answer: "Certains, oui. Les poissons d'argent suivent les tuyaux du sous-sol jusqu'au premier étage, selon [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/lepisme-argente-et-thermobie.html). Bouchez l'espace autour des tuyaux qui traversent le plafond.",
        },
        {
          question: 'Et si ce sont des petits vers?',
          answer: "Regardez s'ils ont des pattes et où ils se tiennent. Notre guide sur les [petits vers dans la maison](guide/worms-in-house) les classe par endroit.",
        },
      ],
    },
    en: {
      title: 'Bugs in the basement: what they are and why',
      description: 'Pill bug, centipede, cricket or cockroach? Two tables to identify bugs in a damp basement, how they get in through drains and walls, and what to do first.',
      cardText: 'The ones that wander in and die, the ones that stay, and the cockroach you should not leave for later.',
      heading: 'Bugs in the basement: where they come from and what to do',
      summary: 'Most basement bugs follow moisture or come in through a crack, and several die on their own in a dry room. Dry the place out, get cardboard boxes off the floor and set sticky traps. If you see a big dark cockroach near the floor drain, act right away.',
      sections: [
        {
          heading: 'The ones that wander in',
          blocks: [
            {
              table: {
                caption: 'Insects and other small animals passing through a basement',
                head: ['What you see', 'Probably', 'What happens to it indoors'],
                rows: [
                  ['Grey, oval, in plates, under 20 mm', '[Woodlouse, or pill bug](pest/woodlice)', 'Dries out within days'],
                  ['Brown, round, curls up, about 25 mm', '[Millipede](pest/millipedes)', 'Dies in 2 to 3 days'],
                  ['Black, straight line down the back, often 10 to 15 mm', '[Ground beetle](pest/ground-beetles)', 'Does not breed. Put it outside'],
                  ['Reddish brown, two pincers at the end, 15 to 20 mm', '[Earwig](pest/earwigs)', 'Dies out in time. It mostly comes in during June and July'],
                  ['Black, jumps and chirps, 15 to 24 mm', '[Fall field cricket](pest/crickets)', 'Does not breed in the house'],
                ],
              },
            },
            'A vacuum is enough for these. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/centipedes-millipedes-sowbugs-pillbugs.html) does not recommend pesticide on woodlice or millipedes that got in, because they dry out quickly. If they keep coming, the department says that may point to a serious moisture problem or rotting wood.',
            'Millipedes sometimes arrive in large numbers around the time of heavy rain, notes the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef645). Sweep them up, then look for the opening on the side where you found them.',
          ],
        },
        {
          heading: 'The ones that can stay',
          blocks: [
            {
              table: {
                caption: 'Insects and spiders that can live in a basement, smallest to largest',
                head: ['What you see', 'Probably', 'What it points to'],
                rows: [
                  ['Whitish, grey or black, jumps, 1 to 2 mm', '[Springtail](pest/springtails)', 'Water or mould close by'],
                  ['Tan and soft, on a wall or a book, 1 to 2 mm', '[Booklouse](pest/booklice)', 'Mould in that spot'],
                  ['Dark brown ant, fine sand by a crack, 2.5 to 4 mm', '[Pavement ant](pest/pavement-ants)', 'A nest under the slab'],
                  ['Big black ant, sometimes a pile of sawdust, 6 to 16 mm', '[Carpenter ant](pest/carpenter-ants)', 'Damp wood'],
                  ['Pale, long thin legs, web in a corner, body 7 to 8 mm', '[Cellar spider](pest/spiders)', 'A cool, damp corner'],
                  ['Silver, three bristles at the tail, 10 to 15 mm', '[Silverfish](pest/silverfish)', 'Very humid air'],
                  ['Brown, humpbacked, no wings, jumps, 13 to 33 mm', '[Camel cricket](pest/crickets)', 'A dark, damp spot'],
                  ['Yellowish, long banded legs, very fast, body 25 to 50 mm', '[House centipede](pest/centipedes)', 'Other insects, which it eats'],
                  ['Almost black or reddish brown, flat, long antennae, 25 to 50 mm', '[Large cockroach](pest/cockroaches)', 'A drain or pipe to check'],
                ],
              },
            },
            'Deal with the cockroach first. The Oriental kind, which is almost black, likes dark, wet places such as floor drains, says [Penn State](https://extension.psu.edu/oriental-cockroaches). Catch one on a sticky trap and compare it with our guide to [cockroach types](guide/identify-cockroaches). Carpenter ants are worth a call too, because of the wood.',
          ],
        },
        {
          heading: 'What draws them in, spot by spot',
          blocks: [
            {
              table: {
                caption: 'What draws insects to a basement, and the fix',
                head: ['Spot', 'Problem', 'What to do'],
                rows: [
                  ['Floor drain, sump', 'An opening to the pipe or the soil', 'Fine mesh on the drain, a sealed cover on the sump'],
                  ['Outside walls', 'Cracks, a downspout that empties at the wall', 'Move the water away and do repairs before fall'],
                  ['Windows', 'Window well full of leaves, split frame', 'Clear the well, recaulk'],
                  ['Cold water pipes', 'Condensation in summer', 'Insulate them'],
                  ['Boxes on the concrete', 'Damp cardboard', 'Bins with lids, on a shelf'],
                  ['Furnace, water heater', 'Heat, which draws firebrats, a speckled cousin of the [silverfish](pest/silverfish)', 'Vacuum around and behind them'],
                ],
              },
            },
            '[Health Canada](https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html) recommends 30 to 50% humidity. In summer, do not open the windows to dry the room if the air outside is above 70% humidity. The [Quebec government](https://www.quebec.ca/en/housing-territory/heating-energy-consumption/reducing-energy-consumption-at-home/building-insulation-management/basement-moisture) advises a dehumidifier in that case.',
          ],
        },
        {
          heading: 'What to do first',
          blocks: [
            {
              steps: [
                'Tonight, go down with a flashlight and leave the ceiling light off. Shine it on the floor drain, then along the bottom of the walls.',
                'Set five or six sticky traps along the walls, including one by the drain, one at the furnace and one under a window.',
                'Read the humidity with a hygrometer. Above 50%, close the windows and run the dehumidifier.',
                'After two weeks, count what is on each trap. Start your repairs at the wall with the most.',
              ],
            },
            'If you do not recognize what is stuck to a trap, [send us a photo](whatsapp) and we will tell you what it is.',
          ],
        },
        {
          heading: 'When you need an exterminator',
          blocks: [
            {
              list: [
                'A cockroach is caught on a trap.',
                'Fine sand or sawdust comes back in the same spot after you sweep it.',
                'The traps are still filling up a month after you dried the room.',
              ],
            },
            'For a home, prices start at $100 for house centipedes, silverfish and spiders, and at $120 for cockroaches and ants, taxes included. The inspection is free. If you rent, tell your landlord in writing first, with photos, and see [who pays the exterminator](guide/who-pays-exterminator).',
          ],
        },
      ],
      faqs: [
        {
          question: 'What basement bug has lots of legs?',
          answer: 'There are three. The [house centipede](pest/centipedes) has 15 pairs of long legs and races up the wall. The [millipede](pest/millipedes) is round, with two pairs of short legs per segment. The [woodlouse](pest/woodlice) has seven pairs under a grey shell.',
        },
        {
          question: 'Is a big black bug in the basement a cockroach?',
          answer: 'Look at the head. On a [ground beetle](pest/ground-beetles) you can see it clearly, and a straight line separates the two hard wings. On a cockroach it is hidden under a plate and the body is flat.',
        },
        {
          question: 'Do basement bugs come upstairs?',
          answer: 'Some do. Silverfish follow pipes from the basement to rooms on the lower floors, says [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/silverfish-firebrats.html). Seal the gap around the pipes that go through the ceiling.',
        },
        {
          question: 'What if they are small worms?',
          answer: 'Check whether they have legs and where they gather. Our guide to [small worms in the house](guide/worms-in-house) sorts them by location.',
        },
      ],
    },
  },
};

export default bugsInBasement;
