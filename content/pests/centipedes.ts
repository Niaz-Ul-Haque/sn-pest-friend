import type { Pest } from '../types';

const centipedes: Pest = {
  updated: '2026-12-24',
  related: ['pest/silverfish', 'pest/woodlice', 'pest/spiders', 'pest/cockroaches'],
  sources: [
    { label: 'Santé Canada, scolopendres, mille-pattes et cloportes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/scolopendres-mille-pattes-et-cloportes.html' },
    { label: 'Health Canada, centipedes, millipedes, sowbugs and pillbugs', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/centipedes-millipedes-sowbugs-pillbugs.html' },
    { label: 'Penn State Extension, house centipedes', url: 'https://extension.psu.edu/house-centipedes' },
    { label: 'Animal Diversity Web, Scutigera coleoptrata', url: 'https://animaldiversity.org/accounts/Scutigera_coleoptrata/' },
    { label: 'Santé publique de Montréal, humidité et santé respiratoire', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf' },
  ],
  text: {
    fr: {
      title: 'Scutigère : le mille-pattes de maison à Montréal',
      description: "Le mille-pattes rapide sur le mur du sous-sol est une scutigère. Ce qu'on risque, pourquoi elle est là et quoi faire avant de payer un traitement.",
      heading: 'Scutigères, les mille-pattes de la maison',
      summary: "Le mille-pattes à longues pattes qui file sur le mur est une scutigère. Elle ne cherche pas à mordre et perce rarement la peau. En voir souvent veut dire que la pièce est humide et que des insectes y vivent aussi. Commencez par assécher.",
      imageAlt: 'Scutigère véloce, le mille-pattes de maison aux longues pattes rayées',
      imageCaption: 'La scutigère a 15 paires de longues pattes rayées.',
      facts: [
        { label: 'Taille', value: '2,5 à 5 cm, sans les pattes' },
        { label: 'Pattes', value: '15 paires, rayées' },
        { label: 'Danger', value: "Morsure rare, comme une piqûre d'abeille" },
        { label: 'Où', value: 'Sous-sol, salle de bain, drains' },
      ],
      signs: [
        {
          title: 'Une course quand vous allumez',
          text: "Elle sort la nuit. Vous la voyez surtout en descendant au sous-sol ou en entrant dans la salle de bain, au moment où elle file vers une fente.",
        },
        {
          title: 'Des petites avec moins de pattes',
          text: "À l'éclosion, une scutigère a seulement 4 paires de pattes et en gagne à chaque mue. Si vous en voyez des petites, elles se reproduisent dans la maison.",
        },
        {
          title: 'Toujours près du même drain',
          text: "Le drain de plancher sec, le puisard et la fissure de la dalle sont leurs entrées habituelles. Notez l'endroit exact.",
        },
        {
          title: 'Des insectes dans la même pièce',
          text: "Des poissons d'argent, des araignées ou des [coquerelles](pest/cockroaches). Elle en mange, et elle reste tant qu'il y en a.",
        },
      ],
      actNow: [
        "Achetez un hygromètre à la quincaillerie et lisez l'humidité du sous-sol. En période de chauffage, la santé publique de Montréal recommande 50 % au maximum.",
        "Mettez le déshumidificateur en marche, ou au moins un petit ventilateur dans le coin le plus humide.",
        'Posez un morceau de moustiquaire sur le drain de plancher.',
        "Placez quelques pièges collants le long des murs du sous-sol. Ce qui s'y prend vous montrera ce que la scutigère mange.",
        "Aspirez celles que vous voyez, ou sortez-les avec un verre et une feuille de papier.",
      ],
      treatment: [
        "[Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/scolopendres-mille-pattes-et-cloportes.html) ne recommande pas d'insecticide contre les scutigères à l'intérieur. Elles sèchent et meurent quand la pièce est assez sèche. Une ou deux par mois au sous-sol ne valent donc pas une visite payante.",
        "Appelez-nous si vous en voyez encore toutes les semaines après avoir asséché le sous-sol, ou si vos pièges attrapent des coquerelles. On inspecte le sous-sol, les drains et les fissures, on identifie les insectes qu'elles mangent et on traite ceux-là en priorité. S'il faut un produit contre ces insectes, il est homologué par Santé Canada, appliqué dans les fissures selon son étiquette, et tout le monde sort pendant l'application.",
        "Avant notre passage, dégagez les murs du sous-sol et le tour du drain, gardez vos pièges collants pour qu'on les examine, et dites-nous où l'eau s'infiltre quand il pleut.",
      ],
      identification: [
        "La scutigère a le corps plat, jaune sale, avec trois lignes foncées sur le dos. Avec les pattes et les antennes, elle paraît faire 8 à 10 cm. En français, « mille-pattes » désigne plutôt une autre bête, lente et ronde, qui arrive du jardin.",
        {
          table: {
            caption: "Scutigère, mille-pattes, poisson d'argent ou cloporte",
            head: ['Animal', 'Pattes', 'Corps', 'Comportement'],
            rows: [
              ['Scutigère', '15 paires, très longues', 'Plat, trois lignes foncées', 'Court très vite sur les murs'],
              ['Vrai mille-pattes', 'Deux paires courtes par segment', 'Rond comme un petit ver dur', "S'enroule quand on le dérange"],
              ["[Poisson d'argent](pest/silverfish)", '3 paires, courtes', 'Argenté, trois filaments au bout', 'Se faufile au sol ou dans le bain'],
              ['Cloporte', '7 paires, courtes', 'Ovale, gris, en plaques', 'Lent, caché sous les objets humides'],
            ],
          },
        },
      ],
      lifecycle: [
        { title: 'Œufs', text: 'La femelle pond dans la terre et couvre ses œufs d\'une substance collante. En laboratoire, la moyenne était de 63 œufs par femelle.' },
        { title: 'Jeunes', text: 'Ils naissent avec 4 paires de pattes et restent environ deux semaines près de leur mère. Il leur faut dix mues pour devenir adultes.' },
        { title: 'Adultes', text: 'Une femelle peut vivre plusieurs années dans un bâtiment chauffé.' },
        { title: 'Automne', text: "Quand le temps refroidit, celles qui étaient dehors cherchent un abri et entrent par les fissures du sous-sol." },
      ],
      hidingPlaces: [
        'Fissures de la dalle de béton et joints de dilatation',
        'Pourtour de la pompe de puisard',
        "Drains de plancher dont le siphon est à sec",
        'Murs de blocs de béton, surtout où un tuyau les traverse',
        'Derrière les plinthes de la salle de bain',
        "Vide sanitaire et écorce du bois de chauffage",
      ],
      health: [
        "Selon Santé Canada, les crochets de la scutigère ne traversent pas la peau humaine dans la plupart des cas. Au pire, la douleur ressemble à une piqûre d'abeille et passe en quelques heures. Une morsure ne met pas non plus un chat ou un chien en danger.",
        "Elle mange aussi des [punaises de lit](pest/bed-bugs), mais quelques scutigères ne régleront pas une infestation. Si vous avez des piqûres et des taches noires sur le matelas, il vous faut un vrai traitement.",
      ],
      prevention: [
        { title: "Baissez l'humidité", text: "Visez 50 % ou moins pendant la saison de chauffage. Isolez les tuyaux qui suintent et réparez les fuites." },
        { title: 'Bouchez avant l\'automne', text: "Colmatez les fissures de la fondation, le tour des tuyaux et les cadres de fenêtres du sous-sol." },
        { title: 'Fermez les drains', text: "Une grille fine sur le drain de plancher et un couvercle scellé sur le puisard bloquent deux entrées." },
        { title: 'Nettoyez le tour de la maison', text: "Retirez les feuilles mortes, les planches et les pierres collées à la fondation. Le sol doit descendre en s'éloignant du mur." },
        { title: 'Ventilez la salle de bain', text: "Laissez marcher le ventilateur après la douche, jusqu'à ce que le miroir soit sec." },
        { title: 'Éloignez le bois de chauffage', text: "Rentrez seulement ce que vous brûlez dans la journée. Les scutigères voyagent sous l'écorce." },
      ],
      extraSections: [
        {
          heading: "Ce qu'une scutigère dit de votre maison",
          blocks: [
            "Elle reste là où elle trouve de l'humidité et des proies. [Penn State](https://extension.psu.edu/house-centipedes) conseille de chercher ce qu'elle mange quand on en voit souvent, parce que cette proie est parfois un plus gros problème qu'elle. Faites le tour avec une lampe de poche, le soir.",
            {
              list: [
                "Poissons d'argent ou psoques : la pièce est trop humide.",
                'Cloportes : la fondation est mouillée ou fissurée.',
                "Petites coquerelles brunes avec deux lignes foncées derrière la tête : appelez-nous, elles se multiplient vite.",
                "Rien du tout sur les pièges : probablement quelques scutigères de passage.",
              ],
            },
          ],
        },
        {
          heading: 'Vous êtes locataire',
          blocks: [
            "Une infiltration d'eau ou un mur qui suinte ne se règle pas avec un aspirateur. La santé publique de Montréal demande aux occupants d'aviser vite le propriétaire de toute infiltration, et aux propriétaires de trouver la source et de la corriger. Écrivez-lui avec une photo du mur et la lecture de votre hygromètre. Notre guide explique [qui paie l'exterminateur](guide/who-pays-exterminator) si un traitement devient nécessaire.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que la scutigère est dangereuse?',
          answer: "Non. Elle a du venin pour paralyser les insectes, mais ses crochets percent rarement notre peau. Dans le pire des cas, ça fait mal comme une piqûre d'abeille pendant quelques heures.",
        },
        {
          question: 'Pourquoi y a-t-il des mille-pattes dans mon sous-sol?',
          answer: "Parce qu'il est humide et qu'il y a quelque chose à manger. Les scutigères entrent par les fissures, le puisard et les drains de plancher, surtout quand il commence à faire froid. Asséchez le sous-sol, puis bouchez ces entrées.",
        },
        {
          question: 'Faut-il tuer les scutigères?',
          answer: "Vous pouvez les laisser faire. Elles mangent des araignées, des coquerelles, des poissons d'argent et des fourmis. Santé Canada suggère d'ailleurs de les tolérer autant que possible. Si vous n'en voulez pas chez vous, c'est la baisse d'humidité qui les fera partir.",
        },
        {
          question: 'La scutigère peut-elle grimper dans mon lit?',
          answer: "Elle grimpe aux murs, donc c'est possible, mais elle n'a rien à y faire. Elle cherche des insectes et de l'humidité. Écartez le lit du mur si l'idée vous dérange.",
        },
        {
          question: 'Est-ce dangereux pour mon chat ou mon chien?',
          answer: "Santé Canada dit que non, même si l'animal se fait mordre en jouant avec.",
        },
        {
          question: 'Combien coûte un traitement contre les scutigères?',
          answer: "À partir de 100 $ pour un logement, taxes incluses. Si les pièges montrent des coquerelles, c'est leur traitement qu'il vous faut, à partir de 120 $. Voyez la page des [prix](prices).",
        },
      ],
    },
    en: {
      title: 'House Centipedes in Montreal: Harmless or Not?',
      description: 'That fast, leggy thing on the basement wall is a house centipede. Whether it bites, why it is there and what to do before you pay anyone to treat it.',
      heading: 'House centipedes in Montreal homes',
      summary: 'The leggy creature that shoots across the basement wall is a house centipede. It does not go after people and rarely gets through skin. Seeing them often means the room is damp and has insects to eat. Start by drying it out.',
      imageAlt: 'House centipede with long banded legs',
      imageCaption: 'A house centipede has 15 pairs of long, banded legs.',
      facts: [
        { label: 'Size', value: '2.5 to 5 cm, not counting legs' },
        { label: 'Legs', value: '15 pairs, banded' },
        { label: 'Danger', value: 'Bites are rare, like a bee sting' },
        { label: 'Where', value: 'Basement, bathroom, floor drains' },
      ],
      signs: [
        {
          title: 'A dash when the light goes on',
          text: 'They come out at night. You mostly meet them on the way down to the basement or into the bathroom, already running for a crack.',
        },
        {
          title: 'Small ones with fewer legs',
          text: 'A newborn house centipede has only 4 pairs of legs and gains more each time it moults. If you see little ones, they are breeding in the house.',
        },
        {
          title: 'Always near the same drain',
          text: 'A dry floor drain, the sump pit and cracks in the slab are their usual ways in. Note the exact spot.',
        },
        {
          title: 'Insects in the same room',
          text: 'Silverfish, spiders or [cockroaches](pest/cockroaches). House centipedes eat them, and they stay as long as there are some.',
        },
      ],
      actNow: [
        'Buy a humidity gauge at the hardware store and check the basement. During the heating season, Montreal public health recommends 50% at most.',
        'Run a dehumidifier, or at least a small fan in the dampest corner.',
        'Lay a piece of window screen over the floor drain.',
        'Set a few sticky traps along the basement walls. What gets stuck will show you what the centipedes are eating.',
        'Vacuum the ones you see, or carry them out with a glass and a sheet of paper.',
      ],
      treatment: [
        '[Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/centipedes-millipedes-sowbugs-pillbugs.html) does not recommend indoor insecticide for house centipedes. They dry out and die once the room is dry enough. One or two a month in the basement is not worth a paid visit.',
        'Call us if you still see them every week after drying the basement, or if your traps catch cockroaches. We check the basement, drains and cracks, identify the insects they feed on and treat those first. If those insects call for a product, it is registered by Health Canada and applied in cracks according to its label, and everyone leaves during the application.',
        'Before we come, clear the basement walls and the area around the drain, keep your sticky traps so we can look at them, and tell us where water gets in when it rains.',
      ],
      identification: [
        'A house centipede has a flat, dirty yellow body with three dark lines down the back. Counting legs and antennae, it looks 8 to 10 cm long. Its cousin the millipede is slow, round and usually wanders in from the garden.',
        {
          table: {
            caption: 'House centipede, millipede, silverfish or woodlouse',
            head: ['Animal', 'Legs', 'Body', 'Behaviour'],
            rows: [
              ['House centipede', '15 pairs, very long', 'Flat, three dark lines', 'Runs fast, even up walls'],
              ['Millipede', 'Two short pairs per segment', 'Round, like a small hard worm', 'Curls up when disturbed'],
              ['[Silverfish](pest/silverfish)', '3 pairs, short', 'Silver, three bristles at the tail', 'Slips along floors or sits in the tub'],
              ['Woodlouse', '7 pairs, short', 'Oval, grey, in plates', 'Slow, hides under damp objects'],
            ],
          },
        },
      ],
      lifecycle: [
        { title: 'Eggs', text: 'The female lays in soil and covers the eggs with something sticky. In the lab, females averaged 63 eggs each.' },
        { title: 'Young', text: 'They hatch with 4 pairs of legs and stay near their mother for about two weeks. It takes ten moults to become an adult.' },
        { title: 'Adults', text: 'A female can live several years in a heated building.' },
        { title: 'Fall', text: 'When the weather cools, the ones that were outside look for shelter and come in through basement cracks.' },
      ],
      hidingPlaces: [
        'Cracks and expansion joints in the concrete slab',
        'Around the sump pump',
        'Floor drains with a dry trap',
        'Concrete block walls, mostly where a pipe goes through',
        'Behind bathroom baseboards',
        'Crawl spaces and the bark of firewood',
      ],
      health: [
        'Health Canada says a house centipede bite rarely breaks human skin. At worst it feels like a mild bee sting and fades within hours. A bite does not put a cat or a dog in danger either.',
        'They do eat [bed bugs](pest/bed-bugs), but a few centipedes will not clear an infestation. If you have bites and black spots on the mattress, you need a proper treatment.',
      ],
      prevention: [
        { title: 'Bring the humidity down', text: 'Aim for 50% or less in the heating season. Insulate sweating pipes and fix leaks.' },
        { title: 'Seal before fall', text: 'Fill cracks in the foundation, gaps around pipes and the edges of basement windows.' },
        { title: 'Cover the drains', text: 'A fine screen on the floor drain and a sealed lid on the sump pit close two ways in.' },
        { title: 'Clean up around the house', text: 'Take away dead leaves, boards and stones that touch the foundation. The ground should slope away from the wall.' },
        { title: 'Vent the bathroom', text: 'Leave the fan running after a shower until the mirror is dry.' },
        { title: 'Keep firewood away', text: 'Bring in only what you will burn that day. House centipedes ride in under the bark.' },
      ],
      extraSections: [
        {
          heading: 'What a house centipede says about your home',
          blocks: [
            'It stays where it finds moisture and prey. When people see them often, [Penn State](https://extension.psu.edu/house-centipedes) advises finding out what they eat, because the prey can be a bigger problem than the centipede. Go around with a flashlight in the evening.',
            {
              list: [
                'Silverfish or booklice: the room is too humid.',
                'Woodlice: the foundation is wet or cracked.',
                'Small tan cockroaches with two dark lines behind the head: call us, they multiply fast.',
                'Nothing on the traps: probably a few centipedes passing through.',
              ],
            },
          ],
        },
        {
          heading: 'If you rent',
          blocks: [
            "You cannot vacuum your way out of a water leak or a sweating wall. Montreal public health asks tenants to tell the landlord quickly about any water getting in, and asks landlords to find the source and fix it. Write to yours with a photo of the wall and the reading from your humidity gauge. Our guide covers [who pays the exterminator](guide/who-pays-exterminator) if it comes to that.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Are house centipedes dangerous?',
          answer: 'No. They have venom to stop insects, but their fangs rarely get through human skin. At worst it hurts like a bee sting for a few hours.',
        },
        {
          question: 'Why are there centipedes in my basement?',
          answer: 'Because it is damp and there is something to eat. House centipedes come in through cracks, the sump pit and floor drains, mostly when it starts to get cold. Dry the basement first, then close those openings.',
        },
        {
          question: 'Should I kill house centipedes?',
          answer: 'You can leave them alone. They eat spiders, cockroaches, silverfish and ants, and Health Canada counts them as beneficial. If you do not want them around, lower humidity is what makes them leave.',
        },
        {
          question: 'Can a house centipede get in my bed?',
          answer: 'It can climb walls, so yes, but there is nothing there for it. It is after insects and moisture. Pull the bed away from the wall if the idea bothers you.',
        },
        {
          question: 'Are they dangerous to my cat or dog?',
          answer: 'Health Canada says no, even if your pet gets bitten while playing with one.',
        },
        {
          question: 'How much does house centipede treatment cost?',
          answer: 'It starts at $100 for an apartment, taxes included. If the traps show cockroaches, you need that treatment instead, which starts at $120. See the [prices](prices) page.',
        },
      ],
    },
  },
};

export default centipedes;
