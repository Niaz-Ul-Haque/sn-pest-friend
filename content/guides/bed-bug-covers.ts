import type { Guide } from '../types';

const bedBugCovers: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'bed-bugs',
  related: ['pest/bed-bugs', 'guide/get-rid-of-bed-bugs', 'guide/bed-bug-products', 'guide/prepare-bed-bug-treatment', 'guide/bed-bugs-after-treatment'],
  sources: [
    { label: "Santé Canada, punaises de lit : comment s'assurer qu'elles ne reviendront pas?", url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-assurer-qu-elles-reviendront-pas.html' },
    { label: 'Université Cornell, questions fréquentes sur les punaises de lit (en anglais)', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/bed-bugs/bed-bug-faqs' },
    { label: 'Université Rutgers, ce qui fonctionne et ce qui gaspille votre argent (en anglais)', url: 'https://extension.rutgers.edu/fs1251' },
    { label: 'Université Rutgers, prévenir et combattre les punaises sans insecticide (en anglais)', url: 'https://extension.rutgers.edu/fs1326' },
    { label: 'Université du Kentucky, punaises de lit (en anglais)', url: 'https://entomology.mgcafe.uky.edu/ef636' },
    { label: 'Santé publique de Montréal, guide sur les punaises de lit (2025)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
  ],
  text: {
    fr: {
      title: 'Housse punaise de lit et intercepteurs : comment choisir',
      description: "Quelle housse acheter pour le matelas et le sommier, comment la poser, combien de temps la garder, et ce que veut dire une punaise dans l'intercepteur.",
      cardText: 'Quoi acheter, comment les poser, combien de temps les garder et comment lire les pièges.',
      heading: 'Housse et intercepteurs contre les punaises de lit',
      summary: "Une housse à fermeture éclair enferme les punaises du matelas ou du sommier, qui finissent par y mourir. Gardez-la au moins un an. Un intercepteur sous chaque patte du lit attrape celles qui montent ou descendent. Ils aident à surveiller le lit, mais un traitement reste nécessaire.",
      sections: [
        {
          heading: 'Quelle housse acheter',
          blocks: [
            {
              list: [
                "Une housse vendue contre les punaises de lit, qui enferme les six côtés du matelas avec une fermeture éclair. Un protège-matelas à élastique laisse le dessous ouvert.",
                "Du tissu si votre budget le permet. L'[Université Rutgers](https://extension.rutgers.edu/fs1326) le trouve plus confortable et plus durable. Le vinyle coûte moins cher, mais il se déchire facilement.",
                "Une couleur pâle et une surface sans passepoil. L'[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/bed-bugs/bed-bug-faqs) explique que les punaises y sont plus faciles à voir.",
                "La bonne épaisseur. Mesurez la hauteur du matelas avant de commander, parce qu'une housse trop serrée peut se déchirer.",
                "Une deuxième housse pour le sommier. Santé Canada recommande de couvrir les deux.",
              ],
            },
          ],
        },
        {
          heading: 'Poser la housse, puis la laisser fermée',
          blocks: [
            "Si un traitement est prévu, posez la housse après, une fois le délai de retour passé. Notre [liste de préparation](guide/prepare-bed-bug-treatment) donne l'ordre complet.",
            {
              steps: [
                'Aspirez les coutures du matelas et du sommier, puis attendez que tout soit sec si vous avez utilisé la vapeur.',
                "Cherchez des trous dans la housse avant de l'enfiler.",
                "Faites-la glisser sans tirer sur les coins. L'Université du Kentucky prévient qu'un cadre de métal peut la déchirer.",
                "Fermez au complet et collez du ruban adhésif sur la fermeture éclair, parce que les punaises peuvent passer par là, selon [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-assurer-qu-elles-reviendront-pas.html).",
                "Écrivez la date de pose sur un morceau de ruban, près d'un coin.",
              ],
            },
            "Santé Canada demande de la garder un an au complet. Cornell est plus prudente et dit un an et demi. Lavez les draps par-dessus autant que vous voulez, mais n'ouvrez pas la housse. Vérifiez-la de temps en temps, et bouchez un trou avec du ruban permanent ou changez-la.",
          ],
        },
        {
          heading: 'Installer les intercepteurs',
          blocks: [
            "Un intercepteur est une petite coupelle de plastique qu'on place sous une patte de meuble. L'extérieur est rugueux, donc la punaise grimpe. L'intérieur est lisse, donc elle ne ressort pas.",
            {
              steps: [
                'Éloignez le lit du mur, à au moins 15 cm.',
                'Rentrez les draps et enlevez la jupe de lit. Si un tissu touche le plancher, les punaises contournent le piège.',
                'Mettez une coupelle sous chaque patte du lit, puis sous celles du divan et du fauteuil.',
                "Si les pattes sont trop grosses ou si le lit n'en a pas, placez les coupelles contre les pattes et le long du mur.",
                'Continuez de dormir dans ce lit. Les punaises se dirigent vers la personne qui dort.',
              ],
            },
            'Pour un trois et demi, Rutgers parle de 8 à 12 pièges.',
          ],
        },
        {
          heading: "Lire ce qu'il y a dans la coupelle",
          blocks: [
            "Regardez dedans chaque semaine ou aux deux semaines, avec une lampe. Beaucoup de modèles ont un puits au centre, où va la patte, et un anneau autour. Le [mode d'emploi d'un fabricant](https://domyown.com/msds/ClimbUp_Insect_Interceptor_Directions_For_Use_2022.pdf) (en anglais) explique la différence.",
            {
              table: {
                caption: 'Où se trouve la punaise et où chercher ensuite',
                head: ['Ce que vous voyez', "D'où elle venait", 'Où regarder'],
                rows: [
                  ["Une punaise dans l'anneau extérieur", 'De la pièce, en route vers le lit', 'Divan, plinthes, table de chevet, mur du voisin'],
                  ['Une punaise dans le puits du centre', 'Du lit, en descendant', 'Coutures du matelas, sommier, tête de lit'],
                  ['Rien', 'Trop tôt pour conclure', 'Laissez les pièges au moins 3 semaines et continuez de regarder'],
                ],
              },
            },
            "Prenez une photo avant de vider la coupelle et [envoyez-la-nous](whatsapp) si vous hésitez sur l'insecte. Videz-la ensuite dans de l'eau savonneuse. Nettoyez les pièges au moins une fois par mois, et remettez une très mince couche de talc si le modèle en demande.",
          ],
        },
        {
          heading: "Ce qu'ils ne font pas",
          blocks: [
            "Une housse n'empêche pas les punaises qui vivent ailleurs dans la chambre de grimper sur le lit et de vous piquer. Un intercepteur n'attrape pas celles qui arrivent par le mur ou par une couverture qui touche au plancher.",
            "Les pièges trouvent quand même plus de punaises qu'un coup d'œil. Dans une [étude de 2016](https://doi.org/10.1093/jme/tjw018), ils ont détecté 89 % des logements infestés, contre 72 % pour une brève inspection visuelle. Une [autre étude](https://doi.org/10.1093/jee/tov337) en a laissé beaucoup partout dans des appartements peu infestés. Après 16 semaines, les punaises avaient disparu dans seulement la moitié des logements.",
            "Si vous en trouvez une, passez au traitement. L'inspection est gratuite, et la page sur les [punaises de lit](pest/bed-bugs) explique comment on travaille.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Peut-on se faire piquer à travers la housse?',
          answer: "Pas par les punaises enfermées, tant que la housse n'est pas trouée. Celles qui sont dans la base de lit, les plinthes ou le divan peuvent encore vous rejoindre. De nouvelles piqûres ne prouvent donc pas que la housse est percée.",
        },
        {
          question: 'Je peux acheter une seule housse. Matelas ou sommier?',
          answer: "Le sommier, selon l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef636). Il est plus difficile à inspecter par la suite. Passez l'aspirateur et la vapeur sur les coutures du matelas en attendant la deuxième.",
        },
        {
          question: 'Peut-on fabriquer un intercepteur?',
          answer: "Oui. Collez un petit contenant de plastique au fond d'un plus grand, mettez du ruban à masquer autour du grand et à l'intérieur du petit, puis un peu de talc entre les deux. L'[Université de Floride](https://edis.ifas.ufl.edu/publication/IN1022/pdf) publie les étapes en photos (en anglais).",
        },
        {
          question: 'Mes intercepteurs sont vides depuis un mois. Est-ce fini?',
          answer: "Pas nécessairement. Après un traitement, la santé publique de Montréal demande trois contrôles sans punaise, à 14 jours d'intervalle, avec les intercepteurs et une inspection visuelle. Notre guide explique [quoi surveiller après un traitement](guide/bed-bugs-after-treatment).",
        },
      ],
    },
    en: {
      title: 'Bed bug mattress covers and interceptors: how to use them',
      description: 'Which cover to buy for the mattress and box spring, how to put it on, how long to leave it, and what a bed bug in an interceptor dish tells you.',
      cardText: 'What to buy, how to install them, how long to keep them and how to read the traps.',
      heading: 'Bed bug covers and interceptors',
      summary: 'A zippered cover locks in the bed bugs living in a mattress or box spring, and they eventually die there. Leave it on for at least a year. An interceptor under each bed leg catches bugs climbing up or down. Both help you keep watch, but you still need a treatment.',
      sections: [
        {
          heading: 'Which cover to buy',
          blocks: [
            {
              list: [
                'A cover sold for bed bugs that closes around all six sides of the mattress with a zipper. A fitted mattress protector leaves the underside open.',
                'Fabric if you can afford it. [Rutgers University](https://extension.rutgers.edu/fs1326) finds it more comfortable and more durable. Vinyl costs less, but it tears easily.',
                'A light colour with no piping. [Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/bed-bugs/bed-bug-faqs) says bed bugs are easier to see on it.',
                'The right depth. Measure how thick your mattress is before you order, because a cover that is too tight can tear.',
                'A second cover for the box spring. Health Canada recommends covering both.',
              ],
            },
          ],
        },
        {
          heading: 'Put the cover on, then leave it closed',
          blocks: [
            'If you have a treatment booked, put the cover on afterwards, once you are allowed back in. Our [preparation checklist](guide/prepare-bed-bug-treatment) gives the full order.',
            {
              steps: [
                'Vacuum the seams of the mattress and box spring, and let everything dry if you used steam.',
                'Check the cover for holes before you slide it on.',
                'Ease it on without pulling at the corners. The University of Kentucky warns that a metal bed frame can tear it.',
                'Close it all the way and put tape over the zipper, since bed bugs can get through it, according to [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-make-sure-they-don-t-come-back.html).',
                'Write the date on a piece of tape near one corner.',
              ],
            },
            'Health Canada says to keep it on for a full year. Cornell is more cautious and says a year and a half. Wash the sheets on top as often as you like, but do not open the cover. Check it now and then, and seal any hole with permanent tape or replace it.',
          ],
        },
        {
          heading: 'Setting up interceptors',
          blocks: [
            'An interceptor is a small plastic dish that goes under a furniture leg. The outside is rough, so a bed bug can climb it. The inside is smooth, so it cannot get back out.',
            {
              steps: [
                'Pull the bed at least 15 cm away from the wall.',
                'Tuck in the sheets and take off the bed skirt. If any fabric touches the floor, bed bugs can go around the trap.',
                'Put a dish under each bed leg, then under the legs of the couch and armchair.',
                'If the legs are too big, or the bed has none, set the dishes against the legs and along the wall.',
                'Keep sleeping in that bed. Bed bugs head for the person sleeping there.',
              ],
            },
            'For a one-bedroom apartment, Rutgers suggests 8 to 12 traps.',
          ],
        },
        {
          heading: 'Reading what is in the dish',
          blocks: [
            "Look inside every week or two, with a flashlight. Many models have a centre well, where the leg sits, and a ring around it. One [manufacturer's directions](https://domyown.com/msds/ClimbUp_Insect_Interceptor_Directions_For_Use_2022.pdf) explain the difference.",
            {
              table: {
                caption: 'Where the bed bug is, and where to look next',
                head: ['What you see', 'Where it came from', 'Where to look'],
                rows: [
                  ['A bed bug in the outer ring', 'The room, on its way to the bed', "Couch, baseboards, night table, the neighbour's wall"],
                  ['A bed bug in the centre well', 'The bed, on its way down', 'Mattress seams, box spring, headboard'],
                  ['Nothing', 'Too early to say', 'Leave the traps in place for at least 3 weeks and keep looking'],
                ],
              },
            },
            'Take a photo before you empty the dish, and [send it to us](whatsapp) if you are not sure what the insect is. Then tip it into soapy water. Clean the traps at least once a month, and add a very thin film of talc if your model calls for it.',
          ],
        },
        {
          heading: 'What they do not do',
          blocks: [
            'A cover does not stop bed bugs living elsewhere in the room from climbing onto the bed and biting you. An interceptor misses the ones that come along the wall or climb a blanket that touches the floor.',
            'Traps still find more than a quick look does. In a [2016 study](https://doi.org/10.1093/jme/tjw018), they detected 89% of infested apartments, compared with 72% for a brief visual inspection. [Another study](https://doi.org/10.1093/jee/tov337) left a lot of them all over lightly infested apartments. After 16 weeks, bed bugs were gone from only half of the homes.',
            'If you catch one, move on to a treatment. The inspection is free, and the [bed bug page](pest/bed-bugs) explains how we work.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can bed bugs bite through a mattress cover?',
          answer: 'Not the ones locked inside, as long as the cover has no holes. Bugs in the bed frame, the baseboards or the couch can still reach you. New bites do not prove that the cover is torn.',
        },
        {
          question: 'I can only buy one cover. Mattress or box spring?',
          answer: 'The box spring, according to the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef636). It is harder to inspect later on. Vacuum and steam the mattress seams until you can get the second one.',
        },
        {
          question: 'Can I make my own interceptor?',
          answer: 'Yes. Glue a small plastic container to the bottom of a larger one, put masking tape around the outside of the large one and on the inside of the small one, then a little talc in the gap between them. The [University of Florida](https://edis.ifas.ufl.edu/publication/IN1022/pdf) has the steps in photos.',
        },
        {
          question: 'My interceptors have been empty for a month. Is it over?',
          answer: 'Not necessarily. After a treatment, Montreal public health asks for three checks with no bed bugs, 14 days apart, using the interceptors and a visual inspection. Our guide covers [what to watch for after a treatment](guide/bed-bugs-after-treatment).',
        },
      ],
    },
  },
};

export default bedBugCovers;
