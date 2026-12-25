import type { Guide } from '../types';

const identifyBugBites: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'mosquitoes',
  related: ['guide/bed-bug-bites', 'pest/bed-bugs', 'pest/fleas', 'pest/ticks', 'pest/spiders', 'guide/bed-bug-look-alikes', 'guide/spiders-in-quebec'],
  sources: [
    { label: 'INSPQ, les punaises de lit : retour vers le futur?', url: 'https://www.inspq.qc.ca/bise/les-punaises-de-lit-retour-vers-le-futur' },
    { label: "INSPQ, soigner une piqûre d'insecte", url: 'https://www.inspq.qc.ca/node/670856' },
    { label: 'Santé Canada, puces', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/puces.html' },
    { label: 'Gouvernement du Québec, maladie de Lyme', url: 'https://www.quebec.ca/sante/problemes-de-sante/a-z/maladie-de-lyme/a-propos' },
    { label: "INSPQ, appels au Centre antipoison pour la veuve noire ou la recluse brune, 2009 à 2014", url: 'https://www.inspq.qc.ca/sites/default/files/toxicologie-clinique/bit/2015bit_v31_n1_p_16-22.pdf' },
    { label: 'Cleveland Clinic, bed bug bites compared with other bites', url: 'https://health.clevelandclinic.org/need-know-bed-bugs' },
  ],
  text: {
    fr: {
      title: "Piqûre d'insecte : puce, punaise, moustique ou tique?",
      description: "Chevilles, bras ou cuir chevelu? Un tableau pour comparer six piqûres selon l'endroit, le nombre et le moment, et les signes à chercher dans la maison.",
      cardText: 'Six piqûres comparées, les signes à chercher chez vous et quand appeler le 811 ou le 911.',
      heading: "Qu'est-ce qui m'a piqué? Reconnaître une piqûre d'insecte",
      summary: "La marque seule ne permet pas de nommer l'insecte, mais l'endroit donne un indice. Aux chevilles, pensez aux puces. Sur les bras ou le dos au réveil, cherchez des punaises de lit. Pour en être sûr, il faut trouver l'insecte ou ses traces.",
      sections: [
        {
          heading: "Comparez l'endroit, le nombre et le moment",
          blocks: [
            {
              table: {
                caption: 'Six piqûres ou morsures comparées',
                head: ['Insecte ou autre', 'Où sur le corps', 'Combien', 'Quand'],
                rows: [
                  ['Punaise de lit', 'Bras, épaules, dos, jambes, visage', 'Plusieurs, en groupe ou en ligne', "La nuit. La marque peut prendre jusqu'à 14 jours à sortir"],
                  ['Puce', 'Chevilles et bas des jambes', 'Trois ou plus, en groupe ou en ligne', "Jour et nuit, surtout d'août à octobre"],
                  ['Moustique', 'Peau que les vêtements ne couvrent pas', 'Souvent une bosse isolée', 'De mai à septembre, surtout du crépuscule à l\'aube'],
                  ['Tique', 'Aine, nombril, aisselles, arrière des genoux, cuir chevelu', 'Une seule, sans douleur et souvent inaperçue', 'Après une sortie dans les herbes, le bois ou le jardin'],
                  ['Guêpe', "Là où elle s'est posée", 'Une, ou plusieurs près d\'un nid', "Le jour, surtout à la fin de l'été. Ça fait mal tout de suite"],
                  ['Araignée', 'Là où elle a été coincée contre la peau', 'Une seule', 'Rarement, par exemple en fouillant dans un garage'],
                ],
              },
            },
            "Servez-vous du tableau pour décider où chercher. L'[INSPQ](https://www.inspq.qc.ca/bise/les-punaises-de-lit-retour-vers-le-futur) décrit les piqûres de punaises de lit comme semblables à celles d'un moustique. Pour confirmer, l'institut se fie aux insectes vivants, aux œufs, aux peaux vides, aux taches de sang et aux crottes. L'[EPA](https://www.epa.gov/bedbugs/how-find-bed-bugs), l'agence américaine de l'environnement, ajoute que l'eczéma et l'urticaire peuvent donner des marques du même genre.",
          ],
        },
        {
          heading: 'Piqûre de puce ou de punaise de lit',
          blocks: [
            "Regardez vos jambes. Si les marques sont seulement sur les chevilles et le bas des jambes, ce sont probablement des puces, selon la [Cleveland Clinic](https://health.clevelandclinic.org/need-know-bed-bugs). Une piqûre de puce est petite, dure et rouge, avec un point au centre.",
            "Si les marques montent sur les bras, les épaules ou le dos, commencez par le lit. Notre guide sur les [piqûres de punaises de lit](guide/bed-bug-bites) montre où regarder, étape par étape.",
            "Un chat ou un chien qui se gratte renforce la piste des puces. Sans animal, elle reste possible, surtout si l'ancien locataire en avait un. La page sur les [puces](pest/fleas) explique pourquoi.",
          ],
        },
        {
          heading: 'Piqûre de moustique ou de punaise de lit',
          blocks: [
            "Une bosse isolée après une soirée sur le balcon vient probablement d'un moustique. Si de nouvelles bosses sortent chaque matin sur la peau qui dépassait des couvertures, inspectez le lit.",
            "Le calendrier aide aussi. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/moustiques.html) situe les moustiques de mai à septembre dans la plupart des régions. En janvier à Montréal, pensez au lit avant de penser au moustique.",
          ],
        },
        {
          heading: "Piqûre d'araignée : souvent autre chose",
          blocks: [
            "Une araignée mord pour se défendre, et rarement. Dans une étude citée par l'[INSPQ](https://www.inspq.qc.ca/sites/default/files/toxicologie-clinique/bit/2015bit_v31_n1_p_16-22.pdf), 80 % de 600 morsures attribuées à des araignées avaient une autre cause, comme une piqûre d'insecte ou une infection de la peau. Si personne n'a vu l'araignée, cherchez d'abord une autre cause.",
            "La veuve noire est rare ici. Sa morsure cause d'habitude des douleurs musculaires et des spasmes dès la première heure. Dans ce cas, appelez tout de suite le Centre antipoison au 1 800 463-5060, et allez à l'hôpital si la douleur est intense. Les espèces qu'on voit dans les maisons sont sur notre page des [araignées](pest/spiders).",
          ],
        },
        {
          heading: 'Le signe à chercher dans la maison',
          blocks: [
            {
              table: {
                caption: "Ce que vous trouvez et ce que ça indique",
                head: ['Signe', 'Piste', 'La suite'],
                rows: [
                  ['Points noirs ou peaux vides dans les coutures du matelas', 'Punaise de lit', 'Ne vaporisez rien et avisez le propriétaire'],
                  ["Grains noirs près de la queue de l'animal", 'Puce', "Traiter l'animal et le logement en même temps"],
                  ['Petit point foncé accroché à la peau', 'Tique', '[La retirer tout de suite](pest/ticks)'],
                  ['Va-et-vient dans un trou du mur ou du gazon', 'Guêpe', '[Laisser le trou ouvert](guide/wasp-nest)'],
                  ['Larves poilues dans un tapis ou un tiroir', "Anthrène, qui ne pique pas mais dont les poils irritent la peau", '[Trouver ce que les larves mangent](pest/carpet-beetles)'],
                ],
              },
            },
            "Si vous attrapez l'insecte, gardez-le dans un pot fermé et envoyez-nous la photo [par WhatsApp](whatsapp). Le guide sur les [sosies de la punaise de lit](guide/bed-bug-look-alikes) aide à le comparer.",
          ],
        },
        {
          heading: 'Soulager la piqûre, et quand appeler',
          blocks: [
            "Lavez la peau à l'eau et au savon, puis mettez une compresse froide. L'[INSPQ](https://www.inspq.qc.ca/node/670856) propose aussi une pâte faite d'eau et de bicarbonate de soude en parts égales. Si vous voyez un dard, enlevez-le.",
            'Appelez Info-Santé au 811 :',
            {
              list: [
                'après toute piqûre de tique, une fois la tique [retirée](guide/remove-tick) et gardée dans un contenant fermé',
                "si une rougeur atteint 5 cm, s'étend ou dure plus de 48 heures après du temps passé dehors, jardinage compris, même si vous n'avez vu aucune tique",
                'si de la fièvre, de la fatigue ou des courbatures apparaissent dans les semaines ou les mois qui suivent, car ce sont des signes possibles de la [maladie de Lyme](https://www.quebec.ca/sante/problemes-de-sante/a-z/maladie-de-lyme/a-propos)',
                'si la peau devient chaude, enflée et douloureuse, ou si du pus en sort',
              ],
            },
            "Appelez le 911 si la personne respire mal, si ses lèvres ou sa langue enflent, si elle vomit soudainement ou si elle perd connaissance. Ces signes peuvent annoncer une réaction allergique grave.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Trois piqûres en ligne, est-ce que ça veut dire punaises de lit?',
          answer: "Pas à coup sûr. Santé Canada décrit aussi les piqûres de puces comme alignées ou regroupées. Regardez si elles sont aux chevilles ou plus haut, puis cherchez des traces dans le lit et sur l'animal.",
        },
        {
          question: 'Combien de temps dure une piqûre de puce?',
          answer: "Elle peut démanger pendant plusieurs semaines, selon Santé Canada. Si de nouvelles bosses continuent d'apparaître, il reste probablement des puces dans le logement ou sur l'animal.",
        },
        {
          question: "Pouvez-vous me dire ce qui m'a piqué à partir d'une photo?",
          answer: "Pas avec une photo de la bosse. Une photo de l'insecte, des points noirs sur le matelas ou de ce qui tombe du poil de l'animal nous aide beaucoup plus. Pour la peau elle-même, demandez à un pharmacien ou appelez le 811.",
        },
        {
          question: "J'ai des bosses, mais je ne trouve aucun insecte. Quoi faire?",
          answer: "Posez un intercepteur sous chaque patte du lit et regardez dedans chaque semaine. Notez aussi la date et l'endroit de chaque nouvelle bosse. Si rien n'apparaît dans les pièges et que les marques continuent, cherchez un nid d'oiseau près des fenêtres. Ses [acariens](pest/bird-mites) piquent les gens quand les oiseaux sont partis. Sinon, consultez, car la cause n'est peut-être pas un insecte.",
        },
      ],
    },
    en: {
      title: 'Identify bug bites: flea, bed bug, mosquito or tick',
      description: 'Ankles, arms or scalp? A table comparing six bites by where they are, how many there are and when they happen, plus the signs to look for at home.',
      cardText: 'Six bites compared, the signs to look for at home and when to call 811 or 911.',
      heading: 'What bit me? How to identify bug bites',
      summary: 'You cannot name the insect from the mark alone, but where it is gives you a clue. Around the ankles, think of fleas. On your arms or back when you wake up, check for bed bugs. To be sure, you have to find the insect or what it left behind.',
      sections: [
        {
          heading: 'Compare the place, the number and the time',
          blocks: [
            {
              table: {
                caption: 'Six bites and stings compared',
                head: ['Culprit', 'Where on the body', 'How many', 'When'],
                rows: [
                  ['Bed bug', 'Arms, shoulders, back, legs, face', 'Several, in a group or a line', 'At night. The mark can take up to 14 days to show'],
                  ['Flea', 'Ankles and lower legs', 'Three or more, in a group or a line', 'Day or night, mostly August to October'],
                  ['Mosquito', 'Skin that clothes do not cover', 'Often a single bump', 'May to September, mostly dusk to dawn'],
                  ['Tick', 'Groin, navel, armpits, backs of the knees, scalp', 'One, usually painless and easy to miss', 'After time in tall grass, woods or the garden'],
                  ['Wasp', 'Wherever it landed', 'One, or several near a nest', 'Daytime, mostly late summer. It hurts right away'],
                  ['Spider', 'Where it got trapped against the skin', 'One', 'Rarely, for example while digging around in a garage'],
                ],
              },
            },
            "Use the table to decide where to look. The [INSPQ](https://www.inspq.qc.ca/bise/les-punaises-de-lit-retour-vers-le-futur), Quebec's public health institute, describes bed bug bites as similar to mosquito bites. To confirm bed bugs, it relies on live insects, eggs, empty skins, blood stains and droppings. The [US Environmental Protection Agency](https://www.epa.gov/bedbugs/how-find-bed-bugs) adds that eczema and hives can leave the same kind of marks.",
          ],
        },
        {
          heading: 'Flea bites or bed bug bites',
          blocks: [
            'Look at your legs. If the marks are only on your ankles and lower legs, they are more than likely from fleas, according to the [Cleveland Clinic](https://health.clevelandclinic.org/need-know-bed-bugs). A flea bite is small, hard and red, with a dot in the middle.',
            'If the marks go up to your arms, shoulders or back, start with the bed. Our guide to [bed bug bites](guide/bed-bug-bites) shows where to look, step by step.',
            'A cat or dog that keeps scratching points to fleas. You can have them without a pet too, especially if the last tenant had one. The [flea page](pest/fleas) explains why.',
          ],
        },
        {
          heading: 'Mosquito bites or bed bug bites',
          blocks: [
            'A single bump after an evening on the balcony is probably a mosquito. If new bumps show up every morning on skin that was outside the covers, inspect the bed.',
            'The calendar helps too. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/mosquitoes.html) says mosquitoes are common from May to September in most of the country. In Montreal in January, think of the bed before you blame a mosquito.',
          ],
        },
        {
          heading: 'Spider bites are usually something else',
          blocks: [
            'Spiders bite to defend themselves, and rarely. In a study cited by the [INSPQ](https://www.inspq.qc.ca/sites/default/files/toxicologie-clinique/bit/2015bit_v31_n1_p_16-22.pdf) (in French), 80% of 600 suspected spider bites had another cause, such as an insect bite or a skin infection. If nobody saw a spider, look for another cause first.',
            'Black widows are rare here. Their bite usually brings muscle pain and spasms within the first hour. If that happens, call the Quebec Poison Control Centre right away at 1 800 463-5060, and go to the hospital if the pain is severe. Our [spider page](pest/spiders) covers the ones you see in houses.',
          ],
        },
        {
          heading: 'The sign to look for at home',
          blocks: [
            {
              table: {
                caption: 'What you find and what it points to',
                head: ['Sign', 'Points to', 'What to do next'],
                rows: [
                  ['Black dots or empty skins in the mattress seams', 'Bed bugs', 'Do not spray, and tell your landlord'],
                  ["Black specks near the pet's tail", 'Fleas', 'Treat the pet and the home at the same time'],
                  ['A small dark dot attached to your skin', 'A tick', '[Remove it right away](pest/ticks)'],
                  ['Traffic in and out of a hole in the wall or lawn', 'Wasps', '[Leave the hole open](guide/wasp-nest)'],
                  ['Hairy larvae in a rug or drawer', 'Carpet beetles, which do not bite but have hairs that irritate skin', '[Find what the larvae are eating](pest/carpet-beetles)'],
                ],
              },
            },
            'If you catch the insect, keep it in a closed container and send us a photo [on WhatsApp](whatsapp). Our guide to [bugs that look like bed bugs](guide/bed-bug-look-alikes) will help you compare it.',
          ],
        },
        {
          heading: 'Easing the bite, and when to call',
          blocks: [
            'Wash the skin with soap and water, then hold a cold compress on it. The [INSPQ](https://www.inspq.qc.ca/en/tiny-tot/child/care-health/first-aid/insec-bites) also suggests a paste of equal parts water and baking soda. If you see a stinger, take it out.',
            'Call Info-Santé at 811:',
            {
              list: [
                'after any tick bite, once the tick is [off](guide/remove-tick) and saved in a closed container',
                'if a red patch reaches 5 cm, spreads or lasts more than 48 hours after time outdoors, gardening included, even if you never saw a tick',
                'if fever, fatigue or muscle aches show up in the following weeks or months, because they can be signs of [Lyme disease](https://www.quebec.ca/en/health/health-issues/a-z/lyme-disease/about)',
                'if the skin turns hot, swollen and painful, or leaks pus',
              ],
            },
            'Call 911 if the person has trouble breathing, if their lips or tongue swell, if they suddenly vomit or if they pass out. These can be signs of a serious allergic reaction.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do three bites in a row mean bed bugs?',
          answer: 'Not for sure. Health Canada says flea bites often come in clusters or lines too. Check whether they are on your ankles or higher up, then look for traces in the bed and on your pet.',
        },
        {
          question: 'How long do flea bites last?',
          answer: 'They can itch for several weeks, according to Health Canada. If new bumps keep coming, there are probably still fleas in the home or on the pet.',
        },
        {
          question: 'Can you tell me what bit me from a photo?',
          answer: 'Not from a photo of the bump. A picture of the insect, of black dots on the mattress or of what falls out of your pet\'s fur helps us a lot more. For the skin itself, ask a pharmacist or call 811.',
        },
        {
          question: 'I have bites but cannot find any bugs. What now?',
          answer: 'Put an interceptor under each leg of the bed and check it every week. Write down the date and place of each new bump as well. If the traps stay empty and the marks keep coming, look for a bird nest near your windows. Its [mites](pest/bird-mites) bite people once the birds are gone. Otherwise, see a doctor, because the cause may not be an insect.',
        },
      ],
    },
  },
};

export default identifyBugBites;
