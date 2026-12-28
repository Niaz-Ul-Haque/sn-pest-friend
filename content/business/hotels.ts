import type { Business } from '../types';

const hotels: Business = {
  updated: '2026-12-27',
  photo: 'bed-bugs',
  related: ['guide/hotel-bed-bug-plan', 'pest/bed-bugs', 'guide/bed-bug-look-alikes', 'pest/cockroaches', 'business/restaurants'],
  sources: [
    { label: 'Université Purdue, liste de vérification pour les hôtels (PDF, en anglais)', url: 'https://extension.entm.purdue.edu/bedbugs/pdf/Hotel_Checklist.pdf' },
    { label: 'Santé publique de Montréal, punaises de lit dans les résidences pour aînés (PDF)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
    { label: 'Gouvernement du Québec, guide de référence du Code de gestion des pesticides (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/guide-reference-code-gestion-pesticides.pdf' },
  ],
  text: {
    fr: {
      name: 'Hôtels',
      cardText: 'Punaises de lit en chambre, chambres voisines à inspecter, coquerelles et souris en cuisine.',
      title: 'Exterminateur hôtel Montréal : punaises et coquerelles',
      description: "Une punaise de lit signalée dans une chambre d'hôtel? Les chambres voisines à inspecter, quand relouer, et ce qu'on vérifie en cuisine et à la buanderie.",
      heading: 'Exterminateur pour hôtels et auberges à Montréal',
      summary: "Quand un client signale une punaise de lit, fermez la chambre et faites inspecter aussi celles de chaque côté, au-dessus et en dessous. On traite par la chaleur ou avec des produits, selon ce qu'on trouve. On s'occupe aussi des coquerelles et des souris en cuisine.",
      sections: [
        {
          heading: 'Du signalement au traitement',
          blocks: [
            {
              steps: [
                "Retirez la chambre de la vente, même sans preuve. Laissez la literie, les rideaux et les meubles sur place, parce que les déplacer peut semer des punaises dans le couloir.",
                "Appelez-nous au 514 582-4400 ou envoyez une photo par [WhatsApp](whatsapp). Donnez le numéro de la chambre, la date et ce que le client a vu.",
                'On inspecte sans frais la chambre et celles qui la touchent, puis on vous dit lesquelles traiter.',
                'Vous recevez la soumission, avec la méthode proposée. On vous explique ensuite la préparation à faire.',
              ],
            },
            "Le [guide pour gestionnaires d'hôtel](guide/hotel-bed-bug-plan) explique quoi dire au client, comment organiser la lessive et quoi répondre à un avis en ligne.",
          ],
        },
        {
          heading: 'Les chambres à inspecter autour',
          blocks: [
            "Une [liste de vérification pour les hôtels](https://extension.entm.purdue.edu/bedbugs/pdf/Hotel_Checklist.pdf) (en anglais), diffusée par l'Université Purdue, demande d'inspecter la chambre signalée et ses voisines : au-dessus, en dessous et des deux côtés. La [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) recommande la même inspection, dite « en boîte », dans les résidences d'aînés.",
            "Si la punaise vient de la chambre 304, on regarde donc la 302 et la 306 de chaque côté, la 404 au-dessus et la 204 en dessous. On vérifie aussi le chariot et la lingerie de l'étage. Quand une chambre voisine est touchée, on recommence autour d'elle.",
          ],
        },
        {
          heading: 'Fermer la chambre, puis la relouer',
          blocks: [
            {
              list: [
                'Bloquez la chambre dans votre système, avec la raison visible pour la réception',
                "Avisez l'entretien ménager : rien ne sort avant l'inspection",
                "Personne n'y entre pendant l'application d'un produit ni avant l'heure donnée par le technicien",
              ],
            },
            "Après la plupart des applications de pesticide, l'exterminateur doit donner un avis écrit aux occupants concernés, avec le produit, l'endroit traité et l'heure où l'interdiction prend fin. Le [guide du Code de gestion des pesticides](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/guide-reference-code-gestion-pesticides.pdf) classe les hôtels et les motels parmi les bâtiments visés.",
            "Avant le traitement, entendez-vous avec nous sur le contrôle qui permettra de relouer la chambre. À titre de repère, la santé publique de Montréal juge une intervention réussie dans une résidence d'aînés après trois visites de contrôle espacées de 14 jours, sans punaise.",
          ],
        },
        {
          heading: 'Plusieurs chambres à la fois',
          blocks: [
            "On a déjà traité de 60 à 100 logements en une seule journée. Si plusieurs étages sont touchés, envoyez-nous le plan des chambres et le taux d'occupation pour qu'on fixe l'ordre des visites.",
            "Dites-nous quelle entrée utiliser, à quel moment les couloirs sont calmes et qui nous accueille. On travaille en dehors des heures achalandées quand c'est possible.",
          ],
        },
        {
          heading: "Le reste de l'hôtel",
          blocks: [
            {
              table: {
                caption: "Ce qu'on regarde dans un hôtel",
                head: ['Endroit', 'Parasites', "Ce qu'on vérifie"],
                rows: [
                  ['Chambres', 'Punaises de lit', 'Matelas, tête de lit, fauteuils, plinthes, prises'],
                  ['Dortoirs', 'Punaises de lit', 'Chaque lit, casiers, rangement à bagages'],
                  ['Buanderie et lingerie', 'Punaises de lit', 'Chariots, sacs de linge sale, tablettes'],
                  ['Cuisine et salle à déjeuner', 'Coquerelles, souris, petites mouches', 'Drains, moteurs des frigos, machines à café, réserve'],
                  ['Local à déchets et porte arrière', 'Souris, rats', 'Bacs, trous autour des tuyaux, bas de porte'],
                ],
              },
            },
            "La page [restaurants](business/restaurants) décrit l'inspection d'une cuisine. Le prix se fixe selon le nombre de chambres, l'étendue du problème et le suivi à faire. Préparez votre [estimation](commercialQuote).",
          ],
        },
      ],
      faqs: [
        {
          question: "Faut-il fermer tout l'hôtel?",
          answer: "En général, non. On travaille dans les chambres touchées et on vérifie celles autour. Les chambres traitées restent vides jusqu'à l'heure de retour indiquée.",
        },
        {
          question: 'Un client dit avoir des piqûres, mais on ne trouve rien. Que faire?',
          answer: "Les piqûres seules ne prouvent pas la présence de punaises. Bloquez la chambre et faites-la inspecter. On cherche des insectes, des peaux, des œufs et des points noirs.",
        },
        {
          question: 'Traitez-vous par la chaleur ou avec des produits?',
          answer: "On fait les deux. Le choix dépend de l'étendue du problème, des meubles et du temps pendant lequel les chambres peuvent rester vides. On vous explique la proposition après l'inspection.",
        },
        {
          question: "Le personnel d'entretien peut-il vérifier les chambres?",
          answer: "Oui, à chaque changement de draps : coutures du matelas, tête de lit, sommier. Au moindre doute, gardez l'insecte dans un contenant fermé et faites-le identifier. La liste à cocher est dans le [guide pour gestionnaires](guide/hotel-bed-bug-plan).",
        },
      ],
    },
    en: {
      name: 'Hotels',
      cardText: 'Bed bugs in rooms, the neighbouring rooms to inspect, and cockroaches and mice in the kitchen.',
      title: 'Hotel pest control Montreal: bed bugs and kitchens',
      description: 'A bed bug reported in a hotel room? Which rooms around it to inspect, when to rent it again, and what we check in the kitchen and laundry.',
      heading: 'Pest control for hotels, inns and hostels in Montreal',
      summary: 'When a guest reports a bed bug, close the room and have the rooms on each side, above and below inspected too. We treat with heat or with products, depending on what we find. We also deal with cockroaches and mice in the kitchen.',
      sections: [
        {
          heading: 'From the report to the treatment',
          blocks: [
            {
              steps: [
                'Take the room off sale, even without proof. Leave the bedding, curtains and furniture where they are, because moving them can drop bed bugs in the hallway.',
                'Call us at 514 582-4400 or send a photo on [WhatsApp](whatsapp). Give us the room number, the date and what the guest saw.',
                'We inspect the room and the ones that touch it at no charge, then tell you which ones to treat.',
                'You get the quote, with the method we propose. We then explain how to prepare.',
              ],
            },
            'The [guide for hotel managers](guide/hotel-bed-bug-plan) covers what to say to the guest, how to handle the laundry and how to answer an online review.',
          ],
        },
        {
          heading: 'Which rooms around it to inspect',
          blocks: [
            'A [checklist for hotels](https://extension.entm.purdue.edu/bedbugs/pdf/Hotel_Checklist.pdf) hosted by Purdue University says to inspect the reported room and its neighbours: above, below and on both sides. [Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) (in French) recommends the same "box" inspection in seniors\' residences.',
            'If the bed bug came from room 304, we look at 302 and 306 on each side, 404 above and 204 below. We also check the housekeeping cart and the linen room on that floor. When a neighbouring room is affected, we start again around that one.',
          ],
        },
        {
          heading: 'Closing the room, then renting it again',
          blocks: [
            {
              list: [
                'Block the room in your system, with the reason visible to the front desk',
                'Tell housekeeping that nothing leaves before the inspection',
                'Nobody goes in while a product is applied or before the time the technician gives',
              ],
            },
            'After most pesticide applications, the exterminator must give the occupants concerned a written notice with the product, the area treated and the time the restriction ends. The [guide to the Pesticides Management Code](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/guide-reference-code-gestion-pesticides.pdf) (in French) lists hotels and motels among the buildings covered.',
            "Before the treatment, agree with us on which check will let you rent the room again. As a reference point, Montreal public health counts a treatment in a seniors' residence as successful after three follow-up visits, 14 days apart, with no bed bug.",
          ],
        },
        {
          heading: 'Several rooms at once',
          blocks: [
            'We have treated 60 to 100 units in a single day. If several floors are affected, send us the room plan and your occupancy so we can set the order of the visits.',
            'Tell us which entrance to use, when the hallways are quiet and who will meet us. We work outside busy hours when we can.',
          ],
        },
        {
          heading: 'The rest of the hotel',
          blocks: [
            {
              table: {
                caption: 'Where we look in a hotel',
                head: ['Place', 'Pests', 'What we check'],
                rows: [
                  ['Rooms', 'Bed bugs', 'Mattress, headboard, armchairs, baseboards, outlets'],
                  ['Dorms', 'Bed bugs', 'Every bed, lockers, luggage storage'],
                  ['Laundry and linen room', 'Bed bugs', 'Carts, bags of dirty linen, shelves'],
                  ['Kitchen and breakfast room', 'Cockroaches, mice, small flies', 'Drains, fridge motors, coffee machines, storage'],
                  ['Garbage room and back door', 'Mice, rats', 'Bins, holes around pipes, the bottom of the door'],
                ],
              },
            },
            'The [restaurants](business/restaurants) page describes a kitchen inspection. The price is set by the number of rooms, how far the problem has spread and the follow-up needed. Build your [estimate](commercialQuote).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do we have to close the whole hotel?',
          answer: 'Usually not. We work in the affected rooms and check the ones around them. Treated rooms stay empty until the re-entry time.',
        },
        {
          question: 'A guest reports bites but we find nothing. What now?',
          answer: 'Bites alone do not prove there are bed bugs. Block the room and have it inspected. We look for insects, shed skins, eggs and black spots.',
        },
        {
          question: 'Do you treat with heat or with products?',
          answer: 'We do both. The choice depends on how far the problem has spread, the furniture and how long the rooms can stay empty. We explain what we propose after the inspection.',
        },
        {
          question: 'Can housekeeping check the rooms?',
          answer: 'Yes, at every sheet change: mattress seams, headboard, box spring. If in doubt, keep the insect in a closed container and have it identified. The checklist is in the [guide for managers](guide/hotel-bed-bug-plan).',
        },
      ],
    },
  },
};

export default hotels;
