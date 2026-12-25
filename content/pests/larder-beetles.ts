import type { Pest } from '../types';

const larderBeetles: Pest = {
  updated: '2026-12-25',
  related: ['pest/carpet-beetles', 'pest/cluster-flies', 'guide/dead-mouse-smell', 'pest/mice', 'guide/winter-insects'],
  sources: [
    { label: 'Commission canadienne des grains, dermeste du lard', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/dermeste-lard.html' },
    { label: 'University of Wisconsin, larder beetles', url: 'https://hort.extension.wisc.edu/articles/larder-beetles/' },
    { label: 'Penn State Extension, larder beetle', url: 'https://extension.psu.edu/larder-beetle' },
    { label: 'Penn State Extension, carpet beetle dermatitis', url: 'https://extension.psu.edu/carpet-beetle-dermatitis' },
    { label: 'University of Maine, larder beetles', url: 'https://extension.umaine.edu/ipm/ipddl/publications/5026e/' },
    { label: 'Virginia Tech, larder beetles', url: 'https://www.pubs.ext.vt.edu/ENTO/ento-286/ENTO-286.html' },
  ],
  text: {
    fr: {
      title: "Dermeste du lard : d'où il vient et quoi faire",
      description: "Coléoptère noir à bande pâle ou petit ver brun poilu? Le dermeste du lard se nourrit de moulée, d'insectes ou d'une souris morte. Comment trouver la source.",
      heading: 'Dermeste du lard dans la maison',
      summary: "Le dermeste du lard est un coléoptère noir de 7 à 9 mm avec une bande pâle sur le dos. Sa larve est un petit ver brun poilu. S'il y en a plusieurs, ils ont trouvé à manger : moulée, mouches mortes au grenier ou souris morte. Enlevez la source et ils disparaissent.",
      imageCaption: "La bande pâle marquée de six points noirs suffit pour reconnaître le dermeste du lard adulte.",
      facts: [
        { label: 'Adulte', value: '7 à 9 mm, noir à bande pâle' },
        { label: 'Larve', value: "Brune, poilue, jusqu'à 20 mm" },
        { label: 'Mange', value: 'Moulée, viande séchée, bêtes mortes' },
        { label: 'Cycle', value: 'Environ 2 mois' },
      ],
      signs: [
        {
          title: 'Des adultes aux fenêtres au printemps',
          text: "Ils passent l'hiver à l'abri, puis volent vers la lumière. Un ou deux, ça arrive. S'il en vient toutes les semaines, cherchez ce qu'ils mangent.",
        },
        {
          title: 'Un petit ver brun poilu',
          text: "C'est la larve. Elle a deux épines courbées au bout du corps, bien visibles à la loupe. Celle de l'anthrène est plus courte et rayée.",
        },
        {
          title: 'Des peaux vides et poilues',
          text: "La larve change de peau en grandissant. Un tas de peaux indique que la nourriture est tout près.",
        },
        {
          title: "Des insectes qui tombent d'un luminaire",
          text: "Ils viennent alors du plafond, du grenier ou d'un mur. Il y a souvent des mouches mortes ou une petite carcasse au-dessus.",
        },
      ],
      actNow: [
        "Videz le sac de moulée du chien ou du chat et regardez au fond, puis sous le bac et derrière.",
        "Vérifiez les graines d'oiseaux, les gâteries en viande séchée et le jambon ou le fromage oubliés.",
        "Jetez ce qui est infesté dans un sac fermé, dehors.",
        "Passez l'aspirateur sur les larves et les peaux, puis videz-le à l'extérieur.",
        "Notez où vous en voyez le plus. Cette pièce ou l'espace juste au-dessus est votre première piste.",
      ],
      treatmentHeading: 'Quand appeler un exterminateur',
      treatment: [
        "Si le problème est un sac de moulée, vous venez de le régler. Sans nourriture, ces insectes ne survivent pas, selon l'Université du Wisconsin. Deux dermestes sur un rebord de fenêtre en avril ne justifient pas non plus une visite.",
        "Appelez si vous en trouvez toutes les semaines sans voir pourquoi, s'ils sortent des murs ou des luminaires, ou si ça revient chaque printemps. On cherche ce qui les nourrit et par où c'est entré. S'il s'agit de [souris](pest/mice), on règle d'abord les souris, sinon il y aura une autre carcasse. Pour un écureuil ou un oiseau mort, il faut une compagnie de gestion de la faune.",
        "Oubliez les [bombes insecticides](guide/bug-bombs). Elles n'entrent pas dans les murs, et Santé Canada a révoqué l'homologation de celles qui étaient vendues pour la maison. L'inspection est gratuite, et le prix dépend de l'endroit où se cache leur nourriture.",
      ],
      identification: [
        "On confond souvent le dermeste du lard avec l'[anthrène](pest/carpet-beetles), son petit cousin mangeur de laine. Le dermeste est environ trois fois plus long que l'anthrène moucheté.",
        {
          table: {
            caption: "Dermeste du lard ou anthrène des tapis",
            head: ['Indice', 'Dermeste du lard', 'Anthrène ou attagène'],
            rows: [
              ['Adulte', '7 à 9 mm, noir, bande pâle à six points', 'Environ 2,5 mm et moucheté, ou noir uni de 5 mm au plus'],
              ['Larve', "Jusqu'à 20 mm, poils partout, deux épines au bout", "Anthrène : 3 à 8 mm, rayée, touffes de poils raides. Attagène : lisse, longue touffe au bout"],
              ['Nourriture', 'Moulée, viande séchée, insectes et animaux morts', "Laine, soie, fourrure, plumes, poils d'animaux"],
              ['Endroit', 'Cuisine, grenier, sous un luminaire', 'Garde-robe, tapis, dessous des meubles'],
              ['Lainages', "Seulement s'ils sont tachés de sang ou de gras", 'Oui, il y fait des trous'],
              ['Première chose à faire', 'Trouver le sac, les mouches ou la carcasse', 'Trier les tissus et passer l\'aspirateur'],
            ],
          },
        },
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle en pond plus de 100 dans la nourriture ou tout près. Ils éclosent en deux semaines environ." },
        { title: 'Larve', text: "Elle mange pendant 40 à 50 jours, puis s'éloigne pour se transformer." },
        { title: 'Nymphe', text: "La larve creuse un trou dans le bois, le plâtre ou l'isolant pour s'y cacher. Elle ne mange pas ces matériaux." },
        { title: 'Adulte', text: "Il vole bien et la lumière l'attire. Il passe l'hiver à l'abri et cherche de la nourriture au printemps." },
      ],
      hidingPlaces: [
        'Le sac ou le bac de moulée, au sous-sol ou au garage',
        'Un grenier où les mouches hivernent',
        'Un mur où une souris est morte',
        "La cheminée, si un oiseau y est tombé",
        'Un vieux nid de guêpes ou d\'oiseau sous le toit',
        'Un trophée de chasse, une peau ou des plumes',
      ],
      health: [
        "Les dermestes ne mordent pas les gens, selon une [revue médicale en dermatologie](https://www.mdedge.com/content/whats-eating-you-carpet-beetles-dermestidae). Chez les personnes sensibles, les poils des larves peuvent toutefois causer des boutons qui piquent, irriter le nez et les yeux et parfois déclencher de l'asthme. [Penn State](https://extension.psu.edu/carpet-beetle-dermatitis) précise que ces réactions semblent toucher seulement les personnes exposées pendant des années.",
        "Jetez la nourriture où vous en trouvez, parce qu'elle contient des peaux et des excréments. Pour une éruption ou une irritation des yeux qui dure, appelez Info-Santé au 811. Si quelqu'un a du mal à respirer, faites le 911.",
      ],
      prevention: [
        { title: 'Un bac étanche pour la moulée', text: "Les larves percent le papier et le plastique mince. Un bac rigide à couvercle serré les garde dehors, ou dedans si le sac était déjà infesté." },
        { title: 'Le grenier au printemps', text: "Aspirez les mouches et les coccinelles mortes. Un grenier plein de mouches nourrit des dermestes chaque année." },
        { title: 'Les fentes avant l\'automne', text: "Scellez les murs du sud et de l'ouest d'ici la mi-août, avant l'arrivée des [insectes qui hivernent](guide/winter-insects)." },
        { title: 'Les vieux appâts', text: "Ramassez les appâts à souris périmés et vérifiez les pièges. Le dermeste mange l'appât autant que la souris morte." },
      ],
      extraSections: [
        {
          heading: 'Trouver la source, pièce par pièce',
          blocks: [
            {
              steps: [
                "Commencez par la cuisine et le coin des animaux. L'Université du Maine place la nourriture sèche pour chiens et chats en tête des sources.",
                "Regardez au plafond. Des insectes dans un luminaire ou près d'une trappe pointent vers le grenier.",
                "Montez au grenier avec une lampe et cherchez des mouches mortes, un nid ou une carcasse sur l'isolant.",
                "Suivez votre nez. Une odeur de charogne près d'une plinthe annonce une bête morte. Le guide sur l'[odeur de souris morte](guide/dead-mouse-smell) aide à la localiser.",
                "Faites le tour des objets : tête de chevreuil, tapis de peau, mouches à pêche en plumes.",
              ],
            },
          ],
        },
        {
          heading: 'Quand la source est dans un mur',
          blocks: [
            "L'Université du Wisconsin conseille le plus souvent d'attendre. Une souris finit par être mangée, puis les dermestes s'en vont. Entre-temps, collez du ruban autour des luminaires et des plaques électriques, et aspirez ceux qui passent.",
            "Attendre ne marche pas si la réserve se renouvelle. Des [mouches de grenier](pest/cluster-flies) qui meurent dans le même mur chaque hiver nourrissent une nouvelle génération chaque printemps. Il faut alors boucher l'entrée des mouches.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que le dermeste du lard abîme la maison?',
          answer: "Il peut laisser de petits trous dans le bois ou le plâtre, là où la larve se transforme. Les dégâts de structure que cite l'Université du Wisconsin viennent de poulaillers et d'élevages de visons, où la nourriture ne manque jamais.",
        },
        {
          question: 'Est-ce que ça veut dire que j\'ai des souris?',
          answer: "Pas forcément. La moulée et les mouches mortes sont des causes courantes. Cherchez des crottes de souris avant de conclure.",
        },
        {
          question: 'Y a-t-il des dermestes du lard au Québec?',
          answer: "Oui. La [Commission canadienne des grains](https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/dermeste-lard.html) dit qu'il est largement réparti au Canada et qu'il infeste couramment les habitations. C'est aussi un ravageur important dans les poulaillers.",
        },
        {
          question: 'Combien de temps avant qu\'ils disparaissent?',
          answer: "Le cycle complet prend environ deux mois. Après avoir enlevé la source, vous pouvez donc croiser quelques adultes pendant des semaines. S'il y a encore des larves, il reste de la nourriture quelque part.",
        },
      ],
    },
    en: {
      title: 'Larder beetle: where it comes from and what to do',
      description: 'A black beetle with a light band, or a small hairy brown worm? Larder beetles live on pet food, dead flies or a dead mouse. How to find the source.',
      heading: 'Larder beetles in the house',
      summary: 'A larder beetle is a black beetle with a light band across its back, 7 to 9 mm long. Its larva is a small, hairy brown worm. If you see several, they have found food in your home, such as pet food, dead flies or a dead mouse. Remove it and they die out.',
      imageCaption: 'The light band with six black dots is enough to identify an adult larder beetle.',
      facts: [
        { label: 'Adult', value: '7 to 9 mm, black with a light band' },
        { label: 'Larva', value: 'Brown, hairy, up to 20 mm' },
        { label: 'Eats', value: 'Pet food, dried meat, dead animals' },
        { label: 'Life cycle', value: 'About 2 months' },
      ],
      signs: [
        {
          title: 'Adults at the windows in spring',
          text: 'They spend the winter sheltered, then fly toward light. One or two can happen. If more show up every week, look for what they are eating.',
        },
        {
          title: 'A small, hairy brown worm',
          text: 'This is the larva. It has two curved spines at the tail end, easy to see with a magnifying glass. A carpet beetle larva is shorter and striped.',
        },
        {
          title: 'Empty hairy skins',
          text: 'Larvae shed their skin as they grow. A pile of skins means the food is very close.',
        },
        {
          title: 'Insects falling out of a light fixture',
          text: 'They are coming from the ceiling, the attic or a wall. There are often dead flies or a small carcass above.',
        },
      ],
      actNow: [
        'Empty the bag of dog or cat food and check the bottom, then look under and behind the bin.',
        'Check birdseed, dried meat treats and any forgotten ham or cheese.',
        'Put whatever is infested in a sealed bag outside.',
        'Vacuum up larvae and skins, then empty the vacuum outdoors.',
        'Write down where you see the most. That room, or the space right above it, is your first lead.',
      ],
      treatmentHeading: 'When to call an exterminator',
      treatment: [
        'If the problem was a bag of kibble, you have just solved it. Without food these insects do not survive, according to the University of Wisconsin. Two larder beetles on a windowsill in April do not call for a visit either.',
        'Call if you find them every week without knowing why, if they come out of walls or light fixtures, or if they return each spring. We look for what is feeding them and how it got in. If it is [mice](pest/mice), we deal with the mice first, or there will be another carcass. A dead squirrel or bird is a job for a wildlife company.',
        'Forget [bug bombs](guide/bug-bombs). They do not reach inside walls, and Health Canada has cancelled the registration of the ones sold for home use. The inspection is free, and the price depends on where their food is hidden.',
      ],
      identification: [
        'People often mix up larder beetles and [carpet beetles](pest/carpet-beetles), their smaller wool-eating cousins. A larder beetle is about three times as long as the speckled kind.',
        {
          table: {
            caption: 'Larder beetle or carpet beetle',
            head: ['Clue', 'Larder beetle', 'Carpet beetle'],
            rows: [
              ['Adult', '7 to 9 mm, black, light band with six dots', 'About 2.5 mm and speckled, or plain black and up to 5 mm'],
              ['Larva', 'Up to 20 mm, hairy all over, two spines at the tail', 'Speckled kind: 3 to 8 mm, striped, tufts of stiff hair. Black kind: smooth, long tuft at the tail'],
              ['Food', 'Pet food, dried meat, dead insects and animals', 'Wool, silk, fur, feathers, pet hair'],
              ['Where', 'Kitchen, attic, under a light fixture', 'Closets, carpets, under furniture'],
              ['Woollens', 'Only if stained with blood or grease', 'Yes, it leaves holes'],
              ['First step', 'Find the bag, the flies or the carcass', 'Sort the fabrics and vacuum'],
            ],
          },
        },
      ],
      lifecycle: [
        { title: 'Egg', text: 'A female lays over 100 in the food or right beside it. They hatch in about two weeks.' },
        { title: 'Larva', text: 'It eats for 40 to 50 days, then moves away to transform.' },
        { title: 'Pupa', text: 'The larva bores a hole in wood, plaster or insulation to hide in. It does not eat those materials.' },
        { title: 'Adult', text: 'It flies well and goes to light. It shelters over the winter and looks for food in spring.' },
      ],
      hidingPlaces: [
        'The bag or bin of pet food, in the basement or garage',
        'An attic where flies spend the winter',
        'A wall where a mouse died',
        'A chimney, if a bird fell in',
        'An old wasp or bird nest under the roof',
        'A hunting trophy, a hide or feathers',
      ],
      health: [
        'Larder beetles do not bite people, according to a [dermatology review](https://www.mdedge.com/content/whats-eating-you-carpet-beetles-dermestidae). In sensitive people, though, hairs from the larvae can cause itchy bumps, a runny nose, irritated eyes and sometimes asthma. [Penn State](https://extension.psu.edu/carpet-beetle-dermatitis) says these reactions apparently affect only people exposed for years.',
        'Throw out food you find them in, because it holds shed skins and droppings. For a rash or eye irritation that lasts, call Info-Santé at 811. If someone has trouble breathing, call 911.',
      ],
      prevention: [
        { title: 'A tight bin for pet food', text: 'Larvae chew through paper and thin plastic. A hard bin with a tight lid keeps them out, or keeps them in if the bag was already infested.' },
        { title: 'The attic in spring', text: 'Vacuum up dead flies and ladybugs. An attic full of flies feeds larder beetles every year.' },
        { title: 'Gaps before fall', text: 'Seal the south and west walls by mid-August, before [insects that overwinter](guide/winter-insects) arrive.' },
        { title: 'Old bait', text: 'Pick up expired mouse bait and check your traps. Larder beetles eat the bait as well as the dead mouse.' },
      ],
      extraSections: [
        {
          heading: 'Find the source, room by room',
          blocks: [
            {
              steps: [
                'Start with the kitchen and the pet corner. The University of Maine puts dry dog and cat food at the top of its list of sources.',
                'Look up. Insects in a light fixture or near a hatch point to the attic.',
                'Go into the attic with a flashlight and look for dead flies, a nest or a carcass on the insulation.',
                'Follow your nose. A rotting smell near a baseboard means a dead animal. Our guide to [dead mouse smell](guide/dead-mouse-smell) helps you locate it.',
                'Go around your things, such as a deer head, a hide rug or feathered fishing flies.',
              ],
            },
          ],
        },
        {
          heading: 'When the source is inside a wall',
          blocks: [
            'The University of Wisconsin says waiting is usually best. A mouse eventually gets eaten, and then the beetles leave. In the meantime, tape around light fixtures and electrical plates, and vacuum the ones that get through.',
            'Waiting does not work when the supply renews itself. [Cluster flies](pest/cluster-flies) that die in the same wall every winter feed a new generation every spring. The fix then is to seal the gaps the flies use.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do larder beetles damage the house?',
          answer: 'They can leave small holes in wood or plaster, where the larva transforms. The structural damage mentioned by the University of Wisconsin happened in poultry and mink barns, where the food never runs out.',
        },
        {
          question: 'Does this mean I have mice?',
          answer: 'Not necessarily. Pet food and dead flies are common causes. Look for mouse droppings before you decide.',
        },
        {
          question: 'Are there larder beetles in Quebec?',
          answer: 'Yes. The [Canadian Grain Commission](https://www.canada.ca/en/grain-commission/services/grain-quality/manage-stored-grain/identify-insect/secondary-insect-pests/larder-beetle.html) says they are found across Canada and often infest homes. They are also a serious pest in poultry barns.',
        },
        {
          question: 'How long until they are gone?',
          answer: 'The full life cycle takes about two months, so you may see a few adults for weeks after you remove the source. If you still find larvae, there is food left somewhere.',
        },
      ],
    },
  },
};

export default larderBeetles;
