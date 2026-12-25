import type { Area } from '../types';

const rosemont: Area = {
  updated: '2026-12-25',
  pests: ['rats', 'mice', 'fruit-flies', 'pantry-moths', 'carpenter-ants', 'bed-bugs'],
  nearby: ['plateau', 'villeray', 'mercier-hochelaga', 'saint-leonard'],
  sources: [
    { label: 'Ville de Montréal, ruelles vertes dans Rosemont-La Petite-Patrie', url: 'https://montreal.ca/articles/ruelles-vertes-dans-rosemont-la-petite-patrie-65800' },
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de Rosemont-La Petite-Patrie', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/21_evaluation_patrimoine_rose.pdf' },
    { label: 'Ville de Montréal, demander une inspection dans un logement (Rosemont)', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement?arrondissement=RPP' },
    { label: 'Ville de Montréal, travaux dans Rosemont-La Petite-Patrie', url: 'https://montreal.ca/articles/travaux-dans-rosemont-la-petite-patrie-cette-annee-15140' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Rosemont et La Petite-Patrie : rats, souris',
      description: "Rat dans une ruelle verte, mouches à fruits au retour du marché Jean-Talon, souris dans un duplex de Rosemont : qui s'en occupe. 514 582-4400.",
      heading: 'Exterminateur dans Rosemont et La Petite-Patrie',
      summary: "Un rat dans la ruelle se signale au 311. S'il est dans votre cour ou votre sous-sol, le propriétaire doit s'en charger, et vous pouvez nous joindre au 514 582-4400. On vient de LaSalle, à environ 15 km du métro Rosemont.",
      facts: [
        { label: 'Distance', value: 'Environ 15 km de LaSalle au métro Rosemont' },
        { label: 'Bâtiments typiques', value: 'Duplex et triplex de brique, avec ruelle' },
        { label: 'Rat dans une ruelle', value: '311, en donnant les rues et le côté' },
        { label: 'Avis au propriétaire', value: 'Écrit, texto accepté, sans délai fixe' },
      ],
      sections: [
        {
          heading: 'Un rat dans la ruelle ou dans la cour',
          blocks: [
            "L'arrondissement comptait plus de 150 ruelles vertes en juillet 2026, selon la Ville, et ce sont les riverains qui entretiennent les plates-bandes. Un bac bien garni contre une clôture fait une bonne cachette. Taillez le bas des plantes pour voir le sol, et ramassez les tomates et les pommettes tombées.",
            "De votre côté de la clôture, commencez par ceci :",
            {
              list: [
                'Regardez sous le cabanon et la galerie. Un trou dans la terre avec un sentier tapé devant mérite une photo.',
                'Gardez la viande, le fromage et le gras hors du composteur de jardin.',
                "Enlevez la mangeoire d'oiseaux pendant quelques semaines. Les graines au sol nourrissent aussi les rongeurs.",
              ],
            },
            "Le reste est dans [comment éloigner les rats](guide/keep-rats-away). Si l'un d'eux est déjà dans la maison, appelez-nous le jour même.",
          ],
        },
        {
          heading: 'Au retour du marché Jean-Talon',
          blocks: [
            "Une caisse de pêches achetée en août peut remplir la cuisine de [mouches à fruits](pest/fruit-flies). Lavez les fruits en arrivant, mettez les plus mûrs au frigo et sortez la caisse de carton le soir même.",
            "Pour les noix, le riz et la farine achetés en vrac, prenez des pots de verre qui ferment bien. Un petit papillon qui vole le soir dans la cuisine ou des fils collés dans la farine indiquent plutôt des [mites alimentaires](pest/pantry-moths). Jetez le contenant touché et vérifiez tout le reste de la tablette.",
          ],
        },
        {
          heading: 'Vieux-Rosemont : vos voisins ont la même cuisine',
          blocks: [
            "Dans le Vieux-Rosemont, des rues entières de duplex et de triplex ont été construites en série au début du 20e siècle, à l'époque où les usines Angus attiraient des milliers d'ouvriers. Si le voisin a trouvé par où passaient ses [souris](pest/mice), cherchez au même endroit chez vous, souvent derrière la cuisinière ou autour de l'arrivée d'eau.",
            "En 2016, 9 % des logements de l'arrondissement avaient besoin de réparations majeures. Si vous ouvrez un mur de cuisine, appelez-nous avant de le refermer. On voit alors par où passent les souris, et on peut fermer le tour de chaque tuyau avec du métal.",
          ],
        },
        {
          heading: 'Exterminateur dans la Petite-Italie',
          blocks: [
            "La Petite-Italie fait partie de l'arrondissement, et on s'y déplace. Dans ce coin et dans Saint-Édouard, l'évaluation du patrimoine de la Ville (2005) décrit des rangées de duplex et de triplex de brique, collés les uns aux autres. Si vous trouvez des crottes, demandez aux voisins des deux côtés s'ils en ont aussi. Si votre maison a un jardinet devant, cherchez des trous dans la terre au pied du mur.",
            "Si vous tenez un commerce d'alimentation près du marché ou sur le boulevard Saint-Laurent, le guide [coquerelles ou souris au restaurant](guide/restaurant-pests) dit ce que l'inspecteur de la Ville vérifie.",
          ],
        },
        {
          heading: 'Les grands arbres de la Cité-Jardin',
          blocks: [
            "Les maisons de la Cité-Jardin ont été bâties de 1940 à 1947 sur des rues très boisées. Une branche appuyée sur le toit fait un pont pour les [fourmis charpentières](pest/carpenter-ants), qui nichent souvent dans un arbre mort ou une souche avant de s'établir dans une maison. Coupez la branche, puis regardez la souche. Au printemps, des fourmis ailées à l'intérieur voudraient dire que le nid est déjà dans la maison.",
          ],
        },
      ],
      faqs: [
        {
          question: "Combien de temps mon propriétaire a-t-il pour agir à Rosemont?",
          answer: "La Ville ne donne pas de nombre de jours pour cet arrondissement. Elle demande un avis écrit et une intervention « dans les meilleurs délais ». Un texto compte, alors faites-en une capture d'écran. Ajoutez une lettre recommandée si vous pensez aller au Tribunal administratif du logement. Si rien ne bouge, le guide [qui doit payer l'exterminateur](guide/who-pays-exterminator) explique les recours.",
        },
        {
          question: 'Le chantier Papineau et des Carrières peut-il amener des rats?',
          answer: "C'est possible, puisque la Ville y refait aussi des conduites et qu'elle associe elle-même les rats aux excavations. Les gens de la rue Masson ont un peu de temps : le réaménagement entre la 1re et la 17e Avenue est reporté à 2027. Profitez-en pour faire fermer les fissures de la fondation.",
        },
        {
          question: 'Peut-on composter sans attirer les rats?',
          answer: "Oui, avec un composteur fermé, un grillage de métal en dessous et seulement des restes de fruits et de légumes. Brassez-le souvent. Un tas laissé tranquille et sec fait un nid confortable. Le reste va dans le bac brun de l'arrondissement.",
        },
      ],
    },
    en: {
      title: 'Exterminator in Rosemont and La Petite-Patrie: rats, mice',
      description: 'A rat in a green alley, fruit flies after the Jean-Talon market, mice in a Rosemont duplex: who deals with each one, and how. Call 514 582-4400.',
      heading: 'Exterminator in Rosemont and La Petite-Patrie',
      summary: 'Report a rat in the lane to 311. If it is in your yard or basement, the owner has to deal with it, and you can reach us at 514 582-4400. We come from LaSalle, about 15 km from Rosemont metro.',
      facts: [
        { label: 'Distance', value: 'About 15 km from LaSalle to Rosemont metro' },
        { label: 'Typical buildings', value: 'Brick duplexes and triplexes on a lane' },
        { label: 'Rat in a lane', value: '311, with the cross streets and which side' },
        { label: 'Notice to landlord', value: 'In writing, texts accepted, no fixed deadline' },
      ],
      sections: [
        {
          heading: 'A rat in the lane or in the yard',
          blocks: [
            'The borough has more than 150 green alleys (city figure, July 2026), and the people who live on them look after the planting beds. A planter full of foliage against a fence makes a good hiding spot. Trim the bottom of the plants so you can see the soil, and pick up fallen tomatoes and crabapples.',
            'On your side of the fence, start with these:',
            {
              list: [
                'Look under the shed and the back porch. A hole in the dirt with a worn path in front of it is worth a photo.',
                'Keep meat, cheese and fat out of the garden composter.',
                'Take the bird feeder down for a few weeks. Seed on the ground feeds rodents too.',
              ],
            },
            'The rest is in [how to keep rats away](guide/keep-rats-away). If one is already in the house, call us the same day.',
          ],
        },
        {
          heading: 'Home from the Jean-Talon market',
          blocks: [
            'A case of peaches bought in August can fill the kitchen with [fruit flies](pest/fruit-flies). Wash the fruit when you get in, put the ripest pieces in the fridge and take the cardboard box out that evening.',
            'Nuts, rice and flour bought in bulk should go into glass jars with tight lids. A small moth flying around the kitchen in the evening, or flour clumped together with threads, points to [pantry moths](pest/pantry-moths). Throw out the container they are in and check everything else on the shelf.',
          ],
        },
        {
          heading: 'Vieux-Rosemont: your neighbours have the same kitchen',
          blocks: [
            'Whole streets of duplexes and triplexes here were built to the same plan in the early 1900s, when the Angus shops were drawing thousands of workers. If your neighbour found where the [mice](pest/mice) were getting in, look in the same place at yours. Behind the stove and around the water line are good bets.',
            'In 2016, 9% of homes in the borough needed major repairs. If you are opening up a kitchen wall, call us before you close it again. With the wall open, we can see where mice travel and close the gap around each pipe with metal.',
          ],
        },
        {
          heading: 'Exterminator in Little Italy',
          blocks: [
            'Little Italy is part of the borough, and we come out there. In this area and in Saint-Édouard, the city\'s 2005 heritage study describes rows of attached brick duplexes and triplexes. If you find droppings, ask the neighbours on both sides if they have them too. If your house has a small front garden, look for holes in the soil along the foot of the wall.',
            'If you run a food business near the market or on Saint-Laurent Boulevard, our guide to [cockroaches or mice in a restaurant](guide/restaurant-pests) says what the City inspector checks.',
          ],
        },
        {
          heading: 'The big trees of Cité-Jardin',
          blocks: [
            'The houses in Cité-Jardin were built from 1940 to 1947 on heavily treed streets. A branch resting on a roof is a bridge for [carpenter ants](pest/carpenter-ants), which often nest in a dead tree or stump before they settle in a house. Cut the branch, then look at the stump. Winged ants indoors in spring would mean the nest is already in the house.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How long does my landlord have to act in Rosemont?',
          answer: 'The city does not give a number of days for this borough. It asks for written notice and for the landlord to act as soon as possible. A text counts, so take a screenshot. Add a registered letter if you think you will end up at the rental board. If nothing happens, our guide on [who pays the exterminator](guide/who-pays-exterminator) explains what you can do.',
        },
        {
          question: 'Could the Papineau and des Carrières worksite bring rats?',
          answer: 'It could. The city is replacing pipes there as well, and it says excavation can bring rats out. People on rue Masson have a little time, since the rebuild between 1re and 17e Avenue was pushed back to 2027. Use it to get foundation cracks closed.',
        },
        {
          question: 'Can I compost without attracting rats?',
          answer: 'Yes, with a closed composter, metal mesh underneath and only fruit and vegetable scraps inside. Turn it often, because a dry pile left alone makes a comfortable nest. Everything else goes in the borough\'s brown bin.',
        },
      ],
    },
  },
};

export default rosemont;
