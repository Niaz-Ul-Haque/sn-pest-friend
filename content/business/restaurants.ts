import type { Business } from '../types';

const restaurants: Business = {
  updated: '2026-12-27',
  photo: 'cockroaches',
  related: ['guide/restaurant-pests', 'pest/cockroaches', 'pest/drain-flies', 'guide/pest-log', 'business/monthly-contract'],
  sources: [
    { label: 'Agence canadienne d\'inspection des aliments, lutte antiparasitaire', url: 'https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire' },
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: 'University of Kentucky, fruit flies', url: 'https://entomology.mgcafe.uky.edu/ef621' },
    { label: 'Gouvernement du Québec, recourir à une entreprise de gestion parasitaire', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire' },
  ],
  text: {
    fr: {
      name: 'Restaurants',
      cardText: "Cuisine, bar, réserve, déchets et terrasse. On travaille en dehors de votre service quand c'est possible.",
      title: 'Exterminateur restaurant Montréal : coquerelles, souris',
      description: "Coquerelles, souris ou moucherons au resto? Ce qu'on inspecte en cuisine, au bar et aux déchets, et comment traiter sans fermer tout l'établissement.",
      heading: 'Extermination pour restaurants, cafés et bars à Montréal',
      summary: "On inspecte la cuisine, le bar, la réserve, les déchets et la terrasse, puis on traite là où les parasites se cachent. Contre les coquerelles et les souris, le gel-appât et les pièges permettent souvent de garder le restaurant ouvert. L'inspection est gratuite.",
      sections: [
        {
          heading: "Ce qu'on inspecte, zone par zone",
          blocks: [
            {
              table: {
                caption: "Ce qu'on regarde à la première visite",
                head: ['Zone', "Ce qu'on cherche", 'Ce qui nous aide'],
                rows: [
                  ['Ligne de cuisson', 'Coquerelles dans les moteurs, les joints et les pattes des équipements', 'Pouvoir tirer ou ouvrir les appareils après le service'],
                  ['Plonge et drains', "Petites mouches, dépôt dans les drains, fuites sous l'évier", "L'accès aux drains de plancher et au bac à graisse"],
                  ['Bar', "Mouches à fruits dans le drain, sous le tapis de bar et dans les bouteilles vides", 'Nous dire quand le bar est fermé'],
                  ['Réserve sèche', 'Crottes le long des murs, sacs percés, insectes dans la farine ou le riz', 'Un passage libre au pied des murs'],
                  ['Local à déchets', 'Bacs sans couvercle, liquide au sol, trous autour des tuyaux', 'La clé du local et les jours de collecte'],
                  ['Terrasse et porte arrière', "Terriers de rats, nids de guêpes, jour sous la porte", "Signaler où les clients ou le personnel en ont vu"],
                ],
              },
            },
            "Les [mouches à fruits](pest/fruit-flies) se reproduisent dans les drains, les contenants vides, les poubelles, les vadrouilles et les linges. Tant que la source reste en place, pulvériser les adultes ne règle rien, explique l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef621) (en anglais).",
          ],
        },
        {
          heading: 'Traiter sans fermer le restaurant',
          blocks: [
            "Contre les [coquerelles](pest/cockroaches), on place du gel-appât dans les fissures et derrière les équipements, avec des pièges collants qui montrent où elles se tiennent. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html) recommande ces pièges pour surveiller leurs déplacements.",
            "Contre les souris, on met des pièges là où on manipule les aliments. S'il faut de l'appât, il va dans une station verrouillée, loin de ces zones. Aux entreprises qu'elle réglemente, l'[Agence canadienne d'inspection des aliments](https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire) recommande aussi de s'en tenir aux pièges à l'intérieur, surtout là où on transforme des aliments.",
            "Personne ne reste dans la zone pendant qu'on applique un produit. On prévoit donc ce travail avant l'ouverture ou après la fermeture quand c'est possible, et le technicien vous dit à quel moment l'équipe peut y revenir. Une pulvérisation demande plus de préparation, et on vous avertit avant de fixer la date.",
          ],
        },
        {
          heading: 'À faire avant notre arrivée',
          blocks: [
            "Dans une cuisine grasse, les coquerelles ont autre chose à manger que l'appât. Cochez ce qui est fait :",
            {
              checklist: [
                'Planchers et murs dégraissés derrière la ligne de cuisson',
                'Aliments et vaisselle rangés dans des contenants fermés ou couverts',
                'Cartons de livraison sortis de la réserve',
                'Poubelles vidées et lavées après la fermeture',
                'Fuites notées, avec la réparation demandée',
                "Aucun insecticide en aérosol dans les jours d'avant",
                "Liste des endroits et des heures où l'équipe en a vu",
              ],
            },
          ],
        },
        {
          heading: "Ce que vous pourrez montrer lors d'une inspection",
          blocks: [
            "Ces papiers montrent ce que vous avez fait depuis le signalement. Ils n'excusent pas la présence de parasites. Gardez au même endroit :",
            {
              list: [
                "Le contrat ou la soumission. Selon le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire), le contrat doit préciser la nature et la raison des interventions, les produits avec leur numéro d'homologation et les endroits à traiter.",
                'Les factures de chaque visite',
                "Votre [registre antiparasitaire](guide/pest-log), avec les signalements de l'équipe",
                'La date des réparations : porte, drain, trou autour d\'un tuyau',
              ],
            },
            "Au moment de la soumission, demandez-nous quel document vous recevrez après chaque visite. Pour les articles du règlement et le déroulement d'une inspection, lisez le guide [coquerelles ou souris au restaurant](guide/restaurant-pests).",
            "Le prix dépend de la taille du local, du parasite et du nombre de visites. Faites une [estimation](commercialQuote), ou voyez le [contrat mensuel](business/monthly-contract) si le problème revient.",
          ],
        },
      ],
      faqs: [
        {
          question: "Une coquerelle a été vue en salle. Qu'est-ce qu'on fait ce soir?",
          answer: "Capturez-la dans un contenant ou prenez une photo, notez la table et l'heure, et ne vaporisez rien. Envoyez la photo par [WhatsApp](whatsapp). La photo aide à reconnaître l'espèce avant la visite.",
        },
        {
          question: "Faut-il jeter la vaisselle et les aliments?",
          answer: "Gardez la vaisselle et lavez-la avant de vous en servir. Jetez les aliments rongés ou salis par des crottes ou des insectes. Rangez ou couvrez le reste avant l'application, puis suivez les consignes du technicien pour les surfaces de travail.",
        },
        {
          question: 'On partage un immeuble avec un autre commerce. Est-ce que ça change quelque chose?',
          answer: "Oui. Les coquerelles et les souris passent par les murs et les tuyaux. On regarde les murs mitoyens et on vous dit s'il faut avertir le voisin ou le propriétaire.",
        },
        {
          question: 'Vous occupez-vous des guêpes sur la terrasse?',
          answer: "Oui. On traite le nid, puis on l'enlève quand il est accessible. Montrez-nous où les guêpes entrent et sortent, et gardez les clients loin de ce coin d'ici la visite.",
        },
      ],
    },
    en: {
      name: 'Restaurants',
      cardText: 'Kitchen, bar, storage, garbage and terrace. We work outside your service hours when we can.',
      title: 'Restaurant pest control Montreal: cockroaches and mice',
      description: 'Cockroaches, mice or small flies in your restaurant? What we inspect in the kitchen, bar and garbage room, and how to treat without closing everything.',
      heading: 'Pest control for restaurants, cafés and bars in Montreal',
      summary: 'We inspect the kitchen, bar, storage, garbage room and terrace, then treat where the pests hide. For cockroaches and mice, gel bait and traps often let the restaurant stay open. The inspection is free.',
      sections: [
        {
          heading: 'What we inspect, zone by zone',
          blocks: [
            {
              table: {
                caption: 'What we look at on the first visit',
                head: ['Zone', 'What we look for', 'What helps us'],
                rows: [
                  ['Cooking line', 'Cockroaches in motors, door seals and equipment legs', 'Being able to pull out or open appliances after service'],
                  ['Dish pit and drains', 'Small flies, sludge in drains, leaks under the sink', 'Access to floor drains and the grease trap'],
                  ['Bar', 'Fruit flies in the drain, under the bar mat and in empty bottles', 'Telling us when the bar is closed'],
                  ['Dry storage', 'Droppings along walls, torn bags, insects in flour or rice', 'A clear strip at the foot of the walls'],
                  ['Garbage room', 'Bins without lids, liquid on the floor, holes around pipes', 'The room key and your pickup days'],
                  ['Terrace and back door', 'Rat burrows, wasp nests, daylight under the door', 'Showing where customers or staff saw them'],
                ],
              },
            },
            '[Fruit flies](pest/fruit-flies) breed in drains, empty containers, garbage cans, mops and cleaning rags. As long as the source stays, spraying the adults fixes nothing, as the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef621) explains.',
          ],
        },
        {
          heading: 'Treating without closing the restaurant',
          blocks: [
            'For [cockroaches](pest/cockroaches), we put gel bait in cracks and behind equipment, along with sticky traps that show where they are living. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/cockroaches.html) says these traps let you monitor how many there are and where.',
            'For mice, we set traps where food is handled. If bait is needed, it goes in a locked station away from those areas. The [Canadian Food Inspection Agency](https://inspection.canada.ca/en/preventive-controls/pest-control) also recommends that the businesses it regulates keep to traps indoors, especially where food is processed.',
            'Nobody stays in the area while a product is being applied. We plan that work before opening or after closing when we can, and the technician tells you when staff can go back. A spray treatment takes more preparation, and we tell you before setting the date.',
          ],
        },
        {
          heading: 'Before we arrive',
          blocks: [
            'In a greasy kitchen, cockroaches have something else to eat besides the bait. Tick what is done:',
            {
              checklist: [
                'Floors and walls degreased behind the cooking line',
                'Food and dishes put away in closed or covered containers',
                'Delivery cartons taken out of storage',
                'Garbage cans emptied and washed after closing',
                'Leaks noted and the repair requested',
                'No aerosol insecticide in the days before',
                'List of the spots and times where staff saw something',
              ],
            },
          ],
        },
        {
          heading: 'What you can show during an inspection',
          blocks: [
            'These papers show what you have done since the problem was reported. They do not excuse pests in the kitchen. Keep them in one place:',
            {
              list: [
                'The contract or quote. According to the [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company), the contract must set out the work and the reason for it, the products with their registration numbers and the areas to be treated.',
                'The invoice for each visit',
                'Your [pest control log](guide/pest-log), with what staff reported',
                'The date of each repair: door, drain, hole around a pipe',
              ],
            },
            'When you ask for the quote, ask us what document you will get after each visit. For the sections of the regulation and how an inspection goes, read [cockroaches or mice in a restaurant](guide/restaurant-pests).',
            'The price depends on the size of the space, the pest and the number of visits. Get an [estimate](commercialQuote), or look at the [monthly contract](business/monthly-contract) if the problem keeps coming back.',
          ],
        },
      ],
      faqs: [
        {
          question: 'A server saw a cockroach in the dining room. What do we do tonight?',
          answer: 'Catch it in a container or take a photo, write down the table and the time, and do not spray anything. Send the photo on [WhatsApp](whatsapp). A photo helps us identify the species before the visit.',
        },
        {
          question: 'Do we have to throw out dishes and food?',
          answer: 'Keep the dishes and wash them before you use them. Throw out food that has been gnawed or soiled by droppings or insects. Put away or cover the rest before the application, then follow the technician\'s instructions for work surfaces.',
        },
        {
          question: 'We share a building with another business. Does that change anything?',
          answer: 'Yes. Cockroaches and mice travel through walls and along pipes. We look at the shared walls and tell you if the neighbour or the landlord needs to be told.',
        },
        {
          question: 'Do you deal with wasps on a terrace?',
          answer: 'Yes. We treat the nest, then take it down when it can be reached. Show us where the wasps go in and out, and keep customers away from that corner until we come.',
        },
      ],
    },
  },
};

export default restaurants;
