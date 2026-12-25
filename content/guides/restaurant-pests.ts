import type { Guide } from '../types';

const restaurantPests: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'cockroaches',
  related: ['commercial', 'pest/cockroaches', 'pest/mice', 'pest/phorid-flies', 'guide/choose-exterminator'],
  sources: [
    { label: 'Ville de Montréal, inspection des aliments', url: 'https://montreal.ca/sujets/inspection-des-aliments' },
    { label: 'MAPAQ, aide-mémoire pour les exploitants de la restauration, 4e édition (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf' },
    { label: 'Gouvernement du Québec, inspection des établissements alimentaires', url: 'https://www.quebec.ca/sante/alimentation/surveillance-plaintes/inspection-etablissements-alimentaires' },
    { label: "Gouvernement du Québec, le milieu dans l'approche 5M", url: 'https://www.quebec.ca/sante/alimentation/salubrite-aliments-prevention-risques/etablissements-alimentaires/approche-5m/milieu' },
    { label: 'Données Québec, inspections des aliments et contrevenants à Montréal', url: 'https://www.donneesquebec.ca/recherche/dataset/vmtl-inspection-aliments-contrevenants' },
    { label: "Agence canadienne d'inspection des aliments, lutte antiparasitaire", url: 'https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire' },
    { label: 'Ville de Montréal, données ouvertes sur les contrevenants', url: 'https://donnees.montreal.ca/dataset/inspection-aliments-contrevenants' },
  ],
  text: {
    fr: {
      title: 'Coquerelles ou souris au restaurant : la règle du MAPAQ',
      description: "Ce que l'inspecteur cherche à Montréal, le texte du règlement, ce qui suit une mauvaise inspection et une tournée à faire chaque semaine en cuisine.",
      cardText: "Le texte du règlement, l'inspection à Montréal et une tournée à faire chaque semaine.",
      heading: 'Coquerelles ou souris dans un restaurant à Montréal',
      summary: "Le règlement québécois veut un restaurant sans insectes, sans rongeurs et sans leurs excréments. À Montréal, ce sont les inspecteurs de la Ville qui vérifient. Si vous venez d'en voir, jetez les aliments touchés, notez l'heure et l'endroit, puis appelez un exterminateur avant que ça se répande.",
      sections: [
        {
          heading: "Qui inspecte, et comment ça se passe",
          blocks: [
            "Sur l'île de Montréal, l'inspecteur vient de la Ville. Elle [inspecte les aliments](https://montreal.ca/sujets/inspection-des-aliments) au nom du MAPAQ, le ministère de l'Agriculture, des Pêcheries et de l'Alimentation.",
            "L'inspecteur se nomme et montre sa carte. Vous recevez un rapport avec votre charge de risque, de faible à élevée, et celle de la visite précédente. Une charge faible espace les visites et une charge élevée les rapproche, selon le [gouvernement du Québec](https://www.quebec.ca/sante/alimentation/surveillance-plaintes/inspection-etablissements-alimentaires).",
          ],
        },
        {
          heading: 'Ce que le règlement demande',
          blocks: [
            {
              table: {
                caption: 'Articles du Règlement sur les aliments qui touchent les parasites',
                head: ['Article', "Ce qu'il dit", 'Où regarder chez vous'],
                rows: [
                  ['2.1.2', "Le lieu doit être exempt « de toute espèce d'animaux y compris les insectes et les rongeurs ou de leurs excréments ».", "Derrière les équipements et au fond des armoires"],
                  ['2.1.5', "Là où vous préparez les aliments, portes, fenêtres, moustiquaires et bouches d'aération sont ajustées pour empêcher les animaux d'entrer. Le plancher n'a pas de fissures.", 'Lumière visible sous une porte, moustiquaires percées'],
                  ['2.1.2.1', "Les contenants d'aliments ne touchent pas le plancher. Un support fixe est à 10 cm ou plus du sol, un support amovible à 8 cm ou plus.", 'Réserve et chambre froide'],
                  ['2.1.3.3', "Les poubelles sont étanches, rigides et munies d'un couvercle, jamais en carton. On les nettoie et les désinfecte dès qu'elles sont vidées.", 'Cuisine et salle des déchets'],
                  ['2.2.3.3', 'Un pesticide qui ne respecte pas la loi fédérale sur les produits antiparasitaires est interdit.', "Numéro d'homologation sur l'étiquette"],
                ],
              },
            },
            "Ces extraits viennent de l'[aide-mémoire du MAPAQ](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf) pour les restaurateurs, édition 2026. Il ne reprend que les articles clés, et la loi a préséance en cas de différence.",
          ],
        },
        {
          heading: 'Ce que vous devez pouvoir montrer',
          blocks: [
            "Le registre des opérations (articles 2.2.5 à 2.2.8) indique la nature et la quantité des produits achetés ou reçus, la date, et le nom et l'adresse du fournisseur. L'article 2.2.6 y ajoute les produits vendus ou livrés, entre autres pour les titulaires d'un permis. Vos factures peuvent en tenir lieu si tout y est. Gardez-les au moins un an, à la disposition de l'inspecteur. Le règlement prévoit aussi des registres sur la formation en hygiène.",
            "L'aide-mémoire ne mentionne pas de registre antiparasitaire. Tenez-en un quand même, dans un cahier que toute l'équipe peut remplir :",
            {
              list: [
                "La date, l'heure et l'endroit exact, avec une photo de l'insecte ou de la crotte",
                'Les aliments jetés et les surfaces nettoyées',
                'La réparation demandée, et le jour où elle a été faite',
                "Chaque visite de l'exterminateur, avec le produit et son numéro d'homologation",
                'Un plan des lieux où chaque piège a son numéro',
              ],
            },
            "L'[Agence canadienne d'inspection des aliments](https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire) (ACIA) recommande ce genre de dossier aux entreprises qu'elle surveille. Elle rappelle que l'exploitant en reste responsable même quand un sous-traitant fait le travail. Un cahier bien tenu montre ce qui a été fait et quand. Il ne change rien à l'obligation d'avoir un lieu exempt de parasites.",
          ],
        },
        {
          heading: 'Après une mauvaise inspection',
          blocks: [
            "Quand l'inspecteur constate une infraction, il dresse un avis qui précise les correctifs à apporter. Si l'exploitant refuse de s'y conformer, il est poursuivi, et il est passible d'une amende s'il est reconnu coupable. C'est ainsi que la Ville décrit la suite sur [Données Québec](https://www.donneesquebec.ca/recherche/dataset/vmtl-inspection-aliments-contrevenants). Elle y publie la liste des établissements condamnés, avec le nom de l'exploitant et le montant de l'amende.",
            "On a fait le compte dans les [données ouvertes de la Ville](https://donnees.montreal.ca/dataset/inspection-aliments-contrevenants), version du 21 décembre 2026. Pour 2025, elles montrent 635 condamnations, toutes infractions confondues (un même établissement peut en avoir plusieurs), pour un total de 1 075 650 $. L'amende médiane est de 1 200 $. Parmi ces condamnations, 187 reposent sur le texte de l'article 2.1.2, avec une médiane de 2 000 $. Cet article vise les insectes, les rongeurs et leurs excréments, mais aussi les contaminants et les polluants. Le fichier ne dit pas combien de ces 187 cas concernaient des parasites.",
            "La poursuite peut être recommandée dès l'avis. C'est écrit sur des avis remis par la Ville en 2025 pour de la vermine, que le MAPAQ a rendus publics après des demandes d'accès à l'information. Ces avis indiquent une amende de 1 000 $ à 30 000 $ pour l'article 2.1.2. Dans les jugements de 2025 pour cet article, une seule amende est de moins de 1 000 $, et la plus élevée est de 7 000 $.",
            "L'inspecteur peut également saisir des aliments, faire arrêter un appareil ou faire cesser l'exploitation. Un établissement qui accumule les manquements peut se voir imposer un plan de mesures correctives. Son permis peut aussi être suspendu, annulé ou ne pas être renouvelé, et la liste des permis suspendus est publique, selon le [gouvernement du Québec](https://www.quebec.ca/sante/alimentation/surveillance-plaintes/inspection-etablissements-alimentaires).",
            "Ce guide donne de l'information générale. Pour une question sur votre avis, appelez l'inspection des aliments au 514 280-4300. Pour le contester, consultez un avocat.",
          ],
        },
        {
          heading: 'La tournée de la semaine',
          blocks: [
            "Faites-la à la lampe de poche, toujours le même jour, et inscrivez le résultat au cahier.",
            {
              table: {
                caption: 'Quoi chercher et quoi corriger',
                head: ['Endroit', 'Cherchez', 'Corrigez'],
                rows: [
                  ['Ligne de cuisson et plonge', "Crottes, insectes morts, graisse derrière les appareils, tuyau qui coule", "Dégagez et nettoyez jusqu'au mur, réparez la fuite"],
                  ['Drains de plancher', 'Petites mouches, dépôt, grille absente', "Nettoyez l'intérieur du drain et remettez la grille"],
                  ['Réception', 'Emballages rongés ou percés, insectes dans les boîtes', "Refusez la caisse, ou jetez ce qui est touché. Sortez les cartons vides"],
                  ['Réserve sèche', 'Traces le long des murs, vieux sacs au fond', "Gardez un passage libre au pied des murs et sortez d'abord le plus vieux stock"],
                  ['Salle des déchets', 'Bacs ouverts, liquide au sol, trous autour des tuyaux', 'Fermez les bacs, lavez le sol, faites boucher les trous'],
                ],
              },
            },
            "Des moucherons autour d'un drain peuvent venir d'une fuite sous la dalle. La page sur les [mouches phorides](pest/phorid-flies) explique comment le savoir. Pour les autres, voyez [les petites mouches](guide/small-flies).",
          ],
        },
        {
          heading: "Ce qu'il ne faut pas vaporiser en cuisine",
          blocks: [
            "Laissez l'aérosol du magasin de côté. Il disperse une partie des [coquerelles](pest/cockroaches) dans les murs. Les consignes de l'ACIA sont écrites pour les entreprises sous réglementation fédérale, et elles donnent de bons repères à un restaurant :",
            {
              list: [
                "Aucune vaporisation pendant la production. Le produit va surtout dans les fissures ou sur de petites surfaces. On lave et on rince ensuite les ustensiles et les surfaces qui touchent aux aliments.",
                "Contre les rongeurs, des pièges seulement dans les aires de préparation. L'appât, en bloc et dans une station, va dans les bureaux, la chaufferie, le coin des déchets ou dehors.",
                "Pas de lampe électrocutante là où on manipule des aliments, ni près d'une porte ou d'une fenêtre.",
              ],
            },
            "Québec demande aussi de ranger insecticides et rodenticides en lieu sûr, loin de la nourriture. Un traitement au gel-appât ou aux pièges ne demande pas de fermer tout le commerce. On travaille en dehors de vos heures d'ouverture quand c'est possible. La page [commercial](commercial) décrit le service.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Un client a vu une souris. Peut-il porter plainte?',
          answer: "Oui. La Ville reçoit les [plaintes sur un établissement alimentaire](https://montreal.ca/porter-plainte-contre-un-etablissement-alimentaire), y compris pour des rongeurs ou de la vermine à l'intérieur. Des rats ou des déchets dehors relèvent plutôt du 311.",
        },
        {
          question: 'Un chat peut-il régler le problème de souris?',
          answer: "Non. L'ACIA écrit qu'on ne peut pas se servir d'un chat ou d'un chien pour lutter contre les parasites, et le règlement québécois veut un lieu exempt d'animaux. Posez des pièges et bouchez les entrées. La page sur les [souris](pest/mice) montre où.",
        },
        {
          question: 'Quels aliments faut-il jeter?',
          answer: "Le gouvernement du Québec demande de [jeter les produits](https://www.quebec.ca/sante/alimentation/salubrite-aliments-prevention-risques/etablissements-alimentaires/approche-5m/milieu) qui semblent altérés par des animaux ou des insectes. Un sac rongé ou taché de crottes y passe au complet.",
        },
      ],
    },
    en: {
      title: 'Restaurant pest control in Montreal: what inspectors check',
      description: 'Mice or cockroaches in a restaurant? What the Montreal inspector looks for, what the Quebec regulation says, and a weekly check for your kitchen.',
      cardText: 'What the regulation says, how inspections work in Montreal and a weekly kitchen check.',
      heading: 'Cockroaches or mice in a Montreal restaurant',
      summary: 'Quebec requires a restaurant to be free of insects, rodents and their droppings. In Montreal, City inspectors do the checking. If you have just seen one, throw out any food it touched, write down the time and place, and call an exterminator before it spreads.',
      sections: [
        {
          heading: 'Who inspects, and how it works',
          blocks: [
            "On the island of Montreal, the inspector works for the City, which handles [food inspection](https://montreal.ca/en/topics/food-inspection) on behalf of MAPAQ, the Quebec ministry of agriculture, fisheries and food.",
            'Inspectors give their name and show a card. You get a report with your risk level, from low to high, next to the one from the previous visit. A low rating means visits further apart and a high one brings them back sooner, according to the [Quebec government](https://www.quebec.ca/sante/alimentation/surveillance-plaintes/inspection-etablissements-alimentaires) (page in French).',
          ],
        },
        {
          heading: 'What the regulation asks for',
          blocks: [
            {
              table: {
                caption: 'Sections of the Quebec food regulation that concern pests (our translation)',
                head: ['Section', 'What it says', 'Where to look'],
                rows: [
                  ['2.1.2', 'The premises must be free "of any kind of animal, including insects and rodents, or their excrement".', 'Behind equipment and at the back of cupboards'],
                  ['2.1.5', 'Where you prepare food, doors, windows, screens and vents are fitted so that animals cannot get in. Floors have no cracks.', 'Daylight under a door, torn screens'],
                  ['2.1.2.1', 'Food containers stay off the floor. A fixed rack sits at least 10 cm up, a movable one at least 8 cm.', 'Dry storage and walk-in cooler'],
                  ['2.1.3.3', 'Garbage cans are watertight and rigid, with a lid, and never made of cardboard. They are cleaned and disinfected as soon as they are emptied.', 'Kitchen and garbage room'],
                  ['2.2.3.3', 'A pesticide that does not meet the federal Pest Control Products Act is forbidden.', 'Registration number on the label'],
                ],
              },
            },
            'These come from the [MAPAQ handbook for restaurant operators](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf) (in French, 2026 edition). It reprints the main sections only, and the Act takes precedence if they differ.',
          ],
        },
        {
          heading: 'What you must be able to show',
          blocks: [
            "The register of operations (sections 2.2.5 to 2.2.8) shows what you bought or received and how much, the date, and the supplier's name and address. Section 2.2.6 adds products sold or delivered, for permit holders among others. Your invoices will do if they carry all of that. Keep them for at least a year, where an inspector can see them. The regulation also provides for registers on hygiene training.",
            'The handbook does not mention a pest log. Keep one anyway, in a notebook the whole team can fill in:',
            {
              list: [
                'The date, time and exact spot, with a photo of the insect or dropping',
                'Food thrown out and surfaces cleaned',
                'The repair you asked for, and the day it was done',
                'Each visit by the exterminator, with the product and its registration number',
                'A floor plan where every trap has a number',
              ],
            },
            'The [Canadian Food Inspection Agency](https://inspection.canada.ca/en/preventive-controls/pest-control) (CFIA) recommends this kind of file to the businesses it oversees. It adds that the operator stays responsible for the records even when a contractor does the work. A well-kept log shows what was done and when. It changes nothing about the duty to keep the premises free of pests.',
          ],
        },
        {
          heading: 'After a bad inspection',
          blocks: [
            'An inspector who finds a violation writes a notice listing what has to be corrected. If the operator refuses to comply, they are prosecuted and face a fine if found guilty. That is how the City describes it on [Données Québec](https://www.donneesquebec.ca/recherche/dataset/vmtl-inspection-aliments-contrevenants) (in French). It publishes the list of convicted establishments there, with the name of the operator and the amount of the fine.',
            'We counted the entries in the [City\'s open data](https://donnees.montreal.ca/dataset/inspection-aliments-contrevenants) (in French), in the version dated December 21, 2026. For 2025 it shows 635 convictions for all types of offences (one establishment can have several), with $1,075,650 in fines. The median fine is $1,200. Of those convictions, 187 rest on the wording of section 2.1.2, with a median of $2,000. That section covers insects, rodents and their droppings, and also contaminants and pollutants. The file does not say how many of the 187 cases involved pests.',
            'Prosecution can be recommended in the notice itself. That is written on notices the City issued in 2025 for vermin, which MAPAQ made public after access to information requests. Those notices show a fine of $1,000 to $30,000 for section 2.1.2. In the 2025 judgments under that section, only one fine is below $1,000, and the highest is $7,000.',
            'Inspectors can also seize food, have an appliance shut down or stop the business from operating. A place that keeps breaking the rules can have a corrective action plan imposed on it. Its permit can also be suspended, cancelled or not renewed, and the list of suspended permits is public, according to the [Quebec government](https://www.quebec.ca/sante/alimentation/surveillance-plaintes/inspection-etablissements-alimentaires) (page in French).',
            'This guide is general information. For a question about your notice, call the food inspection team at 514 280-4300. To contest it, see a lawyer.',
          ],
        },
        {
          heading: 'The weekly round',
          blocks: [
            'Do it with a flashlight, on the same day each week, and log the result.',
            {
              table: {
                caption: 'What to look for and what to fix',
                head: ['Place', 'Look for', 'Fix'],
                rows: [
                  ['Cooking line and dish pit', 'Droppings, dead insects, grease behind appliances, a leaking pipe', 'Pull things out and clean to the wall, repair the leak'],
                  ['Floor drains', 'Small flies, sludge, a missing cover', 'Clean the inside of the drain and put the cover back'],
                  ['Receiving', 'Gnawed or torn packaging, insects in the boxes', 'Refuse the case, or throw out what was touched. Take empty cartons outside'],
                  ['Dry storage', 'Marks along the walls, old bags at the back', 'Keep a clear strip at the foot of the walls and use the oldest stock first'],
                  ['Garbage room', 'Open bins, liquid on the floor, holes around pipes', 'Close the bins, wash the floor, get the holes sealed'],
                ],
              },
            },
            'Tiny flies around a drain can come from a leak under the slab. The [phorid fly](pest/phorid-flies) page explains how to tell. For the others, see [small flies](guide/small-flies).',
          ],
        },
        {
          heading: 'What not to spray in a kitchen',
          blocks: [
            'Leave the store-bought spray can alone. It scatters some of the [cockroaches](pest/cockroaches) into the walls. The CFIA writes its guidance for federally regulated businesses, and it gives a restaurant good reference points:',
            {
              list: [
                'No spraying during production. The product goes mainly into cracks or onto small spots. Utensils and food-contact surfaces are then washed and rinsed.',
                'For rodents, only traps in preparation areas. Bait, in block form and inside a station, belongs in offices, the boiler room, the garbage area or outdoors.',
                'No electric bug zapper where food is handled, or near a door or window.',
              ],
            },
            'Quebec also wants insecticides and rodenticides stored securely, away from food. Gel bait or traps do not require closing the whole business. We work outside your opening hours when we can. The [commercial](commercial) page describes the service.',
          ],
        },
      ],
      faqs: [
        {
          question: 'A customer saw a mouse. Can they file a complaint?',
          answer: 'Yes. The City takes [complaints about food establishments](https://montreal.ca/en/file-complaint-against-food-facility), including mice, rats or other pests seen inside. Rats or garbage outside go to 311.',
        },
        {
          question: 'Can a cat take care of the mice?',
          answer: 'No. The CFIA says cats and dogs cannot be used for pest control, and the Quebec regulation wants premises free of animals. Set traps and seal the entry points. The [mice](pest/mice) page shows where.',
        },
        {
          question: 'Which food has to be thrown out?',
          answer: 'The Quebec government says to [discard products](https://www.quebec.ca/sante/alimentation/salubrite-aliments-prevention-risques/etablissements-alimentaires/approche-5m/milieu) that seem to have been altered by animals or insects (page in French). A bag that is gnawed or marked with droppings goes out whole.',
        },
      ],
    },
  },
};

export default restaurantPests;
