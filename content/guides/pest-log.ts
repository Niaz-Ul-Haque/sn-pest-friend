import type { Guide } from '../types';

const pestLog: Guide = {
  published: '2026-12-27',
  updated: '2026-12-27',
  photo: 'mice',
  related: ['business/restaurants', 'business/warehouses', 'guide/commercial-contract', 'guide/grocery-pests', 'guide/restaurant-pests'],
  sources: [
    { label: "Agence canadienne d'inspection des aliments, lutte antiparasitaire", url: 'https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire' },
    { label: "Agence canadienne d'inspection des aliments, tenue de registres", url: 'https://inspection.canada.ca/fr/salubrite-alimentaire-lindustrie/plans-controle-preventif/tenue-registres' },
    { label: 'MAPAQ, aide-mémoire pour les exploitants de la restauration, 4e édition (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf' },
    { label: "Santé Canada, information sur l'utilisation des pesticides à l'intention des propriétaires et des gestionnaires d'immeubles", url: 'https://www.canada.ca/fr/sante-canada/services/publications/securite-produits/information-utilisation-pesticides-intention-proprietaires-gestionnaires-immeubles.html' },
    { label: "Gouvernement du Québec, gestion parasitaire à l'intérieur des habitations (PDF)", url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf' },
  ],
  text: {
    fr: {
      title: 'Registre de gestion parasitaire : modèle à copier',
      description: "Un modèle de registre antiparasitaire pour restaurant, épicerie ou entrepôt, chaque champ expliqué, un plan des pièges et la durée de conservation.",
      cardText: 'Le modèle à copier, le plan des pièges numérotés et la façon de lire les tendances.',
      heading: 'Registre de gestion parasitaire pour un restaurant, une épicerie ou un entrepôt',
      summary: "Un registre de gestion parasitaire comprend un en-tête, une entrée par observation et une entrée par visite de l'exterminateur. Ajoutez-y un plan où chaque piège porte un numéro. Copiez le modèle ci-dessous dans un cahier ou un fichier que toute l'équipe peut remplir.",
      sections: [
        {
          heading: 'Qui devrait en tenir un',
          blocks: [
            "L'Agence canadienne d'inspection des aliments (ACIA) recommande aux entreprises alimentaires qu'elle réglemente de noter [qui a fait la tâche, laquelle, son résultat, l'endroit, la date et l'heure](https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire). L'exploitant reste responsable de ces dossiers même quand une firme fait le travail.",
            "Au Québec, l'[aide-mémoire du MAPAQ](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf) pour la restauration et la vente au détail ne mentionne pas de registre antiparasitaire. Le règlement exige toutefois un lieu sans insectes, sans rongeurs et sans leurs excréments. Avec un registre, vous pouvez montrer à un inspecteur ce que vous avez vu et ce que vous avez fait.",
          ],
        },
        {
          heading: 'Le modèle à copier',
          blocks: [
            {
              letter: "REGISTRE DE GESTION PARASITAIRE\n\nEN-TÊTE\nÉtablissement : [nom]\nAdresse : [adresse]\nResponsable du registre : [nom]\nRemplaçant : [nom]\nEntreprise d'extermination : [nom]\nPermis C5 no : [numéro]\nTéléphone : [numéro]\nPlan des dispositifs, version du : [date]\n\nOBSERVATION (une par signalement)\nNo : [numéro]\nDate et heure : [date, heure]\nVu par : [nom]\nQuoi : [insecte, rongeur, crottes, emballage rongé, toile, odeur]\nCombien : [nombre ou estimation]\nEndroit exact : [pièce, mur, équipement, no de piège]\nPhoto : [oui ou non, nom du fichier]\nAliments ou produits touchés : [lesquels, quantité, sort]\nMesure prise : [ce qu'on a fait, par qui, à quelle heure]\nRéparation demandée : [laquelle, à qui]\nRéparation faite le : [date]\nRéglé le : [date, initiales]\n\nVISITE DE L'EXTERMINATEUR (une par visite)\nDate et heure d'arrivée et de départ : [date, heures]\nTechnicien : [nom]\nMotif : [visite prévue ou signalement no]\nAires inspectées : [liste]\nConstat : [parasite, endroits, numéros de pièges avec activité]\nProduit : [nom, numéro d'homologation, endroit]\nNe pas toucher ni revenir avant : [date et heure]\nPièges ou stations ajoutés, déplacés, retirés : [numéros]\nRecommandations : [ménage, réparations, entreposage]\nProchaine visite : [date]\nSignature du responsable : [initiales]",
            },
          ],
        },
        {
          heading: 'Chaque champ expliqué',
          blocks: [
            {
              table: {
                caption: 'Quoi écrire et à quoi ça sert',
                head: ['Champ', 'Quoi écrire', 'À quoi ça sert'],
                rows: [
                  ['Date et heure', "Le moment où quelqu'un a vu le parasite ou ses traces", 'Relier une observation à une livraison ou à un quart de travail'],
                  ['Vu par', 'Un nom', 'Savoir à qui poser des questions'],
                  ['Endroit exact', "Par exemple « derrière la friteuse, mur du fond »", "Guider l'inspection et le placement des pièges"],
                  ['Combien', 'Un nombre, même approximatif', 'Comparer une semaine à la suivante'],
                  ['Photo', 'Un gros plan avec un objet pour la taille', "Faire identifier l'insecte"],
                  ['Produits touchés', "Le lot, la quantité et ce qu'on en a fait", 'Retracer un fournisseur ou justifier une perte'],
                  ["Numéro d'homologation", "Celui qui figure sur l'étiquette du produit", 'Vérifier que le produit est homologué et renseigner un médecin au besoin'],
                  ['Réparation faite le', 'La date réelle', 'Repérer une réparation qui traîne'],
                  ['Réglé le', "La date où le responsable constate qu'il n'y a plus de signe", 'Savoir ce qui reste à régler'],
                ],
              },
            },
            "Écrivez au moment où vous voyez quelque chose, puis signez et datez. L'ACIA recommande des inscriptions [lisibles et permanentes](https://inspection.canada.ca/fr/salubrite-alimentaire-lindustrie/plans-controle-preventif/tenue-registres), sur papier ou en format électronique.",
          ],
        },
        {
          heading: 'Le plan des lieux avec les pièges numérotés',
          blocks: [
            "L'ACIA recommande de [numéroter chaque dispositif](https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire) et de l'indiquer sur un plan de l'intérieur ou de l'extérieur du bâtiment.",
            {
              steps: [
                "Dessinez le plan vu d'en haut : murs, portes, quai, réserve, cuisine, salle des déchets.",
                "Marquez les points d'eau, les drains de plancher et les trous autour des tuyaux.",
                'Placez chaque piège, station et plaque collante, avec un numéro qui ne change jamais.',
                'Collez le même numéro sur le dispositif.',
                "Datez le plan. S'il faut déplacer un piège, faites une nouvelle version et gardez l'ancienne.",
              ],
            },
            {
              table: {
                caption: 'Exemple de liste qui accompagne le plan',
                head: ['No', 'Type', 'Emplacement', 'Résultat à noter'],
                rows: [
                  ['1', 'Piège à souris', 'Porte de livraison, côté gauche', 'Prise, crotte ou rien'],
                  ['2', 'Piège à souris', 'Réserve sèche, coin arrière', 'Prise, crotte ou rien'],
                  ['3', 'Plaque collante', 'Sous la plonge', "Nombre et sortes d'insectes"],
                  ['4', 'Piège à phéromones', 'Allée des farines', 'Nombre de papillons ou de coléoptères'],
                  ['5', "Station d'appât", "Dehors, près des bacs à déchets", 'Appât mangé, intact ou abîmé'],
                ],
              },
            },
            "À l'intérieur, l'ACIA recommande d'utiliser seulement des pièges, surtout dans les aires de transformation. Selon elle, les stations d'appât peuvent aller dans les bureaux, la chaufferie, les aires de déchets ou dehors.",
          ],
        },
        {
          heading: 'Combien de temps garder le registre',
          blocks: [
            {
              table: {
                caption: "Les durées prévues par les règles, et à qui elles s'appliquent",
                head: ['Documents', 'Durée', 'À qui'],
                rows: [
                  ['Registres du plan de contrôle préventif', '2 ans (3 ans pour la transformation de conserves peu acides)', 'Entreprises tenues à ce plan par le Règlement sur la salubrité des aliments au Canada'],
                  ["Registres ou factures d'achat, de réception et de vente d'aliments", 'Au moins 1 an', 'Au Québec, les exploitants visés par les articles 2.2.5 à 2.2.8 du Règlement sur les aliments'],
                  ["Registres d'achat et d'utilisation de pesticides", '5 ans', "Le titulaire du permis C5 ou D5. Si vous engagez une firme, c'est elle."],
                ],
              },
            },
            "On n'a trouvé aucune règle québécoise qui fixe une durée pour le registre antiparasitaire d'un restaurant ou d'une épicerie. On vous conseille de le garder deux ans, pour pouvoir comparer une saison à celle de l'année d'avant. Un client, un assureur ou un programme d'audit peut demander plus longtemps.",
          ],
        },
        {
          heading: 'Lire les tendances',
          blocks: [
            "Une fois par mois, reportez les observations et les prises sur le plan. Regardez où elles se regroupent et quand.",
            {
              table: {
                caption: 'Ce que les notes peuvent vous montrer',
                head: ['Ce que vous voyez', 'Piste à vérifier', 'Quoi faire'],
                rows: [
                  ['Prises répétées au même numéro', 'Une entrée ou un nid tout près', 'Inspecter le mur, les tuyaux et le joint de la porte'],
                  ['Activité après les jours de livraison', 'Marchandise infestée à la réception', 'Ouvrir et inspecter les caisses, noter le fournisseur'],
                  ['Hausse à la même saison chaque année', 'Une porte laissée ouverte, des déchets dehors', 'Vérifier les portes et les bacs avant cette période'],
                  ['Activité qui se déplace après un traitement', 'Parasites dérangés ou nouvelle cachette', 'Le signaler à la firme avec les numéros'],
                  ['Réparation en attente depuis des semaines', 'La cause est encore là', 'Désigner une personne et fixer une date'],
                  ['Plus rien nulle part', 'Problème réglé, ou pièges oubliés', 'Vérifier que chaque numéro est encore en place'],
                ],
              },
            },
            "Montrez le plan et les notes du mois à votre exterminateur. Pour ce qu'on fait sur place, voyez les pages des [restaurants](business/restaurants) et des [entrepôts](business/warehouses).",
          ],
        },
      ],
      faqs: [
        {
          question: "La facture de l'exterminateur suffit-elle?",
          answer: "Non, mais gardez-la avec le registre. Santé Canada suggère aux gestionnaires d'immeubles de demander une facture détaillée avec le [nom et le numéro d'homologation du pesticide](https://www.canada.ca/fr/sante-canada/services/publications/securite-produits/information-utilisation-pesticides-intention-proprietaires-gestionnaires-immeubles.html). La facture ne dit rien de ce que vos employés ont vu entre deux visites, ni des réparations que vous avez faites.",
        },
        {
          question: "Où trouver le numéro d'homologation?",
          answer: "Sur l'étiquette du produit, par exemple « Numéro d'homologation 00000 LPA ». Demandez au technicien de l'écrire au registre avant de partir. Santé Canada a aussi un outil de recherche des étiquettes pour vérifier qu'un produit est homologué.",
        },
        {
          question: 'Papier ou fichier partagé?',
          answer: "Les deux conviennent. Choisissez ce que l'équipe de soir va remplir. Un cahier doit rester à un endroit que tout le monde connaît. Un fichier se consulte à distance, mais prévoyez une colonne pour le nom de la personne qui écrit.",
        },
        {
          question: 'Faut-il noter un seul insecte?',
          answer: "Oui, avec l'endroit et l'heure. Trois observations isolées au même endroit indiquent où chercher.",
        },
      ],
    },
    en: {
      title: 'Pest control log template to copy and fill in',
      description: 'A pest control log for a restaurant, grocery store or warehouse, with every field explained, a numbered trap plan and how long to keep records.',
      cardText: 'The template to copy, a numbered trap plan and how to read the trends.',
      heading: 'A pest control log for a restaurant, grocery store or warehouse',
      summary: 'A pest control log has a header, one entry for each sighting and one for each exterminator visit. Add a floor plan where every trap has a number. Copy the template below into a notebook or a file the whole team can fill in.',
      sections: [
        {
          heading: 'Who should keep one',
          blocks: [
            'The Canadian Food Inspection Agency (CFIA) recommends that the food businesses it regulates record [who did the task, which task, the result, the place, the date and the time](https://inspection.canada.ca/en/preventive-controls/pest-control). The operator stays responsible for these records even when a company does the work.',
            'In Quebec, the [MAPAQ handbook](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf) for restaurants and retailers (in French) does not mention a pest log. The regulation does require premises free of insects, rodents and their droppings. With a log, you can show an inspector what you saw and what you did about it.',
          ],
        },
        {
          heading: 'The template to copy',
          blocks: [
            {
              letter: 'PEST CONTROL LOG\n\nHEADER\nBusiness: [name]\nAddress: [address]\nPerson in charge of the log: [name]\nBackup: [name]\nPest control company: [name]\nC5 permit no.: [number]\nPhone: [number]\nDevice plan, version dated: [date]\n\nSIGHTING (one per report)\nNo.: [number]\nDate and time: [date, time]\nSeen by: [name]\nWhat: [insect, rodent, droppings, gnawed package, webbing, smell]\nHow many: [count or estimate]\nExact spot: [room, wall, equipment, trap no.]\nPhoto: [yes or no, file name]\nFood or products affected: [which, quantity, what was done]\nAction taken: [what, by whom, at what time]\nRepair requested: [which, from whom]\nRepair done on: [date]\nClosed on: [date, initials]\n\nEXTERMINATOR VISIT (one per visit)\nDate, arrival and departure times: [date, times]\nTechnician: [name]\nReason: [scheduled visit or sighting no.]\nAreas inspected: [list]\nFindings: [pest, places, trap numbers with activity]\nProduct: [name, registration number, where applied]\nDo not touch or return before: [date and time]\nTraps or stations added, moved, removed: [numbers]\nRecommendations: [cleaning, repairs, storage]\nNext visit: [date]\nSigned by the person in charge: [initials]',
            },
          ],
        },
        {
          heading: 'Every field explained',
          blocks: [
            {
              table: {
                caption: 'What to write and why',
                head: ['Field', 'What to write', 'What it is for'],
                rows: [
                  ['Date and time', 'When someone saw the pest or its traces', 'Linking a sighting to a delivery or a shift'],
                  ['Seen by', 'A name', 'Knowing who to ask for details'],
                  ['Exact spot', 'For example, "behind the fryer, back wall"', 'Guiding the inspection and trap placement'],
                  ['How many', 'A number, even a rough one', 'Comparing one week with the next'],
                  ['Photo', 'A close-up with an object for scale', 'Getting the insect identified'],
                  ['Products affected', 'Lot, quantity and what you did with it', 'Tracing a supplier or accounting for a loss'],
                  ['Registration number', 'The one on the product label', 'Checking that the product is registered and informing a doctor if needed'],
                  ['Repair done on', 'The actual date', 'Spotting a repair that drags on'],
                  ['Closed on', 'The date the person in charge finds no more signs', 'Knowing what is still open'],
                ],
              },
            },
            'Write when you see something, then sign and date it. The CFIA recommends entries that are [legible and permanent](https://inspection.canada.ca/en/food-safety-industry/preventive-control-plans/record-keeping), on paper or in digital form.',
          ],
        },
        {
          heading: 'The floor plan with numbered traps',
          blocks: [
            'The CFIA recommends [numbering every device](https://inspection.canada.ca/en/preventive-controls/pest-control) and showing it on a floor plan or an outside drawing of the building.',
            {
              steps: [
                'Draw the plan from above: walls, doors, dock, storeroom, kitchen, garbage room.',
                'Mark water points, floor drains and holes around pipes.',
                'Place every trap, station and glue board, each with a number that never changes.',
                'Stick the same number on the device.',
                'Date the plan. If a trap has to move, make a new version and keep the old one.',
              ],
            },
            {
              table: {
                caption: 'Sample list that goes with the plan',
                head: ['No.', 'Type', 'Location', 'Result to note'],
                rows: [
                  ['1', 'Mouse trap', 'Delivery door, left side', 'Catch, dropping or nothing'],
                  ['2', 'Mouse trap', 'Dry storage, back corner', 'Catch, dropping or nothing'],
                  ['3', 'Glue board', 'Under the dish sink', 'Number and kinds of insects'],
                  ['4', 'Pheromone trap', 'Flour aisle', 'Number of moths or beetles'],
                  ['5', 'Bait station', 'Outside, near the garbage bins', 'Bait eaten, untouched or spoiled'],
                ],
              },
            },
            'Indoors, the CFIA recommends using only traps, especially in processing areas. It says bait stations can go in offices, the boiler room, waste areas or outdoors.',
          ],
        },
        {
          heading: 'How long to keep the log',
          blocks: [
            {
              table: {
                caption: 'Periods set by the rules, and who they apply to',
                head: ['Records', 'Keep for', 'Who'],
                rows: [
                  ['Preventive control plan records', '2 years (3 for processing low-acid canned food)', 'Businesses that need that plan under the Safe Food for Canadians Regulations'],
                  ['Registers or invoices for food bought, received and sold', 'At least 1 year', 'In Quebec, operators covered by sections 2.2.5 to 2.2.8 of the food regulation'],
                  ['Pesticide purchase and use registers', '5 years', 'The holder of the C5 or D5 permit. If you hire a company, that is the company.'],
                ],
              },
            },
            'We found no Quebec rule that sets a period for the pest log of a restaurant or grocery store. We suggest keeping it two years, so you can compare a season with the one the year before. A customer, an insurer or an audit program may ask for longer.',
          ],
        },
        {
          heading: 'Reading the trends',
          blocks: [
            'Once a month, mark the sightings and catches on the plan. Look at where they cluster and when.',
            {
              table: {
                caption: 'What your notes can show you',
                head: ['What you see', 'What to check', 'What to do'],
                rows: [
                  ['Repeat catches at the same number', 'An entry point or nest close by', 'Inspect the wall, the pipes and the door seal'],
                  ['Activity after delivery days', 'Infested goods coming in', 'Open and inspect cases, note the supplier'],
                  ['A rise in the same season every year', 'A door left open, garbage outside', 'Check doors and bins before that time of year'],
                  ['Activity that moves after a treatment', 'Disturbed pests or a new hiding place', 'Tell the company and give the numbers'],
                  ['A repair waiting for weeks', 'The cause is still there', 'Put someone in charge and set a date'],
                  ['Nothing anywhere', 'Problem solved, or forgotten traps', 'Check that every number is still in place'],
                ],
              },
            },
            'Show the plan and the month of notes to your exterminator. For what we do on site, see the pages for [restaurants](business/restaurants) and [warehouses](business/warehouses).',
          ],
        },
      ],
      faqs: [
        {
          question: "Is the exterminator's invoice enough?",
          answer: "No, but keep it with the log. Health Canada suggests that building managers ask for an itemized invoice with the [name and registration number of the pesticide](https://www.canada.ca/en/health-canada/services/publications/product-safety/information-pesticide-use-landlords-building-managers.html). The invoice says nothing about what your staff saw between visits or the repairs you made.",
        },
        {
          question: 'Where is the registration number?',
          answer: 'On the product label, for example "Registration number 00000 PCPA". Ask the technician to write it in the log before leaving. Health Canada also has an online label search to check that a product is registered.',
        },
        {
          question: 'Paper or a shared file?',
          answer: 'Either works. Pick the one the evening shift will fill in. A notebook has to stay in a place everyone knows. A file can be read from anywhere, but add a column for the name of the person writing.',
        },
        {
          question: 'Is one insect worth writing down?',
          answer: 'Yes, with the place and time. Three single sightings at the same spot show you where to look.',
        },
      ],
    },
  },
};

export default pestLog;
