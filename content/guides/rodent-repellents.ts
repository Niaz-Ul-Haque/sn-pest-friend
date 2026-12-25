import type { Guide } from '../types';

const rodentRepellents: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'mice',
  related: ['guide/mouse-traps', 'guide/seal-out-mice', 'guide/get-rid-of-mice', 'guide/keep-rats-away', 'pest/mice'],
  sources: [
    { label: 'University of California IPM, House Mouse', url: 'https://ipm.ucanr.edu/home-and-landscape/house-mouse/' },
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'NC State Extension, Management of Structure-Invading Mice', url: 'https://content.ces.ncsu.edu/surveillance-and-management-of-common-structure-invading-mice' },
    { label: 'Santé Canada, boules à mites contenant du naphtalène', url: 'https://recalls-rappels.canada.ca/fr/avis-rappel/nouvelles-exigences-etiquetage-et-emballage-boules-mites-contenant-du-naphtalene' },
    { label: 'INSPQ, exposition chronique au naphtalène', url: 'https://www.inspq.qc.ca/toxicologie-clinique/exposition-chronique-au-naphtalene' },
    { label: 'Pest Management Science, odeurs de chat et souris', url: 'https://agris.fao.org/search/en/records/65de4e6ab766d82b18fd1188' },
  ],
  text: {
    fr: {
      title: 'Ultrasons et menthe contre les souris : est-ce utile?',
      description: "Ultrasons, huile de menthe, assouplissant, boules à mites, odeur de chat : ce que disent Santé Canada et les universités, et quoi acheter à la place.",
      cardText: "Six répulsifs vérifiés un par un, et quoi acheter avec le même argent.",
      heading: 'Les ultrasons et la menthe éloignent-ils les souris?',
      summary: "Aucun répulsif ne règle un problème de souris. Elles s'habituent aux ultrasons, et l'odeur de menthe s'évapore vite. Les boules à mites sont interdites pour cet usage et nocives à respirer. Achetez plutôt des trappes à ressort, de la laine d'acier et du calfeutrant.",
      sections: [
        {
          heading: 'Ce que valent six répulsifs',
          blocks: [
            {
              table: {
                caption: 'Répulsifs à souris : ce que disent les sources',
                head: ['Répulsif', 'Verdict', 'Pourquoi'],
                rows: [
                  ['Appareil à ultrasons', 'Ne chasse pas des souris installées', "Elles s'habituent, et le son ne passe pas derrière les meubles"],
                  ['Huile de menthe poivrée', 'Pas fiable', "S'évapore vite et peut nuire à vos trappes"],
                  ['Huile de bergamote ou de sapin', 'Testée seulement dans des appâts', "Des souris ont mangé moins d'un appât parfumé à la [bergamote](https://agris.fao.org/search/en/records/65dfd4d863b8185d9caf5bfa) ou au [sapin](https://agris.fao.org/search/en/records/64746185bf943c8c797e400e). La lavande et le thym n'ont rien changé"],
                  ["Feuilles d'assouplissant", 'Aucune preuve trouvée', "On n'a trouvé aucun essai gouvernemental ou universitaire"],
                  ['Boules à mites', 'Interdit et nocif', 'Pesticide homologué contre les mites de vêtements'],
                  ['Odeur ou litière de chat', 'Résultats contradictoires', 'Des souris sauvages ne l\'ont pas évitée'],
                ],
              },
            },
            "Santé Canada mentionne aussi des répulsifs pour protéger les jeunes arbres, les bâtiments et les sacs de déchets, mais n'en nomme aucun.",
          ],
        },
        {
          heading: "Les appareils à ultrasons",
          blocks: [
            "[Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html) écrit que les souris n'aiment pas ces sons, mais qu'elles peuvent s'y habituer et revenir. Le ministère conseille de combiner l'appareil avec d'autres moyens.",
            "Selon l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/house-mouse/), presque rien ne prouve qu'un son, un aimant ou une vibration chasse des souris déjà installées. Les ultrasons faiblissent vite avec la distance et restent bloqués par le premier meuble. Une souris derrière le frigo ne les entend donc presque pas.",
            "En 2001, la Federal Trade Commission des États-Unis a [averti par écrit plus de 60 fabricants et détaillants](https://yardandgarden.extension.iastate.edu/article/2001/8-24-2001/ultrasonic.html) que leurs promesses devaient reposer sur des preuves scientifiques. Si le vôtre est encore dans sa boîte, retournez-le.",
          ],
        },
        {
          heading: "L'huile de menthe poivrée",
          blocks: [
            "[CAA-Québec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat) reconnaît que l'odeur peut déranger les souris, mais précise que ce n'est pas une méthode fiable. L'[Université d'État de la Caroline du Nord](https://content.ces.ncsu.edu/surveillance-and-management-of-common-structure-invading-mice) arrive à la même conclusion et ajoute que ces huiles disparaissent vite. Près d'une trappe, elles peuvent aussi nuire à l'appât.",
            "On a cherché un essai de la menthe contre des souris dans de vraies maisons, et on n'en a trouvé aucun.",
            "Faites attention si vous avez un chat. L'huile de menthe est [toxique pour lui](https://vetmeds.org/pet-poison-control-list/Peppermint-Oil/) s'il en avale ou en respire, et elle l'est aussi pour les oiseaux. Un chat atteint facilement une ouate imbibée derrière la cuisinière.",
          ],
        },
        {
          heading: 'Les boules à mites',
          blocks: [
            "Ce sont des pesticides contre les mites de vêtements. [Santé Canada](https://recalls-rappels.canada.ca/fr/avis-rappel/nouvelles-exigences-etiquetage-et-emballage-boules-mites-contenant-du-naphtalene) permet les boules de naphtalène seulement à l'intérieur, dans un contenant hermétique. En mettre dans l'entretoit, sous l'évier ou autour de la maison va contre l'étiquette, et ne pas suivre l'étiquette d'un pesticide est une [infraction à la loi fédérale](https://www.canada.ca/fr/sante-canada/services/publications/securite-produits/securite-tous-patience-application-pesticide.html).",
            "Les vapeurs peuvent donner mal à la tête, des nausées et des étourdissements. Les bébés y sont plus sensibles, et un enfant peut prendre une boule pour un bonbon.",
            "L'[INSPQ](https://www.inspq.qc.ca/toxicologie-clinique/exposition-chronique-au-naphtalene) raconte le cas d'un couple qui en gardait au sous-sol pour éloigner la vermine. Les conserves et le pain maison qu'ils ont offerts à leur médecin goûtaient la boule à mites, et il a fallu tout jeter. Plusieurs semaines après avoir retiré les boules, ils avaient encore dans l'urine au moins 50 fois plus de résidus de naphtalène que la normale.",
          ],
        },
        {
          heading: "L'assouplissant et l'odeur de chat",
          blocks: [
            "On n'a rien trouvé de sérieux sur les feuilles d'assouplissant. Les souris font leur nid avec du papier et du tissu déchiquetés, et rien n'indique qu'une feuille douce les ferait fuir.",
            "Pour l'odeur de chat, les résultats se contredisent. En laboratoire, des souris femelles sont allées moins souvent près de l'[urine et de l'odeur d'un chat](https://pmc.ncbi.nlm.nih.gov/articles/PMC7817039/), mais les mâles n'ont rien changé à leurs visites. Des souris sauvages gardées en enclos [ne l'ont pas évitée](https://agris.fao.org/search/en/records/65de4e6ab766d82b18fd1188), et les auteurs concluent que ces odeurs ne semblent pas utiles comme répulsif.",
          ],
        },
        {
          heading: 'Quoi acheter avec le même argent',
          blocks: [
            {
              list: [
                "Des trappes à ressort, une par mètre de mur où il y a des crottes. Notre comparatif des [trappes et appâts](guide/mouse-traps) vous aide à choisir.",
                "De la laine d'acier 00 et un tube de calfeutrant, pour [boucher les trous](guide/seal-out-mice) de 6 mm et plus.",
                "Un bas de porte rempli de treillis de métal, si vous voyez le jour sous la porte.",
                "Des contenants de verre ou de métal pour les céréales et la nourriture du chat.",
              ],
            },
            "Le [plan sur cinq semaines](guide/get-rid-of-mice) explique dans quel ordre s'en servir. Si vous avez des rats, lisez plutôt [comment les éloigner](guide/keep-rats-away).",
            "Avant d'acheter un deuxième appareil, faites venir quelqu'un pour trouver le trou. Notre [inspection est gratuite](quote), et le traitement des [souris](pest/mice) commence à 120 $, taxes incluses.",
          ],
        },
      ],
      faqs: [
        {
          question: "J'ai vu moins de souris après avoir branché l'appareil. Pourquoi?",
          answer: "Un bruit nouveau peut les déranger au début. Selon Santé Canada, elles peuvent ensuite s'habituer et revenir. Cherchez des crottes fraîches pendant deux semaines avant de conclure que ça marche.",
        },
        {
          question: 'Les ultrasons dérangent-ils les enfants et les animaux?',
          answer: "Par prudence, gardez-les à distance. En 2025, Santé Canada a [proposé une mise en garde](https://www.canada.ca/fr/sante-canada/services/securite-produits-consommation/pesticides-lutte-antiparasitaire/public/consultations/projets-directive/2025/modifications-reglementaires-proposees-reglement-produits-antiparasitaires-dispositifs-antiparasitaires/document.html) pour l'étiquette de ces appareils, qui demanderait de tenir les enfants et les animaux à au moins 2 m d'un appareil en marche.",
        },
        {
          question: "J'ai déjà mis des boules à mites dans l'entretoit. Que faire?",
          answer: "Ramassez-les avec des gants, mettez-les dans un contenant fermé et aérez. Apportez-les à un [écocentre](https://montreal.ca/sujets/residus-domestiques-dangereux), qui accepte les pesticides. Si quelqu'un en a avalé ou se sent mal, appelez le Centre antipoison du Québec au 1 800 463-5060.",
        },
        {
          question: "L'ammoniaque éloigne-t-elle les souris?",
          answer: "Pas de façon fiable. L'Université d'État de la Caroline du Nord la classe avec la menthe et les boules à mites. Ne la mélangez jamais avec de l'eau de Javel, par exemple en nettoyant des crottes.",
        },
      ],
    },
    en: {
      title: 'Do ultrasonic repellers and peppermint oil stop mice?',
      description: 'Ultrasonic plug-ins, peppermint oil, dryer sheets, mothballs, cat smell: what Health Canada and universities say about each, and what to buy instead.',
      cardText: 'Six repellents checked one by one, and what to buy with the same money.',
      heading: 'Do mouse repellents work?',
      summary: 'No repellent solves a mouse problem. Mice get used to ultrasound, and the smell of peppermint fades quickly. Mothballs are illegal to use this way and harmful to breathe. Buy snap traps, steel wool and caulk instead.',
      sections: [
        {
          heading: 'How six repellents hold up',
          blocks: [
            {
              table: {
                caption: 'Mouse repellents: what the sources say',
                head: ['Repellent', 'Verdict', 'Why'],
                rows: [
                  ['Ultrasonic device', 'Will not drive out mice that have moved in', 'They get used to it, and the sound does not reach behind furniture'],
                  ['Peppermint oil', 'Not reliable', 'Evaporates quickly and can interfere with your traps'],
                  ['Bergamot or fir oil', 'Tested only in bait', 'Mice ate less of a bait scented with [bergamot](https://agris.fao.org/search/en/records/65dfd4d863b8185d9caf5bfa) or [fir](https://agris.fao.org/search/en/records/64746185bf943c8c797e400e). Lavender and thyme changed nothing'],
                  ['Dryer sheets', 'No evidence found', 'We found no government or university test'],
                  ['Mothballs', 'Illegal and harmful', 'A pesticide registered against clothes moths'],
                  ['Cat smell or litter', 'Mixed results', 'Wild mice did not avoid it'],
                ],
              },
            },
            'Health Canada also mentions repellents to protect young trees, buildings and garbage bags, but does not name any.',
          ],
        },
        {
          heading: 'Ultrasonic devices',
          blocks: [
            '[Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html) says mice dislike these sounds but may adapt and return. It recommends using a device along with other methods.',
            'The [University of California](https://ipm.ucanr.edu/home-and-landscape/house-mouse/) says there is little evidence that any sound, magnet or vibration drives out mice that have already settled in. Ultrasound fades quickly with distance, and the first piece of furniture blocks it. A mouse behind the fridge hardly hears it.',
            'In 2001 the US Federal Trade Commission [warned more than 60 makers and retailers in writing](https://yardandgarden.extension.iastate.edu/article/2001/8-24-2001/ultrasonic.html) that their claims had to be backed by scientific evidence. If yours is still in the box, return it.',
          ],
        },
        {
          heading: 'Peppermint oil for mice',
          blocks: [
            '[CAA-Québec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat) (in French) says the smell may bother mice, but that it is not a reliable method. [North Carolina State University](https://content.ces.ncsu.edu/surveillance-and-management-of-common-structure-invading-mice) reaches the same conclusion and adds that these oils disappear quickly. Near a trap, they can also interfere with the bait.',
            'We looked for a trial of peppermint against mice in real homes and did not find one.',
            'Be careful if you have a cat. Peppermint oil is [toxic to cats](https://vetmeds.org/pet-poison-control-list/Peppermint-Oil/) that swallow or breathe it in, and to birds as well. A cat can easily reach a soaked cotton ball behind the stove.',
          ],
        },
        {
          heading: 'Mothballs',
          blocks: [
            'Mothballs are pesticides for clothes moths. [Health Canada](https://recalls-rappels.canada.ca/en/alert-recall/new-labelling-and-packaging-requirements-naphthalene-containing-mothballs) allows naphthalene mothballs only indoors, in an airtight container. Putting them in the attic, under the sink or around the house goes against the label, and going against a pesticide label [breaks federal law](https://www.canada.ca/en/health-canada/services/publications/product-safety/everyone-safety-patient-after-pesticides-applied.html).',
            'The vapours can cause headaches, nausea and dizziness. Babies are more sensitive to them, and a child can mistake a mothball for candy.',
            "Quebec's public health institute, the [INSPQ](https://www.inspq.qc.ca/toxicologie-clinique/exposition-chronique-au-naphtalene) (in French), describes a couple who kept some in the basement to keep vermin away. The preserves and homemade bread they gave their doctor tasted of mothballs, and all of it had to be thrown out. Several weeks after they removed the mothballs, their urine still had at least 50 times the normal level of naphthalene residues.",
          ],
        },
        {
          heading: 'Dryer sheets and cat smell',
          blocks: [
            'We found nothing solid on dryer sheets. Mice build their nests from shredded paper and fabric, and nothing suggests that a soft sheet would scare them off.',
            'For cat smell, the results conflict. In a lab, female mice made fewer visits near [cat urine and cat odour](https://pmc.ncbi.nlm.nih.gov/articles/PMC7817039/), but males visited as often as before. Wild mice kept in an enclosure [did not avoid it](https://agris.fao.org/search/en/records/65de4e6ab766d82b18fd1188), and the authors concluded that these odours did not seem useful as a repellent.',
          ],
        },
        {
          heading: 'What to buy with the same money',
          blocks: [
            {
              list: [
                'Snap traps, one for each metre of wall where you see droppings. Our comparison of [traps and bait](guide/mouse-traps) helps you choose.',
                '00 steel wool and a tube of caulk, to [seal the holes](guide/seal-out-mice) of 6 mm or more.',
                'A door sweep filled with metal mesh, if you can see daylight under the door.',
                'Glass or metal containers for cereal and cat food.',
              ],
            },
            'The [five-week plan](guide/get-rid-of-mice) explains the order to use them in. If you have rats, read [how to keep them away](guide/keep-rats-away) instead.',
            'Before you buy a second device, have someone find the hole. Our [inspection is free](quote), and treatment for [mice](pest/mice) starts at $120, taxes included.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I saw fewer mice after I plugged in the device. Why?',
          answer: 'A new noise can bother them at first. Health Canada says they may then adapt and return. Look for fresh droppings for two weeks before you decide that it works.',
        },
        {
          question: 'Do ultrasonic devices bother children and pets?',
          answer: 'Keep them at a distance to be careful. In 2025, Health Canada [proposed a label warning](https://www.canada.ca/en/health-canada/services/consumer-product-safety/pesticides-pest-management/public/consultations/regulatory-proposals/2025/proposed-amendments-pest-control-products-regulations-pest-control-product-devices/document.html) for these devices, to keep children and pets at least 2 m away while they are on.',
        },
        {
          question: 'I already put mothballs in the attic. What should I do?',
          answer: 'Pick them up with gloves, put them in a closed container and air out the space. Take them to an [ecocentre](https://montreal.ca/sujets/residus-domestiques-dangereux) (page in French), which accepts pesticides. If someone swallowed one or feels unwell, call the Quebec Poison Control Centre at 1 800 463-5060.',
        },
        {
          question: 'Does ammonia keep mice away?',
          answer: 'Not reliably. North Carolina State University puts it in the same group as peppermint and mothballs. Never mix it with bleach, for example while cleaning up droppings.',
        },
      ],
    },
  },
};

export default rodentRepellents;
