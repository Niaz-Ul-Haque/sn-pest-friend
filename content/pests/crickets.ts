import type { Pest } from '../types';

const crickets: Pest = {
  updated: '2026-12-24',
  related: ['pest/centipedes', 'pest/woodlice', 'pest/clothes-moths', 'guide/pest-calendar'],
  sources: [
    { label: 'Agriculture Canada, The Insects and Arachnids of Canada, partie 14, Vickery et Kevan (1985, PDF de 53 Mo)', url: 'https://orthsoc.org/sina/literature/vickerykevan1985.pdf' },
    { label: 'University of Maryland Extension, crickets', url: 'https://extension.umd.edu/resource/crickets' },
    { label: 'University of Missouri Extension, crickets', url: 'https://extension.missouri.edu/publications/g7366' },
    { label: 'Washington State University, crickets', url: 'https://pestsense.cahnrs.wsu.edu/fact-sheet/crickets/' },
    { label: 'University of Florida, house cricket (PDF)', url: 'https://edis.ifas.ufl.edu/publication/IN220/pdf' },
    { label: 'University of Arizona, crickets (PDF)', url: 'https://extension.arizona.edu/sites/extension.arizona.edu/files/attachment/Crickets.pdf' },
  ],
  text: {
    fr: {
      title: "Grillon dans la maison : le trouver et s'en débarrasser",
      description: "Un grillon chante dans la maison ou au sous-sol? Comment le trouver le soir, quel piège poser, ce qu'il peut abîmer et quand un exterminateur est utile.",
      heading: 'Grillons dans la maison et au sous-sol',
      summary: "Le grillon qui chante chez vous est un mâle, probablement entré seul par une porte. Il ne mord pas. Suivez le son le soir, puis laissez des pièges collants dans la pièce. Si le bruit est un bip régulier, jour et nuit, vérifiez d'abord la pile du détecteur de fumée.",
      imageCaption: 'Seuls les mâles chantent, en frottant leurs ailes.',
      facts: [
        { label: 'Taille', value: 'Environ 1,5 à 2,5 cm' },
        { label: 'Danger', value: 'Ne mord pas' },
        { label: 'Chante', value: 'Le mâle, surtout la nuit' },
        { label: 'Entre', value: "Surtout à l'automne" },
      ],
      signs: [
        {
          title: 'Un chant qui revient chaque soir',
          text: "Il vient d'une seule pièce, souvent d'un coin chaud et sombre. Plus il fait chaud, plus le rythme est rapide.",
        },
        {
          title: 'Un gros insecte noir près de la porte',
          text: "Le grillon d'automne est noir et luisant. La lumière l'attire vers la maison, et on le trouve surtout aux étages du bas.",
        },
        {
          title: 'Une bête bossue au sous-sol',
          text: "Longues pattes, antennes très longues, aucune aile et aucun son. C'est un grillon des caves, et il signale un endroit humide.",
        },
        {
          title: 'Un vêtement grignoté dans la pile de lavage',
          text: "Les grillons préfèrent le tissu taché de sueur ou de nourriture. Avec un ou deux insectes, vous ne remarquerez sans doute rien.",
        },
      ],
      actNow: [
        "Changez la pile des détecteurs de fumée et de monoxyde de carbone si le son est parfaitement régulier. Une pile faible imite bien un grillon.",
        "Le soir, éteignez la télé et la hotte. Avancez de quelques pas, arrêtez-vous et écoutez encore.",
        "Regardez d'abord derrière le frigo, autour du chauffe-eau, sous l'évier et dans la salle de lavage.",
        "Posez des pièges collants le long du mur, là où le son est le plus fort et hors de portée des animaux. Laissez-les plusieurs nuits.",
        "Si vous le voyez, couvrez-le d'un verre, glissez un carton dessous et mettez-le dehors. L'aspirateur fonctionne aussi.",
      ],
      treatment: [
        "Un grillon ou deux ne valent pas une visite d'exterminateur. L'[Université du Missouri](https://extension.missouri.edu/publications/g7366) écrit que vaporiser l'air ou de grandes surfaces donne peu de résultats. Un piège collant bien placé coûte moins cher.",
        "Appelez-nous si vous voyez des grillons bruns de plusieurs tailles en plein hiver, parce qu'ils se reproduisent peut-être dans le bâtiment. Appelez aussi s'il y en a des dizaines au sous-sol, ou si vous avez un commerce et ne trouvez pas d'où ils sortent. On identifie l'espèce, on cherche les accès et les coins chauds ou humides, puis on traite les fentes au besoin avec un produit homologué par Santé Canada. Les gens et les animaux sortent pendant l'application.",
        "Dehors, la Ville de Montréal limite l'usage commercial des pesticides à une [liste de cas](https://montreal.ca/obtenir-un-permis-commercial-pour-lutilisation-de-pesticides), et les grillons n'y sont pas. Il reste les biopesticides et quelques produits permis en tout temps. On commence donc par les accès et l'éclairage.",
        "Le prix pour des grillons se donne par téléphone. Avant la visite, gardez un insecte dans un pot et notez les pièces où vous entendez le chant.",
      ],
      identification: [
        "Trois sortes de grillons entrent dans les maisons d'ici. La couleur et les ailes suffisent pour les distinguer. La dernière colonne du tableau dit à quoi vous attendre avec chacune.",
        {
          table: {
            caption: "Grillon domestique, grillon d'automne ou grillon des caves",
            head: ['Grillon', 'Taille', 'Apparence', 'Chante', 'Ce que ça veut dire'],
            rows: [
              ['Grillon domestique', '14 à 20 mm', 'Brun jaunâtre, barres foncées sur la tête', 'Oui', "Peut vivre et se reproduire à l'intérieur toute l'année"],
              ["Grillon d'automne", '15 à 24 mm', 'Noir, trapu', 'Oui', "Entré par accident, ne se reproduit pas à l'intérieur"],
              ['Grillon des caves', '13 à 33 mm', 'Brun, bossu, sans ailes', 'Non', 'Sous-sol humide, où il peut se reproduire'],
            ],
          },
        },
        "Le grillon des caves a l'air d'une grosse araignée quand on l'aperçoit dans le noir. Comptez les pattes : il en a six, dont deux très grandes à l'arrière. Une [araignée](pest/spiders) en a huit et ne saute pas comme lui.",
      ],
      lifecycle: [
        { title: "Grillon d'automne", text: "Ses œufs passent l'hiver dans le sol et éclosent en mai ou en juin. Les adultes chantent de la fin de juillet jusqu'aux gels." },
        { title: 'Grillon domestique', text: "Il lui faut de deux à trois mois pour boucler son cycle entre 27 et 32 °C. Un local chaud lui convient en toute saison." },
        { title: 'Hiver québécois', text: "En 1985, un ouvrage d'Agriculture Canada signalait des colonies de grillons domestiques dehors, près de bâtiments du Québec. On n'en connaissait aucune qui ait survécu à l'hiver." },
        { title: 'Grillon des caves', text: "Dans la nature, il vit sous les pierres et les billots des boisés. Dans un sous-sol, on en trouve presque en tout temps." },
      ],
      hidingPlaces: [
        'Derrière le frigo et la cuisinière',
        'Autour du chauffe-eau et de la fournaise',
        'Dans la salle de lavage, sous les vêtements au sol',
        'Près des fenêtres et des margelles du sous-sol',
        'Dans un vide sanitaire ou une chambre froide humide',
        "Sous le bois de chauffage et les pierres contre le mur, à l'extérieur",
      ],
      health: [
        "Aucun grillon ne mord ni ne transmet de maladie, selon l'[Université de l'Arizona](https://extension.arizona.edu/sites/extension.arizona.edu/files/attachment/Crickets.pdf). Le vrai désagrément est le bruit la nuit.",
        "Ramassez les morts. En grand nombre, ils sentent mauvais et attirent des fourmis et des coléoptères qui s'en nourrissent.",
      ],
      prevention: [
        { title: 'Changez la lumière de la porte', text: "Une ampoule jaune attire moins les grillons d'automne et les grillons domestiques. Fermez aussi les rideaux le soir." },
        { title: 'Ajustez les portes', text: "Remplacez le coupe-froid usé et le seuil qui laisse passer le jour." },
        { title: 'Bouchez autour des tuyaux', text: "Scellez le tour des fenêtres du sous-sol, de la sortie de sécheuse et des entrées de fils." },
        { title: 'Asséchez pour les grillons des caves', text: "Réparez les fuites et partez un déshumidificateur. Les [scutigères](pest/centipedes) et les [cloportes](pest/woodlice) aiment les mêmes sous-sols." },
        { title: 'Rangez le linge propre', text: "Lavez les vêtements avant de les entreposer et fermez bien la boîte." },
      ],
      extraSections: [
        {
          heading: 'Grillons échappés de la boîte du reptile',
          blocks: [
            "Les grillons vendus pour nourrir un gecko ou un pogona sont souvent des grillons domestiques, la seule espèce du tableau qui se plaît dans un logement chauffé. S'il s'en échappe quelques-uns, posez tout de suite des pièges collants autour du terrarium et le long des plinthes, loin de l'animal.",
            "La femelle pond dans une matière humide comme le sable ou la tourbe. Videz donc souvent la boîte de transport et ne laissez pas de substrat mouillé à côté. Si vous nous appelez, dites-nous qu'il y a un reptile, car il devra sortir lui aussi pendant un traitement.",
          ],
        },
        {
          heading: 'Ce que les grillons abîment pour vrai',
          blocks: [
            "Ils peuvent gruger la laine, la soie, le coton, le lin et la fourrure. L'Université du Maryland précise que les dégâts passent inaperçus tant qu'il n'y a pas des dizaines de grillons dans la maison.",
            "De petits trous dans un chandail de laine rangé depuis des mois font plutôt penser aux [mites de vêtements](pest/clothes-moths). Vérifiez les tiroirs avant d'accuser le grillon.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Combien de temps un grillon vit-il dans la maison?',
          answer: "Ça dépend de l'espèce. Les adultes du grillon d'automne disparaissent avec les gels dehors et ne se reproduisent pas à l'intérieur. Le grillon domestique peut se maintenir toute l'année dans un endroit chaud.",
        },
        {
          question: 'Faut-il tuer un grillon noir trouvé dans la maison?',
          answer: "Vous pouvez le remettre dehors. Un ouvrage d'Agriculture Canada juge le grillon d'automne probablement plus utile que nuisible. Il mange entre autres des œufs de criquets.",
        },
        {
          question: 'Pourquoi y a-t-il des sauterelles bossues dans mon sous-sol?',
          answer: "Ce sont des grillons des caves. Ils cherchent un endroit frais, sombre et humide, surtout à l'automne. Ils causent rarement des dommages. Asséchez, bouchez les fentes et soulevez les boîtes posées par terre.",
        },
        {
          question: 'Combien coûte un exterminateur pour des grillons?',
          answer: "On n'affiche pas de prix pour les grillons. Appelez au 514 582-4400 ou envoyez une photo, et on vous dira si des pièges suffisent. L'inspection est gratuite.",
        },
      ],
    },
    en: {
      title: 'Cricket in the house or basement: how to get rid of it',
      description: 'A cricket is chirping in your house or basement. How to find it at night, which trap to use, what crickets can damage and when an exterminator is useful.',
      heading: 'Crickets in the house and basement',
      summary: 'The cricket chirping in your home is a male that probably wandered in through a door. It does not bite. Follow the sound in the evening, then leave sticky traps in that room. If the noise is an even beep, day and night, check the smoke alarm battery first.',
      imageCaption: 'Only male crickets sing, by rubbing their wings together.',
      facts: [
        { label: 'Size', value: 'About 1.5 to 2.5 cm' },
        { label: 'Danger', value: 'Does not bite' },
        { label: 'Sings', value: 'The male, mostly at night' },
        { label: 'Comes in', value: 'Mostly in fall' },
      ],
      signs: [
        {
          title: 'Chirping that returns every evening',
          text: 'It comes from one room, often from a warm, dark corner. The warmer it is, the faster the chirps.',
        },
        {
          title: 'A big black insect near the door',
          text: 'The fall field cricket is shiny and black. Light draws it to the house, and it usually turns up on the lower floors.',
        },
        {
          title: 'A humpbacked creature in the basement',
          text: 'Long legs, very long antennae, no wings and no sound. That is a camel cricket, and it points to a damp spot.',
        },
        {
          title: 'Something chewed in the laundry pile',
          text: 'Crickets go for fabric stained with sweat or food. With only one or two around, you will probably never notice.',
        },
      ],
      actNow: [
        'Change the batteries in your smoke and carbon monoxide alarms if the sound is perfectly regular. A weak battery does a good cricket impression.',
        'In the evening, turn off the TV and the range hood. Take a few steps, stop and listen again.',
        'Check behind the fridge, around the water heater, under the sink and in the laundry room first.',
        'Set sticky traps along the wall where the sound is loudest, out of reach of pets. Leave them for several nights.',
        'If you see it, cover it with a glass, slide a piece of cardboard underneath and take it outside. A vacuum works too.',
      ],
      treatment: [
        'One or two crickets are not worth an exterminator visit. The [University of Missouri](https://extension.missouri.edu/publications/g7366) says spraying the air or large surfaces is mostly ineffective. A sticky trap in the right place costs less.',
        'Call us if you see brown crickets of different sizes in the middle of winter, because they may be breeding in the building. The same goes for a basement with dozens of them, or a business that cannot find where they come from. We identify the species, look for entry points and for warm or damp corners, then treat the cracks if needed with a product registered by Health Canada. People and pets leave during the application.',
        'Outdoors, the City of Montreal limits commercial pesticide use to a [list of cases](https://montreal.ca/en/get-commercial-permit-pesticide-use), and crickets are not on it. That leaves biopesticides and a few products allowed at any time, so we start with entry points and lighting.',
        'We give the price for crickets by phone. Before the visit, keep one in a jar and note the rooms where you hear it.',
      ],
      identification: [
        'Three kinds of crickets come into homes here. Colour and wings are enough to tell them apart. The last column of the table says what to expect from each one.',
        {
          table: {
            caption: 'House cricket, fall field cricket or camel cricket',
            head: ['Cricket', 'Size', 'Looks like', 'Sings', 'What it means'],
            rows: [
              ['House cricket', '14 to 20 mm', 'Yellowish brown, dark bars on the head', 'Yes', 'Can live and breed indoors all year'],
              ['Fall field cricket', '15 to 24 mm', 'Black, stocky', 'Yes', 'Came in by accident, does not breed indoors'],
              ['Camel cricket (cave cricket)', '13 to 33 mm', 'Brown, humpbacked, no wings', 'No', 'Damp basement, where it may breed'],
            ],
          },
        },
        'In the dark, a camel cricket can pass for a large spider. Count the legs: it has six, and the back two are very big. A [spider](pest/spiders) has eight and does not leap the way a cricket does.',
      ],
      lifecycle: [
        { title: 'Fall field cricket', text: 'Its eggs spend the winter in the soil and hatch in May or June. Adults sing from late July until the frosts.' },
        { title: 'House cricket', text: 'It takes two to three months to complete its life cycle at 27 to 32 °C. A warm room suits it in any season.' },
        { title: 'Quebec winters', text: 'In 1985, an Agriculture Canada handbook reported house cricket colonies living outdoors near buildings in Quebec. None was known to have survived the winter.' },
        { title: 'Camel cricket', text: 'In nature it lives under stones and logs in the woods. In basements it can be found at almost any time of year.' },
      ],
      hidingPlaces: [
        'Behind the fridge and stove',
        'Around the water heater and furnace',
        'In the laundry room, under clothes on the floor',
        'Near basement windows and window wells',
        'In a damp crawl space or cold room',
        'Outside, under firewood and stones against the wall',
      ],
      health: [
        'No cricket bites or carries disease, according to the [University of Arizona](https://extension.arizona.edu/sites/extension.arizona.edu/files/attachment/Crickets.pdf). The real annoyance is the noise at night.',
        'Pick up the dead ones. In large numbers they smell bad, and they attract ants and beetles that feed on them.',
      ],
      prevention: [
        { title: 'Change the light by the door', text: 'Yellow bulbs attract fewer field and house crickets. Close the curtains in the evening too.' },
        { title: 'Adjust your doors', text: 'Replace worn weather stripping and any threshold that lets daylight through.' },
        { title: 'Seal around pipes', text: 'Caulk around basement windows, the dryer vent and the places where wires come in.' },
        { title: 'Dry out for camel crickets', text: 'Repair leaks and run a dehumidifier. [House centipedes](pest/centipedes) and [woodlice](pest/woodlice) like the same basements.' },
        { title: 'Store clean clothes', text: 'Wash clothes before you put them away and close the box tightly.' },
      ],
      extraSections: [
        {
          heading: "Crickets that escaped from your reptile's box",
          blocks: [
            'The crickets sold to feed a gecko or bearded dragon are often house crickets, the one species in the table that thrives in a heated home. If a few get away, set sticky traps right away around the terrarium and along the baseboards, well away from the animal.',
            'Females lay their eggs in something damp, such as sand or peat moss. Empty the carrying box often and do not leave wet substrate beside it. If you call us, mention the reptile, because it will have to leave during a treatment too.',
          ],
        },
        {
          heading: 'What crickets really damage',
          blocks: [
            'They can chew wool, silk, cotton, linen and fur. The University of Maryland says the damage goes unnoticed unless there are dozens of crickets in the home.',
            'Small holes in a wool sweater that has been put away for months are more typical of [clothes moths](pest/clothes-moths). Check the drawers before you blame the cricket.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How long will a cricket live in my house?',
          answer: 'That depends on the species. Adult field crickets die off with the frosts outside and do not breed indoors. House crickets can keep going all year in a warm place.',
        },
        {
          question: 'Should I kill a black cricket I find indoors?',
          answer: 'You can put it back outside. An Agriculture Canada handbook considers the fall field cricket probably more useful than harmful. Among other things, it eats grasshopper eggs.',
        },
        {
          question: 'Why are there humpbacked crickets in my basement?',
          answer: 'Those are camel crickets. They look for somewhere cool, dark and damp, especially in fall. They seldom damage anything. Dry the room, seal the cracks and lift boxes off the floor.',
        },
        {
          question: 'How much does an exterminator charge for crickets?',
          answer: 'We do not post a price for crickets. Call 514 582-4400 or send a photo, and we will tell you if traps are enough. The inspection is free.',
        },
      ],
    },
  },
};

export default crickets;
