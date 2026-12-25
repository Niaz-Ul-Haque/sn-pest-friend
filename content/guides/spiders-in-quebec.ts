import type { Guide } from '../types';

const spidersInQuebec: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'spiders',
  related: ['pest/spiders', 'guide/identify-bug-bites', 'guide/bed-bug-bites', 'pest/centipedes'],
  sources: [
    { label: "INSPQ, morsures d'araignées au Québec, Bulletin d'information toxicologique (PDF, 2015)", url: 'https://www.inspq.qc.ca/sites/default/files/toxicologie-clinique/bit/2015bit_v31_n1_p_16-22.pdf' },
    { label: 'Santé Canada, araignées', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/araignees.html' },
    { label: "Protégez-Vous, araignées dans votre résidence (avec l'Insectarium de Montréal)", url: 'https://www.protegez-vous.ca/nouvelles/habitation/araignees-pour-ou-contre-ces-intruses-dans-votre-residence' },
    { label: "Le Manuel Merck, morsures d'araignées", url: 'https://www.merckmanuals.com/fr-ca/accueil/l%C3%A9sions-et-intoxications/morsures-et-piq%C3%BBres/morsures-d-araign%C3%A9es' },
    { label: 'Penn State Extension, wolf spiders', url: 'https://extension.psu.edu/wolf-spiders' },
    { label: 'UC Davis, Bohart Museum of Entomology, sac spiders (PDF)', url: 'https://bohart.ucdavis.edu/sites/g/files/dgvnsk4616/files/media/documents/note_13_sac_spiders.pdf' },
  ],
  text: {
    fr: {
      title: 'Araignées du Québec : laquelle est chez vous?',
      description: "Araignée loup, araignée de cave, dolomède ou araignée à sac jaune : un tableau pour les reconnaître, ce que fait une vraie morsure et quand appeler.",
      cardText: 'Six araignées de maison dans un tableau, et ce que fait une vraie morsure.',
      heading: 'Les araignées des maisons du Québec sont-elles dangereuses?',
      summary: "Non, aucune de celles qui vivent dans nos maisons, selon une biologiste de l'Insectarium de Montréal. Quelques-unes mordent si on les coince, et la douleur passe en général en une journée. Pour une douleur intense ou des crampes, appelez le Centre antipoison au 1 800 463-5060.",
      sections: [
        {
          heading: 'Laquelle avez-vous vue?',
          blocks: [
            {
              table: {
                caption: "Six araignées qu'on trouve dans les maisons du Québec",
                head: ['Araignée', 'Corps, sans les pattes', 'À quoi on la reconnaît', 'Où on la voit'],
                rows: [
                  ['Araignée domestique', '4 à 6 mm', "Toile en désordre dans un coin", 'Sous-sol, solives, fenêtres'],
                  ['Araignée de cave', '7 à 8 mm', "Très longues pattes fines, pend à l'envers", 'Coins frais et humides'],
                  ['[Araignée loup](pest/spiders)', "Jusqu'à 30 mm", 'Brun foncé, court au sol, sans toile', "Plancher du sous-sol et garage, à l'automne"],
                  ['[Araignée sauteuse](https://extension.psu.edu/zebra-jumper)', '4 à 6 mm', 'Petite, bandes noires et blanches', 'Murs extérieurs, clôtures, intérieur'],
                  ['Dolomède', '7 à 26 mm', "Pattes à anneaux, jusqu'à 75 mm d'envergure", "Chalets, bord de l'eau, maisons près d'un boisé"],
                  ['Araignée à sac jaune', '5 à 10 mm', 'Jaune pâle ou verdâtre, petit sac de soie', "Coin d'un mur et du plafond, derrière un cadre"],
                ],
              },
            },
            "Le dolomède et la grosse araignée loup se ressemblent beaucoup. Le dolomède a des anneaux bruns et noirs sur les pattes, mais une espèce d'araignée loup en a aussi, plus pâles. Quant à l'araignée de cave, [Penn State](https://extension.psu.edu/longbodied-cellar-spider) ne lui connaît aucune morsure.",
            "Une bestiole à longues pattes qui file sur le mur et qui en a bien plus que huit est une [scutigère](pest/centipedes).",
          ],
        },
        {
          heading: "L'araignée à sac jaune et ses petits cocons",
          blocks: [
            "Elle se repose dans un sac de soie collé dans un coin de plafond, derrière une tablette ou un cadre. La nuit, elle marche sur les murs, et elle se laisse tomber au bout d'un fil si on la dérange. La base de données GBIF compte des dizaines d'observations dans la région de Montréal.",
            "Elle mord quand elle se retrouve coincée contre la peau, dans un vêtement ou dans la literie. L'université de Californie à Davis décrit une brûlure immédiate, puis une rougeur et une légère enflure.",
            "On lit parfois que cette morsure détruit la peau. Des chercheurs ont examiné 20 morsures confirmées aux États-Unis et en Australie, et [aucune n'a causé de nécrose](https://pubmed.ncbi.nlm.nih.gov/16760517/). Dans les autres études publiées, ils ont trouvé un seul cas, léger, causé par une espèce européenne. Aspirez les sacs et secouez les vêtements qui ont traîné par terre.",
          ],
        },
        {
          heading: "À quoi ressemble une vraie morsure d'araignée",
          blocks: [
            "Les rares morsures confirmées d'araignée domestique ont laissé une marque rouge et une douleur qui montait pendant une heure, puis partait en 4 à 24 heures, selon [Penn State](https://extension.psu.edu/common-house-spider). Celle de l'araignée loup fait à peu près la même chose, avec parfois de l'enflure.",
            "Personne ne peut nommer l'araignée en regardant la marque, précise le Manuel Merck. Souvent, ce n'en est pas une. L'INSPQ cite une série de 600 morsures soupçonnées où 80 % avaient une autre cause, comme une piqûre d'insecte ou une infection de la peau.",
            {
              table: {
                caption: 'Quoi faire selon ce que vous voyez',
                head: ['Ce que vous voyez ou sentez', 'Quoi faire'],
                rows: [
                  ['Une marque rouge et une douleur légère', "Lavez, mettez de la glace et surveillez jusqu'au lendemain"],
                  ['Plusieurs boutons au réveil', 'Cherchez des [punaises de lit](guide/bed-bug-bites)'],
                  ["Une plaie qui s'agrandit ou qui coule", 'Appelez le 811 ou voyez un médecin, car cela peut être une infection'],
                  ['Douleur intense, crampes, nausées ou sueurs', "Allez à l'hôpital et appelez le Centre antipoison"],
                  ['Difficulté à respirer', 'Appelez le 911'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Quoi faire après une morsure',
          blocks: [
            {
              steps: [
                "Gardez l'araignée dans un pot, même écrasée, si vous pouvez le faire sans vous faire mordre encore. Sinon, prenez une photo.",
                "Lavez la peau à l'eau et au savon.",
                'Mettez de la glace dans une serviette sur la morsure pendant 15 minutes, une ou deux fois par heure. Laissez le bras ou la jambe au repos.',
                'Appelez le Centre antipoison du Québec au 1 800 463-5060 et décrivez ce que vous avez vu.',
              ],
            },
            "De 2009 à 2014, le centre a reçu 140 appels pour des morsures d'araignée possibles. Dans 113 cas, la personne a été surveillée à la maison, et une seule a ensuite été envoyée à l'hôpital, selon l'[INSPQ](https://www.inspq.qc.ca/sites/default/files/toxicologie-clinique/bit/2015bit_v31_n1_p_16-22.pdf).",
          ],
        },
        {
          heading: 'Veuve noire et recluse brune',
          blocks: [
            "La veuve noire du Nord vit dans la nature à quelques endroits du sud du Québec, et ses morsures y sont extrêmement rares. La recluse brune vit dans le centre et le sud des États-Unis. Notre page sur les [araignées](pest/spiders) explique comment reconnaître une veuve noire.",
          ],
        },
        {
          heading: "Faut-il s'en débarrasser?",
          blocks: [
            "Pour une araignée seule, prenez un verre et un carton. Santé Canada déconseille d'éliminer toutes les araignées avec des produits chimiques, parce qu'elles mangent des insectes. Un traitement a du sens quand les toiles reviennent chaque semaine dans plusieurs pièces. Son prix dépend de la taille du logement et de l'accès aux endroits à traiter. L'inspection est gratuite, et le [calculateur](quote) donne une estimation.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Les araignées du Québec ont-elles du venin?',
          answer: "Presque toutes en ont, pour paralyser leurs proies. Sur les quelque 50 000 espèces connues dans le monde, à peine 0,5 % seraient toxiques pour les humains, selon la biologiste de l'Insectarium citée par [Protégez-Vous](https://www.protegez-vous.ca/nouvelles/habitation/araignees-pour-ou-contre-ces-intruses-dans-votre-residence). Les crochets des araignées de maison sont souvent trop petits pour percer la peau, ajoute [CAA-Québec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/laraignee).",
        },
        {
          question: 'Quelle est cette énorme araignée au chalet?',
          answer: "Probablement un dolomède. Il vit près de l'eau ou dans les boisés et entre dans les bâtiments. [Penn State](https://extension.psu.edu/fishing-spider) le dit timide et compare sa morsure à une piqûre d'abeille ou de guêpe, sauf chez les personnes sensibles au venin. Un grand bol et un carton font mieux l'affaire qu'un verre.",
        },
        {
          question: "J'ai trouvé une araignée noire dans mes raisins, que faire?",
          answer: "N'y touchez pas avec les doigts. Si elle est luisante avec un sablier rouge sous le ventre, l'[Agence canadienne d'inspection des aliments](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/fruits-legumes/mesures-precaution) conseille de la tuer rapidement et de la jeter avec prudence. Si elle vous a mordu, voyez un médecin sans attendre et appelez le Centre antipoison. Les raisins, eux, ne sont pas toxiques. Détachez-les de la grappe et lavez-les.",
        },
      ],
    },
    en: {
      title: 'Spiders in Quebec homes: which one did you find?',
      description: 'Wolf spider, cellar spider, fishing spider or yellow sac spider: a table to tell them apart, what a real spider bite looks like and when to call someone.',
      cardText: 'Six house spiders in one table, and what a real spider bite does.',
      heading: 'Are there poisonous spiders in Quebec homes?',
      summary: 'No spider that lives in our homes is dangerous, according to a biologist at the Montreal Insectarium. A few will bite if they are trapped, and the pain is usually gone within a day. For severe pain or cramps, call the Quebec Poison Control Centre at 1 800 463-5060.',
      sections: [
        {
          heading: 'Which one did you see?',
          blocks: [
            {
              table: {
                caption: 'Six spiders found in Quebec homes',
                head: ['Spider', 'Body, without the legs', 'How to recognize it', 'Where you see it'],
                rows: [
                  ['House spider', '4 to 6 mm', 'Messy web in a corner', 'Basement, joists, windows'],
                  ['Cellar spider', '7 to 8 mm', 'Very long thin legs, hangs upside down', 'Cool, damp corners'],
                  ['[Wolf spider](pest/spiders)', 'Up to 30 mm', 'Dark brown, runs on the floor, no web', 'Basement floor and garage, in fall'],
                  ['[Jumping spider](https://extension.psu.edu/zebra-jumper)', '4 to 6 mm', 'Small, with black and white bands', 'Outside walls, fences, indoors'],
                  ['Fishing spider', '7 to 26 mm', 'Ringed legs, up to 75 mm across', 'Cottages, waterfront, homes near woods'],
                  ['Yellow sac spider', '5 to 10 mm', 'Pale yellow or greenish, small silk sac', 'Where a wall meets the ceiling, behind a picture'],
                ],
              },
            },
            'A fishing spider and a big wolf spider look a lot alike. A fishing spider has brown and black rings on its legs, but one kind of wolf spider has them too, in a paler shade. The cellar spider is not known to bite people, according to [Penn State](https://extension.psu.edu/longbodied-cellar-spider).',
            'If it has long legs, races along the wall and has far more than eight of them, it is a [house centipede](pest/centipedes).',
          ],
        },
        {
          heading: 'The yellow sac spider and its small cocoons',
          blocks: [
            'It rests in a silk sac stuck in a corner of the ceiling, behind a shelf or a picture. At night it walks on the walls, and it drops on a thread if you disturb it. The GBIF database holds dozens of sightings from the Montreal area.',
            'It bites when it gets trapped against skin, in clothing or bedding. The University of California, Davis describes an immediate sting, then redness and mild swelling.',
            'You may read that this bite destroys the skin. Researchers looked at 20 confirmed bites in the United States and Australia, and [none caused necrosis](https://pubmed.ncbi.nlm.nih.gov/16760517/). In the other published studies they found a single case, a mild one caused by a European species. Vacuum up the sacs and shake out clothes that were left on the floor.',
          ],
        },
        {
          heading: 'What a real spider bite looks like',
          blocks: [
            'The few confirmed house spider bites left a red mark and pain that built for an hour, then went away in 4 to 24 hours, according to [Penn State](https://extension.psu.edu/common-house-spider). A wolf spider bite does much the same, sometimes with swelling.',
            "Nobody can name the spider from the mark, says the Merck Manual. Often it was not a spider at all. The INSPQ, Quebec's public health institute, cites a series of 600 suspected bites in which 80% had another cause, such as an insect bite or a skin infection.",
            {
              table: {
                caption: 'What to do depending on what you see',
                head: ['What you see or feel', 'What to do'],
                rows: [
                  ['A red mark and mild pain', 'Wash it, put ice on it and check it the next day'],
                  ['Several bumps when you wake up', 'Look for [bed bugs](guide/bed-bug-bites)'],
                  ['A sore that grows or oozes', 'Call 811 or see a doctor, because it may be an infection'],
                  ['Severe pain, cramps, nausea or sweating', 'Go to the hospital and call Poison Control'],
                  ['Trouble breathing', 'Call 911'],
                ],
              },
            },
          ],
        },
        {
          heading: 'What to do after a bite',
          blocks: [
            {
              steps: [
                'Keep the spider in a jar, even squashed, if you can do it without getting bitten again. If you cannot, take a photo.',
                'Wash the skin with soap and water.',
                'Hold ice wrapped in a towel on the bite for 15 minutes, once or twice an hour. Rest the arm or leg.',
                'Call the Quebec Poison Control Centre at 1 800 463-5060 and describe what you saw.',
              ],
            },
            'From 2009 to 2014, the centre took 140 calls about possible spider bites. In 113 of them the person was monitored at home, and only one was then sent to hospital, according to the [INSPQ](https://www.inspq.qc.ca/sites/default/files/toxicologie-clinique/bit/2015bit_v31_n1_p_16-22.pdf) (in French).',
          ],
        },
        {
          heading: 'Black widow and brown recluse',
          blocks: [
            'The northern black widow lives in the wild in a few places in southern Quebec, and bites there are extremely rare. The brown recluse lives in the central and southern United States. Our [spiders](pest/spiders) page explains how to recognize a black widow.',
          ],
        },
        {
          heading: 'Do you need to get rid of them?',
          blocks: [
            'For a single spider, use a glass and a piece of cardboard. Health Canada advises against using chemicals to eliminate every spider, because spiders eat insects. Treatment makes sense when webs come back every week in several rooms. The price depends on the size of the home and how easy the spots are to reach. The inspection is free, and the [calculator](quote) gives an estimate.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do spiders in Quebec have venom?',
          answer: 'Almost all of them do, to paralyze their prey. Of the roughly 50,000 species known worldwide, barely 0.5% are thought to be toxic to people, according to the Insectarium biologist quoted by [Protégez-Vous](https://www.protegez-vous.ca/nouvelles/habitation/araignees-pour-ou-contre-ces-intruses-dans-votre-residence) (in French). The fangs of house spiders are often too small to pierce skin, adds [CAA-Québec](https://www.caaquebec.com/en/advices/maintaining-a-home/guides/guide-to-insect-pests/spiders).',
        },
        {
          question: 'What is this huge spider at the cottage?',
          answer: 'Probably a fishing spider. It lives near water or in the woods and comes into buildings. [Penn State](https://extension.psu.edu/fishing-spider) calls it shy and compares its bite to a bee or wasp sting, except in people who are sensitive to the venom. A large bowl and a piece of cardboard work better than a glass.',
        },
        {
          question: 'I found a black spider in my grapes. What should I do?',
          answer: 'Do not touch it with your fingers. If it is shiny with a red hourglass under its belly, the [Canadian Food Inspection Agency](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/fruits-and-vegetables/safety-measures) says to kill it quickly and throw it out carefully. If it bit you, see a doctor right away and call Poison Control. The grapes are not toxic. Take them off the stem and wash them.',
        },
      ],
    },
  },
};

export default spidersInQuebec;
