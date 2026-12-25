import type { Guide } from '../types';

const cockroachesAfterTreatment: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'cockroaches',
  related: ['pest/cockroaches', 'guide/cockroach-eggs', 'guide/pests-from-neighbours', 'guide/after-treatment', 'guide/prepare-cockroach-treatment'],
  sources: [
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: 'Rutgers Cooperative Extension, German cockroach', url: 'https://extension.rutgers.edu/fs1322' },
    { label: 'University of Kentucky Entomology, cockroach elimination', url: 'https://entomology.mgcafe.uky.edu/ef614' },
    { label: 'Nebraska Extension, cockroach manual (PDF, 2022)', url: 'https://hles.unl.edu/sites/unl.edu.ianr.extension.community-environment/files/media/file/CockroachManual_2022.pdf' },
    { label: 'NC State Extension, German cockroach surveillance and management', url: 'https://content.ces.ncsu.edu/german-cockroach-surveillance-management' },
    { label: 'Gouvernement du Québec, recourir à une entreprise de gestion parasitaire', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire' },
  ],
  text: {
    fr: {
      title: "Encore des coquerelles après l'exterminateur : normal?",
      description: "Combien de temps on en voit encore après un traitement, pourquoi des petites sortent, comment compter avec des pièges, et quand rappeler l'entreprise.",
      cardText: "Ce qui est normal semaine par semaine, et les signes qu'il faut rappeler.",
      heading: "Les coquerelles sont revenues après le traitement : est-ce normal?",
      summary: "Oui, pendant les premières semaines. Une coquerelle meurt de 2 à 4 jours après avoir mangé l'appât, et des œufs peuvent éclore plus tard. Posez des pièges collants et comptez. Si vous en attrapez encore autant après deux semaines, rappelez l'entreprise.",
      sections: [
        {
          heading: 'Ce qui est normal, semaine par semaine',
          blocks: [
            {
              table: {
                caption: 'Après un traitement contre la coquerelle germanique',
                head: ['Moment', 'Ce que vous pouvez voir', 'Quoi faire'],
                rows: [
                  ['Jours 1 à 4', 'Des mortes près des cachettes. Après une vaporisation, quelques-unes sur les murs', 'Aspirez les mortes sans toucher au gel'],
                  ['Jour 7', 'Encore des vivantes. Il faut 7 jours ou plus avant de voir une différence avec le gel', 'Notez le premier compte de vos pièges'],
                  ['Semaines 2 à 4', "Beaucoup moins d'adultes, parfois des petites sans ailes de 3 mm", "Avisez l'entreprise et demandez-lui de vérifier s'il reste de l'appât frais"],
                  ['Mois 2 et 3', 'Des pièges vides, ou une prise de temps en temps', "Gardez les pièges au moins trois mois et signalez chaque prise à l'entreprise"],
                ],
              },
            },
            "Le délai de 48 à 96 heures entre l'appât et la mort vient de [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html), et celui de 7 jours ou plus, de l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/cockroaches/). L'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef614) s'attend à une baisse marquée en quelques semaines.",
          ],
        },
        {
          heading: 'Pourquoi il en reste',
          blocks: [
            {
              list: [
                "Des œufs ont éclos. La femelle garde son [étui d'œufs](guide/cockroach-eggs) sur elle de 20 à 30 jours. Elle mange peu pendant ce temps, alors l'appât la manque souvent.",
                "Une cachette a été oubliée, souvent le moteur du frigo ou l'intérieur d'un [petit appareil](guide/cockroaches-in-appliances).",
                "Le gel a séché ou a tout été mangé. Dans une grosse infestation, l'Université d'État de la Caroline du Nord conseille d'en remettre [une semaine plus tard](https://content.ces.ncsu.edu/german-cockroach-surveillance-management).",
                "Elles arrivent de [chez le voisin](guide/pests-from-neighbours), par les tuyaux et les fentes du mur.",
                "Un carton d'épicerie ou un électro usagé en a ramené.",
              ],
            },
            "Selon l'Université Rutgers, on arrête souvent le traitement trop tôt, quand il en reste quelques-unes, faciles à manquer. Elle conseille de vérifier et de retraiter [toutes les 2 à 4 semaines](https://extension.rutgers.edu/fs1322), jusqu'à un mois complet sans en voir ni en prendre au piège.",
          ],
        },
        {
          heading: "Laissez l'appât tranquille",
          blocks: [
            {
              list: [
                "N'essuyez pas les gouttes de gel. Lavez le comptoir et le plancher en les contournant.",
                "Ne vaporisez rien, même sur une coquerelle qui se sauve. Écrasez-la avec un papier ou aspirez-la. Un insecticide près du gel peut leur faire éviter l'appât.",
                "Ne videz pas de [bombe insecticide](guide/bug-bombs).",
                "Ne laissez ni vaisselle sale ni bol de croquettes pour la nuit. Le gel doit être le repas le plus facile à trouver.",
                "Ne transportez pas un électro ou des boîtes de la cuisine vers une autre pièce sans les avoir inspectés.",
              ],
            },
          ],
        },
        {
          heading: 'Comptez avec des pièges collants',
          blocks: [
            {
              steps: [
                "Posez un piège sous l'évier, un à côté de la cuisinière, un près du frigo et un derrière la toilette, contre le mur et hors de portée des enfants et des animaux.",
                "Écrivez sur chacun un numéro et la date.",
                'Après une semaine, comptez les prises et divisez par 7. Par exemple, 28 coquerelles donnent 4 par nuit.',
                "Remettez des pièges neufs aux mêmes endroits et recommencez chaque semaine.",
                "Notez à part les petites. Si elles augmentent pendant que les adultes diminuent, des œufs viennent probablement d'éclore.",
              ],
            },
            "Le [guide de l'Université du Nebraska](https://hles.unl.edu/sites/unl.edu.ianr.extension.community-environment/files/media/file/CockroachManual_2022.pdf) contient une feuille à remplir, en anglais. Si un animal ou un enfant reste collé, ne tirez pas d'un coup sec. Appelez le vétérinaire pour l'animal, ou Info-Santé au 811 pour l'enfant.",
          ],
        },
        {
          heading: 'Quand rappeler, et quoi demander',
          blocks: [
            "Rappelez si vos pièges se remplissent autant après deux semaines, s'il y en a dans une nouvelle pièce ou si des petites sortent encore après un mois. Ayez vos comptes et une photo sous la main. Posez ces questions à l'entreprise qui a fait le travail :",
            {
              checklist: [
                "Quelle espèce avez-vous trouvée?",
                "Quel produit avez-vous mis, avec quel numéro d'homologation, et à quels endroits?",
                "Allez-vous remettre de l'appât frais ou changer de produit?",
                "Les logements à côté, au-dessus et en dessous ont-ils été inspectés?",
                "Quand venez-vous vérifier les pièges?",
                "Que couvre la garantie, et jusqu'à quelle date?",
              ],
            },
            "Le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire) conseille un contrat qui nomme les produits, leurs numéros d'homologation et les endroits traités. Si vous louez, passez par le propriétaire :",
            {
              letter: "Bonjour,\n\nMon logement, au [adresse], a été traité contre les coquerelles le [date].\n\nJ'en vois encore. Mes pièges en ont pris [nombre] entre le [date] et le [date], dans [pièces].\n\nMerci de demander à l'entreprise de revenir et de vérifier les logements voisins. Pouvez-vous me donner la date de la visite par écrit?\n\n[Nom]\n[Téléphone]",
            },
            "Si c'est nous qui avons fait le traitement, appelez au [514 582-4400](tel:+15145824400). La garantie dure en général de 30 à 90 jours. Pendant cette période, on traite de nouveau sans frais, selon nos [conditions](terms).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Je vois une seule coquerelle, deux mois après. Ça recommence?',
          answer: "Peut-être. Attrapez-la ou prenez-la en photo, puis remettez des pièges pour la semaine. Si les pièges restent vides, elle est peut-être venue d'un autre logement ou d'un sac d'épicerie. Si vous en prenez d'autres, surtout des petites, appelez. Vous pouvez [nous envoyer la photo](whatsapp).",
        },
        {
          question: 'Est-ce que les coquerelles peuvent résister au produit?',
          answer: "Oui. Dans une [étude de 2019](https://doi.org/10.1093/jee/toz120), il fallait environ 200 fois la dose de cyperméthrine qui tue une coquerelle de laboratoire pour tuer celles prises dans des logements. Rutgers conseille d'alterner des produits qui n'ont pas le même type d'ingrédient. Demandez lequel a été utilisé la dernière fois.",
        },
        {
          question: 'Quand remettre la vaisselle dans les armoires?',
          answer: "Après l'heure de retour donnée par le technicien, une fois tout sec. Lavez d'abord la vaisselle qui était restée sortie et les tablettes où elle se pose, sauf si du gel s'y trouve. Demandez au technicien de vous montrer chaque goutte avant de partir.",
        },
        {
          question: "Un deuxième passage veut-il dire que le premier a échoué?",
          answer: "Pas forcément. Le gouvernement du Québec dit que plus d'une intervention peut être nécessaire. Dans des logements sociaux américains suivis pendant [15 mois](https://doi.org/10.1093/jee/toz302), les coquerelles ont disparu de 49 logements sur 65, avec de l'appât dosé selon le compte des pièges.",
        },
      ],
    },
    en: {
      title: 'Still seeing cockroaches after an exterminator visit?',
      description: 'How long you may keep seeing cockroaches after treatment, why small ones appear, how to count them with sticky traps, and when to call the company back.',
      cardText: 'What is normal week by week, and the signs that you should call back.',
      heading: 'The cockroaches came back after treatment: is that normal?',
      summary: 'Yes, for the first few weeks. A cockroach dies 2 to 4 days after eating the bait, and eggs can hatch later. Set out sticky traps and count. If you are still catching as many after two weeks, call the company back.',
      sections: [
        {
          heading: 'What is normal, week by week',
          blocks: [
            {
              table: {
                caption: 'After a treatment for German cockroaches',
                head: ['When', 'What you may see', 'What to do'],
                rows: [
                  ['Days 1 to 4', 'Dead ones near the hiding places. After a spray, a few on the walls', 'Vacuum the dead ones without touching the gel'],
                  ['Day 7', 'Some live ones. With gel, it takes 7 days or more to see a difference', 'Write down your first trap count'],
                  ['Weeks 2 to 4', 'Far fewer adults, sometimes small wingless ones about 3 mm long', 'Tell the company and ask it to check whether there is fresh bait left'],
                  ['Months 2 and 3', 'Empty traps, or one catch now and then', 'Keep the traps out for at least three months and report every catch to the company'],
                ],
              },
            },
            "The 48 to 96 hours between eating the bait and dying comes from [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/cockroaches.html), and the 7 days or more from the [University of California](https://ipm.ucanr.edu/home-and-landscape/cockroaches/). The [University of Kentucky](https://entomology.mgcafe.uky.edu/ef614) expects a clear drop within a few weeks.",
          ],
        },
        {
          heading: 'Why some are left',
          blocks: [
            {
              list: [
                'Eggs have hatched. The female carries her [egg case](guide/cockroach-eggs) for 20 to 30 days. She eats little during that time, so the bait often misses her.',
                'A hiding place was missed, often the fridge motor or the inside of a [small appliance](guide/cockroaches-in-appliances).',
                'The gel has dried out or been eaten up. In a heavy infestation, NC State University suggests adding more [a week later](https://content.ces.ncsu.edu/german-cockroach-surveillance-management).',
                'They are coming from [the neighbours](guide/pests-from-neighbours), along pipes and through gaps in the wall.',
                'A grocery box or a used appliance brought some in.',
              ],
            },
            'Rutgers University says people often stop treatment too early, when a few are left and easy to miss. It advises checking and re-treating [every 2 to 4 weeks](https://extension.rutgers.edu/fs1322) until a full month goes by with none seen and none trapped.',
          ],
        },
        {
          heading: 'Leave the bait alone',
          blocks: [
            {
              list: [
                'Do not wipe off the gel dots. Wash the counter and floor around them.',
                'Do not spray anything, even at one that is running away. Squash it with a tissue or vacuum it up. Insecticide near the gel can put them off the bait.',
                'Do not set off a [bug bomb](guide/bug-bombs).',
                'Do not leave dirty dishes or a bowl of kibble out overnight. The gel should be the easiest meal to find.',
                'Do not move an appliance or boxes from the kitchen to another room without inspecting them.',
              ],
            },
          ],
        },
        {
          heading: 'Count them with sticky traps',
          blocks: [
            {
              steps: [
                'Put one trap under the sink, one beside the stove, one near the fridge and one behind the toilet, against the wall and out of reach of children and pets.',
                'Write a number and the date on each one.',
                'After a week, count what you caught and divide by 7. For example, 28 cockroaches works out to 4 a night.',
                'Put new traps in the same spots and do it again every week.',
                'Count the small ones separately. If they go up while the adults go down, eggs have probably just hatched.',
              ],
            },
            'The [University of Nebraska manual](https://hles.unl.edu/sites/unl.edu.ianr.extension.community-environment/files/media/file/CockroachManual_2022.pdf) has a sheet you can fill in. If a pet or a child gets stuck, do not yank the trap off. Call the vet for a pet, or Info-Santé at 811 for a child.',
          ],
        },
        {
          heading: 'When to call back, and what to ask',
          blocks: [
            'Call back if your traps fill up just as fast after two weeks, if cockroaches turn up in a new room, or if small ones are still coming out after a month. Have your counts and a photo ready. Ask the company that did the work:',
            {
              checklist: [
                'Which species did you find?',
                'Which product did you use, with what registration number, and where did you put it?',
                'Will you add fresh bait or switch products?',
                'Have the apartments beside, above and below been inspected?',
                'When are you coming to check the traps?',
                'What does the warranty cover, and until what date?',
              ],
            },
            'The [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company) recommends a contract that names the products, their registration numbers and the places treated. If you rent, go through your landlord:',
            {
              letter: 'Hello,\n\nMy apartment at [address] was treated for cockroaches on [date].\n\nI am still seeing them. My traps caught [number] between [date] and [date], in [rooms].\n\nPlease ask the company to come back and to check the neighbouring apartments. Can you give me the date of the visit in writing?\n\n[Name]\n[Phone]',
            },
            'If we did the treatment, call [514 582-4400](tel:+15145824400). The warranty usually runs 30 to 90 days. During that time we treat again at no charge, as set out in our [terms](terms).',
          ],
        },
      ],
      faqs: [
        {
          question: 'I saw a single cockroach two months later. Is it starting again?',
          answer: 'Maybe. Catch it or take a photo, then put traps out for a week. If they stay empty, it may have come from another apartment or in a grocery bag. If you catch more, especially small ones, call. You can [send us the photo](whatsapp).',
        },
        {
          question: 'Can cockroaches be resistant to the product?',
          answer: 'Yes. In a [2019 study](https://doi.org/10.1093/jee/toz120), killing cockroaches collected in homes took about 200 times the dose of cypermethrin that kills a laboratory cockroach. Rutgers advises alternating products that do not share the same type of ingredient. Ask which one was used last time.',
        },
        {
          question: 'When can I put the dishes back in the cupboards?',
          answer: 'After the return time the technician gave you, once everything is dry. First wash any dishes that were left out and the shelves they sit on, unless there is gel there. Ask the technician to show you every dot before leaving.',
        },
        {
          question: 'Does a second visit mean the first one failed?',
          answer: 'Not necessarily. The Quebec government says more than one treatment may be needed. In U.S. public housing followed for [15 months](https://doi.org/10.1093/jee/toz302), cockroaches disappeared from 49 apartments out of 65, using bait measured out according to trap counts.',
        },
      ],
    },
  },
};

export default cockroachesAfterTreatment;
