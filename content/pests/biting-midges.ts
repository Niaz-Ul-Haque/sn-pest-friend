import type { Pest } from '../types';

const bitingMidges: Pest = {
  updated: '2026-12-25',
  related: ['guide/identify-bug-bites', 'pest/mosquitoes', 'guide/bed-bug-bites', 'pest/fleas', 'pest/bird-mites'],
  sources: [
    { label: 'University of Florida, biting midges, no-see-ums (PDF)', url: 'https://ask.ifas.ufl.edu/publication/IN626/pdf' },
    { label: 'University of Saskatchewan, Culicoides species, biting midges or no-see-ums', url: 'https://wcvm.usask.ca/learnaboutparasites/parasites/culicoides-species-biting-midges-or-no-see-ums.php' },
    { label: "L'Encyclopédie canadienne, moucheron", url: 'https://thecanadianencyclopedia.ca/fr/article/moucheron' },
    { label: 'Santé Canada, décision de réévaluation du DEET, 2026', url: 'https://www.canada.ca/fr/sante-canada/services/securite-produits-consommation/rapports-publications/pesticides-lutte-antiparasitaire/decisions-mises-jour/decision-reevaluation/2026/deet-autres-toluamides-actifs-apparentes.html' },
    { label: 'Parasites & Vectors, Culicoides in southern Ontario, 2023', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10268357/' },
    { label: 'University of Arizona, no-see-um biting flies (PDF)', url: 'https://extension.arizona.edu/sites/extension.arizona.edu/files/barnesm/No-See-Um.pdf' },
  ],
  text: {
    fr: {
      title: 'Brûlots au Québec : saison, piqûres et moustiquaire',
      description: "Ça pique au bord de l'eau et vous ne voyez rien? Quand sortent les brûlots, quelle moustiquaire les arrête et quoi chercher si ça pique dans la maison.",
      heading: "Brûlots : ces piqûres dont on ne voit pas l'insecte",
      summary: "Le brûlot est une mouche de 1 à 2 mm qui passe à travers une moustiquaire ordinaire. Il pique en été, près de l'eau, surtout tôt le matin et le soir. Un filet très fin et un ventilateur aident plus qu'un exterminateur. En hiver ou au lit, cherchez une autre cause.",
      imageCaption: "Un brûlot vu de très près. À l'œil nu, c'est un point gris sur la peau.",
      facts: [
        { label: 'Taille', value: '1 à 2 mm' },
        { label: 'Saison', value: "L'été, surtout juin et juillet" },
        { label: 'Où', value: "Dehors, près de l'eau ou de la boue" },
        { label: 'Exterminateur', value: 'Presque jamais utile' },
      ],
      signs: [
        {
          title: 'Ça brûle et il n\'y a rien à voir',
          text: "La piqûre fait mal tout de suite. Vous regardez votre bras et vous ne trouvez qu'un point gris, ou rien du tout.",
        },
        {
          title: 'De petites marques rouges sur la tête et le cou',
          text: "L'Université de l'Arizona décrit une marque d'environ 3 mm ou une petite cloque remplie d'eau, qui démange. La tête et le cou sont souvent touchés.",
        },
        {
          title: 'Ça commence quand le soleil baisse',
          text: "La plupart des espèces piquent au crépuscule, la nuit ou le matin. Un ciel couvert et humide leur permet de continuer plus longtemps.",
        },
        {
          title: 'Ça arrête dès que le vent se lève',
          text: "Les brûlots volent mal. Une soirée sans vent est la pire, et une bonne brise vide le balcon de ses insectes.",
        },
      ],
      actNow: [
        "Changez de place. L'Encyclopédie canadienne dit qu'on les évite facilement en quittant l'endroit.",
        "Branchez un ventilateur à haute vitesse sur le balcon ou devant la fenêtre.",
        "Mettez des manches longues, un pantalon et des bas. Au chalet, ajoutez un filet de tête à mailles très fines.",
        "Appliquez un chasse-moustiques au DEET dont l'étiquette mentionne les brûlots, et suivez la dose indiquée.",
        "Pour calmer la peau, suivez les étapes de notre guide sur les [piqûres d'insectes](guide/identify-bug-bites).",
      ],
      treatmentHeading: "Pourquoi un traitement ne sert presque à rien",
      treatment: [
        "Ils ne vivent pas chez vous. Leurs larves sont dans la boue et la terre mouillée, éparpillées sur de grandes surfaces, et l'Université de l'Arizona juge qu'on ne peut pas les traiter. Du côté des adultes, l'[Université de Floride](https://journals.flvc.org/edis/article/download/120996/119592/181106) explique qu'un insecticide tue ceux du soir même, puis que d'autres arrivent sans cesse du même marais.",
        "Gardez donc votre argent pour une moustiquaire. Par contre, appelez-nous si les piqûres ne collent pas au portrait :",
        {
          list: [
            'elles continuent en automne ou en hiver;',
            'vous les trouvez au réveil, en groupe ou en ligne;',
            'elles sont sur les chevilles et vous avez un chat ou un chien;',
            "un nid d'oiseau se trouve près de la fenêtre ou de la sortie d'air.",
          ],
        },
        "Si vous avez attrapé un insecte, collez-le sur du ruban transparent et envoyez une [photo par WhatsApp](whatsapp). L'inspection est gratuite. S'il y a un traitement à faire, le prix se donne par téléphone.",
      ],
      identification: [
        "On reconnaît rarement un brûlot en le regardant. Fiez-vous plutôt à l'endroit et à l'heure.",
        {
          table: {
            caption: 'Brûlot, mouche noire, moustique, puce ou punaise de lit',
            head: ['Insecte', 'Allure', 'Quand', 'Où ça arrive'],
            rows: [
              ['Brûlot', 'Point gris et trapu, 1 à 2 mm', "L'été, du soir au matin", 'Dehors, près de l\'eau ou de la boue'],
              ['Mouche noire', '1 à 5 mm, laisse une goutte de sang', "Fin du printemps et début de l'été, le jour", 'Dehors, près d\'un cours d\'eau vive'],
              ['[Moustique](pest/mosquitoes)', 'Mince, longues pattes, trompe visible', "De mai à septembre, du crépuscule à l'aube", 'Dehors, et dedans par une moustiquaire percée'],
              ['[Puce](pest/fleas)', 'Petite et brune, elle saute', "Jour et nuit, surtout d'août à octobre", 'Dans la maison, sur les chevilles'],
              ['[Punaise de lit](pest/bed-bugs)', 'Brune et plate, 4 à 7 mm', "La nuit, toute l'année", 'Dans le lit ou sur le divan'],
            ],
          },
        },
        "Les petits moucherons qui tournent autour des plantes ou de l'évier ne piquent pas. Voyez plutôt le guide sur les [petites mouches](guide/small-flies).",
      ],
      lifecycle: [
        { title: 'Œuf', text: "Pondu dans la terre humide près de l'eau ou dans des feuilles qui pourrissent. Il meurt s'il sèche." },
        { title: 'Larve', text: 'Un ver mince de 2 à 5 mm. Il vit dans la boue, juste sous la surface.' },
        { title: 'Adulte', text: "Il vit quelques semaines et se nourrit de nectar. Seule la femelle prend du sang, pour ses œufs." },
        { title: 'Par année', text: "Dans les régions fraîches, il n'y a habituellement qu'une génération, selon l'Université de la Saskatchewan." },
      ],
      hidingPlaces: [
        "La boue au bord d'un étang, d'un lac ou d'un ruisseau",
        'Un marais ou un terrain qui ne sèche jamais',
        'Un tas de feuilles mortes détrempé',
        "Un trou d'arbre rempli d'eau",
        "Un sol mouillé et riche en fumier, près d'un élevage",
        "Le fond d'un bassin de jardin plein de débris",
      ],
      health: [
        "Pour les gens, le problème est surtout la démangeaison. L'Université de Floride dit que la douleur part en général en quelques minutes ou quelques heures, et que les personnes sensibles peuvent se gratter deux ou trois jours. Les brûlots transmettent des maladies aux moutons, aux bovins et aux cerfs, mais l'Université de la Saskatchewan ne les classe pas parmi les grands vecteurs de maladies humaines.",
        "Dans les Caraïbes et en Amérique du Sud, certains portent le virus Oropouche. Si vous faites de la fièvre au retour d'un voyage, appelez Info-Santé au 811 et dites où vous êtes allé. Une piqûre qui enfle beaucoup ou qui suinte se montre à un pharmacien. Appelez le 911 si la personne respire mal.",
      ],
      prevention: [
        { title: 'Une moustiquaire plus fine', text: "La plupart des brûlots passent dans un grillage de 16 mailles au pouce. Demandez un grillage « no-see-um » à la quincaillerie. Il laisse entrer moins d'air." },
        { title: 'Un ventilateur le soir', text: "Au plafond, à la fenêtre ou sur la table du balcon. Ils n'avancent pas contre un courant d'air." },
        { title: 'Le bon endroit', text: "Installez la tente et les chaises sur un terrain sec et venteux, loin de la berge et des feuilles mouillées." },
        { title: 'Moins de boue autour', text: "Videz l'eau croupie, nettoyez le fond du bassin et ramassez les feuilles. Ça aide pour ce qui vient de votre cour, sans rien changer au marais voisin." },
      ],
      extraSections: [
        {
          heading: 'La saison des brûlots dans le sud du Québec',
          blocks: [
            "On n'a pas trouvé de calendrier officiel pour Montréal. Le relevé le plus proche vient du [sud de l'Ontario](https://pmc.ncbi.nlm.nih.gov/articles/PMC10268357/). Des chercheurs y ont posé des pièges dans des fermes, de juin à octobre, en 2017 et 2018. Les sites les plus au sud ont eu leur pointe à la mi-juin. Plus au nord, c'était en août la première année et en juillet la deuxième.",
            "Pour le Québec, la base de données GBIF comptait en décembre 2026 60 mentions du genre Culicoides, celui des brûlots les plus courants. De ce nombre, 51 datent de juin ou de juillet. C'est peu, mais ça va dans le même sens. Attendez-vous à les voir de la fin du printemps à la fin de l'été, avec le pire en juin et en juillet.",
            "Le froid règle la question. L'[ACIA](https://inspection.canada.ca/fr/sante-animaux/animaux-terrestres/maladies/declaration-obligatoire/fievre-catarrhale-du-mouton-0) écrit que ces moucherons deviennent inactifs dès les premiers gels importants.",
          ],
        },
        {
          heading: "Ça pique dans la maison et vous ne voyez rien",
          blocks: [
            "Un brûlot peut entrer par une fenêtre ouverte un soir de juillet. Il ne s'installe pas dans la maison et n'y fait pas de petits. Si ça dure plus de quelques jours, faites ces vérifications :",
            {
              checklist: [
                'Coutures du matelas et du sommier : points noirs, peaux vides, insectes plats',
                "Pelage du chat ou du chien : grains noirs qui rougissent sur un papier mouillé",
                "Rebord de fenêtre, balcon et sortie de sécheuse : nid d'oiseau abandonné",
                'Poignets et espaces entre les doigts : fines lignes sur la peau',
                'Produits nouveaux : savon à lessive, crème, médicament',
              ],
            },
            "Dans l'ordre, ces indices mènent aux [punaises de lit](guide/bed-bug-bites), aux [puces](pest/fleas), aux [acariens d'oiseaux](pest/bird-mites) et à la [gale](guide/scabies-or-bed-bugs). Le dernier point est une question pour votre pharmacien.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les brûlots peuvent vivre dans la maison?',
          answer: "Non. Leurs larves ont besoin de boue ou de terre mouillée. L'Université de Floride précise qu'ils ne s'établissent ni dans les logements, ni chez les gens, ni chez les animaux.",
        },
        {
          question: 'Le DEET fonctionne-t-il contre les brûlots?',
          answer: "Un peu. Santé Canada compte les brûlots parmi les insectes que le DEET sert à repousser. L'Université de l'Arizona trouve pourtant l'effet assez faible, et L'Encyclopédie canadienne écrit que les produits chimiques les repoussent mal. Portez du DEET, mais comptez davantage sur les vêtements et le vent.",
        },
        {
          question: 'Est-ce la même chose qu\'une mouche noire?',
          answer: "Non. La mouche noire est plus grosse, pique le jour et grandit dans l'eau courante. Elle laisse souvent une goutte de sang. Le brûlot préfère la boue et les heures sombres.",
        },
        {
          question: 'Une tente ordinaire les arrête-t-elle?',
          answer: "Pas toujours. Vérifiez la description du filet avant d'acheter. S'il est écrit « no-see-um », les mailles sont assez serrées.",
        },
        {
          question: 'Combien coûte un exterminateur pour des piqûres mystérieuses?',
          answer: "L'inspection est gratuite. Si on trouve des punaises, des puces ou des acariens, on vous donne le prix avant de traiter. Si on ne trouve aucun insecte, on vous le dit et on ne traite pas.",
        },
      ],
    },
    en: {
      title: 'No-see-ums in Quebec: season, bites and screens',
      description: 'Something bites near the water and you cannot see it? When no-see-ums are out, which screen stops them, and what to look for if the bites happen indoors.',
      heading: 'No-see-ums: bites from a bug you cannot see',
      summary: 'A no-see-um, or biting midge, is a 1 to 2 mm fly that goes right through an ordinary window screen. It bites in summer, near water, mostly early and late in the day. A very fine screen and a fan help more than an exterminator. In winter or in bed, look for another cause.',
      imageCaption: 'A biting midge up close. To the naked eye it is a grey speck on the skin.',
      facts: [
        { label: 'Size', value: '1 to 2 mm' },
        { label: 'Season', value: 'Summer, mostly June and July' },
        { label: 'Where', value: 'Outdoors, near water or mud' },
        { label: 'Exterminator', value: 'Almost never useful' },
      ],
      signs: [
        {
          title: 'It burns and there is nothing there',
          text: 'The bite hurts right away. You look at your arm and find a grey speck, or nothing at all.',
        },
        {
          title: 'Small red marks on the head and neck',
          text: 'The University of Arizona describes a welt about 3 mm wide or a small watery blister that itches. The head and neck are often where they bite.',
        },
        {
          title: 'It starts as the sun goes down',
          text: 'Most species bite at dusk, at night or in the morning. On a damp, cloudy day they can keep going longer.',
        },
        {
          title: 'It stops when the wind picks up',
          text: 'No-see-ums are weak fliers. A still evening is the worst, and a good breeze clears them off the balcony.',
        },
      ],
      actNow: [
        'Move. The Canadian Encyclopedia says they are easy to avoid if you leave the immediate area.',
        'Run a fan on high on the balcony or in front of the window.',
        'Wear long sleeves, long pants and socks. At the cottage, add a head net with very fine mesh.',
        'Use a DEET repellent with biting midges on its label, at the dose it gives.',
        'To calm the skin, follow the steps in our guide to [bug bites](guide/identify-bug-bites).',
      ],
      treatmentHeading: 'Why a treatment rarely helps',
      treatment: [
        'They do not live in your home. Their larvae are in mud and wet soil, scattered over large areas, and the University of Arizona says treating them is not a workable option. As for the adults, the [University of Florida](https://journals.flvc.org/edis/article/download/120996/119592/181106) explains that insecticide kills the ones flying that night, then more keep coming from the same marsh.',
        'So keep your money for a screen. Do call us if the bites do not fit the picture:',
        {
          list: [
            'they go on into fall or winter;',
            'you find them when you wake up, in a cluster or a line;',
            'they are on your ankles and you have a cat or dog;',
            'there is a bird nest near the window or air vent.',
          ],
        },
        'If you caught a bug, stick it to clear tape and send a [photo on WhatsApp](whatsapp). The inspection is free. If something does need treating, we give the price by phone.',
      ],
      identification: [
        'You will rarely identify a no-see-um by looking at it. Go by the place and the hour instead.',
        {
          table: {
            caption: 'No-see-um, black fly, mosquito, flea or bed bug',
            head: ['Insect', 'Looks like', 'When', 'Where it happens'],
            rows: [
              ['No-see-um', 'Stocky grey speck, 1 to 2 mm', 'Summer, evening to morning', 'Outdoors, near water or mud'],
              ['Black fly', '1 to 5 mm, leaves a drop of blood', 'Late spring and early summer, in daytime', 'Outdoors, near running water'],
              ['[Mosquito](pest/mosquitoes)', 'Thin, long legs, visible beak', 'May to September, dusk to dawn', 'Outdoors, and inside through a torn screen'],
              ['[Flea](pest/fleas)', 'Small and brown, it jumps', 'Day and night, mostly August to October', 'In the house, on the ankles'],
              ['[Bed bug](pest/bed-bugs)', 'Brown and flat, 4 to 7 mm', 'At night, all year', 'In bed or on the couch'],
            ],
          },
        },
        'The tiny flies around houseplants or the sink do not bite. See our guide to [small flies](guide/small-flies) for those.',
      ],
      lifecycle: [
        { title: 'Egg', text: 'Laid in damp soil near water or in rotting leaves. It dies if it dries out.' },
        { title: 'Larva', text: 'A thin worm 2 to 5 mm long. It lives in mud, just below the surface.' },
        { title: 'Adult', text: 'It lives a few weeks and feeds on nectar. Only the female takes blood, for her eggs.' },
        { title: 'Per year', text: 'In cooler regions there is usually one generation, according to the University of Saskatchewan.' },
      ],
      hidingPlaces: [
        'Mud at the edge of a pond, lake or stream',
        'A marsh, or ground that never dries',
        'A soggy pile of dead leaves',
        'A tree hole full of water',
        'Wet soil rich in manure, near livestock',
        'The bottom of a garden pond full of debris',
      ],
      health: [
        'For people, itching is the main problem. The University of Florida says the pain usually goes away in minutes or hours, and that sensitive people may itch for two or three days. No-see-ums carry diseases of sheep, cattle and deer, but the University of Saskatchewan does not count them among the major carriers of human disease.',
        'In the Caribbean and South America, some carry Oropouche virus. If you have a fever after a trip, call Info-Santé at 811 and say where you went. Show a pharmacist any bite that swells a lot or oozes. Call 911 if the person has trouble breathing.',
      ],
      prevention: [
        { title: 'A finer screen', text: 'Most no-see-ums fit through screen with 16 openings per inch. Ask for no-see-um mesh at the hardware store. It lets in less air.' },
        { title: 'A fan in the evening', text: 'On the ceiling, in the window or on the balcony table. They cannot make headway against moving air.' },
        { title: 'The right spot', text: 'Set up the tent and chairs on dry, breezy ground, away from the shore and wet leaves.' },
        { title: 'Less mud around you', text: 'Empty stagnant water, clean the bottom of the pond and rake up leaves. That helps with what comes from your own yard, though not with the marsh next door.' },
      ],
      extraSections: [
        {
          heading: 'No-see-um season in southern Quebec',
          blocks: [
            'We did not find an official calendar for Montreal. The closest survey comes from [southern Ontario](https://pmc.ncbi.nlm.nih.gov/articles/PMC10268357/). Researchers ran traps on farms there from June to October in 2017 and 2018. The southernmost sites peaked in mid-June. Farther north, the peak came in August the first year and in July the second.',
            'For Quebec, the GBIF database held 60 records of Culicoides in December 2026. That group includes the most common no-see-ums. Of those records, 51 are from June or July. That is a small number, but it points the same way. Expect them from late spring to the end of summer, with the worst in June and July.',
            'Cold ends it. The [CFIA](https://inspection.canada.ca/en/animal-health/terrestrial-animals/diseases/reportable/bluetongue-0) writes that these midges become inactive after the first hard frosts.',
          ],
        },
        {
          heading: 'Bites indoors with no bug in sight',
          blocks: [
            'A no-see-um can come in through an open window on a July evening. It does not settle in the house or breed there. If the bites go on for more than a few days, check these:',
            {
              checklist: [
                'Mattress and box spring seams: black dots, empty skins, flat bugs',
                'Cat or dog fur: black specks that turn red on wet paper',
                'Window ledge, balcony and dryer vent: an abandoned bird nest',
                'Wrists and between the fingers: fine lines on the skin',
                'Anything new: laundry soap, cream, medication',
              ],
            },
            'In order, those clues point to [bed bugs](guide/bed-bug-bites), [fleas](pest/fleas), [bird mites](pest/bird-mites) and [scabies](guide/scabies-or-bed-bugs). The last one is a question for your pharmacist.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can no-see-ums live in the house?',
          answer: 'No. Their larvae need mud or wet soil. The University of Florida says they do not become established in homes, in people or in animals.',
        },
        {
          question: 'Does DEET work on no-see-ums?',
          answer: 'Somewhat. Health Canada lists biting midges among the insects DEET is used to repel. The University of Arizona finds the effect fairly weak, and The Canadian Encyclopedia says chemical products do not repel them well. Wear DEET, but rely more on clothing and moving air.',
        },
        {
          question: 'Is it the same thing as a black fly?',
          answer: 'No. Black flies are bigger, bite in daytime and grow up in running water. They often leave a drop of blood. No-see-ums prefer mud and the darker hours.',
        },
        {
          question: 'Does an ordinary tent keep them out?',
          answer: 'Not always. Check how the netting is described before you buy. If it says no-see-um mesh, the openings are small enough.',
        },
        {
          question: 'How much does an exterminator cost for mystery bites?',
          answer: 'The inspection is free. If we find bed bugs, fleas or mites, we give you the price before we treat. If we find no insect, we tell you so and we do not treat.',
        },
      ],
    },
  },
};

export default bitingMidges;
