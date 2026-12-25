import type { Guide } from '../types';

const reportRats: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'rats',
  related: ['pest/rats', 'guide/get-rid-of-rats', 'guide/keep-rats-away', 'guide/who-pays-exterminator', 'quote'],
  sources: [
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
    { label: 'Ville de Montréal, demander une inspection dans un logement', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement' },
    { label: 'Ville de Montréal, porter plainte contre un établissement alimentaire', url: 'https://montreal.ca/porter-plainte-contre-un-etablissement-alimentaire' },
    { label: "Ville de Montréal, réparation d'un branchement d'égout", url: 'https://montreal.ca/demarches/demander-la-reparation-dun-branchement-degout' },
    { label: 'Tribunal administratif du logement, insalubrité', url: 'https://www.tal.gouv.qc.ca/fr/le-logement/insalubrite' },
    { label: 'Données ouvertes de Montréal, demandes au 311', url: 'https://donnees.montreal.ca/dataset/requete-311' },
  ],
  text: {
    fr: {
      title: 'Rats à Montréal : appeler le 311 ou le propriétaire?',
      description: 'Rats dans la ruelle, dans un logement loué, chez vous ou au restaurant : qui appeler dans chaque cas, avec un avis à copier pour votre propriétaire.',
      cardText: 'Ruelle, logement loué, maison ou restaurant : qui appeler, avec un avis à copier.',
      heading: 'Rats à Montréal : à qui les signaler?',
      summary: "Pour un rat dans une rue, une ruelle ou un parc, appelez le 311. Si vous êtes locataire, écrivez au propriétaire, car c'est lui qui doit faire venir un exterminateur. Si la maison est à vous, l'exterminateur et la réparation de l'égout sont à votre charge.",
      sections: [
        {
          heading: "Qui appeler selon l'endroit",
          blocks: [
            {
              table: {
                caption: 'Rats à Montréal, qui appeler',
                head: ['Où sont les rats', 'Qui appeler', 'À savoir'],
                rows: [
                  ['Rue, ruelle ou parc', 'Le 311', "La Ville demande d'appeler immédiatement"],
                  ['Logement loué', 'Le propriétaire, par écrit', "Le 311 vient ensuite, s'il n'agit pas"],
                  ['Maison qui vous appartient', 'Un exterminateur', "Faites aussi vérifier le branchement d'égout"],
                  ["Cour d'un voisin", 'Le voisin, puis le 311', 'Le 311 prend les signalements de terrains malpropres'],
                  ["À l'intérieur d'un restaurant ou d'une épicerie", 'Inspection des aliments, 514 280-4300', 'On peut aussi [porter plainte en ligne](https://montreal.ca/porter-plainte-contre-un-etablissement-alimentaire)'],
                  ['Derrière un restaurant', 'Le 311', 'Même numéro pour les déchets et les odeurs'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Faire une demande au 311',
          blocks: [
            {
              steps: [
                "Notez l'adresse la plus proche et le côté de la ruelle.",
                "Écrivez ce que vous avez vu et à quelle heure : un rat, un terrier, des sacs éventrés.",
                "Appelez le 311. Le service répond de 8 h 30 à 20 h 30 en semaine, et de 9 h à 17 h la fin de semaine et les jours fériés. De l'extérieur de Montréal, composez le 514 872-0311.",
                'Demandez le numéro de votre requête et gardez-le.',
                'Si les rats sont toujours là, rappelez avec ce numéro.',
              ],
            },
            "Chaque arrondissement [gère ses propres rats](https://globalnews.ca/news/11317813/rat-complaints-montreal-demand-action), alors la réponse peut varier d'un quartier à l'autre. Ne mettez pas de poison dans un terrier en attendant. Même un exterminateur a besoin d'un permis annuel de la Ville pour en poser dehors.",
          ],
        },
        {
          heading: 'Locataire : écrivez au propriétaire',
          blocks: [
            "La Ville [dit aux locataires](https://montreal.ca/demander-une-inspection-dans-un-logement) de ne pas régler le problème eux-mêmes. Il faut un avis écrit, et la façon de l'envoyer dépend de votre arrondissement.",
            {
              table: {
                caption: "Envoyer l'avis au propriétaire",
                head: ['Arrondissement', "Mode d'envoi", 'Délai à lui donner'],
                rows: [
                  ['LaSalle, Lachine, Anjou, Outremont, Plateau-Mont-Royal, Sud-Ouest', 'Courrier recommandé', '10 jours ouvrables'],
                  ['Verdun, Ville-Marie, Montréal-Nord, Côte-des-Neiges et Notre-Dame-de-Grâce', 'Texto, courriel, en main propre, courrier recommandé ou huissier', '10 jours ouvrables'],
                  ['Rosemont, Ahuntsic-Cartierville', 'Les mêmes choix que ci-dessus', 'Dans les meilleurs délais'],
                ],
              },
            },
            "Pour les autres, choisissez votre arrondissement en haut de la page de la Ville. Si vous remettez l'avis en main propre, demandez une signature ou amenez un témoin.",
            "Texte à copier : « Bonjour. Depuis le (date), il y a des rats dans mon logement, au (adresse). J'ai trouvé (crottes, bruits, rat vu) dans (pièce). Je vous demande de faire venir un exterminateur et de faire boucher les accès d'ici 10 jours ouvrables, soit avant le (date). Je suis disponible (jours et heures). (Nom et téléphone) »",
          ],
        },
        {
          heading: 'Si le propriétaire ne fait rien',
          blocks: [
            {
              steps: [
                "Rassemblez une copie de l'avis, le reçu de Postes Canada et vos photos.",
                "Après le délai, appelez le 311 et demandez une inspection du logement. L'équipe de la Ville décide si elle intervient.",
                "Ouvrez un dossier au Tribunal administratif du logement, en même temps ou après. Sans preuve de l'avis écrit, votre cause pourrait être rejetée.",
              ],
            },
            "Le tribunal a déjà jugé des cas de rats. En juillet 2019, il a [mis fin à un bail](https://www.tal.gouv.qc.ca/fr/resumes-decisions-etat-logement) et réduit le loyer de 150 $ par mois. Les souris et les rats étaient là depuis dix mois, et l'exterminateur n'était venu que trois fois.",
            "Si vous avez besoin d'aide pour écrire la lettre, appelez le 211. Pour savoir quand un locataire doit payer, lisez [qui paie l'exterminateur](guide/who-pays-exterminator).",
          ],
        },
        {
          heading: "Propriétaire : le branchement d'égout est à vous",
          blocks: [
            "La Ville relie les rats trouvés dans une maison ou un commerce à l'égout qui part du bâtiment. Vous êtes [responsable de ce branchement](https://montreal.ca/demarches/demander-la-reparation-dun-branchement-degout) jusqu'à la conduite municipale, sous la rue.",
            "Faites passer une caméra par une entreprise de plomberie membre de la CMMTQ, avec une licence RBQ. Gardez la vidéo et le rapport. Si le tuyau est brisé sous le terrain public, l'arrondissement peut faire les travaux, à certaines conditions, et il vous demandera ces documents. Ces travaux se font en général de mai à novembre, sauf en cas d'urgence.",
            "D'ici là, [attrapez les rats déjà à l'intérieur](guide/get-rid-of-rats). On peut aussi venir voir : l'[inspection est gratuite](quote) et la page [extermination de rats](pest/rats) explique le traitement.",
          ],
        },
        {
          heading: 'Quand les gens appellent le plus',
          blocks: [
            "On a compté les demandes au 311 pour des rats à l'extérieur dans les [données ouvertes](https://donnees.montreal.ca/dataset/requete-311) de la Ville. Il y en a eu 1 036 en 2024 et 934 en 2025, sans les plaintes, les commentaires et les demandes d'information. Elles sont plus nombreuses de mai à septembre et au plus bas de décembre à février. Le détail par mois et par arrondissement est dans [les rats à Montréal en chiffres](guide/rats-in-numbers).",
            "Une rue avec peu de demandes peut quand même avoir des rats, si personne n'a appelé.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Mon voisin attire des rats, quoi faire?',
          answer: "Parlez-lui d'abord, il ne le sait peut-être pas. Si des déchets traînent sur son terrain, appelez le 311. À Montréal, un terrain privé [doit être entretenu](https://montreal.ca/demarches/connaitre-les-normes-dentretien-des-terrains-prives), même vacant, et il est interdit d'y entreposer des ordures.",
        },
        {
          question: 'Qui ramasse un rat mort dans la ruelle?',
          answer: "Pour un animal mort dans l'espace public, la Ville recommande de garder ses distances et d'[appeler Proanima](https://montreal.ca/signaler-un-animal-mort) au 514 379-2525. Sur votre terrain, mettez des gants, placez-le dans un sac de plastique fermé et jetez-le aux ordures. Au Québec, il est interdit d'enterrer un animal dans sa cour.",
        },
        {
          question: 'Et si je vis à Laval ou à Longueuil?',
          answer: "Commencez aussi par un avis écrit au propriétaire. À Laval, appelez ensuite le 311 ou le 450 978-8000. À Longueuil, donnez-lui 10 jours, puis appelez le 311 pour qu'un inspecteur visite le logement.",
        },
        {
          question: 'Combien y a-t-il de rats à Montréal?',
          answer: "On n'a trouvé aucun décompte officiel. La Ville publie le nombre de demandes reçues au 311, ce qui compte des appels et ne dit rien du nombre de rats. Méfiez-vous des chiffres en millions présentés sans source.",
        },
      ],
    },
    en: {
      title: 'Rats in Montreal: call 311 or your landlord?',
      description: 'Rats in the alley, in a rental, in your own house or at a restaurant: who to call in each case, plus a notice you can copy and send to your landlord.',
      cardText: 'Alley, rental, your own house or a restaurant: who to call, with a notice to copy.',
      heading: 'Who do I call about rats in Montreal?',
      summary: 'For a rat in a street, alley or park, call 311. If you rent, write to your landlord, who has to bring in an exterminator. If you own the house, the exterminator and any sewer repair are your responsibility.',
      sections: [
        {
          heading: 'Who to call, by location',
          blocks: [
            {
              table: {
                caption: 'Rats in Montreal, who to call',
                head: ['Where the rats are', 'Who to call', 'Good to know'],
                rows: [
                  ['Street, alley or park', '311', 'The City asks you to call immediately'],
                  ['Rented home', 'The landlord, in writing', '311 comes next if nothing happens'],
                  ['House you own', 'An exterminator', 'Have the sewer connection checked too'],
                  ["A neighbour's yard", 'The neighbour, then 311', '311 takes reports of unsanitary lots'],
                  ['Inside a restaurant or grocery store', 'Food inspection, 514 280-4300', 'You can also [file a complaint online](https://montreal.ca/en/file-complaint-against-food-facility)'],
                  ['Behind a restaurant', '311', 'Same number for garbage and odours'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Making a 311 request',
          blocks: [
            {
              steps: [
                'Note the nearest address and which side of the alley it was.',
                'Write down what you saw and when: a rat, a burrow, torn garbage bags.',
                'Call 311. They answer from 8:30 a.m. to 8:30 p.m. on weekdays, and from 9 a.m. to 5 p.m. on weekends and holidays. From outside Montreal, dial 514 872-0311.',
                'Ask for a request number and keep it.',
                'If the rats are still there, call back with that number.',
              ],
            },
            'Each borough [handles its own rats](https://globalnews.ca/news/11317813/rat-complaints-montreal-demand-action), so the response can differ from one area to the next. Do not put poison in a burrow while you wait. Even an exterminator needs a yearly City permit to use it outdoors.',
          ],
        },
        {
          heading: 'If you rent, write to your landlord',
          blocks: [
            'The City [tells tenants](https://montreal.ca/en/request-dwelling-inspection) not to deal with the problem themselves. You need a written notice, and how to send it depends on your borough.',
            {
              table: {
                caption: 'Sending the notice to your landlord',
                head: ['Borough', 'How to send it', 'Time to give them'],
                rows: [
                  ['LaSalle, Lachine, Anjou, Outremont, Plateau-Mont-Royal, Sud-Ouest', 'Registered mail', '10 working days'],
                  ['Verdun, Ville-Marie, Montréal-Nord, Côte-des-Neiges and Notre-Dame-de-Grâce', 'Text, email, by hand, registered mail or bailiff', '10 working days'],
                  ['Rosemont, Ahuntsic-Cartierville', 'Same choices as above', 'As soon as possible'],
                ],
              },
            },
            'For any other borough, choose yours at the top of the City page. If you hand the notice over in person, get a signature or bring a witness.',
            'Text to copy: "Hello. Since (date), there have been rats in my home at (address). I found (droppings, noises, a live rat) in (room). Please bring in an exterminator and have the entry points sealed within 10 working days, by (date). I am available (days and times). (Name and phone number)"',
          ],
        },
        {
          heading: 'If the landlord does nothing',
          blocks: [
            {
              steps: [
                'Gather a copy of the notice, the Canada Post receipt and your photos.',
                'Once the deadline passes, call 311 and ask for a dwelling inspection. The City team decides whether to step in.',
                'Open a file with the Tribunal administratif du logement, the rental board, at the same time or afterwards. Without proof of the written notice, your case could be rejected.',
              ],
            },
            'The tribunal has ruled on rats before. In July 2019 it [ended a lease](https://www.tal.gouv.qc.ca/en/summary-decisions-condition-dwelling) and cut the rent by $150 a month. Mice and rats had been there for ten months, and the exterminator had come only three times.',
            'If you need help writing the letter, call 211. To find out when a tenant has to pay, read [who pays the exterminator](guide/who-pays-exterminator).',
          ],
        },
        {
          heading: 'If you own the house, the sewer connection is yours',
          blocks: [
            'The City links rats inside a house or store to the sewer pipe that leaves the building. You are [responsible for that connection](https://montreal.ca/en/how-to/apply-to-have-sewer-connection-repaired) all the way to the municipal sewer under the street.',
            'Have a plumbing company run a camera through it. Choose one that belongs to the CMMTQ, the plumbers\' corporation, and holds a licence from the RBQ, Quebec\'s building authority. Keep the video and the report. If the pipe is broken under public land, the borough may do the work, with conditions, and will ask you for both. That work usually happens from May to November, except in an emergency.',
            'Until then, [trap the rats that are inside](guide/get-rid-of-rats). We can also come and look: the [inspection is free](quote), and our [rat extermination](pest/rats) page explains the treatment.',
          ],
        },
        {
          heading: 'When people call the most',
          blocks: [
            "We counted the 311 requests about outdoor rats in the City's [open data](https://donnees.montreal.ca/dataset/requete-311). There were 1,036 in 2024 and 934 in 2025, leaving out complaints, comments and requests for information. They are highest from May to September and lowest from December to February. The breakdown by month and borough is in [rats in Montreal in numbers](guide/rats-in-numbers).",
            'A street with few requests can still have rats if nobody called.',
          ],
        },
      ],
      faqs: [
        {
          question: 'My neighbour is attracting rats. What can I do?',
          answer: 'Talk to them first, since they may not know. If garbage is lying around the lot, call 311. In Montreal, private land [has to be maintained](https://montreal.ca/en/how-to/learn-about-maintenance-standards-private-property), even when it is vacant, and storing garbage on it is not allowed.',
        },
        {
          question: 'Who picks up a dead rat in the alley?',
          answer: 'For a dead animal in a public space, the City advises keeping your distance and [calling Proanima](https://montreal.ca/en/report-dead-animal) at 514 379-2525. On your own land, put on gloves, place it in a closed plastic bag and put it in the garbage. Burying an animal in your yard is illegal in Quebec.',
        },
        {
          question: 'What if I live in Laval or Longueuil?',
          answer: 'Start with a written notice to the landlord there too. In Laval, the next call is 311 or 450 978-8000. In Longueuil, allow 10 days, then call 311 so an inspector can visit your home.',
        },
        {
          question: 'How many rats are there in Montreal?',
          answer: 'We found no official count. The City publishes the number of 311 requests it receives, and that counts calls, so it says nothing about the number of rats. Be wary of figures in the millions that come without a source.',
        },
      ],
    },
  },
};

export default reportRats;
