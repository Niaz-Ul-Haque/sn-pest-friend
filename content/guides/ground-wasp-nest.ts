import type { Guide } from '../types';

const groundWaspNest: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'wasps',
  related: ['pest/wasps', 'guide/wasp-nest', 'guide/wasp-or-bee', 'guide/choose-exterminator', 'guide/pest-calendar'],
  sources: [
    { label: 'CAA-Québec, la guêpe', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-guepe' },
    { label: "Ville de Montréal, règlement 21-041 sur la vente et l'utilisation des pesticides", url: 'https://montreal.ca/reglements-municipaux/recherche/61576d182f8ac90011ca58b5' },
    { label: 'Ville de Montréal, permis commercial pour les pesticides', url: 'https://montreal.ca/obtenir-un-permis-commercial-pour-lutilisation-de-pesticides' },
    { label: "Ville de Montréal, signaler la présence d'insectes nuisibles", url: 'https://montreal.ca/signaler-la-presence-dinsectes-nuisibles' },
    { label: 'Virginia Tech, Yellowjackets', url: 'https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html' },
    { label: 'Ohio State University, Yellowjacket', url: 'https://ohioline.osu.edu/factsheet/hyg-2075-11' },
  ],
  text: {
    fr: {
      title: 'Nid de guêpes dans le sol : quoi faire et quoi éviter',
      description: "Guêpes de terre, bourdons ou abeilles solitaires? Un tableau pour les reconnaître, ce qu'il ne faut pas verser dans le trou et quand attendre le gel.",
      cardText: "Reconnaître l'insecte, laisser le trou ouvert et décider entre attendre et appeler.",
      heading: "Des guêpes sortent d'un trou dans le gazon, que faire?",
      summary: "Éloignez-vous du trou, rentrez les enfants et le chien, et ne tondez plus de ce côté. Si personne n'y passe, la colonie mourra d'elle-même en novembre ou en décembre. Appelez si le nid est près d'une porte, d'une terrasse ou d'un jeu.",
      sections: [
        {
          heading: 'Guêpe, bourdon ou abeille solitaire',
          blocks: [
            "Observez le trou de loin pendant quelques minutes. Le nombre de trous et le va-et-vient en disent plus que la couleur.",
            {
              table: {
                caption: "Qui vit dans le trou de votre pelouse?",
                head: ["L'insecte", 'Le trou', 'Le va-et-vient', 'Quoi faire'],
                rows: [
                  ['Guêpe jaune, lisse, de 10 à 25 mm', "Une ou quelques entrées, dans le gazon, le paillis ou au pied d'un arbuste", "Des guêpes entrent et sortent toute la journée", 'Restez loin, puis voyez le tableau plus bas'],
                  ['Bourdon, gros et très poilu, de 15 à 25 mm', "Un seul trou, souvent un ancien terrier de rongeur", "Vol bruyant, quelques centaines d'insectes au plus", "Laissez-le, la colonie meurt au gel"],
                  ['Abeille solitaire, velue, souvent plus petite', "Beaucoup de trous d'environ 6 mm, parfois avec un petit tas de terre", "Elles volent au ras du sol au printemps, de 2 à 4 semaines", "Rien, elles piquent rarement"],
                  ['Guêpe fouisseuse', 'Plusieurs trous dans du sable', 'Elles se posent et disparaissent sous le sable', 'Rien, la Ville demande de ne pas les éliminer'],
                ],
              },
            },
            "L'[Université du Maryland](https://extension.umd.edu/resource/mining-bees-lawns) précise que les abeilles solitaires choisissent la terre nue et le gazon clairsemé. Un gazon plus dense les décourage l'année suivante. En cas de doute, envoyez-nous une photo, ou comparez avec le guide [guêpe ou abeille](guide/wasp-or-bee).",
          ],
        },
        {
          heading: "Repérer l'entrée sans se faire piquer",
          blocks: [
            "Une reine s'installe au printemps, souvent dans un terrier de souris abandonné. À la fin de l'été, un nid peut compter de 4 000 à 5 000 ouvrières, selon l'[Université d'État de l'Ohio](https://ohioline.osu.edu/factsheet/hyg-2075-11). C'est la pire période pour passer la tondeuse dessus.",
            {
              list: [
                "Regardez de jour, quand les ouvrières circulent, et restez à plusieurs mètres.",
                "Cherchez une deuxième entrée. L'[Université Virginia Tech](https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html) note que ces nids en ont souvent plus d'une.",
                "Si vous dérangez le nid par accident, protégez votre visage avec vos mains et courez. C'est la consigne du [gouvernement de la Colombie-Britannique](https://www2.gov.bc.ca/gov/content/environment/pesticides-pest-management/managing-pests/insects/yellow-jackets).",
              ],
            },
          ],
        },
        {
          heading: "Ce qu'il ne faut ni verser ni boucher",
          blocks: [
            {
              list: [
                "L'essence. Elle prend feu facilement et empoisonne le sol. CAA-Québec, Virginia Tech et la Colombie-Britannique la déconseillent toutes les trois.",
                "L'eau de Javel, le diesel et la fumée. Virginia Tech les met sur la même liste.",
                "L'eau bouillante. La Colombie-Britannique en parle, mais avertit qu'on peut s'ébouillanter et préfère qu'un professionnel s'occupe des nids souterrains.",
                "La terre ou une roche sur le trou. Virginia Tech dit de ne pas enterrer le nid, et les guêpes peuvent sortir par une autre entrée.",
              ],
            },
            "On n'a trouvé aucune source officielle qui recommande le boyau d'arrosage. [CAA-Québec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-guepe) conseille aussi de ne pas creuser autour du nid.",
          ],
        },
        {
          heading: 'La règle de Montréal sur les pesticides dehors',
          blocks: [
            "Depuis 2022, un [règlement municipal](https://montreal.ca/reglements-municipaux/recherche/61576d182f8ac90011ca58b5) interdit [33 ingrédients](https://montreal.ca/sujets/utilisation-des-pesticides) de pesticides. Un résident qui l'enfreint risque une amende de 500 $ à 1 000 $.",
            "Un insecticide domestique, celui qu'on trouve en magasin, reste permis dehors s'il porte un numéro d'homologation de Santé Canada et ne contient aucun des 33 ingrédients. Il faut suivre l'étiquette et attendre une journée sans pluie, sous les 25 °C, sans avertissement de smog, avec un vent de 10 km/h ou moins. CAA-Québec déconseille quand même de détruire soi-même un nid dans la terre.",
            "Une entreprise peut utiliser des produits commerciaux dehors contre un nid de guêpes, parce que ce cas est [sur la liste de la Ville](https://montreal.ca/obtenir-un-permis-commercial-pour-lutilisation-de-pesticides). Les 33 ingrédients lui sont interdits aussi, et elle doit avoir un permis annuel. Demandez au technicien de vous le montrer, peu importe qui vous appelez.",
          ],
        },
        {
          heading: 'Attendre le gel ou appeler',
          blocks: [
            {
              table: {
                caption: "Quoi faire selon l'endroit où se trouve le trou",
                head: ['Votre situation', 'Quoi faire'],
                rows: [
                  ["Au fond du terrain, personne n'y passe", 'Attendez novembre ou décembre'],
                  ["Dans un coin de gazon que vous pouvez éviter", "Laissez pousser le gazon autour et attendez"],
                  ["Près d'une porte, d'une terrasse ou d'un jeu", 'Appelez'],
                  ['Une personne allergique vit sur place', 'Appelez, même si le nid est loin'],
                  ['Dans un parc ou une ruelle', "[Signalez-le à la Ville](https://montreal.ca/signaler-la-presence-dinsectes-nuisibles), qui n'intervient pas sur un terrain privé"],
                ],
              },
            },
            "Si vous appelez, le traitement des [guêpes](pest/wasps) commence à 150 $, taxes incluses. Dites-nous où est l'entrée et combien vous en avez vu.",
          ],
        },
        {
          heading: 'Plusieurs piqûres à la fois',
          blocks: [
            "Une guêpe qui attaque dégage une odeur qui appelle les autres. Entrez dans la maison ou dans l'auto avant de soigner quoi que ce soit.",
            "Appelez le 911 si la personne respire mal, si ses lèvres ou sa langue enflent, si elle vomit soudainement, si elle perd connaissance ou si elle a de très nombreuses piqûres. Si elle a un auto-injecteur d'épinéphrine, donnez l'injection, puis appelez le 911 quand même. C'est l'ordre du [protocole québécois pour les services de garde](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/famille/publications-adm/Service_de_garde/sante-securite/FO-0648-protocole-epinephrine.pdf).",
            "L'Université d'État de l'Ohio conseille de consulter après plus de dix piqûres, ou pour une piqûre dans la bouche ou près des yeux. Pour les autres cas, Info-Santé répond au 811, et le guide sur les [nids de guêpes](guide/wasp-nest) dit comment soulager la douleur.",
          ],
        },
      ],
      faqs: [
        {
          question: "Des guêpes volent au ras du gazon, mais je ne vois pas de trou. Y a-t-il un nid?",
          answer: "Pas forcément. Les guêpes nichent dans le sol, mais elles chassent aussi dans la pelouse, selon le [gouvernement du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles). Si elles se dispersent dans tous les sens, elles cherchent à manger. Si elles descendent toujours au même endroit, il y a probablement un nid.",
        },
        {
          question: "Mon chien s'est fait piquer près du trou. Que faire?",
          answer: "Éloignez-le du nid et surveillez-le. CAA-Québec dit d'appeler un vétérinaire s'il enfle beaucoup, s'il respire mal ou s'il a été piqué dans la gueule.",
        },
        {
          question: 'Y aura-t-il des guêpes dans le même trou l\'an prochain?',
          answer: "Le vieux nid ne sert généralement pas une deuxième fois, mais une nouvelle reine peut s'installer au même endroit au printemps. Quand plus rien n'en sort, remplissez le trou de terre avant que le sol gèle, ou attendez le dégel.",
        },
      ],
    },
    en: {
      title: 'Ground wasp nest: what to do and what to avoid',
      description: 'Yellowjackets, bumblebees or solitary ground bees? A table to tell them apart, what never to pour down the hole, and when to wait for frost instead.',
      cardText: 'Identify the insect, leave the hole open and choose between waiting and calling.',
      heading: 'Wasps are coming out of a hole in my lawn. What do I do?',
      summary: 'Back away from the hole, bring children and the dog inside, and stop mowing that side. If nobody walks there, the colony will die on its own in November or December. Call if the nest is near a door, a deck or a play area.',
      sections: [
        {
          heading: 'Yellowjacket, bumblebee or solitary bee',
          blocks: [
            'Watch the hole from a distance for a few minutes. The number of holes and the traffic tell you more than the colour.',
            {
              table: {
                caption: 'Who lives in the hole in your lawn?',
                head: ['Insect', 'The hole', 'The traffic', 'What to do'],
                rows: [
                  ['Yellowjacket, smooth, 10 to 25 mm', 'One or a few entrances, in grass, mulch or at the base of a shrub', 'Wasps going in and out all day', 'Keep away, then check the table further down'],
                  ['Bumblebee, big and very hairy, 15 to 25 mm', 'A single hole, often an old rodent burrow', 'Loud flight, a few hundred insects at most', 'Leave it, the colony dies with the frost'],
                  ['Solitary bee, fuzzy, often smaller', 'Many holes about 6 mm wide, sometimes with a small mound of soil', 'They fly just above the ground in spring, for 2 to 4 weeks', 'Nothing, they seldom sting'],
                  ['Digger wasp', 'Several holes in sand', 'They land and disappear under the sand', 'Nothing, the City asks people not to kill them'],
                ],
              },
            },
            'Solitary bees pick bare soil and thin grass, according to the [University of Maryland](https://extension.umd.edu/resource/mining-bees-lawns). A thicker lawn puts them off the following year. If you are not sure, send us a photo or read [wasp or bee](guide/wasp-or-bee).',
          ],
        },
        {
          heading: 'Find the entrance without getting stung',
          blocks: [
            'A queen moves in during spring, often into an abandoned mouse burrow. By late summer a nest can hold 4,000 to 5,000 workers, according to [Ohio State University](https://ohioline.osu.edu/factsheet/hyg-2075-11). That is the worst time to run a lawn mower over it.',
            {
              list: [
                'Look in daylight, when the workers are flying, and stay several metres back.',
                'Look for a second entrance. [Virginia Tech](https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html) says these nests often have more than one.',
                'If you disturb the nest by accident, cover your face with your hands and run. That advice comes from the [Government of British Columbia](https://www2.gov.bc.ca/gov/content/environment/pesticides-pest-management/managing-pests/insects/yellow-jackets).',
              ],
            },
          ],
        },
        {
          heading: 'What not to pour in, and why the hole stays open',
          blocks: [
            {
              list: [
                'Gasoline. It catches fire easily and poisons the soil. CAA-Quebec, Virginia Tech and British Columbia all advise against it.',
                'Bleach, diesel and smoke. Virginia Tech puts them on the same list.',
                'Boiling water. British Columbia mentions it, warns that you can scald yourself, and would rather leave underground nests to a professional.',
                'Soil or a rock over the hole. Virginia Tech says not to bury the nest, and the wasps may have another way out.',
              ],
            },
            'We found no official source that recommends the garden hose. [CAA-Quebec](https://www.caaquebec.com/en/advices/maintaining-a-home/guides/guide-to-insect-pests/wasps) also says not to dig around the nest.',
          ],
        },
        {
          heading: "Montreal's rule on outdoor pesticides",
          blocks: [
            'Since 2022, a [city by-law](https://montreal.ca/reglements-municipaux/recherche/61576d182f8ac90011ca58b5) (in French) has banned [33 pesticide ingredients](https://montreal.ca/en/topics/using-pesticides). A resident who breaks it risks a fine of $500 to $1,000.',
            'A domestic insecticide, the kind sold in stores, is still allowed outdoors if it has a Health Canada registration number and contains none of the 33 ingredients. You have to follow the label and wait for a day with no rain, below 25 °C and no smog warning, with wind of 10 km/h or less. CAA-Quebec still advises against destroying a ground nest yourself.',
            'A company may use commercial products outdoors on a wasp nest, because that case is [on the list the City allows](https://montreal.ca/en/get-commercial-permit-pesticide-use). The 33 ingredients are off limits to it too, and it needs an annual permit. Ask the technician to show it to you, whoever you call.',
          ],
        },
        {
          heading: 'Wait for frost or call',
          blocks: [
            {
              table: {
                caption: 'What to do, by where the hole is',
                head: ['Your situation', 'What to do'],
                rows: [
                  ['At the back of the lot, where nobody goes', 'Wait until November or December'],
                  ['In a patch of lawn you can avoid', 'Let the grass grow around it and wait'],
                  ['Near a door, a deck or a play area', 'Call'],
                  ['Someone with a sting allergy lives there', 'Call, even if the nest is far from the house'],
                  ['In a park or an alley', '[Report it to the City](https://montreal.ca/en/report-harmful-insects), which does not work on private land'],
                ],
              },
            },
            'If you do call, treatment for [wasps](pest/wasps) starts at $150, taxes included. Tell us where the entrance is and how many you saw.',
          ],
        },
        {
          heading: 'Several stings at once',
          blocks: [
            'An attacking wasp gives off a scent that calls the others. Get into the house or the car before you treat anything.',
            'Call 911 if the person has trouble breathing, if their lips or tongue swell, if they suddenly vomit or pass out, or if they have a very large number of stings. If they have an epinephrine auto-injector, give the injection, then call 911 anyway. That is the order in the [Quebec protocol for childcare centres](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/famille/publications-adm/Service_de_garde/sante-securite/FO-0648-protocole-epinephrine.pdf) (in French).',
            'Ohio State University says to see a doctor after more than ten stings, or for a sting in the mouth or near the eyes. For anything else, Info-Santé answers at 811, and our guide to [wasp nests](guide/wasp-nest) says how to ease the pain.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Wasps are flying low over the grass, but I see no hole. Is there a nest?',
          answer: 'Maybe not. Wasps nest in the ground, but they also hunt in lawns, according to the [Quebec government](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles) (page in French). If they scatter in every direction, they are looking for food. If they keep dropping to the same spot, there is probably a nest.',
        },
        {
          question: 'My dog got stung near the hole. What should I do?',
          answer: 'Take the dog away from the nest and keep an eye on it. CAA-Quebec says to contact a vet if there is a lot of swelling, trouble breathing, or a sting inside the mouth.',
        },
        {
          question: 'Will there be wasps in the same hole next year?',
          answer: 'The old nest is not usually used a second time, but a new queen can settle in the same spot in spring. Once nothing comes out of the hole, fill it with soil before the ground freezes, or wait for the thaw.',
        },
      ],
    },
  },
};

export default groundWaspNest;
