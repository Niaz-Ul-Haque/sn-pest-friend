import type { Guide } from '../types';

const waspOrBee: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'hornets',
  related: ['guide/wasp-nest', 'pest/wasps', 'pest/hornets', 'guide/identify-bug-bites'],
  sources: [
    { label: 'Gouvernement du Québec, frelons, guêpes et abeilles', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles' },
    { label: "Ville de Montréal, signaler un essaim d'abeilles", url: 'https://montreal.ca/signaler-un-essaim-dabeilles' },
    { label: 'Polliflora, différences entre abeilles, guêpes et bourdons (PDF)', url: 'https://polliflora.com/wp-content/uploads/2023/06/Differences-entre-abeilles-guepes-et-bourdons.pdf' },
    { label: 'Abeilles citoyennes, les insectes pollinisateurs sauvages du Québec (PDF, 2023)', url: 'https://www.agrireseau.net/documents/Document_113409.pdf' },
    { label: 'Penn State Extension, social bees and wasps', url: 'https://extension.psu.edu/common-social-bees-and-wasps-of-pennsylvania-behavior-lifecycle-and-management' },
    { label: 'Iowa State University Extension, bumble bees', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/bumble-bee' },
  ],
  text: {
    fr: {
      title: 'Guêpe ou abeille? Un tableau pour les reconnaître',
      description: "Guêpe, abeille, bourdon ou guêpe à taches blanches : à quoi chacun ressemble, lequel pique plusieurs fois et qui appeler pour un essaim à Montréal.",
      cardText: "Lisse ou poilu, nid de papier ou de cire : reconnaître l'insecte avant d'appeler quelqu'un.",
      heading: 'Est-ce une guêpe, une abeille ou un bourdon?',
      summary: "Une guêpe est mince, lisse et jaune vif. Une abeille à miel est velue et brune, et un bourdon est gros et très poilu. L'insecte noir à face blanche est une guêpe à taches blanches. Appelez-nous pour un nid de guêpes et un apiculteur pour des abeilles.",
      sections: [
        {
          heading: 'Le tableau pour les distinguer',
          blocks: [
            {
              table: {
                caption: 'Six insectes jaunes, bruns ou noirs qui bourdonnent',
                head: ['Insecte', 'Allure', 'Nid', 'Quoi faire'],
                rows: [
                  ['[Guêpe](pest/wasps)', '10 à 25 mm, mince, lisse, jaune et noire', 'Papier gris, sous un toit, dans un mur ou dans le sol', "[Laissez le nid ou faites-le enlever](guide/wasp-nest)"],
                  ['[Guêpe à taches blanches](pest/hornets)', '13 à 20 mm, noire, face blanche', 'Gros ballon de papier gris fermé', 'Restez à 3 m du nid'],
                  ['Abeille à miel', 'Environ 12 mm, velue, brun foncé à jaune', 'Rayons de cire, dans une ruche ou une cavité', 'Appelez un apiculteur'],
                  ['Bourdon', '15 à 25 mm, rond, très poilu', 'Cellules de cire, souvent dans un trou du sol', "Laissez-le jusqu'à l'hiver"],
                  ['Abeille charpentière', "Taille d'un bourdon, abdomen noir, lisse et luisant", 'Trou rond dans du bois nu', 'Laissez le nid et peignez le reste du bois'],
                  ['Syrphe', '3 à 25 mm, deux ailes, gros yeux, antennes courtes', 'Aucun', "Rien, c'est une mouche sans dard"],
                ],
              },
            },
            "Une abeille à miel meurt après une seule piqûre. Les guêpes et les [bourdons](https://beespotter.org/topics/stings/) peuvent piquer plusieurs fois, surtout si on dérange leur nid. Chez l'abeille charpentière, la femelle pique rarement et le mâle n'a pas de dard.",
            "Si un insecte rayé s'intéresse à votre hamburger, c'est une guêpe. Le [gouvernement du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles) précise que les abeilles se nourrissent seulement de pollen et de nectar.",
            "S'il fait du surplace devant une fleur, regardez ses yeux. Le syrphe a une grosse tête et de grands yeux de mouche, et les larves de certaines espèces mangent les pucerons de votre jardin.",
          ],
        },
        {
          heading: 'La guêpe à taches blanches',
          blocks: [
            "Son nom anglais, « bald-faced hornet », la fait passer pour un frelon. C'est une guêpe qui bâtit un gros nid fermé dans un arbre ou sur un bâtiment. Loin du nid, elle est plutôt docile. Si on la dérange chez elle, elle pique plusieurs fois et peut projeter du venin vers les yeux, selon [Penn State](https://extension.psu.edu/common-social-bees-and-wasps-of-pennsylvania-behavior-lifecycle-and-management).",
            "Un nid haut dans un arbre, loin du passage, peut attendre les fortes gelées. Appelez s'il est à 3 m ou moins d'une porte.",
          ],
        },
        {
          heading: "Un essaim d'abeilles sur une branche ou un mur",
          blocks: [
            "Des milliers d'abeilles agglutinées sur une branche, une voiture ou un mur forment un essaim. Elles attendent que leurs éclaireuses trouvent un nouveau logis, ce qui prend en général de 24 à 48 heures. Elles n'ont pas encore de territoire à défendre et piquent peu.",
            {
              steps: [
                'Rentrez les enfants et le chien, et restez à quelques mètres.',
                "Ne vaporisez rien et n'arrosez pas l'essaim.",
                "Prenez une photo de loin et notez l'adresse.",
                "Dans les 19 arrondissements de Montréal, du 1er mai au 31 août, envoyez les deux à la coopérative [Polliflora](https://polliflora.com/nos-services/recolte-dessaim/), à sosabeille@polliflora.com, ou appelez au 438 923-3105. Elle récupère les abeilles vivantes.",
                "Ailleurs, par exemple à Laval ou à Westmount, et hors saison, appelez un apiculteur près de chez vous. Pour une question sur les abeilles, le ministère de l'Agriculture répond au 1 844 264-6289.",
              ],
            },
          ],
        },
        {
          heading: 'Des abeilles à miel dans un mur',
          blocks: [
            "Si des abeilles brunes entrent et sortent par la même fente pendant des semaines, une colonie vit dans le mur. Polliflora ne se déplace pas dans ce cas. Cherchez un apiculteur qui retire des colonies des bâtiments. Si vous louez, avertissez votre propriétaire par écrit, parce qu'il faudra ouvrir le mur.",
            "Ne bouchez pas la fente. Des abeilles enfermées peuvent percer le gypse et sortir dans la pièce, selon Penn State. Une colonie bien installée peut avoir plus de 45 kg de miel. Tous les rayons doivent sortir avant qu'on referme, sinon ils attirent d'autres essaims et d'autres insectes.",
          ],
        },
        {
          heading: 'Des bourdons dans un mur ou sous le perron',
          blocks: [
            "Laissez-les finir leur été. Polliflora déconseille fortement de détruire un nid de bourdons, parce que ce sont des pollinisateurs très utiles. Le nid compte au plus quelques centaines d'insectes, la colonie meurt avant l'hiver et le nid ne sert pas une deuxième année.",
            {
              list: [
                "Ne bouchez pas l'entrée tant que vous voyez du va-et-vient.",
                "Passez par une autre porte et tenez les enfants loin du trou.",
                "Fermez l'ouverture en décembre, quand le nid est vide.",
              ],
            },
            "Le Québec compte environ 24 espèces de bourdons. Le [bourdon à tache rousse](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/bourdon-tache-rousse) y est menacé, et sa dernière observation ici remonterait à 1996.",
          ],
        },
        {
          heading: "Ce qu'on traite et ce qu'on laisse tranquille",
          blocks: [
            "On enlève les nids de guêpes. Si votre photo montre des abeilles ou des bourdons, on ne traite pas et on vous dit qui appeler. [Envoyez-nous la photo](whatsapp) avant de prendre rendez-vous. Pour des guêpes, l'inspection est gratuite et on vous dit le prix avant de commencer.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Le dard est resté dans la peau, que faire?',
          answer: "C'était probablement une abeille à miel, car une guêpe ne laisse pas son dard. Enlevez-le le plus vite possible en grattant avec le bord d'une carte de crédit, conseille le [Manuel Merck](https://www.merckmanuals.com/fr-ca/accueil/l%C3%A9sions-et-intoxications/morsures-et-piq%C3%BBres/piq%C3%BBres-d-abeilles-de-gu%C3%AApes-de-frelons-et-de-fourmis). Appelez le 911 si la personne respire mal, si ses lèvres ou sa langue enflent, si elle vomit soudainement ou si elle perd connaissance. Notre guide sur les [nids de guêpes](guide/wasp-nest) dit quoi faire après une piqûre.",
        },
        {
          question: 'Une grosse abeille noire tourne autour de ma galerie, est-ce une abeille charpentière?',
          answer: "C'est possible. L'espèce est présente au Québec, selon [Bees of Canada](https://www.beesofcanada.com/species/xylocopa-virginica-virginica-linnaeus-1771). Cherchez un trou parfaitement rond dans du bois nu. Si le nid ne menace pas la structure, on peut le laisser en place, selon [Penn State](https://extension.psu.edu/the-eastern-carpenter-bee-beneficial-pollinator-or-unwelcome-houseguest). La peinture ou la teinture empêche d'autres abeilles de creuser, mais ne déloge pas celles qui sont déjà installées.",
        },
        {
          question: 'De petites abeilles sortent de trous dans ma pelouse au printemps, est-ce dangereux?',
          answer: "Non. Ce sont des abeilles solitaires, qui creusent chacune leur tunnel et piquent très rarement. Elles volent pendant 2 à 4 semaines, selon l'[Université du Maryland](https://extension.umd.edu/resource/mining-bees-lawns), alors laissez-les finir. Si des insectes jaunes et lisses passent tous par le même trou, c'est plutôt un [nid de guêpes](guide/ground-wasp-nest). Ne tondez pas près de l'entrée.",
        },
      ],
    },
    en: {
      title: 'Wasp vs bee: a table to tell them apart',
      description: 'Wasp, honey bee, bumblebee or bald-faced hornet: what each one looks like, which can sting more than once, and who to call about a bee swarm in Montreal.',
      cardText: 'Smooth or fuzzy, paper nest or wax: work out which insect you have before you call anyone.',
      heading: 'Is it a wasp, a bee or a bumblebee?',
      summary: 'A wasp is slim, smooth and bright yellow. A honey bee is fuzzy and brown, and a bumblebee is big and very hairy. The black insect with a white face is a bald-faced hornet. Call us for a wasp nest and a beekeeper for bees.',
      sections: [
        {
          heading: 'A table to tell them apart',
          blocks: [
            {
              table: {
                caption: 'Six yellow, brown or black insects that buzz',
                head: ['Insect', 'Look', 'Nest', 'What to do'],
                rows: [
                  ['[Wasp](pest/wasps)', '10 to 25 mm, slim, smooth, yellow and black', 'Grey paper, under a roof, in a wall or in the ground', '[Leave the nest or have it removed](guide/wasp-nest)'],
                  ['[Bald-faced hornet](pest/hornets)', '13 to 20 mm, black with a white face', 'Large closed ball of grey paper', 'Stay 3 m from the nest'],
                  ['Honey bee', 'About 12 mm, fuzzy, dark brown to yellow', 'Wax combs, in a hive or a cavity', 'Call a beekeeper'],
                  ['Bumblebee', '15 to 25 mm, round, very hairy', 'Wax cells, often in a hole in the ground', 'Leave it until winter'],
                  ['Carpenter bee', 'Size of a bumblebee, black abdomen, bare and shiny', 'Round hole in bare wood', 'Leave the nest and paint the rest of the wood'],
                  ['Hover fly', '3 to 25 mm, two wings, big eyes, short antennae', 'None', 'Nothing, it is a fly with no stinger'],
                ],
              },
            },
            'A honey bee dies after a single sting. Wasps and [bumblebees](https://beespotter.org/topics/stings/) can sting several times, mostly when their nest is disturbed. Female carpenter bees rarely sting, and the males have no stinger.',
            'If a striped insect wants your burger, it is a wasp. The [Quebec government](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles) (in French) points out that bees eat only pollen and nectar.',
            'If it hangs in the air in front of a flower, look at its eyes. A hover fly has a big head and the large eyes of a fly, and the larvae of some species eat the aphids in your garden.',
          ],
        },
        {
          heading: 'The bald-faced hornet',
          blocks: [
            'Despite the name, it is a wasp. It builds a big closed nest in a tree or on a building. Away from the nest it is fairly docile. Disturb it at home and it stings several times and can spray venom toward your eyes, according to [Penn State](https://extension.psu.edu/common-social-bees-and-wasps-of-pennsylvania-behavior-lifecycle-and-management).',
            'A nest high in a tree, away from where people walk, can wait for the hard frosts. Call if it is within 3 m of a door.',
          ],
        },
        {
          heading: 'A swarm of bees on a branch or a wall',
          blocks: [
            'Thousands of bees bunched together on a branch, a car or a wall are a swarm. They are waiting for their scouts to find a new home, which usually takes 24 to 48 hours. They have no territory to defend yet and seldom sting.',
            {
              steps: [
                'Bring the children and the dog inside, and stay a few metres back.',
                'Do not spray the swarm with anything, including water.',
                'Take a photo from a distance and write down the address.',
                "In Montreal's 19 boroughs, from May 1 to August 31, send both to the [Polliflora](https://polliflora.com/nos-services/recolte-dessaim/) co-op at sosabeille@polliflora.com, or call 438 923-3105. They collect the bees alive.",
                'Elsewhere, such as Laval or Westmount, and outside those dates, call a beekeeper near you. The agriculture ministry answers questions about bees at 1 844 264-6289.',
              ],
            },
          ],
        },
        {
          heading: 'Honey bees in a wall',
          blocks: [
            'If brown bees go in and out of the same gap for weeks, a colony is living in the wall. Polliflora does not take these jobs. Look for a beekeeper who removes colonies from buildings. If you rent, tell your landlord in writing, because the wall will have to be opened.',
            'Do not seal the gap. Trapped bees can chew through drywall and come out into the room, according to Penn State. A settled colony can hold more than 45 kg of honey. All the comb has to come out before the wall is closed, or it will draw new swarms and other insects.',
          ],
        },
        {
          heading: 'Bumblebees in a wall or under the steps',
          blocks: [
            'Let them finish their summer. Polliflora strongly advises against destroying a bumblebee nest, because they are very useful pollinators. The nest holds a few hundred insects at most, the colony dies before winter, and the nest is not used a second year.',
            {
              list: [
                'Do not block the entrance while you still see them coming and going.',
                'Use another door and keep children away from the hole.',
                'Close the opening in December, when the nest is empty.',
              ],
            },
            'Quebec has about 24 species of bumblebee. The [rusty-patched bumblebee](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/bourdon-tache-rousse) (page in French) is threatened here and was apparently last seen in the province in 1996.',
          ],
        },
        {
          heading: 'What we treat and what we leave alone',
          blocks: [
            'We remove wasp nests. If your photo shows honey bees or bumblebees, we do not treat them, and we tell you who to call. [Send us the photo](whatsapp) before you book. For wasps, the inspection is free and you get the price before we start.',
          ],
        },
      ],
      faqs: [
        {
          question: 'The stinger is still in the skin. What should I do?',
          answer: 'It was probably a honey bee, because wasps do not leave a stinger behind. Get it out as fast as you can by scraping with the edge of a credit card, says the [Merck Manual](https://www.merckmanuals.com/en-ca/home/injuries-and-poisoning/bites-and-stings/bee-wasp-hornet-and-ant-stings). Call 911 if the person has trouble breathing, if their lips or tongue swell, if they suddenly vomit or if they pass out. Our [wasp nest](guide/wasp-nest) guide covers what to do after a sting.',
        },
        {
          question: 'A big black bee keeps circling my deck. Is it a carpenter bee?',
          answer: 'It could be. The species is found in Quebec, according to [Bees of Canada](https://www.beesofcanada.com/species/xylocopa-virginica-virginica-linnaeus-1771). Look for a perfectly round hole in bare wood. If the nest does not threaten the structure, it can be left in place, according to [Penn State](https://extension.psu.edu/the-eastern-carpenter-bee-beneficial-pollinator-or-unwelcome-houseguest). Paint or stain keeps other bees from drilling, but does not drive out the ones that have already moved in.',
        },
        {
          question: 'Small bees are coming out of holes in my lawn in spring. Are they dangerous?',
          answer: 'No. These are solitary bees. Each one digs its own tunnel, and they very rarely sting. They fly for 2 to 4 weeks, according to the [University of Maryland](https://extension.umd.edu/resource/mining-bees-lawns), so let them finish. If smooth yellow insects all use the same hole, it is more likely a [wasp nest](guide/ground-wasp-nest). Do not mow near the entrance.',
        },
      ],
    },
  },
};

export default waspOrBee;
