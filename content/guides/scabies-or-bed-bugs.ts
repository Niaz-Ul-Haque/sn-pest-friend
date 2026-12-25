import type { Guide } from '../types';

const scabiesOrBedBugs: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'bed-bugs',
  related: ['guide/bed-bug-bites', 'guide/bites-on-dark-skin', 'pest/bird-mites', 'guide/bed-bug-look-alikes', 'pest/bed-bugs'],
  sources: [
    { label: 'Ministère de la Santé et des Services sociaux du Québec, gale (décembre 2026, PDF)', url: 'https://publications.msss.gouv.qc.ca/msss/fichiers/guide-garderie/chap7-gale_2026-12.pdf' },
    { label: 'CHU Sainte-Justine, la gale (PDF)', url: 'https://www.chusj.org/getmedia/08471b5c-5d66-48d1-864c-b82f0f7a507e/depliant_F-4703_la-gale_FR.pdf.aspx?ext=.pdf' },
    { label: 'Société canadienne de pédiatrie, la gale', url: 'https://soinsdenosenfants.cps.ca/handouts/health-conditions-and-treatments/scabies' },
    { label: 'DermNet, scabies', url: 'https://dermnetnz.org/topics/scabies' },
    { label: 'Santé Canada, punaises de lit : à quoi ressemblent-elles?', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-quoi-ressemblent-elles.html' },
  ],
  text: {
    fr: {
      title: 'Gale ou punaises de lit : comment les différencier',
      description: "Démangeaisons la nuit : comparez la gale et les punaises de lit selon l'endroit des boutons, le délai et les traces à chercher, et voyez qui traiter.",
      cardText: "L'endroit des boutons, le moment où ça commence et qui consulter dans chaque cas.",
      heading: 'Gale ou punaises de lit : comment faire la différence',
      summary: "La gale est causée par un acarien qui vit dans la peau. Elle démange surtout la nuit, souvent entre les doigts, aux poignets et à la taille, et elle se soigne avec un médicament. Les punaises de lit se cachent près du lit et piquent la peau découverte. Contre elles, on traite le logement.",
      sections: [
        {
          heading: 'Comparer les signes',
          blocks: [
            {
              table: {
                caption: 'Gale et punaises de lit',
                head: ['Indice', 'Gale', 'Punaises de lit'],
                rows: [
                  ['Où sont les boutons', 'Entre les doigts et les orteils, poignets, coudes, aisselles, taille, nombril, organes génitaux, fesses', 'Peau découverte la nuit : bras, épaules, cou, visage, jambes'],
                  ["Ce qu'on voit", 'Bosses et fines lignes ondulées de quelques millimètres', 'Bosses, souvent en groupe ou en ligne'],
                  ['Quand ça démange', 'Surtout la nuit, parfois après un bain chaud', 'Surtout tôt le matin'],
                  ['Où vit la bestiole', 'Dans la peau, trop petite pour être vue', "Matelas, sommier et fentes près du lit. L'insecte mesure de 4 à 7 mm"],
                  ['Ce qui le confirme', "L'examen d'un médecin ou d'une infirmière praticienne spécialisée (IPS)", 'Un insecte, des peaux vides ou des points noirs dans les coutures du matelas'],
                  ['Ce qui se traite', 'La personne et ses contacts proches', 'Le logement'],
                ],
              },
            },
            "Chez un enfant de 2 ans ou moins, la gale peut aussi toucher le cuir chevelu, le visage, la paume des mains et la plante des pieds. Sur une peau brune ou noire, les boutons se voient moins, mais on les sent [au toucher](guide/bites-on-dark-skin).",
            "Ce tableau aide à choisir qui appeler. Il ne remplace pas un examen, car même un médecin a parfois besoin d'un [test de peau](https://www.lavalensante.com/fileadmin/internet/cisss_laval/Soins_et_services/Information_pratique/Prevention_et_controle_des_infections/Depliants/DEP_2024-05-03_Gale_VF_62-200-763.pdf) pour reconnaître la gale.",
          ],
        },
        {
          heading: 'Le délai peut vous mettre sur la piste',
          blocks: [
            "La première fois, la gale ne démange pas tout de suite. Selon une [fiche du ministère de la Santé](https://publications.msss.gouv.qc.ca/msss/fichiers/guide-garderie/chap7-gale_2026-12.pdf) mise à jour en décembre 2026, il faut généralement de 4 à 6 semaines. Une personne qui l'a déjà eue peut réagir dès le lendemain. On peut donc la transmettre pendant des semaines sans le savoir.",
            "Une piqûre de punaise peut prendre jusqu'à 14 jours à paraître, selon [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-quoi-ressemblent-elles.html). Pensez à ce qui a changé depuis deux semaines : voyage, meuble usagé, visite, déménagement.",
            "Savoir qui se gratte aide moins. Avec des punaises, il arrive qu'une seule personne du lit ait des bosses. La gale passe par un contact de peau prolongé ou répété, comme partager un lit, et l'autre personne peut l'avoir attrapée sans rien sentir pendant des semaines.",
          ],
        },
        {
          heading: 'Si vous pensez à la gale',
          blocks: [
            "Voyez un médecin ou une IPS. Pour savoir où aller, appelez Info-Santé au 811 ou parlez à un pharmacien. N'attendez pas si un jeune enfant, une personne âgée ou une personne au système immunitaire affaibli a des boutons, car ils risquent plus de complications.",
            {
              list: [
                "Les gens qui vivent avec vous et vos contacts proches sont traités en même temps que vous, même s'ils ne se grattent pas.",
                'Un contact sans symptômes voit un pharmacien. Un contact qui se gratte ou qui a des boutons voit un médecin ou une IPS.',
                "Les démangeaisons peuvent durer plusieurs semaines après un traitement qui a marché. Si de nouveaux boutons sortent, par contre, rappelez la personne qui vous a soigné.",
              ],
            },
            "La gale n'a rien à voir avec la propreté, rappelle le [CHU Sainte-Justine](https://www.chusj.org/getmedia/08471b5c-5d66-48d1-864c-b82f0f7a507e/depliant_F-4703_la-gale_FR.pdf.aspx?ext=.pdf).",
          ],
        },
        {
          heading: 'Pourquoi un exterminateur ne peut pas traiter la gale',
          blocks: [
            "L'acarien vit dans la peau, et seul un médicament l'atteint. Loin d'une personne, il ne survit généralement pas plus de 3 jours. Le CHU Sainte-Justine écrit qu'il n'est pas nécessaire de mettre de l'insecticide sur les meubles ou dans les pièces. Pour la gale, appelez donc un pharmacien ou le 811.",
            "Le ministère demande plutôt ce ménage :",
            {
              steps: [
                "Rassemblez les vêtements, les draps et les serviettes dont la personne atteinte s'est servie dans les 3 jours avant le traitement et pendant celui-ci.",
                "Lavez-les à l'eau chaude, puis séchez-les au cycle le plus chaud pendant au moins 20 minutes.",
                "Enfermez ce qui ne se lave pas dans un sac de plastique pendant au moins 3 jours.",
                "Passez l'aspirateur et nettoyez les surfaces avec vos produits habituels.",
              ],
            },
          ],
        },
        {
          heading: 'Si les signes pointent vers le lit',
          blocks: [
            "Inspectez les coutures du matelas avec une lampe de poche en suivant notre guide sur les [piqûres de punaises de lit](guide/bed-bug-bites). Si vous trouvez un insecte, gardez-le dans un pot fermé et [envoyez-nous une photo](whatsapp). Une photo des boutons ne nous permet pas de trancher.",
            "Ne vaporisez rien avant de savoir. Si ce sont des [punaises de lit](pest/bed-bugs), l'inspection est gratuite et le traitement d'un logement commence à 150 $, taxes incluses. Si le lit est propre et que le médecin écarte la gale, un nid d'oiseaux près de la fenêtre peut aussi être en cause. Voyez notre page sur les [acariens d'oiseaux](pest/bird-mites).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que mon chien ou mon chat peut me donner la gale?',
          answer: "Pas la gale humaine, selon la [Société canadienne de pédiatrie](https://soinsdenosenfants.cps.ca/handouts/health-conditions-and-treatments/scabies). Si votre animal se gratte ou perd du poil, montrez-le à un vétérinaire. S'il a des grains noirs dans le pelage, vérifiez s'il a des [puces](pest/fleas).",
        },
        {
          question: 'Peut-on attraper la gale en serrant la main?',
          answer: "D'habitude, non. La Société canadienne de pédiatrie dit qu'une poignée de main ou une accolade ne suffit généralement pas. Il existe une forme beaucoup plus contagieuse, la gale croûteuse, qui touche surtout les personnes âgées ou au système immunitaire affaibli.",
        },
        {
          question: "Quand peut-on retourner à l'école ou au travail?",
          answer: "Un enfant peut retourner à l'école le lendemain de l'application de son premier traitement, selon le CHU Sainte-Justine. Avisez la garderie ou l'école. Pour le travail, surtout auprès de malades ou d'aînés, demandez à la personne qui vous soigne.",
        },
        {
          question: 'Les huiles essentielles marchent-elles contre la gale?',
          answer: "Les documents du ministère et du CHU Sainte-Justine n'en parlent pas. Ils demandent un médicament contre l'acarien, en crème ou par la bouche. Tant qu'il n'est pas traité, vous pouvez transmettre la gale. Demandez au pharmacien avant de mettre autre chose sur une peau irritée.",
        },
      ],
    },
    en: {
      title: 'Scabies or bed bugs: how to tell the difference',
      description: 'Itching at night: compare scabies and bed bugs by where the bumps are, how long they took to appear and what traces to look for, and see who to treat.',
      cardText: 'Where the bumps are, when the itch starts and who to call in each case.',
      heading: 'Scabies or bed bugs: how to tell the difference',
      summary: 'Scabies is caused by a mite that lives in the skin. It itches most at night, often between the fingers, on the wrists and around the waist, and it is treated with medicine. Bed bugs hide near the bed and bite uncovered skin. To get rid of them, you treat the home.',
      sections: [
        {
          heading: 'Compare the signs',
          blocks: [
            {
              table: {
                caption: 'Scabies and bed bugs',
                head: ['Clue', 'Scabies', 'Bed bugs'],
                rows: [
                  ['Where the bumps are', 'Between fingers and toes, wrists, elbows, armpits, waist, navel, genitals, buttocks', 'Skin uncovered at night: arms, shoulders, neck, face, legs'],
                  ['What you see', 'Bumps and thin wavy lines a few millimetres long', 'Bumps, often in a group or a line'],
                  ['When it itches', 'Mostly at night, sometimes after a hot bath', 'Mostly early in the morning'],
                  ['Where the pest lives', 'In the skin, too small to see', 'Mattress, box spring and cracks near the bed. The insect is 4 to 7 mm long'],
                  ['What confirms it', 'An exam by a doctor or a specialized nurse practitioner', 'An insect, empty skins or black dots in the mattress seams'],
                  ['What gets treated', 'The person and their close contacts', 'The home'],
                ],
              },
            },
            'In a child of 2 or under, scabies can also affect the scalp, face, palms and soles. On brown or black skin the bumps are harder to see, but you can [feel them](guide/bites-on-dark-skin).',
            'The table helps you decide who to call. It does not replace an exam, since even a doctor sometimes needs a [skin test](https://www.lavalensante.com/fileadmin/internet/cisss_laval/Soins_et_services/Information_pratique/Prevention_et_controle_des_infections/Depliants/DEP_2024-05-03_Gale_VA_62-200-764.pdf) to recognize scabies.',
          ],
        },
        {
          heading: 'The delay is a clue',
          blocks: [
            'The first time, scabies does not itch right away. It generally takes 4 to 6 weeks, according to a [Quebec health ministry sheet](https://publications.msss.gouv.qc.ca/msss/fichiers/guide-garderie/chap7-gale_2026-12.pdf) updated in December 2026 (in French). Someone who has had it before can react by the next day. So people can pass it on for weeks without knowing.',
            'A bed bug bite can take up to 14 days to appear, says [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-what-are-they.html). Think about what has changed in the past two weeks: a trip, used furniture, a guest, a move.',
            'Who is scratching tells you less. With bed bugs, sometimes only one person in the bed has bumps. Scabies spreads through long or repeated skin contact, such as sharing a bed, and the other person may have caught it and feel nothing for weeks.',
          ],
        },
        {
          heading: 'If you think it is scabies',
          blocks: [
            'See a doctor or a specialized nurse practitioner. To find out where to go, call Info-Santé at 811 or talk to a pharmacist. Do not wait if a young child, an older person or someone with a weakened immune system has bumps, because they are at higher risk of complications.',
            {
              list: [
                'The people you live with and your close contacts are treated at the same time as you, even if they are not itching.',
                'A contact with no symptoms sees a pharmacist. A contact who is itching or has bumps sees a doctor or nurse practitioner.',
                'The itch can last several weeks after a treatment that worked. If new bumps appear, though, call back the person who treated you.',
              ],
            },
            "Scabies has nothing to do with cleanliness, says [CHU Sainte-Justine](https://www.chusj.org/getmedia/571018eb-4e85-4301-adae-b4d59b790af6/depliant-F-4703_Scabies_Mai-2022_web.pdf.aspx?ext=.pdf), a children's hospital in Montreal.",
          ],
        },
        {
          heading: 'Why an exterminator cannot treat scabies',
          blocks: [
            'The mite lives in the skin, and only medicine reaches it there. Away from a person, it generally survives no more than 3 days. CHU Sainte-Justine says it is not necessary to use an insecticide on furniture or in the rooms of the house. So for scabies, call a pharmacist or 811.',
            'The ministry asks for this cleaning instead:',
            {
              steps: [
                'Gather the clothes, sheets and towels the person with scabies used in the 3 days before the treatment and while it lasts.',
                'Wash them in hot water, then dry them on the hottest cycle for at least 20 minutes.',
                'Close anything that cannot be washed in a plastic bag for at least 3 days.',
                'Vacuum, and clean surfaces with your usual products.',
              ],
            },
          ],
        },
        {
          heading: 'If the signs point to the bed',
          blocks: [
            'Check the mattress seams with a flashlight, following our guide to [bed bug bites](guide/bed-bug-bites). If you find an insect, keep it in a closed jar and [send us a photo](whatsapp). A photo of the bumps is not enough for us to tell.',
            'Do not spray anything until you know. If it is [bed bugs](pest/bed-bugs), the inspection is free and treatment for an apartment starts at $150, taxes included. If the bed is clean and the doctor rules out scabies, a bird nest near the window is another possible cause. See our page on [bird mites](pest/bird-mites).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can my dog or cat give me scabies?',
          answer: 'Not human scabies, according to the [Canadian Paediatric Society](https://caringforkids.cps.ca/handouts/health-conditions-and-treatments/scabies). If your pet is scratching or losing fur, take it to a vet. If you see black specks in its fur, check for [fleas](pest/fleas).',
        },
        {
          question: 'Can you catch scabies from a handshake?',
          answer: 'Usually not. The Canadian Paediatric Society says that a handshake or a hug usually will not spread it. There is a much more contagious form, crusted scabies, which mostly affects older people and those with a weakened immune system.',
        },
        {
          question: 'When can you go back to school or work?',
          answer: 'A child can go back to school the day after the first treatment is applied, according to CHU Sainte-Justine. Tell the daycare or school. For work, especially with patients or older people, ask the person treating you.',
        },
        {
          question: 'Do essential oils work against scabies?',
          answer: 'The documents from the ministry and CHU Sainte-Justine do not mention them. They call for medicine against the mite, as a cream or by mouth. Until it is treated, you can pass scabies on. Ask a pharmacist before you put anything else on irritated skin.',
        },
      ],
    },
  },
};

export default scabiesOrBedBugs;
