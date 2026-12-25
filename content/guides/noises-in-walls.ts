import type { Guide } from '../types';

const noisesInWalls: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'mice',
  related: ['guide/mice-in-walls', 'guide/mice-in-attic', 'guide/squirrels-in-attic', 'guide/buzzing-in-wall', 'guide/bat-in-house'],
  sources: [
    { label: 'Internet Center for Wildlife Damage Management, Noises', url: 'https://icwdm.org/identification/noises/' },
    { label: 'Internet Center for Wildlife Damage Management, House Mouse Biology', url: 'https://icwdm.org/species/rodents/house-mice/house-mouse-biology/' },
    { label: 'Wildlife Illinois, Tree Squirrels', url: 'https://wildlifeillinois.org/identify-wildlife/tree-squirrels/' },
    { label: 'Ohio State University, Carpenter Ants', url: 'https://ohioline.osu.edu/factsheet/hyg-2063' },
    { label: 'Protégez-Vous, entretenir et améliorer son chauffage électrique', url: 'https://www.protegez-vous.ca/habitation/entretenir-et-ameliorer-son-chauffage-electrique' },
    { label: "Environnement et Changement climatique Canada, protection des nids d'oiseaux migrateurs", url: 'https://www.canada.ca/fr/environnement-changement-climatique/services/prevention-effets-nefastes-oiseaux-migrateurs/fiche-information-protection-nids-vertu-rom-2022.html' },
  ],
  text: {
    fr: {
      title: 'Bruits dans les murs la nuit ou au plafond : quel animal?',
      description: "Grattement au plafond, pas lourds, bourdonnement ou craquement : trouvez la source d'après l'heure et l'endroit, et voyez quoi faire dès ce soir.",
      cardText: 'Un tableau pour la nuit, un pour le jour et un pour les tuyaux et le chauffage.',
      heading: 'Quel est ce bruit dans le mur ou au plafond?',
      summary: "Commencez par l'heure. La nuit, un grattement léger fait penser à une souris, et des pas lourds à un raton laveur. Une course en plein jour vient souvent d'un écureuil. Un son qui revient à intervalles réguliers vient plutôt d'un tuyau, du chauffage ou d'un appareil.",
      sections: [
        {
          heading: 'Les bruits de la nuit',
          blocks: [
            {
              table: {
                caption: 'Ce que vous entendez entre le coucher et le lever du soleil',
                head: ['Ce que vous entendez', 'Où', 'Source probable', 'Ce soir'],
                rows: [
                  ['Grattement léger, course rapide, petits cris', 'Mur, plafond, derrière les armoires', 'Souris', 'Posez des [trappes](guide/mouse-traps) le long de ce mur'],
                  ['Grattement et pas plus lourds', 'Sous-sol, bas des murs', 'Rat', 'Cherchez des crottes de 13 mm ou plus, puis lisez [se débarrasser des rats](guide/get-rid-of-rats)'],
                  ['Course légère, souvent de plusieurs animaux', 'Grenier', 'Polatouche (écureuil volant)', "Rien d'urgent. Ne bouchez aucun trou"],
                  ['Pas lourds, coups sourds', 'Toit, grenier, cheminée', '[Raton laveur](guide/raccoons)', 'Ne montez pas voir'],
                  ['Petits cris aigus et froissements, au coucher du soleil', 'Bord du toit, grenier', '[Chauve-souris](guide/bat-in-house)', "Allez dehors et regardez d'où elle sort"],
                  ['Froissement sec, comme du cellophane', 'Un seul point du mur', '[Fourmis charpentières](guide/get-rid-of-carpenter-ants)', "Collez l'oreille au mur et cherchez de la sciure au pied"],
                ],
              },
            },
            "Une souris est surtout active la nuit, mais elle bouge aussi le jour. L'entendre à midi [ne veut pas dire qu'il y en a beaucoup](https://icwdm.org/species/rodents/house-mice/house-mouse-biology/).",
          ],
        },
        {
          heading: 'Les bruits du jour',
          blocks: [
            {
              table: {
                caption: 'Ce que vous entendez en plein jour',
                head: ['Ce que vous entendez', 'Où', 'Source probable', 'Ce soir'],
                rows: [
                  ['Course rapide et grattements', 'Plafond, bord du toit', '[Écureuil](guide/squirrels-in-attic) gris ou roux', "Laissez le trou ouvert. D'avril à novembre, il peut y avoir des petits"],
                  ["Pépiements, battements d'ailes", 'Sortie de hotte ou de sécheuse, bord du toit', 'Oiseau', 'Ne bouchez rien avant de savoir si le nid sert encore'],
                  ['Pépiements ou frottement sourd', 'Cheminée', 'Oiseau, ou petits ratons laveurs', 'Ne faites pas de feu'],
                  ['Bourdonnement, par temps chaud', "Un point du mur, près d'un trou dehors", 'Guêpes ou abeilles', 'Laissez leur entrée ouverte et lisez [bourdonnement dans un mur](guide/buzzing-in-wall)'],
                ],
              },
            },
            "Le nid d'un oiseau migrateur est protégé par la loi [quand il contient un œuf viable ou un oiseau vivant](https://www.canada.ca/fr/environnement-changement-climatique/services/prevention-effets-nefastes-oiseaux-migrateurs/fiche-information-protection-nids-vertu-rom-2022.html). Pour quelques espèces, il l'est toute l'année.",
            "Ne bouchez pas non plus l'entrée d'un nid de guêpes dans un mur. Elles peuvent ronger un passage [jusque dans la maison](https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html), selon Virginia Tech.",
          ],
        },
        {
          heading: 'Quand le bruit vient de la maison',
          blocks: [
            "Un animal s'arrête, repart et change de place. Un son régulier, toujours au même endroit, est [probablement mécanique](https://icwdm.org/identification/noises/).",
            {
              table: {
                caption: 'Tuyaux, chauffage et revêtement',
                head: ['Ce que vous entendez', 'Où', 'Source probable', 'Ce soir'],
                rows: [
                  ["Craquements quand le chauffage part ou s'arrête", 'Le long de la plinthe', '[Le métal qui gonfle et rétrécit](https://www.protegez-vous.ca/habitation/entretenir-et-ameliorer-son-chauffage-electrique)', 'Baissez le thermostat et voyez si le bruit cesse'],
                  ['Coup sec quand un robinet ou la laveuse se ferme', 'Mur de la cuisine ou de la salle de bain', 'Tuyau', "Refaites l'essai deux fois, puis appelez un plombier"],
                  ["Claquement quand il vente ou à la fin d'une journée chaude", 'Mur extérieur', 'Revêtement de vinyle', 'Rien. Allez voir dehors demain'],
                  ['Bip à intervalles réguliers', 'Plafond', 'Avertisseur de fumée', 'Changez la pile'],
                  ['Grésillement', "Près d'une prise ou d'un interrupteur", 'Fil ou connexion électrique', "N'y touchez pas. Coupez ce circuit au panneau et appelez un électricien"],
                ],
              },
            },
            "S'il y a de la fumée ou une odeur de brûlé, sortez et appelez le 911.",
          ],
        },
        {
          heading: 'Trouver la source en deux jours',
          blocks: [
            "Le bruit seul est un mauvais moyen de nommer un animal, prévient l'[ICWDM](https://icwdm.org/identification/noises/), un site américain sur les dommages causés par la faune. L'isolant et les matériaux changent ce qui vous arrive à l'oreille. Cherchez un deuxième indice.",
            {
              checklist: [
                "Noter l'heure du bruit et le mur d'où il vient, deux jours de suite",
                "Baisser le chauffage de la pièce, fermer l'eau et arrêter les ventilateurs pour voir si le bruit cesse",
                'Sortir au coucher du soleil et regarder le bord du toit pendant que ça bouge',
                "Chercher des crottes au pied du mur, sous l'évier et au sous-sol",
                "Demander au voisin s'il entend la même chose, et à quelle heure",
                'Enregistrer le bruit, le téléphone collé au mur',
              ],
            },
            "Des crottes de 3 à 6 mm au pied d'un mur ou sous l'évier indiquent des souris. Au grenier, elles peuvent aussi venir d'une chauve-souris. La suite est dans [souris dans les murs](guide/mice-in-walls) ou [souris dans le grenier](guide/mice-in-attic).",
          ],
        },
        {
          heading: 'Qui appeler',
          blocks: [
            {
              list: [
                "Pour des souris, des rats, des fourmis charpentières ou des guêpes, c'est nous. [Envoyez-nous l'enregistrement ou une photo](whatsapp). L'[inspection est gratuite](quote).",
                'Pour un écureuil, un raton laveur, une chauve-souris ou un oiseau, appelez une entreprise spécialisée en faune. La [Ville de Montréal](https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages) interdit de capturer, de déplacer ou de tuer un animal sauvage.',
                "Si une chauve-souris vous a touché, ou si vous en trouvez une dans une chambre où quelqu'un dormait, appelez Info-Santé au 811.",
                'Si vous louez, écrivez au propriétaire. Donnez-lui les heures et les pièces que vous avez notées.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: "J'entends gratter dans le mur, mais je ne trouve pas de crottes. Pourquoi?",
          answer: "Les crottes peuvent rester dans le mur. Regardez aussi à l'étage du dessous et de l'autre côté de la cloison. S'il n'y a rien après une semaine, pensez aux fourmis charpentières, à un oiseau ou à un tuyau.",
        },
        {
          question: 'Le bruit dure le jour et la nuit. Est-ce une souris?',
          answer: "C'est possible si ça gratte, s'arrête et change d'endroit. Un son continu, sans pause, vient plutôt d'un appareil, d'un tuyau ou d'un nid d'insectes.",
        },
        {
          question: "Pourquoi le bruit a-t-il commencé à l'automne?",
          answer: "C'est la saison où les souris entrent le plus, quand il commence à faire froid. Le chauffage repart en même temps. Écoutez donc si le bruit suit le thermostat avant d'acheter des trappes.",
        },
        {
          question: 'En appartement, comment savoir si le bruit vient du voisin?',
          answer: "Demandez-lui de noter les heures lui aussi. Si vous entendez la même chose en même temps, la source est entre vos deux logements. Avisez le propriétaire ou le syndicat, parce que des souris peuvent passer [d'un logement à l'autre](guide/pests-from-neighbours).",
        },
      ],
    },
    en: {
      title: 'Noises in walls and ceiling at night: what is it?',
      description: 'Scratching in the ceiling, heavy steps, buzzing or creaking: match the sound to the time and place, then see what to do about it tonight.',
      cardText: 'One table for night, one for day, and one for pipes and heating.',
      heading: 'What is that noise in the wall or ceiling?',
      summary: 'Start with the time. At night, light scratching suggests a mouse and heavy steps suggest a raccoon. Running in broad daylight is often a squirrel. A sound that comes back at regular intervals is more likely a pipe, the heating or an appliance.',
      sections: [
        {
          heading: 'Noises at night',
          blocks: [
            {
              table: {
                caption: 'What you hear between sunset and sunrise',
                head: ['What you hear', 'Where', 'Likely source', 'Tonight'],
                rows: [
                  ['Light scratching, quick running, small squeaks', 'Wall, ceiling, behind cabinets', 'Mouse', 'Set [traps](guide/mouse-traps) along that wall'],
                  ['Scratching and heavier steps', 'Basement, bottom of walls', 'Rat', 'Look for droppings 13 mm or longer, then read [how to get rid of rats](guide/get-rid-of-rats)'],
                  ['Light running, often several animals', 'Attic', 'Flying squirrel', 'Nothing urgent. Do not block any hole'],
                  ['Heavy steps, thumps', 'Roof, attic, chimney', '[Raccoon](guide/raccoons)', 'Do not go up to look'],
                  ['High squeaks and rustling at sunset', 'Edge of the roof, attic', '[Bat](guide/bat-in-house)', 'Go outside and watch where it comes out'],
                  ['Dry rustling, like cellophane', 'One spot in the wall', '[Carpenter ants](guide/get-rid-of-carpenter-ants)', 'Put your ear to the wall and look for sawdust below'],
                ],
              },
            },
            'Mice are mostly active at night, but they move around by day too. Hearing one at noon [does not mean there are a lot of them](https://icwdm.org/species/rodents/house-mice/house-mouse-biology/).',
          ],
        },
        {
          heading: 'Noises during the day',
          blocks: [
            {
              table: {
                caption: 'What you hear in daylight',
                head: ['What you hear', 'Where', 'Likely source', 'Tonight'],
                rows: [
                  ['Quick running and scratching', 'Ceiling, edge of the roof', 'Grey or red [squirrel](guide/squirrels-in-attic)', 'Leave the hole open. From April to November there may be young'],
                  ['Chirping, flapping wings', 'Range hood or dryer vent, edge of the roof', 'Bird', 'Do not block anything until you know if the nest is in use'],
                  ['Chirping or a low grinding', 'Chimney', 'Bird, or young raccoons', 'Do not light a fire'],
                  ['Buzzing in warm weather', 'One spot in the wall, near a hole outside', 'Wasps or bees', 'Leave their way in open and read [buzzing in a wall](guide/buzzing-in-wall)'],
                ],
              },
            },
            'The nest of a migratory bird is protected by law [when it holds a viable egg or a live bird](https://www.canada.ca/en/environment-climate-change/services/avoiding-harm-migratory-birds/fact-sheet-nest-protection-under-mbr-2022.html). For a few species, it is protected all year.',
            'Do not plug the entrance to a wasp nest in a wall either. The wasps can chew a way [into the living space](https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html), according to Virginia Tech.',
          ],
        },
        {
          heading: 'When the house makes the noise',
          blocks: [
            'An animal stops, starts again and moves around. A regular sound that always comes from the same spot is [probably mechanical](https://icwdm.org/identification/noises/).',
            {
              table: {
                caption: 'Pipes, heating and siding',
                head: ['What you hear', 'Where', 'Likely source', 'Tonight'],
                rows: [
                  ['Creaking when the heat comes on or shuts off', 'Along the baseboard heater', '[Metal expanding and shrinking](https://www.protegez-vous.ca/habitation/entretenir-et-ameliorer-son-chauffage-electrique)', 'Turn the thermostat down and see if it stops'],
                  ['A bang when a tap or the washer shuts off', 'Kitchen or bathroom wall', 'Pipe', 'Try it twice more, then call a plumber'],
                  ['Clicking in the wind or at the end of a hot day', 'Outside wall', 'Vinyl siding', 'Nothing. Take a look outside tomorrow'],
                  ['A beep at regular intervals', 'Ceiling', 'Smoke alarm', 'Change the battery'],
                  ['Crackling', 'Near an outlet or switch', 'Electrical wire or connection', 'Do not touch it. Turn off that circuit at the panel and call an electrician'],
                ],
              },
            },
            'If there is smoke or a burning smell, get out and call 911.',
          ],
        },
        {
          heading: 'Find the source in two days',
          blocks: [
            'Sound alone is a poor way to name an animal, warns the [ICWDM](https://icwdm.org/identification/noises/), an American site on wildlife damage. Insulation and building materials change what reaches your ear. Look for a second clue.',
            {
              checklist: [
                'Write down the time of the noise and which wall it comes from, two days in a row',
                'Turn down the heat in the room, shut off the water and stop the fans to see if the noise stops',
                'Go outside at sunset and watch the edge of the roof while it is moving',
                'Look for droppings at the base of the wall, under the sink and in the basement',
                'Ask your neighbour if they hear the same thing, and at what time',
                'Record the noise with your phone against the wall',
              ],
            },
            'Droppings 3 to 6 mm long at the base of a wall or under the sink point to mice. In an attic, they could also come from a bat. Carry on with [mice in the walls](guide/mice-in-walls) or [mice in the attic](guide/mice-in-attic).',
          ],
        },
        {
          heading: 'Who to call',
          blocks: [
            {
              list: [
                'For mice, rats, carpenter ants or wasps, call us. [Send us the recording or a photo](whatsapp). The [inspection is free](quote).',
                'For a squirrel, raccoon, bat or bird, call a company that specializes in wildlife. The [City of Montreal](https://montreal.ca/en/topics/birds-and-other-wild-animals) prohibits capturing, relocating or killing a wild animal.',
                'If a bat touched you, or you find one in a bedroom where someone was sleeping, call Info-Santé at 811.',
                'If you rent, write to your landlord. Include the times and rooms you wrote down.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'I hear scratching in the wall but there are no droppings. Why?',
          answer: 'The droppings may be inside the wall. Check the floor below and the other side of the partition too. If you find nothing after a week, think of carpenter ants, a bird or a pipe.',
        },
        {
          question: 'The noise goes on day and night. Is it a mouse?',
          answer: 'It could be, if it scratches, stops and moves around. A steady sound with no breaks is more likely an appliance, a pipe or an insect nest.',
        },
        {
          question: 'Why did the noise start in the fall?',
          answer: 'That is when mice come in the most, as the weather turns cold. The heating starts up around the same time. Listen to see if the noise follows the thermostat before you buy traps.',
        },
        {
          question: 'In an apartment, how do I know if the noise comes from next door?',
          answer: 'Ask your neighbour to write down the times too. If you both hear it at the same moment, the source is between your two units. Tell the landlord or the condo board, because mice can move [from one unit to another](guide/pests-from-neighbours).',
        },
      ],
    },
  },
};

export default noisesInWalls;
