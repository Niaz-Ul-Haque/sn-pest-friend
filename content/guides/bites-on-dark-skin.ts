import type { Guide } from '../types';

const bitesOnDarkSkin: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'bed-bugs',
  related: ['guide/bed-bug-bites', 'guide/identify-bug-bites', 'guide/scabies-or-bed-bugs', 'guide/remove-tick', 'pest/bed-bugs'],
  sources: [
    { label: 'NHS, bedbugs', url: 'https://www.nhs.uk/conditions/bedbugs/' },
    { label: 'NHS, insect bites and stings', url: 'https://www.nhs.uk/conditions/insect-bites-and-stings/' },
    { label: 'DermNet, bed bug bites', url: 'https://dermnetnz.org/topics/bed-bugs' },
    { label: 'DermNet, postinflammatory hyperpigmentation', url: 'https://dermnetnz.org/topics/postinflammatory-hyperpigmentation' },
    { label: 'NHS, hives', url: 'https://www.nhs.uk/conditions/hives/' },
    { label: 'Gouvernement du Québec, maladie de Lyme', url: 'https://www.quebec.ca/sante/problemes-de-sante/a-z/maladie-de-lyme/a-propos' },
  ],
  text: {
    fr: {
      title: 'Piqûres de punaises de lit sur peau noire ou brune',
      description: "Sur une peau noire ou brune, une piqûre peut être mauve, rosée ou brune plutôt que rouge. Ce qu'on voit, ce qu'on sent au toucher et quand consulter.",
      cardText: "La rougeur se voit mal : ce qu'il faut toucher, les marques qui restent et quand consulter.",
      heading: "Piqûres d'insectes sur une peau noire ou brune",
      summary: "Sur une peau noire ou brune, une piqûre de punaise de lit peut être brune, rouge, mauve ou rosée, et la couleur se voit parfois à peine. Cherchez au toucher une bosse qui démange. Elle peut laisser une tache foncée après la guérison. La marque seule ne dit pas quel insecte a piqué.",
      sections: [
        {
          heading: "Ce qu'on voit et ce qu'on sent au toucher",
          blocks: [
            "Le [NHS](https://www.nhs.uk/conditions/bedbugs/), le service de santé britannique, précise qu'une piqûre de punaise peut être brune, rouge ou mauve sur une peau noire ou brune, et plus difficile à voir. [DermNet](https://dermnetnz.org/topics/bed-bugs), une encyclopédie de dermatologie, parle d'une marque rosée ou violacée, à peine visible, qui peut brunir avec le temps.",
            {
              table: {
                caption: 'La même piqûre selon la couleur de la peau',
                head: ['Signe', 'Peau pâle', 'Peau brune ou noire'],
                rows: [
                  ['Couleur', 'Rouge ou rose', 'Brune, mauve, rouge ou rosée, parfois à peine visible'],
                  ['Relief', 'Bosse', "Bosse, souvent plus facile à sentir qu'à voir"],
                  ['Sensation', 'Démangeaison', 'Démangeaison'],
                  ['Après la guérison', 'Une tache peut rester', 'La tache est plus fréquente, plus foncée et dure plus longtemps'],
                ],
              },
            },
            "Pour vérifier, placez-vous près d'une fenêtre et passez le bout des doigts là où ça démange. Comparez avec le même endroit de l'autre côté du corps. Prenez une photo chaque jour, à la même place et avec la date. Elle aidera le pharmacien ou le médecin à voir ce qui a changé.",
          ],
        },
        {
          heading: "Quel insecte? Regardez l'endroit avant la couleur",
          blocks: [
            "La couleur ne permet pas de nommer l'insecte, peu importe votre peau. L'endroit aide davantage.",
            {
              list: [
                'Bras, épaules, cou ou visage au réveil, en ligne ou en groupe : inspectez le lit.',
                'Chevilles et bas des jambes, en groupe : pensez aux [puces](pest/fleas).',
                "Une petite bosse isolée après une soirée dehors : c'est peut-être un moustique.",
                'Une plaque qui grandit après une sortie en nature : pensez à une tique.',
              ],
            },
            "Notre guide pour [reconnaître une piqûre d'insecte](guide/identify-bug-bites) compare six piqûres. Celui sur les [piqûres de punaises de lit](guide/bed-bug-bites) montre où chercher dans le matelas, car seul l'insecte ou ses traces confirment sa présence. Si vous trouvez quelque chose, [envoyez-nous la photo](whatsapp).",
            "Pour une tique, n'attendez pas de voir un cercle rouge. La rougeur de la maladie de Lyme est [parfois très pâle](https://www.quebec.ca/sante/problemes-de-sante/a-z/maladie-de-lyme/a-propos), avec un contour flou, et les [CDC américains](https://www.cdc.gov/lyme/signs-symptoms/lyme-disease-rashes.html) en montrent aussi des bleutées. Appelez le 811 pour toute plaque de 5 cm ou plus après une sortie dehors, ou après avoir [retiré une tique](guide/remove-tick).",
          ],
        },
        {
          heading: 'Les taches foncées qui restent',
          blocks: [
            "Une fois la piqûre guérie, une tache brun pâle à presque noire peut rester au même endroit. Les médecins appellent ça l'[hyperpigmentation post-inflammatoire](https://dermnetnz.org/topics/postinflammatory-hyperpigmentation). Selon DermNet, elle est temporaire. Elle est plus fréquente sur une peau foncée, où elle est aussi plus marquée et plus longue à partir.",
            "Une tache plate qui ne démange plus n'est pas une nouvelle piqûre. Pour savoir si des insectes piquent encore, comptez les bosses qui démangent et laissez les vieilles taches de côté.",
            "Le soleil peut foncer ces taches. Si la peau est exposée, DermNet recommande une crème solaire FPS 50 ou plus chaque jour. Parlez à un pharmacien ou à un médecin avant d'acheter une crème éclaircissante. Et essayez de ne pas gratter : une compresse fraîche et humide calme la démangeaison.",
          ],
        },
        {
          heading: 'Infection ou allergie : les signes à vérifier quand la rougeur ne paraît pas',
          blocks: [
            "On dit souvent de surveiller si la peau devient rouge. Sur une peau foncée, le [NHS](https://www.nhs.uk/conditions/insect-bites-and-stings/) rappelle que ce signe est difficile à voir. Parlez à un pharmacien ou à un médecin si la peau autour de la piqûre est :",
            {
              list: [
                'chaude quand vous posez la main dessus',
                "plus douloureuse ou plus enflée qu'hier",
                'mouillée par du pus ou un autre liquide',
              ],
            },
            "Au téléphone avec Info-Santé, au 811, dites que la rougeur se voit mal sur votre peau. Décrivez la chaleur, l'enflure et la douleur.",
            "Appelez le 911 si les lèvres, la bouche, la langue ou la gorge enflent, ou si la personne a du mal à respirer ou à avaler. Appelez aussi si la peau, les lèvres ou la langue deviennent bleues, grises ou pâles. Sur une peau noire ou brune, regardez la paume des mains et la plante des pieds, où ça se voit mieux.",
          ],
        },
        {
          heading: 'Si vous trouvez des punaises de lit',
          blocks: [
            "Ne vaporisez rien et, si vous êtes locataire, avisez le propriétaire tout de suite. Le guide pour [se débarrasser des punaises de lit](guide/get-rid-of-bed-bugs) donne les étapes dans l'ordre. L'inspection est gratuite, et notre traitement contre les [punaises de lit](pest/bed-bugs) commence à 150 $ par logement, taxes incluses.",
          ],
        },
      ],
      faqs: [
        {
          question: "Est-ce de l'urticaire ou des piqûres?",
          answer: "Regardez combien de temps chaque plaque dure. Une plaque d'urticaire disparaît en moins de 24 heures, selon [DermNet](https://dermnetnz.org/topics/urticaria-an-overview), et d'autres peuvent sortir ailleurs. Une piqûre reste au même endroit, souvent pendant quelques jours. Sur une peau brune ou noire, l'urticaire peut avoir la même couleur que la peau autour. Un pharmacien peut vous aider.",
        },
        {
          question: 'Est-ce que ça pourrait être la gale?',
          answer: "C'est possible si ça démange surtout la nuit entre les doigts, aux poignets ou à la taille. Les boutons de la gale se voient moins sur une peau foncée, mais on les sent au toucher. Notre page [gale ou punaises de lit](guide/scabies-or-bed-bugs) compare les deux, et un médecin peut confirmer.",
        },
        {
          question: 'Pourquoi de vieilles piqûres recommencent-elles à démanger?',
          answer: "Une nouvelle piqûre peut réveiller les anciennes, surtout chez les enfants. DermNet appelle cette réaction l'[urticaire papuleuse](https://dermnetnz.org/topics/papular-urticaria). Les bosses durent de quelques jours à quelques semaines et peuvent laisser une marque foncée ou pâle si on les gratte fort.",
        },
        {
          question: 'Quelle crème mettre sur une piqûre?',
          answer: "Demandez à un pharmacien. Le NHS mentionne une crème légère à la cortisone et des antihistamines pour la démangeaison. Il conseille aux femmes enceintes et aux parents d'un enfant de moins de 10 ans de parler à un médecin avant d'utiliser la crème.",
        },
      ],
    },
    en: {
      title: 'Bed bug bites on black or brown skin: what to look for',
      description: 'On black or brown skin, a bug bite can look purple, pinkish or dark brown instead of red. What you can see, what you can feel and when to get help.',
      cardText: 'Redness is hard to see: what to feel for, the marks that stay and when to get help.',
      heading: 'Bug bites on black or brown skin',
      summary: 'On black or brown skin, a bed bug bite can look brown, red, purple or pinkish, and the colour is sometimes barely visible. Feel for a raised bump that itches. It can leave a dark mark after it heals. The mark alone cannot tell you which insect bit you.',
      sections: [
        {
          heading: 'What you can see and what you can feel',
          blocks: [
            'The [NHS](https://www.nhs.uk/conditions/bedbugs/), the British health service, says bed bug bites may look brown, red or purple on black or brown skin and may be harder to see. [DermNet](https://dermnetnz.org/topics/bed-bugs), a dermatology reference site, describes a faint pink or purplish mark that can turn darker brown over time.',
            {
              table: {
                caption: 'The same bite on different skin tones',
                head: ['Sign', 'Pale skin', 'Brown or black skin'],
                rows: [
                  ['Colour', 'Red or pink', 'Brown, purple, red or pinkish, sometimes barely visible'],
                  ['Shape', 'Raised bump', 'Raised bump, often easier to feel than to see'],
                  ['Feeling', 'Itch', 'Itch'],
                  ['After it heals', 'It can leave a mark', 'A mark is more common, darker and lasts longer'],
                ],
              },
            },
            'To check, stand near a window and run your fingertips over the itchy spot. Compare it with the same place on the other side of your body. Take a dated photo of the same spot every day. It will help a pharmacist or doctor see what has changed.',
          ],
        },
        {
          heading: 'Which insect? Look at the place before the colour',
          blocks: [
            'Colour cannot tell you which insect it was, whatever your skin tone. The place on your body tells you more.',
            {
              list: [
                'Arms, shoulders, neck or face when you wake up, in a line or a group: inspect the bed.',
                'Ankles and lower legs, in a group: think of [fleas](pest/fleas).',
                'One small bump after an evening outside: it may be a mosquito.',
                'A patch that grows after time in nature: think of a tick.',
              ],
            },
            'Our guide on how to [identify bug bites](guide/identify-bug-bites) compares six of them. The one on [bed bug bites](guide/bed-bug-bites) shows where to look in the mattress, because only the insect or its traces confirm it is there. If you find something, [send us the photo](whatsapp).',
            'With ticks, do not wait to see a red ring. The Lyme disease rash is [sometimes very pale](https://www.quebec.ca/en/health/health-issues/a-z/lyme-disease/about) with a blurry edge, and the [US CDC](https://www.cdc.gov/lyme/signs-symptoms/lyme-disease-rashes.html) shows bluish ones too. Call 811 about any patch of 5 cm or more after time outdoors, or after you [remove a tick](guide/remove-tick).',
          ],
        },
        {
          heading: 'Dark marks that stay',
          blocks: [
            'Once a bite has healed, a light brown to nearly black mark can stay in the same place. Doctors call it [postinflammatory hyperpigmentation](https://dermnetnz.org/topics/postinflammatory-hyperpigmentation). DermNet says it is temporary. It is more common in darker skin, where it is also more intense and takes longer to fade.',
            'A flat mark that no longer itches is not a new bite. To find out if something is still biting you, count the bumps that itch and leave the old marks out.',
            'Sun can darken these marks. If the skin is exposed, DermNet recommends sunscreen of SPF 50 or higher every day. Talk to a pharmacist or doctor before you buy a lightening cream. And try not to scratch: a cool, damp cloth eases the itch.',
          ],
        },
        {
          heading: 'Infection or allergy: what to check when redness does not show',
          blocks: [
            'The usual advice is to watch for skin that turns red. On darker skin, the [NHS](https://www.nhs.uk/conditions/insect-bites-and-stings/) points out, that sign is hard to see. Talk to a pharmacist or a doctor if the skin around the bite is:',
            {
              list: [
                'hot when you put your hand on it',
                'more painful or more swollen than yesterday',
                'wet with pus or another fluid',
              ],
            },
            'On the phone with Info-Santé, at 811, say that redness is hard to see on your skin. Describe the heat, the swelling and the pain.',
            'Call 911 if the lips, mouth, tongue or throat swell, or if the person has trouble breathing or swallowing. Call as well if the skin, lips or tongue turn blue, grey or pale. On black or brown skin, look at the palms of the hands and the soles of the feet, where it is easier to see.',
          ],
        },
        {
          heading: 'If you find bed bugs',
          blocks: [
            'Do not spray anything and, if you rent, tell your landlord right away. The guide to [getting rid of bed bugs](guide/get-rid-of-bed-bugs) gives the steps in order. Inspection is free, and our [bed bug](pest/bed-bugs) treatment starts at $150 for an apartment, taxes included.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Is it hives or bites?',
          answer: 'Look at how long each patch lasts. A hive fades in less than 24 hours, according to [DermNet](https://dermnetnz.org/topics/urticaria-an-overview), and others can come up elsewhere. A bite stays in the same place, often for a few days. On brown or black skin, hives can be the same colour as the skin around them. A pharmacist can help you tell.',
        },
        {
          question: 'Could it be scabies?',
          answer: 'Possibly, if the itch is worst at night between your fingers, on your wrists or around your waist. Scabies bumps are harder to see on darker skin, but you can feel them. Our page on [scabies or bed bugs](guide/scabies-or-bed-bugs) compares the two, and a doctor can confirm.',
        },
        {
          question: 'Why do old bites start itching again?',
          answer: 'A new bite can set off the old ones, especially in children. DermNet calls this reaction [papular urticaria](https://dermnetnz.org/topics/papular-urticaria). The bumps last from a few days to a few weeks and can leave a dark or light mark if they are scratched hard.',
        },
        {
          question: 'What cream can I put on a bite?',
          answer: 'Ask a pharmacist. The NHS mentions a mild steroid cream and antihistamines for the itch. It advises pregnant women, and parents of a child under 10, to speak to a doctor before using the cream.',
        },
      ],
    },
  },
};

export default bitesOnDarkSkin;
