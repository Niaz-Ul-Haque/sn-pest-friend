import type { Guide } from '../types';

const prepareBedBugTreatment: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'bed-bugs',
  imageAlt: {
    fr: "Gros plan d'une punaise de lit accrochée à la peau pendant qu'elle se nourrit",
    en: 'Close-up of a bed bug holding on to skin while it feeds',
  },
  related: ['pest/bed-bugs', 'guide/get-rid-of-bed-bugs', 'guide/bed-bug-eggs', 'guide/who-pays-exterminator', 'prices'],
  sources: [
    { label: "Gouvernement du Québec, procéder à l'extermination de punaises de lit", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit' },
    { label: 'Gouvernement du Québec, recourir à une entreprise de gestion parasitaire', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire' },
    { label: 'Direction régionale de santé publique de Montréal, guide sur les punaises de lit (2025)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
    { label: 'US Environmental Protection Agency, preparing for treatment against bed bugs', url: 'https://www.epa.gov/bedbugs/preparing-treatment-against-bed-bugs' },
    { label: 'Health Canada, bedbugs: how do I get rid of them?', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-get-rid-them.html' },
    { label: 'University of Kentucky Entomology, bed bugs', url: 'https://entomology.mgcafe.uky.edu/ef636' },
  ],
  text: {
    fr: {
      title: 'Préparation au traitement des punaises de lit : la liste',
      description: "Liste à cocher, pièce par pièce, avant un traitement de punaises de lit : sécheuse, sacs, meubles, animaux, et combien d'heures rester à l'extérieur.",
      heading: 'Comment préparer son logement pour un traitement de punaises de lit',
      cardText: "La liste à cocher, pièce par pièce, et les heures à passer à l'extérieur.",
      summary: "Videz les tiroirs et les garde-robes des pièces touchées, passez le linge 30 minutes à la sécheuse au plus chaud, scellez-le dans des sacs et éloignez les meubles des murs. Pendant l'application, tout le monde sort, animaux compris, pour au moins 6 heures. Si votre exterminateur vous a remis des consignes, suivez les siennes d'abord.",
      sections: [
        {
          heading: 'Avant de commencer',
          blocks: [
            "Demandez quel traitement est prévu. Pour un traitement à la chaleur, on doit souvent sortir les aérosols, les médicaments et les plantes, et le linge peut rester sur place. La liste ci-dessous sert pour un traitement avec un pesticide.",
            'Il vous faut :',
            {
              list: [
                'des sacs de plastique épais, transparents si possible',
                'du gros ruban adhésif et un marqueur',
                'une housse antipunaises pour chaque matelas et chaque sommier',
                'un intercepteur par patte de lit',
                'un aspirateur et des sacs de rechange',
              ],
            },
            "Ne sortez rien d'une pièce infestée sans l'avoir mis dans un sac fermé, même pour traverser le corridor. Sinon, vous risquez d'amener des punaises dans une pièce qui n'en avait pas.",
          ],
        },
        {
          heading: 'Le linge, à commencer plusieurs jours avant',
          blocks: [
            {
              steps: [
                'Dans la pièce infestée, mettez en sac les draps, les couvertures, les vêtements, les rideaux et les carpettes.',
                "Videz le sac directement dans la sécheuse. Fermez le sac vide et jetez-le dans une poubelle à l'extérieur.",
                "Séchez au cycle le plus chaud pendant au moins 30 minutes. Lavez d'abord seulement ce qui est sale.",
                'Mettez le linge chaud dans un sac neuf, fermez-le et écrivez « traité » dessus.',
                "Rangez les sacs traités hors de la pièce infestée jusqu'à la fin du traitement.",
              ],
            },
            "Si vous utilisez la buanderie de l'immeuble, transportez tout dans des sacs fermés. Sortez le linge de la sécheuse directement dans un sac neuf et pliez-le chez vous. Pour les livres, les souliers délicats et ce qui ne va pas à la sécheuse, voyez les [réglages du congélateur et de la vapeur](guide/get-rid-of-bed-bugs).",
          ],
        },
        {
          heading: 'La liste, pièce par pièce',
          blocks: [
            {
              table: {
                caption: 'À faire avant le jour du traitement',
                head: ['Pièce', 'À faire'],
                rows: [
                  ['Chambres', 'Défaire les lits. Vider les tiroirs, la table de nuit et la garde-robe. Décrocher les rideaux et les cadres. Dégager le dessous du lit.'],
                  ["Chambre d'enfant", 'La même chose, avec les jouets dans des sacs fermés. Montrer la bassinette et le parc au technicien, car aucun pesticide ne doit y toucher.'],
                  ['Salon', "Enlever les jetés et les coussins. Passer l'aspirateur dans les plis du divan. Vider les meubles collés aux murs."],
                  ['Entrée', 'Mettre les manteaux, les sacs à dos et les souliers à la sécheuse ou dans un sac scellé.'],
                  ['Cuisine et salle de bain', "Ranger la nourriture, la vaisselle et les brosses à dents. Vider les armoires seulement si on vous le demande."],
                  ['Animaux', "Trouver où les faire garder. Couvrir l'aquarium et en parler au technicien."],
                ],
              },
            },
          ],
        },
        {
          heading: 'La veille et le matin même',
          blocks: [
            {
              list: [
                'Éloignez les meubles des murs pour dégager les plinthes.',
                "Passez l'aspirateur sur les matelas, les sommiers, les divans, les tiroirs, les plinthes et le plancher. Jetez le sac dehors, dans un sac fermé.",
                'Remplacez les boîtes de carton par des bacs de plastique.',
                'Laissez le matelas et le sommier dans la chambre. Un matelas appuyé dans le corridor peut infester les voisins.',
                'Préparez un seul sac pour la journée : vêtements traités, médicaments, papiers, chargeur.',
                "Dites au technicien s'il y a à la maison un bébé, une personne enceinte ou quelqu'un qui a des allergies ou des problèmes respiratoires.",
                'Déverrouillez les placards et le rangement du sous-sol.',
              ],
            },
          ],
        },
        {
          heading: "Combien de temps rester à l'extérieur",
          blocks: [
            "Personne ne reste dans le logement pendant l'application, animaux compris. Ces délais sont ceux du [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit). Si le technicien vous en donne un plus long, suivez le sien.",
            {
              table: {
                caption: 'Délai minimum avant de rentrer',
                head: ['Personnes', 'Attendre au moins'],
                rows: [
                  ['La plupart des adultes', '6 heures'],
                  ['Enfants, et personnes qui ont des allergies ou des problèmes respiratoires', '12 heures'],
                  ['Bébés de 0 à 12 mois, enfants qui ne marchent pas encore et femmes enceintes', '24 heures'],
                ],
              },
            },
            'En rentrant, ouvrez les fenêtres. Ne marchez pas pieds nus dans les pièces traitées pendant au moins 48 heures.',
          ],
        },
        {
          heading: 'Les semaines qui suivent',
          blocks: [
            "Mettez les housses sur le matelas et le sommier, placez le lit à au moins 15 cm du mur et posez les intercepteurs. Sortez des sacs seulement ce dont vous avez besoin, puis refermez-les. Avant de laver les planchers ou les plinthes, demandez au technicien combien de temps attendre.",
            "La [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) donne quatre raisons pour lesquelles un traitement échoue :",
            {
              list: [
                'le logement était mal préparé',
                "les logements touchés n'ont pas été traités en même temps",
                "quelqu'un ou un objet a ramené des punaises",
                "une cachette n'a pas été trouvée",
              ],
            },
            "Vérifiez les intercepteurs chaque semaine. Notre guide explique [comment savoir si c'est fini](guide/get-rid-of-bed-bugs), et la page sur les [punaises de lit](pest/bed-bugs) décrit le traitement lui-même.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Faut-il traiter le linge propre aussi?',
          answer: "Oui, s'il était dans une pièce infestée. La sécheuse suffit, vous n'avez pas à tout relaver. Pour une garde-robe située dans une pièce où on n'a rien trouvé, demandez l'avis du technicien avant de la vider.",
        },
        {
          question: 'Peut-on dormir dans son lit après le traitement?',
          answer: "Oui, une fois le délai de retour passé, avec des draps traités et une housse sur le matelas. Santé Canada conseille même de [garder la même chambre](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-assurer-qu-elles-reviendront-pas.html), parce que les punaises qui restent pourraient vous suivre dans une autre.",
        },
        {
          question: "Que faire si je n'arrive pas à tout préparer?",
          answer: "Dites-le au propriétaire et à l'exterminateur avant la date, surtout si vous êtes malade ou si vous ne pouvez pas déplacer de meubles. Il vaut mieux changer la date que de faire traiter un logement à moitié prêt.",
        },
        {
          question: 'Que se passe-t-il si un locataire refuse de préparer son logement?',
          answer: "Le propriétaire peut s'adresser au Tribunal administratif du logement. Selon [Éducaloi](https://educaloi.qc.ca/actualites-juridiques/des-souris-et-des-hommes-qui-est-responsable-lorsquun-logement-est-infeste-de-vermine-ou-de-rongeurs/), le Tribunal peut ordonner au locataire de donner accès au logement, de le désencombrer et de le préparer.",
        },
      ],
    },
    en: {
      title: 'How to prepare for bed bug treatment: checklist',
      description: 'A room-by-room checklist to finish before a bed bug treatment: dryer, bags, furniture, pets, and how many hours to stay out of your home afterward.',
      heading: 'How to prepare your home for bed bug treatment',
      cardText: 'The checklist, room by room, and how many hours to stay out of the home.',
      summary: 'Empty the drawers and closets in the affected rooms, run the laundry through the hottest dryer cycle for 30 minutes, seal it in bags and pull furniture away from the walls. During the application everyone leaves, pets included, for at least 6 hours. If your exterminator gave you instructions, follow those first.',
      sections: [
        {
          heading: 'Before you start',
          blocks: [
            'Ask which treatment is planned. For a heat treatment you usually take out aerosols, medication and plants, and the laundry can stay where it is. The checklist below is for a treatment with a pesticide.',
            'You will need:',
            {
              list: [
                'heavy plastic bags, clear ones if possible',
                'wide tape and a marker',
                'a bed bug encasement for each mattress and box spring',
                'one interceptor per bed leg',
                'a vacuum and spare bags',
              ],
            },
            'Do not take anything out of an infested room unless it is in a sealed bag, even to cross the hallway. Otherwise you could carry bed bugs into a room that had none.',
          ],
        },
        {
          heading: 'Laundry, starting several days ahead',
          blocks: [
            {
              steps: [
                'In the infested room, bag the sheets, blankets, clothes, curtains and small rugs.',
                'Empty the bag straight into the dryer. Close the empty bag and throw it in an outdoor bin.',
                'Dry on the hottest cycle for at least 30 minutes. Only wash things first if they are dirty.',
                'Put the hot laundry in a new bag, seal it and write "treated" on it.',
                'Store the treated bags away from the infested room until treatment is over.',
              ],
            },
            "If you use the building's laundry room, carry everything in sealed bags. Move the laundry from the dryer directly into a new bag and fold it at home. For books, delicate shoes and anything else that cannot go in the dryer, see the [freezer and steam settings](guide/get-rid-of-bed-bugs).",
          ],
        },
        {
          heading: 'The checklist, room by room',
          blocks: [
            {
              table: {
                caption: 'To finish before treatment day',
                head: ['Room', 'What to do'],
                rows: [
                  ['Bedrooms', 'Strip the beds. Empty the drawers, night table and closet. Take down curtains and picture frames. Clear the space under the bed.'],
                  ["Child's room", 'The same, with toys in sealed bags. Point out the crib and playpen to the technician, since no pesticide should touch them.'],
                  ['Living room', 'Remove throws and cushions. Vacuum the folds of the couch. Empty any furniture that sits against a wall.'],
                  ['Entrance', 'Put coats, backpacks and shoes through the dryer or in a sealed bag.'],
                  ['Kitchen and bathroom', 'Put away food, dishes and toothbrushes. Empty the cupboards only if you are asked to.'],
                  ['Pets', 'Arrange a place for them to stay. Cover the aquarium and tell the technician about it.'],
                ],
              },
            },
          ],
        },
        {
          heading: 'The night before and the morning of',
          blocks: [
            {
              list: [
                'Pull furniture away from the walls so the baseboards are clear.',
                'Vacuum mattresses, box springs, couches, drawers, baseboards and floors. Seal the vacuum bag in plastic and take it outside.',
                'Swap cardboard boxes for plastic bins.',
                'Leave the mattress and box spring in the bedroom. A mattress leaning in the hallway can infest the neighbours.',
                'Pack one bag for the day: treated clothes, medication, documents, phone charger.',
                'Tell the technician if there is a baby at home, someone who is pregnant, or anyone with allergies or breathing problems.',
                'Unlock closets and the basement locker.',
              ],
            },
          ],
        },
        {
          heading: 'How long to stay out',
          blocks: [
            'Nobody stays in the home during the application, pets included. These are the [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/exterminating-bed-bugs) waiting times. If the technician gives you a longer one, follow that.',
            {
              table: {
                caption: 'Minimum wait before going back in',
                head: ['Who', 'Wait at least'],
                rows: [
                  ['Most adults', '6 hours'],
                  ['Children, and people with allergies or breathing problems', '12 hours'],
                  ['Babies up to 12 months, children who do not walk yet and pregnant women', '24 hours'],
                ],
              },
            },
            'Open the windows when you get back. Do not walk barefoot in the treated rooms for at least 48 hours.',
          ],
        },
        {
          heading: 'The weeks after',
          blocks: [
            'Put the encasements on the mattress and box spring, set the bed at least 15 cm from the wall and place the interceptors. Take only what you need out of the bags, then close them again. Before washing floors or baseboards, ask the technician how long to wait.',
            '[Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French) gives four reasons a treatment fails:',
            {
              list: [
                'the home was not properly prepared',
                'the affected units were not treated at the same time',
                'a person or an object brought bed bugs back in',
                'a hiding place was missed',
              ],
            },
            'Check the interceptors every week. Our guide explains [how to know it worked](guide/get-rid-of-bed-bugs), and the [bed bug page](pest/bed-bugs) describes the treatment itself.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do I have to treat clean clothes too?',
          answer: 'Yes, if they were in an infested room. The dryer is enough, so you do not have to rewash everything. For a closet in a room where nothing was found, ask the technician before you empty it.',
        },
        {
          question: 'Can I sleep in my bed after the treatment?',
          answer: 'Yes, once the waiting time is over, with treated sheets and an encasement on the mattress. Health Canada even advises you to [keep the same bedroom](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-make-sure-they-don-t-come-back.html), because any surviving bugs could follow you to another one.',
        },
        {
          question: 'What if I cannot get everything ready?',
          answer: 'Tell your landlord and the exterminator before the date, especially if you are sick or cannot move furniture. It is better to change the date than to have a half-ready home treated.',
        },
        {
          question: 'What happens if a tenant refuses to prepare?',
          answer: "The landlord can apply to Quebec's housing tribunal, the Tribunal administratif du logement. According to [Éducaloi](https://educaloi.qc.ca/en/legal-news/of-mice-and-men-whos-responsible-when-a-home-is-infested-with-pests-or-rodents/), it can order the tenant to give access, clear out the clutter and prepare the home.",
        },
      ],
    },
  },
};

export default prepareBedBugTreatment;
