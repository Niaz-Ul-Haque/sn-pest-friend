import type { Guide } from '../types';

const flyingAnts: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'carpenter-ants',
  related: ['pest/carpenter-ants', 'guide/get-rid-of-carpenter-ants', 'pest/ants', 'pest/termites', 'guide/tiny-ants'],
  sources: [
    { label: 'Santé Canada, fourmis charpentières', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis-charpentieres.html' },
    { label: 'Iowa State University, Ant Swarming', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/ant-swarming' },
    { label: 'NC State University, biology and control of carpenter ants', url: 'https://content.ces.ncsu.edu/biology-and-control-of-carpenter-ants' },
    { label: 'Penn State Extension, Carpenter Ants', url: 'https://extension.psu.edu/carpenter-ants' },
    { label: 'Penn State Extension, Pavement Ant', url: 'https://extension.psu.edu/pavement-ant' },
    { label: 'University of Kentucky, Carpenter Ants', url: 'https://entomology.mgcafe.uky.edu/ef603' },
  ],
  text: {
    fr: {
      title: "Fourmis volantes dans la maison : d'où viennent-elles?",
      description: "Combien vous en voyez et en quelle saison : ce que ça dit du nid. Tableau fourmi volante ou termite, et quoi garder dans un pot avant de tout aspirer.",
      cardText: 'Quelques-unes en juillet ou une nuée en février : ce que ça veut dire et quoi faire le jour même.',
      heading: 'Des fourmis volantes dans la maison, que faire?',
      summary: "Une fourmi volante est une fourmi ordinaire en période d'accouplement. Quelques petites en été sont souvent entrées par une fenêtre. De grosses noires, des dizaines à la fois ou n'importe quel nombre en hiver indiquent probablement un nid dans le bâtiment. Gardez-en cinq ou six dans un pot, aspirez les autres et ne vaporisez rien.",
      sections: [
        {
          heading: 'Le nombre et la saison',
          blocks: [
            {
              table: {
                caption: 'Ce que vous voyez et où se trouve probablement le nid',
                head: ['Ce que vous voyez', 'Le nid', 'Quoi faire'],
                rows: [
                  ['Moins de 10 petites, par temps chaud', 'Souvent dehors. Elles sont entrées par accident', 'Aspirez-les et surveillez les lieux pendant deux semaines'],
                  ["Des dizaines, parfois des centaines, à l'intérieur", 'Probablement dans un mur, dans du bois pourri ou sous la dalle', "Trouvez d'où elles sortent et faites inspecter"],
                  ["N'importe quel nombre, en hiver", 'Dans une partie chauffée du bâtiment', "Faites inspecter sans attendre le printemps"],
                  ['Une nuée au-dessus du gazon ou du patio', 'Dans le sol, dehors', 'Fermez les fenêtres et laissez-les partir'],
                ],
              },
            },
            "Le seuil de 10 vient de l'Université d'État de l'Iowa, qui admet que la réponse n'est pas toujours claire. Il ne tient pas pour les grosses fourmis charpentières. Selon l'Université d'État de la Caroline du Nord, des charpentières ailées dans la maison signalent un nid à l'intérieur ou dessous. Faites inspecter, même si vous en comptez seulement trois.",
            "Regardez aussi d'où elles sortent. Des fourmis ailées qui sortent d'une plinthe ou d'une bouche de chauffage ont probablement leur nid dans la maison ou dessous.",
          ],
        },
        {
          heading: 'Fourmi volante ou termite',
          blocks: [
            "La couleur ne vous aidera pas. Un termite ailé est brun ou noir, comme bien des fourmis. Regardez l'insecte de côté.",
            {
              table: {
                caption: 'Fourmi volante et termite ailé',
                head: ['Indice', 'Fourmi volante', 'Termite ailé'],
                rows: [
                  ['Milieu du corps', 'Pincée, très mince', 'Aussi large que le reste'],
                  ['Antennes', 'Pliées en coude', 'Droites, comme un collier de perles'],
                  ['Ailes', 'Celles de devant plus longues', 'Quatre ailes de même longueur'],
                  ['Longueur', 'De pavé, 5 à 8 mm. Charpentière, 13 à 19 mm', '10 à 13 mm'],
                  ['À Montréal', 'Courante', 'Aucune population confirmée'],
                ],
              },
            },
            "Vous trouverez parfois seulement des ailes sur le rebord de la fenêtre. Les deux insectes les perdent après le vol. Deux grandes et deux petites viennent d'une fourmi. Quatre ailes pareilles méritent une photo et un coup d'œil à notre page sur les [termites](pest/termites).",
          ],
        },
        {
          heading: 'Quelle fourmi est-ce?',
          blocks: [
            {
              list: [
                "Longue de 13 à 19 mm et foncée : une fourmi charpentière. Elle s'envole au printemps ou au début de l'été. Elle va à la fenêtre pour sortir, alors le nid n'est pas forcément là. Cherchez de la sciure et du bois humide près de la fente d'où elle est arrivée.",
                "De 5 à 8 mm et foncée : souvent une fourmi de pavé, dont le nid est sous la dalle. Elle essaime surtout au printemps. Dans un bâtiment chauffé, Penn State signale des vols de la fin de l'automne jusqu'en février. Vérifiez les fissures du plancher au sous-sol, où elle laisse de petits tas de sable.",
                "Petite et foncée, avec une forte odeur quand on l'écrase : peut-être une [fourmi odorante](https://extension.psu.edu/odorous-house-ant). Ses adultes ailés paraissent de mai à juillet.",
              ],
            },
            "En janvier, une petite fourmi ailée au sous-sol n'annonce donc pas forcément des dégâts au bois. Une grosse fourmi ailée en hiver doit vous faire chercher du bois humide. Si les vôtres sont minuscules, jaunes et sans ailes, passez au guide sur les [petites fourmis](guide/tiny-ants).",
          ],
        },
        {
          heading: 'À faire le jour même',
          blocks: [
            {
              steps: [
                "Avant de nettoyer, trouvez la sortie. Regardez les plinthes, le tour des fenêtres, les bouches d'air et les fissures du plancher. Filmez.",
                "Mettez cinq ou six fourmis entières dans un petit pot ou un sac fermé. Ajoutez les ailes tombées et la sciure s'il y en a.",
                'Écrivez la date, la pièce et le nombre approximatif sur le pot.',
                "Photographiez-en une de côté, de très près, avec une pièce de monnaie. [Envoyez-nous la photo](whatsapp).",
                "Aspirez le reste et videz l'aspirateur dehors.",
                "Laissez l'ouverture libre jusqu'à ce que le nid soit localisé. C'est votre meilleur indice.",
              ],
            },
            "Rangez l'aérosol. Il tue celles qui volent, et la plupart mourraient de toute façon en peu de temps. La reine et les ouvrières restent dans le nid, et vous aurez perdu la piste.",
          ],
        },
        {
          heading: 'Se débarrasser du nid',
          blocks: [
            "Une fois l'essaim aspiré, le calme revient et on croit le problème réglé. La colonie est encore là. Une colonie de fourmis charpentières a en général plusieurs années avant de produire des ailées.",
            "Pour des charpentières, suivez le guide sur la [recherche du nid](guide/get-rid-of-carpenter-ants). Pour des fourmis de pavé, un appât posé près de la fissure fonctionne souvent. La méthode est dans le guide pour [se débarrasser des fourmis](guide/get-rid-of-ants).",
            "Notre inspection est gratuite. Pour les deux espèces, le traitement commence à 120 $, taxes incluses, et coûte plus cher s'il y a plusieurs nids ou si le nid est difficile à atteindre. Si vous louez, [avisez d'abord le propriétaire](guide/who-pays-exterminator) par écrit.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Les fourmis volantes piquent-elles?',
          answer: "La fourmi charpentière ne pique pas, mais elle [peut mordre](https://ipm.ucanr.edu/home-and-landscape/carpenter-ants/) si on la prend dans la main ou si on dérange son nid. L'Université du Kentucky ne lui attribue aucun risque pour la santé. Un aspirateur ou une feuille de papier suffit pour la ramasser.",
        },
        {
          question: 'Vont-elles faire un nid dans ma maison?',
          answer: "Les chances sont faibles. Les mâles meurent peu après l'accouplement, et la plupart des autres sèchent ou meurent de faim. Une reine de fourmi charpentière cherche une cavité dans du bois humide. Un cadre de fenêtre pourri lui convient, un mur sec beaucoup moins.",
        },
        {
          question: 'Pourquoi le voisin en a-t-il le même jour que moi?',
          answer: "Toutes les colonies d'une même espèce essaiment en même temps dans un secteur. Deux maisons touchées le même après-midi n'ont pas forcément le même nid. Dans un duplex ou un immeuble, comparez quand même vos murs mitoyens.",
        },
        {
          question: 'Une nuée sort de mon gazon. Faut-il traiter?',
          answer: "Pas si le nid est loin de la maison. Les fourmis mangent d'autres insectes et l'essaim part de lui-même. Si le trou est contre la fondation, [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html) suggère d'inonder le nid à plusieurs reprises avec le boyau d'arrosage pour que la colonie s'installe plus loin.",
        },
      ],
    },
    en: {
      title: 'Flying ants in the house: where they come from',
      description: 'How many you see and the time of year tell you where the nest is. Includes a flying ant vs termite table and what to keep in a jar before you vacuum.',
      cardText: 'A few in July or a swarm in February: what it means and what to do the same day.',
      heading: 'Flying ants in the house: what should I do?',
      summary: 'Flying ants are ordinary ants at mating time. A few small ones in summer have usually come in through a window. Big black ones, dozens at once or any number in winter probably mean a nest in the building. Keep five or six in a jar, vacuum up the rest and do not spray.',
      sections: [
        {
          heading: 'How many, and when',
          blocks: [
            {
              table: {
                caption: 'What you see and where the nest probably is',
                head: ['What you see', 'The nest', 'What to do'],
                rows: [
                  ['Fewer than 10 small ones, in warm weather', 'Often outside. They got in by accident', 'Vacuum them and watch the area for two weeks'],
                  ['Dozens indoors, sometimes hundreds', 'Probably in a wall, in rotten wood or under the slab', 'Find where they come out and get an inspection'],
                  ['Any number, in winter', 'In a heated part of the building', 'Get an inspection now, before spring'],
                  ['A cloud of them over the lawn or patio', 'In the ground outside', 'Close the windows and let them go'],
                ],
              },
            },
            'The cut-off of 10 comes from Iowa State University, which admits the answer is not always clear. It does not hold for big carpenter ants. NC State University says winged carpenter ants indoors are a sign of a nest in or under the house, so get an inspection even if you only count three.',
            'Check where they come out as well. Winged ants coming out of a baseboard or a heating vent probably have their nest in the house or under it.',
          ],
        },
        {
          heading: 'Flying ant or termite',
          blocks: [
            'Colour will not help you. A winged termite is brown or black, like many ants. Look at the insect from the side.',
            {
              table: {
                caption: 'Flying ants vs termites with wings',
                head: ['Clue', 'Flying ant', 'Winged termite'],
                rows: [
                  ['Waist', 'Pinched, very thin', 'As wide as the rest of the body'],
                  ['Antennae', 'Bent like an elbow', 'Straight, like a string of beads'],
                  ['Wings', 'Front pair longer', 'Four wings of equal length'],
                  ['Length', 'Pavement ant 5 to 8 mm, carpenter ant 13 to 19 mm', '10 to 13 mm'],
                  ['In Montreal', 'Common', 'No confirmed population'],
                ],
              },
            },
            'Sometimes only the wings are left on the windowsill, because both insects shed them after flying. Two long and two short came from an ant. Four identical wings deserve a photo and a look at our [termite page](pest/termites).',
          ],
        },
        {
          heading: 'Which ant is it?',
          blocks: [
            {
              list: [
                'Dark and 13 to 19 mm long: a carpenter ant. They fly in spring or early summer. They go to windows to get out, so the nest is not necessarily there. Look for sawdust and damp wood near the crack they came from.',
                'Dark and 5 to 8 mm long: often a pavement ant with a nest under the slab. They swarm mostly in spring, but Penn State reports flights in heated buildings from late fall into February. Check cracks in the basement floor, where they leave little piles of sand.',
                'Small and dark, with a strong smell when crushed: possibly an [odorous house ant](https://extension.psu.edu/odorous-house-ant). Its winged adults appear from May to July.',
              ],
            },
            'So a small winged ant in the basement in January does not have to mean damaged wood. A big winged ant in winter should send you looking for damp wood. If yours are tiny, yellow and have no wings, go to our guide on [tiny ants](guide/tiny-ants).',
          ],
        },
        {
          heading: 'What to do the same day',
          blocks: [
            {
              steps: [
                'Before you clean, find where they come out. Check baseboards, window trim, vents and cracks in the floor. Take a video.',
                'Put five or six whole ants in a small jar or a sealed bag. Add any loose wings, and sawdust if there is some.',
                'Write the date, the room and a rough count on the jar.',
                'Photograph one from the side, very close, next to a coin. [Send us the photo](whatsapp).',
                'Vacuum up the rest and empty the vacuum outside.',
                'Leave the opening alone until the nest has been located. It is the best clue you have.',
              ],
            },
            'Put the spray can away. It kills the ones in the air, most of which would soon die anyway. The queen and the workers stay in the nest, and you lose the trail.',
          ],
        },
        {
          heading: 'Getting rid of the nest',
          blocks: [
            'Once the swarm is vacuumed up, things go quiet and it looks finished. The colony is still there. A carpenter ant colony is usually several years old before it produces winged ants.',
            'For carpenter ants, follow our guide to [finding the nest](guide/get-rid-of-carpenter-ants). For pavement ants, bait placed near the crack often works, and the method is in our guide on [how to get rid of ants](guide/get-rid-of-ants).',
            'Our inspection is free. For either ant, treatment starts at $120, taxes included, and costs more if there are several nests or the nest is hard to reach. If you rent, [notify your landlord](guide/who-pays-exterminator) in writing first.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do flying ants bite or sting?',
          answer: 'Carpenter ants do not sting, but they [can bite](https://ipm.ucanr.edu/home-and-landscape/carpenter-ants/) if you pick one up or disturb the nest. The University of Kentucky says they are not a health threat. Use a vacuum or a sheet of paper to collect them.',
        },
        {
          question: 'Will they start a nest in my house?',
          answer: 'The odds are low. Males die soon after mating, and most of the others dry out or starve. A carpenter ant queen looks for a cavity in damp wood. A rotten window frame suits her, a dry wall much less.',
        },
        {
          question: 'Why did my neighbour get them on the same day?',
          answer: 'All the colonies of one species in an area swarm at the same time, so two houses hit on the same afternoon may have separate nests. In a duplex or an apartment building, compare the walls you share anyway.',
        },
        {
          question: 'A swarm is coming out of my lawn. Should I treat it?',
          answer: 'Not if the nest is far from the house. Ants eat other insects, and the swarm leaves on its own. If the hole is right against the foundation, [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/ants.html) suggests flooding the nest several times with the garden hose so the colony settles farther away.',
        },
      ],
    },
  },
};

export default flyingAnts;
