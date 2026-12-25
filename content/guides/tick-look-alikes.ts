import type { Guide } from '../types';

const tickLookAlikes: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'ticks',
  related: ['guide/remove-tick', 'pest/ticks', 'guide/bed-bug-look-alikes', 'guide/small-bugs', 'pest/carpet-beetles'],
  sources: [
    { label: "INSPQ, guide d'identification des tiques du Québec", url: 'https://www.inspq.qc.ca/guide-d-identification-des-tiques-du-quebec/est-tique' },
    { label: 'Insectarium de Montréal, apprendre à reconnaître les tiques', url: 'https://www.espacepourlavie.ca/blogue/apprendre-a-reconnaitre-les-tiques' },
    { label: 'eTick, questions fréquentes', url: 'https://www.etick.ca/fr/content/faqs' },
    { label: 'INSPQ, municipalités à risque pour la maladie de Lyme, juin 2026 (PDF)', url: 'https://www.inspq.qc.ca/sites/default/files/2026-06/Liste_Lyme.pdf' },
    { label: 'Université du Rhode Island, est-ce une tique? (en anglais)', url: 'https://web.uri.edu/tickencounter/fieldguide/is-it-a-tick/' },
    { label: "Penn State, l'hippobosque du cerf (en anglais)", url: 'https://extension.psu.edu/deer-keds' },
  ],
  text: {
    fr: {
      title: 'Insecte qui ressemble à une tique : comment trancher',
      description: "Comptez les pattes, cherchez des antennes, puis comparez dans le tableau : ptine, charançon, anthrène, punaise de lit, araignée ou vraie tique.",
      cardText: 'Trois vérifications et un tableau de dix bestioles, de la tique au ptine.',
      heading: 'Est-ce une tique ou un insecte qui lui ressemble?',
      summary: "Une tique adulte a huit pattes et n'a ni ailes ni antennes. Six pattes et deux antennes indiquent un insecte, souvent un ptine, un charançon ou un anthrène. Une bestiole solidement fixée à la peau est probablement une tique. Retirez-la tout de suite.",
      sections: [
        {
          heading: 'Trois vérifications avec le zoom du téléphone',
          blocks: [
            "Mettez la bestiole dans un sac de plastique transparent, posez-le sur du papier blanc et prenez une photo de près.",
            {
              steps: [
                "Comptez les pattes. La nymphe et la tique adulte en ont huit. La larve en a six, mais elle mesure en général moins de 1 mm, selon l'[INSPQ](https://www.inspq.qc.ca/guide-d-identification-des-tiques-du-quebec/est-tique).",
                "Cherchez des antennes et des ailes. Une tique n'en a pas. Attention aux antennes longues : eTick prévient qu'on peut les prendre pour une paire de pattes de plus.",
                "Regardez le corps. Celui de la tique est ovale, avec une toute petite tête à l'avant. Un insecte a trois parties : tête, thorax et abdomen.",
              ],
            },
            "Demandez-vous aussi où elle était. Une tique reste accrochée de 3 à 10 jours pour son repas. L'INSPQ dit qu'au Québec, très peu d'autres bestioles, s'il y en a, restent fixées aussi solidement plus de 24 heures.",
          ],
        },
        {
          heading: 'Le tableau des sosies',
          blocks: [
            {
              table: {
                caption: 'Dix bestioles à comparer',
                head: ['Bestiole', 'Taille', 'Pattes', 'Ce qui la distingue', 'Où on la trouve'],
                rows: [
                  ['[Tique](pest/ticks) à jeun', '1 à 5 mm', '8', 'Ovale et plate, sans antennes', "Sur la peau, le chien ou un vêtement, après une sortie"],
                  ['Ptine', '2 à 4,5 mm', '6', 'Ventre rond et bombé, antennes aussi longues que les pattes', 'Farine, épices, grains'],
                  ['[Charançon](pest/weevils)', '2 à 13 mm', '6', 'Tête qui finit en museau', "Riz et grains, ou plancher en été pour ceux du jardin"],
                  ['[Anthrène](pest/carpet-beetles) adulte', '2,5 à 3 mm', '6', "Rond et tacheté, s'envole", 'Rebord de fenêtre'],
                  ['[Punaise de lit](pest/bed-bugs)', '4 à 7 mm', '6', 'Brune et plate, avec des antennes et un abdomen divisé en segments', 'Matelas, sommier'],
                  ['Punaise de chauve-souris', 'Comme la punaise de lit', '6', 'Longs poils derrière la tête, visibles au microscope', 'Sous un grenier où vivent des chauves-souris'],
                  ['[Acarien du trèfle](pest/clover-mites)', '0,75 mm', '8', 'Rouge, pattes avant très longues', 'Fenêtre au soleil, au printemps'],
                  ["Jeune [punaise de l'érable](pest/boxelder-bugs)", 'Moins de 13 mm', '6', 'Presque toute rouge, souvent en groupe', "Sous un érable, l'été"],
                  ['[Araignée](pest/spiders)', 'Variable', '8', 'Taille étroite entre la tête et le ventre', 'Partout'],
                  ['Pseudoscorpion', 'Très petit', '8', "Deux pinces à l'avant, sans danger", 'Dans la maison ou dehors'],
                ],
              },
            },
            "À partir des photos envoyées à eTick, l'[Insectarium](https://www.espacepourlavie.ca/blogue/apprendre-a-reconnaitre-les-tiques) a noté les erreurs les plus fréquentes. Ce sont les ptines, les charançons, les pseudoscorpions et le [scarabée japonais](guide/japanese-beetles).",
          ],
        },
        {
          heading: 'Une « tique » avec des ailes',
          blocks: [
            "Une tique ne vole pas. Une mouche brune et plate qui se pose sur vous dans le bois, l'automne, puis perd ses ailes, est peut-être un hippobosque du cerf. Sans ses ailes, il ressemble à une tique, mais il a six pattes et court vite dans les poils.",
            "Il mord parfois les gens. Une [étude publiée en 2025](https://doi.org/10.1093/jme/tjaf017) l'a signalé pour la première fois au Québec, sur 14 des 254 cerfs de chasse examinés en Estrie. On ne sait pas encore si sa morsure transmet des maladies. [Penn State](https://extension.psu.edu/deer-keds) conseille de faire comme pour une piqûre de tique et d'en parler à un médecin si des symptômes de grippe apparaissent dans les semaines qui suivent.",
          ],
        },
        {
          heading: 'Tique, grain de beauté ou excroissance',
          blocks: [
            "Sur la peau ou sous le poil du chien, regardez à la base avec une bonne lumière. Une tique a des pattes près de la peau. Un grain de beauté ou une excroissance n'en a pas, et se trouvait déjà là le mois dernier.",
            "Une femelle gorgée de sang devient grise et ronde, et peut mesurer de 8 à 13 mm selon l'INSPQ. Ses pattes paraissent alors minuscules. Si vous ne voyez aucune patte, ne tirez pas. Montrez la bosse le jour même au vétérinaire si elle est sur l'animal, ou au pharmacien si elle est sur vous.",
          ],
        },
        {
          heading: "Si c'est une tique",
          blocks: [
            "[Retirez-la](guide/remove-tick) tout de suite avec une pince fine, gardez-la au frigo dans un contenant fermé et notez la date. Appelez ensuite Info-Santé au 811 le jour même, sans attendre de connaître l'espèce.",
            "La [liste de l'INSPQ de juin 2026](https://www.inspq.qc.ca/sites/default/files/2026-06/Liste_Lyme.pdf) classe à risque pour la maladie de Lyme toutes les municipalités de Montréal, de la Montérégie et de l'Estrie, ainsi que Laval. Ailleurs, ça varie d'une ville à l'autre. Dites au 811 où vous étiez.",
          ],
        },
        {
          heading: 'Faire identifier la photo',
          blocks: [
            "[eTick](https://www.etick.ca/fr) est gratuit et ouvert aux résidents de toutes les provinces. Il accepte une tique trouvée sur une personne, sur un animal ou dehors. La réponse arrive en un ou deux jours ouvrables. Gardez la tique au moins cinq jours. Le service vous demande de vérifier d'abord que c'en est une.",
            "Si vous avez compté six pattes et que la bestiole vient du lit, d'une fenêtre ou du garde-manger, [envoyez-nous la photo](whatsapp). On vous dira à quel insecte elle ressemble et si ça demande une visite.",
          ],
        },
      ],
      faqs: [
        {
          question: "J'en trouve plusieurs dans la maison. Est-ce une infestation de tiques?",
          answer: "Comptez d'abord les pattes. S'il y en a six, cherchez la source selon la pièce : un sac de grains pour le ptine ou le charançon, un lainage pour l'anthrène, le matelas pour la punaise de lit. Si vous comptez huit pattes et que vous avez un chien, montrez-en une au vétérinaire.",
        },
        {
          question: 'Est-ce une tique ou une puce?',
          answer: "Regardez-la bouger. Une [puce](pest/fleas) saute et son corps est mince et haut, comme écrasé sur les côtés. Une tique marche, ne saute pas, et son corps est aplati de haut en bas.",
        },
        {
          question: 'Mon sapin de Noël est plein de petites bêtes qui ressemblent à des tiques. Que faire?',
          answer: "Ce sont probablement des pucerons de conifères. Ils mesurent 3 mm ou moins et ont six pattes. Ils se nourrissent du conifère et ne survivent pas longtemps hors de l'arbre. Voyez les [insectes du sapin de Noël](guide/christmas-tree-bugs).",
        },
        {
          question: 'eTick peut-il dire si la tique porte la maladie de Lyme?',
          answer: "Non. Le service nomme l'espèce à partir de la photo. Si l'équipe vous demande de poster la tique, ce n'est pas pour un test de Lyme. C'est le 811 qui vous dit quoi faire pour votre santé.",
        },
      ],
    },
    en: {
      title: 'Bugs that look like ticks: how to tell them apart',
      description: 'Count the legs, look for antennae, then check the table: spider beetle, weevil, carpet beetle, bed bug, spider or a real tick. What to do with each.',
      cardText: 'Three checks and a table of ten bugs, from the tick to the spider beetle.',
      heading: 'Is it a tick or a bug that looks like one?',
      summary: 'An adult tick has eight legs and no wings or antennae. Six legs and two antennae mean an insect, often a spider beetle, a weevil or a carpet beetle. If it is firmly attached to the skin, it is probably a tick. Remove it right away.',
      sections: [
        {
          heading: 'Three checks with your phone zoom',
          blocks: [
            'Put the bug in a clear plastic bag, lay it on white paper and take a close photo.',
            {
              steps: [
                "Count the legs. Nymphs and adult ticks have eight. A larva has six, but it is usually under 1 mm long, according to the [INSPQ](https://www.inspq.qc.ca/en/identification-guide-ticks-found-quebec/it-tick), Quebec's public health institute.",
                'Look for antennae and wings. A tick has neither. Watch out for long antennae: eTick warns that people mistake them for an extra pair of legs.',
                'Look at the body. A tick is oval with a tiny head at the front. An insect has three parts: head, thorax and abdomen.',
              ],
            },
            'Think about where it was, too. A tick stays attached for 3 to 10 days to feed. The INSPQ says that in Quebec, very few other bugs, if any, hold on that tightly for more than 24 hours.',
          ],
        },
        {
          heading: 'The look-alike table',
          blocks: [
            {
              table: {
                caption: 'Ten bugs to compare',
                head: ['Bug', 'Size', 'Legs', 'What gives it away', 'Where you find it'],
                rows: [
                  ['[Tick](pest/ticks), unfed', '1 to 5 mm', '8', 'Oval and flat, no antennae', 'On skin, the dog or clothing, after time outdoors'],
                  ['Spider beetle', '2 to 4.5 mm', '6', 'Round, domed belly and antennae as long as its legs', 'Flour, spices, grain'],
                  ['[Weevil](pest/weevils)', '2 to 13 mm', '6', 'Head ends in a snout', 'Rice and grain, or the floor in summer for garden weevils'],
                  ['Adult [carpet beetle](pest/carpet-beetles)', '2.5 to 3 mm', '6', 'Round and speckled, flies away', 'Windowsill'],
                  ['[Bed bug](pest/bed-bugs)', '4 to 7 mm', '6', 'Brown and flat, with antennae and a segmented abdomen', 'Mattress, box spring'],
                  ['Bat bug', 'Same as a bed bug', '6', 'Long hairs behind the head, seen under a microscope', 'Below an attic where bats live'],
                  ['[Clover mite](pest/clover-mites)', '0.75 mm', '8', 'Red, with very long front legs', 'Sunny window, in spring'],
                  ['Young [boxelder bug](pest/boxelder-bugs)', 'Under 13 mm', '6', 'Almost all red, often in groups', 'Under a maple, in summer'],
                  ['[Spider](pest/spiders)', 'Varies', '8', 'Narrow waist between the head and the belly', 'Anywhere'],
                  ['Pseudoscorpion', 'Very small', '8', 'Two pincers in front, harmless', 'Indoors or outdoors'],
                ],
              },
            },
            'Using photos sent to eTick, the [Montreal Insectarium](https://www.espacepourlavie.ca/blogue/apprendre-a-reconnaitre-les-tiques) (page in French) listed the most common mix-ups. They are spider beetles, weevils, pseudoscorpions and [Japanese beetles](guide/japanese-beetles).',
          ],
        },
        {
          heading: 'A "tick" with wings',
          blocks: [
            'Ticks do not fly. A flat brown fly that lands on you in the woods in the fall, then drops its wings, may be a deer ked. Without wings it looks like a tick, but it has six legs and moves fast through hair.',
            'It sometimes bites people. A [study published in 2025](https://doi.org/10.1093/jme/tjaf017) reported it in Quebec for the first time, on 14 of 254 hunted deer examined in the Eastern Townships. It is not clear yet whether its bite passes on disease. [Penn State](https://extension.psu.edu/deer-keds) advises doing what you would for a tick bite and talking to a doctor if you get flu-like symptoms in the following weeks.',
          ],
        },
        {
          heading: 'Tick, mole or skin tag',
          blocks: [
            "On your skin or under the dog's fur, look at the base in good light. A tick has legs close to the skin. A mole or a skin tag has none, and it was already there last month.",
            'A female full of blood turns grey and round and can measure 8 to 13 mm, according to the INSPQ. Her legs then look tiny. If you cannot see any legs, do not pull. Show the bump the same day to the vet if it is on an animal, or to a pharmacist if it is on you.',
          ],
        },
        {
          heading: 'If it is a tick',
          blocks: [
            '[Remove it](guide/remove-tick) right away with fine tweezers, keep it in a closed container in the fridge and write down the date. Then call Info-Santé at 811 the same day, without waiting to learn the species.',
            'The [INSPQ list from June 2026](https://www.inspq.qc.ca/sites/default/files/2026-06/Liste_Lyme.pdf) (in French) puts every municipality in Montreal, Montérégie and the Eastern Townships in the risk zone for Lyme disease, along with Laval. Elsewhere it varies by town. Tell 811 where you were.',
          ],
        },
        {
          heading: 'Have the photo identified',
          blocks: [
            '[eTick](https://www.etick.ca/) is free and open to residents of every province. It takes ticks found on a person, on an animal or outdoors. The answer comes in one or two business days. Keep the tick for at least five days. The service asks you to check first that it really is one.',
            'If you counted six legs and the bug came from the bed, a window or the pantry, [send us the photo](whatsapp). We will tell you which insect it looks like and whether it calls for a visit.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I keep finding them in the house. Is it a tick infestation?',
          answer: 'Count the legs first. If there are six, look for the source by room: a bag of grain for spider beetles or weevils, wool for carpet beetles, the mattress for bed bugs. If you count eight and you have a dog, show one to the vet.',
        },
        {
          question: 'Is it a tick or a flea?',
          answer: 'Watch it move. A [flea](pest/fleas) jumps, and its body is thin and tall, as if squeezed from the sides. A tick walks, does not jump, and is flattened from top to bottom.',
        },
        {
          question: 'My Christmas tree is full of little bugs that look like ticks. What now?',
          answer: 'They are probably conifer aphids. They are 3 mm or smaller and have six legs. They feed on the conifer and do not live long off the tree. See [Christmas tree bugs](guide/christmas-tree-bugs).',
        },
        {
          question: 'Can eTick tell me if the tick carries Lyme disease?',
          answer: 'No. The service names the species from the photo. If the team asks you to mail the tick, it is not for a Lyme test. For your health, 811 tells you what to do.',
        },
      ],
    },
  },
};

export default tickLookAlikes;
