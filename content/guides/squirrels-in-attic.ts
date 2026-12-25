import type { Guide } from '../types';

const squirrelsInAttic: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'squirrels',
  related: ['guide/mice-in-walls', 'guide/seal-out-mice', 'guide/raccoons', 'guide/bat-in-house', 'pest/mice'],
  sources: [
    { label: 'Ville de Montréal, oiseaux et autres animaux sauvages', url: 'https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages' },
    { label: 'Gouvernement du Québec, écureuil gris', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/ecureuil-gris' },
    { label: 'SOS Miss Dolittle, écureuils', url: 'https://sosmissdolittle.com/animal-blesse-quoi-faire/ecureuil-blesse/' },
    { label: 'Internet Center for Wildlife Damage Management, Tree Squirrels', url: 'https://icwdm.org/species/rodents/tree-squirrels/tree-squirrel-damage-prevention-and-control-methods/' },
    { label: 'Wildlife Illinois, Tree Squirrels', url: 'https://wildlifeillinois.org/identify-wildlife/tree-squirrels/' },
    { label: 'Santé Canada, boules à mites contenant du naphtalène', url: 'https://recalls-rappels.canada.ca/fr/avis-rappel/nouvelles-exigences-etiquetage-et-emballage-boules-mites-contenant-du-naphtalene' },
  ],
  text: {
    fr: {
      title: 'Écureuil dans le grenier ou dans le toit : que faire',
      description: "Bruit dans le grenier? Voyez si c'est un écureuil, une souris, un rat ou une chauve-souris, quand il y a des petits au nid et quand fermer le trou.",
      cardText: "Reconnaître l'animal à l'heure du bruit, laisser sortir l'écureuil et savoir quand fermer le trou.",
      heading: 'Ça court au plafond : est-ce un écureuil?',
      summary: "Des pas rapides au plafond en plein jour viennent probablement d'un écureuil. D'avril à novembre, il peut y avoir des petits au nid, alors ne bouchez pas le trou. Une fois le grenier vide, fermez-le avec un grillage à mailles de 1 cm ou moins.",
      sections: [
        {
          heading: 'Quel animal fait ce bruit?',
          blocks: [
            {
              table: {
                caption: "Les bruits de grenier selon l'heure",
                head: ['Animal', 'Quand', "Ce qu'on entend"],
                rows: [
                  ['Écureuil gris ou roux', 'Le jour', 'Course rapide et grattements au plafond'],
                  ['Polatouche (écureuil volant)', 'La nuit', 'Course légère, souvent de plusieurs animaux'],
                  ['Souris', 'Surtout la nuit', 'Petits grattements dans un mur ou au plafond'],
                  ['Rat', 'Surtout la nuit', 'Pas plus lourds, souvent au bas des murs'],
                  ['Raton laveur', 'La nuit, parfois le jour', 'Pas lourds, coups sourds, cris'],
                  ['Chauve-souris', 'Au coucher et au lever du soleil', 'Petits cris aigus et froissements, parfois rien du tout'],
                ],
              },
            },
            "Le bruit seul ne suffit pas pour nommer l'animal, prévient l'[ICWDM](https://icwdm.org/identification/noises/), un site américain sur les dommages causés par la faune. Sortez pendant que ça court et regardez le bord du toit. Un écureuil entre et sort en plein jour.",
            "Des petits pas la nuit annoncent plutôt des [souris dans les murs](guide/mice-in-walls) ou des [rats](pest/rats). On s'occupe de ces deux-là, mais pas des écureuils.",
          ],
        },
        {
          heading: 'Y a-t-il des petits dans le nid?',
          blocks: [
            "Au Québec, l'écureuil gris met bas [d'avril à août](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/ecureuil-gris), une ou deux fois par année. Les petits restent au nid de 6 à 7 semaines et n'en ont plus besoin vers trois mois, selon [SOS Miss Dolittle](https://sosmissdolittle.com/animal-blesse-quoi-faire/ecureuil-blesse/), un refuge québécois pour la faune. Une portée née à la fin d'août peut donc avoir besoin du nid jusqu'à la fin de novembre.",
            "Si un écureuil va et vient par le même trou au printemps ou en été, tenez pour acquis qu'il y a des petits. Le refuge conseille d'attendre leur départ.",
            "Toujours selon le refuge, un écureuil qui s'acharne sur un trou fraîchement bouché est presque toujours une mère coupée de sa portée. Rouvrez tout de suite, parce que les petits meurent sans elle. L'ICWDM montre un contreplaqué de 1,3 cm rongé par une mère qui voulait les rejoindre.",
          ],
        },
        {
          heading: 'Le laisser sortir, puis fermer',
          blocks: [
            "Attendez que les petits soient partis. La fin de novembre convient bien, avant les grands froids.",
            {
              steps: [
                "Du dehors, en plein jour, repérez le trou qu'il utilise. Notez aussi les autres ouvertures du toit.",
                "Bouchez le trou avec du papier journal froissé, sans tasser.",
                "Attendez deux ou trois jours. Si le papier n'a pas bougé, l'animal est parti. Ne faites pas ce test pendant un grand froid, parce que l'écureuil reste alors au nid.",
                "Allez voir dans le grenier avant de poser le grillage. Un écureuil enfermé cause de gros dégâts en cherchant une sortie.",
              ],
            },
            "Si le papier est repoussé chaque fois, une entreprise spécialisée en faune peut poser une porte à sens unique. L'écureuil sort et ne rentre plus. L'[ICWDM](https://icwdm.org/species/rodents/tree-squirrels/tree-squirrel-damage-prevention-and-control-methods/) la réserve aux périodes sans petits et demande de protéger d'abord les évents et la cheminée, parce que l'animal peut ronger un autre passage.",
          ],
        },
        {
          heading: 'Les réparations qui le gardent dehors',
          blocks: [
            {
              list: [
                "Couvrez chaque ouverture d'un grillage métallique solide, à mailles de 1 cm ou moins.",
                "Posez sur la cheminée le même grillage ou un chapeau conçu pour ça. Les feuilles ne doivent pas s'y accumuler.",
                "Taillez les arbres pour laisser plus de 3 m entre les branches et la maison.",
                "Si l'animal est resté longtemps près de fils électriques, faites-les vérifier. L'[Ontario](https://www.ontario.ca/fr/page/prevention-et-gestion-des-conflits-entre-les-humains-et-les-petits-animaux) conseille aussi de tester les avertisseurs de fumée.",
              ],
            },
            "Profitez de l'échelle pour regarder les fentes plus petites. Une [maison fermée aux souris](guide/seal-out-mice) demande un grillage plus fin.",
          ],
        },
        {
          heading: 'Ce qui est interdit, et ce qui ne marche pas',
          blocks: [
            "La [Ville de Montréal](https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages) l'écrit ainsi : « Il est interdit de capturer, de relocaliser ou de tuer les animaux sauvages. » L'écureuil est dans sa liste. Vous ne pouvez donc pas l'attraper dans une cage pour le relâcher dans un parc.",
            "La fiche du Québec mentionne les boules à mites, mais n'en mettez pas au grenier. [Santé Canada](https://recalls-rappels.canada.ca/fr/avis-rappel/nouvelles-exigences-etiquetage-et-emballage-boules-mites-contenant-du-naphtalene) limite celles au naphtalène à des contenants hermétiques, et leurs vapeurs peuvent causer des maux de tête et des nausées.",
            "Une lumière ou une radio au grenier dérange l'écureuil un temps. Ensuite, il s'y habitue, selon [Wildlife Illinois](https://wildlifeillinois.org/identify-wildlife/tree-squirrels/).",
          ],
        },
        {
          heading: 'Qui appeler',
          blocks: [
            {
              list: [
                "Pour un conseil sur un nid ou une portée, appelez [SOS Miss Dolittle](https://sosmissdolittle.com/faq/) au 418 561-2484. C'est gratuit. Laissez un message détaillé si personne ne répond.",
                "Pour un écureuil blessé, la [Ville](https://montreal.ca/signaler-un-animal-blesse-ou-en-danger) renvoie à Proanima, au 514 379-2525.",
                "Pour les travaux, cherchez une entreprise spécialisée en faune. Demandez-lui quel permis elle détient et ce qu'elle fait si elle trouve des petits. Si elle propose de déplacer l'animal, rappelez-lui la règle de la Ville.",
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Un écureuil est tombé dans ma cheminée. Comment le sortir?',
          answer: "L'Ontario suggère de descendre une corde du haut pour qu'il remonte, ou de le laisser sortir en passant par la maison. Fermez les portes des autres pièces, ouvrez celle du dehors et éloignez-vous. Ne le prenez pas à mains nues.",
        },
        {
          question: "Un écureuil m'a mordu. Que faire?",
          answer: "Lavez la plaie de 10 à 15 minutes à l'eau et au savon, puis appelez tout de suite Info-Santé au 811. C'est la consigne du [gouvernement du Québec](https://www.quebec.ca/sante/problemes-de-sante/a-z/rage-chez-humain/a-propos) pour la morsure d'un animal sauvage.",
        },
        {
          question: 'Je suis locataire. Est-ce à moi de réparer le toit?',
          answer: "Avisez votre propriétaire par écrit, avec une photo du trou et les heures où vous entendez l'animal. Il doit garder le logement habitable. Le guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) explique comment l'aviser.",
        },
        {
          question: 'Est-ce permis de nourrir les écureuils?',
          answer: "Non, pas à Montréal. L'amende minimale est de [300 $](https://montreal.ca/articles/nourrir-un-animal-sauvage-pourrait-vous-couter-cher-16211). Une mangeoire d'oiseaux est permise sur un terrain privé si les écureuils ne peuvent pas l'atteindre et si vous ramassez ce qui tombe.",
        },
      ],
    },
    en: {
      title: 'Squirrels in the attic: how to get them out',
      description: 'Noise in the attic? See whether it is a squirrel, mouse, rat or bat, when there are young in the nest in Quebec, and when you can close the hole.',
      cardText: 'Tell the animal by the hour of the noise, let the squirrel leave and know when to close the hole.',
      heading: 'Something is running overhead. Is it a squirrel?',
      summary: 'Fast footsteps overhead in daylight are probably a squirrel. From April to November there may be young in the nest, so leave the hole open. Once the attic is empty, cover the hole with metal mesh that has openings of 1 cm or less.',
      sections: [
        {
          heading: 'Which animal is making that noise?',
          blocks: [
            {
              table: {
                caption: 'Attic noises by time of day',
                head: ['Animal', 'When', 'What you hear'],
                rows: [
                  ['Grey or red squirrel', 'Daytime', 'Fast running and scratching overhead'],
                  ['Flying squirrel', 'Night', 'Light running, often from several animals'],
                  ['Mouse', 'Mostly at night', 'Faint scratching in a wall or ceiling'],
                  ['Rat', 'Mostly at night', 'Heavier steps, often low in the walls'],
                  ['Raccoon', 'Night, sometimes day', 'Heavy walking, thumps, calls'],
                  ['Bat', 'Sunset and sunrise', 'High squeaks and rustling, or nothing at all'],
                ],
              },
            },
            'Sound alone will not name the animal for certain, says the [ICWDM](https://icwdm.org/identification/noises/), an American site on wildlife damage. Go outside while the running is going on and watch the edge of the roof. A squirrel comes and goes in broad daylight.',
            'Small steps at night are more likely [mice in the walls](guide/mice-in-walls) or [rats](pest/rats). We treat those two, but we do not handle squirrels.',
          ],
        },
        {
          heading: 'Are there young in the nest?',
          blocks: [
            'In Quebec, grey squirrels give birth [between April and August](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/ecureuil-gris) (page in French), once or twice a year. The young stay in the nest for 6 to 7 weeks and stop needing it at about three months, according to [SOS Miss Dolittle](https://sosmissdolittle.com/animal-blesse-quoi-faire/ecureuil-blesse/), a Quebec wildlife refuge. A litter born in late August may need the nest until late November.',
            'If a squirrel keeps using the same hole in spring or summer, assume it has a litter. The refuge advises waiting until the young have left.',
            'The refuge also says that a squirrel frantic to get through a hole you just closed is almost always a mother cut off from her litter. Open it again right away, because the young die without her. The ICWDM shows half-inch plywood that a mother chewed through to reach hers.',
          ],
        },
        {
          heading: 'Let it leave, then close the hole',
          blocks: [
            'Wait until the young are gone. Late November is a good time, before the deep cold.',
            {
              steps: [
                'Find the entrance from outside, in daylight. Note any other openings in the roof too.',
                'Stuff the hole loosely with crumpled newspaper.',
                'Wait two or three days. If the paper has not moved, the animal is gone. Skip this test in a deep freeze, when squirrels stay in the nest.',
                'Look inside the attic before you put up the mesh. A squirrel shut in does a lot of damage trying to get out.',
              ],
            },
            'If the paper gets pushed out every time, a wildlife control company can fit a one-way door. The squirrel leaves and cannot come back in. The [ICWDM](https://icwdm.org/species/rodents/tree-squirrels/tree-squirrel-damage-prevention-and-control-methods/) keeps this for times when there are no young, and says to secure vents and chimneys first because a squirrel may chew its way in elsewhere.',
          ],
        },
        {
          heading: 'Repairs that keep squirrels out',
          blocks: [
            {
              list: [
                'Cover every opening with sturdy metal mesh with gaps of 1 cm or less.',
                'Put the same mesh on the chimney, or a cap made for it. Leaves must not build up there.',
                'Trim trees so there is more than 3 m between the branches and the house.',
                'If the animal spent a long time near electrical wires, have them checked. [Ontario](https://www.ontario.ca/page/preventing-and-managing-conflicts-small-animals) also tells people to test their smoke detectors.',
              ],
            },
            'While the ladder is out, look for smaller gaps as well. [Keeping mice out](guide/seal-out-mice) takes a finer mesh.',
          ],
        },
        {
          heading: 'What is illegal, and what does not work',
          blocks: [
            'The [City of Montreal](https://montreal.ca/en/topics/birds-and-other-wild-animals) says it is "prohibited to capture, relocate or kill wild animals", and squirrels are on its list. That rules out catching one in a cage and letting it go in a park.',
            'The Quebec fact sheet mentions mothballs, but do not put any in the attic. [Health Canada](https://recalls-rappels.canada.ca/en/alert-recall/new-labelling-and-packaging-requirements-naphthalene-containing-mothballs) limits the naphthalene kind to airtight containers, and the vapour can cause headaches and nausea.',
            'A light or a radio in the attic bothers a squirrel for a while. Then it gets used to it, according to [Wildlife Illinois](https://wildlifeillinois.org/identify-wildlife/tree-squirrels/).',
          ],
        },
        {
          heading: 'Who to call',
          blocks: [
            {
              list: [
                'For advice about a nest or a litter, call [SOS Miss Dolittle](https://sosmissdolittle.com/faq/) at 418 561-2484. It is free. Leave a detailed message if nobody picks up.',
                'For an injured squirrel, the [City](https://montreal.ca/en/report-animal-injured-or-danger) sends you to Proanima at 514 379-2525.',
                'For the work itself, look for a wildlife control company. Ask what permit it holds and what it does when it finds young. If it offers to move the animal, remind it of the City rule.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'A squirrel fell down my chimney. How do I get it out?',
          answer: 'Ontario suggests lowering a rope from the top so it can climb, or letting it leave through the house. Close the doors to other rooms, open the one to the outside and stay back. Do not pick it up with bare hands.',
        },
        {
          question: 'A squirrel bit me. What should I do?',
          answer: 'Wash the wound with soap and water for 10 to 15 minutes, then call Info-Santé at 811 right away. That is what the [Quebec government](https://www.quebec.ca/en/health/health-issues/a-z/rabies-in-humans/about) says to do after a bite from a wild animal.',
        },
        {
          question: 'I rent. Do I have to fix the roof?',
          answer: 'Tell your landlord in writing, with a photo of the hole and the times you hear the animal. The landlord has to keep the dwelling fit to live in. Our guide on [who pays the exterminator](guide/who-pays-exterminator) covers how to give notice.',
        },
        {
          question: 'Am I allowed to feed squirrels?',
          answer: 'Not in Montreal. The minimum fine is [$300](https://montreal.ca/en/articles/feeding-wild-animal-could-cost-you-lot-16211). A bird feeder is allowed on private property if squirrels cannot reach it and you pick up what falls.',
        },
      ],
    },
  },
};

export default squirrelsInAttic;
