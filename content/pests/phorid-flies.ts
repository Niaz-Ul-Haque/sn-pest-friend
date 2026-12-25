import type { Pest } from '../types';

const phoridFlies: Pest = {
  updated: '2026-12-25',
  related: ['guide/small-flies', 'pest/drain-flies', 'guide/restaurant-pests', 'guide/dead-mouse-smell', 'commercial'],
  sources: [
    { label: 'North Carolina State University Extension, phorid flies', url: 'https://content.ces.ncsu.edu/phorid-flies' },
    { label: 'Mississippi State University Extension, phorid flies', url: 'https://extension.msstate.edu/newsletters/bugs-eye-view/2022/phorid-flies-vol-8-no-6' },
    { label: 'University of Maryland Extension, phorid fly', url: 'https://extension.umd.edu/resource/phorid-fly' },
    { label: 'University of Kentucky Entomology, small flies', url: 'https://entomology.mgcafe.uky.edu/ef657' },
    { label: "Ville de Montréal, réparation d'un branchement d'égout", url: 'https://montreal.ca/demarches/demander-la-reparation-dun-branchement-degout' },
    { label: 'MAPAQ, exploitants de la restauration (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf' },
  ],
  text: {
    fr: {
      title: "Phoride : la petite mouche qui court et d'où elle vient",
      description: "Une petite mouche au dos bossu qui court avant de voler? Elle naît dans une matière pourrie ou un drain brisé. Voyez dans quel ordre chercher la source.",
      heading: 'Phorides, les petites mouches qui courent',
      summary: "Le phoride est une mouche d'environ 3 mm, au dos bossu, qui court sur le comptoir au lieu de s'envoler. Ses larves vivent dans une matière humide qui pourrit. Cherchez d'abord une patate oubliée ou une poubelle sale. Si rien n'explique les mouches, faites inspecter les drains.",
      imageCaption: 'Vu de côté, le phoride a le dos bossu.',
      facts: [
        { label: 'Taille', value: 'Environ 3 mm' },
        { label: 'À quoi le reconnaître', value: "Il court avant de s'envoler" },
        { label: "De l'œuf à l'adulte", value: 'Environ 10 jours au chaud' },
        { label: 'Pique', value: 'Non' },
      ],
      signs: [
        {
          title: 'Elle file en zigzag sur le comptoir',
          text: "Approchez le doigt. Une mouche à fruits décolle aussitôt, un phoride se sauve en courant par à-coups.",
        },
        {
          title: "Des mouches en grand nombre au rez-de-chaussée",
          text: "Quand elles sont très nombreuses au premier niveau d'un bâtiment, ça peut indiquer un drain ou un égout brisé en dessous, selon l'Université du Maryland.",
        },
        {
          title: 'Elles reviennent après le ménage',
          text: "La cuisine est propre et il y en a encore. La source est probablement cachée sous un appareil, dans un drain ou dans un mur.",
        },
        {
          title: "De petites coques ovales près d'une fente",
          text: "Ce sont des pupes d'environ 4 mm. Elles se trouvent tout près de l'endroit où les larves ont mangé.",
        },
      ],
      actNow: [
        "Sortez toutes les patates et tous les oignons. Un seul légume pourri au fond d'un sac suffit.",
        "Videz et lavez la poubelle, le bac brun et le bac de recyclage, y compris le fond.",
        "Tirez le frigo et la cuisinière. Ramassez la nourriture tombée et nettoyez le plateau d'égouttement du frigo.",
        "Regardez du côté de la litière, des vieux bouquets, des plantes mortes et de la vadrouille restée mouillée dans son seau.",
        "Posez un piège collant dans chaque pièce. Celui qui se remplit le plus vite indique où continuer.",
      ],
      treatment: [
        "Un insecticide tue les adultes que vous voyez et laisse les larves dans leur source. L'[Université d'État du Mississippi](https://extension.msstate.edu/newsletters/bugs-eye-view/2022/phorid-flies-vol-8-no-6) le juge peu utile contre les phorides. Si les gestes d'aujourd'hui n'ont rien donné, continuez dans cet ordre :",
        {
          steps: [
            "Testez tous les drains en même temps avec un ruban adhésif transparent. La page sur les [mouches de drain](pest/drain-flies) explique le test et le nettoyage à la brosse.",
            "Inspectez les endroits humides : base de la toilette, dessous des éviers, vide sanitaire, murs du sous-sol.",
            "Demandez-vous si une bête a pu mourir dans un mur. Notre guide sur l'[odeur de souris morte](guide/dead-mouse-smell) aide à la repérer.",
            "Si les pièges pointent vers un plancher de béton et que tout le reste est propre, appelez un plombier. Il passe une caméra dans le drain ou y envoie de la fumée, qui ressort par les mêmes fentes que les mouches.",
          ],
        },
        "Appelez-nous si vous avez fait le tour sans trouver, ou tout de suite si vous servez de la nourriture. On identifie la mouche, on cherche la source avec vous et on vous dit si c'est plutôt un travail de plombier.",
      ],
      identification: [
        "Le phoride est noir, brun ou jaunâtre, avec de longues pattes arrière aplaties. La bosse se trouve juste derrière la tête et se voit mieux de côté. Il en existe beaucoup d'espèces, et un inventaire publié en 2019 en compte [135 au Canada](https://pmc.ncbi.nlm.nih.gov/articles/PMC6355757/).",
        {
          table: {
            caption: 'Phoride, mouche à fruits ou mouche de drain',
            head: ['Indice', 'Phoride', 'Mouche à fruits', 'Mouche de drain'],
            rows: [
              ['Apparence', 'Dos bossu, noir à jaunâtre', 'Brun clair', 'Grise, poilue'],
              ['Taille', 'Environ 3 mm', 'Environ 3 mm', '3 à 5 mm'],
              ['Si on la dérange', 'Court en zigzag', "S'envole et plane", 'Volette sur une courte distance'],
              ['Première source à vérifier', 'Légume pourri, poubelle, fuite', '[Fruits et recyclage](pest/fruit-flies)', '[Dépôt dans le drain](pest/drain-flies)'],
            ],
          },
        },
        "Sur une photo, regardez aussi les yeux. Ceux du phoride sont foncés, ceux de la mouche à fruits sont souvent rouges. Le guide des [petites mouches](guide/small-flies) ajoute le moucheron des plantes à la comparaison.",
      ],
      lifecycle: [
        { title: 'Œuf', text: "Il mesure 0,5 mm. Une femelle peut en pondre plus de 700 au cours de sa vie." },
        { title: 'Larve', text: "Blanche à grise, jusqu'à 10 mm. Elle mange dans la matière humide où elle est née." },
        { title: 'Pupe', text: 'Une coque ovale de 4 mm. Le stade dure environ une semaine.' },
        { title: 'Adulte', text: "Il apparaît environ 10 jours après la ponte, plus tard s'il fait frais, et vit un ou deux mois." },
      ],
      hidingPlaces: [
        'Sac de patates ou d\'oignons oublié',
        'Fond de poubelle et de bac brun',
        "Plateau d'égouttement du frigo ou du climatiseur",
        'Broyeur à déchets et drain de plancher',
        'Souris, rat ou oiseau mort dans une cavité',
        'Terre mouillée sous un drain brisé',
      ],
      health: [
        "Le phoride ne pique pas et, dans une maison, c'est surtout une nuisance. Il marche toutefois sur des matières en décomposition et peut ensuite déposer des bactéries sur les aliments ou le comptoir. Couvrez la nourriture et lavez les surfaces jusqu'à ce que la source soit enlevée.",
        "Ne versez pas d'eau de Javel dans le drain. Selon l'Université d'État de Caroline du Nord, elle ne tue pas les larves et peut réagir dangereusement avec d'autres produits dans le tuyau. En cas d'exposition, appelez le Centre antipoison du Québec au 1 800 463-5060, ou le 911 si quelqu'un respire mal.",
      ],
      prevention: [
        { title: 'Rangez les légumes à la vue', text: "Un panier ouvert se vérifie d'un coup d'œil, un sac au fond de l'armoire se fait oublier." },
        { title: 'Lavez aussi la poubelle', text: 'Le jus collé au fond de la poubelle nourrit des larves même quand le sac est neuf.' },
        { title: 'Réparez les petites fuites', text: "Un plancher mouillé sous l'évier ou la toilette leur suffit." },
        { title: 'Faites sécher la vadrouille', text: 'Suspendez-la et videz le seau après chaque usage.' },
      ],
      extraSections: [
        {
          heading: 'Un drain brisé sous la dalle : qui répare et qui paie',
          blocks: [
            "C'est le cas le plus difficile à régler, mais il est bien plus rare qu'un sac de patates oublié. L'eau d'égout imbibe la terre sous le béton et les mouches montent par les fissures. Il faut ouvrir la dalle, réparer le tuyau et retirer toute la terre souillée. Aucun produit ne remplace ces travaux.",
            "À Montréal, le propriétaire de l'immeuble est responsable du branchement d'égout [jusqu'à l'égout municipal, sous la rue](https://montreal.ca/demarches/demander-la-reparation-dun-branchement-degout). Un drain brisé sous la dalle est donc à sa charge. La Ville intervient seulement sur la partie située sous le domaine public, pour un bris de structure et à certaines conditions. Elle demande un rapport d'inspection et une vidéo faits par une entreprise de plomberie accréditée, aux frais du propriétaire.",
            "Si vous louez, envoyez au propriétaire des photos des pièges et la liste de ce que vous avez déjà nettoyé.",
          ],
        },
        {
          heading: 'Des phorides dans un restaurant',
          blocks: [
            "Le règlement québécois exige qu'un lieu où l'on prépare des aliments soit [exempt d'insectes](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf). Commencez par ces endroits, le soir après la fermeture :",
            {
              list: [
                "Sous les pattes des appareils, où les débris s'accumulent dans de petites fentes.",
                'Sous les tuiles fissurées ou dont le coulis a disparu.',
                "Dans les drains de plancher et le broyeur.",
                'Autour des poubelles et du conteneur dehors.',
              ],
            },
            "Des nettoyants microbiens, dans l'eau de lavage et les drains, dissolvent les dépôts dans les fentes. Notre page pour les [commerces](commercial) explique comment on travaille autour de vos heures.",
          ],
        },
      ],
      faqs: [
        {
          question: "J'ai trouvé la source. Pourquoi y a-t-il encore des mouches?",
          answer: "Les pupes déjà formées continuent d'éclore pendant environ une semaine, et un adulte peut vivre un ou deux mois. Gardez un piège collant en place. S'il en attrape de moins en moins, vous avez trouvé la bonne source.",
        },
        {
          question: 'Est-ce que je dois appeler un plombier ou un exterminateur?',
          answer: "Un plombier s'il y a une odeur d'égout, si le plancher est mouillé ou si les pièges se remplissent près d'une dalle fissurée. Un exterminateur si vous ne savez pas quelle mouche vous avez ou d'où elle sort.",
        },
        {
          question: 'Est-ce que les phorides viennent de dehors?',
          answer: "Quelques-uns, oui, par une porte ou une fenêtre ouverte. Quand il y en a tous les jours à l'intérieur, l'Université d'État du Mississippi considère qu'ils s'y reproduisent presque à coup sûr.",
        },
        {
          question: 'Combien coûte une visite pour des phorides?',
          answer: "Tout dépend de l'endroit où se cache la source. Appelez au 514 582-4400 et dites-nous ce que vous avez déjà vérifié. L'inspection est gratuite, et on fixe le prix quand on a trouvé d'où viennent les mouches.",
        },
      ],
    },
    en: {
      title: 'Phorid flies: the small fly that runs, and its source',
      description: 'A small humpback fly that runs before it flies? It breeds in something rotting or in a broken drain. See what to check first, and when to call a plumber.',
      heading: 'Phorid flies, the small flies that run',
      summary: 'A phorid fly is about 3 mm long, has a humped back and runs across the counter instead of flying off. Its larvae live in damp, rotting material. Look first for a forgotten potato or a dirty garbage can. If nothing explains the flies, have the drains inspected.',
      imageCaption: 'Seen from the side, a phorid fly has a humped back.',
      facts: [
        { label: 'Size', value: 'About 3 mm' },
        { label: 'How to tell', value: 'It runs before it flies' },
        { label: 'Egg to adult', value: 'About 10 days when warm' },
        { label: 'Bites', value: 'No' },
      ],
      signs: [
        {
          title: 'It zigzags across the counter',
          text: 'Bring a finger close. A fruit fly takes off at once, and a phorid fly runs away in short bursts.',
        },
        {
          title: 'Large numbers on the ground floor',
          text: 'A great many on the first level of a building may point to a broken drain or sewer line underneath, according to the University of Maryland.',
        },
        {
          title: 'They come back after you clean',
          text: 'The kitchen is clean and you still have flies. The source is probably hidden under an appliance, in a drain or inside a wall.',
        },
        {
          title: 'Small oval shells near a crack',
          text: 'These are pupae, about 4 mm long. They sit very close to where the larvae were feeding.',
        },
      ],
      actNow: [
        'Take out all the potatoes and onions. One rotten vegetable at the bottom of a bag is enough.',
        'Empty and wash the garbage can, the compost bin and the recycling bin, bottoms included.',
        'Pull out the fridge and stove. Pick up fallen food and clean the drip pan under the fridge.',
        'Check the litter box, old bouquets, dead plants and any mop left wet in its bucket.',
        'Put a sticky trap in every room. The one that fills fastest tells you where to keep looking.',
      ],
      treatment: [
        'An insecticide kills the adults you can see and leaves the larvae in their source. [Mississippi State University](https://extension.msstate.edu/newsletters/bugs-eye-view/2022/phorid-flies-vol-8-no-6) says it is of little use against phorid flies. If today\'s steps turned up nothing, continue in this order:',
        {
          steps: [
            'Test all the drains at the same time with clear tape. The [drain fly](pest/drain-flies) page explains the test and how to clean with a brush.',
            'Inspect the damp spots: base of the toilet, under the sinks, crawl space, basement walls.',
            'Ask yourself whether an animal could have died in a wall. Our guide to [dead mouse smell](guide/dead-mouse-smell) helps you find it.',
            'If the traps point to a concrete floor and everything else is clean, call a plumber. They run a camera down the drain or fill it with smoke, which comes out of the same cracks as the flies.',
          ],
        },
        'Call us if you have checked everything and found nothing, or right away if you serve food. We identify the fly, look for the source with you and tell you if it is a job for a plumber instead.',
      ],
      identification: [
        'A phorid fly is black, brown or yellowish, with long, flat back legs. The hump is right behind the head and shows best from the side. There are many species, and an inventory published in 2019 lists [135 in Canada](https://pmc.ncbi.nlm.nih.gov/articles/PMC6355757/).',
        {
          table: {
            caption: 'Phorid fly, fruit fly or drain fly',
            head: ['Clue', 'Phorid fly', 'Fruit fly', 'Drain fly'],
            rows: [
              ['Appearance', 'Humped back, black to yellowish', 'Light brown', 'Grey, fuzzy'],
              ['Size', 'About 3 mm', 'About 3 mm', '3 to 5 mm'],
              ['If you disturb it', 'Runs in a zigzag', 'Takes off and hovers', 'Flutters a short way'],
              ['First source to check', 'Rotten vegetable, garbage, leak', '[Fruit and recycling](pest/fruit-flies)', '[Slime in the drain](pest/drain-flies)'],
            ],
          },
        },
        'In a photo, look at the eyes too. A phorid fly has dark eyes, and a fruit fly often has red ones. The guide to [small flies](guide/small-flies) adds houseplant gnats to the comparison.',
      ],
      lifecycle: [
        { title: 'Egg', text: 'It is 0.5 mm long. One female can lay more than 700 over her life.' },
        { title: 'Larva', text: 'White to grey, up to 10 mm. It eats in the damp material where it hatched.' },
        { title: 'Pupa', text: 'An oval shell 4 mm long. This stage lasts about a week.' },
        { title: 'Adult', text: 'It appears about 10 days after the egg is laid, later if it is cool, and lives for one or two months.' },
      ],
      hidingPlaces: [
        'A forgotten bag of potatoes or onions',
        'The bottom of garbage and compost bins',
        'The drip pan of a fridge or air conditioner',
        'Garburators and floor drains',
        'A dead mouse, rat or bird in a cavity',
        'Wet soil under a broken drain',
      ],
      health: [
        'Phorid flies do not bite, and in a home they are mostly a nuisance. They do walk on decaying matter and can then leave bacteria on food or counters. Cover food and wash surfaces until the source is gone.',
        'Do not pour bleach down the drain. According to North Carolina State University, it does not kill the larvae and can react dangerously with other products in the pipe. If someone is exposed, call the Quebec Poison Control Centre at 1 800 463-5060, or 911 if they have trouble breathing.',
      ],
      prevention: [
        { title: 'Keep vegetables in sight', text: 'You can check an open basket at a glance, while a bag at the back of a cupboard gets forgotten.' },
        { title: 'Wash the garbage can too', text: 'Juice stuck to the bottom of the garbage can feeds larvae even when the bag is new.' },
        { title: 'Fix small leaks', text: 'A wet floor under the sink or toilet is enough for them.' },
        { title: 'Let the mop dry', text: 'Hang it up and empty the bucket after each use.' },
      ],
      extraSections: [
        {
          heading: 'A broken drain under the slab: who fixes it and who pays',
          blocks: [
            'This is the hardest case to fix, but it is much rarer than a forgotten bag of potatoes. Sewage soaks the soil under the concrete, and the flies come up through the cracks. The slab has to be opened, the pipe repaired and all the contaminated soil removed. No product replaces that work.',
            'In Montreal, the building owner is responsible for the sewer connection [all the way to the municipal sewer under the street](https://montreal.ca/en/how-to/apply-to-have-sewer-connection-repaired). That makes a broken drain under the slab theirs to pay for. The city only acts on the part under public property, for structural damage and under certain conditions. It asks for an inspection report and a video from an accredited plumbing company, at the owner\'s expense.',
            'If you rent, send your landlord photos of the traps and a list of what you have already cleaned.',
          ],
        },
        {
          heading: 'Phorid flies in a restaurant',
          blocks: [
            'Quebec regulations require a place where food is prepared to be [free of insects](https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/agriculture-pecheries-alimentation/alimentation/salubrite/MR_Exploitants_Restauration_MAPAQ.pdf). Start with these spots, in the evening after closing:',
            {
              list: [
                'Under the feet of equipment, where debris builds up in small crevices.',
                'Under tiles that are cracked or have lost their grout.',
                'In floor drains and the garburator.',
                'Around the garbage cans and the dumpster outside.',
              ],
            },
            'Microbial cleaners, used in mop water and drains, break down the buildup in crevices. Our page for [businesses](commercial) explains how we work around your hours.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I found the source. Why are there still flies?',
          answer: 'Pupae that have already formed keep hatching for about a week, and an adult can live for one or two months. Leave a sticky trap out. If it catches fewer and fewer, you found the right source.',
        },
        {
          question: 'Should I call a plumber or an exterminator?',
          answer: 'A plumber if you smell sewage, if the floor is wet or if the traps fill up near a cracked slab. An exterminator if you do not know which fly you have or where it is coming from.',
        },
        {
          question: 'Do phorid flies come in from outside?',
          answer: 'A few do, through an open door or window. When you see them indoors every day, Mississippi State University considers it almost certain that they are breeding inside.',
        },
        {
          question: 'How much does a visit for phorid flies cost?',
          answer: 'It depends on where the source is hiding. Call 514 582-4400 and tell us what you have already checked. The inspection is free, and we set the price once we know where the flies come from.',
        },
      ],
    },
  },
};

export default phoridFlies;
