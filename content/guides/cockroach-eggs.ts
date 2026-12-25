import type { Guide } from '../types';

const cockroachEggs: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'cockroaches',
  related: ['pest/cockroaches', 'guide/identify-cockroaches', 'guide/get-rid-of-cockroaches', 'guide/mouse-or-rat-droppings', 'guide/who-pays-exterminator'],
  sources: [
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: 'Rutgers University, German Cockroach', url: 'https://extension.rutgers.edu/fs1322' },
    { label: 'NC State Extension, Biology and Behavior of the German Cockroach', url: 'https://content.ces.ncsu.edu/biology-behavior-of-the-german-cockroach' },
    { label: 'University of California IPM, Cockroaches', url: 'https://ipm.ucanr.edu/home-and-landscape/cockroaches/' },
    { label: 'University of Kentucky, Cockroach Elimination in Homes and Apartments', url: 'https://entomology.mgcafe.uky.edu/ef614' },
    { label: 'Cornell University, Identifying Your Pest with Poop', url: 'https://blogs.cornell.edu/nysipm/2014/05/28/identifying-your-pest-with-poop/' },
  ],
  text: {
    fr: {
      title: 'Œufs et crottes de coquerelles : à quoi ça ressemble',
      description: "Taille et couleur de l'étui d'œufs selon l'espèce, crottes de coquerelle ou de souris, petites sans ailes, et quoi faire quand vous trouvez un étui.",
      cardText: "Un étui beige de 8 mm ou des points noirs dans l'armoire : ce que vous avez trouvé.",
      heading: 'Comment reconnaître des œufs et des crottes de coquerelles?',
      summary: "Les œufs sont enfermés dans un étui brun ou beige qui a l'air d'un petit haricot sec, long de 6 à 10 mm. Celui de la coquerelle germanique, la petite espèce des cuisines, est beige, mesure 8 mm et contient environ 40 œufs. Ses crottes ressemblent à du poivre. Prenez l'étui en photo, puis aspirez-le.",
      sections: [
        {
          heading: "L'étui d'œufs selon l'espèce",
          blocks: [
            "Vous ne verrez pas d'œufs séparés. La femelle les garde dans un étui, et c'est lui qu'on trouve derrière un tiroir ou sous un meuble.",
            {
              table: {
                caption: "Étuis d'œufs des quatre coquerelles de maison",
                head: ['Espèce', "L'étui", "Nombre d'œufs", 'Où la femelle le laisse'],
                rows: [
                  ['Germanique', 'Beige, 8 mm', 'Environ 40', "Elle le porte au bout du corps et le laisse tomber juste avant l'éclosion"],
                  ['À bandes brunes', 'Brun pâle, environ 6 mm', '[Environ 13](https://extension.psu.edu/brown-banded-cockroaches)', 'Collé sous un meuble, au plafond ou dans un placard'],
                  ['Orientale', 'Brun-rouge foncé, environ 10 mm', '[Environ 16](https://extension.psu.edu/oriental-cockroaches)', "Déposé sans colle, dans un coin abrité près d'une source de nourriture"],
                  ['Américaine', 'Brun, puis noir après un jour ou deux, 8 à 10 mm', '[14 à 16](https://extension.psu.edu/american-cockroaches)', 'Collé sur une surface cachée'],
                ],
              },
            },
            "Posez une pièce de 10 cents à côté. Elle fait 18 mm de large, et l'étui d'une germanique est un peu plus court que la moitié de la pièce. Si vous avez aussi vu l'insecte, comparez-le avec notre guide pour [reconnaître les coquerelles](guide/identify-cockroaches).",
          ],
        },
        {
          heading: "Ce que l'endroit vous apprend",
          blocks: [
            {
              list: [
                "Un étui beige au fond d'une armoire de cuisine vient probablement d'une germanique. Elle le laisse tomber un jour ou deux avant l'éclosion, alors les petites sont peut-être déjà sorties.",
                'Plusieurs étuis collés ensemble sous une commode désignent la coquerelle à bandes brunes. Fouillez la chambre et le salon autant que la cuisine.',
                "Au sous-sol, un étui foncé près d'un drain fait penser à l'orientale ou à l'américaine. Il peut prendre environ deux mois à éclore. Enlevez-le même si vous ne voyez aucune coquerelle.",
              ],
            },
          ],
        },
        {
          heading: "Vous venez de trouver un étui",
          blocks: [
            {
              steps: [
                "Photographiez-le avec une pièce de monnaie avant d'y toucher. Notez aussi où il était, par exemple dans le tiroir du haut de la cuisine.",
                "Aspirez-le. S'il est collé, décollez-le avec une vieille carte de plastique. Santé Canada conseille de plonger ensuite le sac de l'aspirateur dans l'eau savonneuse.",
                'Cherchez-en d\'autres tout près : sous les tiroirs, autour du moteur du frigo, dans les boîtes de carton.',
                "Laissez un piège collant au même endroit pour la nuit. Si une coquerelle s'y prend, vous saurez l'espèce.",
                "Si vous louez, écrivez au propriétaire le jour même et joignez la photo. Notre guide explique [qui paie l'exterminateur](guide/who-pays-exterminator).",
              ],
            },
            "Une femelle germanique produit de 5 à 8 étuis dans sa vie. En jeter un ne règle donc pas le problème. Il faut trouver la cachette et y placer un appât. Notre guide pour [se débarrasser des coquerelles](guide/get-rid-of-cockroaches) explique comment.",
          ],
        },
        {
          heading: 'Crottes de coquerelle ou de souris',
          blocks: [
            {
              table: {
                caption: 'Comparer les crottes avec une lampe de poche, sans y toucher',
                head: ['Indice', 'Coquerelle germanique', 'Coquerelle américaine', 'Souris'],
                rows: [
                  ['Aspect', 'Points noirs comme du poivre, ou taches étalées', 'Grains avec des lignes dans le sens de la longueur', 'Grains lisses de 3 à 6 mm, souvent pointus à un bout'],
                  ['Où', "Pentures, coins d'armoires, derrière les tiroirs", 'Sous-sol, drains, passages de tuyaux', "Tiroirs, sous l'évier, derrière la cuisinière"],
                ],
              },
            },
            "Si vous hésitez, traitez-les comme des crottes de souris. Ne passez ni le balai ni l'aspirateur sur des crottes sèches. Le nettoyage est décrit étape par étape dans le guide sur les [crottes de souris ou de rat](guide/mouse-or-rat-droppings).",
            "Pour des points de coquerelle, notez l'endroit avant de laver. L'odeur de leurs excréments les rassemble, et c'est là que l'appât servira le plus. Des points semblables sur un matelas viennent plutôt de [punaises de lit](pest/bed-bugs).",
          ],
        },
        {
          heading: 'Les petites coquerelles',
          blocks: [
            "À la naissance, une germanique mesure 3 mm et n'a pas d'ailes. Elle est plus foncée que l'adulte, avec une bande pâle au milieu du dos. Elle grandit jusqu'à environ 12 mm avant sa dernière mue. Celle qui est toute blanche vient de muer et fonce en quelques heures.",
            "Les jeunes américaines sont gris-brun, puis brun-rouge. Chez l'espèce à bandes brunes, les deux bandes sont déjà visibles.",
            "Selon l'Université Rutgers, les jeunes forment environ 80 % d'une population qui grandit. Si vous voyez seulement des petites, il y a quand même des adultes pas loin.",
          ],
        },
        {
          heading: 'Pourquoi il faut un suivi',
          blocks: [
            "La femelle qui porte son étui mange peu et évite les endroits découverts. L'appât la manque souvent au premier passage, et elle peut porter ses œufs jusqu'à 30 jours. Vous pouvez donc voir des petites après un traitement qui a bien marché.",
            "Rutgers recommande de vérifier et de retraiter toutes les 2 à 4 semaines, jusqu'à ce qu'un mois complet passe sans en voir ni en capturer une seule. Gardez vos pièges au moins trois mois en tout, le temps qu'une génération passe de l'œuf à l'adulte.",
            "Chez nous, le traitement d'un logement commence à 120 $, taxes incluses, et l'inspection est gratuite. La page sur les [coquerelles](pest/cockroaches) dit comment préparer la cuisine.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Un étui peut-il éclore dans la poubelle?',
          answer: "Oui, selon l'espèce. Séparé de la femelle, celui de la germanique n'éclot en général pas, sauf s'il était à un jour ou deux de l'éclosion. Ceux des trois autres espèces se développent seuls pendant environ un à trois mois. Fermez bien le sac et sortez-le le jour même.",
        },
        {
          question: 'Les œufs et les crottes sont-ils mauvais pour la santé?',
          answer: "Ils contiennent des allergènes, comme les mues. Chez une personne asthmatique, ces débris peuvent provoquer une réaction. Un aspirateur avec filtre HEPA est préférable au balai. Pour une question sur vos symptômes, appelez Info-Santé au 811.",
        },
        {
          question: "Comment des œufs sont-ils arrivés chez moi?",
          answer: "Probablement sur un objet que vous avez rapporté. Santé Canada nomme les vieux meubles, les denrées, les bouteilles vides et les boîtes d'expédition. En immeuble, une femelle peut aussi venir du logement voisin en suivant les tuyaux, avec son étui au bout du corps.",
        },
      ],
    },
    en: {
      title: 'Cockroach eggs and droppings: what they look like',
      description: 'Size and colour of the egg case by species, cockroach or mouse droppings, young ones with no wings, and what to do when you find an egg case at home.',
      cardText: 'A beige case 8 mm long or black specks in the cupboard: work out what you found.',
      heading: 'What do cockroach eggs and droppings look like?',
      summary: 'Cockroach eggs come in a brown or beige case that looks like a small dried bean, 6 to 10 mm long. The one from the German cockroach, the small kitchen species, is beige, 8 mm long and holds about 40 eggs. Its droppings look like ground pepper. Take a photo of the case, then vacuum it up.',
      sections: [
        {
          heading: 'The egg case, species by species',
          blocks: [
            'You will not see single eggs. The female keeps them together in a case, and the case is what turns up behind a drawer or under a dresser.',
            {
              table: {
                caption: 'Egg cases of the four household cockroaches',
                head: ['Species', 'The case', 'Eggs inside', 'Where the female leaves it'],
                rows: [
                  ['German', 'Beige, 8 mm', 'About 40', 'Carried at the tip of her body and dropped just before it hatches'],
                  ['Brown-banded', 'Light brown, about 6 mm', '[About 13](https://extension.psu.edu/brown-banded-cockroaches)', 'Glued under furniture, on a ceiling or in a closet'],
                  ['Oriental', 'Dark reddish brown, about 10 mm', '[About 16](https://extension.psu.edu/oriental-cockroaches)', 'Left loose in a sheltered spot near food'],
                  ['American', 'Brown, then black after a day or two, 8 to 10 mm', '[14 to 16](https://extension.psu.edu/american-cockroaches)', 'Glued to a hidden surface'],
                ],
              },
            },
            'Put a dime next to it. A dime is 18 mm across, and a German egg case is a little shorter than half its width. If you saw the insect too, compare it with our guide to [cockroach species](guide/identify-cockroaches).',
          ],
        },
        {
          heading: 'What the location tells you',
          blocks: [
            {
              list: [
                'A beige case at the back of a kitchen cupboard is probably from a German cockroach. She drops it a day or two before it hatches, so the young may already be out.',
                'Several cases stuck together under a dresser point to brown-banded cockroaches. Search the bedroom and living room as carefully as the kitchen.',
                'In a basement, a dark case near a drain suggests an Oriental or American cockroach. It can take about two months to hatch. Remove it even if you have not seen a live one.',
              ],
            },
          ],
        },
        {
          heading: 'You just found an egg case',
          blocks: [
            {
              steps: [
                'Photograph it beside a coin before you touch it. Write down where it was too, such as the top kitchen drawer.',
                'Vacuum it up. If it is glued down, scrape it off with an old plastic card. Health Canada says to put the vacuum bag in soapy water afterward.',
                'Look for more close by: under drawers, around the fridge motor, in cardboard boxes.',
                'Leave a sticky trap in the same spot overnight. If it catches one, you will know the species.',
                'If you rent, write to your landlord the same day and attach the photo. Our guide covers [who pays the exterminator](guide/who-pays-exterminator).',
              ],
            },
            'A German female makes 5 to 8 egg cases in her life, so throwing one out will not end it. The hiding place has to be found and baited. Our guide on [getting rid of cockroaches](guide/get-rid-of-cockroaches) shows how.',
          ],
        },
        {
          heading: 'Cockroach droppings or mouse droppings',
          blocks: [
            {
              table: {
                caption: 'Compare them with a flashlight, without touching',
                head: ['Clue', 'German cockroach', 'American cockroach', 'Mouse'],
                rows: [
                  ['Look', 'Black specks like pepper, or smears', 'Grains with ridges along their length', 'Smooth grains, 3 to 6 mm, often pointed at one end'],
                  ['Where', 'Hinges, cupboard corners, behind drawers', 'Basements, drains, pipe openings', 'Drawers, under the sink, behind the stove'],
                ],
              },
            },
            'If you cannot decide, treat them as mouse droppings. Do not sweep or vacuum them dry. The cleaning steps are in our guide to [mouse and rat droppings](guide/mouse-or-rat-droppings).',
            'With cockroach specks, note the spot before you wash it. The smell of their droppings draws them together, so that is the best place for bait. Similar black dots on a mattress are more likely from [bed bugs](pest/bed-bugs).',
          ],
        },
        {
          heading: 'What young cockroaches look like',
          blocks: [
            'A German cockroach is 3 mm long when it hatches and has no wings. It is darker than an adult, with a pale stripe down the middle of its back, and reaches about 12 mm before its last moult. A pure white one has just shed its skin and will darken within hours.',
            'Young American cockroaches are greyish brown, then reddish brown. Brown-banded ones already show the two bands.',
            'Rutgers University says young ones make up about 80% of a growing population. If small ones are all you see, there are adults nearby anyway.',
          ],
        },
        {
          heading: 'Why a follow-up is needed',
          blocks: [
            'A female carrying an egg case eats little and stays out of the open. Bait often misses her the first time, and she can carry the eggs for up to 30 days. So small cockroaches can show up after a treatment that worked.',
            'Rutgers recommends checking and treating again every 2 to 4 weeks until a full month goes by with none seen or trapped. Keep your traps out for at least three months in all, which is about how long one generation takes to go from egg to adult.',
            'Our treatment for an apartment starts at $120, taxes included, and the inspection is free. The [cockroach page](pest/cockroaches) explains how to get the kitchen ready.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can an egg case hatch in the garbage?',
          answer: 'Yes, depending on the species. Once separated from the female, a German egg case usually does not hatch unless it was within a day or two of hatching. Cases from the other three develop on their own for roughly one to three months. Seal the bag and take it out the same day.',
        },
        {
          question: 'Are cockroach eggs and droppings bad for your health?',
          answer: 'They contain allergens, and so do shed skins. In someone with asthma, that debris can set off a reaction. A vacuum with a HEPA filter is better than a broom. If you have a question about symptoms, call Info-Santé at 811.',
        },
        {
          question: 'How did cockroach eggs get into my home?',
          answer: 'Probably on something you brought home. Health Canada lists old furniture, groceries, empty bottles and shipping boxes. In an apartment building, a female can also walk over from the next unit along the pipes, still carrying her egg case.',
        },
      ],
    },
  },
};

export default cockroachEggs;
