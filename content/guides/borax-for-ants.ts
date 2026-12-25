import type { Guide } from '../types';

const boraxForAnts: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'ants',
  related: ['guide/get-rid-of-ants', 'guide/tiny-ants', 'guide/diatomaceous-earth', 'pest/ants', 'pest/cockroaches'],
  sources: [
    { label: 'Santé Canada, acide borique et santé', url: 'https://www.canada.ca/fr/sante-canada/services/securite-produits-et-substances-chimiques/acide-borique.html' },
    { label: 'Health Canada, changes to the registration of boron pesticides', url: 'https://www.canada.ca/en/health-canada/services/publications/product-safety/changes-registration-boron-pesticides.html' },
    { label: 'Santé Canada, fourmis', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html' },
    { label: 'INSPQ, intoxication aiguë aux borates', url: 'https://www.inspq.qc.ca/toxicologie-clinique/intoxication-aigue-aux-borates' },
    { label: 'University of California, Ants', url: 'https://ipm.ucanr.edu/home-and-landscape/ants/' },
    { label: 'INSPQ, empoisonnement, que faire', url: 'https://www.inspq.qc.ca/mieux-vivre/enfant/soins-sante/premiers-soins/empoisonnement-et-contact-avec-des-produits-dangereux' },
  ],
  text: {
    fr: {
      title: 'Borax contre les fourmis : ce qui est permis au Canada',
      description: "Santé Canada déconseille le borax maison contre les fourmis. Quels appâts sont permis, où les poser, combien de temps attendre et quelles fourmis les boudent.",
      cardText: "Pourquoi éviter la recette maison, et quel appât au borax acheter à la place.",
      heading: 'Le borax contre les fourmis, ça marche?',
      summary: "Oui, dans un appât fermé et dosé d'avance qui porte un numéro d'homologation. Santé Canada demande de ne pas préparer le mélange soi-même. Posez l'appât sur la piste, hors de portée des enfants et des animaux. Ne vaporisez rien autour et laissez-le au moins deux semaines.",
      sections: [
        {
          heading: 'Pourquoi on ne donne pas de recette',
          blocks: [
            "Santé Canada demande de [ne pas faire de pesticide maison à base d'acide borique](https://www.canada.ca/fr/sante-canada/services/securite-produits-et-substances-chimiques/acide-borique.html), et le borax peut en produire. On en absorbe déjà un peu par la nourriture et les produits de la maison. Les enfants sont parmi les plus à risque.",
            "Le mélange maison contient du sucre et reste par terre, là où un enfant peut le prendre. L'[INSPQ](https://www.inspq.qc.ca/toxicologie-clinique/intoxication-aigue-aux-borates) décrit le cas d'un garçon de 2 ans qui aurait mis de l'acide borique sur sa rôtie en croyant que c'était du sucre. Une cuillère à thé contient de 3 à 4 g de poudre. Des intoxications plus graves ont été rapportées chez l'enfant avec 5 g, donc moins de deux cuillères.",
          ],
        },
        {
          heading: 'Ce qui est encore permis à la maison',
          blocks: [
            "Santé Canada a [annulé l'homologation](https://www.canada.ca/fr/sante-canada/services/publications/securite-produits/modifications-homologation-pesticides-bore.html) d'une partie des insecticides domestiques au borax et à l'acide borique. Leur vente est interdite depuis le 22 juillet 2018, et plus personne ne doit s'en servir depuis le 22 juillet 2019. Des pages web, même officielles, parlent encore d'acide borique en poudre.",
            {
              table: {
                caption: "Borax et acide borique : ce que vous pouvez utiliser contre les insectes",
                head: ['Produit', 'À la maison'],
                rows: [
                  ["Station d'appât fermée", "Permise, avec un numéro d'homologation"],
                  ['Gel appliqué en petites touches', "Permis, avec un numéro d'homologation"],
                  ['Vieux liquide antifourmis à verser en gouttes', 'Homologation annulée'],
                  ["Poudre ou granulés d'acide borique", 'Homologation annulée, y compris contre les coquerelles'],
                  ['Boîte de borax pour la lessive', 'Pour le lavage seulement'],
                ],
              },
            },
            "L'étiquette des stations et des gels demande de les placer là où ni un enfant ni un animal ne peut les atteindre. S'il vous reste une vieille bouteille sous l'évier, apportez-la à l'écocentre. [Ceux de Montréal](https://montreal.ca/sujets/residus-domestiques-dangereux) acceptent les pesticides, dans un contenant étanche de 20 litres ou moins.",
          ],
        },
        {
          heading: "Pourquoi un appât lent bat l'aérosol",
          blocks: [
            "L'aérosol tue les ouvrières qui sont sur le comptoir. La reine est dans le nid et n'en reçoit pas. Avec un appât, l'ouvrière a le temps de rentrer et de nourrir les autres. Même un appât acheté a ses limites. Selon l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/ants/), les stations vendues prêtes à poser viennent moins bien à bout d'une grosse infestation, parce que des ouvrières meurent avant d'avoir rapporté l'appât au nid.",
            "Choisissez l'un ou l'autre. Santé Canada avertit que l'appât ne fonctionne plus si on applique un insecticide chimique en même temps.",
          ],
        },
        {
          heading: 'Où le poser et combien de temps attendre',
          blocks: [
            "Placez les stations directement sur le trajet des fourmis, là où une petite main ou un museau ne passe pas : derrière le frigo, sous la cuisinière, au fond d'une armoire qui ferme. Le guide pour [se débarrasser des fourmis](guide/get-rid-of-ants) donne la méthode complète, étape par étape.",
            {
              list: [
                "Le lendemain, regardez si elles mangent. Si elles contournent la station, déplacez-la ou changez de produit.",
                'Après 5 à 10 jours, la file devrait être plus mince.',
                "Avant deux semaines, n'enlevez rien, même si vous ne voyez plus de fourmis.",
                "Pour une grosse colonie, prévoyez plusieurs semaines. Remplacez l'appât dès qu'il est vide ou séché.",
              ],
            },
          ],
        },
        {
          heading: "Les fourmis qui boudent l'appât sucré",
          blocks: [
            "Les appâts liquides au borax sont souvent sucrés. Or les fourmis pharaons et les fourmis ravisseuses, deux des [très petites fourmis](guide/tiny-ants) de nos maisons, préfèrent le gras et les protéines toute l'année. Il se vend aussi des pièges au borax à base de beurre d'arachide, selon un [guide du gouvernement du Québec](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf). Cherchez-en un homologué, sauf si quelqu'un est allergique aux arachides chez vous. En immeuble, avisez aussi le propriétaire.",
            "Les [fourmis charpentières](pest/carpenter-ants) sont capricieuses aussi, et un appât sucré n'en vient pas toujours à bout. Il faut trouver le nid et le bois humide. Le guide pour [se débarrasser des fourmis charpentières](guide/get-rid-of-carpenter-ants) explique comment.",
          ],
        },
        {
          heading: "L'acide borique contre les coquerelles",
          blocks: [
            "Le vieux truc de la poudre derrière les électros ne tient plus, puisque ces poudres ont perdu leur homologation domestique. Achetez plutôt un gel ou des stations fermées dont l'étiquette mentionne les coquerelles. On explique où les mettre dans le guide pour [se débarrasser des coquerelles](guide/get-rid-of-cockroaches).",
          ],
        },
        {
          heading: 'Si un enfant ou un animal en avale',
          blocks: [
            "Si l'enfant respire mal ou s'il est inconscient, faites le 911. Sinon, rincez-lui la bouche, ne le faites pas vomir et ne lui donnez pas de lait, comme le demande l'[INSPQ](https://www.inspq.qc.ca/mieux-vivre/enfant/soins-sante/premiers-soins/empoisonnement-et-contact-avec-des-produits-dangereux). Appelez tout de suite le Centre antipoison du Québec au 1 800 463-5060, avec l'emballage devant vous. N'attendez pas de voir des vomissements ou une diarrhée verdâtre.",
            "Pour un chien ou un chat, appelez le vétérinaire. Santé Canada dit que les appâts à l'acide borique sont généralement peu toxiques pour les autres animaux. Demandez quand même quoi surveiller.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que le vinaigre tue les fourmis?',
          answer: "Il sert surtout à effacer leur piste. L'Université du Nebraska suggère d'essuyer les surfaces avec du vinaigre dilué pour enlever l'odeur que les fourmis suivent, et l'eau savonneuse fait la même chose. Ni l'un ni l'autre ne se rend au nid. Si vous avez posé un appât, n'essuyez pas la piste avant la fin du traitement.",
        },
        {
          question: "Le borax et l'acide borique, est-ce la même chose?",
          answer: "Non, mais ils sont parents. Le borax est un minéral naturel qui peut produire de l'acide borique. Santé Canada applique les mêmes conseils de prudence aux deux, y compris pour la « slime » que les enfants fabriquent à la maison.",
        },
        {
          question: "Où est le numéro d'homologation sur l'emballage?",
          answer: "Sur l'étiquette, suivi d'une mention de la Loi sur les produits antiparasitaires (LPA, ou PCP Act en anglais). Un insecticide sans ce numéro est illégal au Canada, même acheté en ligne.",
        },
        {
          question: "Les fourmis reviennent après l'appât, que faire?",
          answer: "Il y a peut-être un deuxième nid, ou une espèce qui n'aime pas le sucré. Prenez une photo nette à côté d'une pièce de 10 cents et [envoyez-la-nous](contact). L'inspection est gratuite.",
        },
      ],
    },
    en: {
      title: 'Borax for ants: what Health Canada allows',
      description: 'Health Canada advises against homemade borax ant bait. Which borax baits are still allowed, where to put them, how long they take and which ants refuse them.',
      cardText: 'Why to skip the homemade mix, and which borax bait to buy instead.',
      heading: 'Does borax work on ants?',
      summary: 'Yes, in a sealed, pre-measured bait with a registration number. Health Canada says not to mix your own. Put the bait right on the ant trail, out of reach of children and pets. Spray nothing near it and leave it there for at least two weeks.',
      sections: [
        {
          heading: 'Why we do not give a recipe',
          blocks: [
            'Health Canada tells people [not to make homemade pesticides with boric acid](https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html), and borax can produce it. We already take some in through food and household products. Children are among those most at risk.',
            "The homemade mix contains sugar and sits on the floor, where a child can pick it up. Quebec's public health institute, the [INSPQ](https://www.inspq.qc.ca/toxicologie-clinique/intoxication-aigue-aux-borates) (in French), describes a 2-year-old boy who apparently put boric acid on his toast, thinking it was sugar. A teaspoon holds 3 to 4 g of powder. More serious poisonings in children have been reported at 5 g, which is less than two teaspoons.",
          ],
        },
        {
          heading: 'What you can still use at home',
          blocks: [
            'Health Canada [cancelled the registration](https://www.canada.ca/en/health-canada/services/publications/product-safety/changes-registration-boron-pesticides.html) of some household insecticides made with borax or boric acid. Selling them has been banned since July 22, 2018, and using them since July 22, 2019. Some web pages, even official ones, still mention boric acid powder.',
            {
              table: {
                caption: 'Borax and boric acid: what you can use on insects',
                head: ['Product', 'At home'],
                rows: [
                  ['Sealed bait station', 'Allowed, with a registration number'],
                  ['Gel applied in small dabs', 'Allowed, with a registration number'],
                  ['Old liquid ant killer you pour out in drops', 'Registration cancelled'],
                  ['Boric acid powder or granules', 'Registration cancelled, for cockroaches too'],
                  ['Box of laundry borax', 'For washing only'],
                ],
              },
            },
            'The label on stations and gels says to place them where neither a child nor a pet can get at them. If there is an old bottle under your sink, take it to an ecocentre. [The ones in Montreal](https://montreal.ca/sujets/residus-domestiques-dangereux) (page in French) accept pesticides in a leakproof container of 20 litres or less.',
          ],
        },
        {
          heading: 'Why a slow bait beats a spray',
          blocks: [
            'Spray kills the workers on your counter. The queen is in the nest and gets none of it. Bait gives a worker time to walk home and feed the others. Store-bought bait has its limits too. The [University of California](https://ipm.ucanr.edu/home-and-landscape/ants/) says ready-to-use stations do less against a large infestation, because some workers die before they carry any bait home.',
            'Pick one or the other. Health Canada warns that bait will not work if you use a chemical insecticide at the same time.',
          ],
        },
        {
          heading: 'Where to put it and how long to wait',
          blocks: [
            'Set the stations right in the path of the ants, somewhere a small hand or a dog cannot get to: behind the fridge, under the stove, at the back of a cupboard that closes. Our guide on [getting rid of ants](guide/get-rid-of-ants) has the full method, step by step.',
            {
              list: [
                'The next day, check that they are eating. If they walk around the station, move it or try another product.',
                'After 5 to 10 days the line should be thinner.',
                'Leave everything in place for the full two weeks, even if you stop seeing ants.',
                'A big colony can take several weeks. Replace the bait as soon as it is empty or dried out.',
              ],
            },
          ],
        },
        {
          heading: 'Ants that refuse sweet bait',
          blocks: [
            "Liquid borax baits are often sweet. Pharaoh ants and thief ants, two of the [tiny ants](guide/tiny-ants) found in homes, prefer grease and protein all year. Borax traps made with peanut butter are sold too, according to a [Quebec government guide](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf) (in French). Look for a registered one, unless someone in your home has a peanut allergy. In an apartment building, tell the landlord as well.",
            '[Carpenter ants](pest/carpenter-ants) are picky as well, and a sweet bait does not always finish them off. You have to find the nest and the damp wood. Our guide on [getting rid of carpenter ants](guide/get-rid-of-carpenter-ants) explains how.',
          ],
        },
        {
          heading: 'Boric acid for cockroaches',
          blocks: [
            'Dusting powder behind the appliances is an old trick you can no longer use at home, since those powders lost their household registration. Buy a gel or sealed stations with cockroaches named on the label. We cover where to put them in our guide on [getting rid of cockroaches](guide/get-rid-of-cockroaches).',
          ],
        },
        {
          heading: 'If a child or pet swallows some',
          blocks: [
            "If the child is unconscious or having trouble breathing, call 911. Otherwise, rinse their mouth, do not make them vomit and do not give them milk, as the [INSPQ](https://www.inspq.qc.ca/en/tiny-tot/child/care-health/first-aid/poisoning-hazardous-products) advises. Call the Quebec Poison Control Centre right away at 1 800 463-5060, with the package in front of you. Do not wait for vomiting or greenish diarrhea.",
            'For a dog or cat, call your vet. Health Canada says boric acid baits generally have low toxicity to other animals. Ask what to watch for anyway.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Does vinegar kill ants?',
          answer: 'Mostly, it wipes out their trail. The University of Nebraska suggests wiping surfaces with diluted vinegar to remove the scent ants follow, and soapy water does the same job. Neither one reaches the nest. If you have bait out, leave the trail alone until the treatment is over.',
        },
        {
          question: 'Are borax and boric acid the same thing?',
          answer: 'No, but they are related. Borax is a natural mineral that can produce boric acid. Health Canada gives the same cautions for both, including for the slime kids make at home.',
        },
        {
          question: 'Where is the registration number on the package?',
          answer: 'On the label, next to a mention of the Pest Control Products Act or PCP Act. An insecticide without that number is illegal in Canada, even if you bought it online.',
        },
        {
          question: 'The ants came back after the bait. What now?',
          answer: 'There may be a second nest, or a species that does not care for sugar. Take a sharp photo next to a dime and [send it to us](contact). The inspection is free.',
        },
      ],
    },
  },
};

export default boraxForAnts;
