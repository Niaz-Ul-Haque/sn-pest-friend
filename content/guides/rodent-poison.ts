import type { Guide } from '../types';

const rodentPoison: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'mice',
  related: ['pest/mice', 'pest/rats', 'guide/mouse-traps', 'guide/mice-in-walls', 'guide/seal-out-mice'],
  sources: [
    { label: 'Santé Canada, rodenticides, questions et réponses', url: 'https://www.canada.ca/fr/sante-canada/services/securite-produits-consommation/rapports-publications/pesticides-lutte-antiparasitaire/fiches-renseignements-autres-ressources/rodenticides-milieu-agricole/questions-reponses.html' },
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'Ville de Montréal, utilisation des pesticides', url: 'https://montreal.ca/sujets/utilisation-des-pesticides' },
    { label: 'Gouvernement du Québec, guide de référence du Code de gestion des pesticides', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/guide-reference-code-gestion-pesticides.pdf' },
    { label: 'INSPQ, empoisonnement et contact avec des produits dangereux', url: 'https://www.inspq.qc.ca/mieux-vivre/enfant/soins-sante/premiers-soins/empoisonnement-et-contact-avec-des-produits-dangereux' },
    { label: 'Merck Veterinary Manual, Rodenticide Poisoning', url: 'https://www.merckvetmanual.com/special-pet-topics/poisoning/rodenticide-poisoning' },
  ],
  text: {
    fr: {
      title: 'Poison à souris et à rat : les règles au Québec',
      description: "Ce que vous pouvez acheter, les poisons interdits à Montréal, le délai avant que ça agisse et quoi faire si un enfant ou un chien a mangé de l'appât.",
      cardText: "Ce qui est permis à Montréal, combien de temps ça prend et quoi faire si un enfant ou un animal en mange.",
      heading: 'Quel poison à souris ou à rat est permis?',
      summary: "Au Canada, le public peut acheter seulement un appât solide, vendu avec une station et homologué par Santé Canada. Montréal interdit aussi six poisons, même aux exterminateurs. L'appât prend plusieurs jours à agir et l'animal peut mourir dans un mur. Dans un logement, commencez par des trappes.",
      sections: [
        {
          heading: 'Ce que vous pouvez acheter',
          blocks: [
            {
              table: {
                caption: 'Les règles à Montréal, pour vous et pour un exterminateur',
                head: ['Règle', 'Vous', 'Un exterminateur certifié'],
                rows: [
                  ["Forme de l'appât", 'Solide ou en bloc', 'Solide, dans un logement'],
                  ['Station', 'Toujours', 'Une station ou un piège qui empêche tout contact, dans un logement'],
                  ['Brodifacoum, bromadiolone, diféthialone', 'Interdits dans tout le Canada', 'Interdits par la Ville'],
                  ['Brométhaline, chlorophacinone, phosphine', 'Interdites par la Ville', 'Interdites par la Ville'],
                  ['Dehors', 'On vous le déconseille', 'Permis annuel de la Ville exigé'],
                ],
              },
            },
            "La diphacinone n'est plus sur la liste de la Ville. Interdite en janvier 2022, elle a été retirée de la liste en février 2023 ([règlement 21-041](https://montreal.ca/reglements-municipaux/recherche/61576d182f8ac90011ca58b5)). Un exterminateur peut donc s'en servir de nouveau, avec son permis s'il travaille dehors.",
            "Au Québec, la plupart des poisons à rongeurs ne doivent pas être à la portée des clients en magasin. Ils sont derrière un comptoir ou sous clé, et il faut avoir 16 ans pour en acheter. Certains commerces mettent des boîtes vides sur la tablette et un employé certifié va chercher le produit.",
            "Avant de payer, lisez deux choses sur l'étiquette. Le numéro d'homologation montre que Santé Canada a approuvé le produit. Le nom de la matière active vous dit s'il est sur la [liste de la Ville](https://montreal.ca/sujets/utilisation-des-pesticides), parce qu'un produit vendu légalement ailleurs au Canada peut être interdit à Montréal.",
            "Les grains, les granules en vrac, les liquides et les concentrés sont interdits au public. Si une annonce en ligne vous en propose, passez votre tour.",
          ],
        },
        {
          heading: 'Combien de temps ça prend',
          blocks: [
            "Comptez plusieurs jours. Beaucoup d'appâts sont des anticoagulants, qui empêchent le sang de coaguler. Avec les plus anciens, le rongeur doit en manger pendant plusieurs jours. Il continue de circuler et de laisser des crottes entre-temps.",
            "Regardez la couleur des crottes. L'appât contient un colorant, et des crottes de la même couleur que lui montrent que l'animal en a mangé. Si elles restent foncées, il mange probablement autre chose. Rangez la nourriture et mettez la station contre le mur, là où il passe.",
            "Le poison ne ferme pas les trous. D'autres souris entreront tant que vous n'aurez pas [bouché les accès](guide/seal-out-mice).",
          ],
        },
        {
          heading: "Si un enfant ou un animal en a mangé",
          blocks: [
            "Appelez tout de suite, même si tout semble normal. Avec un anticoagulant, un chien ou un chat commence en général à saigner de 3 à 7 jours après en avoir mangé, selon le [manuel vétérinaire Merck](https://www.merckvetmanual.com/toxicology/rodenticide-poisoning/anticoagulant-rodenticide-poisoning-in-animals).",
            {
              list: [
                "Si une personne respire mal ou est inconsciente, appelez le 911.",
                "Pour un enfant ou un adulte sans ces signes, rincez la bouche et appelez le Centre antipoison du Québec au 1 800 463-5060, à toute heure. Ne faites pas vomir la personne et ne lui donnez pas de lait.",
                "Pour un chien ou un chat, appelez votre vétérinaire ou une clinique d'urgence. Ne le faites pas vomir à moins qu'on vous le demande.",
              ],
            },
            "Gardez l'emballage près de vous pendant l'appel. Le traitement dépend de la matière active. La vitamine K1, par exemple, sert contre les anticoagulants, et un animal peut devoir en prendre pendant 2 à 4 semaines.",
          ],
        },
        {
          heading: 'Le risque pour les animaux autour',
          blocks: [
            "Selon l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/rats/), la plupart des animaux de compagnie qui en meurent sont des chiens. Ils ont mangé l'appât lui-même, parfois en plus d'un rongeur empoisonné.",
            "Un chat, un hibou ou un faucon peut s'empoisonner en mangeant une souris qui en a avalé. En Ontario, des chercheurs ont trouvé des anticoagulants dans le foie de [82 oiseaux de proie sur 133](https://agris.fao.org/search/en/records/65e004c84c5aef494fe79cfd), examinés de 2017 à 2019.",
          ],
        },
        {
          heading: "L'odeur d'un animal mort dans un mur",
          blocks: [
            "Vous avez peut-être lu que le poison donne soif et que les souris sortent mourir dehors. L'[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/managing-mice-and-rats) dit le contraire. L'animal affaibli se cache dans un endroit protégé, comme un mur. [L'odeur](guide/dead-mouse-smell) dure de quelques jours à quelques semaines pour une souris, et des semaines pour un rat.",
            "Si vous pouvez atteindre l'animal, mettez des gants, vaporisez-le de désinfectant et attendez 10 minutes. Placez-le dans deux sacs, puis dans une poubelle à couvercle hermétique. S'il est derrière le gypse, il faut choisir entre ouvrir le mur et attendre. Des [grosses mouches](guide/big-flies) dans la pièce peuvent aider à trouver l'endroit.",
          ],
        },
        {
          heading: 'Trappe ou poison?',
          blocks: [
            "Santé Canada conseille de [commencer par les trappes](https://www.canada.ca/fr/sante-canada/services/video/lutte-contre-les-rongeurs.html) et de ne jamais compter sur l'appât seul. Le choix dépend de la situation :",
            {
              list: [
                "Pour une ou deux souris dans un logement, prenez des [trappes à souris](guide/mouse-traps). Vous voyez ce que vous attrapez et rien ne pourrit dans le mur.",
                "Si vous avez de jeunes enfants, un chien ou un chat, mettez les trappes dans des boîtes fermées ou derrière les électros.",
                "Si vous entendez du bruit [dans les murs](guide/mice-in-walls), posez les trappes là où elles sortent, avant de fermer les trous.",
                "Dans un sous-sol non fini où des trappes bien placées ne suffisent pas, on peut ajouter un appât en station verrouillée. Laissez un exterminateur décider où.",
              ],
            },
            "Chez nous, l'[inspection est gratuite](quote) et un traitement contre les souris ou les rats commence à 120 $, taxes incluses. Dites-nous si vous avez des enfants ou des animaux et on peut travailler avec des trappes seulement.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Je suis locataire. Est-ce que je peux mettre du poison?',
          answer: "Écrivez d'abord au propriétaire. Dans un immeuble, les souris passent d'un logement à l'autre et un appât posé chez vous ne règle pas la source. Voyez [qui paie l'exterminateur](guide/who-pays-exterminator).",
        },
        {
          question: 'Où jeter du vieux poison à rat?',
          answer: "Apportez-le à un [écocentre](https://montreal.ca/sujets/residus-domestiques-dangereux), dans un contenant fermé. Les pesticides ne vont ni à la poubelle, ni au recyclage, ni dans l'évier.",
        },
        {
          question: 'Est-ce que les souris deviennent résistantes au poison?',
          answer: "Oui, quand une population est exposée longtemps au même produit. Les souris qui y survivent sont celles qui se reproduisent. C'est une autre raison de ne pas laisser un appât en place à l'année.",
        },
        {
          question: 'Est-ce que je peux fabriquer mon propre poison?',
          answer: "Non. Montréal interdit tout pesticide que Santé Canada n'a pas homologué, et personne n'a évalué la dose ni le danger d'un mélange maison. Un enfant ou un chien peut le trouver avant la souris.",
        },
      ],
    },
    en: {
      title: 'Rat and mouse poison: what is legal in Quebec',
      description: 'What you can buy, which rodent poisons Montreal bans, how many days bait takes to work, and what to do if a child, dog or cat has eaten some of it.',
      cardText: 'What is allowed in Montreal, how long it takes, and what to do if a child or pet eats some.',
      heading: 'Which rat or mouse poison is legal?',
      summary: 'In Canada, the public can only buy solid bait that is sold with a station and registered by Health Canada. Montreal also bans six poisons, even for exterminators. Bait takes several days to work, and the animal may die inside a wall. In a home, start with traps.',
      sections: [
        {
          heading: 'What you can buy',
          blocks: [
            {
              table: {
                caption: 'The rules in Montreal, for you and for an exterminator',
                head: ['Rule', 'You', 'A certified exterminator'],
                rows: [
                  ['Form of the bait', 'Solid or block', 'Solid, inside a home'],
                  ['Station', 'Always', 'A station or trap that prevents all contact, inside a home'],
                  ['Brodifacoum, bromadiolone, difethialone', 'Banned across Canada', 'Banned by the City'],
                  ['Bromethalin, chlorophacinone, phosphine', 'Banned by the City', 'Banned by the City'],
                  ['Outdoors', 'We advise against it', 'Yearly City permit required'],
                ],
              },
            },
            'Diphacinone is no longer on the City list. The City banned it in January 2022 and took it off the list in February 2023 ([by-law 21-041](https://montreal.ca/reglements-municipaux/recherche/61576d182f8ac90011ca58b5)). An exterminator can use it again, with the yearly permit for outdoor work.',
            'Quebec stores have to keep most rodent poisons out of customers\' reach, behind a counter or locked up, and you must be 16 to buy them. Some put empty boxes on the shelf, and a certified employee gets the product for you.',
            'Read two things on the label before you pay. The registration number shows that Health Canada approved the product. The name of the active ingredient tells you whether it is on the [City list](https://montreal.ca/en/topics/using-pesticides), because a product sold legally elsewhere in Canada can be banned in Montreal.',
            'Loose grain, pellets, liquids and concentrates are all off limits to the public. If an online listing offers you any of those, skip it.',
          ],
        },
        {
          heading: 'How long it takes',
          blocks: [
            'Expect several days. Many baits are anticoagulants, which stop blood from clotting. With the older ones, the rodent has to feed for several days. It keeps moving around and leaving droppings in the meantime.',
            'Look at the colour of the droppings. Bait contains a dye, so droppings of the same colour show that the animal has eaten it. If they stay dark, it is probably eating something else. Put your food away and move the station against the wall where the animal travels.',
            'Poison does not close any holes. More mice will come in until you [seal the openings](guide/seal-out-mice).',
          ],
        },
        {
          heading: 'If a child or pet has eaten some',
          blocks: [
            'Call right away, even if everything looks normal. With an anticoagulant, a dog or cat usually starts to bleed 3 to 7 days after eating it, according to the [Merck Veterinary Manual](https://www.merckvetmanual.com/toxicology/rodenticide-poisoning/anticoagulant-rodenticide-poisoning-in-animals).',
            {
              list: [
                'For a person who has trouble breathing or is unconscious, call 911.',
                'For a child or adult without those signs, rinse their mouth and call the Quebec Poison Control Centre at 1 800 463-5060, day or night. Do not make them vomit and do not give them milk.',
                'For a dog or cat, call your vet or an emergency animal clinic. Do not make it vomit unless they tell you to.',
              ],
            },
            'Keep the package beside you during the call. Treatment depends on the active ingredient. Vitamin K1, for example, is used against anticoagulants, and a pet may need it for 2 to 4 weeks.',
          ],
        },
        {
          heading: 'The risk to other animals',
          blocks: [
            'According to the [University of California](https://ipm.ucanr.edu/home-and-landscape/rats/), most pets killed by rodent poison are dogs. They ate the bait itself, sometimes along with a poisoned rodent.',
            'A cat, owl or hawk can be poisoned by eating a mouse that swallowed some. In Ontario, researchers found anticoagulants in the livers of [82 out of 133 birds of prey](https://agris.fao.org/search/en/records/65e004c84c5aef494fe79cfd) examined from 2017 to 2019.',
          ],
        },
        {
          heading: 'The smell of a dead animal in a wall',
          blocks: [
            'You may have read that poison makes mice thirsty, so they go outside to die. [Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/managing-mice-and-rats) says otherwise. The weakened animal hides somewhere sheltered, such as a wall. [The smell](guide/dead-mouse-smell) lasts from a few days to a few weeks with a mouse, and for weeks with a rat.',
            'If you can reach the animal, put on gloves, spray it with disinfectant and wait 10 minutes. Place it in two bags, then in a garbage can with a tight lid. If it is behind drywall, the choice is between opening the wall and waiting. [Large flies](guide/big-flies) in the room can help you find the spot.',
          ],
        },
        {
          heading: 'Traps or poison?',
          blocks: [
            'Health Canada says to [start with traps](https://www.canada.ca/en/health-canada/services/video/rodent-control.html) and never to rely on bait alone. The choice depends on the situation:',
            {
              list: [
                'For one or two mice in a home, use [mouse traps](guide/mouse-traps). You see what you catch, and nothing rots in the wall.',
                'With young children, a dog or a cat, put the traps in closed boxes or behind the appliances.',
                'If you hear noise [in the walls](guide/mice-in-walls), trap where they come out before you close the holes.',
                'If well-placed traps are not enough in an unfinished basement, bait in a locked station can be added. Let an exterminator decide where.',
              ],
            },
            'Our [inspection is free](quote), and mouse or rat treatment starts at $120, taxes included. Tell us if you have children or pets and we can work with traps only.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I rent. Can I put out poison myself?',
          answer: 'Write to your landlord first. In an apartment building, mice move between units, and bait in yours does not deal with the source. See [who pays for the exterminator](guide/who-pays-exterminator).',
        },
        {
          question: 'Where do I get rid of old rat poison?',
          answer: 'Take it to an [ecocentre](https://montreal.ca/en/topics/hazardous-household-waste) in a closed container. Pesticides do not go in the garbage, the recycling or the sink.',
        },
        {
          question: 'Do mice become resistant to poison?',
          answer: 'They can, when a population is exposed to the same product for a long time. The mice that survive it are the ones that breed. That is another reason not to leave bait out all year.',
        },
        {
          question: 'Can I make my own poison?',
          answer: 'No. Montreal prohibits any pesticide that Health Canada has not registered, and nobody has assessed the dose or the danger of a homemade mix. A child or a dog may find it before the mouse does.',
        },
      ],
    },
  },
};

export default rodentPoison;
