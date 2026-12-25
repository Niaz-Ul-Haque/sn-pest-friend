import type { Guide } from '../types';

const prepareCockroachTreatment: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'cockroaches',
  related: ['pest/cockroaches', 'guide/cockroaches-after-treatment', 'guide/cockroaches-in-appliances', 'guide/after-treatment', 'prices'],
  sources: [
    { label: 'Gouvernement du Québec, recourir à une entreprise de gestion parasitaire', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire' },
    { label: 'Santé Canada, utilisation sécuritaire des pesticides', url: 'https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html' },
    { label: "Office municipal d'habitation de Montréal, préparer son logement contre les coquerelles (PDF)", url: 'https://www.omhm.qc.ca/sites/default/files/2024-07/Coquerelles_preparation.pdf' },
    { label: 'University of Kentucky Entomology, cockroach elimination', url: 'https://entomology.mgcafe.uky.edu/ef614' },
    { label: 'Rutgers Cooperative Extension, German cockroach', url: 'https://extension.rutgers.edu/fs1322' },
    { label: 'Journal of Economic Entomology, gel bait in public housing (2020)', url: 'https://doi.org/10.1093/jee/toz302' },
  ],
  text: {
    fr: {
      title: 'Traitement de coquerelles : comment préparer le logement',
      description: "Liste à cocher, pièce par pièce, avant un traitement de coquerelles : gel ou vaporisation, quoi vider, produits à éviter, animaux et temps dehors.",
      cardText: 'La liste à cocher pour la cuisine et la salle de bain, selon le produit.',
      heading: 'Comment préparer son logement pour un traitement de coquerelles',
      summary: "Demandez d'abord si on mettra du gel ou un insecticide vaporisé. Dans les deux cas, dégraissez la cuisine au savon à vaisselle, videz le dessous de l'évier et fermez la nourriture. N'utilisez aucun insecticide avant la visite. Les consignes du technicien passent avant cette liste.",
      sections: [
        {
          heading: 'Gel ou insecticide vaporisé : ce que ça change',
          blocks: [
            "Posez la question en prenant le rendez-vous. Le gel se met en petites gouttes dans les fentes. Un produit vaporisé peut toucher la vaisselle et la nourriture, alors il faut les sortir des endroits traités. Contre la [coquerelle germanique](pest/cockroaches), celle des cuisines, on met du gel.",
            {
              table: {
                caption: 'La préparation selon le produit',
                head: ['Quoi', 'Gel-appât', 'Insecticide vaporisé'],
                rows: [
                  ['Armoires', "Videz le dessous de l'évier et les tiroirs près de la cuisinière. Le reste peut souvent rester en place", 'Videz toutes celles qui seront traitées'],
                  ['Électros', "Dégagez l'accès aux côtés et au dessous", 'Ils sont habituellement éloignés du mur'],
                  ['Personnes et animaux', "Dehors pendant l'application. Le technicien donne l'heure du retour", 'Dehors au moins 6 heures, ou 12 selon Santé Canada'],
                  ['Lavage après', 'Comptoirs et plancher, sans toucher aux gouttes', "Comptoirs avant de cuisiner. Plinthes avec l'accord du technicien"],
                ],
              },
            },
            "Si on vous a remis une feuille, suivez-la, même quand elle en demande plus. L'Office municipal d'habitation de Montréal (OMHM), par exemple, fait [vider toutes les armoires](https://www.omhm.qc.ca/sites/default/files/2024-07/Coquerelles_preparation.pdf) à ses locataires.",
          ],
        },
        {
          heading: 'La liste à cocher, pièce par pièce',
          blocks: [
            'Dans les jours qui précèdent :',
            {
              checklist: [
                'Cuisine : prenez en photo les petites taches noires et les endroits où vous voyez des coquerelles, avant de laver.',
                "Cuisine : videz l'armoire sous l'évier et les tiroirs près de la cuisinière. Mettez la vaisselle dans des sacs fermés.",
                "Cuisine : lavez la hotte et son filtre, le four, le dessus du frigo, les comptoirs et les murs. Ne déplacez pas une cuisinière au gaz.",
                'Cuisine : rangez les aliments secs et les croquettes dans des contenants de verre ou de plastique fermés.',
                'Cuisine : jetez les aliments infestés et sortez les boîtes de carton.',
                "Salle de bain : videz le meuble-lavabo et le comptoir, puis lavez le lavabo, le bain, la toilette et le plancher.",
                'Salon et chambres : ramassez la vaisselle et les restes, et notez les appareils où vous avez vu des coquerelles.',
                "Partout : épongez l'eau et signalez les fuites au propriétaire.",
                'Partout : laissez les pièges collants en place, avec leur numéro.',
              ],
            },
            'Le matin même :',
            {
              checklist: [
                'Lavez la vaisselle du déjeuner, essuyez le comptoir et sortez les déchets.',
                "Dégagez un passage jusqu'à l'évier, à la cuisinière, au frigo et au meuble-lavabo.",
                'Mettez les brosses à dents, les jouets et les bols des animaux dans un sac fermé.',
                'Préparez vos médicaments, vos clés et un chargeur pour la journée.',
                'Notez pour le technicien les produits que vous avez déjà vaporisés, et où.',
              ],
            },
          ],
        },
        {
          heading: "Ce qu'il ne faut pas utiliser avant la visite",
          blocks: [
            {
              list: [
                "L'aérosol et la poudre. Un insecticide vaporisé près de l'appât peut empêcher les coquerelles d'y goûter, selon l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef614). Si vous en avez déjà mis, dites-le.",
                "L'eau de Javel et le vinaigre. L'OMHM les interdit avant le traitement et fait laver à l'eau chaude et au savon à vaisselle.",
                "La [bombe insecticide](guide/bug-bombs). Elle peut prendre feu et elle n'atteint pas les cachettes.",
              ],
            },
            "S'il reste du gel d'un ancien traitement, laissez-le et montrez-le au technicien. Faites votre grand ménage avant la visite, parce qu'après, il faudra contourner les gouttes.",
          ],
        },
        {
          heading: 'Animaux et aquarium',
          blocks: [
            "Le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire) demande d'éloigner les enfants et les animaux pendant le traitement, et de couvrir l'aquarium avant une pulvérisation. Demandez au technicien quoi faire de la pompe à air, qui prend l'air de la pièce.",
            "Sortez le chien ou le chat avec ses bols et son coussin. Un oiseau, un reptile ou un hamster part avec sa cage. Montrez aussi au technicien où l'animal mange, pour que le gel soit posé hors de sa portée.",
          ],
        },
        {
          heading: 'Combien de temps rester dehors',
          blocks: [
            "Pour une vaporisation, nos [conditions](terms) prévoient en général au moins 6 heures, et plus longtemps pour les bébés, les enfants, les femmes enceintes et les personnes allergiques ou qui respirent mal. Santé Canada en demande [au moins 12](https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html), ou plus si l'étiquette le dit. Pour du gel, c'est le technicien qui donne l'heure. L'avis écrit laissé sur place l'emporte s'il est plus long.",
            "Vous lirez peut-être 6, 12 ou 24 heures selon la personne. Le Québec a publié ces délais pour les [punaises de lit](guide/prepare-bed-bug-treatment). Pour les coquerelles, on n'a pas trouvé d'équivalent, et il conseille de demander le délai à la personne responsable. S'il y a un bébé, une grossesse ou de l'asthme à la maison, dites-le dès la prise de rendez-vous. Au retour, suivez [cet ordre](guide/after-treatment).",
          ],
        },
      ],
      faqs: [
        {
          question: "Et si je n'arrive pas à tout préparer?",
          answer: "Appelez avant la date et dites ce qui reste à faire. Avec du gel, le traitement peut quand même avancer. Dans une [étude américaine](https://doi.org/10.1093/jee/toz302), les résidents de logements sociaux n'avaient rien à préparer, et le nombre de coquerelles a généralement baissé de plus de 90 %. Le programme a duré 15 mois.",
        },
        {
          question: 'Faut-il laver tout le linge, comme pour les punaises de lit?',
          answer: "Non, pas d'office. La fiche de l'OMHM sur les coquerelles parle de la cuisine et de la salle de bain, sans un mot sur les vêtements. Si vous en voyez dans un tiroir de linge, secouez les vêtements au-dessus du bain, lavez-les et montrez le tiroir au technicien.",
        },
        {
          question: 'Peut-on cuisiner en attendant le traitement?',
          answer: "Oui. Gardez sorti seulement ce qu'il faut pour vos repas et lavez tout le soir même. Une cuisine sans miettes ni vaisselle sale aide l'appât, parce que les coquerelles trouvent moins d'autre chose à manger.",
        },
        {
          question: "Est-ce que je dois tirer la cuisinière et le frigo?",
          answer: "Seulement si vous pouvez le faire sans forcer et si l'appareil n'est pas raccordé au gaz. Sinon, libérez l'espace autour et laissez le technicien décider. Notre guide sur les [coquerelles dans les électros](guide/cockroaches-in-appliances) dit où regarder.",
        },
      ],
    },
    en: {
      title: 'Cockroach treatment: how to prepare your apartment',
      description: 'A room-by-room checklist before a cockroach treatment: gel or spray, what to empty, what not to clean with, pets, and how long you have to stay out.',
      cardText: 'The kitchen and bathroom checklist, depending on the product used.',
      heading: 'How to prepare your home for a cockroach treatment',
      summary: "First ask whether the technician will use gel bait or a spray. For both, degrease the kitchen with dish soap, empty the cupboard under the sink and seal up the food. Do not use any insecticide before the visit. The technician's instructions come before this list.",
      sections: [
        {
          heading: 'Gel or spray: what changes',
          blocks: [
            'Ask when you book the appointment. Gel goes into cracks in small dots. A spray can land on dishes and food, so they have to come out of the treated areas. For the [German cockroach](pest/cockroaches), the one found in kitchens, we use gel.',
            {
              table: {
                caption: 'How to prepare, by product',
                head: ['What', 'Gel bait', 'Spray'],
                rows: [
                  ['Cupboards', 'Empty the one under the sink and the drawers near the stove. The rest can often stay', 'Empty every one that will be treated'],
                  ['Appliances', 'Clear the way to the sides and underneath', 'They are usually pulled away from the wall'],
                  ['People and pets', 'Out during the application. The technician tells you when to return', 'Out for at least 6 hours, or 12 according to Health Canada'],
                  ['Washing afterwards', 'Counters and floor, without touching the dots', "Counters before you cook. Baseboards with the technician's okay"],
                ],
              },
            },
            "If you were given an instruction sheet, follow it, even when it asks for more. Montreal's municipal housing office (OMHM), for one, has its tenants [empty every cupboard](https://www.omhm.qc.ca/sites/default/files/2024-07/Coquerelles_preparation_ang.pdf).",
          ],
        },
        {
          heading: 'The checklist, room by room',
          blocks: [
            'In the days before:',
            {
              checklist: [
                'Kitchen: take photos of small black specks and of the places where you see cockroaches, before you clean.',
                'Kitchen: empty the cupboard under the sink and the drawers near the stove. Put the dishes in closed bags.',
                'Kitchen: wash the range hood and its filter, the oven, the top of the fridge, the counters and the walls. Do not move a gas stove.',
                'Kitchen: put dry food and pet kibble in closed glass or plastic containers.',
                'Kitchen: throw out infested food and get rid of cardboard boxes.',
                'Bathroom: empty the vanity and clear the counter, then wash the sink, tub, toilet and floor.',
                'Living room and bedrooms: pick up dishes and leftovers, and note any device where you have seen cockroaches.',
                'Everywhere: mop up water and report leaks to the landlord.',
                'Everywhere: leave sticky traps where they are, with their numbers.',
              ],
            },
            'On the morning of the visit:',
            {
              checklist: [
                'Wash the breakfast dishes, wipe the counter and take out the garbage.',
                'Clear a path to the sink, stove, fridge and vanity.',
                'Put toothbrushes, toys and pet bowls in a closed bag.',
                'Pack your medication, keys and a charger for the day.',
                'Write down for the technician which products you have already sprayed, and where.',
              ],
            },
          ],
        },
        {
          heading: 'What not to use before the visit',
          blocks: [
            {
              list: [
                'Spray cans and powder. Insecticide sprayed near a bait can put cockroaches off eating it, says the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef614). If you have already used some, say so.',
                'Bleach and vinegar. The OMHM rules them out before a treatment and has tenants wash with hot water and dish soap.',
                '[Bug bombs](guide/bug-bombs). They can catch fire, and they do not reach the hiding places.',
              ],
            },
            'If there is gel left from an earlier treatment, leave it and show it to the technician. Do your big clean before the visit, because afterwards you will have to work around the dots.',
          ],
        },
        {
          heading: 'Pets and aquariums',
          blocks: [
            'The [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company) asks you to keep children and pets away during the treatment, and to cover the aquarium before anything is sprayed. Ask the technician what to do with the air pump, since it draws in air from the room.',
            'Take the dog or cat out along with its bowls and bed. A bird, reptile or hamster leaves in its cage. Show the technician where the animal eats too, so the gel goes out of its reach.',
          ],
        },
        {
          heading: 'How long to stay out',
          blocks: [
            'For a spray, our [terms](terms) say at least 6 hours as a rule, and longer for babies, children, pregnant women and people with allergies or breathing problems. Health Canada asks for [at least 12](https://www.canada.ca/en/health-canada/services/about-pesticides/use-pesticides-safely.html), or longer if the label says so. For gel, the technician gives you the time. If the written notice left in your home gives a later time, go by the notice.',
            'You may read about waiting 6, 12 or 24 hours depending on the person. Quebec published those times for [bed bugs](guide/prepare-bed-bug-treatment). We found no equivalent for cockroaches, and the government says to ask the person in charge of the work. If there is a baby, a pregnancy or asthma in the home, mention it when you book. When you get back, follow [this order](guide/after-treatment).',
          ],
        },
      ],
      faqs: [
        {
          question: "What if I can't get everything ready?",
          answer: "Call before the date and say what is left to do. With gel, the treatment can often go ahead anyway. In a [U.S. study](https://doi.org/10.1093/jee/toz302), public housing residents were not asked to prepare anything, and cockroach numbers typically fell by more than 90%. The program ran for 15 months.",
        },
        {
          question: 'Do I have to wash all my clothes, like for bed bugs?',
          answer: "Not as a rule. The OMHM's cockroach sheet covers the kitchen and the bathroom and says nothing about clothes. If you see some in a clothes drawer, shake the clothes out over the bathtub, wash them and show the technician the drawer.",
        },
        {
          question: 'Can I cook while I wait for the treatment?',
          answer: 'Yes. Keep out only what you need for your meals and wash everything the same evening. A kitchen with no crumbs or dirty dishes helps the bait, because cockroaches find less of anything else to eat.',
        },
        {
          question: 'Do I have to pull out the stove and fridge?',
          answer: 'Only if you can do it without straining and the appliance is not hooked up to gas. Otherwise, clear the space around it and let the technician decide. Our guide to [cockroaches in appliances](guide/cockroaches-in-appliances) says where to look.',
        },
      ],
    },
  },
};

export default prepareCockroachTreatment;
