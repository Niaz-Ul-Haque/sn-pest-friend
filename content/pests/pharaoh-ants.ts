import type { Pest } from '../types';

const pharaohAnts: Pest = {
  updated: '2026-12-24',
  related: ['guide/tiny-ants', 'pest/pavement-ants', 'pest/ants', 'guide/who-pays-exterminator', 'commercial'],
  sources: [
    { label: 'Alberta Health Services, pharaoh ants', url: 'https://myhealth.alberta.ca/alberta/pages/pests-pharaoh-ants.aspx' },
    { label: 'Ohio State University Extension, pharaoh ants', url: 'https://ohioline.osu.edu/factsheet/HYG-2136-10' },
    { label: 'University of Florida, pharaoh ant (PDF)', url: 'https://edis.ifas.ufl.edu/publication/IN533/pdf' },
    { label: 'Texas A&M University, pharaoh ant', url: 'https://urbanentomology.tamu.edu/urban-pests/ants/pharoah/' },
    { label: 'Entomofaune du Québec, les fourmis nuisibles au Québec (PDF)', url: 'https://entomofaune.qc.ca/entomofaune/fourmis/Fourmis-Publications/FourmisnuisiblesQuebecv2.pdf' },
    { label: "Office municipal d'habitation de Montréal, fiches sur les insectes (PDF)", url: 'https://www.omhm.qc.ca/sites/default/files/2018-10/Fiches_insectes_2014%20final%20imprime.pdf' },
  ],
  text: {
    fr: {
      title: 'Fourmi pharaon au Québec : ne vaporisez rien',
      description: "Une fourmi de 2 mm, jaune à rougeâtre, dans un immeuble chauffé. Un aérosol peut diviser la colonie. Comment la reconnaître et la traiter avec des appâts.",
      heading: 'Fourmis pharaon dans un logement',
      summary: "La fourmi pharaon mesure environ 2 mm, va du jaune au rougeâtre et niche dans les bâtiments chauffés. Un insecticide en aérosol peut diviser la colonie et en créer plusieurs. Le traitement repose sur des appâts, dans tout l'immeuble. Elle ne pique pas, mais elle peut contaminer la nourriture.",
      imageCaption: "L'ouvrière de la fourmi pharaon mesure de 1,5 à 2 mm.",
      facts: [
        { label: 'Taille', value: '1,5 à 2 mm' },
        { label: 'Couleur', value: 'Jaune à rougeâtre, abdomen plus foncé' },
        { label: 'À éviter', value: "L'insecticide en aérosol" },
        { label: 'Durée du traitement', value: "Plusieurs mois, parfois un an" },
      ],
      signs: [
        {
          title: 'Une file de minuscules fourmis jaunes',
          text: "Elle longe une plinthe, un comptoir ou un tuyau d'eau chaude jusqu'à quelque chose de sucré, de gras ou d'humide.",
        },
        {
          title: 'Des fourmis en plein mois de janvier',
          text: "Dans un bâtiment chauffé, la fourmi pharaon se reproduit toute l'année. L'hiver, elle se tient près des sources de chaleur.",
        },
        {
          title: 'Une nouvelle pièce touchée après un aérosol',
          text: "Les fourmis se font rares pendant un temps, puis elles sortent ailleurs. Les nouvelles colonies viennent de s'installer.",
        },
        {
          title: 'Une file qui va dans un seul sens',
          text: "D'habitude, les fourmis font l'aller-retour. Si elles marchent toutes du même côté, la colonie est peut-être en train de déménager.",
        },
      ],
      actNow: [
        "Rangez l'aérosol. Oubliez aussi les [bombes insecticides](guide/bug-bombs). Elles n'atteignent pas le nid, et Santé Canada a révoqué l'homologation de celles qui étaient vendues pour la maison.",
        "Collez trois ou quatre fourmis sur du ruban transparent et prenez une photo de très près, avec une règle à côté.",
        "Écrivez au propriétaire le jour même. Dites-lui que ce sont peut-être des fourmis pharaon et que personne ne doit vaporiser.",
        "Demandez aux voisins d'à côté, d'en haut et d'en bas s'ils en voient.",
        "Fermez les aliments dans du verre ou du plastique rigide, couvrez la nourriture des animaux et faites réparer le robinet qui coule.",
      ],
      treatment: [
        "On confirme l'espèce avant de poser quoi que ce soit. Ensuite, on place des appâts homologués par Santé Canada là où les fourmis passent. L'appât agit lentement, et c'est voulu : les ouvrières ont le temps de le rapporter aux larves et aux reines.",
        "Il faut inspecter tous les logements, parce qu'un nid oublié repeuple les autres. Le guide sur les [petites fourmis](guide/tiny-ants) explique pourquoi et raconte ce qu'un essai en laboratoire a montré sur les insecticides répulsifs.",
        "Prévoyez du temps. L'[Université Texas A&M](https://urbanentomology.tamu.edu/urban-pests/ants/pharoah/) parle de plusieurs mois à un an, selon l'ampleur du problème. Méfiez-vous d'une promesse de tout régler en une visite.",
        "Entre les visites :",
        {
          list: [
            "Laissez les appâts où ils sont, même s'il y a beaucoup de fourmis autour.",
            "Ne lavez pas la piste qui mène à un appât, et ne vaporisez aucun produit à côté.",
            "Notez les pièces et les heures où vous en voyez encore.",
          ],
        },
      ],
      identification: [
        "La couleur et la taille donnent un premier tri. Pour confirmer, il faut une loupe, parce que la fourmi ravisseuse lui ressemble beaucoup. Le bout de l'antenne a trois segments plus gros chez la pharaon et deux chez la ravisseuse.",
        {
          table: {
            caption: 'Quelle fourmi avez-vous et par où commencer',
            head: ['Fourmi', 'Taille', 'Couleur', 'Où', 'Par où commencer'],
            rows: [
              ['Pharaon', '1,5 à 2 mm', 'Jaune à rougeâtre', "Cuisine, salle de bain, tuyaux d'eau chaude", "Avisez l'immeuble, puis des appâts partout"],
              ['Ravisseuse', '1 à 1,5 mm', 'Jaune à brun pâle', 'Sol, fente ou mur', "Faites confirmer l'espèce avant d'agir"],
              ['[De pavé](pest/pavement-ants)', '2,5 à 4 mm', 'Brun foncé à noire', 'Fissure de la dalle, avec du sable', 'Un appât près de la fissure'],
              ['Charpentière', '6 à 16 mm', 'Noire, parfois en partie rougeâtre', 'Bois humide', 'Cherchez le nid et la fuite'],
            ],
          },
        },
        "Des ailes écartent presque la fourmi pharaon. Elle s'accouple dans le nid et on ne lui connaît aucun vol, selon l'Université de Floride. Si vous voyez des insectes ailés, comparez-les dans le guide sur les [fourmis volantes](guide/flying-ants).",
      ],
      lifecycle: [
        { title: 'Reines', text: "Une grosse colonie peut en compter des centaines. Chacune peut pondre jusqu'à 35 œufs par jour et vivre jusqu'à un an." },
        { title: 'Ouvrières', text: "Il leur faut de 36 à 45 jours pour passer de l'œuf à l'adulte, selon la chaleur. Elles vivent ensuite une dizaine de semaines." },
        { title: 'Nouveaux nids', text: "Une reine et quelques ouvrières partent à pied avec des larves. Même sans reine, les ouvrières peuvent en élever une." },
        { title: 'Colonie', text: "De quelques milliers à quelques centaines de milliers de fourmis, réparties dans plusieurs nids." },
      ],
      hidingPlaces: [
        'Derrière les plinthes et sous les planchers',
        "Le long des tuyaux d'eau chaude",
        'Dans les interrupteurs et les luminaires',
        "Dans l'isolant ou le boîtier d'un électroménager",
        'Entre des draps ou des vêtements pliés',
        'Entre les feuilles d\'une pile de papier',
      ],
      health: [
        "La fourmi pharaon ne pique pas les gens. L'Office municipal d'habitation de Montréal la décrit comme inoffensive, mais demande d'intervenir dès qu'il y en a une dans un logement.",
        "Elle passe par les drains et les toilettes avant d'arriver dans l'armoire. Les [services de santé de l'Alberta](https://myhealth.alberta.ca/alberta/pages/pests-pharaoh-ants.aspx) avertissent qu'elle entre même dans les emballages bien fermés et peut y laisser des microbes. Jetez les aliments où vous en trouvez.",
      ],
      prevention: [
        { title: 'Signalez la première file', text: "Dans un immeuble, une file dans un seul logement est plus simple à traiter que dix nids sur trois étages." },
        { title: "Coupez l'accès à l'eau", text: "La fourmi pharaon cherche aussi de l'eau. Réparez le robinet qui goutte et le siphon qui fuit." },
        { title: 'Ramassez vite', text: "Nettoyez souvent les planchers et couvrez le bol des animaux entre les repas. Un appartement encombré leur laisse plus de cachettes." },
        { title: 'Calfeutrez les fentes', text: "Fermez les fissures le long des plinthes et autour des tuyaux. Si un traitement est en cours, demandez d'abord au technicien." },
      ],
      extraSections: [
        {
          heading: "Dans un immeuble : qui fait quoi",
          blocks: [
            "Le locataire avise le propriétaire par écrit et prépare son logement. Le propriétaire fait venir l'exterminateur et organise l'accès à tous les logements. Le guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) donne les règles et un modèle d'avis.",
            "À Montréal, le [règlement sur la salubrité](https://portail-m4s.s3.montreal.ca/pdf/reglement_sur_la_salubrite_et_lentretien_des_logements_-_ville_de_montreal.pdf) interdit les insectes dans un logement. Quand une extermination est faite en vertu de ce règlement, un occupant ne peut pas refuser l'entrée à l'exterminateur.",
          ],
        },
        {
          heading: 'Hôpitaux, résidences et restaurants',
          blocks: [
            "Dans un hôpital, l'[Université d'État de l'Ohio](https://ohioline.osu.edu/factsheet/HYG-2136-10) rapporte des fourmis pharaon trouvées dans des plaies chirurgicales, des solutions intraveineuses et des pansements stériles encore emballés. Une seule fourmi jaune dans une chambre mérite donc un appel au responsable du bâtiment.",
            "Les résidences pour aînés, les hôtels, les épiceries et les restaurants sont aussi touchés. Avertissez l'équipe d'entretien de ne rien vaporiser, puis demandez une inspection de tout le bâtiment par la page [commercial](commercial).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que la fourmi pharaon vit au Québec?',
          answer: "Oui, à l'intérieur. L'[Entomofaune du Québec](https://entomofaune.qc.ca/entomofaune/fourmis/Fourmis-Publications/FourmisnuisiblesQuebecv2.pdf) la classe parmi les espèces introduites qui ne passeraient pas l'hiver sans nos édifices chauffés. Dans ce groupe, c'est l'une des deux qu'on rencontre le plus souvent.",
        },
        {
          question: "J'ai déjà vaporisé. Que faire?",
          answer: "Arrêtez et gardez la canette pour nous donner le nom du produit. Notez les surfaces traitées, parce qu'un appât posé dessus sera boudé. Prévenez ensuite le propriétaire : la colonie a pu se diviser, et les logements voisins doivent être vérifiés.",
        },
        {
          question: 'Pourquoi y en a-t-il dans ma chambre?',
          answer: "Le nid peut être dans un interrupteur, un appareil ou une pile de draps. Ces fourmis suivent les fils électriques et les tuyaux dans les murs, puis d'un étage à l'autre. Regardez dans le linge plié et dites-nous ce que vous trouvez.",
        },
        {
          question: 'Est-ce que ce sont des fourmis rouges qui piquent?',
          answer: "Non. Certaines sont rougeâtres, mais elles mesurent 2 mm et ne piquent pas les gens. La fourmi qui pique au jardin est deux fois plus longue. Le guide sur les [fourmis rouges](guide/red-ants) les compare.",
        },
        {
          question: 'Combien coûte le traitement?',
          answer: "À partir de 120 $, taxes incluses, pour un logement. Pour un immeuble, le prix dépend du nombre de logements, et l'inspection et la soumission sont gratuites.",
        },
      ],
    },
    en: {
      title: 'Pharaoh ants in Canada: how to get rid of them',
      description: 'Tiny yellow to reddish ants, 2 mm long, in a heated building. Spray can split the colony into several. How to recognize pharaoh ants and treat them with bait.',
      heading: 'Pharaoh ants in an apartment',
      summary: 'Pharaoh ants are about 2 mm long, yellow to reddish, and nest in heated buildings. Insecticide spray can split one colony into several. Treatment relies on bait placed throughout the building. They do not sting, but they can contaminate food.',
      imageCaption: 'Pharaoh ant workers are 1.5 to 2 mm long.',
      facts: [
        { label: 'Size', value: '1.5 to 2 mm' },
        { label: 'Colour', value: 'Yellow to reddish, darker abdomen' },
        { label: 'Avoid', value: 'Insecticide spray' },
        { label: 'Treatment time', value: 'Several months, sometimes a year' },
      ],
      signs: [
        {
          title: 'A line of tiny yellow ants',
          text: 'It follows a baseboard, a counter or a hot water pipe to something sweet, greasy or damp.',
        },
        {
          title: 'Ants in the middle of January',
          text: 'Pharaoh ants breed all year in a heated building. In winter they stay close to sources of heat.',
        },
        {
          title: 'A new room after you sprayed',
          text: 'The ants thin out for a while, then show up somewhere else. That is the new colonies settling in.',
        },
        {
          title: 'A line going one way only',
          text: 'Ants normally walk both ways along a trail. If they are all headed in one direction, the colony may be moving.',
        },
      ],
      actNow: [
        'Put the spray away. Skip [bug bombs](guide/bug-bombs) too. They do not reach the nest, and Health Canada has cancelled the registration of the ones sold for home use.',
        'Stick three or four ants to clear tape and take a photo from very close, with a ruler beside them.',
        'Write to your landlord the same day. Say they may be pharaoh ants and that nobody should spray.',
        'Ask the neighbours beside, above and below you if they see any.',
        'Close food in glass or hard plastic, cover pet food and get the dripping tap fixed.',
      ],
      treatment: [
        'We confirm the species before we put anything down. Then we place bait registered by Health Canada where the ants travel. It works slowly on purpose, so the workers have time to carry it back to the larvae and queens.',
        'Every unit has to be inspected, because one missed nest refills the others. Our guide to [tiny ants](guide/tiny-ants) explains why and describes what a lab test showed about repellent insecticides.',
        'Allow time for this. [Texas A&M University](https://urbanentomology.tamu.edu/urban-pests/ants/pharoah/) says several months to a year, depending on how far it has spread. Be wary of anyone who promises to fix it in one visit.',
        'Between visits:',
        {
          list: [
            'Leave the bait where it is, even with a crowd of ants around it.',
            'Do not wash the trail that leads to a bait, and do not spray anything near it.',
            'Note the rooms and times where you still see ants.',
          ],
        },
      ],
      identification: [
        'Colour and size give you a first answer. To be sure you need a magnifier, because the thief ant looks very similar. The tip of the antenna has three larger segments on a pharaoh ant and two on a thief ant.',
        {
          table: {
            caption: 'Which ant you have and where to start',
            head: ['Ant', 'Size', 'Colour', 'Where', 'Where to start'],
            rows: [
              ['Pharaoh', '1.5 to 2 mm', 'Yellow to reddish', 'Kitchen, bathroom, hot water pipes', 'Alert the building, then bait everywhere'],
              ['Thief', '1 to 1.5 mm', 'Yellow to light brown', 'Soil, a crack or a wall', 'Have the species confirmed before you act'],
              ['[Pavement](pest/pavement-ants)', '2.5 to 4 mm', 'Dark brown to black', 'Crack in the slab, with sand', 'Bait near the crack'],
              ['Carpenter', '6 to 16 mm', 'Black, sometimes partly reddish', 'Damp wood', 'Find the nest and the leak'],
            ],
          },
        },
        'Wings almost rule out pharaoh ants. They mate in the nest and are not known to swarm, according to the University of Florida. If you see winged insects, compare them in our guide to [flying ants](guide/flying-ants).',
      ],
      lifecycle: [
        { title: 'Queens', text: 'A large colony can have hundreds. Each one can lay up to 35 eggs a day and live up to a year.' },
        { title: 'Workers', text: 'They take 36 to 45 days to go from egg to adult, depending on the heat, then live about ten weeks.' },
        { title: 'New nests', text: 'A queen and a few workers walk off with some larvae. Even without a queen, the workers can raise one.' },
        { title: 'Colony', text: 'From a few thousand to a few hundred thousand ants, spread over several nests.' },
      ],
      hidingPlaces: [
        'Behind baseboards and under floors',
        'Along hot water pipes',
        'Inside light switches and fixtures',
        'In the insulation or casing of an appliance',
        'Between folded sheets or clothes',
        'Between the pages of a stack of paper',
      ],
      health: [
        'Pharaoh ants do not sting people. The Montreal housing office (OMHM) describes them as harmless, but tells its staff to act as soon as there is one in a unit.',
        'They walk through drains and toilets before they get to your cupboard. [Alberta Health Services](https://myhealth.alberta.ca/alberta/pages/pests-pharaoh-ants.aspx) warns that they get into even well-sealed packages and can leave germs there. Throw out any food you find them in.',
      ],
      prevention: [
        { title: 'Report the first trail', text: 'In a building, one trail in one apartment is simpler to treat than ten nests on three floors.' },
        { title: 'Cut off the water', text: 'Pharaoh ants are looking for water too. Repair the dripping tap and the leaking drain trap.' },
        { title: 'Clean up quickly', text: 'Wash the floors often and cover the pet bowl between meals. A cluttered apartment gives them more places to hide.' },
        { title: 'Caulk the gaps', text: 'Close cracks along baseboards and around pipes. If a treatment is under way, ask the technician first.' },
      ],
      extraSections: [
        {
          heading: 'In an apartment building: who does what',
          blocks: [
            'The tenant notifies the landlord in writing and gets the apartment ready. The landlord brings in the exterminator and arranges access to every unit. Our guide on [who pays the exterminator](guide/who-pays-exterminator) has the rules and a sample notice.',
            "Montreal's [sanitation by-law](https://portail-m4s.s3.montreal.ca/pdf/reglement_sur_la_salubrite_et_lentretien_des_logements_-_ville_de_montreal.pdf) (in French) prohibits insects in a dwelling. When an extermination is done under that by-law, an occupant cannot refuse to let the exterminator in.",
          ],
        },
        {
          heading: 'Hospitals, seniors\' homes and restaurants',
          blocks: [
            'In hospitals, [Ohio State University](https://ohioline.osu.edu/factsheet/HYG-2136-10) reports pharaoh ants found in surgical wounds, IV solutions and sterile dressings still in their packages. A single yellow ant in a patient room is reason enough to call the building manager.',
            "Seniors' homes, hotels, grocery stores and restaurants get them too. Tell the maintenance team not to spray, then ask for an inspection of the whole building through our [commercial](commercial) page.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Do pharaoh ants live in Quebec?',
          answer: 'Yes, indoors. [Entomofaune du Québec](https://entomofaune.qc.ca/entomofaune/fourmis/Fourmis-Publications/FourmisnuisiblesQuebecv2.pdf) (in French) lists them among the introduced species that would not get through winter without our heated buildings. They are one of the two found most often in that group.',
        },
        {
          question: 'I already sprayed. What now?',
          answer: 'Stop, and keep the can so you can tell us the product name. Note which surfaces you treated, because ants avoid bait placed on them. Then tell your landlord. The colony may have split, and the apartments around yours need to be checked.',
        },
        {
          question: 'Why are they in my bedroom?',
          answer: 'The nest may be in a light switch, an appliance or a stack of sheets. These ants follow wires and pipes inside the walls and from one floor to the next. Look through your folded linen and tell us what you find.',
        },
        {
          question: 'Are these the red ants that sting?',
          answer: 'No. Some are reddish, but they are 2 mm long and do not sting people. The ant that stings in the garden is twice as long. Our guide to [red ants](guide/red-ants) compares them.',
        },
        {
          question: 'How much does treatment cost?',
          answer: 'From $120, taxes included, for one apartment. For a building, the price depends on the number of units, and the inspection and quote are free.',
        },
      ],
    },
  },
};

export default pharaohAnts;
