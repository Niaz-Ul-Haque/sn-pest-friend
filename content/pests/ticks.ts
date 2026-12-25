import type { Pest } from '../types';

const ticks: Pest = {
  updated: '2026-12-25',
  related: ['pest/fleas', 'pest/mosquitoes', 'pest/bed-bugs', 'guide/pest-calendar'],
  sources: [
    { label: 'Direction régionale de santé publique de Montréal, maladie de Lyme en 2025', url: 'https://santepubliquemontreal.ca/publications/maladie-de-lyme-chez-les-montrealais-portrait-de-lannee-2025' },
    { label: "Gouvernement du Québec, retrait d'une tique", url: 'https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/retrait-dune-tique-en-cas-de-piqure' },
    { label: 'Gouvernement du Québec, Lyme disease', url: 'https://www.quebec.ca/en/health/health-issues/a-z/lyme-disease/about' },
    { label: 'Gouvernement du Québec, mosquito and tick bites', url: 'https://www.quebec.ca/en/health/advice-and-prevention/health-and-environment/protecting-yourself-from-mosquito-and-tick-bites' },
    { label: 'Health Canada, blacklegged ticks', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/blacklegged-deer-ticks.html' },
    { label: 'Public Health Agency of Canada, permethrin-treated clothing', url: 'https://www.canada.ca/en/public-health/services/publications/diseases-conditions/permethrin-treated-clothing.html' },
    { label: 'Agence de la santé publique du Canada, les tiques', url: 'https://www.canada.ca/fr/sante-publique/services/maladies/tiques-maladies-transmises/tiques.html' },
  ],
  text: {
    fr: {
      title: 'Tiques à Montréal : quoi faire après une piqûre',
      description: "Toute l'île de Montréal est à risque pour la maladie de Lyme depuis 2024. Comment retirer une tique, quand appeler le 811 et quoi faire dans votre cour.",
      heading: 'Tiques à Montréal : les reconnaître et les retirer',
      summary: "[Retirez la tique](guide/remove-tick) tout de suite avec une pince fine, gardez-la, puis appelez Info-Santé 811. La tique à pattes noires peut transmettre la maladie de Lyme, et toute l'île de Montréal est une zone à risque depuis 2024. Le risque est très faible si elle est restée accrochée moins de 24 heures.",
      imageCaption: "Avant de se nourrir, une tique mesure de 1 à 5 mm. On la prend facilement pour un grain de beauté.",
      facts: [
        { label: 'Taille avant un repas', value: "1 à 5 mm, selon l'espèce et le stade" },
        { label: 'Active', value: 'Dès 4 °C, sans neige au sol' },
        { label: 'Lyme à Montréal', value: '161 cas déclarés en 2025' },
        { label: 'Après une piqûre', value: 'Info-Santé 811' },
      ],
      signs: [
        { title: 'Un petit point foncé accroché à la peau', text: "Regardez d'abord l'aine, le nombril, les aisselles, l'arrière des genoux, le tour des oreilles et le cuir chevelu." },
        { title: "Une boule grise sur l'animal", text: "Gorgée de sang, une femelle devient grisâtre et peut atteindre 1 cm. Passez vos doigts autour des yeux et des oreilles, sous le collier et entre les orteils." },
        { title: "Une rougeur qui s'agrandit", text: 'Celle de la maladie de Lyme dépasse 5 cm et dure plus de 48 heures. Le plus souvent, elle ne fait pas mal et ne démange pas. Appelez le 811.' },
        { title: 'Une tique sur un vêtement ou un sac', text: "Les tiques ne sautent pas et ne tombent pas des arbres. Elles s'agrippent quand vous frôlez des herbes ou des feuilles." },
      ],
      actNow: [
        "Saisissez la tique avec un tire-tique ou une pince à sourcils, le plus près possible de la peau. N'utilisez pas vos doigts et ne pressez pas son abdomen.",
        "Tirez doucement et sans arrêter, sans tourner. Si la tête reste dans la peau et ne vient pas avec la pince, n'insistez pas et laissez la peau guérir.",
        "Lavez la peau et vos mains à l'eau et au savon.",
        "Mettez la tique au réfrigérateur dans un contenant fermé, comme un flacon à pilules vide. Notez la date, le lieu et l'endroit du corps.",
        "Appelez Info-Santé 811 ou parlez vite à un pharmacien. Selon la situation, vous pourriez recevoir un antibiotique préventif.",
      ],
      treatmentHeading: "Ce qu'on peut faire pour vous",
      treatment: [
        "On ne vend pas d'arrosage contre les tiques. La Ville de Montréal restreint l'usage des pesticides à l'extérieur, et aucun des gestes que Québec recommande autour de la maison n'en demande. Ils sont plus bas, dans la section sur la cour.",
        "On peut par contre regarder une photo. Envoyez-la [par WhatsApp](whatsapp) et on vous dira si la bestiole ressemble à une tique, à une [punaise de lit](pest/bed-bugs) ou à autre chose. Pour savoir de quelle espèce de tique il s'agit, utilisez [eTick](https://www.etick.ca/), un service public de l'Université Bishop's qui répond à partir de photos. N'attendez pas la réponse pour appeler le 811.",
        "Si vous trouvez souvent de petites bestioles dans la maison sans savoir ce que c'est, appelez-nous au 514 582-4400. On vous dira si une visite vaut la peine, et l'inspection est gratuite.",
      ],
      identification: [
        "Une tique adulte a huit pattes, comme une araignée. Il en existe une douzaine d'espèces au Québec. Une seule y transmet la maladie de Lyme : Ixodes scapularis, qu'on appelle tique à pattes noires ou tique du chevreuil.",
        "La tique étoilée d'Amérique, dont la femelle adulte porte un point blanc sur le dos, [a été trouvée dans le sud du Québec](https://www.canada.ca/fr/sante-publique/services/maladies/tiques-maladies-transmises/tiques.html), mais [aucune population établie](https://www.inspq.qc.ca/guide-d-identification-des-tiques-du-quebec/amblyomma-americanum-ou-tique-etoilee-d-amerique) n'y est connue. Selon l'Agence de la santé publique du Canada, sa piqûre peut causer chez certaines personnes une allergie à la viande rouge.",
        {
          table: {
            caption: 'Tique à pattes noires, tique du chien et punaise de lit',
            head: ['Indice', 'Tique à pattes noires', 'Tique du chien', 'Punaise de lit'],
            rows: [
              ['Taille avant un repas', 'Femelle adulte : environ 3 mm', 'Femelle adulte : environ 5 mm', '4 à 7 mm'],
              ['Dos', 'Brun rougeâtre foncé, sans motif', 'Motif beige bien visible', 'Brun, ovale et plat'],
              ['Pattes', '8', '8', '6'],
              ['Comportement', 'Reste accrochée à la peau', 'Reste accrochée à la peau', 'Pique la nuit, puis retourne se cacher'],
              ['Maladie de Lyme au Québec', 'Oui, si elle est infectée', 'Non', 'Non'],
            ],
          },
        },
        "Une tique qui a mangé change d'allure. Elle pâlit, s'arrondit, puis tourne au gris brun. La taille et la couleur du tableau valent donc seulement pour une tique à jeun.",
      ],
      lifecycle: [
        { title: 'Larve', text: "C'est le plus petit stade. Elle doit se nourrir de sang avant de passer au suivant, comme la nymphe après elle." },
        { title: 'Nymphe', text: "Grosse comme une graine de pavot, elle est surtout active au printemps et en été. Elle passe souvent inaperçue et reste donc accrochée plus longtemps." },
        { title: 'Adulte', text: "De la taille d'une graine de sésame, elle est plus facile à voir. L'automne est sa saison." },
        { title: 'En hiver', text: "Une tique bouge dès qu'il fait 4 °C. Elle ne peut pas traverser la neige au sol, mais un redoux de décembre sur un terrain dégagé lui suffit." },
      ],
      hidingPlaces: [
        'Les herbes hautes au bord des sentiers',
        'Les tas de feuilles mortes',
        'Les boisés et leurs broussailles',
        'Les jardins et les aménagements paysagers',
        'Le tour du cabanon et des cordes de bois, où passent des rongeurs',
      ],
      health: [
        "Après une piqûre, le risque d'avoir la maladie de Lyme est très faible si la tique est restée moins de 24 heures. Il augmente ensuite.",
        "De 60 à 80 % des personnes infectées ont une rougeur sur la peau. De la fatigue, de la fièvre et des douleurs musculaires peuvent s'ajouter. Appelez le 811 ou voyez un médecin si la rougeur atteint 5 cm, si elle dure plus de 48 heures ou si d'autres symptômes apparaissent dans les jours, les semaines ou les mois qui suivent. La maladie se traite avec des antibiotiques, et la plupart des gens guérissent vite et complètement.",
        "La même tique peut aussi transmettre l'anaplasmose et, plus rarement, la babésiose. L'anaplasmose donne de la fièvre, des maux de tête et des douleurs musculaires de 5 à 21 jours après la piqûre. Parlez de la piqûre à la personne qui vous soigne.",
      ],
      prevention: [
        { title: 'Couvrez vos jambes', text: "Pantalon long et clair, bas de pantalon dans les chaussettes, souliers fermés. Une tique se voit mieux sur un tissu pâle." },
        { title: 'DEET ou icaridine', text: "Ce sont les deux ingrédients que Québec conseille contre les tiques. L'eucalyptus citron et l'huile de soya ne conviennent pas contre les tiques." },
        { title: 'Marchez au milieu du sentier', text: "Les tiques attendent dans les herbes, sur les côtés. Le conseil vaut aussi pour le chien." },
        { title: 'Douche dans les deux heures', text: "Elle décroche les tiques qui ne sont pas encore fixées et vous donne l'occasion d'examiner votre peau. Faites pareil avec les enfants à l'heure du bain." },
        { title: 'Vêtements à la sécheuse', text: "Dix minutes à température élevée suffisent. Si le linge est trop sale, lavez-le d'abord à l'eau chaude, puis séchez-le à température élevée au moins 60 minutes." },
        { title: "Brossez l'animal", text: "Examinez-le dans les deux heures qui suivent la promenade et demandez au vétérinaire un produit contre les tiques. Le même rendez-vous peut régler les [puces](pest/fleas)." },
      ],
      extraSections: [
        {
          heading: 'La maladie de Lyme à Montréal, en chiffres',
          blocks: [
            "La santé publique a enregistré 161 cas chez les Montréalais en 2025, le nombre le plus élevé depuis le début de la surveillance en 2003. Dans 61 cas, l'infection a probablement eu lieu à Montréal même, et 24 de ces 61 personnes avaient jardiné ou entretenu leur terrain.",
            "Seulement 14 % des personnes malades avaient vu une tique sur leur peau. Une rougeur qui s'agrandit justifie donc un appel au 811 même si vous n'avez rien trouvé.",
          ],
        },
        {
          heading: 'Votre cour, et ce que la Ville fait',
          blocks: [
            "Québec recommande quelques travaux pour réduire le nombre de tiques autour de la maison :",
            {
              list: [
                "Tondez souvent et coupez les herbes hautes et les broussailles.",
                "Ramassez les feuilles mortes, surtout près du cabanon, du bois de chauffage et des jeux des enfants.",
                "Si votre terrain touche à un boisé, séparez-les par une bande de copeaux ou de gravier d'au moins trois mètres.",
                "Placez les jeux au soleil, loin des arbres.",
                "Empilez le bois au sec et débarrassez-vous des vieux meubles de jardin. Vous éloignerez aussi les [rongeurs](pest/mice), souvent porteurs de tiques.",
              ],
            },
            "La Ville de Montréal n'intervient pas sur les terrains privés. Pour un parc, une ruelle ou un autre lieu public, [communiquez avec le 311](https://montreal.ca/signaler-la-presence-dinsectes-nuisibles).",
          ],
        },
      ],
      faqs: [
        {
          question: "Est-ce qu'il y a des tiques à Montréal?",
          answer: "Oui. Depuis 2024, la santé publique considère toute l'île comme une zone endémique pour la maladie de Lyme. Les tiques vivent dans les boisés et les herbes hautes, et aussi dans les jardins.",
        },
        {
          question: 'Combien de temps une tique doit-elle rester accrochée pour transmettre la maladie de Lyme?',
          answer: "À moins de 24 heures, le risque est très faible, même dans un secteur touché. Plus elle reste longtemps, plus il augmente. Comme on ignore souvent à quelle heure elle s'est accrochée, retirez-la tout de suite et appelez le 811.",
        },
        {
          question: 'Peut-on vaporiser de la perméthrine sur ses vêtements au Canada?',
          answer: "Non. Aucun liquide ni vaporisateur à la perméthrine n'est approuvé au Canada pour traiter soi-même ses vêtements. On peut acheter des vêtements traités par le fabricant, réservés aux plus de 16 ans, avec un numéro d'homologation sur l'étiquette. Ajoutez un chasse-moustiques sur la peau découverte.",
        },
        {
          question: 'Peut-on avoir une infestation de tiques dans la maison?',
          answer: "Pas avec la tique à pattes noires, qui vit dehors, dans les endroits humides. Celle que vous trouvez à l'intérieur est arrivée sur un animal, un vêtement ou un sac. Enlevez-la, vérifiez tout le monde et passez les vêtements à la sécheuse. Si vous voyez plusieurs petits insectes bruns près du lit, pensez plutôt aux punaises de lit.",
        },
        {
          question: 'Faut-il faire analyser la tique?',
          answer: "Le résultat ne sert ni à diagnostiquer la maladie ni à décider d'un antibiotique, selon la santé publique de Montréal. Il aide à suivre la progression des tiques. Gardez-la quand même : on pourrait vous la demander à la clinique.",
        },
      ],
    },
    en: {
      title: 'Ticks in Montreal: what to do after a bite',
      description: 'The whole island of Montreal has been a Lyme disease risk zone since 2024. How to remove a tick, when to call 811 and what you can do in your yard.',
      heading: 'Ticks in Montreal: how to spot and remove them',
      summary: '[Remove the tick](guide/remove-tick) right away with fine tweezers, keep it, then call Info-Santé at 811. The blacklegged tick can carry Lyme disease, and the whole island of Montreal has been a risk zone since 2024. The risk is very low if it was attached for less than 24 hours.',
      imageCaption: 'Before feeding, a tick is 1 to 5 mm long. It is easy to mistake for a mole.',
      facts: [
        { label: 'Size before feeding', value: '1 to 5 mm, depending on species and stage' },
        { label: 'Active', value: 'From 4 °C, with no snow cover' },
        { label: 'Lyme in Montreal', value: '161 cases reported in 2025' },
        { label: 'After a bite', value: 'Info-Santé 811' },
      ],
      signs: [
        { title: 'A small dark dot stuck to your skin', text: 'Look first at the groin, navel, armpits, backs of the knees, around the ears and on the scalp.' },
        { title: 'A grey bump on your pet', text: 'Full of blood, a female turns greyish and can reach 1 cm. Feel around the eyes and ears, under the collar and between the toes.' },
        { title: 'A red patch that keeps growing', text: 'The Lyme rash gets bigger than 5 cm and lasts more than 48 hours. It usually does not hurt or itch. Call 811.' },
        { title: 'A tick on clothing or a bag', text: 'Ticks do not jump or drop from trees. They grab on when you brush against grass or leaves.' },
      ],
      actNow: [
        'Grip the tick with a tick remover or eyebrow tweezers, as close to the skin as you can. Do not use your fingers, and do not squeeze its belly.',
        'Pull gently and steadily, without twisting. If the head stays in the skin and will not come out with the tweezers, leave it and let the skin heal.',
        'Wash the skin and your hands with soap and water.',
        'Put the tick in the fridge in a closed container, such as an empty pill bottle. Write down the date, the place and the part of the body.',
        'Call Info-Santé at 811 or talk to a pharmacist as soon as you can. Depending on the situation, you may be given a preventive antibiotic.',
      ],
      treatmentHeading: 'What we can do for you',
      treatment: [
        'We do not sell yard spraying for ticks. The City of Montreal restricts outdoor pesticide use, and none of the steps Quebec recommends around the home call for a pesticide. You will find them further down, in the section about your yard.',
        "We can look at a photo, though. Send it [on WhatsApp](whatsapp) and we will tell you if it looks like a tick, a [bed bug](pest/bed-bugs) or something else. To find out which species of tick you have, use [eTick](https://www.etick.ca/), a public service run by Bishop's University that works from photos. Do not wait for the answer to call 811.",
        'If you keep finding small bugs at home and cannot tell what they are, call us at 514 582-4400. We will tell you if a visit is worth it, and the inspection is free.',
      ],
      identification: [
        'An adult tick has eight legs, like a spider. Quebec has about a dozen species, and only one of them spreads Lyme disease here: Ixodes scapularis, known as the blacklegged tick or deer tick.',
        'The lone star tick, whose adult female has a white dot on her back, [has been found in southern Quebec](https://www.canada.ca/en/public-health/services/diseases/ticks-tick-borne-diseases/ticks.html), but there is [no evidence of established populations](https://www.inspq.qc.ca/en/amblyomma-americanum-or-lone-star-tick) here. The Public Health Agency of Canada says its bite can leave some people with an allergy to red meat.',
        {
          table: {
            caption: 'Blacklegged tick, American dog tick and bed bug',
            head: ['Clue', 'Blacklegged tick', 'American dog tick', 'Bed bug'],
            rows: [
              ['Size before feeding', 'Adult female: about 3 mm', 'Adult female: about 5 mm', '4 to 7 mm'],
              ['Back', 'Dark reddish-brown, no pattern', 'Clear beige pattern', 'Brown, oval and flat'],
              ['Legs', '8', '8', '6'],
              ['Behaviour', 'Stays attached to the skin', 'Stays attached to the skin', 'Bites at night, then goes back into hiding'],
              ['Lyme disease in Quebec', 'Yes, if infected', 'No', 'No'],
            ],
          },
        },
        'A tick that has fed looks different. It gets paler and rounder, then turns grey-brown, so the sizes and colours in the table only hold for an unfed tick.',
      ],
      lifecycle: [
        { title: 'Larva', text: 'This is the smallest stage. It has to feed on blood before it can move on to the next one, and so does the nymph.' },
        { title: 'Nymph', text: 'It is the size of a poppy seed and most active in spring and summer. People often miss it, so it tends to stay attached longer.' },
        { title: 'Adult', text: 'It is about the size of a sesame seed, so it is easier to notice. It is most active in fall.' },
        { title: 'In winter', text: 'A tick can move as soon as it is 4 °C. It cannot get through snow cover, but a December thaw on bare ground is enough.' },
      ],
      hidingPlaces: [
        'Tall grass along trails',
        'Piles of dead leaves',
        'Wooded lots and their underbrush',
        'Gardens and landscaped beds',
        'Around sheds and woodpiles, where rodents pass',
      ],
      health: [
        'After a bite, the risk of Lyme disease is very low if the tick was attached for less than 24 hours. It goes up after that.',
        'Between 60 and 80% of infected people get a rash. Fatigue, fever and muscle aches can come with it. Call 811 or see a doctor if the rash reaches 5 cm or lasts more than 48 hours, or if other symptoms show up in the days, weeks or months that follow. Lyme disease is treated with antibiotics, and most people recover quickly and fully.',
        'The same tick can also spread anaplasmosis and, more rarely, babesiosis. Anaplasmosis causes fever, headaches and muscle pain 5 to 21 days after the bite. Mention the bite to whoever treats you.',
      ],
      prevention: [
        { title: 'Cover your legs', text: 'Long, light-coloured pants tucked into your socks, and closed shoes. A tick shows up better on pale fabric.' },
        { title: 'DEET or icaridin', text: 'These are the two ingredients Quebec recommends for ticks. Lemon eucalyptus and soybean oil repellents are not suitable for them.' },
        { title: 'Walk in the middle of the trail', text: 'Ticks wait in the grass on the sides. The same goes for your dog.' },
        { title: 'Shower within two hours', text: 'It washes off ticks that have not attached yet and gives you a chance to check your skin. Do the same for kids at bath time.' },
        { title: 'Put clothes in the dryer', text: 'Ten minutes on high heat is enough. If the clothes are too dirty for that, wash them in hot water first, then dry them on high for at least 60 minutes.' },
        { title: 'Brush your pet', text: 'Check it within two hours of the walk and ask your vet for a tick product. The same appointment can take care of [fleas](pest/fleas).' },
      ],
      extraSections: [
        {
          heading: 'Lyme disease in Montreal, in numbers',
          blocks: [
            'Public health recorded 161 cases among Montrealers in 2025, the highest number since tracking began in 2003. In 61 of them the infection probably happened in Montreal itself, and 24 of those 61 people had been gardening or doing yard work.',
            'Only 14% of the people who got sick had seen a tick on their skin. A growing rash is reason enough to call 811, even if you never found one.',
          ],
        },
        {
          heading: 'Your yard, and what the City does',
          blocks: [
            'Quebec recommends a few jobs to cut down on ticks around the house:',
            {
              list: [
                'Mow often, and cut back tall grass and brush.',
                'Pick up dead leaves, mostly near the shed, the firewood and the play area.',
                'If your lot backs onto woods, separate the two with a strip of wood chips or gravel at least three metres wide.',
                'Put swings and slides in the sun, away from trees.',
                'Stack firewood somewhere dry and get rid of old yard furniture. It also discourages [rodents](pest/mice), which often carry ticks.',
              ],
            },
            'The City of Montreal does not intervene on private property. For a park, an alley or another public place, [contact 311](https://montreal.ca/en/report-harmful-insects).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are there ticks in Montreal?',
          answer: 'Yes. Since 2024, public health has classed the whole island as an endemic zone for Lyme disease. Ticks live in wooded areas and tall grass, and in gardens too.',
        },
        {
          question: 'How long does a tick have to be attached to transmit Lyme disease?',
          answer: 'Under 24 hours, the risk is very low, even in an affected area. It rises the longer the tick stays on. You rarely know what time it attached, so take it off right away and call 811.',
        },
        {
          question: 'Can I spray permethrin on my clothes in Canada?',
          answer: 'No. Canada has not approved any permethrin liquid or spray for treating your own clothes. You can buy clothing treated by the manufacturer, for people over 16 only, with a registration number on the label. Use repellent on bare skin as well.',
        },
        {
          question: 'Can ticks infest a house?',
          answer: 'Not blacklegged ticks. They live outdoors in damp places. One you find inside came in on a pet, on clothing or on a bag. Remove it, check everyone and run the clothes through the dryer. If you see several small brown insects near a bed, check for bed bugs instead.',
        },
        {
          question: 'Should I get the tick tested?',
          answer: 'Montreal public health says the result is not used to diagnose Lyme disease or to decide on an antibiotic. It helps track where ticks are spreading. Keep yours anyway, because a clinic may ask for it.',
        },
      ],
    },
  },
};

export default ticks;
