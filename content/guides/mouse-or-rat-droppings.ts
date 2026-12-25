import type { Guide } from '../types';

const mouseOrRatDroppings: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'mice',
  related: ['pest/mice', 'pest/rats', 'guide/get-rid-of-mice', 'guide/get-rid-of-rats', 'guide/identify-cockroaches'],
  sources: [
    { label: 'Government of Alberta, How to identify a rat', url: 'https://www.alberta.ca/identifying-rats' },
    { label: 'Government of Alberta, rat and mouse comparison (PDF)', url: 'https://www.alberta.ca/system/files/custom_downloaded_images/afred-rat-and-mouse-comparison-factsheet.pdf' },
    { label: 'Cornell University, Mouse and Rat Biology', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/mouse-and-rat-biology-and-behavior' },
    { label: "Agence de la santé publique du Canada, prévention de l'hantavirus", url: 'https://www.canada.ca/fr/sante-publique/services/maladies/hantavirus/prevention-infection-hantavirus.html' },
    { label: 'Gouvernement du Québec, hantavirus', url: 'https://www.quebec.ca/sante/problemes-de-sante/a-z/hantavirus' },
    { label: 'CDC, How to Clean Up After Rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html' },
    { label: 'Gouvernement du Québec, excréments de chauves-souris', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/nettoyage-d-un-milieu-contamine-par-des-excrements-de-chauves-souris' },
  ],
  text: {
    fr: {
      title: 'Crotte de souris ou de rat? Comparez et nettoyez',
      description: "Une crotte de souris fait de 3 à 6 mm, celle d'un rat de 13 à 20 mm. Comparez aussi avec la coquerelle et la chauve-souris, puis nettoyez étape par étape.",
      cardText: 'Tailles, tableau comparatif et étapes pour nettoyer des crottes sans soulever de poussière.',
      heading: 'Crotte de souris ou crotte de rat : comment les reconnaître?',
      summary: "Une crotte de souris mesure de 3 à 6 mm, comme un grain de riz. Celle d'un rat mesure de 13 à 20 mm, à peu près comme un noyau d'olive. Avant de nettoyer, mouillez-les avec un désinfectant et attendez 10 minutes. Ne balayez pas.",
      sections: [
        {
          heading: "Comparez la taille et l'endroit",
          blocks: [
            {
              table: {
                caption: 'À qui sont ces crottes?',
                head: ['Animal', 'Taille', 'Aspect', 'Où on les trouve'],
                rows: [
                  ['Souris', '3 à 6 mm', 'Foncée, en grain de riz', "Tiroirs, dessous d'évier, derrière la cuisinière"],
                  ['Rat surmulot', '13 à 20 mm', "Foncée et cylindrique, comme un noyau d'olive", 'Sous-sol, bas des murs, près des drains'],
                  ['Coquerelle', 'Des points', 'Points foncés ou taches étalées', 'Derrière les tiroirs, sous le comptoir, au fond des armoires'],
                  ['Chauve-souris', 'Comme celle de la souris', "Luisante, s'émiette facilement, sent mauvais", "En tas, sous l'endroit où elle dort ou entre"],
                ],
              },
            },
            "Posez une pièce de 10 cents à côté, sans toucher aux crottes. Elle a 18 mm de large. Une crotte de rat est à peu près aussi longue que la pièce, et une crotte de souris en fait le tiers ou moins.",
            "Entre les deux tailles, il peut s'agir d'un jeune rat. Prenez une photo avec la pièce et [envoyez-la-nous](whatsapp). Pour de petits points noirs, regardez plutôt [comment identifier une coquerelle](guide/identify-cockroaches).",
          ],
        },
        {
          heading: 'Ce que les crottes vous apprennent',
          blocks: [
            {
              list: [
                "Ne vous fiez pas à leur nombre. Une seule souris en laisse de 50 à 60 par jour, et un rat de 40 à 50.",
                "Des grosses et des très petites au même endroit indiquent des adultes et des jeunes.",
                "Une crotte verte ou rouge peut venir d'un rongeur qui a mangé du poison.",
                "Un tas dans l'entretoit, sous une fente du toit, fait penser à des chauves-souris.",
              ],
            },
            "Pour savoir si elles sont récentes, nettoyez tout, puis revenez voir le lendemain. Si de nouvelles crottes sont apparues, l'animal est encore là.",
          ],
        },
        {
          heading: 'Nettoyer des crottes de souris ou de rat',
          blocks: [
            "Le but est de ne pas soulever de poussière. Pour une petite quantité, il vous faut des gants de caoutchouc ou de plastique, du papier absorbant, des sacs et un désinfectant. Dans un endroit fermé, comme un vide sanitaire ou un cabanon, portez un masque N95.",
            {
              steps: [
                'Ouvrez portes et fenêtres, puis sortez de la pièce pendant 30 minutes.',
                "Préparez une part d'eau de Javel pour neuf parts d'eau, ou prenez un désinfectant homologué par Santé Canada. Ne mélangez jamais l'eau de Javel avec un autre nettoyant.",
                "Vaporisez les crottes, le nid et la surface autour jusqu'à ce que tout soit bien mouillé.",
                'Attendez 10 minutes.',
                'Ramassez avec du papier absorbant. Mettez le tout dans deux sacs de plastique bien fermés.',
                'Passez une vadrouille humide avec le même désinfectant.',
                "Lavez vos gants avant de les enlever, puis lavez-vous les mains au savon.",
              ],
            },
            "Le balai et l'aspirateur envoient des particules dans l'air. L'[Agence de la santé publique du Canada](https://www.canada.ca/fr/sante-publique/services/maladies/hantavirus/prevention-infection-hantavirus.html) demande de ne pas s'en servir.",
          ],
        },
        {
          heading: 'Tapis, vêtements, nourriture et conduits',
          blocks: [
            {
              table: {
                caption: "Quoi faire selon l'objet",
                head: ['Où sont les crottes', 'Quoi faire'],
                rows: [
                  ['Tapis ou divan', 'Shampoing désinfectant ou nettoyeur à vapeur, après avoir ramassé les crottes mouillées'],
                  ['Vêtements, literie, toutous', "Lavage à l'eau chaude, puis sécheuse à température élevée"],
                  ['Boîtes de carton', 'Aux ordures'],
                  ['Livres et papiers', 'Quelques heures au soleil, ou au moins 3 semaines dans une pièce sans rongeurs'],
                  ['Nourriture ouverte ou emballage percé', 'Aux ordures'],
                  ['Conduits de ventilation', "N'y touchez pas, appelez un exterminateur"],
                ],
              },
            },
            "Pour un entretoit rempli de crottes de chauves-souris, ne grattez rien. Une fois sèches, elles tombent en poussière et peuvent contenir des champignons microscopiques. Le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/nettoyage-d-un-milieu-contamine-par-des-excrements-de-chauves-souris) recommande de confier les grandes quantités à des spécialistes.",
          ],
        },
        {
          heading: 'Le risque pour la santé',
          blocks: [
            "L'hantavirus est rare au Québec : [six cas depuis 2005](https://www.quebec.ca/sante/problemes-de-sante/a-z/hantavirus). Il s'attrape surtout en respirant des particules de crottes, d'urine ou de salive d'un rongeur infecté.",
            "Au Canada, c'est la souris sylvestre qui le porte le plus souvent. Elle a le ventre blanc et vit près des champs et des boisés. Soyez donc plus prudent en ouvrant un chalet ou une remise au printemps que devant trois crottes sous un évier en ville. Les étapes de nettoyage restent les mêmes.",
            "Les symptômes arrivent de 1 à 8 semaines plus tard : fièvre, maux de tête, douleurs musculaires, parfois des nausées. La toux et la difficulté à respirer peuvent suivre. Si ça vous arrive après un contact avec des rongeurs ou leurs crottes, consultez rapidement et dites-le.",
          ],
        },
        {
          heading: 'Après le nettoyage',
          blocks: [
            "Suivez les étapes pour [se débarrasser des souris](guide/get-rid-of-mice) ou pour [se débarrasser des rats](guide/get-rid-of-rats), car les trappes ne sont pas les mêmes.",
            "Appelez-nous si les crottes reviennent après deux semaines de trappes ou si ce sont des crottes de rat. L'[inspection est gratuite](quote). Le traitement commence à 120 $ pour les [souris](pest/mice) comme pour les [rats](pest/rats), taxes incluses.",
          ],
        },
      ],
      faqs: [
        {
          question: "J'ai passé l'aspirateur sur des crottes de souris. Est-ce grave?",
          answer: "Probablement pas. L'hantavirus est rare au Québec, et la souris commune des villes n'en est pas la principale porteuse. Aérez la pièce et désinfectez la surface. Surveillez la fièvre et les douleurs musculaires pendant 8 semaines. Si vous êtes inquiet, appelez Info-Santé au 811.",
        },
        {
          question: "J'ai trouvé une seule crotte de souris. Est-ce que j'ai des souris?",
          answer: "Il y en a au moins une qui est passée. Nettoyez, puis regardez au même endroit le lendemain et derrière les électros. Si rien ne revient en une semaine, elle est probablement repartie. Bouchez quand même les trous de 6 mm et plus.",
        },
        {
          question: "Comment distinguer une crotte de souris d'une crotte de coquerelle?",
          answer: "Avec une lampe de poche et sans la toucher. Celle de la souris n'a pas de lignes. Celle de la coquerelle américaine, la plus grosse, a des lignes dans le sens de la longueur. Les petites coquerelles de cuisine laissent surtout des points foncés.",
        },
        {
          question: 'Peut-on manger ce qui était dans une armoire avec des crottes?',
          answer: "Jetez ce qui était ouvert, souillé ou dans un emballage rongé. Désinfectez la tablette et l'extérieur des conserves et des pots fermés avant de les ouvrir. Rangez ensuite les aliments secs dans du verre ou du métal.",
        },
      ],
    },
    en: {
      title: 'Mouse or rat droppings? Compare and clean up',
      description: 'Mouse droppings are 3 to 6 mm long, rat droppings 13 to 20 mm. See how they differ from cockroach and bat droppings, and how to clean them up step by step.',
      cardText: 'Sizes, a comparison table and the steps to clean up droppings without raising dust.',
      heading: 'Mouse or rat droppings: how to tell the difference',
      summary: 'A mouse dropping is 3 to 6 mm long, like a grain of rice. A rat dropping is 13 to 20 mm, about the size of an olive pit. Before you clean, wet them with disinfectant and wait 10 minutes. Do not sweep.',
      sections: [
        {
          heading: 'Compare the size and location',
          blocks: [
            {
              table: {
                caption: 'Whose droppings are these?',
                head: ['Animal', 'Size', 'Appearance', 'Where you find them'],
                rows: [
                  ['Mouse', '3 to 6 mm', 'Dark, shaped like a grain of rice', 'Drawers, under the sink, behind the stove'],
                  ['Norway rat', '13 to 20 mm', 'Dark and cylindrical, like an olive pit', 'Basement, along walls, near drains'],
                  ['Cockroach', 'Specks', 'Dark dots or smears', 'Behind drawers, under the counter, at the back of cabinets'],
                  ['Bat', 'Like a mouse dropping', 'Shiny, crumbles easily, smells bad', 'In a pile, below where it sleeps or gets in'],
                ],
              },
            },
            'Put a dime next to them without touching the droppings. It is 18 mm wide. A rat dropping is about as long as the coin, and a mouse dropping is a third of it or less.',
            'Anything between the two sizes may come from a young rat. Take a photo with the dime and [send it to us](whatsapp). For tiny black dots, see [how to identify a cockroach](guide/identify-cockroaches) instead.',
          ],
        },
        {
          heading: 'What droppings tell you',
          blocks: [
            {
              list: [
                'The number is misleading. One mouse leaves 50 to 60 a day, and one rat 40 to 50.',
                'Large and very small ones in the same place point to adults and young.',
                'A green or red dropping may come from a rodent that ate poison.',
                'A pile in the attic, below a gap in the roof, suggests bats.',
              ],
            },
            'To find out whether they are recent, clean everything up and look again the next day. If there are new droppings, the animal is still around.',
          ],
        },
        {
          heading: 'How to clean up mouse or rat droppings',
          blocks: [
            'The goal is to avoid raising dust. For a small amount you need rubber or plastic gloves, paper towels, bags and a disinfectant. In a closed space such as a crawl space or shed, wear an N95 mask.',
            {
              steps: [
                'Open doors and windows, then leave the room for 30 minutes.',
                'Mix one part bleach with nine parts water, or use a disinfectant approved by Health Canada. Never mix bleach with another cleaner.',
                'Spray the droppings, the nest and the surface around them until everything is soaked.',
                'Wait 10 minutes.',
                'Pick everything up with paper towels. Put it all in two plastic bags, closed tightly.',
                'Go over the area with a wet mop and the same disinfectant.',
                'Wash your gloves before you take them off, then wash your hands with soap.',
              ],
            },
            'Brooms and vacuums send particles into the air. The [Public Health Agency of Canada](https://www.canada.ca/en/public-health/services/diseases/hantaviruses/prevention-hantavirus-infection.html) says not to use them.',
          ],
        },
        {
          heading: 'Carpets, clothes, food and air ducts',
          blocks: [
            {
              table: {
                caption: 'What to do with each item',
                head: ['Where the droppings are', 'What to do'],
                rows: [
                  ['Carpet or couch', 'Disinfectant shampoo or a steam cleaner, once the wet droppings are picked up'],
                  ['Clothes, bedding, stuffed animals', 'Hot wash, then the dryer on high'],
                  ['Cardboard boxes', 'Throw them out'],
                  ['Books and papers', 'A few hours in the sun, or at least 3 weeks in a room with no rodents'],
                  ['Open food or a chewed package', 'Throw it out'],
                  ['Ventilation ducts', 'Leave them alone and call an exterminator'],
                ],
              },
            },
            'If an attic is full of bat droppings, do not scrape anything. Once dry, they turn to dust and can contain microscopic fungi. The [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/cleaning-of-an-environment-contaminated-with-bat-droppings) recommends leaving large amounts to specialists.',
          ],
        },
        {
          heading: 'The health risk',
          blocks: [
            'Hantavirus is rare in Quebec, with [six cases since 2005](https://www.quebec.ca/en/health/health-issues/a-z/hantavirus-infection). People mostly catch it by breathing in particles of droppings, urine or saliva from an infected rodent.',
            'In Canada the deer mouse is the usual carrier. It has a white belly and lives near fields and woods. So take more care when you open a cottage or shed in spring than when you find three droppings under a city sink. The cleaning steps stay the same.',
            'Symptoms show up 1 to 8 weeks later: fever, headache, muscle aches and sometimes nausea. Coughing and trouble breathing can follow. If that happens after contact with rodents or their droppings, see a doctor quickly and mention it.',
          ],
        },
        {
          heading: 'After the clean-up',
          blocks: [
            'Once you know which animal you have, follow the steps to [get rid of mice](guide/get-rid-of-mice) or to [get rid of rats](guide/get-rid-of-rats), because the traps are different.',
            'Call us if droppings keep coming back after two weeks of trapping, or if they are from a rat. The [inspection is free](quote). Treatment starts at $120 for [mice](pest/mice) and for [rats](pest/rats), taxes included.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I vacuumed up mouse droppings. Is that serious?',
          answer: 'Probably not. Hantavirus is rare in Quebec, and the common city mouse is not its main carrier. Air out the room and disinfect the surface. Watch for fever and muscle aches over the next 8 weeks. If you are worried, call Info-Santé at 811.',
        },
        {
          question: 'I found one mouse dropping. Do I have mice?',
          answer: 'At least one mouse has been there. Clean up, then check the same spot the next day and look behind the appliances. If nothing new appears in a week, it has probably left. Seal any hole of 6 mm or more anyway.',
        },
        {
          question: 'How do I tell mouse droppings from cockroach droppings?',
          answer: 'Use a flashlight and do not touch them. A mouse dropping has no lines on it. One from an American cockroach, the largest kind, has lines running along its length. The small kitchen cockroaches mostly leave dark specks.',
        },
        {
          question: 'Can I eat food from a cupboard that had droppings in it?',
          answer: 'Throw out anything that was open, soiled or in a chewed package. Disinfect the shelf, and the outside of cans and sealed jars before you open them. After that, store dry food in glass or metal.',
        },
      ],
    },
  },
};

export default mouseOrRatDroppings;
