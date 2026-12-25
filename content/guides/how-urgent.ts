import type { Guide } from '../types';

const howUrgent: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'wasps',
  related: ['guide/get-rid-of-rats', 'guide/wasp-nest', 'guide/bat-in-house', 'guide/get-rid-of-mice', 'guide/who-pays-exterminator'],
  sources: [
    { label: "INSPQ, soigner une piqûre d'insecte", url: 'https://www.inspq.qc.ca/node/670856' },
    { label: 'Gouvernement du Québec, problèmes de santé causés par les chauves-souris', url: 'https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/prevenir-les-problemes-de-sante-causes-par-les-chauves-souris' },
    { label: 'Gouvernement du Québec, piqûres de punaises de lit', url: 'https://www.quebec.ca/sante/problemes-de-sante/a-z/piqures-de-punaises-de-lit' },
    { label: 'Santé Canada, guêpes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/guepes.html' },
    { label: 'Gouvernement du Québec, contrôler les organismes indésirables en garderie et à l\'école (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf' },
  ],
  text: {
    fr: {
      title: 'Problème de parasites : est-ce une urgence?',
      description: "Rat, nid de guêpes, punaises, souris ou poissons d'argent : voyez ce qui demande un appel immédiat, quoi faire en attendant et ce qui peut attendre.",
      cardText: 'Un tableau parasite par parasite : quand appeler et quoi faire en attendant.',
      heading: 'Est-ce urgent? Ce qui ne peut pas attendre, parasite par parasite',
      summary: "Un rat dans le logement ou un nid de guêpes près d'une porte : appelez tout de suite. Pour des punaises de lit, des coquerelles ou des souris dans plusieurs pièces, appelez dans la semaine. Les poissons d'argent, les mites alimentaires ou quelques petites fourmis peuvent attendre la semaine suivante. Pour une réaction allergique grave, c'est le 911.",
      sections: [
        {
          heading: 'Le tableau, du plus pressant au moins pressant',
          blocks: [
            "Ces délais sont notre avis. Aucun organisme officiel ne les fixe. Si votre cas vous inquiète, appelez sans attendre.",
            {
              table: {
                caption: "Les délais qu'on conseille pour les parasites les plus courants",
                head: ['Ce que vous voyez', 'Quand appeler', 'En attendant'],
                rows: [
                  ['Un rat dans le logement ou dans la toilette', 'Tout de suite', "Fermez la porte de la pièce et gardez les enfants et les animaux ailleurs. Dans la toilette, baissez le couvercle et suivez [ces étapes](guide/rat-in-toilet)."],
                  ["Un nid de guêpes près d'une porte, d'une terrasse ou d'une aire de jeux, dans un mur, ou si quelqu'un chez vous est allergique", 'Tout de suite', 'Rentrez les enfants et le chien. Ne bouchez pas le trou.'],
                  ['Un nid de guêpes loin de tout passage', 'Peut attendre', "Restez à distance. Le nid sera vide en novembre ou en décembre ([quand laisser un nid](guide/wasp-nest))."],
                  ['Des punaises de lit, ou des taches noires sur le matelas', 'Cette semaine', "Avisez le propriétaire aujourd'hui, passez la literie à la sécheuse au plus chaud pendant au moins 30 minutes et ne vaporisez rien ([punaises de lit](guide/get-rid-of-bed-bugs))."],
                  ['Des coquerelles', 'Cette semaine', 'Avisez le propriétaire, posez des pièges collants et rangez la nourriture ([coquerelles](guide/get-rid-of-cockroaches)).'],
                  ['Des souris dans plusieurs pièces, des grattements dans un mur, ou des souris avec de jeunes enfants ou des animaux', 'Cette semaine', 'Posez des trappes le long des murs, environ une par mètre ([souris](guide/get-rid-of-mice)).'],
                  ['Une seule souris aperçue', 'Peut attendre', 'Posez des trappes. Appelez si vous en prenez encore après deux ou trois semaines.'],
                  ["De grosses fourmis noires à l'intérieur en hiver, ou des dizaines de fourmis ailées", 'Cette semaine', "Suivez-les après 22 h avec une lampe de poche et ne vaporisez pas ([fourmis charpentières](guide/get-rid-of-carpenter-ants))."],
                  ['Des puces', 'Cette semaine', "Faites traiter les animaux par le vétérinaire, lavez leur literie et passez l'aspirateur ([puces](guide/get-rid-of-fleas))."],
                  ['De petites fourmis dans la cuisine', 'Peut attendre', "Rangez ce qu'elles mangent et posez des appâts ([fourmis](guide/get-rid-of-ants))."],
                  ['Des mites alimentaires ou des mouches à fruits', 'Peut attendre', "Trouvez la source et sortez-la du logement ([mites](guide/get-rid-of-pantry-moths), [mouches à fruits](guide/get-rid-of-fruit-flies))."],
                  ["Des poissons d'argent, des perce-oreilles, des cloportes ou une araignée", 'Peut attendre', "Réduisez l'humidité et bouchez les fentes."],
                  ["Des coccinelles ou des punaises de l'érable à la fenêtre en hiver", 'Peut attendre', "Aspirez-les et jetez le sac ([insectes d'hiver](guide/winter-insects))."],
                ],
              },
            },
            "Pour des punaises de lit à Montréal, le traitement ne se fait pas le jour de l'appel. L'exterminateur inspecte d'abord les logements et les espaces communs, puis avise les résidents par écrit au moins 3 jours avant de traiter. Un propriétaire averti doit l'appeler immédiatement ([règles pour les propriétaires](guide/landlord-pests)).",
          ],
        },
        {
          heading: "Ce qui fait monter l'urgence",
          blocks: [
            "Un même parasite peut changer de ligne dans le tableau. Appelez plus tôt dans ces cas :",
            {
              list: [
                'quelqu\'un chez vous est allergique aux piqûres ou un bébé vit là',
                "le parasite se trouve là où on dort ou là où on prépare les repas",
                "vous voyez des rats ou des souris en plein jour, un signe d'infestation [déjà très avancée](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf)",
                'vous habitez un immeuble, parce que les logements voisins peuvent être touchés',
              ],
            },
            "Si vous louez, avisez le propriétaire par écrit dès que vous voyez un parasite. C'est lui qui paie l'exterminateur dans la plupart des cas ([qui paie l'exterminateur](guide/who-pays-exterminator)).",
          ],
        },
        {
          heading: 'Les urgences qui ne sont pas pour un exterminateur',
          blocks: [
            {
              list: [
                "Difficulté à respirer, lèvres ou langue enflées, vomissements soudains ou perte de connaissance après une piqûre : composez le 911. Ce sont les signes d'une [réaction allergique grave](https://www.inspq.qc.ca/node/670856).",
                "Une chauve-souris dans une pièce où quelqu'un a dormi, ou un contact possible : gardez-la dans un contenant fermé et appelez Info-Santé au 811, parce qu'elle peut [transmettre la rage](https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/prevenir-les-problemes-de-sante-causes-par-les-chauves-souris). On ne manipule pas les chauves-souris. Voici [quoi faire](guide/bat-in-house).",
                "Des piqûres qui vous inquiètent, surtout chez un bébé ou une personne au système immunitaire affaibli : appelez Info-Santé au 811. Un exterminateur ne pose pas de diagnostic.",
                "Des cloques, une enflure, ou une peau très rouge, chaude et douloureuse autour des piqûres : le gouvernement du Québec dit qu'on peut [consulter un médecin](https://www.quebec.ca/sante/problemes-de-sante/a-z/piqures-de-punaises-de-lit).",
                "Un enfant qui a touché ou avalé un pesticide ou un appât : appelez le Centre antipoison du Québec au 1 800 463-5060. S'il respire mal ou perd connaissance, faites le 911. Pour un animal, appelez le vétérinaire.",
              ],
            },
          ],
        },
        {
          heading: 'Quand vous nous appelez',
          blocks: [
            "On est ouverts 7 jours sur 7, avec une ligne d'urgence 24 heures sur 24. Pour une urgence, on est généralement là en 2 à 4 heures. L'inspection et la soumission sont gratuites.",
            'Pour gagner du temps, ayez ces réponses sous la main :',
            {
              checklist: [
                'Ce que vous avez vu, à quel endroit et depuis quand',
                'Le nombre de pièces touchées',
                'La présence d\'enfants, d\'animaux ou d\'une personne allergique',
                'Si vous louez, la date où vous avez avisé le propriétaire',
              ],
            },
            "Une photo aide à reconnaître l'insecte : [envoyez-la par WhatsApp](whatsapp). Ne risquez pas une piqûre ou une morsure pour la prendre.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Combien de temps faut-il pour se débarrasser des souris?',
          answer: "Il faut quelques semaines de suivi. Après une semaine sans prise ni nouvelle crotte, elles sont probablement parties, et on réarme les trappes deux ou trois semaines après la dernière prise. Le [plan complet](guide/get-rid-of-mice) est dans notre guide.",
        },
        {
          question: "J'ai vu une seule coquerelle. Est-ce grave?",
          answer: "Une seule ne dit pas s'il y en a d'autres. Des pièges collants posés près de l'évier et derrière les électros vous le diront. Dans un immeuble, avisez le propriétaire tout de suite.",
        },
        {
          question: 'Venez-vous la fin de semaine?',
          answer: "Oui, on travaille 7 jours sur 7. Pour un rat ou un nid de guêpes à la porte, utilisez la ligne d'urgence, peu importe le jour.",
        },
        {
          question: 'Puis-je vaporiser un produit en attendant?',
          answer: 'Pas contre les punaises de lit, les coquerelles ou les fourmis. Le produit tue les insectes que vous voyez et peut disperser les autres, ce qui complique le traitement.',
        },
      ],
    },
    en: {
      title: "Is my pest problem urgent? What can't wait",
      description: 'Rat, wasp nest, bed bugs, mice or silverfish: see what needs a call right away, what to do while you wait and what can wait until next week.',
      cardText: 'A pest-by-pest table: when to call and what to do in the meantime.',
      heading: "Is it urgent? What can't wait, pest by pest",
      summary: 'A rat in your home or a wasp nest beside a door: call right away. For bed bugs, cockroaches or mice in several rooms, call within the week. Silverfish, pantry moths or a few small ants can wait until the following week. For a serious allergic reaction, call 911.',
      sections: [
        {
          heading: 'The table, from most to least pressing',
          blocks: [
            'This timing is our own opinion. No official body sets it. If your case worries you, call without waiting.',
            {
              table: {
                caption: 'The timing we suggest for the most common pests',
                head: ['What you see', 'When to call', 'In the meantime'],
                rows: [
                  ['A rat in the home or in the toilet', 'Right away', 'Close the door of that room and keep children and pets elsewhere. In the toilet, put the lid down and follow [these steps](guide/rat-in-toilet).'],
                  ['A wasp nest beside a door, a deck or a play area, inside a wall, or with someone allergic at home', 'Right away', 'Bring the children and the dog inside. Do not plug the hole.'],
                  ['A wasp nest well away from where people walk', 'It can wait', 'Keep your distance. The nest will be empty by November or December ([when to leave a nest](guide/wasp-nest)).'],
                  ['Bed bugs, or black spots on the mattress', 'This week', 'Tell the landlord today, run the bedding through the dryer on the hottest setting for at least 30 minutes and spray nothing ([bed bugs](guide/get-rid-of-bed-bugs)).'],
                  ['Cockroaches', 'This week', 'Tell the landlord, set sticky traps and put food away ([cockroaches](guide/get-rid-of-cockroaches)).'],
                  ['Mice in several rooms, scratching in a wall, or mice where there are young children or pets', 'This week', 'Set traps along the walls, about one per metre ([mice](guide/get-rid-of-mice)).'],
                  ['A single mouse sighting', 'It can wait', 'Set traps. Call if you are still catching mice after two or three weeks.'],
                  ['Big black ants indoors in winter, or dozens of winged ants', 'This week', 'Follow them after 10 p.m. with a flashlight and do not spray ([carpenter ants](guide/get-rid-of-carpenter-ants)).'],
                  ['Fleas', 'This week', 'Have a vet treat the pets, wash their bedding and vacuum ([fleas](guide/get-rid-of-fleas)).'],
                  ['Small ants in the kitchen', 'It can wait', 'Put away what they are eating and set out bait ([ants](guide/get-rid-of-ants)).'],
                  ['Pantry moths or fruit flies', 'It can wait', 'Find the source and get it out of the home ([moths](guide/get-rid-of-pantry-moths), [fruit flies](guide/get-rid-of-fruit-flies)).'],
                  ['Silverfish, earwigs, woodlice or a spider', 'It can wait', 'Lower the humidity and seal the cracks.'],
                  ['Ladybugs or boxelder bugs at the window in winter', 'It can wait', 'Vacuum them and throw out the bag ([winter insects](guide/winter-insects)).'],
                ],
              },
            },
            'For bed bugs in Montreal, treatment does not happen the day you call. The exterminator first inspects the units and common areas, then notifies the residents in writing at least 3 days before treating. A landlord who has been told must call one immediately ([rules for landlords](guide/landlord-pests)).',
          ],
        },
        {
          heading: 'What makes a case more urgent',
          blocks: [
            'The same pest can move up a line in the table. Call sooner in these cases:',
            {
              list: [
                'someone in your home is allergic to stings, or a baby lives there',
                'the pest is where people sleep or where meals are made',
                'you see rats or mice in broad daylight, which points to an infestation that is [already well advanced](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf) (in French)',
                'you live in a building, because neighbouring units may be affected',
              ],
            },
            'If you rent, tell your landlord in writing as soon as you see a pest. In most cases the landlord pays the exterminator ([who pays for the exterminator](guide/who-pays-exterminator)).',
          ],
        },
        {
          heading: 'Emergencies that are not for an exterminator',
          blocks: [
            {
              list: [
                'Trouble breathing, swollen lips or tongue, sudden vomiting or passing out after a sting: call 911. These are signs of a [serious allergic reaction](https://www.inspq.qc.ca/en/tiny-tot/child/care-health/first-aid/insec-bites).',
                'A bat in a room where someone slept, or any possible contact: keep it in a closed container and call Info-Santé at 811, because a bat can [pass on rabies](https://www.quebec.ca/en/health/advice-and-prevention/health-and-environment/preventing-health-problems-caused-by-bats). We do not handle bats. Here is [what to do](guide/bat-in-house).',
                'Bites that worry you, especially on a baby or a person with a weakened immune system: call Info-Santé at 811. An exterminator does not diagnose.',
                'Blisters, swelling, or skin that is very red, hot and painful around bites: the Quebec government says you can [see a doctor](https://www.quebec.ca/en/health/health-issues/a-z/bed-bugs-bites).',
                'A child who touched or swallowed a pesticide or a bait: call the Quebec Poison Control Centre at 1 800 463-5060. If they have trouble breathing or pass out, call 911. For a pet, call your vet.',
              ],
            },
          ],
        },
        {
          heading: 'When you call us',
          blocks: [
            'We are open 7 days a week, with a 24-hour emergency line. For an emergency, we are usually there in 2 to 4 hours. The inspection and the quote are free.',
            'To save time, have these answers ready:',
            {
              checklist: [
                'What you saw, where and since when',
                'How many rooms are affected',
                'Whether there are children, pets or someone with allergies',
                'If you rent, the date you told your landlord',
              ],
            },
            'A photo helps identify the insect: [send it on WhatsApp](whatsapp). Do not risk a sting or a bite to get it.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How long does it take to get rid of mice?',
          answer: 'Plan on a few weeks of follow-up. After a week with nothing caught and no new droppings, they are probably gone, and you arm the traps again two or three weeks after the last catch. The [full plan](guide/get-rid-of-mice) is in our guide.',
        },
        {
          question: 'I saw one cockroach. Is it serious?',
          answer: 'One roach does not tell you whether there are more. Sticky traps set near the sink and behind the appliances will. In a building, tell your landlord right away.',
        },
        {
          question: 'Do you come on weekends?',
          answer: 'Yes, we work 7 days a week. For a rat or a wasp nest by the door, use the emergency line, whatever the day.',
        },
        {
          question: 'Can I spray something while I wait?',
          answer: 'Not against bed bugs, cockroaches or ants. A spray kills the insects you see and can scatter the others, which makes treatment harder.',
        },
      ],
    },
  },
};

export default howUrgent;
