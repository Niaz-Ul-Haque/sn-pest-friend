import type { Guide } from '../types';

const keepRatsAway: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'rats',
  related: ['pest/rats', 'guide/get-rid-of-rats', 'guide/report-rats', 'guide/pest-calendar', 'quote'],
  sources: [
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
    { label: 'Ville de Montréal, clapet antiretour', url: 'https://montreal.ca/articles/clapet-antiretour-la-cle-pour-prevenir-refoulement-degout-et-inondation-27249' },
    { label: 'CAA-Québec, souris ou rat dans la maison', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat' },
    { label: 'University of California IPM, Rats', url: 'https://ipm.ucanr.edu/home-and-landscape/rats/' },
    { label: 'CDC, How to Seal Up to Prevent Rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html' },
    { label: 'Ville de Montréal, faire réparer un bac brun', url: 'https://montreal.ca/demarches/faire-reparer-un-bac-brun' },
  ],
  text: {
    fr: {
      title: 'Comment éloigner les rats de la maison et de la cour',
      description: "Quels trous boucher et avec quoi, quoi vérifier du côté de l'égout, quoi enlever dans la cour. La liste complète pour une maison ou un plex de Montréal.",
      cardText: "Quels trous boucher, quoi vérifier du côté de l'égout et quoi enlever dans la cour.",
      heading: 'Comment éloigner les rats de chez vous?',
      summary: "Bouchez au métal ou au ciment toute ouverture de plus de 6 mm, puis faites vérifier le drain et le clapet du sous-sol. Dans la cour, enlevez ce qui les nourrit et ce qui les cache. Les odeurs et les ultrasons ne les éloignent pas longtemps.",
      sections: [
        {
          heading: 'Faites le tour de la maison avec un crayon',
          blocks: [
            "Un crayon a environ 6 mm de large. S'il entre dans une fente, une souris y passe aussi. Un rat a besoin d'à peu près 12 mm, et la Ville de Montréal parle de fissures de plus de 15 mm. En bouchant tout à partir de 6 mm, vous arrêtez les deux.",
            'Commencez dehors, du sol vers le toit :',
            {
              list: [
                'la fondation, là où elle touche la terre et le bas du revêtement;',
                'les fenêtres et la porte du sous-sol, puis la porte de garage;',
                "l'entrée des tuyaux, des fils et du gaz;",
                "la sortie de sécheuse et les grilles d'aération;",
                "les avancées de toit et les évents de l'entretoit.",
              ],
            },
            "Refaites le tour en dedans avec une lampe de poche : sous les éviers, derrière la laveuse, autour du chauffe-eau et du drain de plancher.",
          ],
        },
        {
          heading: 'Prenez un matériau que les rats ne rongent pas',
          blocks: [
            {
              table: {
                caption: "Quoi mettre selon l'ouverture",
                head: ['Ouverture', 'Ce qui tient', 'À savoir'],
                rows: [
                  ["Fente autour d'un tuyau", "Laine d'acier bien tassée, couverte de calfeutrant", 'La laine peut rouiller, vérifiez-la chaque année'],
                  ['Trou dans la fondation', 'Grillage métallique et ciment', 'La mousse isolante seule ne tiendra pas'],
                  ["Grille d'aération ou fenêtre basse", 'Grillage galvanisé à mailles de 6 mm', "Des mailles de 13 mm arrêtent les rats, mais pas les souris"],
                  ['Tour de la sortie de sécheuse', 'Calfeutrant', "Pas de grillage sur la sortie, la charpie s'y accumulerait et pourrait prendre feu"],
                  ['Bas de porte', 'Coupe-froid en métal', 'Un jeune rat passe dans un jeu de 12 mm'],
                ],
              },
            },
            "Évitez le plastique, le caoutchouc et le bois. Les rats les rongent, et ils viennent même à bout du cuivre et du plomb.",
          ],
        },
        {
          heading: "Vérifiez le côté de l'égout",
          blocks: [
            "La Ville de Montréal relie les rats trouvés dans une maison à l'égout du bâtiment. Une fondation bien bouchée ne vous protège donc pas s'il reste une ouverture dans la plomberie.",
            {
              list: [
                "Faites fermer par un plombier tout raccord qui ne sert plus, par exemple celui d'une ancienne toilette.",
                'Faites réparer un tuyau fissuré ou un drain brisé.',
                "Vérifiez le clapet antiretour deux fois par année. La Ville prévient que [des rats peuvent le gruger](https://montreal.ca/articles/clapet-antiretour-la-cle-pour-prevenir-refoulement-degout-et-inondation-27249).",
                'Ne jetez pas de restes de repas dans la [toilette](guide/rat-in-toilet) ni dans le broyeur.',
              ],
            },
            "Si vous devez poser un clapet, regardez le programme Rénoplex de la Ville avant de commencer. Il peut couvrir une partie du coût pour une maison ou un immeuble de 5 logements et moins, à certaines conditions.",
          ],
        },
        {
          heading: 'Dans la cour, enlevez la nourriture et les cachettes',
          blocks: [
            {
              list: [
                "Sortez les ordures le plus près possible de l'heure de la collecte, dans un bac au couvercle serré.",
                "Posez un objet lourd sur le bac brun ou fermez-le avec une sangle élastique. Enlevez-la le jour de la collecte.",
                "Mettez un grillage métallique épais sous le composteur. N'y jetez ni viande, ni œufs, ni produits laitiers, ni gras.",
                "Ramassez les graines sous la mangeoire. À Montréal, nourrir les animaux sauvages est interdit et l'amende est [d'au moins 300 $](https://montreal.ca/articles/nourrir-un-animal-sauvage-pourrait-vous-couter-cher-16211). Les mangeoires sont permises sur un terrain privé, à condition de [ramasser ce qui tombe](https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages).",
                'Ramassez les fruits tombés et les crottes de chien. Les rats mangent les deux.',
                'Rangez le bois de chauffage à 30 cm du sol, loin du mur.',
                "Gardez l'herbe courte et taillez les arbustes à 60 cm de la maison. Coupez les branches à moins de 2 m du toit.",
              ],
            },
          ],
        },
        {
          heading: 'Un bac brisé se répare par le 311',
          blocks: [
            "Un couvercle fendu ou une cuve grugée laisse passer les rongeurs. Si la Ville vous a fourni le bac, appelez le 311. Elle répare chez vous un couvercle, un loquet ou un essieu, le plus souvent en 10 jours ouvrables. Quand la cuve ou les poignées sont fendues ou grugées, elle peut remplacer le bac.",
            "La Ville ne répare pas les bacs achetés en magasin, et plusieurs arrondissements ne fournissent pas de bac à ordures. Choisissez le vôtre sur la page du [bac brun](https://montreal.ca/demarches/faire-reparer-un-bac-brun) ou du [bac à ordures](https://montreal.ca/demarches/faire-reparer-un-bac-ordures-menageres) pour voir ce qui s'applique chez vous.",
            "L'heure de sortie des bacs dépend de votre adresse. Vérifiez-la dans [Info-Collectes](https://montreal.ca/info-collectes), parce que vous pourriez avoir [une amende](https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-ordures-menageres) si vous ne la respectez pas. La Ville conseille aussi de sortir le bac brun chaque semaine, [même s'il n'est pas plein](https://montreal.ca/articles/bac-brun-trucs-et-astuces-pour-eviter-les-odeurs-et-les-animaux-indesirables-20724).",
          ],
        },
        {
          heading: 'Voyez si un terrier sert encore',
          blocks: [
            {
              steps: [
                "Remplissez l'entrée de terre et tassez avec une pelle.",
                'Cherchez une deuxième sortie et bouchez-la aussi.',
                "Repassez les jours suivants. S'il est rouvert, des rats l'utilisent.",
              ],
            },
            "N'y mettez ni verre cassé ni produit chimique. Une planche ou un bloc de béton sur l'entrée [n'arrête pas les rats](https://www.nyc.gov/site/doh/health/health-topics/rats-tenants-property-owners.page), selon la santé publique de New York.",
            "Un terrier qui se rouvre toujours près de la fondation peut venir d'un égout brisé en dessous. Ne posez pas de poison dehors : l'exterminateur qui en utilise doit avoir un permis annuel de la Ville.",
          ],
        },
        {
          heading: 'Ce qui ne marche pas',
          blocks: [
            "Une odeur nouvelle peut déranger un rat, mais pas longtemps. L'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/rats/) ne connaît aucun répulsif qui règle le problème au-delà d'une très courte période. Les rats s'habituent aussi aux ultrasons. CAA-Québec juge la menthe poivrée peu fiable contre les souris.",
            "La Ville suggère d'enduire le bord du bac brun d'un onguent au camphre pour éloigner les rongeurs. Essayez-le si vous voulez, mais gardez la sangle.",
          ],
        },
        {
          heading: 'Quoi vérifier, et quand',
          blocks: [
            {
              table: {
                caption: "Les vérifications de l'année",
                head: ['Quand', 'Quoi regarder'],
                rows: [
                  ['Chaque semaine', 'Le dessous de la mangeoire, les couvercles des bacs, les fruits tombés'],
                  ["Au printemps et à l'automne", "Le clapet antiretour, la laine d'acier et le bas des portes"],
                  ['En septembre', 'Le tour complet avec le crayon, avant les premiers froids'],
                  ['Pendant des travaux dans votre rue', 'Le sous-sol et le drain, tous les deux ou trois jours'],
                ],
              },
            },
            "La Ville explique que l'excavation et les égouts endommagés font sortir les rats à la surface. Si vous trouvez des crottes en dedans, passez au guide pour [se débarrasser des rats](guide/get-rid-of-rats).",
            "On peut aussi faire le tour avec vous et boucher les accès. L'[inspection est gratuite](quote). La page [extermination de rats](pest/rats) explique le reste.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Comment éviter les rats dans un appartement?',
          answer: "Signalez par écrit au propriétaire les trous autour des tuyaux, les portes qui ferment mal et les drains brisés. Gardez votre nourriture et celle des animaux dans du métal ou du verre. Attachez vos sacs avant de les mettre dans la chute ou le bac.",
        },
        {
          question: 'Pourquoi y a-t-il des rats dans ma cour si elle est propre?',
          answer: "Un rat surmulot peut s'éloigner de 30 à 150 m de son nid pour manger. Le nid peut être sous le cabanon du voisin ou dans un égout. Parlez aux voisins et, si vous en voyez dans la ruelle, [signalez-les au 311](guide/report-rats).",
        },
        {
          question: "Est-ce que les rats disparaissent l'hiver?",
          answer: "Non. Le 311 reçoit moins de demandes pour des rats de décembre à février, mais il en reçoit. Quand il fait froid, ils cherchent la chaleur. CAA-Québec conseille de garder les portes bien fermées dès les premiers jours froids de l'automne.",
        },
        {
          question: "J'ai déjà un rat à l'intérieur. Est-ce que je bouche les trous quand même?",
          answer: "Oui, mais posez les trappes en dedans d'abord. Fermez ensuite les ouvertures qui donnent dehors, pour que d'autres n'entrent pas. Surveillez les endroits bouchés : le rat peut essayer de ronger une sortie.",
        },
      ],
    },
    en: {
      title: 'How to keep rats away from your house and yard',
      description: 'Which gaps to seal and with what, what to check on the sewer side, and what to clear from the yard. A full checklist for a Montreal house or plex.',
      cardText: 'Which gaps to seal, what to check on the sewer side and what to clear from the yard.',
      heading: 'How do I keep rats away from my house?',
      summary: 'Seal every opening over 6 mm with metal or cement, then have the basement drain and backwater valve checked. In the yard, take away what feeds them and what hides them. Smells and ultrasonic devices do not hold them off for long.',
      sections: [
        {
          heading: 'Walk around the house with a pencil',
          blocks: [
            'A pencil is about 6 mm wide. If it goes into a gap, so can a mouse. A rat needs roughly 12 mm, and the City of Montreal warns about cracks over 15 mm. Seal everything from 6 mm up and you stop both.',
            'Start outside, from the ground to the roof:',
            {
              list: [
                'the foundation, where it meets the soil and the bottom of the siding',
                'basement windows and the basement door, then the garage door',
                'the spots where pipes, wires and gas lines come in',
                'the dryer outlet and the vents',
                'the roof overhang and attic vents',
              ],
            },
            'Then do the same indoors with a flashlight: under the sinks, behind the washer, around the water heater and the floor drain.',
          ],
        },
        {
          heading: 'Use a material rats cannot chew',
          blocks: [
            {
              table: {
                caption: 'What to use for each opening',
                head: ['Opening', 'What holds', 'Good to know'],
                rows: [
                  ['Gap around a pipe', 'Steel wool packed tight and covered with caulk', 'The wool can rust, so check it every year'],
                  ['Hole in the foundation', 'Hardware cloth and cement', 'Spray foam alone will not last'],
                  ['Vent or low window', 'Galvanized mesh with 6 mm openings', '13 mm mesh stops rats but lets mice in'],
                  ['Around the dryer vent', 'Caulk', 'Put no mesh over the vent, because lint would build up on it and could catch fire'],
                  ['Bottom of a door', 'Metal weatherstripping', 'A young rat fits through a 12 mm gap'],
                ],
              },
            },
            'Avoid plastic, rubber and wood. Rats chew through all of them, and they can even get through copper and lead.',
          ],
        },
        {
          heading: 'Check the sewer side',
          blocks: [
            "The City of Montreal links rats inside a house to the building's sewer connection. A well-sealed foundation will not protect you if the plumbing still has an opening.",
            {
              list: [
                'Have a plumber cap any connection you no longer use, such as the one left by an old toilet.',
                'Get a cracked pipe or a broken drain repaired.',
                'Check the backwater valve twice a year. The City warns that [rats can gnaw on these valves](https://montreal.ca/en/articles/check-valves-are-key-to-preventing-sewer-backups-and-flooding-27249).',
                'Keep food scraps out of the [toilet](guide/rat-in-toilet) and the garburator.',
              ],
            },
            "If you need a valve installed, look at the City's Rénoplex program before work starts. It can cover part of the cost for a house or a building of 5 units or fewer, with conditions.",
          ],
        },
        {
          heading: 'In the yard, remove food and hiding places',
          blocks: [
            {
              list: [
                'Put garbage out as close to pickup time as you can, in a bin with a tight lid.',
                'Set something heavy on the brown bin or close it with an elastic strap. Take the strap off on collection day.',
                'Lay heavy metal mesh under the composter. Keep meat, eggs, dairy and grease out of it.',
                'Pick up seed under the bird feeder. Feeding wild animals is banned in Montreal, with a fine of [at least $300](https://montreal.ca/en/articles/feeding-wild-animal-could-cost-you-lot-16211). Feeders are allowed on private property as long as you [pick up what falls](https://montreal.ca/en/topics/birds-and-other-wild-animals).',
                'Pick up fallen fruit and dog droppings. Rats eat both.',
                'Stack firewood 30 cm off the ground, away from the wall.',
                'Keep the grass short and trim shrubs back 60 cm from the house. Cut branches that come within 2 m of the roof.',
              ],
            },
          ],
        },
        {
          heading: 'Call 311 to get a broken bin repaired',
          blocks: [
            'A cracked lid or a chewed bin lets rodents in. If the City gave you the bin, call 311. It repairs a lid, a catch or an axle at your home, usually within 10 business days. When the body or the handles are cracked or chewed, it can replace the bin.',
            'The City does not repair bins bought in a store, and several boroughs do not supply garbage bins. Pick your borough on the [brown bin](https://montreal.ca/en/how-to/get-brown-bin-repaired) or [garbage bin](https://montreal.ca/en/how-to/have-household-garbage-bin-repaired) page to see what applies to you.',
            'The time to put bins out depends on your address. Check it in [Info-Collectes](https://montreal.ca/info-collectes) (in French), because you could be [fined](https://montreal.ca/en/how-to/get-details-about-household-waste-collections) for putting them out at the wrong time. The City also advises putting the brown bin out every week, [even if it is not full](https://montreal.ca/en/articles/brown-bin-tips-and-tricks-to-avoid-bad-smells-and-unwanted-animals-20724).',
          ],
        },
        {
          heading: 'Check whether a burrow is still in use',
          blocks: [
            {
              steps: [
                'Fill the entrance with soil and pack it down with a shovel.',
                'Look for a second way out and fill that too.',
                'Check again over the next few days. If it has been reopened, rats are using it.',
              ],
            },
            'Do not put broken glass or chemicals in it. A board or a concrete block over the entrance [will not keep rats out](https://www.nyc.gov/site/doh/health/health-topics/rats-tenants-property-owners.page), according to the New York City health department.',
            'A burrow that keeps reopening near the foundation may lead to a broken sewer pipe underneath. Do not put poison outdoors: an exterminator who uses it there must have a yearly City permit.',
          ],
        },
        {
          heading: 'What does not work',
          blocks: [
            'A new smell may bother a rat, but not for long. The [University of California](https://ipm.ucanr.edu/home-and-landscape/rats/) knows of no repellent that solves the problem for more than a very short time. Rats get used to ultrasonic sound as well. CAA-Québec calls peppermint unreliable against mice.',
            'The City suggests rubbing a camphor ointment on the rim of the brown bin to keep rodents off. Try it if you like, but keep the strap.',
          ],
        },
        {
          heading: 'What to check, and when',
          blocks: [
            {
              table: {
                caption: 'Checks through the year',
                head: ['When', 'What to look at'],
                rows: [
                  ['Every week', 'The ground under the feeder, bin lids, fallen fruit'],
                  ['Spring and fall', 'The backwater valve, the steel wool and the bottom of doors'],
                  ['September', 'The full walk with the pencil, before the first cold days'],
                  ['During roadwork on your street', 'The basement and the drain, every two or three days'],
                ],
              },
            },
            'The City says excavation and damaged sewers bring rats to the surface. If you find droppings indoors, move on to [how to get rid of rats](guide/get-rid-of-rats).',
            'We can also do the walk with you and seal the entry points. The [inspection is free](quote). Our [rat extermination](pest/rats) page covers the rest.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How do I avoid rats in an apartment?',
          answer: 'Tell your landlord in writing about holes around pipes, doors that do not close properly and broken drains. Keep your food and pet food in metal or glass. Tie your bags before they go down the chute or into the bin.',
        },
        {
          question: 'Why are there rats in my yard when I keep it clean?',
          answer: "A Norway rat may travel 30 to 150 m from its nest to eat. The nest could be under a neighbour's shed or in a sewer. Talk to your neighbours, and if you see rats in the alley, [report them to 311](guide/report-rats).",
        },
        {
          question: 'Do rats go away in winter?',
          answer: 'No. 311 gets fewer rat requests from December to February, but it still gets some. In cold weather they look for warmth. CAA-Québec advises keeping doors firmly shut from the first cold days of fall.',
        },
        {
          question: 'I already have a rat inside. Should I still seal the holes?',
          answer: 'Yes, but set traps indoors first. Then close the openings to the outside so no others get in. Keep an eye on the spots you sealed, because the rat may try to chew its way out.',
        },
      ],
    },
  },
};

export default keepRatsAway;
