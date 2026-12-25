import type { Guide } from '../types';

const bigFlies: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'house-flies',
  related: ['pest/cluster-flies', 'pest/house-flies', 'guide/dead-mouse-smell', 'guide/compost-bin-maggots', 'guide/small-flies'],
  sources: [
    { label: 'Santé Canada, mouches infestant les habitations', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/mouches-infestant-habitations.html' },
    { label: 'Iowa State University Extension, blow and flesh flies', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/blow-and-flesh-flies' },
    { label: 'University of Maryland Extension, flies indoors', url: 'https://extension.umd.edu/resource/flies-indoors' },
    { label: 'Colorado State University Extension, flies in the home', url: 'https://extension.colostate.edu/resource/flies-in-the-home/' },
    { label: 'University of New Hampshire Extension, house fly', url: 'https://extension.unh.edu/resource/house-fly-fact-sheet' },
    { label: 'University of Missouri Extension, flies in the home', url: 'https://extension.missouri.edu/publications/g7388' },
  ],
  text: {
    fr: {
      title: "Grosses mouches noires dans la maison : d'où viennent-elles?",
      description: "Une invasion de mouches soudaine a une cause précise. La couleur, la saison et la pièce vous disent s'il faut chercher un animal mort, un bac ou une fente.",
      cardText: "Noires, bleues ou vertes : ce que la couleur, la saison et la pièce disent de la source.",
      heading: 'Beaucoup de grosses mouches tout à coup dans la maison',
      summary: "Regardez la couleur et la saison. Une mouche gris foncé et lente, à la fenêtre en hiver, vient du grenier. Plusieurs mouches bleues ou vertes d'un coup viennent souvent d'une poubelle ou d'un animal mort, mais en hiver elles étaient souvent déjà à l'abri dans vos murs. L'été, une mouche grise et rapide dans la cuisine est une mouche domestique.",
      sections: [
        {
          heading: "Décider selon la couleur, la saison et l'endroit",
          blocks: [
            {
              table: {
                caption: 'Quelle grosse mouche avez-vous?',
                head: ['Ce que vous voyez', 'Quand', 'Mouche probable', 'Où chercher'],
                rows: [
                  ["Gris foncé, presque noire, lente, aux fenêtres de l'étage", "De l'automne au printemps, les jours doux", '[Mouche de grenier](pest/cluster-flies)', 'Fentes des façades sud et ouest, grenier'],
                  ['Bleue, verte ou noire et brillante, plusieurs dans une pièce', 'Surtout par temps chaud', 'Mouche à viande', 'Animal mort, poubelle, crottes de chien'],
                  ['Bleue ou noire, brillante', "L'hiver, par temps doux", "Mouche à viande entrée à l'automne", "Fentes de la façade, ou l'intérieur d'un mur s'il y a une odeur"],
                  ['Grise, quatre rayures sur le dos, rapide', "L'été", '[Mouche domestique](pest/house-flies)', 'Déchets, compost, moustiquaire trouée'],
                ],
              },
            },
            "Pour voir la couleur, éclairez une mouche morte avec le téléphone. Un reflet métallique veut dire mouche à viande. Un dos mat et des ailes qui se chevauchent veulent dire mouche de grenier.",
          ],
        },
        {
          heading: "Pourquoi elles arrivent toutes le même jour",
          blocks: [
            "Une mouche à viande pond sur un animal mort depuis peu. Selon l'[Université d'État de l'Iowa](https://yardandgarden.extension.iastate.edu/encyclopedia/blow-and-flesh-flies), les asticots y mangent de 5 à 10 jours, s'éloignent pour trouver un endroit sec, puis deviennent des mouches 5 à 7 jours plus tard. Les œufs ont été pondus en même temps, donc les adultes sortent presque ensemble. C'est pourquoi vous ne voyez rien pendant environ deux semaines, puis beaucoup de mouches d'un coup.",
            "Elles ne recommenceront pas sur la même carcasse, qui est déjà trop vieille et trop sèche. Une souris morte dans un mur donne donc une vague de mouches, puis plus rien.",
          ],
        },
        {
          heading: 'Trouver la source en quatre étapes',
          blocks: [
            {
              steps: [
                "Passez l'aspirateur sur toutes les mouches et notez la pièce où il en revient le plus en quelques heures.",
                "Vérifiez d'abord le facile : poubelle, bac brun, litière, nourriture d'animal, viande oubliée dans un sac, crottes dans la cour. S'il y a des vers dans le bac, suivez le guide sur les [asticots dans le bac brun](guide/compost-bin-maggots).",
                "Cherchez des asticots ou de petites coques vides sur le plancher, le long des plinthes et sous les armoires. Ils indiquent le mur ou le plafond à inspecter.",
                "Sentez près des prises, du dessous d'évier, du foyer et de la trappe du grenier. Une odeur forte à un seul endroit pointe vers une bête morte. Notre guide sur l'[odeur de souris morte](guide/dead-mouse-smell) prend la suite.",
              ],
            },
            "Une odeur d'œufs pourris peut venir d'une [fuite de gaz](https://www.rbq.gouv.qc.ca/vous-etes/citoyen/conseils-de-securite/a-la-maison/utilisation-du-propane). Sortez et appelez le 911 avant de chercher quoi que ce soit.",
          ],
        },
        {
          heading: 'Des mouches bleues en hiver, sans animal mort',
          blocks: [
            "Ne démolissez pas un mur pour trois mouches. L'[Université d'État du Colorado](https://extension.colostate.edu/resource/flies-in-the-home/) précise que les mouches bleues et noires entrent aussi dans les bâtiments à l'automne pour s'abriter, et qu'elles s'activent quand il fait plus doux. En voir beaucoup en hiver indique que le bâtiment avait plusieurs ouvertures. Un animal mort dans un mur est une cause plus rare.",
            "Une odeur ou des asticots qui se promènent font pencher vers une carcasse. Sans l'un ni l'autre, aspirez les mouches et attendez une semaine.",
          ],
        },
        {
          heading: 'Se débarrasser de celles qui volent',
          blocks: [
            {
              list: [
                "L'aspirateur. Jetez ensuite le sac dehors.",
                "Un ruban collant ou un piège à appât pour les mouches à viande et les mouches domestiques. Les mouches de grenier n'y vont pas.",
                "Une moustiquaire réparée et un coupe-froid au bas de la porte, pour les suivantes.",
              ],
            },
            "L'[Université du Maryland](https://extension.umd.edu/resource/flies-indoors) ne recommande pas de vaporiser un insecticide dans la maison contre ces mouches. Tant que la source est là, d'autres sortiront.",
          ],
        },
        {
          heading: 'Quand nous appeler',
          blocks: [
            "Une visite est utile si des mouches brillantes continuent d'arriver après une semaine et que vous ne trouvez rien, si vous ramassez des dizaines de mouches lentes chaque semaine, ou si vous servez de la nourriture. L'inspection est gratuite, et le prix pour les mouches se donne par téléphone.",
            "Quand la source est une [souris](pest/mice), il y en a peut-être d'autres vivantes, et c'est elles qu'il faut régler. On ne s'occupe pas des animaux sauvages comme les [écureuils](guide/squirrels-in-attic), les [ratons laveurs](guide/raccoons) ou les [pigeons](guide/pigeons-on-balcony).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les mouches vertes ou bleues sont dangereuses?',
          answer: "Le risque concerne surtout la nourriture. Elles se posent sur des carcasses et des excréments, et [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/mouches-infestant-habitations.html) avertit qu'elles peuvent contaminer les aliments. Couvrez ce qui se mange et lavez le comptoir tant qu'il y en a.",
        },
        {
          question: 'Est-ce que ça veut dire que mon logement est sale?',
          answer: "Pas du tout pour les mouches de grenier, dont les larves vivent dans les vers de terre. Une mouche à viande peut aussi sortir d'un mur dans une cuisine impeccable. C'est surtout l'été, avec des mouches domestiques, qu'un bac à laver peut être en cause.",
        },
        {
          question: 'Combien de temps ça va durer?',
          answer: "Une vague causée par un animal mort s'arrête d'elle-même. De la ponte à l'adulte, il faut de 10 à 20 jours selon la température, d'après l'[Université du Missouri](https://extension.missouri.edu/publications/g7388). Si de nouvelles mouches brillantes sortent encore après trois semaines, cherchez une autre source. Avec des mouches de grenier, vous pouvez en voir jusqu'au printemps.",
        },
        {
          question: 'Je suis locataire. Que dois-je envoyer au propriétaire?',
          answer: "Une photo d'une mouche de près, la pièce, la date et le nombre approximatif par jour. Mentionnez l'odeur s'il y en a une. Le guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) contient un modèle d'avis.",
        },
      ],
    },
    en: {
      title: 'Big black flies in the house suddenly: what it means',
      description: 'A sudden wave of flies has a specific cause. Colour, season and room tell you whether to look for a dead animal, a dirty bin or a gap in the wall.',
      cardText: 'Black, blue or green: what the colour, the season and the room say about the source.',
      heading: 'Why so many big flies in the house all of a sudden?',
      summary: 'Look at the colour and the season. A dark grey, slow fly at the window in winter comes from the attic. Several blue or green flies at once often come from garbage or a dead animal, but in winter they were often already sheltering in your walls. In summer, a fast grey fly in the kitchen is a house fly.',
      sections: [
        {
          heading: 'Decide by colour, season and place',
          blocks: [
            {
              table: {
                caption: 'Which big fly do you have?',
                head: ['What you see', 'When', 'Likely fly', 'Where to look'],
                rows: [
                  ['Dark grey, almost black, slow, at upstairs windows', 'Fall to spring, on mild days', '[Cluster fly](pest/cluster-flies)', 'Gaps on south and west walls, attic'],
                  ['Shiny blue, green or black, several in one room', 'Mostly in warm weather', 'Blow fly', 'Dead animal, garbage, dog droppings'],
                  ['Shiny blue or black', 'Winter, in mild weather', 'Blow fly that came in during fall', 'Gaps in the outside wall, or inside a wall if there is a smell'],
                  ['Grey, four stripes on the back, fast', 'Summer', '[House fly](pest/house-flies)', 'Garbage, compost, torn screen'],
                ],
              },
            },
            'To see the colour, shine your phone light on a dead one. A metallic sheen means a blow fly. A dull back and overlapping wings mean a cluster fly.',
          ],
        },
        {
          heading: 'Why they all show up on the same day',
          blocks: [
            'A blow fly lays its eggs on an animal that died recently. According to [Iowa State University](https://yardandgarden.extension.iastate.edu/encyclopedia/blow-and-flesh-flies), the maggots feed there for 5 to 10 days, crawl off to find a dry spot, then become flies 5 to 7 days later. The eggs were laid together, so the adults come out almost together. That is why you see nothing for about two weeks, then a lot of flies at once.',
            'They will not start over on the same carcass, which is already too old and dry. A dead mouse in a wall therefore gives you one wave of flies, then nothing.',
          ],
        },
        {
          heading: 'Find the source in four steps',
          blocks: [
            {
              steps: [
                'Vacuum up all the flies and note which room gets the most new ones within a few hours.',
                'Check the easy things first: garbage can, compost bin, litter box, pet food, meat forgotten in a bag, droppings in the yard. If there are worms in the bin, follow the guide to [maggots in the compost bin](guide/compost-bin-maggots).',
                'Look for maggots or small empty shells on the floor, along baseboards and under cabinets. They point to the wall or ceiling to inspect.',
                'Smell near outlets, under the sink, at the fireplace and at the attic hatch. A strong smell in one spot points to a dead animal. Our guide to [dead mouse smell](guide/dead-mouse-smell) takes it from there.',
              ],
            },
            'A rotten egg smell can come from a [gas leak](https://www.rbq.gouv.qc.ca/en/you-are/citizen/safety-advice/at-home/propane-use/). Get out and call 911 before you look for anything.',
          ],
        },
        {
          heading: 'Blue flies in winter with no dead animal',
          blocks: [
            'Do not open up a wall for three flies. [Colorado State University](https://extension.colostate.edu/resource/flies-in-the-home/) explains that blue and black blow flies also move into buildings in fall for shelter, and become active when it warms up. Seeing a lot of them in winter means the building had several openings. A dead animal in a wall is a rarer cause.',
            'A smell or wandering maggots lean toward a carcass. With neither one, vacuum up the flies and wait a week.',
          ],
        },
        {
          heading: 'Getting rid of the ones flying around',
          blocks: [
            {
              list: [
                'A vacuum. Put the bag outside afterwards.',
                'Sticky tape or a baited trap for blow flies and house flies. Cluster flies ignore both.',
                'A mended screen and a door sweep, for the next ones.',
              ],
            },
            'The [University of Maryland](https://extension.umd.edu/resource/flies-indoors) does not recommend spraying insecticide indoors for these flies. As long as the source is there, more will come out.',
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            'A visit is useful if shiny flies keep coming after a week and you cannot find anything, if you pick up dozens of slow flies every week, or if you serve food. The inspection is free, and the price for flies is given by phone.',
            'When the source is a [mouse](pest/mice), there may be live ones too, and those are the problem to fix. We do not handle wild animals such as [squirrels](guide/squirrels-in-attic), [raccoons](guide/raccoons) or [pigeons](guide/pigeons-on-balcony).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are green or blue flies dangerous?',
          answer: 'The risk is mostly to food. They land on carcasses and droppings, and [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/clustering-flies.html) warns that they can contaminate what you eat. Cover food and wash the counter while you still have them.',
        },
        {
          question: 'Does this mean my home is dirty?',
          answer: 'Not at all with cluster flies, whose larvae live in earthworms. A blow fly can also come out of a wall in a spotless kitchen. It is mostly in summer, with house flies, that a bin in need of a wash may be the cause.',
        },
        {
          question: 'How long will it last?',
          answer: 'A wave caused by a dead animal stops by itself. Egg to adult takes 10 to 20 days depending on temperature, according to the [University of Missouri](https://extension.missouri.edu/publications/g7388). If new shiny flies are still coming out after three weeks, look for another source. With cluster flies, you may keep seeing some until spring.',
        },
        {
          question: 'I rent. What should I send my landlord?',
          answer: 'A close-up photo of one fly, the room, the date and roughly how many you see each day. Mention the smell if there is one. The guide on [who pays the exterminator](guide/who-pays-exterminator) includes a sample notice.',
        },
      ],
    },
  },
};

export default bigFlies;
