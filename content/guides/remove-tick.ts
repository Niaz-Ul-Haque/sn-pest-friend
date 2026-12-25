import type { Guide } from '../types';

const removeTick: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'ticks',
  related: ['pest/ticks', 'guide/identify-bug-bites', 'guide/pest-calendar', 'pest/fleas', 'guide/small-bugs'],
  sources: [
    { label: "Gouvernement du Québec, retrait d'une tique en cas de piqûre", url: 'https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/retrait-dune-tique-en-cas-de-piqure' },
    { label: 'Gouvernement du Québec, maladie de Lyme', url: 'https://www.quebec.ca/sante/problemes-de-sante/a-z/maladie-de-lyme/a-propos' },
    { label: 'Agence de la santé publique du Canada, façon de retirer une tique', url: 'https://www.canada.ca/fr/sante-publique/services/maladies/tiques-maladies-transmises/facon-retirer-tique.html' },
    { label: 'INESSS, prophylaxie de la maladie de Lyme', url: 'https://www.inesss.qc.ca/thematiques/medicaments/protocoles-medicaux-nationaux-et-ordonnances-associees/maladie-de-lyme-ppe.html' },
    { label: 'Direction de santé publique de Montréal, maladies transmises par les tiques (PDF)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/InfoRLS_2025_06_AAVMaladiesTransmisesParLesTiques.pdf' },
    { label: 'Gouvernement du Québec, maladie de Lyme chez les animaux', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/liste-maladies-animales/maladie-lyme-animaux' },
    { label: 'INSPQ, municipalités à risque pour la maladie de Lyme, juin 2026 (PDF)', url: 'https://www.inspq.qc.ca/sites/default/files/2026-06/Liste_Lyme.pdf' },
  ],
  text: {
    fr: {
      title: 'Comment enlever une tique et quand appeler le 811',
      description: "Une tique sur la peau, ou sur le chien? La méthode du gouvernement du Québec, les gestes à éviter et la limite de 72 heures pour l'antibiotique préventif.",
      cardText: 'La bonne pince, les gestes à éviter et la limite de 72 heures.',
      heading: 'Enlever une tique sur la peau',
      summary: "Saisissez la tique au ras de la peau avec une pince fine et tirez doucement, sans tourner ni presser. Mettez-la dans un contenant fermé, notez la date et l'heure, puis appelez Info-Santé 811 le jour même. S'il vous faut un antibiotique préventif, il se prend dans les 72 heures après le retrait.",
      sections: [
        {
          heading: 'La méthode, étape par étape',
          blocks: [
            "Ce sont les étapes du [gouvernement du Québec](https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/retrait-dune-tique-en-cas-de-piqure). Elles valent pour vous, pour un enfant et pour un animal.",
            {
              steps: [
                "Prenez une pince fine, comme une pince à sourcils, ou un tire-tique. N'y allez pas avec les doigts ou les ongles.",
                "Saisissez la tique le plus près possible de la peau. Ne pressez pas son abdomen, parce que ça augmente le risque de transmission.",
                "Tirez doucement mais fermement, d'un mouvement continu, sans la tourner ni l'écraser. Avec un tire-tique, suivez plutôt le mode d'emploi du fabricant.",
                "Si la tête reste dans la peau, essayez de la sortir avec la pince. Si elle ne vient pas, laissez-la là et laissez guérir.",
                "Lavez la peau à l'eau et au savon, puis vos mains.",
              ],
            },
            "Examinez ensuite le reste du corps, parce qu'il peut y en avoir une autre. Regardez l'aine, le nombril, les aisselles, les oreilles, l'arrière des genoux, le bas du dos et le cuir chevelu.",
          ],
        },
        {
          heading: 'Les trucs qui empirent les choses',
          blocks: [
            "Une allumette, du vernis à ongles, du dissolvant, de la vaseline ou une huile essentielle peuvent pousser la tique à vider son estomac dans la piqûre. L'[Agence de la santé publique du Canada](https://www.canada.ca/fr/sante-publique/services/maladies/tiques-maladies-transmises/facon-retirer-tique.html) avertit que le risque d'infection augmente.",
            "N'attendez pas non plus un rendez-vous pour la faire enlever. Le risque de maladie de Lyme est très faible quand la tique reste accrochée moins de 24 heures, et il monte ensuite, selon [Québec](https://www.quebec.ca/sante/problemes-de-sante/a-z/maladie-de-lyme/a-propos).",
            "Il y a une exception. Si la tique est enfoncée trop profondément, ou si vous n'êtes pas à l'aise de l'enlever, l'Agence conseille de voir un professionnel de la santé dès que possible.",
          ],
        },
        {
          heading: 'Garder la tique et prendre des notes',
          blocks: [
            "Mettez-la dans un contenant fermé, comme un flacon à pilules vide, et rangez-le au réfrigérateur. Le 811 vous posera des questions auxquelles on répond mal de mémoire trois jours plus tard. Écrivez tout de suite :",
            {
              list: [
                "la date et l'heure du retrait;",
                "depuis combien de temps elle était accrochée, d'après vous;",
                "l'endroit du corps;",
                'où vous étiez, par exemple un parc, votre cour ou un chalet en Estrie.',
              ],
            },
            "Prenez-la aussi en photo. Avec [eTick](https://www.etick.ca/fr), un service gratuit, l'envoi prend moins de trois minutes et une personne qualifiée identifie l'espèce. Gardez la tique au moins cinq jours après l'envoi. N'attendez pas sa réponse pour appeler le 811. Si vous hésitez entre une tique et une punaise de lit, [envoyez-nous la photo](whatsapp).",
          ],
        },
        {
          heading: "Le 811 et l'antibiotique préventif",
          blocks: [
            "L'infirmière d'Info-Santé vous dira si vous devez consulter. Vous pouvez aussi aller voir votre pharmacien. L'antibiotique préventif est une seule dose de doxycycline. Avant de le donner, le professionnel de la santé vérifie les critères de l'[INESSS](https://www.inesss.qc.ca/thematiques/medicaments/protocoles-medicaux-nationaux-et-ordonnances-associees/maladie-de-lyme-ppe.html), l'institut québécois qui a rédigé le protocole :",
            {
              list: [
                "vous n'avez aucun symptôme de la maladie de Lyme;",
                'la piqûre a eu lieu dans un secteur visé par le protocole;',
                "la bestiole était bien une tique;",
                'elle est restée accrochée 24 heures ou plus;',
                "vous prendriez le médicament 72 heures ou moins après le retrait.",
              ],
            },
            "Ne faites pas le tri vous-même. Québec recommande d'appeler le 811 après chaque piqûre de tique, et c'est le professionnel de la santé qui décide. Il s'assure aussi que rien, dans votre état de santé, ne vous empêche de prendre ce médicament.",
            "Toute la région de Montréal est classée zone endémique pour la maladie de Lyme depuis 2024, selon sa [direction de santé publique](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/InfoRLS_2025_06_AAVMaladiesTransmisesParLesTiques.pdf). Laval, toute la Montérégie et toute l'Estrie sont aussi sur la [liste de juin 2026 de l'INSPQ](https://www.inspq.qc.ca/sites/default/files/2026-06/Liste_Lyme.pdf). Si vous avez été piqué ailleurs au Québec, cherchez-y la municipalité. La page sur les [tiques](pest/ticks) donne le nombre de cas et les endroits où on les attrape.",
            {
              table: {
                caption: 'Quand appeler',
                head: ['Votre situation', 'Quoi faire'],
                rows: [
                  ['Tique retirée depuis moins de 72 heures', "811 ou pharmacien aujourd'hui"],
                  ['Tique retirée depuis plus de 72 heures', 'Appelez quand même le 811 et surveillez votre peau'],
                  ['Vous ignorez combien de temps elle est restée accrochée', 'Appelez quand même et dites-le'],
                  ["Rougeur de 5 cm ou plus, qui s'étend ou qui dure plus de 48 heures", "Tracez le contour au stylo, prenez une photo et appelez le 811 ou un médecin"],
                  ['Fièvre, fatigue, courbatures ou autre symptôme dans les jours, les semaines ou les mois suivants', '811 ou médecin. Apportez la tique'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Une tique sur le chien ou le chat',
          blocks: [
            "Prenez la même pince et suivez les mêmes étapes. Brossez l'animal dans les deux heures qui suivent la promenade et cherchez autour des yeux et des oreilles, sous le collier, entre les orteils et aux aisselles.",
            "Seulement 5 à 10 % des chiens infectés montrent des signes, de deux à cinq mois après la piqûre, selon le [gouvernement du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/liste-maladies-animales/maladie-lyme-animaux). Une boiterie qui change de patte, de la fièvre ou une perte d'appétit justifient un appel au vétérinaire. Notez la date de la piqûre, parce que le vétérinaire en aura besoin si ces signes apparaissent à l'automne.",
            "Votre chien ne peut pas vous donner la maladie. Vous avez toutefois marché au même endroit que lui, alors examinez-vous aussi. Pour la prévention, un même rendez-vous chez le vétérinaire peut servir pour les tiques et pour les [puces](pest/fleas). Notre [calendrier](guide/pest-calendar) situe les premières tiques en avril, alors allez-y avant.",
          ],
        },
      ],
      faqs: [
        {
          question: "J'ai déjà retiré la tique avec mes doigts. Que faire?",
          answer: "Lavez la peau et vos mains, gardez la tique si vous l'avez encore et appelez le 811 comme pour n'importe quelle piqûre. Mentionnez que vous l'avez peut-être pressée.",
        },
        {
          question: 'La tique était grise et gonflée. Est-ce plus inquiétant?',
          answer: "Elle s'était nourrie, et une tique remplie de sang peut tripler de volume. Elle était donc probablement accrochée depuis un bon moment, et c'est cette durée qui compte pour le risque. Dites-le au 811.",
        },
        {
          question: 'Pendant combien de temps faut-il surveiller la peau?',
          answer: "Les premiers symptômes de la maladie de Lyme apparaissent généralement de 3 à 30 jours après la piqûre. Regardez l'endroit régulièrement pendant ce mois-là, parce que la rougeur fait rarement mal. D'autres symptômes peuvent arriver des semaines ou des mois plus tard. Appelez alors le 811, même si vous n'avez jamais vu de rougeur. Pour une marque dont vous ignorez l'origine, voyez le guide des [piqûres d'insectes](guide/identify-bug-bites).",
        },
        {
          question: 'Comment se débarrasser de la tique ensuite?',
          answer: "Ne l'écrasez pas entre vos doigts. L'Agence de la santé publique du Canada suggère de la noyer dans l'alcool à friction ou de la congeler plusieurs jours, puis de la jeter aux ordures.",
        },
      ],
    },
    en: {
      title: 'How to remove a tick, and when to call 811',
      description: "A tick on your skin, or on the dog? Quebec's official method, the home tricks to avoid, and the 72-hour limit for the preventive antibiotic.",
      cardText: 'The right tweezers, the tricks to avoid and the 72-hour limit.',
      heading: 'Removing a tick from your skin',
      summary: 'Grip the tick right against the skin with fine tweezers and pull gently, without twisting or squeezing. Put it in a closed container, write down the date and time, and call Info-Santé 811 the same day. If you need a preventive antibiotic, it has to be taken within 72 hours of the removal.',
      sections: [
        {
          heading: 'The method, step by step',
          blocks: [
            'These steps come from the [Quebec government](https://www.quebec.ca/en/health/advice-and-prevention/health-and-environment/removing-a-tick-after-a-bite). They work the same way on you, on a child and on a pet.',
            {
              steps: [
                'Get fine tweezers, such as eyebrow tweezers, or a tick remover. Do not use your fingers or nails.',
                'Grip the tick as close to the skin as you can. Do not press on its abdomen, because that raises the risk of transmission.',
                "Pull gently but firmly, in one continuous motion, without twisting or crushing it. With a tick remover, follow the manufacturer's directions instead.",
                'If the head stays in the skin, try to take it out with the tweezers. If it will not come, leave it and let the skin heal.',
                'Wash the skin with soap and water, then your hands.',
              ],
            },
            'Check the rest of the body afterward, since there may be another one. Look at the groin, navel, armpits, ears, backs of the knees, lower back and scalp.',
          ],
        },
        {
          heading: 'Tricks that make things worse',
          blocks: [
            'A lit match, nail polish, polish remover, petroleum jelly or an essential oil can make the tick empty its stomach into the bite. The [Public Health Agency of Canada](https://www.canada.ca/en/public-health/services/diseases/ticks-tick-borne-diseases/remove-tick.html) warns that this raises the risk of infection.',
            'Do not wait for an appointment to have it taken out, either. The risk of Lyme disease is very low when a tick is attached for less than 24 hours and goes up after that, according to [Quebec](https://www.quebec.ca/en/health/health-issues/a-z/lyme-disease/about).',
            'There is one exception. If the tick is buried too deep, or you are not comfortable removing it, the Agency says to see a health care provider as soon as possible.',
          ],
        },
        {
          heading: 'Keep the tick and take notes',
          blocks: [
            'Put it in a closed container, such as an empty pill bottle, and keep that in the fridge. The 811 nurse will ask questions that are hard to answer from memory three days later. Write down right away:',
            {
              list: [
                'the date and time you removed it',
                'how long you think it was attached',
                'where on the body it was',
                'where you had been, such as a park, your yard or a cottage in the Eastern Townships',
              ],
            },
            'Take a photo too. With [eTick](https://www.etick.ca/), a free service, sending one takes less than three minutes and a trained person identifies the species. Keep the tick for at least five days after you send the photo. Do not wait for the answer before you call 811. If you are torn between a tick and a bed bug, [send us the photo](whatsapp).',
          ],
        },
        {
          heading: 'Calling 811, and the preventive antibiotic',
          blocks: [
            'The Info-Santé nurse will tell you whether to see someone. You can also go to your pharmacist. The preventive antibiotic is a single dose of doxycycline. Before giving it, the health professional checks the criteria set by [INESSS](https://www.inesss.qc.ca/en/themes/medicaments/medical-protocols-and-related-prescriptions/lyme-disease-pep.html), the Quebec institute that wrote the protocol:',
            {
              list: [
                'you have no symptoms of Lyme disease',
                'the bite happened in an area the protocol covers',
                'it really was a tick',
                'it was attached for 24 hours or more',
                'you would take the drug no more than 72 hours after the removal',
              ],
            },
            'Do not rule yourself out. Quebec recommends calling 811 after every tick bite, and the health professional decides. They also make sure that nothing in your health prevents you from taking this drug.',
            'All of Montreal has been classed as an endemic zone for Lyme disease since 2024, according to its [public health department](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/InfoRLS_2025_06_AAVMaladiesTransmisesParLesTiques.pdf) (in French). Laval, all of Montérégie and all of Estrie are also on the [June 2026 list](https://www.inspq.qc.ca/sites/default/files/2026-06/Liste_Lyme.pdf) from the INSPQ, Quebec\'s public health institute (in French). If you were bitten elsewhere in Quebec, look up the municipality there. Our page on [ticks](pest/ticks) gives the case numbers and the places where people pick them up.',
            {
              table: {
                caption: 'When to call',
                head: ['Your situation', 'What to do'],
                rows: [
                  ['Tick removed less than 72 hours ago', '811 or a pharmacist today'],
                  ['Tick removed more than 72 hours ago', 'Call 811 anyway and watch your skin'],
                  ['You have no idea how long it was attached', 'Call anyway and say so'],
                  ['Redness of 5 cm or more, spreading, or lasting over 48 hours', 'Trace the edge in pen, take a photo and call 811 or a doctor'],
                  ['Fever, fatigue, aches or another symptom in the following days, weeks or months', '811 or a doctor. Bring the tick'],
                ],
              },
            },
          ],
        },
        {
          heading: 'A tick on the dog or cat',
          blocks: [
            'Use the same tweezers and follow the same steps. Brush the animal within two hours of the walk and look around the eyes and ears, under the collar, between the toes and in the armpits.',
            "Only 5% to 10% of infected dogs show signs, two to five months after the bite, says the [Quebec government](https://www.quebec.ca/en/agriculture-environment-and-natural-resources/animal-health/animal-diseases/list-animal-diseases/lyme-disease). A limp that moves from leg to leg, a fever or a lost appetite is a reason to call the vet. Write down the date of the bite, because the vet will need it if these signs show up in the fall.",
            'Your dog cannot give you the disease. You did walk through the same grass, though, so check yourself as well. For prevention, one vet appointment can cover both ticks and [fleas](pest/fleas). Our [calendar](guide/pest-calendar) puts the first ticks in April, so go before then.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I already pulled the tick off with my fingers. What now?',
          answer: 'Wash the skin and your hands, keep the tick if you still have it, and call 811 as you would for any tick bite. Mention that you may have squeezed it.',
        },
        {
          question: 'The tick was grey and swollen. Is that worse?',
          answer: 'It had been feeding, and a tick full of blood can triple in volume. So it had probably been attached for a good while, and that length of time is what the risk depends on. Tell the 811 nurse.',
        },
        {
          question: 'How long should I keep an eye on the skin?',
          answer: 'The first symptoms of Lyme disease usually show up 3 to 30 days after the bite. Look at the spot regularly for that month, because the redness is rarely painful. Other symptoms can appear weeks or months later. Call 811 if they do, even if you never saw any redness. For a mark you cannot explain, see our guide to [bug bites](guide/identify-bug-bites).',
        },
        {
          question: 'How do I dispose of the tick afterward?',
          answer: 'Do not crush it between your fingers. The Public Health Agency of Canada suggests drowning it in rubbing alcohol or freezing it for several days, then putting it in the garbage.',
        },
      ],
    },
  },
};

export default removeTick;
