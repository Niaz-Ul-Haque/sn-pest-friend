import type { Guide } from '../types';

const groceryPests: Guide = {
  published: '2026-12-27',
  updated: '2026-12-27',
  photo: 'weevils',
  related: ['business/groceries', 'guide/pest-log', 'guide/bugs-in-food', 'pest/flour-beetles', 'guide/restaurant-pests'],
  sources: [
    { label: "Agence canadienne d'inspection des aliments, insectes vivants dans les aliments emballés", url: 'https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes' },
    { label: "Gouvernement du Québec, le milieu dans l'approche 5M", url: 'https://www.quebec.ca/sante/alimentation/salubrite-aliments-prevention-risques/etablissements-alimentaires/approche-5m/milieu' },
    { label: 'MAPAQ, aide-mémoire pour les exploitants de la restauration, 4e édition (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf' },
    { label: "Agence canadienne d'inspection des aliments, lutte antiparasitaire", url: 'https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire' },
    { label: 'Université de Californie, insectes du garde-manger à la maison (en anglais)', url: 'https://ipm.ucanr.edu/home-and-landscape/pantry-pests/' },
  ],
  text: {
    fr: {
      title: "Souris ou insectes à l'épicerie : quoi retirer des tablettes",
      description: "Souris ou insectes à l'épicerie : ce qu'il faut jeter, ce qui peut rester, comment trouver la source, quoi vérifier à la réception et chaque semaine.",
      cardText: 'Quoi retirer, comment trouver la source et quoi vérifier à chaque livraison.',
      heading: "Souris, rats et insectes dans une épicerie ou un commerce d'alimentation",
      summary: "Retirez de la vente tout produit rongé, troué, souillé par des crottes ou qui contient des insectes. Isolez ensuite les emballages voisins et inspectez-les. Cherchez la source dans le vieux stock et les livraisons récentes, et ne vaporisez rien sur les tablettes.",
      sections: [
        {
          heading: 'La première heure',
          blocks: [
            {
              steps: [
                "Retirez le produit de la vente et mettez-le dans un sac fermé. Portez des gants s'il y a des crottes.",
                'Notez le produit, le lot, la date « meilleur avant » et la tablette, puis prenez une photo.',
                'Inspectez les produits au-dessus, en dessous et de chaque côté.',
                "Gardez un échantillon scellé, loin des aliments, pour faire identifier l'insecte.",
                "Inscrivez le tout au [registre](guide/pest-log) et appelez votre exterminateur.",
              ],
            },
          ],
        },
        {
          heading: 'Quoi retirer et quoi garder',
          blocks: [
            "Le gouvernement du Québec demande d'[éliminer tout produit qui semble avoir été altéré](https://www.quebec.ca/sante/alimentation/salubrite-aliments-prevention-risques/etablissements-alimentaires/approche-5m/milieu) par des animaux ou des insectes. Le tableau couvre aussi les emballages voisins et les contenants fermés.",
            {
              table: {
                caption: 'Décider devant la tablette',
                head: ['Ce que vous avez devant vous', 'Décision', 'Pourquoi'],
                rows: [
                  ['Emballage rongé, percé ou souillé par des crottes', 'Jeter', 'Le produit semble altéré'],
                  ['Insectes, larves ou toiles dans le produit', 'Jeter, sauf un échantillon scellé', "Les insectes s'y multiplient et gagnent les produits voisins"],
                  ["Paquets voisins en papier, carton mince, plastique, aluminium ou cellophane, qui semblent intacts", "Isoler, inspecter et jeter au moindre signe d'insectes", "Des insectes peuvent [pénétrer dans ces emballages fermés](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes)"],
                  ['Bocal ou conserve intact et propre', 'Peut rester, une fois la tablette nettoyée', 'Le verre et le métal bien fermés protègent le contenu'],
                  ['Bocal ou conserve avec crottes ou urine', 'Mettre de côté, et jeter dans le doute', 'La surface est contaminée'],
                  ['Bac de vrac avec des insectes', 'Jeter le contenu, puis laver et sécher le bac', 'Un nouveau lot versé par-dessus serait vite infesté'],
                  ['Appât à rongeurs vieux ou infesté', 'Faire retirer par la firme', 'Des insectes du garde-manger peuvent s\'y reproduire'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Trouver la source',
          blocks: [
            "Les insectes peuvent arriver dans un aliment [à n'importe quelle étape](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes), de la récolte au magasin. N'accusez pas le fournisseur avant d'avoir regardé chez vous.",
            {
              list: [
                'Le stock le plus vieux : fonds de tablettes, palettes en réserve, articles saisonniers.',
                "Les emballages ouverts ou abîmés, et les retours de clients.",
                'La nourriture pour animaux et les graines pour oiseaux.',
                'La farine et les céréales tombées sous les tablettes et dans les coins.',
                "Les nids d'insectes ou de rongeurs derrière les équipements.",
              ],
            },
            "Des pièges à phéromones aident à repérer les insectes qui restent une fois la source retirée. L'Université de Californie, dans une [page écrite pour la maison](https://ipm.ucanr.edu/home-and-landscape/pantry-pests/) (en anglais), dit de les placer là où était l'infestation et de les vérifier chaque semaine. Un piège fait pour la pyrale indienne n'attire pas les coléoptères, alors lisez l'emballage. Si de nouvelles prises arrivent, inspectez encore les produits. Pour reconnaître l'insecte, voyez [les bibittes dans la farine et le riz](guide/bugs-in-food) et les [triboliums](pest/flour-beetles).",
          ],
        },
        {
          heading: 'La réception et la rotation des stocks',
          blocks: [
            {
              list: [
                "Ouvrez et regardez les caisses à l'arrivée : trous, traces de dents, toiles, insectes. Refusez ce qui est suspect.",
                'Posez la marchandise sur des tablettes ou des palettes. Pour les contenants d\'aliments, le règlement exige au moins 10 cm du sol sur un support fixe et au moins 8 cm sur un support amovible (article 2.1.2.1).',
                "Laissez une allée libre et propre le long des murs, de couleur pâle si possible, pour voir les crottes.",
                'Placez le plus vieux stock en avant et le nouveau lot derrière.',
                "Gardez vos factures au moins un an. Elles peuvent tenir lieu de registre si elles donnent les renseignements demandés aux articles 2.2.5 et 2.2.6, dont la nature et la quantité des produits, la date et le nom et l'adresse du fournisseur (articles 2.2.7 et 2.2.8).",
              ],
            },
            "Ces conseils viennent de l'[ACIA](https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire) et de l'[aide-mémoire du MAPAQ](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf). L'article 2.1.2 exige un lieu sans insectes, sans rongeurs et sans excréments, et l'article 2.2.3.3 interdit un pesticide qui ne respecte pas la loi fédérale. Notre guide pour les [restaurants](guide/restaurant-pests) explique l'inspection à Montréal.",
          ],
        },
        {
          heading: 'Si vous voyez des souris ou des rats',
          blocks: [
            "Cherchez des crottes, des emballages abîmés, des marques de dents et une odeur animale, surtout le long des murs et près du quai. À l'intérieur, l'ACIA recommande d'utiliser seulement des pièges, surtout là où on transforme des aliments. Les stations d'appât numérotées vont dans les aires sans aliments ou dehors.",
            "Avant de nettoyer des crottes, lisez [comment les ramasser sans balayer](guide/mouse-or-rat-droppings). Pour les insectes rampants autour des comptoirs, voyez les [coquerelles](pest/cockroaches).",
          ],
        },
        {
          heading: 'Quoi dire au fournisseur',
          blocks: [
            "Écrivez le jour même et tenez-vous-en aux faits. Si vous gardez la caisse jusqu'à sa réponse, scellez-la, écrivez « Ne pas vendre » dessus et rangez-la loin des aliments. Si vous n'avez pas d'endroit pour l'isoler, jetez-la et gardez les photos et l'échantillon.",
            {
              letter: "Objet : marchandise avec des insectes ou abîmée, facture [numéro]\n\nBonjour,\n\nNous avons constaté [ce que vous avez vu] sur la marchandise suivante.\n\nProduit : [nom]\nLot et date « meilleur avant » : [numéros]\nQuantité touchée : [quantité]\nReçue le : [date]\nConstaté le : [date et heure], à [endroit : réception, réserve, tablette]\n\nDes photos sont jointes et un échantillon scellé est conservé.\n\nMerci de nous dire d'ici le [date] si vous reprenez la marchandise ou si vous émettez une note de crédit, et si d'autres clients ont signalé ce lot.\n\n[Nom, commerce, téléphone]",
            },
          ],
        },
        {
          heading: 'La tournée de la semaine, à cocher',
          blocks: [
            {
              checklist: [
                'Réception : caisses en attente, porte fermée, joint en bon état.',
                'Vrac : couvercles, fonds de bacs, résidus sous les distributeurs.',
                "Allées de farine, de céréales, de riz, de noix et d'épices : toiles et petits trous.",
                'Nourriture pour animaux et graines : sacs fendus, insectes dans les plis.',
                'Tablettes du bas et dessous des présentoirs : miettes et crottes.',
                'Réserve : le plus vieux stock en avant, allée libre au mur.',
                'Fruits, boulangerie et comptoirs : petites mouches, drains propres.',
                'Déchets : bacs fermés, sol lavé.',
                'Pièges et stations : chaque numéro en place, résultat noté au registre.',
              ],
            },
            "Ce qu'on fait en magasin est décrit sur la page des [épiceries](business/groceries).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Peut-on congeler le produit et le remettre en vente?',
          answer: "Non. Un produit qui semble altéré par des insectes doit être éliminé, selon le gouvernement du Québec. La congélation est un conseil pour la maison, pour des aliments que vous allez manger vous-même.",
        },
        {
          question: 'Un client rapporte un paquet avec des insectes. Que faire?',
          answer: "Reprenez le paquet dans un sac fermé, notez le lot et inspectez le même lot sur la tablette et en réserve. L'ACIA demande qu'on lui [signale les insectes vivants](https://inspection.canada.ca/fr/salubrite-alimentaire-consommateurs/fiches-renseignements/produits-risques/problemes-courants-aliments/insectes-vivants-aliments-emballes) trouvés dans un aliment. Prévenez aussi votre fournisseur.",
        },
        {
          question: 'Ces insectes sont-ils dangereux?',
          answer: "L'ACIA écrit que des insectes vivants dans un aliment entreposé ne présentent pas de risque pour la santé. L'Université de Californie signale toutefois que les poils d'un coléoptère des entrepôts (Trogoderma variabile) peuvent irriter la bouche, la gorge et le tube digestif. Retirez le produit infesté de la vente, peu importe l'insecte.",
        },
        {
          question: 'Peut-on vaporiser les tablettes?',
          answer: "Non. L'Université de Californie ne recommande pas d'insecticide contre les insectes du garde-manger. Trouvez et retirez ce qui les nourrit, passez l'aspirateur dans les fentes et lavez les tablettes.",
        },
      ],
    },
    en: {
      title: 'Mice or bugs in a grocery store: what to pull off shelves',
      description: 'Mice or bugs in a grocery store: what to throw out, what can stay, how to find the source, what to check at receiving and every week.',
      cardText: 'What to pull, how to find the source and what to check at each delivery.',
      heading: 'Mice, rats and insects in a grocery store or food shop',
      summary: 'Take off sale anything gnawed, punctured, soiled with droppings or with insects in it. Then set the neighbouring packages aside and inspect them. Look for the source in old stock and recent deliveries, and do not spray anything on the shelves.',
      sections: [
        {
          heading: 'The first hour',
          blocks: [
            {
              steps: [
                'Take the product off sale and put it in a closed bag. Wear gloves if there are droppings.',
                'Note the product, lot, best-before date and shelf, then take a photo.',
                'Inspect the products above, below and on each side.',
                'Keep a sealed sample, away from food, so the insect can be identified.',
                'Write it all in the [log](guide/pest-log) and call your exterminator.',
              ],
            },
          ],
        },
        {
          heading: 'What to pull and what can stay',
          blocks: [
            'The Quebec government says to [discard any product that seems to have been altered](https://www.quebec.ca/sante/alimentation/salubrite-aliments-prevention-risques/etablissements-alimentaires/approche-5m/milieu) by animals or insects (page in French). The table also covers neighbouring packs and sealed containers.',
            {
              table: {
                caption: 'Deciding at the shelf',
                head: ['What is in front of you', 'Decision', 'Why'],
                rows: [
                  ['Package gnawed, punctured or soiled with droppings', 'Throw out', 'The product looks altered'],
                  ['Insects, larvae or webbing in the product', 'Throw out, except a sealed sample', 'Insects multiply there and move to other food'],
                  ['Neighbouring paper, thin cardboard, plastic, foil or cellophane packs that look intact', 'Isolate, inspect and throw out at the slightest sign of insects', 'Insects can [get into these sealed packages](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food)'],
                  ['Jar or can, intact and clean', 'Can stay, once the shelf is cleaned', 'Tightly closed glass and metal protect the contents'],
                  ['Jar or can with droppings or urine on it', 'Set aside, and discard if in doubt', 'The surface is contaminated'],
                  ['Bulk bin with insects', 'Throw out the contents, then wash and dry the bin', 'A new lot poured on top would soon be infested'],
                  ['Old or infested rodent bait', 'Have the company remove it', 'Pantry insects can breed in it'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Finding the source',
          blocks: [
            'Insects can get into food [at any step](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food) between harvest and store. Look at your own stock before you blame the supplier.',
            {
              list: [
                'The oldest stock: backs of shelves, pallets in storage, seasonal items.',
                'Opened or damaged packages, and returns from customers.',
                'Pet food and birdseed.',
                'Spilled flour and cereal under shelving and in corners.',
                'Insect or rodent nests behind equipment.',
              ],
            },
            'Pheromone traps help you detect insects that remain once the source is gone. The University of California, on a [page written for homes](https://ipm.ucanr.edu/home-and-landscape/pantry-pests/), says to place them where the infestation was and check them every week. A trap made for Indian meal moths will not attract beetles, so read the package. If new catches turn up, inspect the products again. To identify the insect, see [bugs in flour and rice](guide/bugs-in-food) and [flour beetles](pest/flour-beetles).',
          ],
        },
        {
          heading: 'Receiving and stock rotation',
          blocks: [
            {
              list: [
                'Open and look at cases as they arrive: holes, tooth marks, webbing, insects. Refuse anything suspect.',
                'Put goods on shelves or pallets. For food containers, the regulation requires at least 10 cm off the floor on a fixed rack and at least 8 cm on a movable one (section 2.1.2.1).',
                'Leave a clear, clean aisle along the walls, light in colour if possible, so droppings show.',
                'Put the oldest stock in front and the new lot behind it.',
                'Keep your invoices for at least one year. They can serve as the register if they carry what sections 2.2.5 and 2.2.6 ask for, including what and how much, the date and the name and address of the supplier (sections 2.2.7 and 2.2.8).',
              ],
            },
            'This advice comes from the [CFIA](https://inspection.canada.ca/en/preventive-controls/pest-control) and the [MAPAQ handbook](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf) (in French). Section 2.1.2 requires premises free of insects, rodents and droppings, and section 2.2.3.3 forbids a pesticide that does not meet the federal act. Our [restaurant guide](guide/restaurant-pests) explains inspections in Montreal.',
          ],
        },
        {
          heading: 'If you see mice or rats',
          blocks: [
            'Look for droppings, damaged packaging, tooth marks and an animal smell, especially along walls and near the dock. Indoors, the CFIA recommends using only traps, especially where food is processed. Numbered bait stations go in areas without food or outdoors.',
            'Before you clean up droppings, read [how to pick them up without sweeping](guide/mouse-or-rat-droppings). For crawling insects around the counters, see [cockroaches](pest/cockroaches).',
          ],
        },
        {
          heading: 'What to tell the supplier',
          blocks: [
            'Write the same day and stick to the facts. If you keep the case until they answer, seal it, write "Do not sell" on it and store it away from food. If you have nowhere to isolate it, throw it out and keep the photos and the sample.',
            {
              letter: 'Subject: damaged or infested goods, invoice [number]\n\nHello,\n\nWe found [what you saw] on the following goods.\n\nProduct: [name]\nLot and best-before date: [numbers]\nQuantity affected: [quantity]\nReceived on: [date]\nNoticed on: [date and time], at [place: receiving, storage, shelf]\n\nPhotos are attached and we are keeping a sealed sample.\n\nPlease tell us by [date] whether you will take the goods back or issue a credit note, and whether other customers have reported this lot.\n\n[Name, business, phone]',
            },
          ],
        },
        {
          heading: 'Weekly walkthrough checklist',
          blocks: [
            {
              checklist: [
                'Receiving: waiting cases, door closed, seal in good shape.',
                'Bulk: lids, bottoms of bins, residue under dispensers.',
                'Flour, cereal, rice, nut and spice aisles: webbing and tiny holes.',
                'Pet food and seed: split bags, insects in the folds.',
                'Bottom shelves and under displays: crumbs and droppings.',
                'Storeroom: oldest stock at the front, clear aisle along the wall.',
                'Produce, bakery and counters: small flies, clean drains.',
                'Garbage: bins closed, floor washed.',
                'Traps and stations: every number in place, result written in the log.',
              ],
            },
            'What we do in a store is described on the [grocery stores](business/groceries) page.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can we freeze the product and put it back on sale?',
          answer: 'No. The Quebec government says a product that seems altered by insects has to be discarded. Freezing is advice for the home, for food you are going to eat yourself.',
        },
        {
          question: 'A customer brought back a package with insects. What now?',
          answer: 'Take the package in a closed bag, note the lot and check the same lot on the shelf and in storage. The CFIA asks that [live insects in food be reported](https://inspection.canada.ca/en/food-safety-consumers/fact-sheets/specific-products-and-risks/commonly-occurring-issues-food/live-insects-packaged-food) to it. Tell your supplier as well.',
        },
        {
          question: 'Are these insects dangerous?',
          answer: 'The CFIA says live insects in stored food do not pose a health risk. The University of California does note that hairs from the warehouse beetle can irritate the mouth, throat and digestive tract. Take the infested product off sale, whichever insect it is.',
        },
        {
          question: 'Can we spray the shelves?',
          answer: 'No. The University of California does not recommend insecticides for pantry pests. Find and remove what feeds them, vacuum the cracks and wash the shelves.',
        },
      ],
    },
  },
};

export default groceryPests;
