import type { Pest } from '../types';

const springtails: Pest = {
  updated: '2026-12-24',
  related: ['guide/small-bugs', 'pest/fleas', 'pest/booklice', 'pest/fungus-gnats'],
  sources: [
    { label: 'University of California, springtails', url: 'https://ipm.ucanr.edu/home-and-landscape/springtails/' },
    { label: 'Penn State Extension, springtails', url: 'https://extension.psu.edu/springtails' },
    { label: 'University of New Hampshire Extension, springtails or snow fleas', url: 'https://extension.unh.edu/resource/springtails-or-%E2%80%9Csnowfleas%E2%80%9D-fact-sheet-0' },
    { label: 'University of Maryland Extension, springtails', url: 'https://extension.umd.edu/resource/springtails' },
    { label: 'Ministère des Ressources naturelles et des Forêts, un habitat pour les collemboles (PDF)', url: 'https://mrnf.gouv.qc.ca/documents/forets/recherche/ARF157.pdf' },
    { label: 'Santé publique de Montréal, humidité et santé respiratoire', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf' },
  ],
  text: {
    fr: {
      title: 'Collembole : petite bibitte qui saute dans la maison',
      description: "Des bibittes de 1 à 2 mm qui sautent près du bain ou des plantes sont souvent des collemboles. Ils ne piquent pas. Comment écarter les puces et assécher.",
      heading: 'Collemboles dans la maison',
      summary: "Une bibitte minuscule qui saute près du bain, de l'évier ou d'une plante est souvent un collembole. Il ne pique ni les gens ni les animaux. Il est là parce que c'est mouillé, donc on règle le problème en asséchant. Si quelqu'un a des piqûres aux chevilles, cherchez plutôt des puces.",
      imageCaption: "Un collembole n'a pas d'ailes et mesure le plus souvent de 1 à 2 mm.",
      facts: [
        { label: 'Taille', value: '1 à 2 mm' },
        { label: 'Danger', value: 'Aucun, il ne pique pas' },
        { label: 'Cause', value: "Fuite, condensation, trop d'arrosage" },
        { label: 'Où', value: 'Bain, évier, plantes, sous-sol' },
      ],
      signs: [
        {
          title: 'Un point gris qui disparaît',
          text: "Vous approchez le doigt et il n'est plus là. Une petite fourche repliée sous son ventre se détend et le projette à plusieurs centimètres.",
        },
        {
          title: "Des points dans le bain ou l'évier",
          text: "Ils reviennent au même endroit même si la surface est propre, parce que l'humidité est toujours là.",
        },
        {
          title: 'De la vie dans le pot de la plante',
          text: "Ils vivent dans la terre qui ne sèche jamais. Si vous voyez aussi de petites mouches noires, ce sont des [mouches de terreau](pest/fungus-gnats), et vous arrosez trop.",
        },
        {
          title: 'Une tache sombre qui bouge dehors',
          text: "Sur la neige au dégel, sous la galerie ou au pied de la fondation, ils peuvent former des groupes énormes.",
        },
      ],
      actNow: [
        "Collez-en un sur du ruban adhésif transparent et prenez une photo de près avant de tout nettoyer.",
        "Rincez ceux du bain ou de l'évier avec de l'eau. Pour ceux du plancher et des murs, prenez l'aspirateur.",
        "Videz les soucoupes des plantes et laissez sécher la terre avant d'arroser de nouveau.",
        "Touchez le dessous de l'évier, le joint du bain et le bas du mur. Si c'est mouillé, vous avez probablement trouvé la source.",
        "Partez le ventilateur ou le déshumidificateur dans cette pièce.",
      ],
      treatment: [
        "Vous n'avez pas besoin d'un exterminateur pour des collemboles dans une salle de bain. L'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/springtails/) écrit qu'un insecticide ne devrait pas être nécessaire et qu'il ne fait souvent pas mieux que l'aspirateur. L'Université du Maryland déconseille aussi d'en vaporiser à l'intérieur.",
        "Ne versez jamais d'insecticide dans un drain. L'eau courante suffit pour ceux qui sont dans l'évier.",
        "Appelez-nous si vous pensez avoir des puces, ou si vous ne savez pas ce qui saute chez vous. On identifie l'insecte, on cherche d'où vient l'humidité et on vous dit si un plombier vous serait plus utile que nous. Le prix se donne par téléphone, et une photo nette [par WhatsApp](whatsapp) règle la question dans bien des cas.",
      ],
      identification: [
        "Le collembole est blanchâtre, gris ou presque noir, et n'a jamais d'ailes. On le confond surtout avec une puce, parce que les deux sautent. La puce est brun foncé, avec un corps plat, et on la trouve là où dort un chat ou un chien.",
        {
          table: {
            caption: 'Collembole, puce, psoque ou mouche de terreau',
            head: ['Bibitte', 'Taille', 'Comment elle bouge', 'Couleur', 'Où'],
            rows: [
              ['Collembole', '1 à 2 mm', 'Saute quand on la dérange', 'Blanchâtre, gris ou noir', 'Bain, évier, terreau, sous-sol'],
              ['[Puce](pest/fleas)', '1 à 4 mm', "Saute jusqu'à 20 cm de haut", 'Brun foncé', "Animal, tapis, endroit où l'animal dort"],
              ['[Psoque](pest/booklice)', '1 à 2 mm', 'Marche, ne saute pas', 'Beige', 'Livres, fenêtres et murs humides'],
              ['[Mouche de terreau](pest/fungus-gnats)', 'Environ 3 mm', 'Vole', 'Noir ou brun foncé', "Autour des plantes d'intérieur"],
            ],
          },
        },
        "Le lieu tranche souvent. Dans une salle de bain sans animal, pensez au collembole. Dans un salon avec un chat qui se gratte, cherchez des puces le jour même.",
      ],
      lifecycle: [
        { title: 'Œufs', text: "Ils sont ronds et pondus en petits groupes dans la terre humide." },
        { title: 'Jeunes', text: "Blanchâtres, ils ont la même forme que les adultes. Seules la taille et la couleur changent ensuite." },
        { title: 'Adultes', text: "Ils mangent de la moisissure, des bactéries et des plantes en décomposition. La plupart passent leur vie dans le sol." },
        { title: 'Dans une maison', text: "Ils entrent quand il pleut longtemps ou quand la sécheresse s'étire. Là où il y a de l'humidité et de la moisissure, ils peuvent s'installer." },
      ],
      hidingPlaces: [
        'Bain, douche et évier de cuisine',
        'Terre des plantes trop arrosées',
        "Sous-sol, près d'une fuite de tuyau",
        'Murs d\'une maison neuve qui a pris la pluie pendant la construction',
        'Pots et boîtes à fleurs sur le balcon',
        'Sous la galerie et le long de la fondation',
      ],
      health: [
        "Ils ne piquent pas les gens ni les animaux, ne transmettent pas de maladie et n'abîment pas les meubles, selon l'Université de Californie. Si vous avez des boutons, la cause est ailleurs. Notre guide aide à [reconnaître une piqûre](guide/identify-bug-bites).",
        "La moisissure dont ils se nourrissent peut par contre irriter les yeux et la gorge et aggraver l'asthme, selon la santé publique de Montréal. Si quelqu'un tousse davantage dans la pièce humide, appelez Info-Santé au 811. S'il a du mal à respirer, composez le 911.",
      ],
      prevention: [
        { title: "Surveillez l'hygromètre", text: "En période de chauffage, la santé publique de Montréal recommande 50 % d'humidité au maximum, et 35 % quand il fait très froid dehors." },
        { title: 'Arrosez moins souvent', text: "Mouillez bien la terre, puis attendez qu'elle sèche. Une soucoupe toujours pleine convient mieux aux collemboles qu'à la plante." },
        { title: "Faites sortir la vapeur", text: "Laissez marcher le ventilateur après la douche et ouvrez le rideau pour que le bain sèche." },
        { title: 'Refaites les joints', text: "Un joint de bain fendu ou décollé laisse passer l'eau derrière la céramique." },
        { title: 'Fermez le bas des portes', text: "Un coupe-froid et une moustiquaire fine aident quand ils arrivent de dehors en grand nombre." },
      ],
      extraSections: [
        {
          heading: 'Collemboles dans les plantes',
          blocks: [
            "Gardez votre plante. Une plante adulte n'en souffre presque pas, selon l'Université de Californie, même si les collemboles peuvent gruger les racines et les feuilles d'un jeune semis. Laissez sécher la terre entre deux arrosages et leur nombre baissera.",
            "Si vous avez plusieurs pots, éloignez celui qui est touché le temps que la terre sèche. Changer tout le terreau est inutile si vous continuez d'arroser autant.",
          ],
        },
        {
          heading: 'Les puces des neiges, en hiver et au printemps',
          blocks: [
            "Des milliers de points noirs qui sautillent sur la neige, près d'un boisé, sont aussi des collemboles. On les appelle puces des neiges, même si elles n'ont rien à voir avec les puces. L'[Université du New Hampshire](https://extension.unh.edu/resource/springtails-or-%E2%80%9Csnowfleas%E2%80%9D-fact-sheet-0), chez nos voisins du sud, écrit que c'est courant chaque hiver et au début du printemps, lors des redoux. Il n'y a rien à traiter.",
            "Les forêts du Québec en sont pleines. Dans des bûches d'épinette noire laissées au sol une seule saison, des chercheurs ont compté [4 155 collemboles de 74 espèces](https://mrnf.gouv.qc.ca/documents/forets/recherche/ARF157.pdf). Ils aident le bois mort à se décomposer.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Comment se débarrasser des collemboles dans la salle de bain?',
          answer: "Rincez-les, puis trouvez ce qui reste mouillé : un tuyau, un joint, un tapis de bain, le bas du mur. Réparez et ventilez. L'Université du Maryland note que ça suffit souvent à les faire disparaître.",
        },
        {
          question: 'Est-ce que ce sont des puces ou des collemboles?',
          answer: "Regardez qui est piqué. Les puces piquent surtout les chevilles et suivent les animaux. Les collemboles restent près de l'eau et ne piquent personne. Notre page sur les [puces](pest/fleas) décrit un test facile avec des chaussettes blanches.",
        },
        {
          question: "Est-ce que des collemboles veulent dire qu'il y a une fuite?",
          answer: "Parfois. Quelques-uns dans une plante indiquent un excès d'arrosage. S'ils sortent toujours du même mur ou du même plancher, faites vérifier la plomberie, car une fuite peut être cachée derrière.",
        },
        {
          question: 'Je suis locataire, est-ce que je préviens le propriétaire?',
          answer: "Oui, dès que l'eau vient d'un tuyau, du toit ou d'un mur. Envoyez-lui des photos par écrit. S'il s'agit vraiment de puces ou d'un autre insecte à traiter, lisez [qui paie l'exterminateur](guide/who-pays-exterminator).",
        },
        {
          question: 'Est-ce que les collemboles partent tout seuls?',
          answer: "Dehors, oui. Les groupes disparaissent en une semaine environ, ou dès que le sol sèche. À l'intérieur, ils meurent peu après leur arrivée s'ils ne trouvent pas d'humidité. Dans un coin mouillé et moisi, ils peuvent rester.",
        },
      ],
    },
    en: {
      title: 'Springtails in the house: tiny bugs that jump',
      description: 'Tiny bugs, 1 to 2 mm, that jump near a tub, sink or houseplant are often springtails. They do not bite. How to rule out fleas and dry the place out.',
      heading: 'Springtails in the house',
      summary: 'A tiny bug that jumps near the tub, the sink or a houseplant is often a springtail. Springtails do not bite people or pets. They are there because something is wet, so drying it out solves the problem. If someone has bites around the ankles, look for fleas instead.',
      imageCaption: 'Springtails have no wings and are usually 1 to 2 mm long.',
      facts: [
        { label: 'Size', value: '1 to 2 mm' },
        { label: 'Danger', value: 'None, they do not bite' },
        { label: 'Cause', value: 'A leak, condensation, overwatering' },
        { label: 'Where', value: 'Tub, sink, plants, basement' },
      ],
      signs: [
        {
          title: 'A grey speck that vanishes',
          text: 'You reach for it and it is gone. A small fork folded under its belly snaps open and throws it several centimetres away.',
        },
        {
          title: 'Specks in the tub or sink',
          text: 'They come back to the same spot even when the surface is clean, because the moisture is still there.',
        },
        {
          title: 'Something moving in the plant pot',
          text: 'They live in soil that never dries. If you also see small black flies, those are [fungus gnats](pest/fungus-gnats), and you are watering too much.',
        },
        {
          title: 'A dark patch that moves outside',
          text: 'On snow during a thaw, under the porch or along the foundation, they can gather in huge numbers.',
        },
      ],
      actNow: [
        'Catch one on clear tape and take a close photo before you clean everything up.',
        'Rinse the ones in the tub or sink away with water. Vacuum the ones on floors and walls.',
        'Empty the saucers under your plants and let the soil dry before you water again.',
        'Feel under the sink, along the tub seal and at the bottom of the wall. If it is wet, you have probably found the source.',
        'Run the fan or a dehumidifier in that room.',
      ],
      treatment: [
        'You do not need an exterminator for springtails in a bathroom. The [University of California](https://ipm.ucanr.edu/home-and-landscape/springtails/) says pesticides should not be necessary and often do no better than a vacuum. The University of Maryland also advises against spraying indoors.',
        'Never pour insecticide down a drain. Running water is enough for the ones in the sink.',
        'Call us if you think you have fleas, or if you cannot tell what is jumping. We identify the insect, look for where the moisture comes from and tell you if a plumber would be more use to you than we are. We quote by phone, and in many cases a clear photo [on WhatsApp](whatsapp) settles it.',
      ],
      identification: [
        'Springtails are whitish, grey or nearly black, and they never have wings. They get mistaken for fleas because both jump. A flea is dark brown with a flat body, and you find it where a cat or dog sleeps.',
        {
          table: {
            caption: 'Springtail, flea, booklouse or fungus gnat',
            head: ['Bug', 'Size', 'How it moves', 'Colour', 'Where'],
            rows: [
              ['Springtail', '1 to 2 mm', 'Jumps when disturbed', 'Whitish, grey or black', 'Tub, sink, potting soil, basement'],
              ['[Flea](pest/fleas)', '1 to 4 mm', 'Jumps up to 20 cm high', 'Dark brown', 'Pets, carpet, where the pet sleeps'],
              ['[Booklouse](pest/booklice)', '1 to 2 mm', 'Walks, does not jump', 'Tan', 'Books, damp windows and walls'],
              ['[Fungus gnat](pest/fungus-gnats)', 'About 3 mm', 'Flies', 'Black or dark brown', 'Around houseplants'],
            ],
          },
        },
        'Where you see them usually decides it. In a bathroom with no pets, think springtails. In a living room with a cat that keeps scratching, check for fleas the same day.',
      ],
      lifecycle: [
        { title: 'Eggs', text: 'They are round and laid in small groups in moist soil.' },
        { title: 'Young', text: 'Whitish, with the same shape as the adults. Only their size and colour change as they grow.' },
        { title: 'Adults', text: 'They eat mould, bacteria and decaying plants. Most of them spend their lives in the soil.' },
        { title: 'In a house', text: 'They come in during long rainy spells or long droughts. Where there is damp and mould, they can settle in.' },
      ],
      hidingPlaces: [
        'Tub, shower and kitchen sink',
        'Soil of overwatered houseplants',
        'Basement, near a leaking pipe',
        'Walls of a new house that got rained on during construction',
        'Pots and window boxes on the balcony',
        'Under the porch and along the foundation',
      ],
      health: [
        'Springtails do not bite people or pets, do not spread disease and do not damage furniture, according to the University of California. If you have bumps on your skin, something else caused them. Our guide can help you [identify a bite](guide/identify-bug-bites).',
        'The mould they feed on can irritate eyes and throats and make asthma worse, according to Montreal public health. If someone coughs more in the damp room, call Info-Santé at 811. If they have trouble breathing, call 911.',
      ],
      prevention: [
        { title: 'Watch the humidity gauge', text: 'During the heating season, Montreal public health recommends 50% humidity at most, and 35% when it is very cold outside.' },
        { title: 'Water less often', text: 'Soak the soil well, then wait until it dries. A saucer that is always full suits springtails better than it suits the plant.' },
        { title: 'Get the steam out', text: 'Leave the fan on after a shower and open the curtain so the tub can dry.' },
        { title: 'Redo the seals', text: 'A cracked or peeling tub seal lets water get behind the tile.' },
        { title: 'Close the gap under doors', text: 'Weather stripping and fine screens help when they come in from outside in large numbers.' },
      ],
      extraSections: [
        {
          heading: 'Springtails in houseplants',
          blocks: [
            'Keep your plant. A mature one is hardly affected, according to the University of California, although springtails can chew the roots and leaves of young seedlings. Let the soil dry between waterings and their numbers will drop.',
            'If you have several pots, move the affected one away while it dries. Replacing all the soil is pointless if you keep watering as much.',
          ],
        },
        {
          heading: 'Snow fleas in winter and spring',
          blocks: [
            'Thousands of black dots hopping on the snow near the woods are springtails too. People call them snow fleas, although they are unrelated to fleas. The [University of New Hampshire](https://extension.unh.edu/resource/springtails-or-%E2%80%9Csnowfleas%E2%80%9D-fact-sheet-0), just south of the border, says they are common every winter and early spring, during thaws. There is nothing to treat.',
            "Quebec's forests are full of springtails. In black spruce logs left on the ground for a single season, researchers counted [4,155 springtails from 74 species](https://mrnf.gouv.qc.ca/documents/forets/recherche/ARF157.pdf) (in French). They help dead wood break down.",
          ],
        },
      ],
      faqs: [
        {
          question: 'How do I get rid of springtails in the bathroom?',
          answer: 'Rinse them away, then find what stays wet: a pipe, a seal, a bath mat, the bottom of the wall. Repair it and run the fan. The University of Maryland notes that this is often enough to eliminate them.',
        },
        {
          question: 'Are these fleas or springtails?',
          answer: 'Look at who is getting bitten. Fleas go for the ankles and follow pets. Springtails stay near water and bite nobody. Our [flea page](pest/fleas) describes an easy test with white socks.',
        },
        {
          question: 'Do springtails mean I have a leak?',
          answer: 'Sometimes. A few in a plant pot point to overwatering. If they always come out of the same wall or floor, have the plumbing checked, because a leak can be hidden behind it.',
        },
        {
          question: 'I rent. Should I tell my landlord?',
          answer: 'Yes, as soon as the water comes from a pipe, the roof or a wall. Send photos in writing. If it turns out to be fleas or another insect that needs treatment, read [who pays the exterminator](guide/who-pays-exterminator).',
        },
        {
          question: 'Do springtails go away on their own?',
          answer: 'Outside, yes. Swarms disappear within about a week, or as soon as the soil dries. Indoors, they die soon after they arrive unless they find moisture. In a wet, mouldy corner they can stay.',
        },
      ],
    },
  },
};

export default springtails;
