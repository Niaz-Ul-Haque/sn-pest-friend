import type { Area } from '../types';

const laval: Area = {
  updated: '2026-12-24',
  pests: ['mice', 'bed-bugs', 'carpenter-ants', 'cockroaches', 'wasps'],
  nearby: ['ahuntsic', 'montreal-nord', 'west-island'],
  sources: [
    { label: 'Ville de Laval, règlement L-12519, Code du logement', url: 'https://www.laval.ca/wp-content/uploads/2024/12/reglement-l-12519.pdf' },
    { label: 'Ville de Laval, Code du logement, sommaire', url: 'https://www.laval.ca/wp-content/uploads/2025/02/code-logement.pdf' },
    { label: 'Communauté métropolitaine de Montréal, portrait de Laval', url: 'https://observatoire.cmm.qc.ca/pdf/portraits/Portrait_LA.pdf' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Laval : souris, punaises et Code du logement',
      description: "À Laval, un propriétaire a 7 jours pour mandater un exterminateur contre les punaises de lit. Les délais, le numéro de la Ville et les souris d'automne.",
      heading: 'Exterminateur à Laval',
      summary: "La Ville de Laval a ses propres règles : un locataire qui trouve des punaises de lit avise son propriétaire sans délai, et celui-ci a 7 jours pour mandater un exterminateur certifié. Si la maison est à vous, appelez-nous directement. On est à environ 23 km du métro Montmorency.",
      facts: [
        { label: 'Distance', value: 'Environ 23 km du métro Montmorency' },
        { label: 'Maisons', value: '47 % individuelles, 69 % des ménages propriétaires (2016)' },
        { label: 'La Ville', value: '311 ou 450 978-8000' },
        { label: 'À surveiller', value: "Souris dès les premiers froids de l'automne" },
      ],
      sections: [
        {
          heading: 'Octobre dans un bungalow de Vimont ou de Fabreville',
          blocks: [
            "Environ 61 % des logements de Laval ont été construits de 1950 à 1989, selon la Communauté métropolitaine de Montréal (2021). Dans une maison de cet âge, on a souvent ajouté une thermopompe, une hotte ou un câble au fil des ans, et chaque ajout a laissé un trou dans le mur.",
            "Aux premiers froids, les [souris](pest/mice) cherchent la chaleur. Elles laissent des crottes de 3 à 6 mm derrière la cuisinière, dans le tiroir à chaudrons ou le long de la fournaise. Là où il y a des crottes, posez un piège par mètre de mur, le déclencheur vers la plinthe, avec un peu de beurre d'arachide. Ensuite, sortez et comptez les tuyaux qui entrent dans la fondation. Si vous attrapez encore des souris après avoir tout bouché, il en restait probablement dans les murs. On peut alors venir inspecter, sans frais.",
          ],
        },
        {
          heading: 'Punaises de lit : le calendrier de la Ville',
          blocks: [
            "Dans un logement ou une chambre en location, la déclaration des [punaises de lit](pest/bed-bugs) est obligatoire. Le règlement L-12519, dans sa version de janvier 2019, fixe les délais.",
            {
              table: {
                caption: 'Punaises de lit dans un logement loué à Laval',
                head: ['Quand', 'Qui', 'Quoi'],
                rows: [
                  ['Dès la découverte', 'Locataire', 'Avise le propriétaire'],
                  ["Sans délai après l'avis", 'Propriétaire', 'Écrit à salubrite@laval.ca'],
                  ["7 jours au plus après l'avis", 'Propriétaire', 'Mandate un exterminateur certifié'],
                  ['De 7 à 10 jours après la signature', 'Exterminateur', 'Traite le logement'],
                  ['7 jours au plus après le traitement', 'Propriétaire et exterminateur', 'Envoient leurs documents à la Ville'],
                  ['Du 15e au 22e jour', 'Exterminateur', 'Revient vérifier sur place'],
                ],
              },
            },
            "Profitez de la semaine entre la signature et le traitement pour [préparer le logement](guide/prepare-bed-bug-treatment). La Ville demande aux locataires comme aux propriétaires de ne jamais traiter eux-mêmes. Si vous habitez votre propre maison, demandez au 311 si la déclaration s'applique à vous.",
          ],
        },
        {
          heading: 'Ce que la Ville peut exiger du propriétaire',
          blocks: [
            "Le même règlement interdit de laisser se propager des [coquerelles](pest/cockroaches), des punaises de lit, des rats, des souris ou des [mulots](pest/field-mice) dans une habitation. Le toit, les murs, la fondation, les portes et les fenêtres doivent résister aux rongeurs et aux insectes. Une fente sous la porte d'entrée est donc une réparation à demander.",
            "Écrivez au propriétaire, donnez-lui une date limite et demandez un accusé de réception. S'il ne fait rien, appelez la Ville. Elle peut lui réclamer le rapport écrit d'un exterminateur dans les 15 jours, et mandater elle-même une entreprise à ses frais s'il ne l'envoie pas.",
          ],
        },
        {
          heading: 'Entre deux rivières, surveillez le bois mouillé',
          blocks: [
            "Sainte-Rose et Fabreville donnent sur la rivière des Mille Îles, Pont-Viau et Laval-des-Rapides sur la rivière des Prairies. Si vous avez un quai, un cabanon ou une terrasse près de l'eau, enfoncez un tournevis dans les poutres au printemps. Là où la pointe entre facilement, le bois est assez mou pour des [fourmis charpentières](pest/carpenter-ants). Changez la pièce avant d'y clouer du neuf, et regardez si des fourmis circulent entre le cabanon et la maison.",
          ],
        },
      ],
      faqs: [
        {
          question: "Mon locataire peut-il refuser l'entrée à l'exterminateur?",
          answer: "Non, pas si l'inspection ou le traitement est fait en vertu du Code du logement de Laval. L'occupant doit aussi préparer les lieux. Il a le droit de demander à la personne de s'identifier et de dire pourquoi elle vient.",
        },
        {
          question: 'Est-ce que le 311 de Montréal prend les plaintes de Laval?',
          answer: "Non, chaque ville a le sien. À Laval, composez le 311, ou le 450 978-8000 si vous appelez d'ailleurs. Pour les questions de bail et de loyer, le [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/) est le même partout au Québec.",
        },
        {
          question: 'Des guêpes entrent dans mon mur. Que faire en attendant?',
          answer: "Ne bouchez pas le trou, elles pourraient ressortir dans la maison. Fermez la pièce, éloignez les enfants et appelez-nous. Un traitement de [nid de guêpes](pest/wasps) commence à 150 $, taxes incluses.",
        },
        {
          question: 'En combien de temps pouvez-vous être à Laval?',
          answer: "De 2 à 4 heures pour une urgence. Pour le reste, on fixe un rendez-vous, 7 jours sur 7. Les montants de base sont sur la page des [prix](prices).",
        },
      ],
    },
    en: {
      title: 'Exterminator in Laval: mice, bed bugs and city deadlines',
      description: "In Laval, a landlord has 7 days to hire an exterminator for bed bugs. The deadlines, the city's number, and what to do about mice in the fall.",
      heading: 'Exterminator in Laval',
      summary: 'Laval has its own rules: a tenant who finds bed bugs tells the landlord without delay, and the landlord then has 7 days to hire a certified exterminator. If you own the house, call us directly. We are about 23 km from Montmorency metro.',
      facts: [
        { label: 'Distance', value: 'About 23 km from Montmorency metro' },
        { label: 'Houses', value: '47% detached, 69% of households own (2016)' },
        { label: 'The city', value: '311 or 450 978-8000' },
        { label: 'Watch for', value: 'Mice from the first cold days of fall' },
      ],
      sections: [
        {
          heading: 'October in a Vimont or Fabreville bungalow',
          blocks: [
            'About 61% of homes in Laval were built between 1950 and 1989, according to the Communauté métropolitaine de Montréal (2021). A house of that age has often gained a heat pump, a range hood or a cable along the way, and each one left a hole in the wall.',
            'When the first cold days arrive, [mice](pest/mice) go looking for heat. They leave droppings 3 to 6 mm long behind the stove, in the pot drawer or beside the furnace. Where there are droppings, set one trap per metre of wall with the trigger facing the baseboard and a dab of peanut butter. Then go outside and count the pipes that enter the foundation. If you still catch mice after you have sealed everything, some were probably left in the walls. We can come and inspect at that point, free of charge.',
          ],
        },
        {
          heading: "Bed bugs: the city's calendar",
          blocks: [
            'In a rented apartment or room, reporting [bed bugs](pest/bed-bugs) is mandatory. By-law L-12519, in its January 2019 version, sets the deadlines.',
            {
              table: {
                caption: 'Bed bugs in a rental unit in Laval',
                head: ['When', 'Who', 'What'],
                rows: [
                  ['On finding them', 'Tenant', 'Tells the landlord'],
                  ['Without delay after the notice', 'Landlord', 'Writes to salubrite@laval.ca'],
                  ['Within 7 days of the notice', 'Landlord', 'Hires a certified exterminator'],
                  ['7 to 10 days after signing', 'Exterminator', 'Treats the unit'],
                  ['Within 7 days of the treatment', 'Landlord and exterminator', 'Send their documents to the city'],
                  ['Day 15 to day 22', 'Exterminator', 'Comes back to check on site'],
                ],
              },
            },
            'Use the week between signing and treatment to [prepare the apartment](guide/prepare-bed-bug-treatment). The city tells tenants and landlords alike never to treat it themselves. If you live in your own house, ask 311 whether you have to report as well.',
          ],
        },
        {
          heading: 'What the city can demand from a landlord',
          blocks: [
            'The same by-law forbids letting [cockroaches](pest/cockroaches), bed bugs, rats, mice or [field mice](pest/field-mice) spread in a dwelling. The roof, walls, foundation, doors and windows have to keep out rodents and insects. That makes a gap under the front door a repair you can ask for.',
            'Write to the landlord, set a date and ask for confirmation that the message was received. If nothing is done, call the city. It can require a written report from an exterminator within 15 days, and send in a company at the landlord\'s expense if the report never comes.',
          ],
        },
        {
          heading: 'Between two rivers, watch for wet wood',
          blocks: [
            'Sainte-Rose and Fabreville face the Rivière des Mille Îles, and Pont-Viau and Laval-des-Rapides face the Rivière des Prairies. If you have a dock, a shed or a deck near the water, push a screwdriver into the beams in spring. Wherever the tip sinks in easily, the wood is soft enough for [carpenter ants](pest/carpenter-ants). Replace that piece before you nail anything new to it, and see whether ants are walking between the shed and the house.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can my tenant refuse to let the exterminator in?',
          answer: 'No, if the inspection or treatment is done under the Laval housing code. The occupant also has to prepare the unit. They are entitled to ask the person for identification and the reason for the visit.',
        },
        {
          question: 'Does the Montreal 311 line take complaints about Laval?',
          answer: 'No, each city has its own. In Laval, dial 311, or 450 978-8000 if you are calling from elsewhere. For lease and rent questions, the [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/en/) is the same across Quebec.',
        },
        {
          question: 'Wasps are going into my wall. What do I do while I wait?',
          answer: 'Do not plug the hole, or they may come out inside the house. Close off the room, keep children away and call us. [Wasp nest](pest/wasps) treatment starts at $150, taxes included.',
        },
        {
          question: 'How soon can you be in Laval?',
          answer: 'In 2 to 4 hours for an emergency. Otherwise we book a time with you, 7 days a week. Starting prices are on the [prices](prices) page.',
        },
      ],
    },
  },
};

export default laval;
