import type { Guide } from '../types';

const getRidOfRats: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'rats',
  related: ['pest/rats', 'guide/keep-rats-away', 'guide/report-rats', 'guide/mouse-or-rat-droppings', 'prices'],
  sources: [
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'Ville de Montréal, utilisation des pesticides', url: 'https://montreal.ca/sujets/utilisation-des-pesticides' },
    { label: 'University of California IPM, Rats', url: 'https://ipm.ucanr.edu/home-and-landscape/rats/' },
    { label: 'Cornell University, Managing Mice and Rats', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/managing-mice-and-rats' },
    { label: 'CDC, How to Trap Up to Remove Rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/trap-up.html' },
  ],
  text: {
    fr: {
      title: 'Comment se débarrasser des rats dans une maison à Montréal',
      description: "Trouver leur passage, poser une douzaine de trappes, attendre 3 ou 4 jours avant de les armer, boucher le trou. Les étapes dans l'ordre et quand appeler.",
      cardText: 'Des rats sont déjà dans la maison : où poser les trappes, combien en mettre et quand les armer.',
      heading: 'Comment se débarrasser des rats dans la maison?',
      summary: "Cherchez par où ils entrent, puis posez une douzaine de trappes à rat le long des murs. Laissez-les appâtées sans les armer pendant 3 ou 4 jours, puis armez-les toutes le même soir. Si le trou ou le tuyau brisé reste ouvert, d'autres rats viendront.",
      sections: [
        {
          heading: "Avant d'acheter des trappes",
          blocks: [
            "Mesurez une crotte. Celle d'un rat fait de 13 à 20 mm, celle d'une souris de 3 à 6 mm ([comparez-les ici](guide/mouse-or-rat-droppings)). Ça change ce que vous achetez : une trappe à souris ne frappe pas assez fort pour tuer un rat.",
            "Si vous louez, écrivez d'abord au propriétaire. La Ville de Montréal demande aux locataires de ne pas régler eux-mêmes un problème de vermine, et c'est au propriétaire de faire venir un exterminateur. Notre guide pour [signaler des rats](guide/report-rats) contient un avis à copier. Les étapes ci-dessous s'adressent surtout à ceux qui possèdent leur maison.",
          ],
        },
        {
          heading: 'Trouvez par où ils passent',
          blocks: [
            {
              steps: [
                "Descendez au sous-sol le soir avec une lampe de poche. Cherchez des crottes, du bois rongé et des traces grasses et foncées au bas des murs.",
                "Regardez le drain de plancher, la toilette du sous-sol, le dessous des éviers et les vieux tuyaux. Une ouverture de plomberie qui ne sert plus suffit pour entrer.",
                'Cherchez les trous de 12 mm ou plus dans les murs et sous les portes extérieures.',
                'Collez un bout de ruban à côté de chaque signe. Vos trappes iront là.',
              ],
            },
            "Selon la Ville, des rats dans une maison ou un commerce indiquent un problème dans l'égout qui relie le bâtiment au collecteur de la rue. Un terrier qui se rouvre toujours contre la fondation en est un autre signe. Il vous faut alors aussi un plombier.",
          ],
        },
        {
          heading: 'Posez les trappes',
          blocks: [
            {
              steps: [
                "Achetez une douzaine de trappes à ressort pour rats. Deux ou trois ne suffisent pas.",
                "Mettez-en une par mètre de mur là où il y a beaucoup de crottes, et une tous les 3 à 6 m ailleurs.",
                "Placez chaque trappe à angle droit avec le mur, le bout appâté contre le mur. Derrière la fournaise ou des boîtes, c'est mieux qu'au milieu du plancher.",
                "Mettez gros comme un pois de beurre d'arachide, ou de graisse de bacon mêlée à des flocons d'avoine. Un raisin sec s'attache avec du fil, pour que le rat doive tirer.",
                "N'armez rien pendant 3 ou 4 jours. Remettez de l'appât quand il disparaît.",
                'Armez-les toutes le même soir.',
              ],
            },
            "L'attente sert à les habituer. Un rat évite les objets nouveaux pendant des jours, parfois des semaines, et s'il fait sauter une trappe sans se faire prendre, il sera [très difficile à attraper ensuite](https://ipm.ucanr.edu/home-and-landscape/rats/).",
            'Si un enfant ou un animal peut y toucher, placez la trappe dans une boîte ou une station conçue pour ça.',
          ],
        },
        {
          heading: 'Vérifiez tous les matins',
          blocks: [
            "Mettez des gants. Mouillez le rat et la trappe avec un désinfectant et attendez 10 minutes. Mettez le rat dans deux sacs de plastique fermés, puis dans une poubelle à couvercle. Rincez la trappe, elle peut resservir.",
            {
              table: {
                caption: 'Ce que vos trappes vous disent',
                head: ['Ce que vous voyez', 'Explication probable', 'Quoi faire'],
                rows: [
                  ["L'appât est intact après une semaine", 'Les rats passent ailleurs', 'Déplacez les trappes vers des crottes fraîches'],
                  ["L'appât a disparu partout avant l'armement", "Vous n'avez pas assez de trappes", 'Doublez le nombre, puis armez'],
                  ["L'appât est mangé, la trappe n'a pas sauté", 'Il y en avait trop', "Mettez-en moins et attachez-le"],
                  ['Des prises chaque nuit, sans baisse', "D'autres rats entrent encore", "Cherchez l'ouverture, surtout autour du drain"],
                  ['Une semaine sans prise ni nouvelle crotte', 'Ils sont probablement partis', 'Gardez les trappes 15 jours en tout'],
                ],
              },
            },
            "Changez l'appât chaque semaine. Santé Canada recommande de réinstaller les trappes 2 ou 3 semaines après la dernière prise, pour attraper les jeunes devenus adultes.",
          ],
        },
        {
          heading: 'Bouchez le trou',
          blocks: [
            "Fermez les ouvertures qui donnent dehors dès que les trappes sont en place à l'intérieur. Prenez du grillage métallique, de la tôle ou du ciment. Un rat ronge le plastique, la mousse isolante, le bois et le calfeutrant. Voyez les endroits à vérifier dans [comment éloigner les rats](guide/keep-rats-away).",
            "Un tuyau d'égout brisé demande un plombier. Tant qu'il n'est pas réparé, vous continuerez de vider des trappes.",
          ],
        },
        {
          heading: 'Le poison et la colle',
          blocks: [
            "À Montréal, il est interdit aux citoyens d'utiliser un produit qui contient du brodifacoum, de la bromadiolone, de la brométhaline, de la chlorophacinone, de la diféthialone ou de la phosphine, [sous peine d'amende](https://montreal.ca/sujets/utilisation-des-pesticides). Les magasins n'ont pas le droit de leur en vendre, et un exterminateur n'a pas le droit de s'en servir non plus.",
            "Pour tout autre appât, vérifiez que l'étiquette porte un numéro d'homologation de Santé Canada. Il doit être solide et rester dans sa station. Dehors, laissez le poison à un exterminateur qui détient le permis annuel de la Ville.",
            "Santé Canada déconseille de compter sur l'appât seul. Un rat empoisonné peut mourir dans un mur, et l'odeur dure alors des semaines. Si quelqu'un avale de l'appât, appelez le Centre antipoison au 1 800 463-5060.",
            "Le [CDC](https://www.cdc.gov/healthy-pets/rodent-control/trap-up.html) américain déconseille aussi les pièges collants. Un rongeur pris vivant urine sous l'effet de la peur, et son urine peut transmettre des maladies.",
          ],
        },
        {
          heading: 'Quand nous appeler',
          blocks: [
            {
              list: [
                'Vous pensez que les rats passent par le drain ou sous la dalle.',
                "Vous ne trouvez pas l'ouverture.",
                'Vous en attrapez encore après deux semaines.',
                "Vous n'avez aucun endroit hors de portée des enfants ou des animaux.",
              ],
            },
            "Un rat dans le logement est une urgence : comptez de 2 à 4 heures. L'inspection est gratuite et le traitement commence à 120 $, taxes incluses. Voyez comment se déroule [l'extermination de rats](pest/rats) ou [demandez une soumission](quote).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Il y a un rat dans ma toilette, quoi faire?',
          answer: "Gardez le couvercle fermé. Le service de santé publique du [comté de King](https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/getting-rid-of-rats-mice/keep-rats-out-of-toilet-sewer), à Seattle, conseille d'ajouter du savon à vaisselle liquide dans l'eau, puis de tirer la chasse, plusieurs fois au besoin. S'il sort, fermez la porte de la salle de bain et posez une trappe. Faites ensuite inspecter l'égout. Les étapes sont dans le guide sur le [rat dans la toilette](guide/rat-in-toilet).",
        },
        {
          question: "Combien de temps dure l'odeur d'un rat mort dans un mur?",
          answer: "Des semaines pour un rat, quelques jours pour une souris, selon l'Université Cornell. Cherchez l'endroit où l'odeur est la plus forte, puis regardez dans l'entretoit, le sous-sol et le vide sanitaire. Appelez-nous avant d'ouvrir un mur.",
        },
        {
          question: "Est-ce que les rats finissent par partir d'eux-mêmes?",
          answer: "Pas tant qu'ils ont de l'eau et de la nourriture. Le rat surmulot boit tous les jours. Réparer une fuite et fermer les poubelles aide vos trappes sans les remplacer.",
        },
        {
          question: 'Puis-je attraper un rat vivant et le relâcher ailleurs?',
          answer: "On vous le déconseille. L'Université de Californie ne recommande pas les cages aux particuliers, parce qu'un rat relâché reste un risque pour la santé des gens autour. Vous auriez aussi à manipuler un animal qui peut mordre.",
        },
      ],
    },
    en: {
      title: 'How to get rid of rats in a Montreal home',
      description: 'Find their route, set a dozen snap traps, wait 3 or 4 days before arming them, then close the hole. Every step in order, and when it is time to call.',
      cardText: 'Rats are already inside: where the traps go, how many you need and when to arm them.',
      heading: 'How do I get rid of rats in my house?',
      summary: 'Look for the way in, then place a dozen rat traps along the walls. Leave them baited but unset for 3 or 4 days, and arm them all on the same evening. If the hole or broken pipe stays open, more rats will follow.',
      sections: [
        {
          heading: 'Before you buy traps',
          blocks: [
            'Measure a dropping. A rat leaves one 13 to 20 mm long, a mouse 3 to 6 mm ([compare them here](guide/mouse-or-rat-droppings)). It changes what you buy, because a mousetrap does not hit hard enough to kill a rat.',
            'If you rent, write to your landlord first. The City of Montreal tells tenants not to try to fix a pest problem themselves, and the landlord has to bring in an exterminator. Our guide to [reporting rats](guide/report-rats) has a notice you can copy. The steps below are mostly for people who own their home.',
          ],
        },
        {
          heading: 'Find their route',
          blocks: [
            {
              steps: [
                'Go down to the basement in the evening with a flashlight. Look for droppings, gnawed wood and dark, greasy smudges along the bottom of the walls.',
                'Check the floor drain, the basement toilet, under the sinks and any old pipes. A plumbing opening nobody uses anymore is enough for a rat.',
                'Look for holes of 12 mm or more in the walls and under outside doors.',
                'Stick a piece of tape beside every sign you find. That is where the traps go.',
              ],
            },
            'According to the City, rats in a house or store point to a problem in the sewer that connects the building to the main under the street. A burrow against the foundation that keeps reopening is another sign of it. In that case you need a plumber as well as traps.',
          ],
        },
        {
          heading: 'Set the traps',
          blocks: [
            {
              steps: [
                'Buy a dozen rat-sized snap traps. Two or three are not enough.',
                'Use one per metre of wall where droppings are heavy, and one every 3 to 6 m elsewhere.',
                'Place each trap at a right angle to the wall, with the baited end touching it. Behind the furnace or some boxes is better than the middle of the floor.',
                'Bait with a pea-sized dab of peanut butter, or bacon grease mixed with oats. Tie a raisin on with thread so the rat has to pull.',
                'Do not arm anything for 3 or 4 days. Add bait when it disappears.',
                'Arm them all on the same evening.',
              ],
            },
            'The wait gets them used to the traps. Rats avoid new objects for days, sometimes weeks, and one that springs a trap without getting caught is [very hard to catch afterwards](https://ipm.ucanr.edu/home-and-landscape/rats/).',
            'If a child or pet could reach a trap, put it inside a box or a station made for that.',
          ],
        },
        {
          heading: 'Check every morning',
          blocks: [
            'Wear gloves. Wet the rat and the trap with disinfectant and wait 10 minutes. The rat goes into two tied plastic bags, then into a garbage bin with a lid. Rinse the trap and use it again.',
            {
              table: {
                caption: 'What your traps are telling you',
                head: ['What you see', 'Likely reason', 'What to do'],
                rows: [
                  ['Bait untouched after a week', 'The rats use another route', 'Move the traps to fresh droppings'],
                  ['Bait gone everywhere before you arm them', 'You do not have enough traps', 'Double the number, then arm them'],
                  ['Bait eaten, trap not sprung', 'There was too much of it', 'Use less and tie it on'],
                  ['Rats caught every night, with no slowdown', 'More rats are getting in', 'Look for the opening, especially around the drain'],
                  ['A week with nothing caught and no new droppings', 'They are probably gone', 'Keep the traps out for 15 days in all'],
                ],
              },
            },
            'Change the bait once a week. Health Canada recommends putting the traps back 2 to 3 weeks after the last catch, to get the young ones that have grown up since.',
          ],
        },
        {
          heading: 'Close the hole',
          blocks: [
            'Seal the openings to the outside as soon as the traps are in place indoors. Use hardware cloth, sheet metal or cement. Rats chew through plastic, spray foam, wood and caulk. The places to check are listed in [how to keep rats away](guide/keep-rats-away).',
            'A broken sewer pipe is a job for a plumber. Until it is repaired, you will keep emptying traps.',
          ],
        },
        {
          heading: 'Poison and glue boards',
          blocks: [
            'Montreal residents may not use a product that contains brodifacoum, bromadiolone, bromethalin, chlorophacinone, difethialone or phosphine, and [can be fined for it](https://montreal.ca/en/topics/using-pesticides). Stores may not sell them to you, and exterminators may not use them either.',
            'For any other bait, check the label for a Health Canada registration number. It has to be solid and stay in its station. Outdoors, leave poison to an exterminator who holds the yearly City permit.',
            'Health Canada advises against relying on bait alone. A poisoned rat can die inside a wall, and the smell then lasts for weeks. If someone swallows bait, call the Quebec Poison Control Centre at 1 800 463-5060.',
            'The US [CDC](https://www.cdc.gov/healthy-pets/rodent-control/trap-up.html) also advises against glue traps. A rodent caught alive urinates out of fear, and the urine can spread disease.',
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            {
              list: [
                'You think the rats come through the drain or from under the slab.',
                'You cannot find the opening.',
                'You are still catching rats after two weeks.',
                'You have nowhere to put traps that children or pets cannot reach.',
              ],
            },
            'A rat inside your home is an emergency, so expect us in 2 to 4 hours. The inspection is free and treatment starts at $120, taxes included. Read how [rat extermination](pest/rats) works or [ask for a quote](quote).',
          ],
        },
      ],
      faqs: [
        {
          question: 'There is a rat in my toilet. What do I do?',
          answer: "Keep the lid down. The public health department in [King County](https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/getting-rid-of-rats-mice/keep-rats-out-of-toilet-sewer), which includes Seattle, says to squirt liquid dish soap into the water and flush, more than once if needed. If the rat gets out, close the bathroom door and set a trap. Have the sewer connection inspected afterwards. The steps are in our guide to a [rat in the toilet](guide/rat-in-toilet).",
        },
        {
          question: 'How long does a dead rat smell in a wall?',
          answer: 'Weeks for a rat, days for a mouse, according to Cornell University. Find the spot where the smell is strongest, then look in the attic, the basement and the crawl space. Call us before you open a wall.',
        },
        {
          question: 'Will rats leave on their own?',
          answer: 'Not while they have food and water. Norway rats drink every day, so fixing a leak and closing the garbage helps your traps work. You still need the traps.',
        },
        {
          question: 'Can I catch a rat alive and release it somewhere else?',
          answer: "We advise against it. The University of California does not recommend live traps for the public, since a released rat is still a health concern for the people around it. You would also be handling an animal that can bite.",
        },
      ],
    },
  },
};

export default getRidOfRats;
