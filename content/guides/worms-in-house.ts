import type { Guide } from '../types';

const wormsInHouse: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'pantry-moths',
  related: ['guide/get-rid-of-pantry-moths', 'guide/compost-bin-maggots', 'pest/drain-flies', 'pest/carpet-beetles', 'guide/small-bugs'],
  sources: [
    { label: 'Virginia Tech, Indian meal moth', url: 'https://pubs.ext.vt.edu/3104/3104-1582.html' },
    { label: 'Alabama Extension, drain flies', url: 'https://www.aces.edu/blog/topics/home-family/drain-flies-in-the-home-identification-management/' },
    { label: 'University of California, carpet beetles', url: 'https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/' },
    { label: 'Santé Canada, scolopendres, mille-pattes et cloportes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/scolopendres-mille-pattes-et-cloportes.html' },
    { label: 'CDC, dog and cat flea tapeworm', url: 'https://www.cdc.gov/dipylidium/about/index.html' },
    { label: 'Le Manuel Merck, oxyurose', url: 'https://www.merckmanuals.com/fr-ca/accueil/infections/infections-parasitaires-n%C3%A9matodes-vers-ronds/oxyurose' },
  ],
  text: {
    fr: {
      title: "Petit ver blanc dans la maison : comment le reconnaître",
      description: "Petit ver au plafond de la cuisine, dans la douche, sur le tapis ou dans une plante : un tableau par endroit pour le nommer et savoir quoi faire.",
      cardText: "Un tableau par pièce pour nommer le petit ver et trouver d'où il vient.",
      heading: "Petits vers dans la maison : les nommer selon l'endroit",
      summary: "Un petit ver trouvé dans la maison est d'habitude une larve d'insecte. L'endroit aide à la nommer. Au plafond de la cuisine, c'est le plus souvent une larve de mite alimentaire. Dans un drain, une larve de mouche. Trouvez ce qu'elle mange, jetez-le ou nettoyez-le, et le problème s'arrête en général là.",
      sections: [
        {
          heading: "Le petit ver selon l'endroit",
          blocks: [
            {
              table: {
                caption: "Où vous l'avez trouvé, à quoi il ressemble et ce que c'est",
                head: ['Où', "L'apparence", "Ce que c'est"],
                rows: [
                  ['Plafond ou murs de la cuisine', 'Blanc cassé ou rosé, tête brune, environ 1,3 cm', 'Larve de [mite alimentaire](pest/pantry-moths)'],
                  ['Poubelle ou bac brun', "Blanchâtre, sans pattes, pointu d'un bout, de 7 à 10 mm", '[Asticot](guide/compost-bin-maggots), une larve de mouche'],
                  ['Drain de la douche ou du lavabo', 'Gris, bouts plus foncés, sans pattes, de 8 à 10 mm', 'Larve de [mouche de drain](pest/drain-flies)'],
                  ['Plancher du sous-sol', "Brun, rond, dur, avec beaucoup de pattes, s'enroule", '[Mille-pattes](pest/millipedes)'],
                  ['Tapis, plinthe ou garde-robe', "Brun, poilu ou terminé par une touffe de poils, 8 mm au plus", "Larve d'[anthrène](pest/carpet-beetles)"],
                  ['Lainages', 'Blanc luisant, tête foncée, dans un tube de soie', 'Larve de [mite des vêtements](pest/clothes-moths)'],
                  ['Panier du chien ou du chat', 'Poilu, tête brunâtre, sans pattes, 5 mm au plus', 'Larve de [puce](pest/fleas)'],
                  ["Terre d'une plante", 'Blanc ou transparent, tête noire, 6 mm au plus', 'Larve de [mouche de terreau](pest/fungus-gnats)'],
                  ['Farine ou céréales', 'Mince et raide, blanchâtre avec des bandes brunes, 8 mm au plus', 'Larve de [tribolium](pest/flour-beetles)'],
                ],
              },
            },
            "Pas sûr entre deux lignes? Collez le ver sous un ruban adhésif transparent et photographiez-le avec une pièce de monnaie. [Envoyez-nous la photo](whatsapp), c'est gratuit.",
          ],
        },
        {
          heading: 'Regardez les pattes',
          blocks: [
            "Une loupe, ou le zoom du téléphone, tranche la plupart des cas.",
            {
              list: [
                "Aucune patte, corps lisse : une larve de mouche. Cherchez du côté des déchets, d'un drain ou d'une plante trop arrosée.",
                "Trois paires de pattes près de la tête : souvent une larve de coléoptère, dans un tapis ou un aliment sec.",
                "Trois paires devant et de petites pattes trapues plus loin sous le corps. C'est une chenille de mite.",
                "Des pattes sur toute la longueur, deux paires par segment. Il s'agit d'un mille-pattes.",
              ],
            },
          ],
        },
        {
          heading: 'Des vers au plafond de la cuisine',
          blocks: [
            "Ces chenilles quittent leur nourriture quand elles ont fini de grandir. Elles montent sur les murs et traversent le plafond pour filer leur cocon. L'aliment infesté est donc ailleurs, parfois dans une autre pièce.",
            "Commencez par les graines pour oiseaux et la nourriture sèche pour animaux. L'[Université Clemson](https://hgic.clemson.edu/factsheet/indian-meal-moth/) les compte parmi les aliments de cette larve. Ouvrez ensuite la farine, les noix et les céréales, et cherchez des fils de soie. Enlever les vers du plafond sans trouver le sac ne règle rien. Le guide sur les [mites alimentaires](guide/get-rid-of-pantry-moths) donne la suite.",
          ],
        },
        {
          heading: 'Un petit ver brun dans la salle de bain',
          blocks: [
            "Il y a trois suspects dans cette pièce. Une larve grise et lisse, près de la douche ou du lavabo, vient de la boue qui tapisse le tuyau. Retirez la grille et grattez un peu de cette boue pour voir si d'autres larves y vivent.",
            "Un ver brun et poilu, le long de la plinthe, est une larve d'anthrène. Elle ne sort pas du drain. Elle mange des poils d'animaux et de la laine, et l'aspirateur s'en occupe.",
            "S'il est dur et s'enroule quand on le touche, c'est un mille-pattes entré par accident. Santé Canada ne recommande pas de pesticide contre lui, parce qu'il se dessèche vite dans une maison. Un balai suffit.",
          ],
        },
        {
          heading: "Près d'un animal ou sur une personne",
          blocks: [
            "On trouve parfois deux vrais vers dans une maison. Ce sont des parasites, et il faut un vétérinaire ou un professionnel de la santé pour s'en occuper.",
            {
              list: [
                "De petits grains jaunâtres qui ressemblent à du riz, collés aux poils sous la queue du chien ou du chat, sont peut-être des morceaux de ver solitaire. Appelez votre vétérinaire. L'animal l'attrape en avalant une [puce](pest/fleas), selon les [CDC](https://www.cdc.gov/dipylidium/about/index.html). Si vous voyez ces grains dans les selles d'un enfant, appelez Info-Santé au 811.",
                "Des fils blancs, fins comme des cheveux, qui bougent autour de l'anus d'un enfant le soir, peuvent être des [oxyures](https://www.merckmanuals.com/fr-ca/accueil/infections/infections-parasitaires-n%C3%A9matodes-vers-ronds/oxyurose). Appelez Info-Santé au 811 ou demandez à un médecin.",
              ],
            },
          ],
        },
        {
          heading: 'Quand appeler un exterminateur',
          blocks: [
            "Rarement pour un ver. D'habitude, il suffit de jeter l'aliment, de brosser le drain ou de laisser sécher la terre. N'arrosez pas d'insecticide un insecte que vous n'avez pas encore nommé.",
            "Appelez si des asticots tombent d'un plafond ou sortent d'un mur, parce qu'il peut y avoir un [animal mort](guide/dead-mouse-smell) derrière. Des larves de puces valent aussi un appel, tout comme des larves d'anthrène qui reviennent dans plusieurs pièces malgré le ménage.",
          ],
        },
      ],
      faqs: [
        {
          question: "J'ai mangé des céréales avec des petits vers. Est-ce dangereux?",
          answer: "Les larves de mite alimentaire ne sont pas toxiques, et en avaler par accident ne cause pas de tort, selon l'université Virginia Tech. Le guide sur les [insectes dans la nourriture](guide/bugs-in-food) dit quoi vérifier et quoi jeter. Pour un malaise, appelez Info-Santé au 811.",
        },
        {
          question: "Je n'en ai trouvé qu'un. Dois-je m'inquiéter?",
          answer: "Non, mais cherchez un peu. Beaucoup de larves s'éloignent de leur nourriture juste avant de se transformer, et celle-ci peut venir d'un sac oublié. Passez l'aspirateur, regardez les aliments secs et les plinthes, puis revérifiez dans une semaine.",
        },
        {
          question: "Et le gros ver blanc en forme de C dans la terre du jardin?",
          answer: "C'est une larve de hanneton ou de scarabée, qui mange les racines du gazon. Elle vit dans le sol. Le guide sur le [scarabée japonais et les vers blancs](guide/japanese-beetles) explique quand s'en occuper.",
        },
      ],
    },
    en: {
      title: 'Small white or brown worms in the house: what are they?',
      description: 'A small worm on the kitchen ceiling, in the shower, on the carpet or in a plant pot: a table by location to name it and see what to do about it.',
      cardText: 'A room by room table to name the small worm and find where it comes from.',
      heading: 'Small worms in the house: name them by location',
      summary: 'A small worm found indoors is usually an insect larva. The place helps you name it. On the kitchen ceiling, it is most often a pantry moth larva. In a drain, it is a fly larva. Find what it eats, throw that out or clean it, and that usually ends the problem.',
      sections: [
        {
          heading: 'The small worm, by location',
          blocks: [
            {
              table: {
                caption: 'Where you found it, what it looks like and what it is',
                head: ['Where', 'What it looks like', 'What it is'],
                rows: [
                  ['Kitchen ceiling or walls', 'Off-white or pinkish, brown head, about 1.3 cm', '[Pantry moth](pest/pantry-moths) larva'],
                  ['Garbage can or compost bin', 'Whitish, no legs, pointed at one end, 7 to 10 mm', '[Maggot](guide/compost-bin-maggots), a fly larva'],
                  ['Shower or sink drain', 'Grey with darker ends, no legs, 8 to 10 mm', '[Drain fly](pest/drain-flies) larva'],
                  ['Basement floor', 'Brown, round, hard, many legs, curls up', '[Millipede](pest/millipedes)'],
                  ['Carpet, baseboard or closet', 'Brown, hairy or with a tuft of hair at the end, 8 mm at most', '[Carpet beetle](pest/carpet-beetles) larva'],
                  ['Woollens', 'Shiny white, dark head, inside a silk tube', '[Clothes moth](pest/clothes-moths) larva'],
                  ["The dog's or cat's bed", 'Hairy, brownish head, no legs, 5 mm at most', '[Flea](pest/fleas) larva'],
                  ['Soil of a potted plant', 'White or see-through, black head, 6 mm at most', '[Fungus gnat](pest/fungus-gnats) larva'],
                  ['Flour or cereal', 'Thin and wiry, whitish with brown bands, 8 mm at most', '[Flour beetle](pest/flour-beetles) larva'],
                ],
              },
            },
            'Stuck between two rows? Put the worm under clear tape and photograph it next to a coin. [Send us the photo](whatsapp). It is free.',
          ],
        },
        {
          heading: 'Look at the legs',
          blocks: [
            'A magnifying glass, or the zoom on your phone, settles most cases.',
            {
              list: [
                'No legs and a smooth body: a fly larva. Check the garbage, a drain or a plant that gets too much water.',
                'Three pairs of legs near the head: often a beetle larva, in a carpet or a dry food.',
                'Three pairs in front and small stubby legs farther down the body. That is a moth caterpillar.',
                'Legs all the way along, two pairs per segment. You have a millipede.',
              ],
            },
          ],
        },
        {
          heading: 'Worms on the kitchen ceiling',
          blocks: [
            'These caterpillars leave their food once they are fully grown. They climb the walls and cross the ceiling to spin a cocoon. The infested food is therefore somewhere else, sometimes in another room.',
            'Start with birdseed and dry pet food. [Clemson University](https://hgic.clemson.edu/factsheet/indian-meal-moth/) lists both among the foods this larva eats. Then open the flour, nuts and cereal and look for silk threads. Taking the worms off the ceiling without finding the bag solves nothing. Our guide on [pantry moths](guide/get-rid-of-pantry-moths) covers the next steps.',
          ],
        },
        {
          heading: 'A tiny brown worm in the bathroom',
          blocks: [
            'There are three suspects in this room. A smooth grey larva near the shower or sink comes from the slime that lines the pipe. Take off the drain cover and scrape out some of that slime to see if more larvae live in it.',
            'A brown, hairy worm along the baseboard is a carpet beetle larva. It does not come out of the drain. It eats pet hair and wool, and a vacuum takes care of it.',
            'If it is hard and curls up when touched, it is a millipede that got in by accident. Health Canada does not recommend a pesticide for it, because it dries out quickly in a house. A broom is enough.',
          ],
        },
        {
          heading: 'Near a pet or on a person',
          blocks: [
            'Two real worms sometimes turn up in homes. They are parasites, and dealing with them takes a veterinarian or a health professional.',
            {
              list: [
                "Small yellowish grains that look like rice, stuck to the fur under a dog's or cat's tail, may be pieces of tapeworm. Call your veterinarian. The animal gets it by swallowing a [flea](pest/fleas), according to the [CDC](https://www.cdc.gov/dipylidium/about/index.html). If you see these grains in a child's stool, call Info-Santé at 811.",
                "White threads as thin as a hair that move around a child's anus in the evening may be [pinworms](https://www.merckmanuals.com/en-ca/home/infections/parasitic-infections-roundworms-nematodes/pinworm-infection). Call Info-Santé at 811 or ask a doctor.",
              ],
            },
          ],
        },
        {
          heading: 'When to call an exterminator',
          blocks: [
            'Rarely for a worm. Throwing out the food, brushing the drain or letting the soil dry is usually enough. Do not spray insecticide on an insect you have not named yet.',
            'Call if maggots drop from a ceiling or come out of a wall, because there may be a [dead animal](guide/dead-mouse-smell) behind it. Flea larvae are worth a call too, and so are carpet beetle larvae that keep coming back in several rooms after you clean.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I ate cereal with little worms in it. Is it dangerous?',
          answer: 'Pantry moth larvae are not poisonous and cause no harm if you swallow some by accident, according to Virginia Tech. Our guide on [bugs in food](guide/bugs-in-food) says what to check and what to throw out. If you feel unwell, call Info-Santé at 811.',
        },
        {
          question: 'I found only one. Should I worry?',
          answer: 'No, but look around a bit. Many larvae move away from their food right before they change into adults, and this one may come from a forgotten bag. Vacuum, check the dry food and the baseboards, then look again in a week.',
        },
        {
          question: 'What about the big white C-shaped worm in garden soil?',
          answer: 'That is a June beetle, chafer or Japanese beetle grub, and it eats grass roots. It lives in the soil. Our guide to [Japanese beetles and white grubs](guide/japanese-beetles) explains when to deal with it.',
        },
      ],
    },
  },
};

export default wormsInHouse;
