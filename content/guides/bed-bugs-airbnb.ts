import type { Guide } from '../types';

const bedBugsAirbnb: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'bed-bugs',
  related: ['pest/bed-bugs', 'guide/hotel-bed-bugs', 'guide/bed-bug-bites', 'guide/bed-bug-look-alikes', 'guide/prepare-bed-bug-treatment'],
  sources: [
    { label: 'Airbnb, politique de remplacement et de remboursement', url: 'https://fr.airbnb.ca/help/article/2868' },
    { label: 'Airbnb, règles de base pour les hôtes', url: 'https://fr.airbnb.ca/help/article/2895' },
    { label: "Gouvernement du Québec, procéder à l'extermination de punaises de lit", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit' },
    { label: 'Ville de Montréal, déclarer une extermination de punaises de lit', url: 'https://montreal.ca/demarches/declarer-une-intervention-dextermination-de-punaises-de-lit' },
    { label: 'Gouvernement du Québec, petites créances', url: 'https://www.quebec.ca/justice-et-etat-civil/petites-creances' },
  ],
  text: {
    fr: {
      title: 'Punaises de lit dans un Airbnb : quoi faire sur place',
      description: "Photos à prendre, message à envoyer à l'hôte, délai de 72 heures pour aviser Airbnb, et quoi faire de vos valises pour ne pas ramener de punaises.",
      cardText: "Les photos à prendre, le message à envoyer à l'hôte et quoi faire de vos valises.",
      heading: 'Punaises de lit dans un Airbnb : quoi faire',
      summary: "Prenez des photos, écrivez à l'hôte dans la messagerie d'Airbnb, puis avisez Airbnb dans les 72 heures. Mettez vos affaires dans des sacs fermés avant de changer de logement. Au retour, défaites les valises sur un plancher dur et passez tout à la sécheuse pendant 30 minutes.",
      sections: [
        {
          heading: 'Les photos à prendre avant de déplacer vos affaires',
          blocks: [
            "Des piqûres ne suffisent pas, parce qu'elles peuvent prendre jusqu'à 14 jours à paraître et venir d'ailleurs. Cherchez l'insecte ou ses traces dans les coutures du matelas, sur le sommier et derrière la tête de lit.",
            {
              checklist: [
                "L'insecte de près, avec une pièce de monnaie pour montrer sa taille",
                'Les points noirs, les œufs ou les peaux vides sur le matelas',
                'Une photo plus large, où on reconnaît le lit et la chambre',
                "Une courte vidéo de l'inspection, sans coupure",
                "La date et l'heure de la découverte, notées tout de suite",
                "Vos piqûres, si vous en avez, comme complément",
                "L'insecte lui-même, collé sur du ruban adhésif transparent",
              ],
            },
            "Si vous n'êtes pas certain de ce que c'est, [envoyez-nous la photo](whatsapp) ou comparez avec les [insectes qui ressemblent aux punaises de lit](guide/bed-bug-look-alikes).",
          ],
        },
        {
          heading: "Écrire à l'hôte, puis à Airbnb",
          blocks: [
            "La [politique d'Airbnb](https://fr.airbnb.ca/help/article/2868) demande de signaler un problème dans les 72 heures suivant sa découverte, avec des preuves comme des photos ou des vidéos. La demande doit venir de la personne qui a fait la réservation, et Airbnb veut que vous avisiez l'hôte d'abord, si c'est possible. Passez par la messagerie du site, pour que tout reste écrit au même endroit.",
            "Un logement qui n'est pas propre à l'arrivée ou qui présente un risque pour la santé fait partie des problèmes couverts, et les [règles pour les hôtes](https://fr.airbnb.ca/help/article/2895) nomment les nuisibles parmi ces risques. Airbnb peut vous rembourser en tout ou en partie, ou vous aider à trouver un autre logement. L'hôte peut contester, et un problème causé par le voyageur n'est pas couvert. On a lu cette politique le 25 décembre 2026.",
            {
              letter: "Bonjour [nom de l'hôte],\n\nJe suis dans votre logement du [date] au [date], réservation [numéro].\n\nLe [date] à [heure], j'ai trouvé [des punaises de lit / des traces de punaises de lit] à cet endroit : [coutures du matelas, tête de lit]. Vous trouverez les photos ci-jointes.\n\nPouvez-vous me répondre aujourd'hui et me dire ce que vous proposez : un autre logement ou un remboursement? Je signale aussi le problème à Airbnb.\n\nJe vous suggère de faire inspecter le logement avant l'arrivée d'autres voyageurs.\n\nMerci,\n[votre nom]",
            },
            "Gardez aussi les reçus de ce que vous payez à cause du problème, comme une nuit d'hôtel ou la buanderie.",
          ],
        },
        {
          heading: 'Vos valises, sur place et au retour',
          blocks: [
            {
              steps: [
                'Mettez les valises dans la baignoire ou sur la céramique de la salle de bain.',
                'Enfermez dans des sacs de plastique tout ce qui a touché le lit, le divan ou le tapis.',
                "Faites la même inspection dans le nouveau logement avant d'ouvrir vos bagages.",
                "Au retour, défaites tout sur un plancher dur, dans l'entrée ou la salle de bain.",
                "Passez les vêtements à la sécheuse au plus chaud, au moins 30 minutes, même ceux que vous n'avez pas portés.",
                "Passez l'aspirateur dans les coutures et les poches de la valise, puis la vapeur. Gardez-la dans un sac fermé, loin des chambres.",
              ],
            },
            "Notre guide sur les [punaises de lit à l'hôtel](guide/hotel-bed-bugs) donne les réglages pour chaque objet. Regardez ensuite les coutures de votre matelas une fois par semaine pendant au moins un mois.",
          ],
        },
        {
          heading: "Si vous êtes l'hôte",
          blocks: [
            "Airbnb exige que les logements soient [propres et exempts de risques pour la santé](https://fr.airbnb.ca/help/article/2895) avant l'arrivée. Dès qu'un voyageur signale des punaises :",
            {
              steps: [
                'Répondez-lui le jour même et bloquez les prochaines dates dans le calendrier.',
                "N'appliquez pas d'insecticide vous-même. Laissez la literie sur place jusqu'à l'inspection.",
                "Appelez un exterminateur. À Montréal, il doit déclarer son intervention à la Ville [dans un délai de 5 jours](https://montreal.ca/demarches/declarer-une-intervention-dextermination-de-punaises-de-lit).",
                "Avisez le propriétaire de l'immeuble ou le syndicat de copropriété, pour que les logements voisins soient inspectés.",
                'Écrivez aux derniers voyageurs, et avertissez ceux qui ont déjà réservé.',
                "Gardez le rapport et les dates de visite. Rouvrez le calendrier quand les visites de contrôle ne trouvent plus de punaises. Notre guide dit [comment savoir qu'elles sont parties](guide/bed-bugs-after-treatment).",
              ],
            },
            "Chez nous, l'inspection est gratuite et le traitement d'un appartement coûte à partir de 150 $, taxes incluses. La [liste de préparation](guide/prepare-bed-bug-treatment) dit quoi faire avant la visite.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Et si Airbnb refuse de me rembourser?',
          answer: "Sa politique ne vous enlève pas le droit d'aller devant un tribunal. Au Québec, la [Division des petites créances](https://www.quebec.ca/justice-et-etat-civil/petites-creances) entend les causes de 15 000 $ ou moins. Vos photos, vos messages et vos reçus serviront de preuves. On ne peut pas prédire le résultat.",
        },
        {
          question: 'Peut-on rester si le séjour finit demain?',
          answer: "C'est votre choix, mais Airbnb tient compte du fait que vous partez ou non pour fixer le remboursement. Si vous restez, gardez les valises fermées dans la salle de bain et mettez les vêtements portés dans un sac de plastique fermé. Signalez quand même le problème le jour même, parce que le délai de 72 heures court déjà.",
        },
        {
          question: "J'ai des piqûres, mais je ne trouve rien. Est-ce que je le signale?",
          answer: "Écrivez à l'hôte pour lui demander une inspection, sans affirmer que ce sont des punaises. D'autres insectes piquent aussi, et la marque seule ne permet pas de trancher. Notre guide sur les [piqûres de punaises de lit](guide/bed-bug-bites) montre où chercher.",
        },
        {
          question: 'Combien de temps le logement doit-il rester vide après un traitement?',
          answer: "Au moins 6 heures, selon le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit). C'est 12 heures pour les enfants et les personnes allergiques ou qui ont un problème respiratoire, et 24 heures pour les bébés, les enfants qui ne marchent pas encore et les femmes enceintes. Le technicien peut demander plus. Ce délai concerne le produit, et des punaises peuvent encore être là après.",
        },
      ],
    },
    en: {
      title: 'Bed bugs in an Airbnb: what to do while you are there',
      description: 'Which photos to take, a message to send the host, the 72-hour limit for telling Airbnb, and how to handle your luggage so no bed bugs come home.',
      cardText: 'Which photos to take, what to write to the host and how to handle your luggage.',
      heading: 'Bed bugs in an Airbnb: what to do',
      summary: 'Take photos, write to the host through Airbnb messages, then tell Airbnb within 72 hours. Seal your things in bags before you move to another place. Back home, unpack on a hard floor and run everything through the dryer for 30 minutes.',
      sections: [
        {
          heading: 'Photos to take before you move your things',
          blocks: [
            'Bites are not enough, because they can take up to 14 days to show and may come from somewhere else. Look for the insect or its traces in the mattress seams, on the box spring and behind the headboard.',
            {
              checklist: [
                'The insect up close, next to a coin to show its size',
                'Black dots, eggs or empty skins on the mattress',
                'A wider shot where you can recognize the bed and the room',
                'A short video of your inspection, with no cuts',
                'The date and time you found them, written down right away',
                'Your bites, if you have any, as extra support',
                'The insect itself, stuck to a piece of clear tape',
              ],
            },
            'If you are not sure what it is, [send us the photo](whatsapp) or compare it with [bugs that look like bed bugs](guide/bed-bug-look-alikes).',
          ],
        },
        {
          heading: 'Write to the host, then to Airbnb',
          blocks: [
            "[Airbnb's policy](https://www.airbnb.ca/help/article/2868) says to report a problem within 72 hours of discovering it, with evidence such as photos or videos. The request has to come from the person who made the booking, and Airbnb wants you to tell the host first, whenever that is feasible. Use the messages on the site, so that everything stays in writing in one place.",
            'A place that is not reasonably clean at check-in, or that has a health hazard, is among the problems covered, and the [rules for hosts](https://www.airbnb.ca/help/article/2895) name pests as one of those hazards. Airbnb can refund all or part of your stay, or help you find another place. The host can dispute it, and problems caused by the guest are not covered. We read this policy on December 25, 2026.',
            {
              letter: 'Hello [host name],\n\nI am staying at your place from [date] to [date], reservation [number].\n\nOn [date] at [time], I found [bed bugs / signs of bed bugs] here: [mattress seams, headboard]. Photos are attached.\n\nCould you reply today and tell me what you can offer: another place or a refund? I am also reporting the problem to Airbnb.\n\nI suggest having the place inspected before other guests arrive.\n\nThank you,\n[your name]',
            },
            'Keep the receipts for anything you pay because of the problem too, such as a night in a hotel or the laundromat.',
          ],
        },
        {
          heading: 'Your luggage, there and back home',
          blocks: [
            {
              steps: [
                'Put your suitcases in the bathtub or on the bathroom tiles.',
                'Seal everything that touched the bed, couch or carpet in plastic bags.',
                'Do the same check in the new place before you open your luggage.',
                'Back home, unpack on a hard floor in the entrance or the bathroom.',
                'Run your clothes through the dryer on the hottest cycle for at least 30 minutes, including the ones you did not wear.',
                'Vacuum the seams and pockets of the suitcase, then steam them. Keep it in a sealed bag, away from the bedrooms.',
              ],
            },
            'Our guide to [bed bugs in hotels](guide/hotel-bed-bugs) lists the settings for each item. After that, look at your mattress seams once a week for at least a month.',
          ],
        },
        {
          heading: 'If you are the host',
          blocks: [
            'Airbnb requires listings to be [clean and free of health hazards](https://www.airbnb.ca/help/article/2895) before check-in. As soon as a guest reports bed bugs:',
            {
              steps: [
                'Answer the same day and block the next dates in your calendar.',
                'Do not apply insecticide yourself. Leave the bedding where it is until the inspection.',
                'Call an exterminator. In Montreal, they have to declare the job to the City [within 5 days](https://montreal.ca/en/declare-bedbug-extermination-work).',
                'Tell the building owner or the condo board, so that the units next door get inspected.',
                'Write to your most recent guests, and warn the ones who have already booked.',
                'Keep the report and the visit dates. Reopen the calendar when the follow-up visits no longer find any bed bugs. Our guide explains [how to tell they are gone](guide/bed-bugs-after-treatment).',
              ],
            },
            'Our inspection is free, and treating an apartment starts at $150, taxes included. The [preparation checklist](guide/prepare-bed-bug-treatment) says what to do before we come.',
          ],
        },
      ],
      faqs: [
        {
          question: 'What if Airbnb refuses to refund me?',
          answer: "Its policy does not take away your right to go to court. In Quebec, the [Small Claims Division](https://www.quebec.ca/en/justice-and-civil-status/small-claims) hears cases of $15,000 or less. Your photos, messages and receipts will be your evidence. We cannot predict the outcome.",
        },
        {
          question: 'Can I stay if I leave tomorrow anyway?',
          answer: 'That is up to you, but Airbnb looks at whether you left when it sets the refund. If you stay, keep your suitcases closed in the bathroom and put worn clothes in a sealed plastic bag. Report the problem the same day anyway, because the 72 hours have already started.',
        },
        {
          question: 'I have bites but I cannot find anything. Should I report it?',
          answer: 'Write to the host and ask for an inspection, without claiming that it is bed bugs. Other insects bite too, and a mark alone cannot settle it. Our guide to [bed bug bites](guide/bed-bug-bites) shows where to look.',
        },
        {
          question: 'How long does the place have to stay empty after a treatment?',
          answer: 'At least 6 hours, according to the [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/exterminating-bed-bugs). It is 12 hours for children and for people with allergies or breathing problems, and 24 hours for babies, children who are not walking yet and pregnant women. The technician may ask for more. That delay is about the product, and there may still be bed bugs afterwards.',
        },
      ],
    },
  },
};

export default bedBugsAirbnb;
