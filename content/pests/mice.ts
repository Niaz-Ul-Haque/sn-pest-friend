import type { Pest } from '../types';

const mice: Pest = {
  updated: '2026-12-24',
  related: ['guide/get-rid-of-mice', 'guide/mouse-or-rat-droppings', 'pest/rats', 'guide/who-pays-exterminator', 'guide/pest-calendar'],
  sources: [
    { label: 'Health Canada, rats and mice', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html' },
    { label: 'Gouvernement du Québec, hantavirus', url: 'https://www.quebec.ca/sante/problemes-de-sante/a-z/hantavirus' },
    { label: 'CAA-Québec, la souris et le rat', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat' },
    { label: 'University of California IPM, house mouse', url: 'https://ipm.ucanr.edu/home-and-landscape/house-mouse/' },
    { label: 'Cornell University, mouse and rat biology', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/mouse-and-rat-biology-and-behavior' },
    { label: 'CDC, how to clean up after rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html' },
  ],
  text: {
    fr: {
      title: 'Exterminateur de souris à Montréal | SN Pest Control',
      description: 'Des crottes dans la cuisine, des bruits dans le mur? Voyez par où les souris entrent dans un plex et quoi faire ce soir. À partir de 120 $. 514 582-4400.',
      heading: 'Extermination de souris à Montréal',
      summary: "Si vous avez vu une souris, cherchez des crottes de 3 à 6 mm sous l'évier et derrière la cuisinière. S'il y en a, posez des trappes ce soir le long des murs. Il faut ensuite boucher les trous de plus de 6 mm, sinon d'autres entreront.",
      imageCaption: 'La souris commune a de grandes oreilles et une queue à peu près aussi longue que son corps.',
      facts: [
        { label: 'Taille', value: '6 à 9,5 cm sans la queue' },
        { label: 'Crottes', value: '3 à 6 mm, comme un grain de riz' },
        { label: 'Active', value: 'Surtout la nuit' },
        { label: 'Territoire', value: 'Rarement à plus de 10 m du nid' },
      ],
      signs: [
        {
          title: 'Crottes grosses comme un grain de riz',
          text: "On les trouve sous l'évier, derrière la cuisinière, dans le tiroir du bas et au fond du garde-manger. À partir de 13 mm, ce sont plutôt des [crottes de rat](guide/mouse-or-rat-droppings).",
        },
        {
          title: 'Grattements dans le mur',
          text: 'Surtout le soir et la nuit, quand la cuisine est tranquille. Une souris grimpe bien, alors le bruit peut venir du plafond.',
        },
        { title: 'Emballages percés', text: 'Un coin de sac de riz ou de céréales rongé, avec des marques de dents de 1 à 2 mm.' },
        {
          title: 'Nid de papier déchiqueté',
          text: "Une boule de papier, de tissu ou d'isolant derrière une boîte, dans un tiroir ou dans le garage.",
        },
        { title: 'Odeur musquée', text: "Une armoire ou un placard qui sent l'urine. L'odeur est plus fréquente quand les souris sont là depuis longtemps." },
        { title: 'Petites empreintes', text: 'Des traces de 1 à 2 cm dans la poussière du sous-sol ou sur une tablette.' },
      ],
      actNow: [
        "Tirez la cuisinière et le frigo, ouvrez l'armoire sous l'évier et repérez les crottes. C'est là qu'iront les trappes.",
        'Posez une trappe à ressort par mètre le long des murs où vous voyez des crottes. Le bout avec l\'appât touche le mur.',
        "Mettez un tout petit peu de beurre d'arachide sur chaque trappe. Une boule de coton marche aussi, parce que les femelles en font leur nid.",
        'Rangez les céréales, le riz et la nourriture pour animaux dans des contenants de métal ou de verre.',
        "Si vous louez, écrivez au propriétaire aujourd'hui. L'extermination est [sa responsabilité par défaut](guide/who-pays-exterminator).",
      ],
      treatment: [
        "On commence par la cuisine, puis on suit les tuyaux. On regarde sous l'évier, derrière les électros, autour de la sortie de sécheuse, à la porte de balcon et au sous-sol. L'inspection et la soumission sont gratuites.",
        "On installe les pièges contre les murs, près des crottes. Si un appât est nécessaire, il est solide et enfermé dans une station verrouillée. On bouche ensuite les trous qu'on peut atteindre, avec de la laine d'acier et du calfeutrant pour les petits, du métal ou du ciment pour les gros.",
        "Avant notre visite :",
        {
          list: [
            "Videz l'armoire sous l'évier et le tiroir sous la cuisinière.",
            'Laissez vos trappes en place et dites-nous combien vous en avez attrapé.',
            "Notez les pièces où vous entendez du bruit, et à quelle heure.",
            'Gardez les animaux dans une autre pièce.',
          ],
        },
        "Un suivi peut être nécessaire, parce que les jeunes restés au nid sortent après les premières prises. Santé Canada conseille de réinstaller les trappes 2 à 3 semaines plus tard pour les attraper.",
        "Dans un immeuble, on peut recommander de vérifier aussi les logements voisins. Si les souris reviennent pendant la garantie, en général de 30 à 90 jours, on retourne sur place sans frais.",
      ],
      identification: [
        "En ville, c'est presque toujours la souris commune. La [souris sylvestre](pest/field-mice), qu'on appelle souvent mulot, vit surtout dehors, près des champs et des boisés, et entre dans les bâtiments de l'automne au printemps. Pour les distinguer, regardez le ventre et les pattes.",
        {
          table: {
            caption: 'Souris commune, souris sylvestre ou rat',
            head: ['Ce que vous regardez', 'Souris commune', 'Souris sylvestre', 'Rat surmulot'],
            rows: [
              ['Corps sans la queue', '6 à 9,5 cm', 'Semblable à la souris commune', "Jusqu'à 28 cm"],
              ['Ventre', 'Gris-brun, un peu plus pâle que le dos', 'Blanc, comme les pattes', 'Gris'],
              ['Queue', 'Presque nue', 'Poilue, blanche en dessous', 'Épaisse, plus courte que le corps'],
              ['Où on la voit', 'Cuisine, murs, garde-manger', 'Chalet, garage, maison près d\'un boisé', 'Sous-sol, drains, cour'],
            ],
          },
        },
        "La souris sylvestre est la principale porteuse de l'hantavirus au Canada, alors mettez un masque N95 pour nettoyer ses crottes. Si vous croyez avoir [un rat](pest/rats), mesurez les crottes.",
      ],
      lifecycle: [
        { title: 'Naissance', text: 'De 18 à 21 jours après l\'accouplement. Une portée compte 5 ou 6 petits.' },
        { title: 'Maturité', text: 'Une souris peut se reproduire dès 5 ou 6 semaines.' },
        { title: 'Reproduction', text: "Une femelle a de 5 à 10 portées par année. Dans un logement chauffé où elle trouve à manger, elle n'arrête pas l'hiver." },
        { title: 'Durée de vie', text: 'De 9 à 12 mois en général.' },
      ],
      hidingPlaces: [
        'Dans les murs et les plafonds, surtout près des tuyaux',
        "Dans l'isolant",
        'Derrière la cuisinière et le frigo',
        'Sous les armoires de cuisine, derrière la plinthe',
        'Dans un tiroir ou une boîte peu utilisés',
        'Au garage, dans un tas de bois ou une pile de cartons',
        "Dans une [voiture](guide/mice-in-car) qui ne roule pas de l'hiver",
      ],
      health: [
        "Pour la plupart des gens, le risque est faible. Les souris salissent la nourriture avec leur urine et leurs crottes, et leurs allergènes peuvent [aggraver l'asthme](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf).",
        "L'hantavirus est rare. Le Québec a compté six cas depuis 2005. Il s'attrape surtout en respirant la poussière de crottes infectées, dans un endroit fermé. Les symptômes apparaissent de 1 à 8 semaines plus tard et commencent par de la fièvre, des maux de tête et des douleurs musculaires. Si ça vous arrive après avoir nettoyé des crottes, consultez rapidement et parlez-en au médecin.",
      ],
      prevention: [
        {
          title: 'Bouchez les trous de 6 mm et plus',
          text: "C'est la largeur d'un crayon. La laine d'acier calée avec du calfeutrant convient aux petits trous. La mousse, le plastique et le bois ne tiennent pas, parce que les souris rongent à travers.",
        },
        { title: 'Calfeutrez le bas des portes', text: 'Posez un coupe-froid en métal à la porte de balcon, à celle du sous-sol et au garage.' },
        { title: 'Rangez la nourriture', text: 'Un contenant de verre ou de métal arrête une souris. Un sac refermé avec une pince ne la gêne pas.' },
        { title: 'Faites le tour avant octobre', text: "Les souris cherchent la chaleur aux premiers froids de l'automne. Le [calendrier des parasites](guide/pest-calendar) dit quoi vérifier chaque saison." },
        { title: 'Éloignez le bois de chauffage', text: "Gardez-le à 30 cm du sol et loin du mur. Coupez l'herbe haute autour de la maison." },
        { title: 'Videz les coins oubliés', text: "Remplacez les cartons du sous-sol par des bacs de plastique avec couvercle. Les souris déchiquètent le carton pour faire leur nid." },
      ],
      extraSections: [
        {
          heading: 'Par où elles entrent dans un plex',
          blocks: [
            "Une souris passe dans un trou de 6 mm. Dans un duplex ou un triplex, il y en a souvent autour de la plomberie, et les souris montent d'un étage à l'autre en suivant les tuyaux. On vérifie ces endroits en premier :",
            {
              list: [
                "le tour des tuyaux sous l'évier, derrière la toilette et à l'entrée d'eau",
                'la conduite de gaz et la prise derrière la cuisinière',
                'la sortie de sécheuse',
                'le seuil de la porte de balcon et celui de la porte du sous-sol',
                "l'espace entre la fondation et le bas du revêtement",
                'le plancher des garde-robes, là où il rejoint le mur',
              ],
            },
            "Le trou peut être chez le voisin ou dans le sous-sol commun. Un locataire qui bouche tout chez lui peut donc continuer d'en voir. La santé publique de Montréal demande au propriétaire de faire traiter tout le bâtiment.",
          ],
        },
        {
          heading: 'Nettoyer les crottes de souris',
          blocks: [
            "Ne balayez pas et ne passez pas l'aspirateur sur des crottes sèches.",
            {
              steps: [
                'Ouvrez les fenêtres et sortez de la pièce pendant 30 minutes.',
                'Mettez des gants de caoutchouc ou de plastique, et un masque N95 si la pièce est fermée.',
                "Mouillez les crottes avec un désinfectant ou un mélange frais d'une part d'eau de Javel pour neuf parts d'eau. Attendez 10 minutes. Ne mélangez jamais l'eau de Javel avec un autre nettoyant.",
                'Ramassez avec du papier absorbant et jetez-le dans une poubelle fermée.',
                'Désinfectez le plancher, les tablettes et les comptoirs autour.',
                'Lavez vos gants avant de les enlever, puis vos mains.',
              ],
            },
            "Une souris morte va dans deux sacs fermés l'un dans l'autre.",
          ],
        },
      ],
      faqs: [
        {
          question: "J'ai vu une seule souris, est-ce qu'il y en a d'autres?",
          answer: "Souvent, oui, mais les crottes vous le diront mieux que la souris. Nettoyez celles que vous trouvez, puis regardez au même endroit le lendemain. S'il y en a de nouvelles, ou si une deuxième trappe se déclenche, elles sont plusieurs.",
        },
        {
          question: 'Quel est le meilleur appât pour une trappe à souris?',
          answer: "Le beurre d'arachide, en très petite quantité, pour que la souris doive tirer dessus. Le coton et la soie dentaire attirent les femelles qui font un nid. Placez la trappe à angle droit avec le mur, l'appât du côté du mur.",
        },
        {
          question: 'Les appareils à ultrasons fonctionnent-ils contre les souris?',
          answer: "Non. Le son ne traverse pas les meubles et les souris s'y habituent vite. Selon l'Université de Californie, il y a peu de preuves que ces appareils chassent des souris déjà installées. Bouchez plutôt les trous.",
        },
        {
          question: 'Combien de temps faut-il pour se débarrasser des souris?',
          answer: "Ça dépend du nombre de souris et surtout des trous encore ouverts. Une semaine sans prise ni nouvelle crotte est bon signe. Si vous en attrapez toujours après deux ou trois semaines, appelez-nous. Il reste probablement un accès ouvert.",
        },
        {
          question: "Les stations d'appât sont-elles dangereuses pour les enfants et les animaux?",
          answer: "L'appât est toxique pour eux aussi. C'est pourquoi le Québec exige un appât solide, dans une station qu'une personne ou un animal ne peut pas ouvrir. Dites-nous s'il y a de jeunes enfants ou des animaux chez vous, on peut travailler avec des pièges.",
        },
        {
          question: 'Combien coûte un exterminateur de souris à Montréal?',
          answer: "À partir de 120 $ pour un logement, taxes incluses. Le prix monte avec la grandeur du logement, le nombre de souris et les trous à boucher. Consultez les [prix](prices) ou demandez une [soumission](quote).",
        },
      ],
    },
    en: {
      title: 'Mouse exterminator in Montreal | SN Pest Control',
      description: 'Droppings in the kitchen or scratching in the wall? See how mice get into a Montreal plex and what to do tonight. From $120, taxes included. 514 582-4400.',
      heading: 'Mouse extermination in Montreal',
      summary: 'If you saw a mouse, look for droppings 3 to 6 mm long under the sink and behind the stove. If you find some, set traps along the walls tonight. Then every gap over 6 mm has to be sealed, or more mice will come in.',
      imageCaption: 'The house mouse has large ears and a tail about as long as its body.',
      facts: [
        { label: 'Size', value: '6 to 9.5 cm without the tail' },
        { label: 'Droppings', value: '3 to 6 mm, like a grain of rice' },
        { label: 'Active', value: 'Mostly at night' },
        { label: 'Range', value: 'Rarely more than 10 m from the nest' },
      ],
      signs: [
        {
          title: 'Droppings like grains of rice',
          text: 'Check under the sink, behind the stove, in the bottom drawer and at the back of the pantry. Anything 13 mm or longer is more likely a [rat dropping](guide/mouse-or-rat-droppings).',
        },
        {
          title: 'Scratching in the wall',
          text: 'Mostly in the evening and at night, once the kitchen is quiet. Mice climb well, so the sound may come from the ceiling.',
        },
        { title: 'Chewed packages', text: 'A corner gnawed off a bag of rice or cereal, with tooth marks 1 to 2 mm wide.' },
        {
          title: 'A nest of shredded paper',
          text: 'A ball of paper, fabric or insulation behind a box, in a drawer or in the garage.',
        },
        { title: 'A musky smell', text: 'A cupboard or closet that smells of urine. It is more common when mice have been there a long time.' },
        { title: 'Small footprints', text: 'Tracks 1 to 2 cm long in basement dust or on a shelf.' },
      ],
      actNow: [
        'Pull out the stove and fridge, open the cabinet under the sink and find the droppings. That is where the traps go.',
        'Set one snap trap per metre along the walls where you see droppings. The baited end touches the wall.',
        'Put a tiny bit of peanut butter on each trap. A cotton ball also works, because females use it for nests.',
        'Move cereal, rice and pet food into metal or glass containers.',
        'If you rent, write to your landlord today. Extermination is [their responsibility by default](guide/who-pays-exterminator).',
      ],
      treatment: [
        'We start in the kitchen and follow the pipes. We look under the sink, behind the appliances, around the dryer vent, at the balcony door and in the basement. The inspection and quote are free.',
        'Traps go against the walls, near the droppings. If bait is needed, it is solid and locked in a station. Then we seal the holes we can reach, using steel wool and caulk for small ones and metal or cement for bigger ones.',
        'Before we arrive:',
        {
          list: [
            'Empty the cabinet under the sink and the drawer under the stove.',
            'Leave your traps where they are and tell us how many mice you caught.',
            'Note which rooms the noise comes from, and at what time.',
            'Keep pets in another room.',
          ],
        },
        'A follow-up may be needed because young mice still in the nest come out after the first catches. Health Canada suggests setting the traps again 2 to 3 weeks later to get them.',
        'In a multi-unit building, we may recommend checking the neighbouring units as well. If mice return during the warranty, usually 30 to 90 days, we come back at no charge.',
      ],
      identification: [
        'In the city it is almost always the house mouse. The [deer mouse](pest/field-mice), one of our field mice, lives mostly outside, near fields and woods, and comes into buildings from fall to spring. To tell them apart, look at the belly and feet.',
        {
          table: {
            caption: 'House mouse, deer mouse or rat',
            head: ['What to look at', 'House mouse', 'Deer mouse', 'Norway rat'],
            rows: [
              ['Body without the tail', '6 to 9.5 cm', 'About the same as a house mouse', 'Up to 28 cm'],
              ['Belly', 'Greyish brown, slightly lighter than the back', 'White, like the feet', 'Grey'],
              ['Tail', 'Nearly hairless', 'Furry, white underneath', 'Thick, shorter than the body'],
              ['Where you see it', 'Kitchen, walls, pantry', 'Cottage, garage, house near woods', 'Basement, drains, yard'],
            ],
          },
        },
        'The deer mouse is the main carrier of hantavirus in Canada, so wear an N95 mask when you clean up after one. If you think you have [a rat](pest/rats), measure the droppings.',
      ],
      lifecycle: [
        { title: 'Birth', text: 'Pups are born 18 to 21 days after mating. A litter has 5 or 6.' },
        { title: 'Maturity', text: 'A mouse can breed at 5 or 6 weeks old.' },
        { title: 'Breeding', text: 'A female has 5 to 10 litters a year. In a heated home with food around, she does not stop for winter.' },
        { title: 'Lifespan', text: 'Usually 9 to 12 months.' },
      ],
      hidingPlaces: [
        'Inside walls and ceilings, especially near pipes',
        'In insulation',
        'Behind the stove and fridge',
        'Under kitchen cabinets, behind the kickplate',
        'In a drawer or box nobody opens',
        'In the garage, in a woodpile or a stack of cardboard',
        'In a [car](guide/mice-in-car) that sits all winter',
      ],
      health: [
        'For most people the risk is low. Mice foul food with urine and droppings, and their allergens can [make asthma worse](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf).',
        'Hantavirus is rare. Quebec has recorded six cases since 2005. People mostly catch it by breathing dust from infected droppings in a closed space. Symptoms start 1 to 8 weeks later with fever, headache and muscle aches. If that happens after you cleaned up droppings, see a doctor promptly and mention it.',
      ],
      prevention: [
        {
          title: 'Seal holes of 6 mm or more',
          text: 'That is the width of a pencil. Steel wool held with caulk works for small holes. Foam, plastic and wood do not last, because mice chew through them.',
        },
        { title: 'Seal the bottoms of doors', text: 'Put metal weatherstripping on the balcony door, the basement door and the garage door.' },
        { title: 'Put food away', text: 'A glass or metal container stops a mouse. A bag with a clip on it does not.' },
        { title: 'Do a check before October', text: 'Mice look for warmth when the first cold days of fall arrive. The [pest calendar](guide/pest-calendar) lists what to check each season.' },
        { title: 'Move the firewood', text: 'Keep it 30 cm off the ground and away from the wall. Cut any tall grass around the house.' },
        { title: 'Clear out cluttered corners', text: 'Swap cardboard boxes in the basement for plastic bins with lids. Mice shred cardboard to make nests.' },
      ],
      extraSections: [
        {
          heading: 'How they get into a plex',
          blocks: [
            'A mouse fits through a 6 mm hole. Duplexes and triplexes often have some around the plumbing, and mice follow the pipes from one floor to the next. We check these spots first:',
            {
              list: [
                'around the pipes under the sink, behind the toilet and where the water line comes in',
                'the gas line and outlet behind the stove',
                'the dryer vent',
                'the sill of the balcony door and of the basement door',
                'the gap between the foundation and the bottom of the siding',
                'closet floors, where they meet the wall',
              ],
            },
            "The hole may be in the neighbour's unit or in a shared basement. A tenant can seal everything and still see mice. Montreal public health tells landlords to have the whole building treated.",
          ],
        },
        {
          heading: 'Cleaning up mouse droppings',
          blocks: [
            'Do not sweep or vacuum dry droppings.',
            {
              steps: [
                'Open the windows and leave the room for 30 minutes.',
                'Put on rubber or plastic gloves, and an N95 mask if you are in an enclosed space.',
                'Soak the droppings with disinfectant or a fresh mix of one part bleach to nine parts water. Wait 10 minutes. Never mix bleach with another cleaner.',
                'Pick everything up with paper towels and put them in a covered garbage bin.',
                'Disinfect the floor, shelves and counters around the area.',
                'Wash your gloves before you take them off, then your hands.',
              ],
            },
            'A dead mouse goes into two closed bags, one inside the other.',
          ],
        },
      ],
      faqs: [
        {
          question: 'If I see one mouse, are there more?',
          answer: 'Often, yes, but droppings tell you more than the mouse does. Clean up what you find, then look in the same spot the next day. New droppings, or a second trap going off, mean there are several.',
        },
        {
          question: 'What is the best bait for a mouse trap?',
          answer: 'Peanut butter, in a very small amount, so the mouse has to pull at it. Cotton and dental floss attract females that are building a nest. Set the trap at a right angle to the wall, with the baited end touching it.',
        },
        {
          question: 'Do ultrasonic devices work on mice?',
          answer: 'No. The sound does not pass through furniture and mice get used to it quickly. The University of California says there is little evidence that these devices drive out mice that have already moved in. Seal the holes instead.',
        },
        {
          question: 'How long does it take to get rid of mice?',
          answer: 'It depends on how many there are and, above all, on which holes are still open. A week with no catch and no new droppings is a good sign. If you are still catching mice after two or three weeks, call us. There is probably still a way in.',
        },
        {
          question: 'Are bait stations dangerous for children and pets?',
          answer: 'Yes, the bait is toxic to them too. That is why Quebec requires solid bait in a station that people and pets cannot open. Tell us if you have young children or animals, and we can work with traps instead.',
        },
        {
          question: 'How much does a mouse exterminator cost in Montreal?',
          answer: 'From $120 for an apartment, taxes included. The price depends on the size of the place, the number of mice and how many holes need sealing. See our [prices](prices) or ask for a [quote](quote).',
        },
      ],
    },
  },
};

export default mice;
