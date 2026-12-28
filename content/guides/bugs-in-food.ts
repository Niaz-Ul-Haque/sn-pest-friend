import type { Guide } from '../types';

const bugsInFood: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'pantry-moths',
  related: ['pest/pantry-moths', 'pest/booklice', 'guide/small-bugs', 'pest/mice', 'commercial', 'pest/weevils'],
  sources: [
    { label: "Agence canadienne d'inspection des aliments, insectes vivants dans les aliments emballés", url: 'https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes' },
    { label: 'Commission canadienne des grains, huit insectes', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/huit-insectes.html' },
    { label: 'Canadian Grain Commission, Drugstore beetle', url: 'https://www.canada.ca/en/grain-commission/services/grain-quality/manage-stored-grain/identify-insect/secondary-insect-pests/drugstore-beetle.html' },
    { label: 'Oregon State University, Food and Pantry Pests', url: 'https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests' },
    { label: 'University of Alaska Fairbanks, Pantry Pests', url: 'https://uaf.edu/ces/publications/database/insects-pests/pantry-pests.php' },
    { label: 'University of California, Pantry Pests', url: 'https://ipm.ucanr.edu/home-and-landscape/pantry-pests/' },
  ],
  text: {
    fr: {
      title: 'Bibittes dans la farine ou le riz : quoi faire',
      description: "Tribolium, charançon, mite ou psoque? Un tableau pour reconnaître la bibitte dans la farine ou le riz, l'avis de l'ACIA et combien de temps congeler le reste.",
      cardText: "Reconnaître l'insecte, savoir quoi jeter et combien de temps congeler le reste.",
      heading: "J'ai trouvé des bibittes dans la farine ou le riz",
      summary: "L'Agence canadienne d'inspection des aliments (ACIA) dit que ces insectes ne présentent aucun risque pour la santé. Jetez le paquet infesté, passez l'aspirateur dans l'armoire, puis congelez les aliments voisins au moins quatre jours à -18 °C avant de les ranger dans des pots étanches.",
      sections: [
        {
          heading: 'Quel insecte avez-vous?',
          blocks: [
            {
              table: {
                caption: 'Les insectes du garde-manger',
                head: ['Insecte', "De quoi il a l'air", 'Où', 'Indice'],
                rows: [
                  ['[Tribolium](pest/flour-beetles)', '3 à 4 mm, brun rougeâtre', 'Farine, grains brisés', "Odeur désagréable quand il y en a beaucoup"],
                  ['[Charançon du riz ou des grains](pest/weevils)', '2 à 4 mm, brun, long museau', 'Riz, blé et autres grains entiers', 'Petits trous dans les grains'],
                  ['[Stégobie des pharmacies et lasioderme du tabac](pest/pantry-beetles)', '2 à 3 mm, brun rougeâtre, ovale', 'Épices, chocolat, nourriture pour chiens', 'Vole, souvent vers la fenêtre ou la lumière'],
                  ['[Cucujide dentelé des grains](pest/pantry-beetles)', 'Environ 3 mm, brun, mince et plat', 'Céréales, farine, fruits séchés', 'Petites dents sur les côtés, derrière la tête'],
                  ['[Mite alimentaire](pest/pantry-moths)', 'Papillon de 8 à 10 mm, gris et brun cuivré', 'Farine, céréales, noix', 'Fils de soie et mottes'],
                  ['[Psoque](pest/booklice)', '1 à 2 mm, beige, mou', "Farine ou riz qui a pris l'humidité", 'Difficile à voir sans loupe'],
                ],
              },
            },
            "On dit souvent « charançon » pour n'importe quelle bibitte dans la farine. Le vrai charançon pond à l'intérieur d'un grain entier, et sa larve y grandit, selon la [Commission canadienne des grains](https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/huit-insectes.html). Dans un sac de farine, vous avez plus probablement un [tribolium](pest/flour-beetles). Si vous voyez un museau, cherchez plutôt un sac de riz, d'orge ou de maïs à éclater.",
          ],
        },
        {
          heading: 'Est-ce dangereux si on en a mangé?',
          blocks: [
            "L'[ACIA](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes) parle d'une présence désagréable, sans risque pour la santé. Selon l'[Université d'État de l'Oregon](https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests), les poils de certains coléoptères peuvent quand même irriter la bouche, la gorge et l'estomac. L'[Université de l'Alaska](https://uaf.edu/ces/publications/database/insects-pests/pantry-pests.php) ajoute que certaines personnes peuvent être allergiques à des parties d'insectes. Si quelqu'un ne se sent pas bien après en avoir mangé, appelez Info-Santé au 811. S'il a du mal à respirer, faites le 911.",
          ],
        },
        {
          heading: 'Quoi jeter et quoi garder',
          blocks: [
            {
              list: [
                "Un paquet plein d'insectes ou de mottes, ou qui sent mauvais, va dans un sac fermé, dehors, le jour même. Vous pouvez aussi le rapporter au magasin.",
                "S'il y a peu d'insectes dans un gros sac, vous pouvez tamiser, puis cuire ou congeler le reste, selon l'Université de l'Oregon.",
                "Les paquets voisins qui ont l'air corrects passent au congélateur.",
                'Regardez aussi les paquets jamais ouverts. Ces insectes entrent dans le papier, le carton mince et le plastique.',
                "Tout aliment touché par un insecticide est à jeter.",
              ],
            },
            "Signalez les insectes vivants trouvés dans un aliment emballé. Au Québec, c'est le [MAPAQ](https://www.quebec.ca/gouvernement/ministeres-organismes/agriculture-pecheries-alimentation/plaintes) qui reçoit les plaintes des consommateurs sur les aliments, selon l'[ACIA](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/ou-signaler-plainte). Gardez l'emballage et le numéro de lot, ou prenez-les en photo avant la poubelle.",
          ],
        },
        {
          heading: 'Combien de temps congeler ou chauffer',
          blocks: [
            "Réglez le congélateur à -18 °C. L'[Université de l'Alaska](https://uaf.edu/ces/publications/database/insects-pests/pantry-pests.php) donne de trois à quatre jours pour tuer les insectes et les œufs, et celle de l'Oregon demande au moins quatre jours pour les grains entiers et les légumineuses. Pour un gros sac, prévoyez jusqu'à une semaine.",
            "Sans congélateur, étalez les céréales ou les grains en couche mince sur une plaque et mettez-les au four à 60 °C pendant 30 minutes. Beaucoup de fours ne descendent pas aussi bas. Dans ce cas, prenez la température la plus basse et surveillez.",
          ],
        },
        {
          heading: 'Nettoyer le garde-manger',
          blocks: [
            {
              steps: [
                'Videz toutes les tablettes, même celles où vous ne voyez rien.',
                "Passez l'embout étroit de l'aspirateur dans les coins, les fentes et les trous de tablettes.",
                "Videz l'aspirateur dehors tout de suite.",
                "Lavez les tablettes à l'eau savonneuse et attendez qu'elles soient sèches.",
                'Rangez dans du verre, du métal ou du plastique rigide à couvercle étanche. Un sac de plastique ne suffit pas.',
              ],
            },
            "Ne vaporisez rien. L'Université de Californie ne recommande aucun insecticide contre les insectes du garde-manger, et le produit finirait sur la nourriture. Pour la suite, achetez ce que vous mangerez en quelques mois et passez le plus vieux en premier.",
          ],
        },
        {
          heading: "S'ils reviennent après le ménage",
          blocks: [
            "Il reste un aliment infesté quelque part. Cherchez les épices oubliées, la moulée du chien et les graines d'oiseaux au garage. Pour des papillons beiges, suivez le guide sur les [mites alimentaires](guide/get-rid-of-pantry-moths).",
            "Pensez aussi aux murs. Selon [Virginia Tech](https://www.pubs.ext.vt.edu/3101/3101-1526/3101-1526.html), la stégobie et le lasioderme vivent parfois dans un nid de souris où il y a des réserves de nourriture. Si vous avez eu des [souris](pest/mice) et que des petits coléoptères bruns sortent près d'une plinthe, dites-le-nous. [Envoyez une photo](whatsapp) de l'insecte, l'inspection est gratuite. Pour une épicerie ou un restaurant, voyez la page [pour les commerces alimentaires](business/groceries).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Comment sont-ils entrés dans un paquet neuf?',
          answer: "Ils peuvent s'y glisser à n'importe quelle étape, de la récolte à votre armoire, selon l'ACIA. L'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/pantry-pests/) précise que les paquets déjà ouverts ou restés longtemps sur la tablette sont plus souvent touchés. Ça ne veut pas dire que votre cuisine est sale.",
        },
        {
          question: 'Un piège à mites attrape-t-il les coléoptères?',
          answer: "Pas s'il est fait seulement pour la mite alimentaire. Certains modèles attirent aussi les triboliums et le lasioderme du tabac, alors lisez l'emballage. Un simple piège collant sur la tablette montre s'il en passe encore.",
        },
        {
          question: 'Les charançons du riz peuvent-ils voler?',
          answer: "Le charançon du riz vole, et il a quatre taches orangées sur le dos. Le charançon des grains ne vole pas, et il fait le mort quand on le dérange.",
        },
        {
          question: "Et si je trouve un insecte qui n'est pas dans le tableau?",
          answer: 'Notre guide des [petites bibittes dans la maison](guide/small-bugs) compare les insectes pièce par pièce, avec leur taille et leur couleur.',
        },
      ],
    },
    en: {
      title: 'Bugs in flour or rice: what they are, what to do',
      description: 'Flour beetle, weevil, pantry moth or booklouse? Tell which bug is in your flour or rice, what the CFIA says about eating it, and how long to freeze the rest.',
      cardText: 'Which bug it is, what to throw out and how long to freeze the rest.',
      heading: 'I found bugs in my flour or rice',
      summary: 'The Canadian Food Inspection Agency (CFIA) says these insects do not pose a health risk. Throw out the infested package, vacuum the cupboard, then freeze the food that was next to it for at least four days at -18 °C before you store it in airtight jars.',
      sections: [
        {
          heading: 'Which bug is it?',
          blocks: [
            {
              table: {
                caption: 'Bugs that live in the pantry',
                head: ['Bug', 'What it looks like', 'Where', 'Clue'],
                rows: [
                  ['[Flour beetle](pest/flour-beetles)', '3 to 4 mm, reddish brown', 'Flour, broken grain', 'Bad smell when there are a lot of them'],
                  ['[Rice or granary weevil](pest/weevils)', '2 to 4 mm, brown, long snout', 'Rice, wheat and other whole grains', 'Small holes in the kernels'],
                  ['[Drugstore or cigarette beetle](pest/pantry-beetles)', '2 to 3 mm, reddish brown, oval', 'Spices, chocolate, dry dog food', 'Flies, often toward a window or light'],
                  ['[Sawtoothed grain beetle](pest/pantry-beetles)', 'About 3 mm, brown, slim and flat', 'Cereal, flour, dried fruit', 'Tiny teeth along the sides, behind the head'],
                  ['[Pantry moth](pest/pantry-moths)', 'Moth, 8 to 10 mm, grey and copper brown', 'Flour, cereal, nuts', 'Silky threads and clumps'],
                  ['[Booklouse](pest/booklice)', '1 to 2 mm, tan, soft', 'Flour or rice that got damp', 'Hard to see without a magnifier'],
                ],
              },
            },
            'People often call any bug in flour a weevil. A real weevil lays its eggs inside a whole kernel and the larva grows in there, according to the [Canadian Grain Commission](https://www.canada.ca/en/grain-commission/services/grain-quality/manage-stored-grain/identify-insect/eight-insects.html). In a bag of flour, you more likely have [flour beetles](pest/flour-beetles). If you can see a snout, go check the rice, the barley and the popcorn.',
          ],
        },
        {
          heading: 'Is it dangerous if we ate some?',
          blocks: [
            'The [CFIA](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food) calls it unappealing but says it poses no health risk. According to [Oregon State University](https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests), hairs from some beetles can still irritate the mouth, throat and stomach. The [University of Alaska](https://uaf.edu/ces/publications/database/insects-pests/pantry-pests.php) adds that some people may be allergic to insect parts. If someone feels unwell after eating infested food, call Info-Santé at 811. If they are having trouble breathing, call 911.',
          ],
        },
        {
          heading: 'What to throw out and what to keep',
          blocks: [
            {
              list: [
                'A package that is full of insects or clumps, or that smells bad, goes in a sealed bag, outside, the same day. You can also take it back to the store.',
                'If a big bag has only a few insects, Oregon State says you can sift them out, then cook or freeze what is left.',
                'Packages nearby that look fine go in the freezer.',
                'Check the ones you never opened too. These insects get through paper, thin cardboard and plastic.',
                'Throw away any food that insecticide has touched.',
              ],
            },
            'Report live insects found in packaged food. In Quebec, consumer complaints about food go to [MAPAQ](https://www.quebec.ca/en/gouvernement/ministeres-organismes/agriculture-pecheries-alimentation/complaints), the provincial agriculture and food ministry, according to the [CFIA](https://inspection.canada.ca/en/food-safety-consumers/where-report-complaint). Keep the package and lot number, or take a picture of them before it goes in the garbage.',
          ],
        },
        {
          heading: 'How long to freeze or heat it',
          blocks: [
            'Set the freezer to -18 °C (0 °F). The [University of Alaska](https://uaf.edu/ces/publications/database/insects-pests/pantry-pests.php) gives three to four days to kill insects and eggs, and Oregon State asks for at least four days for whole grains and beans. For a big bag, allow up to a week.',
            'If you have no freezer space, spread cereal or grain in a shallow pan and heat it in the oven at 60 °C (140 °F) for 30 minutes. Many ovens do not go that low. If yours is one of them, use the lowest setting and keep an eye on it.',
          ],
        },
        {
          heading: 'Cleaning out the pantry',
          blocks: [
            {
              steps: [
                'Empty every shelf, even the ones where you see nothing.',
                'Run the crevice tool of the vacuum along corners, cracks and shelf-pin holes.',
                'Empty the vacuum outside right away.',
                'Wash the shelves with soapy water and let them dry.',
                'Store food in glass, metal or hard plastic with a tight lid. A plastic bag is not enough.',
              ],
            },
            'Do not spray anything. The University of California does not recommend insecticide for any pantry pest, and it would end up on your food. From now on, buy what you will eat within a few months and use the oldest first.',
          ],
        },
        {
          heading: 'If they come back after you clean',
          blocks: [
            'There is still infested food somewhere. Look for forgotten spices, the dog food and birdseed in the garage. For small beige moths, follow our guide on [getting rid of pantry moths](guide/get-rid-of-pantry-moths).',
            'Think about the walls too. [Virginia Tech](https://www.pubs.ext.vt.edu/3101/3101-1526/3101-1526.html) says drugstore and cigarette beetles sometimes live in a mouse nest where food has been stashed. If you have had [mice](pest/mice) and small brown beetles are coming out near a baseboard, tell us. [Send a photo](whatsapp) of the insect, the inspection is free. For a grocery store or restaurant, see our page [for food shops](business/groceries).',
          ],
        },
      ],
      faqs: [
        {
          question: 'How did they get into a new package?',
          answer: 'They can get in at any point from the harvest to your cupboard, according to the CFIA. The [University of California](https://ipm.ucanr.edu/home-and-landscape/pantry-pests/) says packages that are open or have sat on the shelf for a long time are hit more often. That says nothing about how clean your kitchen is.',
        },
        {
          question: 'Do pantry moth traps catch beetles?',
          answer: 'Not if the trap is made only for pantry moths. Some models also attract flour beetles and cigarette beetles, so read the package. A plain sticky trap on the shelf will show you whether any are still walking around.',
        },
        {
          question: 'Can rice weevils fly?',
          answer: 'Rice weevils can, and they have four orange spots on their back. Granary weevils cannot, and they play dead when disturbed.',
        },
        {
          question: 'What if my bug is not in the table?',
          answer: 'Our guide to [small bugs in the house](guide/small-bugs) compares them room by room, with sizes and colours.',
        },
      ],
    },
  },
};

export default bugsInFood;
