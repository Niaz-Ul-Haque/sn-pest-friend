import type { Guide } from '../types';

const bedBugEggs: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'bed-bugs',
  imageAlt: {
    fr: "Gros plan d'une punaise de lit adulte sur la peau, au corps brun et ovale, qui se gorge de sang",
    en: 'Close-up of an adult bed bug on skin, its brown oval body filling with blood',
  },
  related: ['pest/bed-bugs', 'guide/get-rid-of-bed-bugs', 'guide/bed-bug-bites', 'guide/prepare-bed-bug-treatment'],
  sources: [
    { label: 'Health Canada, bedbugs: what are they?', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-what-are-they.html' },
    { label: "Gouvernement du Québec, reconnaître les punaises de lit et en prévenir l'infestation", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/reconnaitre-les-punaises-de-lit-et-en-prevenir-l-infestation' },
    { label: 'Virginia Tech, bed bug biology and behavior', url: 'https://www.pubs.ext.vt.edu/ENTO/ENTO-8/ENTO-8.html' },
    { label: 'Kells and Goblirsch, Insects (2011), heat and time needed to kill bed bugs', url: 'https://doi.org/10.3390/insects2030412' },
    { label: 'Hinson et al., Journal of Economic Entomology (2016), egg hatch after insecticide sprays', url: 'https://doi.org/10.1093/jee/tow223' },
    { label: 'Naylor and Boase, Journal of Economic Entomology (2010), treating infested laundry', url: 'https://doi.org/10.1603/ec09288' },
  ],
  text: {
    fr: {
      title: 'Œufs de punaises de lit : les voir et les détruire',
      description: "Blancs, 1 mm, collés dans les coutures : comment reconnaître les œufs de punaises de lit, en combien de jours ils éclosent et quelle chaleur les tue.",
      heading: 'Œufs de punaises de lit : à quoi ils ressemblent et comment les tuer',
      cardText: 'Leur taille, où ils sont collés, quand ils éclosent et quelle chaleur les tue.',
      summary: "Un œuf de punaise de lit est blanc, mesure environ 1 mm et reste collé dans une fente ou une couture près du lit. Il éclot en 6 à 17 jours. Au cycle le plus chaud, la sécheuse le tue en 30 minutes, alors que plusieurs insecticides le laissent éclore.",
      sections: [
        {
          heading: 'Œuf, coquille vide, peau ou crotte',
          blocks: [
            "L'œuf est blanc nacré et gros comme une tête d'épingle. Une substance collante le fixe à la surface, seul ou en grappe. Après cinq jours environ, on peut y voir à la loupe un point rouge. C'est l'œil de l'insecte qui se forme dedans.",
            {
              table: {
                caption: "Les traces et ce qu'elles indiquent",
                head: ['Trace', 'Aspect', "Ce que ça indique"],
                rows: [
                  ['Œuf plein', 'Blanc nacré, environ 1 mm, collé', 'Une femelle a probablement pondu ici depuis moins de trois semaines'],
                  ['Coquille vide', "Même taille, reste souvent collée après l'éclosion", 'Des œufs ont éclos, récemment ou il y a longtemps'],
                  ['Peau de mue', 'Jaunâtre, vide, en forme de punaise', 'Des jeunes ont grandi ici'],
                  ['Point noir', "Comme une pointe de feutre, s'étend dans le tissu", 'Crotte de punaise'],
                  ['Jeune punaise', '1,5 mm, presque transparente, foncée après un repas', 'Des œufs ont éclos il y a peu de temps'],
                ],
              },
            },
            "Une coquille vide peut dater d'une vieille infestation déjà réglée. Cherchez un insecte vivant avant de conclure.",
          ],
        },
        {
          heading: 'Où les chercher',
          blocks: [
            "Les femelles pondent sur des surfaces rugueuses, comme le bois ou le papier, tout près de l'endroit où quelqu'un dort. Sur un drap pâle, un œuf est presque invisible. Prenez une lampe de poche et une loupe, et regardez dans cet ordre :",
            {
              steps: [
                'Les coutures, les poignées et les étiquettes du matelas',
                'Le tissu agrafé sous le sommier',
                'La tête de lit, les joints du cadre et les trous de vis',
                'Les tiroirs et le dos de la table de nuit',
                'Les plinthes, le bord du tapis et le papier peint décollé',
                'Les livres, les boîtes de carton et les cadres près du lit',
              ],
            },
            "Si vous trouvez des traces dans la cuisine ou la salle de bain, l'infestation est sans doute déjà étendue. Dites-le à l'exterminateur au téléphone, parce que ça change le nombre de pièces à inspecter.",
          ],
        },
        {
          heading: "De l'œuf à l'adulte en cinq semaines",
          blocks: [
            "Une femelle pond de 1 à 7 œufs par jour pendant une dizaine de jours, puis elle doit se nourrir de nouveau. Santé Canada parle d'au moins 200 œufs dans une vie. [Virginia Tech](https://www.pubs.ext.vt.edu/ENTO/ENTO-8/ENTO-8.html), qui étudie des punaises prises dans des logements, arrive à environ 140. Dans une pièce à plus de 21 °C, ses chercheurs ont observé ce calendrier :",
            {
              list: [
                'Au jour 6, 60 % des œufs ont éclos.',
                'Au jour 9, plus de 90 %.',
                "Vers le jour 37, l'insecte est adulte et peut se reproduire, s'il a pu se nourrir régulièrement.",
              ],
            },
            "Quand il fait plus frais, c'est plus long. Le gouvernement du Québec retient de 10 à 14 jours pour l'éclosion, et Santé Canada va jusqu'à 17. Au rythme le plus rapide, une population double en 16 jours. Après un mois d'attente, il peut donc y en avoir quatre fois plus.",
          ],
        },
        {
          heading: 'Ce qui tue les œufs et ce qui ne leur fait rien',
          blocks: [
            {
              table: {
                caption: 'Effet de chaque méthode sur les œufs',
                head: ['Méthode', 'Effet'],
                rows: [
                  ['Sécheuse au plus chaud, 30 minutes', 'Les tue'],
                  ['Laveuse, eau à 60 °C, cycle complet', 'Les tue'],
                  ['Vapeur à 100 °C, embout déplacé lentement', 'Tue ceux que la vapeur atteint'],
                  ['Congélateur à -18 °C, 3,5 jours', 'Peut les tuer si le congélateur est assez froid, sans garantie'],
                  ['Aspirateur avec brosse dure', 'En décolle une partie, sans les tuer'],
                  ["Trempage dans l'eau, 24 heures", 'Aucun effet'],
                  ['Insecticide en vaporisateur', 'Très variable, souvent faible'],
                ],
              },
            },
            "Les œufs supportent mieux la chaleur que les adultes. Dans une [étude de l'Université du Minnesota](https://doi.org/10.3390/insects2030412), ils ont survécu 7 heures à 45 °C. À 48 °C, il a fallu 72 minutes pour en tuer 99 %. Un logement surchauffé ou un sac laissé au soleil n'offre donc aucune garantie.",
            "Pour les insecticides, des chercheurs de l'[Université Clemson](https://doi.org/10.1093/jee/tow223) ont vaporisé quatre produits courants directement sur les œufs de punaises résistantes. Avec trois des quatre, de 84 à 95 % des œufs ont éclos quand même. Les réglages pour chaque objet de la maison sont dans notre guide pour [se débarrasser des punaises de lit](guide/get-rid-of-bed-bugs).",
          ],
        },
        {
          heading: 'Pourquoi il faut parfois un deuxième traitement',
          blocks: [
            "Un œuf caché au fond d'une fente peut survivre au premier traitement et éclore ensuite. Le deuxième vise ces jeunes punaises avant qu'elles deviennent adultes et pondent à leur tour. Demandez au technicien quand il compte revenir. La page sur les [punaises de lit](pest/bed-bugs) explique le déroulement.",
            "Si une petite punaise pâle apparaît entre-temps, notez l'endroit et la date, puis appelez-nous. Gardez la housse sur le matelas et les intercepteurs sous les pattes du lit. N'ajoutez pas votre propre insecticide par-dessus le nôtre.",
          ],
        },
      ],
      faqs: [
        {
          question: "Peut-on voir un œuf de punaise de lit à l'œil nu?",
          answer: "Oui, de justesse. On voit un point blanc, sans les détails. Une loupe aide beaucoup, et le zoom de l'appareil photo d'un téléphone peut dépanner.",
        },
        {
          question: 'Un seul œuf peut-il causer une infestation?',
          answer: "Pas à lui seul, puisqu'il donne un seul insecte, qui doit trouver un partenaire. Une femelle déjà fécondée, par contre, suffit. Elle pond, puis elle peut s'accoupler avec ses propres petits devenus adultes.",
        },
        {
          question: 'Les punaises de lit pondent-elles sur la peau ou dans les cheveux?',
          answer: "Non. Une punaise reste sur vous de 3 à 10 minutes, le temps de se nourrir, puis elle retourne se cacher et pond dans une fente. De petits œufs collés aux cheveux font plutôt penser à des poux. Un pharmacien peut vous aider à vérifier.",
        },
        {
          question: "Est-ce que l'eau de Javel tue les œufs de punaises de lit?",
          answer: "Ne comptez pas là-dessus. L'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef636) la classe parmi les produits à ne pas utiliser contre les punaises, parce qu'elle ne règle rien et peut être dangereuse.",
        },
      ],
    },
    en: {
      title: 'Bed bug eggs: what they look like, how to kill them',
      description: 'White, 1 mm long and glued into seams: how to recognize bed bug eggs, how many days they take to hatch, and what heat kills them when sprays do not.',
      heading: 'Bed bug eggs: what they look like and how to kill them',
      cardText: 'Their size, where they are glued, when they hatch and what heat kills them.',
      summary: 'A bed bug egg is white, about 1 mm long and glued into a crack or seam near the bed. It hatches in 6 to 17 days. A dryer on its hottest cycle kills it in 30 minutes, while several insecticides let it hatch.',
      sections: [
        {
          heading: 'Egg, empty shell, skin or dropping',
          blocks: [
            'The egg is pearly white and the size of a pinhead. A sticky coating holds it in place, alone or in a cluster. After about five days, a magnifying glass can show a red dot. That is the eye of the insect forming inside.',
            {
              table: {
                caption: 'Traces and what they tell you',
                head: ['Trace', 'What it looks like', 'What it tells you'],
                rows: [
                  ['Full egg', 'Pearly white, about 1 mm, stuck down', 'A female probably laid here within the last three weeks'],
                  ['Empty shell', 'Same size, often stays stuck after hatching', 'Eggs have hatched, recently or long ago'],
                  ['Shed skin', 'Yellowish, empty, shaped like a bed bug', 'Young bugs have grown here'],
                  ['Black spot', 'Like the tip of a marker, bleeds into fabric', 'Bed bug dropping'],
                  ['Young bed bug', '1.5 mm, nearly see-through, dark after a meal', 'Eggs hatched here not long ago'],
                ],
              },
            },
            'An empty shell can be left over from an old infestation that was already dealt with. Look for a live bug before you decide.',
          ],
        },
        {
          heading: 'Where to look',
          blocks: [
            'Females lay on rough surfaces such as wood or paper, close to where someone sleeps. On a pale sheet an egg is almost invisible. Take a flashlight and a magnifying glass and look in this order:',
            {
              steps: [
                'The seams, handles and labels of the mattress',
                'The fabric stapled under the box spring',
                'The headboard, frame joints and screw holes',
                'The drawers and back of the night table',
                'Baseboards, carpet edges and loose wallpaper',
                'Books, cardboard boxes and picture frames near the bed',
              ],
            },
            'If you find traces in the kitchen or bathroom, the infestation has probably spread already. Tell the exterminator on the phone, because it changes how many rooms need checking.',
          ],
        },
        {
          heading: 'From egg to adult in five weeks',
          blocks: [
            'A female lays 1 to 7 eggs a day for about ten days, then has to feed again. Health Canada puts the lifetime total at 200 or more. [Virginia Tech](https://www.pubs.ext.vt.edu/ENTO/ENTO-8/ENTO-8.html), which studies bed bugs collected from apartments, gets about 140. In a room above 21 °C, its researchers saw this schedule:',
            {
              list: [
                'By day 6, 60% of the eggs have hatched.',
                'By day 9, more than 90%.',
                'Around day 37, the insect is an adult that can breed, provided it could feed regularly.',
              ],
            },
            'Cooler rooms slow this down. The Quebec government says 10 to 14 days to hatch, and Health Canada goes up to 17. At the fastest pace a population doubles in 16 days, so after a month of waiting there can be four times as many.',
          ],
        },
        {
          heading: 'What kills the eggs and what does nothing',
          blocks: [
            {
              table: {
                caption: 'What each method does to the eggs',
                head: ['Method', 'Effect'],
                rows: [
                  ['Hottest dryer cycle, 30 minutes', 'Kills them'],
                  ['Washer, water at 60 °C, full cycle', 'Kills them'],
                  ['Steam at 100 °C, nozzle moved slowly', 'Kills the ones the steam reaches'],
                  ['Freezer at -18 °C, 3.5 days', 'Can kill them if the freezer is cold enough, with no guarantee'],
                  ['Vacuum with a stiff brush', 'Pulls some off without killing them'],
                  ['Soaking in water, 24 hours', 'No effect'],
                  ['Insecticide spray', 'Varies a lot, often weak'],
                ],
              },
            },
            'Eggs stand up to heat better than adults do. In a [University of Minnesota study](https://doi.org/10.3390/insects2030412), they survived 7 hours at 45 °C. At 48 °C it took 72 minutes to kill 99% of them. An overheated apartment or a bag left in the sun is no guarantee.',
            'As for insecticides, researchers at [Clemson University](https://doi.org/10.1093/jee/tow223) sprayed four common products directly on eggs from resistant bed bugs. With three of the four, 84% to 95% of the eggs hatched anyway. The settings for each household item are in our guide on how to [get rid of bed bugs](guide/get-rid-of-bed-bugs).',
          ],
        },
        {
          heading: 'Why a second treatment is sometimes needed',
          blocks: [
            'An egg deep in a crack can survive the first treatment and hatch afterward. The second one targets those young bugs before they become adults and lay eggs of their own. Ask the technician when to expect it. The [bed bug page](pest/bed-bugs) explains how the visits work.',
            'If a small pale bug shows up in between, note the place and date, then call us. Keep the encasement on the mattress and the interceptors under the bed legs. Do not add your own insecticide on top of ours.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can you see bed bug eggs with the naked eye?',
          answer: 'Barely. You can make out a white speck but no detail. A magnifying glass helps a lot, and the zoom on a phone camera will do in a pinch.',
        },
        {
          question: 'Can one egg start an infestation?',
          answer: 'Not by itself, since it produces a single insect that still has to find a mate. A female that has already mated is enough, though. She lays eggs, then can breed with her own offspring once they are adults.',
        },
        {
          question: 'Do bed bugs lay eggs on skin or in hair?',
          answer: 'No. A bed bug stays on you for 3 to 10 minutes to feed, then goes back into hiding and lays its eggs in a crack. Tiny eggs glued to hair are more likely lice. A pharmacist can help you check.',
        },
        {
          question: 'Does bleach kill bed bug eggs?',
          answer: 'Do not count on it. The [University of Kentucky](https://entomology.mgcafe.uky.edu/ef636) lists bleach among the things not to use on bed bugs, because it does not solve the problem and can be dangerous.',
        },
      ],
    },
  },
};

export default bedBugEggs;
