import type { Area } from '../types';

const downtown: Area = {
  updated: '2026-12-24',
  pests: ['bed-bugs', 'cockroaches', 'mice', 'rats'],
  nearby: ['plateau', 'sud-ouest', 'westmount', 'mercier-hochelaga'],
  sources: [
    { label: 'Ville de Montréal, profil sociodémographique 2016 de Ville-Marie', url: 'https://ville.montreal.qc.ca/pls/portal/url/ITEM/5383D44B4D1AA06AE0530A930132A06A' },
    { label: 'Santé publique de Montréal, état de la situation des punaises de lit (2019)', url: 'https://ciusss-centresudmtl.gouv.qc.ca/sites/ciussscsmtl/files/media/document/CP_PunaisesLit_2019_EtatSituationMTL.pdf' },
    { label: "Office municipal d'habitation de Montréal, guide du locataire", url: 'https://www.omhm.qc.ca/sites/default/files/publications/guidelocataire2023F_FINAL.pdf' },
    { label: 'Tribunal administratif du logement, résumés de décisions sur l\'état du logement', url: 'https://www.tal.gouv.qc.ca/fr/resumes-decisions-etat-logement' },
    { label: 'Ville de Montréal, conduites et réaménagement de la rue Guy', url: 'https://montreal.ca/articles/reconstruction-de-conduites-et-reamenagement-de-la-rue-guy-113396' },
  ],
  text: {
    fr: {
      title: 'Exterminateur centre-ville de Montréal : tours et condos',
      description: "Punaises de lit dans une tour, souris dans un condo du Vieux-Montréal, coquerelles près d'un resto : qui prévenir au centre-ville. 514 582-4400.",
      heading: 'Exterminateur au centre-ville de Montréal',
      summary: "Dans une tour du centre-ville, il faut souvent entrer aussi chez les voisins, et c'est le gestionnaire qui a les clés. Donnez-nous son nom, l'étage et le numéro du logement quand vous nous appelez au 514 582-4400. On vient de LaSalle, à environ 11 km de la Place Ville Marie.",
      facts: [
        { label: 'Distance', value: 'Environ 11 km de LaSalle à la Place Ville Marie' },
        { label: 'Bâtiments typiques', value: "Tours et immeubles d'appartements" },
        { label: "Locataire de l'OMHM", value: '514 872-6646, inspection et traitement gratuits' },
        { label: 'À surveiller', value: 'Punaises de lit et coquerelles' },
      ],
      sections: [
        {
          heading: 'Qui prévenir en premier dans Ville-Marie',
          blocks: [
            {
              table: {
                caption: 'La bonne personne selon le lieu',
                head: ['Où est le problème', 'Qui prévenir', 'À savoir'],
                rows: [
                  ['Un logement loué', 'Le propriétaire ou le gestionnaire', "Pour la Ville, un texto ou un courriel compte comme avis écrit. Demandez d'agir dans les 10 jours ouvrables."],
                  ["Un logement de l'OMHM", "Le centre d'appels, 514 872-6646", "L'Office envoie son propre exterminateur."],
                  ['Un condo', 'Le syndicat de copropriété, puis nous', 'Le syndicat ouvre les locaux techniques et parle aux voisins.'],
                  ['La cuisine ou la salle d\'un restaurant', "L'[inspection des aliments](https://montreal.ca/demarches/porter-plainte-contre-un-etablissement-alimentaire), 514 280-4300", 'Notez la date, l\'heure et l\'adresse.'],
                  ['Un parc, une rue, une ruelle', 'Le 311', 'Le 514 872-0311 si vous appelez de l\'extérieur de Montréal.'],
                ],
              },
            },
            "Quand le propriétaire ne répond pas, la Ville peut inspecter le logement. Notre guide sur [qui doit payer l'exterminateur](guide/who-pays-exterminator) couvre cette étape.",
          ],
        },
        {
          heading: 'Punaises de lit dans un immeuble de 12 logements ou plus',
          blocks: [
            "La moitié des logements de Ville-Marie se trouvent dans un immeuble de cinq étages ou plus (recensement de 2016). Or la taille de l'immeuble compte. En 2017, la santé publique de Montréal a mesuré 6,3 % de ménages touchés dans les immeubles de 12 logements ou plus de l'île, et 1,9 % dans ceux de cinq logements ou moins.",
            "Une [punaise de lit](pest/bed-bugs) passe par une prise électrique ou le long d'un tuyau. La Ville demande d'ailleurs aux propriétaires de laisser l'exterminateur visiter tout l'immeuble. Si le vôtre propose de traiter votre logement seulement, demandez au moins une inspection à côté, au-dessus et en dessous.",
          ],
        },
        {
          heading: 'Préparer un trois et demi',
          blocks: [
            "En 2016, 78 % des logements de l'arrondissement avaient moins de cinq pièces. Éloigner les meubles des murs y devient un casse-tête. Commencez deux jours avant.",
            {
              list: [
                'Passez la literie et les vêtements à la sécheuse, au plus chaud, au moins 30 minutes. Si la buanderie est commune, transportez-les dans des sacs fermés.',
                "Empilez les sacs propres dans le bain. S'il faut traiter cette pièce, ils se déplacent vite.",
                "Demandez au concierge s'il faut réserver l'ascenseur ou prêter une clé.",
                "Prévoyez où aller avec votre chat ou votre chien, car personne ne reste pendant l'application d'un pesticide.",
              ],
            },
            'La liste complète est dans le guide [préparer un traitement de punaises](guide/prepare-bed-bug-treatment).',
          ],
        },
        {
          heading: 'Vieux-Montréal, Quartier chinois et chantier de la rue Guy',
          blocks: [
            "Des magasins-entrepôts du Vieux-Montréal sont devenus des condos, des hôtels et des restaurants. On y cherche les anciens passages de tuyaux restés ouverts entre une cuisine et les étages. Les [coquerelles](pest/cockroaches) et les souris s'en servent. Les restaurateurs du Quartier chinois et des environs trouveront nos visites régulières sur la page [pour les restaurants](business/restaurants).",
            "Sur Guy, entre William et René-Lévesque, la Ville refait des conduites de juin 2026 à décembre 2027. Si votre immeuble donne sur le chantier, demandez au gestionnaire de vérifier la porte du garage et le local à déchets, deux entrées faciles pour un [rat](pest/rats) délogé.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Mon bail dit que je paie en cas de punaises de lit. Est-ce valide?',
          answer: "Probablement pas. Le 2 mai 2022, le Tribunal administratif du logement a annulé une clause de ce genre, qui mettait l'extermination aux frais de la locataire pendant ses six premiers mois. Votre propriétaire peut quand même vous réclamer les frais s'il prouve votre faute.",
        },
        {
          question: "Le gestionnaire peut-il faire entrer un exterminateur sans m'avertir?",
          answer: "Non, sauf urgence. Le [Tribunal administratif du logement](https://www.tal.gouv.qc.ca/fr/le-logement/acces-au-logement-et-visite) exige un préavis de 24 heures, et les travaux se font entre 7 h et 19 h. Demandez aussi la liste de préparation dès que la date est fixée.",
        },
        {
          question: "Que recevrai-je après le traitement de mon appartement?",
          answer: "Au Québec, l'exterminateur qui applique un pesticide laisse un avis écrit. On y trouve le produit, son numéro d'homologation, la zone traitée et l'heure à partir de laquelle on peut toucher les surfaces. Gardez-le à portée de la main, car le numéro du centre antipoison y figure aussi. Les appâts en station font exception.",
        },
      ],
    },
    en: {
      title: 'Exterminator in downtown Montreal: towers and condos',
      description: 'Bed bugs in a tower, mice in an Old Montreal condo, cockroaches near a restaurant: who to notify first in downtown Montreal. Call 514 582-4400.',
      heading: 'Exterminator in downtown Montreal',
      summary: 'When you call 514 582-4400, give us the floor, the unit number and the name of the building manager. In a tower we often need to get into the neighbours\' units as well, and the manager has the keys. We come from LaSalle, about 11 km from Place Ville Marie.',
      facts: [
        { label: 'Distance', value: 'About 11 km from LaSalle to Place Ville Marie' },
        { label: 'Typical buildings', value: 'Towers and apartment buildings' },
        { label: 'OMHM tenants', value: '514 872-6646, free inspection and treatment' },
        { label: 'Watch for', value: 'Bed bugs and cockroaches' },
      ],
      sections: [
        {
          heading: 'Who to notify first in Ville-Marie',
          blocks: [
            {
              table: {
                caption: 'The right contact for each place',
                head: ['Where the problem is', 'Who to notify', 'Good to know'],
                rows: [
                  ['A rented apartment', 'The landlord or building manager', 'For the city, a text or an email counts as written notice. Ask for action within 10 working days.'],
                  ['An OMHM (social housing) unit', 'Their call centre, 514 872-6646', 'The housing office sends its own exterminator.'],
                  ['A condo', 'The condo syndicate, then us', 'The syndicate opens service rooms and talks to the neighbours.'],
                  ['A restaurant kitchen or dining room', 'City [food inspection](https://montreal.ca/en/file-complaint-against-food-facility), 514 280-4300', 'Note the date, time and address.'],
                  ['A park, street or lane', '311', 'Dial 514 872-0311 from a phone outside Montreal.'],
                ],
              },
            },
            'If the landlord does not answer, the city can inspect the unit. Our guide on [who pays the exterminator](guide/who-pays-exterminator) covers that step.',
          ],
        },
        {
          heading: 'Bed bugs in a building of 12 units or more',
          blocks: [
            'Half the homes in Ville-Marie are in buildings of five storeys or more (2016 census), and building size matters. In 2017, Montreal public health found bed bugs in 6.3% of households in buildings of 12 units or more across the island. In buildings of five units or fewer it was 1.9%.',
            'A [bed bug](pest/bed-bugs) can move through an electrical outlet or along a pipe, and the city tells landlords to let the exterminator inspect the whole building. If yours offers to treat only your unit, ask for an inspection next door, above and below at the very least.',
          ],
        },
        {
          heading: 'Getting a small apartment ready',
          blocks: [
            'In 2016, 78% of homes in the borough had fewer than five rooms. Pulling the furniture away from the walls is a puzzle in that kind of space, so start two days ahead.',
            {
              list: [
                'Run bedding and clothes through the dryer on the hottest setting for at least 30 minutes. If the laundry room is shared, carry everything there in closed bags.',
                'Stack the clean bags in the bathtub. The room is small and they are easy to move.',
                'Ask the superintendent if you need to book the elevator or lend a key.',
                'Plan where you and your cat or dog will go, since nobody stays during a pesticide application.',
              ],
            },
            'The full list is in our guide to [preparing for bed bug treatment](guide/prepare-bed-bug-treatment).',
          ],
        },
        {
          heading: 'Old Montreal, Chinatown and the rue Guy worksite',
          blocks: [
            'Some of the former warehouses in Old Montreal are now condos, hotels and restaurants. There we look for old pipe openings that were never closed between a kitchen and the floors above, because [cockroaches](pest/cockroaches) and mice use them. If you run a restaurant in or near Chinatown, regular visits are explained on the [restaurant](business/restaurants) page.',
            'On Guy, between William and René-Lévesque, the city is rebuilding pipes from June 2026 to December 2027. If your building faces the worksite, ask the manager to check the garage door and the garbage room. Both are easy ways in for a [rat](pest/rats) driven out by the digging.',
          ],
        },
      ],
      faqs: [
        {
          question: 'My lease says I pay if there are bed bugs. Is that valid?',
          answer: 'Probably not. On May 2, 2022, the rental board (TAL) threw out a clause like that one, which put extermination at the tenant\'s expense for the first six months. Your landlord can still claim the cost by proving you were at fault.',
        },
        {
          question: 'Can the building manager let an exterminator in without telling me?',
          answer: 'Not unless it is urgent. The [rental board](https://www.tal.gouv.qc.ca/en/the-dwelling/access-to-the-dwelling-and-visiting-rights) requires 24 hours\' notice, and the work has to happen between 7 a.m. and 7 p.m. Ask for the preparation list as soon as the date is set.',
        },
        {
          question: 'What will I be given after my apartment is treated?',
          answer: 'In Quebec, an exterminator who applies a pesticide leaves a written notice. It lists the product, its registration number, the area treated and the time after which you can touch the surfaces. Keep it handy, because the poison centre number is on it too. Bait in stations is the exception.',
        },
      ],
    },
  },
};

export default downtown;
