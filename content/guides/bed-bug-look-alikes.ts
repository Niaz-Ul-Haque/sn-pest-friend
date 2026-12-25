import type { Guide } from '../types';

const bedBugLookAlikes: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'bed-bugs',
  related: ['identify', 'pest/bed-bugs', 'pest/carpet-beetles', 'guide/bed-bug-eggs', 'guide/identify-bug-bites', 'guide/small-bugs'],
  sources: [
    { label: 'Santé Canada, punaises de lit : à quoi ressemblent-elles?', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-quoi-ressemblent-elles.html' },
    { label: 'US Environmental Protection Agency, bed bugs: appearance and life cycle', url: 'https://www.epa.gov/bedbugs/bed-bugs-appearance-and-life-cycle' },
    { label: 'Toronto Metropolitan University, insects commonly mistaken for bed bugs (PDF)', url: 'https://www.torontomu.ca/content/dam/facilities-management-development/service-requests/docs/insects-commonly-mistaken-for-bed-bugs.pdf' },
    { label: 'Iowa State University Extension, bed bugs or bat bugs', url: 'https://yardandgarden.extension.iastate.edu/article/2023/07/bed-bugs-or-bat-bugs-id-crucial-management' },
    { label: 'Canadian Grain Commission, spider beetles', url: 'https://www.grainscanada.gc.ca/en/grain-quality/manage/identify-an-insect/secondary-insect-pests/spider-beetles.html' },
    { label: 'NC State University, beetles (order Coleoptera)', url: 'https://genent.cals.ncsu.edu/insect-identification/order-coleoptera/' },
  ],
  text: {
    fr: {
      title: 'À quoi ressemble une punaise de lit? Taille et sosies',
      description: "Brune, ovale, plate, de 4 à 7 mm, sans ailes. Un tableau pour la distinguer d'un anthrène, d'une puce, d'un psoque, d'une tique ou d'une jeune coquerelle.",
      cardText: 'Sa taille à chaque stade, et le détail qui la distingue de huit autres bestioles.',
      heading: 'À quoi ressemble une punaise de lit, et avec quoi on la confond',
      summary: "Une punaise de lit adulte est brune, ovale et plate. Elle mesure de 4 à 7 mm, a six pattes et n'a pas d'ailes. Si votre insecte est couvert de poils, s'il saute, s'il vole ou s'il a huit pattes, c'est autre chose.",
      sections: [
        {
          heading: "Sa taille et sa couleur, de l'œuf à l'adulte",
          blocks: [
            {
              table: {
                caption: 'La punaise de lit à chaque stade',
                head: ['Stade', 'Longueur', 'Aspect'],
                rows: [
                  ['Œuf', '1 mm', 'Blanc nacré, collé dans une fente'],
                  ["Sortie de l'œuf", '1,5 mm', 'Presque transparente, rouge vif après un repas'],
                  ['Jeune, 2e et 3e stades', '2 à 2,5 mm', 'Jaunâtre, plus foncée après un repas'],
                  ['Jeune, 4e et 5e stades', '3 à 4,5 mm', 'Plus brune à chaque mue'],
                  ['Adulte à jeun', '4 à 7 mm', 'Brune et plate, comme un pépin de pomme'],
                  ['Adulte après un repas', 'Un peu plus longue', 'Gonflée, rouge foncé'],
                ],
              },
            },
            "Les tailles des jeunes viennent de l'[EPA](https://www.epa.gov/bedbugs/bed-bugs-appearance-and-life-cycle), l'agence américaine de l'environnement. Pour l'adulte, le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/reconnaitre-les-punaises-de-lit-et-en-prevenir-l-infestation) retient de 4 à 7 mm et Santé Canada va jusqu'à 10 mm. Une bestiole un peu plus grosse qu'un pépin peut donc quand même en être une.",
            "Une jeune punaise à jeun est presque invisible sur un drap pâle. Éclairez les coutures du matelas de côté, avec une lampe de poche, et cherchez aussi des peaux vides de la même forme.",
          ],
        },
        {
          heading: "Huit bestioles qu'on prend pour une punaise de lit",
          blocks: [
            {
              table: {
                caption: 'Le détail à regarder pour chacune',
                head: ['Bestiole', 'Taille', 'Le détail qui la trahit', 'Où on la trouve'],
                rows: [
                  ["Larve d'[anthrène](pest/carpet-beetles)", '3 à 8 mm', 'Couverte de poils, souvent rayée de brun', 'Tapis, garde-robe, lainages'],
                  ['Anthrène adulte', '2,5 à 3 mm', 'Ronde et tachetée, avec des ailes', 'Rebord de fenêtre'],
                  ['[Psoque](pest/booklice)', '1 à 2 mm', 'Tête presque aussi large que le corps', 'Fenêtre humide, livres, papier peint'],
                  ['Jeune [coquerelle germanique](guide/identify-cockroaches)', '3 à 12 mm', 'Longues antennes, corps plus allongé', 'Cuisine, salle de bain'],
                  ['[Puce](pest/fleas)', '1 à 4 mm', 'Saute, corps mince et haut', "Coussin de l'animal, tapis"],
                  ['Tique', '1 à 5 mm à jeun', 'Huit pattes, reste accrochée à la peau', "Sur vous ou sur le chien, après une sortie"],
                  ['Ptine', '2 à 4,5 mm', "Corps bombé et antennes aussi longues que les pattes, comme une mini-araignée", 'Farine, épices, grains entreposés'],
                  ['Punaise de chauve-souris', 'Comme la punaise de lit', "Poils derrière la tête plus longs que la largeur de l'œil", 'Sous un grenier où vivent des chauves-souris'],
                ],
              },
            },
            "Le psoque trompe beaucoup de monde, parce qu'il est plat, pâle et de la taille d'une punaise qui vient de naître. Regardez la tête. Celle de la punaise est nettement plus étroite que son corps, selon [Penn State](https://extension.psu.edu/booklice).",
            "Pour la punaise de chauve-souris, l'œil nu ne suffit pas. Elle a la même taille et la même couleur, et ses poils se voient seulement avec un bon grossissement. Si vous entendez ou voyez des chauves-souris dans l'entretoit, dites-le à la personne qui examine l'insecte.",
          ],
        },
        {
          heading: 'Punaise de lit ou anthrène',
          blocks: [
            "Un petit insecte rond et tacheté au bord d'une fenêtre est probablement un anthrène. S'il déplie ses ailes, ce n'est pas une punaise de lit. L'anthrène ne pique pas. Les poils de sa larve peuvent par contre causer des rougeurs qui passent pour des piqûres.",
            "Vérifiez le lit quand même. Selon l'[Université métropolitaine de Toronto](https://www.torontomu.ca/content/dam/facilities-management-development/service-requests/docs/insects-commonly-mistaken-for-bed-bugs.pdf), les anthrènes mangent aussi les peaux laissées par les punaises de lit. On peut donc trouver les deux dans la même chambre.",
          ],
        },
        {
          heading: 'Coquerelle ou coléoptère',
          blocks: [
            "Regardez le dos. Chez un coléoptère, deux ailes dures se rejoignent en ligne droite au milieu, comme chez une coccinelle. La coquerelle est plate, avec de longues antennes fines et une plaque en forme de bouclier qui cache presque toute la tête.",
            "Les jeunes coquerelles n'ont pas d'ailes, alors ce truc ne marche pas avec elles. Fiez-vous aux antennes et à la pièce où vous l'avez vue. Un petit insecte brun qui file quand vous allumez la cuisine la nuit est plus probablement une coquerelle.",
          ],
        },
        {
          heading: 'Elle ne vole pas et ne saute pas',
          blocks: [
            "La punaise de lit marche, à peu près à la vitesse d'une fourmi. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-quoi-ressemblent-elles.html) précise qu'elle grimpe mal sur le métal et les surfaces polies. Un insecte qui a sauté du tapis est plutôt une puce, capable de monter à 20 cm.",
            "Elle change de logement en se laissant transporter dans un matelas, un meuble usagé, une valise ou un sac. Dans un immeuble, elle passe aussi chez les voisins immédiats.",
          ],
        },
        {
          heading: "Attraper l'insecte et le faire identifier",
          blocks: [
            {
              steps: [
                "Évitez de l'écraser. Il faut voir la tête, les pattes et le dos.",
                'Enfermez-le dans un pot de pilules vide ou un sac Ziploc transparent. Pour un insecte de 1 ou 2 mm, collez-le sur du ruban adhésif transparent.',
                'Comptez les pattes, puis cherchez des ailes, des poils et de longues antennes.',
                "Photographiez-le du dessus, à côté d'une pièce de dix cents (18 mm).",
                "Notez la pièce, l'heure et s'il marchait, sautait ou volait.",
                "Envoyez-nous la photo [par WhatsApp](whatsapp) et gardez l'insecte.",
              ],
            },
            "Une photo floue ne permet pas toujours de trancher. L'inspection est gratuite, et on regarde alors l'insecte et le lit. Si c'est bien une punaise de lit, ne vaporisez rien et commencez par [ces étapes](guide/get-rid-of-bed-bugs). Si c'est une [tique](pest/ticks) qui était accrochée à votre peau, appelez Info-Santé au 811.",
          ],
        },
      ],
      faqs: [
        {
          question: "La punaise de l'érable est-elle une punaise de lit?",
          answer: "Non, malgré le nom. Elle mesure environ 13 mm, elle est noire avec des marques rouges et elle a des ailes. Elle se nourrit de feuilles et de graines d'érable, et on la voit surtout sur les murs ensoleillés à l'automne. Notre page sur la [punaise de l'érable](pest/boxelder-bugs) dit comment la garder dehors.",
        },
        {
          question: "J'ai trouvé une seule punaise de lit. Est-ce une infestation?",
          answer: "Faites comme si c'en était une. La santé publique de Montréal rappelle qu'une seule femelle fécondée suffit. Inspectez le lit au complet, avisez votre propriétaire et posez un intercepteur sous chaque patte du lit.",
        },
        {
          question: 'Que faire si ce sont des punaises de chauve-souris?',
          answer: "Traiter la chambre ne suffira pas tant que les [chauves-souris](guide/bat-in-house) sont là. Elles sont protégées au Québec. Une entreprise spécialisée en faune peut les faire sortir sans les blesser, [de préférence entre octobre et mai](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/quoi-faire-en-presence-de-chauves-souris-dans-un-batiment), puis boucher leurs accès. Ne touchez jamais une chauve-souris à mains nues, à cause de la rage. Les insectes peuvent survivre des mois après leur départ, selon l'Université d'État de l'Iowa, et il faut souvent traiter le grenier.",
        },
        {
          question: 'Une tache rouge quand on écrase un insecte prouve-t-elle que c\'est une punaise de lit?',
          answer: "Non. Une puce ou un moustique qui vient de manger laisse aussi du sang, et une punaise de l'érable écrasée tache en rouge. Gardez ce qu'il reste de l'insecte et cherchez des points noirs dans les coutures du matelas.",
        },
      ],
    },
    en: {
      title: 'What do bed bugs look like? Bugs that look like them',
      description: 'Brown, oval, flat, 4 to 7 mm, no wings. A table to tell a bed bug from a carpet beetle, flea, booklouse, tick, spider beetle or young cockroach.',
      cardText: 'Its size at every stage, and the detail that separates it from eight other bugs.',
      heading: 'What bed bugs look like, and the bugs people mistake for them',
      summary: 'An adult bed bug is brown, oval and flat. It is 4 to 7 mm long, with six legs and no wings. If yours is covered in hair, jumps, flies or has eight legs, it is something else.',
      sections: [
        {
          heading: 'Size and colour, from egg to adult',
          blocks: [
            {
              table: {
                caption: 'A bed bug at every stage',
                head: ['Stage', 'Length', 'What it looks like'],
                rows: [
                  ['Egg', '1 mm', 'Pearly white, glued into a crack'],
                  ['Newly hatched', '1.5 mm', 'Nearly see-through, bright red after a meal'],
                  ['Young, 2nd and 3rd stages', '2 to 2.5 mm', 'Yellowish, darker after a meal'],
                  ['Young, 4th and 5th stages', '3 to 4.5 mm', 'Browner with each moult'],
                  ['Adult, unfed', '4 to 7 mm', 'Brown and flat, like an apple seed'],
                  ['Adult, after a meal', 'A little longer', 'Swollen, dark red'],
                ],
              },
            },
            'The sizes for young bed bugs come from the [US Environmental Protection Agency](https://www.epa.gov/bedbugs/bed-bugs-appearance-and-life-cycle) (EPA). For adults, the [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/recognising-bed-bugs-and-preventing-infestation) says 4 to 7 mm and Health Canada goes up to 10 mm, so do not rule out a bug because it is slightly bigger than an apple seed.',
            'A young one that has not fed is close to invisible on a pale sheet. Hold a flashlight at a low angle along the mattress seams, and look for empty skins of the same shape too.',
          ],
        },
        {
          heading: 'Eight bugs that look like bed bugs',
          blocks: [
            {
              table: {
                caption: 'The one detail to check on each',
                head: ['Bug', 'Size', 'What gives it away', 'Where you find it'],
                rows: [
                  ['[Carpet beetle](pest/carpet-beetles) larva', '3 to 8 mm', 'Covered in hair, often with brown stripes', 'Rugs, closets, wool'],
                  ['Adult carpet beetle', '2.5 to 3 mm', 'Round and speckled, with wings', 'Windowsills'],
                  ['[Booklouse](pest/booklice)', '1 to 2 mm', 'Head almost as wide as its body', 'Damp windows, books, wallpaper'],
                  ['Young [German cockroach](guide/identify-cockroaches)', '3 to 12 mm', 'Long antennae, longer body', 'Kitchen, bathroom'],
                  ['[Flea](pest/fleas)', '1 to 4 mm', 'Jumps, and its body is thin and tall', "The pet's bed, carpets"],
                  ['Tick', '1 to 5 mm unfed', 'Eight legs, stays attached to the skin', 'On you or the dog, after time outdoors'],
                  ['Spider beetle', '2 to 4.5 mm', 'Rounded body and antennae as long as its legs, like a tiny spider', 'Flour, spices, stored grain'],
                  ['Bat bug', 'Same as a bed bug', 'Hairs behind the head longer than the eye is wide', 'Below an attic where bats live'],
                ],
              },
            },
            'Booklice fool a lot of people because they are flat, pale and the size of a newly hatched bed bug. Check the head. A bed bug has one that is clearly narrower than its body, according to [Penn State](https://extension.psu.edu/booklice).',
            'You cannot pick out a bat bug with the naked eye. It is the same size and colour, and the hairs only show under good magnification. If you hear or see bats in the attic, tell whoever is looking at the insect.',
          ],
        },
        {
          heading: 'Bed bug or carpet beetle',
          blocks: [
            'A small, round, speckled insect on a windowsill is probably a carpet beetle. If it opens its wings, it is not a bed bug. Carpet beetles do not bite. The hairs on their larvae can still cause a rash that people take for bites.',
            'Check the bed anyway. According to [Toronto Metropolitan University](https://www.torontomu.ca/content/dam/facilities-management-development/service-requests/docs/insects-commonly-mistaken-for-bed-bugs.pdf), carpet beetles also eat the skins that bed bugs shed, so the two can turn up in the same bedroom.',
          ],
        },
        {
          heading: 'Roach or beetle',
          blocks: [
            'Look at its back. A beetle has two hard wing covers that meet in a straight line down the middle, the way a ladybug does. A cockroach is flat, with long thin antennae and a shield-shaped plate that hides most of its head.',
            'Young cockroaches have no wings, so that check will not work on them. Go by the antennae and the room you saw it in. A small brown insect that runs when you turn on the kitchen light at night is more likely a roach.',
          ],
        },
        {
          heading: 'Bed bugs cannot fly or jump',
          blocks: [
            'They walk, at about the speed of an ant. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-what-are-they.html) adds that they have trouble climbing metal and polished surfaces. If something jumped off the carpet, think of a flea, which can reach 20 cm.',
            'Bed bugs get to a new home by riding in a mattress, used furniture, a suitcase or a bag. In an apartment building they also spread to the units right next to yours.',
          ],
        },
        {
          heading: 'Catch it and get it identified',
          blocks: [
            {
              steps: [
                'Try not to crush it. The head, legs and back all need to be visible.',
                'Close it in an empty pill bottle or a clear Ziploc bag. If it is only 1 or 2 mm long, stick it to clear tape.',
                'Count the legs, then look for wings, hair and long antennae.',
                'Take a photo from above, next to a dime (18 mm).',
                'Write down the room, the time and whether it was walking, jumping or flying.',
                'Send us the photo [on WhatsApp](whatsapp) and keep the bug.',
              ],
            },
            'A blurry photo will not always settle it. Our inspection is free, and we look at both the bug and the bed. If it is a bed bug, do not spray anything and start with [these steps](guide/get-rid-of-bed-bugs). If it is a [tick](pest/ticks) that was attached to your skin, call Info-Santé at 811.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Is a boxelder bug a kind of bed bug?',
          answer: 'No. A boxelder bug is about 13 mm long, black with red markings, and it has wings. It feeds on maple leaves and seeds, and you mostly see it on sunny walls in the fall. Our [boxelder bug](pest/boxelder-bugs) page covers how to keep it outside.',
        },
        {
          question: 'I found one bed bug. Is that an infestation?',
          answer: 'Act as if it is. Montreal public health points out that a single mated female is enough to start one. Inspect the whole bed, tell your landlord and put an interceptor under each leg of the bed.',
        },
        {
          question: 'What do I do about bat bugs?',
          answer: 'Treating the bedroom will not be enough while the [bats](guide/bat-in-house) are still there. Bats are protected in Quebec. A wildlife company can get them out unharmed, [ideally between October and May](https://www.quebec.ca/en/agriculture-environnement-et-ressources-naturelles/biodiversite/wildlife/living-with-wildlife/what-to-do-when-bats-are-found-in-a-building), then seal the way in. Do not touch a bat with bare hands, because of rabies. Iowa State University says the bugs can survive for months after the bats leave, and the attic often needs treatment too.',
        },
        {
          question: 'If I crush a bug and it leaves blood, is it a bed bug?',
          answer: 'Not necessarily. A flea or a mosquito that has just fed also leaves blood, and a crushed boxelder bug makes a red stain. Keep what is left of the insect and look for black dots in the mattress seams.',
        },
      ],
    },
  },
};

export default bedBugLookAlikes;
