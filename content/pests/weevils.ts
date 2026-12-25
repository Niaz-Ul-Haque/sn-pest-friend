import type { Pest } from '../types';

const weevils: Pest = {
  updated: '2026-12-24',
  related: ['guide/bugs-in-food', 'pest/flour-beetles', 'pest/pantry-moths', 'guide/small-bugs', 'commercial'],
  sources: [
    { label: 'Commission canadienne des grains, huit insectes ravageurs', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/huit-insectes.html' },
    { label: 'Commission canadienne des grains, charançon du riz', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-primaires/charancon-riz.html' },
    { label: "Agence canadienne d'inspection des aliments, insectes vivants dans les aliments emballés", url: 'https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes' },
    { label: 'Iowa State University, rice weevil and granary weevil', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/rice-weevil-and-granary-weevil' },
    { label: "Réseau d'avertissements phytosanitaires du Québec, charançon noir de la vigne et charançon des racines du fraisier (PDF)", url: 'https://www.agrireseau.net/documents/Document_96539.pdf' },
    { label: 'Utah State University, root weevils', url: 'https://extension.usu.edu/planthealth/research/root-weevil' },
  ],
  text: {
    fr: {
      title: 'Charançon dans le riz ou la maison : quoi faire',
      description: "Un petit insecte brun à long museau dans le riz est un charançon. L'ACIA n'y voit aucun risque pour la santé. Comment trouver le sac, le jeter ou le congeler.",
      heading: 'Charançons dans le riz, les grains ou la maison',
      summary: "Le charançon du riz est un coléoptère brun de 2 à 4 mm, avec un long museau. L'Agence canadienne d'inspection des aliments (ACIA) dit que les insectes trouvés dans la nourriture sèche ne présentent aucun risque pour la santé. Trouvez le sac de grains touché, puis jetez-le ou congelez-le. Vous n'avez pas besoin d'insecticide.",
      imageCaption: "Le long museau du charançon lui sert à creuser les grains. C'est aussi ce qui le distingue des autres insectes du garde-manger.",
      facts: [
        { label: 'Taille', value: '2 à 4 mm, long museau' },
        { label: 'Danger', value: "Aucun risque pour la santé, selon l'ACIA" },
        { label: 'Vit dans', value: 'Riz, blé, orge, maïs, pâtes' },
        { label: 'Exterminateur', value: 'Rarement nécessaire' },
      ],
      signs: [
        {
          title: 'Des grains percés',
          text: "Chaque trou marque la sortie d'un adulte. Il est petit et rond chez le charançon du riz, plus grand et allongé chez celui des grains.",
        },
        {
          title: 'Un insecte qui fait le mort',
          text: "Versez le riz sur une plaque à biscuits. Dérangé, le charançon des grains replie ses pattes et ne bouge plus. Attendez un peu avant de conclure qu'il est mort.",
        },
        {
          title: 'Un riz humide au toucher',
          text: "Les insectes dégagent de l'humidité en respirant. Dans un gros sac très infesté, le grain peut chauffer et devenir moite.",
        },
        {
          title: 'De petits coléoptères à la fenêtre',
          text: "Le charançon du riz vole et la lumière l'attire, d'après l'[Université du Maryland](https://www.extension.umd.edu/resource/rice-and-granary-weevils). La source reste dans l'armoire, parfois dans une autre pièce.",
        },
      ],
      actNow: [
        "Videz sur une plaque le riz, l'orge, le blé, le maïs à éclater et les pâtes, y compris les paquets jamais ouverts.",
        "Mettez ce qui est infesté dans un sac fermé et sortez-le aujourd'hui.",
        "Congelez les grains qui ont l'air corrects au moins quatre jours à -18 °C. Notre guide sur les [bibittes dans la farine et le riz](guide/bugs-in-food) dit quoi garder et comment faire au four.",
        "Passez l'aspirateur dans les coins et les trous de tablettes, puis videz-le dehors.",
        "Cherchez les grains oubliés : maïs décoratif, semences pour le jardin, sacs d'un jeu de poches, vieil appât à souris fait de céréales.",
      ],
      treatmentHeading: 'Quand appeler un exterminateur',
      treatment: [
        "Un sac de riz infesté ne demande pas d'exterminateur. La larve grandit dans un grain, alors sans grains il n'y a pas de nouvelle génération. L'Université d'État de l'Iowa déconseille les insecticides dans les armoires à nourriture et précise que l'eau de Javel et les détergents n'ont aucun effet sur ces insectes. Passez plutôt l'aspirateur.",
        'Une visite vaut la peine dans ces cas :',
        {
          list: [
            'vous en trouvez encore plus de trois semaines après avoir vidé le garde-manger;',
            "ils sortent d'un mur ou d'une plinthe, surtout si vous avez déjà eu des [souris](pest/mice) ou posé un appât;",
            "vous gérez une épicerie, un restaurant ou un entrepôt. Voyez la page des [commerces](commercial).",
          ],
        },
        "On cherche alors la réserve de grains qui les nourrit. Gardez deux ou trois insectes dans un petit pot, ou envoyez-nous une photo [par WhatsApp](whatsapp). L'inspection est gratuite et le prix se donne par téléphone.",
      ],
      identification: [
        "Regardez la tête avec le zoom du téléphone. Un museau mince, presque comme une trompe, confirme le charançon. Le charançon du riz porte sur le dos quatre taches orangées, parfois pâles, et celui des grains est brun foncé partout.",
        {
          table: {
            caption: "Charançon, tribolium, bruche ou charançon de jardin",
            head: ['Insecte', 'Taille', 'À quoi on le reconnaît', 'Où', 'Quoi faire'],
            rows: [
              ['Charançon du riz', '2 à 4 mm', 'Long museau, quatre taches orangées', 'Riz, blé, orge, pâtes', 'Jeter ou congeler le sac'],
              ['Charançon des grains', '3 à 4 mm', 'Long museau, brun uni, ne vole pas', 'Blé, maïs, avoine, orge', 'Jeter ou congeler le sac'],
              ['[Tribolium](pest/flour-beetles)', '3 à 4 mm', 'Aucun museau, brun rougeâtre', 'Farine, grains brisés', 'Jeter la farine, aspirer'],
              ['Bruche du haricot', '3 à 4 mm', 'Corps rond, longues pattes', 'Haricots secs, lentilles, pois chiches', 'Jeter le paquet percé'],
              ['Charançon de jardin', '5 à 13 mm', 'Noir, museau court', 'Plancher et murs, en été', 'Aspirer, rien à jeter'],
            ],
          },
        },
        "Dans la farine, vous avez probablement un tribolium. Selon la Commission canadienne des grains, un charançon adulte peut manger de la farine, mais sa larve ne s'y développe pas, sauf si la farine est compactée.",
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle creuse un trou dans le grain, y pond un œuf et le bouche avec une substance gélatineuse." },
        { title: 'Larve', text: "Blanche et sans pattes, elle mange l'intérieur du grain. De l'extérieur, on ne voit généralement rien pendant environ un mois." },
        { title: 'Adulte', text: 'Il perce le grain pour sortir. Celui du riz vit de 4 à 5 mois, celui des grains de 7 à 8 mois.' },
        { title: 'Vitesse', text: "À 30 °C, le charançon du riz passe de l'œuf à l'adulte en 28 jours. Dans un garde-manger plus frais, c'est plus long." },
      ],
      hidingPlaces: [
        "Le gros sac de riz ouvert, au fond d'une armoire ou au sous-sol",
        "Le maïs à éclater, l'orge et le blé entier",
        'Les pâtes achetées il y a longtemps',
        "Les graines d'oiseaux et la nourriture pour animaux au garage",
        'Le maïs décoratif et les semences gardées pour le printemps',
        'Un vieil appât à souris fait de céréales',
      ],
      health: [
        "Si vous avez mangé du riz qui contenait des charançons, l'[ACIA](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes) parle d'une découverte désagréable, sans risque pour la santé. L'Université d'État de l'Iowa ajoute qu'ils ne mordent pas, ne piquent pas et ne transmettent pas de maladie.",
        "Jetez quand même un sac très infesté. Il n'y reste que des enveloppes de grains et des excréments. Si quelqu'un se sent mal après en avoir mangé, Info-Santé répond au 811.",
      ],
      prevention: [
        { title: "Congelez à l'achat", text: "Au moins quatre jours pour un gros sac de grains entiers ou de légumineuses. L'[Université d'État de l'Oregon](https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests) le conseille pour tuer les œufs déjà présents." },
        { title: 'Achetez moins à la fois', text: "Un sac de 10 kg qui dure un an leur laisse le temps de se multiplier. L'Oregon déconseille de garder du vrac plus de deux mois hors du congélateur." },
        { title: 'Changez de contenant', text: 'Du verre, du métal ou du plastique rigide à couvercle étanche. Ces insectes percent les sacs de plastique et le carton.' },
        { title: 'Finissez le vieux riz', text: "Verser un sac neuf par-dessus un fond de pot infesté contamine les deux. Lavez le pot entre les deux sacs." },
      ],
      extraSections: [
        {
          heading: 'Des charançons noirs dans la maison en été',
          blocks: [
            "Un charançon noir de 5 à 13 mm, au museau court, ne vient pas du garde-manger. C'est souvent un otiorhynque, un insecte du jardin comme le charançon des racines du fraisier ou le charançon noir de la vigne. Au Québec, les adultes sortent de terre entre la mi-juin et juillet et restent actifs jusqu'en octobre, selon le [Réseau d'avertissements phytosanitaires](https://www.agrireseau.net/documents/Document_96539.pdf). Si le vôtre n'a pas de museau, voyez la page des [carabes](pest/ground-beetles).",
            "Ils se cachent le jour et mangent la nuit le bord des feuilles d'ifs, de cèdres, de fusains et de lilas. Des encoches en forme de C sur ces plantes confirment d'où ils viennent.",
            "À l'intérieur, ils ne s'attaquent ni aux gens, ni aux animaux, ni à la nourriture, selon l'[Université d'État de l'Utah](https://extension.usu.edu/planthealth/research/root-weevil). Elle ne recommande pas d'insecticide dans la maison. Aspirez-les, puis bouchez le bas des portes, les fentes de la fondation et le contour des fenêtres du sous-sol. Comme ils ne volent pas, ils entrent en marchant.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les charançons vont passer dans les autres aliments?',
          answer: "Oui, s'il y a d'autres grains dans l'armoire. Ils pondent dans le blé, l'orge et le maïs, et parfois dans les pâtes. Un aliment en conserve ou dans un pot étanche est à l'abri.",
        },
        {
          question: 'Est-ce que tamiser ou rincer le riz suffit?',
          answer: "Non. Vous enlevez les adultes, mais les larves sont enfermées dans les grains. La Commission canadienne des grains note d'ailleurs qu'un tamis ne les détecte pas. Congelez d'abord le riz, puis tamisez-le.",
        },
        {
          question: 'Est-ce que les charançons abîment les meubles ou les vêtements?',
          answer: "Non. Ils mangent des grains et des graines. Si vous trouvez de petits trous dans un meuble, avec de la poudre dessous, lisez plutôt la page sur les [lyctes](pest/powderpost-beetles).",
        },
        {
          question: 'Y a-t-il vraiment des charançons au Québec?',
          answer: "Oui. La Commission canadienne des grains dit que le charançon du riz se trouve partout au Canada. Son sosie, le [charançon du maïs](https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-primaires/charancon-mais.html), n'a été trouvé au pays qu'en Ontario et au Québec. Pour le [charançon des grains](https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-primaires/calandre-grains.html), elle nomme l'Ontario et l'Ouest, sans parler du Québec. Tous se règlent de la même façon.",
        },
        {
          question: 'Combien coûte un exterminateur pour des charançons?',
          answer: "On n'affiche pas de prix, parce que la plupart des gens règlent le problème en jetant un sac. Si une visite est utile, on vous donne le prix par téléphone. L'inspection est gratuite.",
        },
      ],
    },
    en: {
      title: 'Weevils in rice: are they harmful and what to do',
      description: 'A tiny brown bug with a long snout in your rice is a weevil. The CFIA says it poses no health risk. How to find the bag, what to toss and what to freeze.',
      heading: 'Weevils in rice, grain or around the house',
      summary: 'A rice weevil is a brown beetle, 2 to 4 mm long, with a long snout. The Canadian Food Inspection Agency (CFIA) says insects in dry food do not pose a health risk. Find the bag of grain they came from, then throw it out or freeze it. You do not need insecticide.',
      imageCaption: 'A weevil uses its long snout to dig into grain. The snout also sets it apart from other pantry insects.',
      facts: [
        { label: 'Size', value: '2 to 4 mm, long snout' },
        { label: 'Danger', value: 'No health risk, says the CFIA' },
        { label: 'Lives in', value: 'Rice, wheat, barley, corn, pasta' },
        { label: 'Exterminator', value: 'Rarely needed' },
      ],
      signs: [
        {
          title: 'Holes in the kernels',
          text: 'Each hole is where an adult came out. Rice weevils leave a small round one. Granary weevils leave a bigger, longer one.',
        },
        {
          title: 'A bug that plays dead',
          text: 'Pour the rice onto a cookie sheet. A granary weevil tucks in its legs and stops moving when disturbed, so give it a little time before you decide it is dead.',
        },
        {
          title: 'Rice that feels damp',
          text: 'The insects give off moisture as they breathe. In a big, badly infested bag, the grain can warm up and turn clammy.',
        },
        {
          title: 'Small beetles at the window',
          text: 'Rice weevils fly and go to light, according to the [University of Maryland](https://www.extension.umd.edu/resource/rice-and-granary-weevils). The food they came from is still in a cupboard, sometimes in another room.',
        },
      ],
      actNow: [
        'Pour out rice, barley, wheat, popcorn and pasta on a cookie sheet, including packages you never opened.',
        'Put anything infested in a sealed bag and take it outside today.',
        'Freeze grain that looks fine for at least four days at -18 °C. Our guide to [bugs in flour and rice](guide/bugs-in-food) covers what to keep and how to use the oven instead.',
        'Vacuum the corners and shelf-pin holes, then empty the vacuum outdoors.',
        'Look for forgotten grain: decorative corn, garden seeds, a bean bag, old mouse bait made with cereal.',
      ],
      treatmentHeading: 'When to call an exterminator',
      treatment: [
        'An infested bag of rice does not call for an exterminator. The larva grows inside a kernel, so without grain there is no next generation. Iowa State University advises against insecticide in food cupboards and says bleach and detergent have no effect on these insects. Use the vacuum instead.',
        'A visit makes sense if:',
        {
          list: [
            'you still find them more than three weeks after emptying the pantry;',
            'they come out of a wall or baseboard, especially if you have had [mice](pest/mice) or put out bait;',
            'you run a grocery store, restaurant or warehouse. See our [commercial](commercial) page.',
          ],
        },
        'In those cases we look for the stash of grain that feeds them. Keep two or three insects in a small jar, or send us a photo [on WhatsApp](whatsapp). The inspection is free and we give the price by phone.',
      ],
      identification: [
        'Zoom in on the head with your phone. A thin snout, almost like a trunk, means a weevil. Rice weevils have four orange spots on their back, sometimes faint. Granary weevils are dark brown all over.',
        {
          table: {
            caption: 'Weevil, flour beetle, bean weevil or garden weevil',
            head: ['Insect', 'Size', 'How to tell', 'Where', 'What to do'],
            rows: [
              ['Rice weevil', '2 to 4 mm', 'Long snout, four orange spots', 'Rice, wheat, barley, pasta', 'Throw out or freeze the bag'],
              ['Granary weevil', '3 to 4 mm', 'Long snout, plain brown, cannot fly', 'Wheat, corn, oats, barley', 'Throw out or freeze the bag'],
              ['[Flour beetle](pest/flour-beetles)', '3 to 4 mm', 'No snout, reddish brown', 'Flour, broken grain', 'Throw out the flour, vacuum'],
              ['Bean weevil', '3 to 4 mm', 'Round body, long legs', 'Dried beans, lentils, chickpeas', 'Throw out the package with holes'],
              ['Garden weevil', '5 to 13 mm', 'Black, short snout', 'Floors and walls, in summer', 'Vacuum, nothing to throw out'],
            ],
          },
        },
        'In flour, you probably have flour beetles. The Canadian Grain Commission says an adult weevil can eat flour, but its larva cannot develop there unless the flour is packed hard.',
      ],
      lifecycle: [
        { title: 'Egg', text: 'The female digs a hole in a kernel, lays an egg in it and plugs it with a jelly-like substance.' },
        { title: 'Larva', text: 'White and legless, it eats the inside of the kernel. There is usually nothing to see from the outside for about a month.' },
        { title: 'Adult', text: 'It chews its way out. A rice weevil lives 4 to 5 months, a granary weevil 7 to 8 months.' },
        { title: 'Speed', text: 'At 30 °C, a rice weevil goes from egg to adult in 28 days. In a cooler pantry it takes longer.' },
      ],
      hidingPlaces: [
        'The big open bag of rice at the back of a cupboard or in the basement',
        'Popcorn, barley and whole wheat',
        'Pasta you bought a long time ago',
        'Birdseed and pet food in the garage',
        'Decorative corn and seeds you saved for spring',
        'Old mouse bait made with cereal',
      ],
      health: [
        'If you ate rice that had weevils in it, the [CFIA](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food) calls it unappealing and says it does not pose a health risk. Iowa State University adds that weevils cannot bite or sting and do not carry disease.',
        'Throw out a badly infested bag anyway. All that is left in it is hulls and droppings. If someone feels unwell after eating it, call Info-Santé at 811.',
      ],
      prevention: [
        { title: 'Freeze it when you buy it', text: 'Give a big bag of whole grains or beans at least four days. [Oregon State University](https://solvepestproblems.oregonstate.edu/insects-spiders/food-pantry-pests) recommends it to kill eggs that are already inside.' },
        { title: 'Buy smaller bags', text: 'A 10 kg bag that lasts a year gives them time to multiply. Oregon State advises against keeping bulk food more than two months outside the freezer.' },
        { title: 'Change the container', text: 'Use glass, metal or hard plastic with a tight lid. These insects chew through plastic bags and cardboard.' },
        { title: 'Finish the old rice', text: 'Pouring a new bag over an infested leftover spoils both. Wash the jar before you refill it.' },
      ],
      extraSections: [
        {
          heading: 'Black weevils in the house in summer',
          blocks: [
            "A black weevil 5 to 13 mm long, with a short snout, does not come from the pantry. It is often a root weevil, a garden insect such as the strawberry root weevil or the black vine weevil. In Quebec the adults come out of the soil from mid-June into July and stay active until October, according to the province's [plant health warning network](https://www.agrireseau.net/documents/Document_96539.pdf) (in French). If yours has no snout, see our page on [ground beetles](pest/ground-beetles).",
            'They hide during the day and chew the edges of yew, cedar, euonymus and lilac leaves at night. C-shaped notches on those plants tell you where they are coming from.',
            'Indoors they do not harm people, pets or stored food, according to [Utah State University](https://extension.usu.edu/planthealth/research/root-weevil), which does not recommend pesticide inside for them. Vacuum them up, then seal the bottom of doors, foundation cracks and the edges of basement windows. They cannot fly, so they walk in.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Will weevils spread to my other food?',
          answer: 'Yes, if there is other grain in the cupboard. They lay eggs in wheat, barley and corn, and sometimes in pasta. Canned food and food in airtight jars is out of their reach.',
        },
        {
          question: 'Is it enough to sift or rinse the rice?',
          answer: 'No. That removes the adults, but the larvae are sealed inside the kernels. The Canadian Grain Commission notes that a sieve does not find them. Freeze the rice first, then sift it.',
        },
        {
          question: 'Do weevils damage furniture or clothes?',
          answer: 'No. They eat grain and seeds. If you see tiny holes in a piece of furniture with powder underneath, read our page on [powderpost beetles](pest/powderpost-beetles) instead.',
        },
        {
          question: 'Are there really weevils in Quebec?',
          answer: 'Yes. The Canadian Grain Commission says the rice weevil is found across Canada. Its double, the [maize weevil](https://www.canada.ca/en/grain-commission/services/grain-quality/manage-stored-grain/identify-insect/primary-insect-pests/maize-weevil.html), has only been found in Ontario and Quebec. For the [granary weevil](https://www.canada.ca/en/grain-commission/services/grain-quality/manage-stored-grain/identify-insect/primary-insect-pests/granary-weevil.html), it names Ontario and the West but does not mention Quebec. You deal with all of them the same way.',
        },
        {
          question: 'How much does an exterminator cost for weevils?',
          answer: 'We do not post a price, because most people solve this by throwing out one bag. If a visit would help, we give you the price by phone. The inspection is free.',
        },
      ],
    },
  },
};

export default weevils;
