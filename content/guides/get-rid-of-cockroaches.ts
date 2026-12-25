import type { Guide } from '../types';

const getRidOfCockroaches: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'cockroaches',
  imageAlt: {
    fr: "Gros plan d'une grosse coquerelle brun-rouge posée sur du bois",
    en: 'Close-up of a large reddish-brown cockroach on a piece of wood',
  },
  related: ['pest/cockroaches', 'guide/identify-cockroaches', 'guide/who-pays-exterminator', 'prices'],
  sources: [
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: 'Santé publique de Montréal, pesticides en vente libre (PDF)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_DepliantPesticides_FR.pdf' },
    { label: "Gouvernement du Québec, gestion parasitaire à l'intérieur des habitations (PDF)", url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf' },
    { label: 'University of California IPM, Cockroaches', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7467.html' },
    { label: 'NC State Extension, Biology and Behavior of the German Cockroach', url: 'https://content.ces.ncsu.edu/biology-behavior-of-the-german-cockroach' },
    { label: 'BMC Public Health, study of bug bombs in infested homes (2019)', url: 'https://doi.org/10.1186/s12889-018-6371-z' },
  ],
  text: {
    fr: {
      title: 'Comment se débarrasser des coquerelles à Montréal',
      description: "Où poser les pièges, comment placer l'appât en gel, combien de jours attendre et quand appeler. Les étapes dans l'ordre pour un logement à Montréal.",
      cardText: "Pièges, ménage, appât : l'ordre à suivre et le temps d'attente à chaque étape.",
      heading: 'Comment se débarrasser des coquerelles dans un logement?',
      summary: "Posez des pièges collants pour savoir où elles se cachent, retirez la nourriture et l'eau, puis placez l'appât aux mêmes endroits. N'utilisez pas d'aérosol. En immeuble, avisez le propriétaire dès la première coquerelle, car les logements voisins doivent être vérifiés aussi.",
      sections: [
        {
          heading: 'Avisez le propriétaire avant de traiter',
          blocks: [
            "Si la colonie vit aussi chez le voisin, un appât dans votre cuisine ne suffira pas. La santé publique de Montréal recommande de traiter [tout le bâtiment](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf), et c'est au propriétaire de faire venir une entreprise.",
            "Écrivez-lui le jour même, avec une photo, la date et la pièce. S'il ne répond pas, envoyez une lettre recommandée qui fixe un délai, par exemple une semaine après la réception. L'étape suivante est une plainte au 311. Notre guide [qui doit payer l'exterminateur](guide/who-pays-exterminator) explique la suite.",
            "La santé publique déconseille d'appliquer soi-même des pesticides en vente libre contre les coquerelles. Les pièges et le ménage décrits plus bas n'en contiennent pas. L'appât, lui, est un pesticide. Si vous en posez un, choisissez un produit avec un numéro d'homologation de Santé Canada et suivez l'étiquette.",
          ],
        },
        {
          heading: 'Trouvez où elles se cachent',
          blocks: [
            {
              steps: [
                'Achetez assez de pièges collants pour chaque coin de la cuisine et pour la salle de bain.',
                "Posez-les au sol, collés au mur : derrière le frigo, à côté de la cuisinière, sous l'évier. Mettez-en aussi dans les armoires.",
                'Numérotez-les pour savoir lequel se remplit.',
                'Regardez-les chaque jour pendant quelques jours. Beaucoup de coquerelles se font prendre dans les 24 premières heures.',
                "Notez les deux ou trois pièges les plus pleins. L'appât ira là.",
              ],
            },
            "Cherchez aussi de petites taches foncées derrière les tiroirs, sous le comptoir et au fond des armoires. Ce sont des excréments. Leur odeur attire les autres coquerelles, alors l'endroit est bon pour un appât.",
            "Un bocal peut remplacer le piège du commerce. Santé Canada suggère de coller du ruban à masquer à l'extérieur pour qu'elles grimpent, d'enduire l'intérieur de gelée de pétrole et de mettre un morceau de pain au fond. Noyez les prises dans l'eau savonneuse ou congelez le bocal au moins 24 heures.",
          ],
        },
        {
          heading: "Retirez la nourriture et l'eau",
          blocks: [
            "Une coquerelle qui trouve du gras sous la cuisinière s'intéressera moins à l'appât. Faites ce ménage la veille.",
            {
              list: [
                'Avancez la cuisinière et dégraissez les côtés, le mur et le plancher.',
                "Passez l'aspirateur dans les fentes et le long des plinthes. Vous ramasserez aussi des mues et des capsules d'œufs. Videz le sac dans de l'eau savonneuse.",
                'Mettez farine, céréales et nourriture pour animaux dans des pots de verre ou de plastique fermés.',
                "Faites réparer la fuite sous l'évier et lavez la vaisselle avant la nuit.",
                'Sortez les déchets chaque jour, dans un sac fermé.',
              ],
            },
          ],
        },
        {
          heading: "Placez l'appât, puis laissez-le travailler",
          blocks: [
            {
              steps: [
                "Mettez de petites quantités de gel à plusieurs endroits, dans les fissures et les coins près de vos pièges les plus pleins. L'appât ne les attire pas de loin.",
                'Gardez le gel et les stations hors de portée des enfants et des animaux, et loin des surfaces où vous cuisinez.',
                "Ne vaporisez rien autour. Un aérosol repousse les coquerelles de l'endroit où vous voulez les voir manger.",
                'Vérifiez le gel chaque semaine. Il durcit avec le temps et doit alors être remplacé.',
              ],
            },
            "Une femelle qui porte sa capsule d'œufs mange peu et évite les espaces ouverts. Elle échappe souvent à l'appât au début, et ses petits sortent plus tard. Ne retirez donc pas tout après une semaine.",
            {
              table: {
                caption: "Ce qui devrait se passer après la pose de l'appât",
                head: ['Moment', 'Ce que vous voyez', 'Quoi faire'],
                rows: [
                  ['2 à 4 jours', 'Les premières coquerelles mortes', "Passez l'aspirateur, sans toucher à l'appât"],
                  ['Après 7 jours', 'Moins de captures dans les pièges', 'Remplacez le gel durci'],
                  ['3 à 4 semaines', "Des petites sans ailes, d'environ 3 mm", "Des œufs ont éclos : gardez de l'appât frais"],
                  ['3 mois', 'Des pièges qui restent vides', 'Vous pouvez arrêter'],
                ],
              },
            },
            "Trois mois, c'est long, mais la coquerelle germanique met de 70 à 100 jours pour passer de l'œuf à l'adulte. Des pièges qui restent vides pendant tout un cycle sont la meilleure preuve que vous puissiez obtenir vous-même.",
          ],
        },
        {
          heading: "Ce qui aggrave l'infestation",
          blocks: [
            "La bombe insecticide, ou brumisateur, est le pire achat. Des chercheurs en ont testé dans 20 logements infestés. Le nombre de coquerelles n'a pas baissé, et l'insecticide s'est déposé partout dans la cuisine. Dans 10 autres logements, un appât en gel vendu à un prix semblable a nettement réduit leur nombre ([étude de 2019](https://doi.org/10.1186/s12889-018-6371-z)). Au Québec, le brumisateur est d'ailleurs interdit à l'intérieur d'une habitation.",
            "L'aérosol ordinaire en fait fuir une partie, parfois jusque chez le voisin. La craie insecticide contient une substance très toxique qui a valu un avis de Santé Canada. Oubliez aussi les mélanges maison à l'acide borique : Santé Canada demande de [ne pas en fabriquer](https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html).",
          ],
        },
        {
          heading: 'Le moment de nous appeler',
          blocks: [
            {
              list: [
                'Les pièges sont aussi pleins après deux semaines qu\'au premier jour.',
                "Vous en voyez en plein jour. Elles sortent la nuit, sauf quand elles sont trop nombreuses pour leur cachette.",
                'Vous en attrapez dans plus d\'une pièce, ou un voisin en a aussi.',
                "Quelqu'un chez vous fait de l'asthme. La poussière contaminée par leurs excréments peut l'aggraver.",
              ],
            },
            "On place l'appât en gel dans les fissures et derrière les électros. Pour un logement, le prix commence à 120 $, taxes incluses, et l'inspection est gratuite. Vous pouvez [demander une soumission](quote) ou voir comment se passe un [traitement contre les coquerelles](pest/cockroaches).",
          ],
        },
      ],
      faqs: [
        {
          question: "J'ai vu une seule coquerelle, est-ce grave?",
          answer: "Peut-être pas, mais vérifiez le soir même. Elles vivent la nuit, alors celle que vous avez vue n'est pas forcément seule. Posez des pièges pendant une semaine et servez-vous de notre guide pour [reconnaître les coquerelles](guide/identify-cockroaches). Une espèce des bois entre parfois par accident et ne s'installe pas.",
        },
        {
          question: 'Est-ce que le froid tue les coquerelles?',
          answer: "Oui, s'il dure. Santé Canada parle de -8 °C pendant au moins 24 heures, de préférence une semaine. C'est pratique pour un grille-pain débranché et emballé dans un sac. Utilisez le congélateur plutôt que le balcon, où la température peut remonter en après-midi.",
        },
        {
          question: 'Comment éviter d\'en apporter dans un nouveau logement?',
          answer: "Elles voyagent dans les boîtes, les emballages de nourriture et les meubles usagés. Prenez des boîtes neuves, inspectez le dessous des meubles et l'arrière des petits électros, puis passez l'aspirateur dans les armoires avant d'y ranger quoi que ce soit.",
        },
        {
          question: 'Faut-il sortir pendant le traitement?',
          answer: "Oui, quand on applique un pesticide. Au Québec, seules les personnes qui font l'application peuvent être sur place, et les animaux doivent sortir aussi. Le technicien vous dit quand vous pouvez rentrer.",
        },
      ],
    },
    en: {
      title: 'How to get rid of cockroaches in a Montreal apartment',
      description: 'Where to set traps, how to place gel bait, how many days to wait and when to call. Every step in order, written for a Montreal apartment.',
      cardText: 'Traps, cleaning, bait: what to do first and how long to wait at each step.',
      heading: 'How do I get rid of cockroaches in my apartment?',
      summary: 'Set sticky traps to find where they hide, take away food and water, then put bait in those same spots. Do not use a spray. In an apartment building, tell your landlord as soon as you see one, because the units around yours need to be checked too.',
      sections: [
        {
          heading: 'Tell your landlord before you treat',
          blocks: [
            "If cockroaches are also living next door, bait in your kitchen will not be enough. Montreal's public health department recommends treating [the whole building](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf), and bringing in a company is the landlord's job.",
            'Write the same day, with a photo, the date and the room. If you hear nothing, send a registered letter that sets a deadline, for example one week after it is received. After that, file a complaint with 311. Our guide on [who pays the exterminator](guide/who-pays-exterminator) covers the rest.',
            'Public health advises against applying store-bought pesticides yourself for cockroaches. The traps and cleaning below contain none. Bait is a pesticide, though. If you put some out, pick a product with a Health Canada PCP number and follow the label.',
          ],
        },
        {
          heading: 'Find out where they hide',
          blocks: [
            {
              steps: [
                'Buy enough sticky traps for each corner of the kitchen, plus the bathroom.',
                'Lay them on the floor, touching the wall: behind the fridge, beside the stove, under the sink. Put a few in the cupboards too.',
                'Number them so you know which ones fill up.',
                'Look at them every day for several days. Many cockroaches get caught in the first 24 hours.',
                'Note the two or three fullest traps. That is where the bait will go.',
              ],
            },
            'Look for small dark specks behind drawers, under the counter and at the back of cupboards. Those are droppings. The smell draws other cockroaches, which makes it a good place for bait.',
            'A jar can replace a store-bought trap. Health Canada suggests masking tape on the outside so they can climb, petroleum jelly on the inside so they cannot get out, and a piece of bread at the bottom. Drown what you catch in soapy water, or freeze the jar for at least 24 hours.',
          ],
        },
        {
          heading: 'Take away food and water',
          blocks: [
            'A cockroach with grease to eat under the stove has less interest in your bait. Do this cleaning the day before.',
            {
              list: [
                'Pull out the stove and degrease its sides, the wall and the floor.',
                'Vacuum the cracks and along the baseboards. You will pick up shed skins and egg cases too. Empty the bag into soapy water.',
                'Move flour, cereal and pet food into closed glass or plastic containers.',
                'Get the leak under the sink fixed, and wash the dishes before bed.',
                'Take the garbage out every day in a tied bag.',
              ],
            },
          ],
        },
        {
          heading: 'Place the bait, then leave it alone',
          blocks: [
            {
              steps: [
                'Put small amounts of gel in several places, in cracks and corners near your fullest traps. Bait does not draw them from across the room.',
                'Keep gel and bait stations out of reach of children and pets, and away from surfaces where you cook.',
                'Spray nothing nearby. A spray drives cockroaches away from the spot where you want them to eat.',
                'Check the gel once a week. It hardens over time and then needs replacing.',
              ],
            },
            'A female carrying an egg case eats little and avoids open spaces. Bait often misses her at first, and her young come out later. So do not pack everything up after a week.',
            {
              table: {
                caption: 'What should happen after you put bait out',
                head: ['When', 'What you see', 'What to do'],
                rows: [
                  ['2 to 4 days', 'The first dead cockroaches', 'Vacuum them up, leave the bait'],
                  ['After 7 days', 'Fewer in the traps', 'Replace gel that has hardened'],
                  ['3 to 4 weeks', 'Tiny ones with no wings, about 3 mm', 'Eggs have hatched: keep the bait fresh'],
                  ['3 months', 'Traps that stay empty', 'You can stop'],
                ],
              },
            },
            'Three months sounds long, but a German cockroach takes 70 to 100 days to go from egg to adult. Traps that stay empty for a full cycle are the strongest proof you can get at home.',
          ],
        },
        {
          heading: 'What makes it worse',
          blocks: [
            'Bug bombs are the worst thing to buy. Researchers tested them in 20 infested homes. Cockroach numbers did not drop, and insecticide settled all over the kitchen. In 10 other homes, gel bait sold at a similar price cut the numbers sharply ([2019 study](https://doi.org/10.1186/s12889-018-6371-z)). Quebec also bans foggers inside homes.',
            'An ordinary spray can sends some of them running, sometimes into the unit next door. Insecticide chalk contains a highly toxic substance and has been the subject of a Health Canada advisory. Skip homemade boric acid mixes as well: Health Canada says [not to make them](https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html).',
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            {
              list: [
                'After two weeks, the traps are as full as on the first day.',
                'You see them in daylight. They come out at night unless there are too many for the hiding place.',
                'You catch them in more than one room, or a neighbour has them too.',
                'Someone at home has asthma. Dust carrying their droppings can make it worse.',
              ],
            },
            'We place gel bait in the cracks and behind the appliances. An apartment starts at $120, taxes included, and the inspection is free. You can [ask for a quote](quote) or read how a [cockroach treatment](pest/cockroaches) works.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I saw one cockroach. Should I worry?',
          answer: 'Maybe not, but check the same night. They are active after dark, so the one you saw may have company. Leave traps out for a week and compare what you catch with our guide to [cockroach species](guide/identify-cockroaches). One outdoor species wanders in by accident and does not settle.',
        },
        {
          question: 'Does cold kill cockroaches?',
          answer: 'Yes, if it lasts. Health Canada gives -8 °C for at least 24 hours, and preferably up to a week. That works well for an unplugged toaster in a sealed bag. Use the freezer instead of the balcony, where it can warm up in the afternoon.',
        },
        {
          question: 'How do I avoid bringing them to a new place?',
          answer: 'They travel in boxes, food packaging and used furniture. Use new boxes, check under furniture and behind small appliances, and vacuum the new cupboards before you put anything away.',
        },
        {
          question: 'Do I have to leave during the treatment?',
          answer: 'Yes, when a pesticide is applied. In Quebec, only the people doing the application may be there, and pets have to be out too. The technician tells you when you can go back in.',
        },
      ],
    },
  },
};

export default getRidOfCockroaches;
