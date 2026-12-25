import type { Guide } from '../types';

const getRidOfClothesMoths: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'clothes-moths',
  related: ['pest/clothes-moths', 'pest/carpet-beetles', 'guide/get-rid-of-pantry-moths', 'guide/get-rid-of-silverfish', 'contact'],
  sources: [
    { label: 'Institut canadien de conservation, lutte contre les insectes par exposition au froid', url: 'https://www.canada.ca/fr/institut-conservation/services/publications-conservation-preservation/notes-institut-canadien-conservation/lutte-contre-insectes-exposition-froid.html' },
    { label: 'Santé Canada, boules à mites contenant du naphtalène', url: 'https://recalls-rappels.canada.ca/fr/avis-rappel/nouvelles-exigences-etiquetage-et-emballage-boules-mites-contenant-du-naphtalene' },
    { label: 'Gouvernement du Québec, entretenir des textiles', url: 'https://www.quebec.ca/culture/patrimoine-archeologie/proteger/conserver-restaurer/conservation-preventive/objets-valeur/textiles' },
    { label: 'Cornell University, Fabric Pests', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/fabric-pests' },
    { label: 'University of California, Clothes Moths', url: 'https://ipm.ucanr.edu/home-and-landscape/clothes-moths/' },
    { label: 'Penn State Extension, Clothes Moth', url: 'https://extension.psu.edu/clothes-moth' },
  ],
  text: {
    fr: {
      title: "Mites de vêtements : comment s'en débarrasser",
      description: "Des trous dans les vêtements ne viennent pas toujours des mites. Comment le savoir, congeler un lainage sans rater son coup, et traiter un tapis ou un piano.",
      cardText: 'Reconnaître un trou de mite, congeler un lainage et vérifier le tapis ou le piano.',
      heading: 'Se débarrasser des mites de vêtements',
      summary: "Regardez d'abord le tissu. Les mites mangent la laine, la soie et la fourrure, et laissent habituellement le coton propre tranquille. Congelez les lainages touchés une semaine à -20 °C ou confiez-les au nettoyeur, puis passez l'aspirateur dans la garde-robe et sous les tapis.",
      sections: [
        {
          heading: 'Est-ce vraiment un trou de mite?',
          blocks: [
            {
              table: {
                caption: 'Trous dans les vêtements : qui est responsable',
                head: ['Cause', 'Tissu', 'Ce que vous voyez'],
                rows: [
                  ['Mite de vêtements', 'Laine, soie, fourrure, plumes', 'Surface broutée en sillons, puis des trous. De la soie ou de petits étuis sur le tissu'],
                  ['[Anthrène](pest/carpet-beetles)', 'Les mêmes', 'Souvent une grande zone rongée. Des peaux vides, brunes et poilues'],
                  ['Frottement ou accroc', "N'importe lequel, souvent un t-shirt de coton", 'Un trou sans soie ni peaux'],
                ],
              },
            },
            "L'[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/fabric-pests) donne deux exemples de la troisième ligne : la boucle de la ceinture de sécurité, et le bouton du jean qu'on appuie contre le comptoir en cuisinant. Elle conseille de chercher ce genre d'explication quand le tissu ne vient pas d'un animal.",
            "Le coton peut quand même y passer s'il est taché de nourriture ou de sueur, ou s'il est mélangé à de la laine. Lisez l'étiquette avant de conclure.",
          ],
        },
        {
          heading: 'Congeler un lainage sans rater son coup',
          blocks: [
            "L'[Institut canadien de conservation](https://www.canada.ca/fr/institut-conservation/services/publications-conservation-preservation/notes-institut-canadien-conservation/lutte-contre-insectes-exposition-froid.html) a écrit la méthode pour les musées, et elle se fait dans un congélateur ordinaire. Elle échoue quand il ne fait pas assez froid ou qu'on sort l'objet trop tôt.",
            {
              steps: [
                "Demandez-vous d'où vient le vêtement. S'il a passé l'automne au chalet ou au garage, gardez-le un mois à la température de la pièce. Un insecte habitué au froid y survit mieux.",
                "Mettez-le dans un sac de plastique, chassez l'air avec les mains et fermez le sac hermétiquement.",
                "Posez-le à plat. Un paquet deux fois moins épais refroidit quatre fois plus vite.",
                "Laissez-le une semaine à -20 °C. Vérifiez avec un thermomètre, parce que des congélateurs domestiques s'arrêtent à -18 °C. Si le vôtre n'atteint pas -20 °C, comptez au moins deux semaines, la durée que donne le [gouvernement du Québec](https://www.quebec.ca/culture/patrimoine-archeologie/proteger/conserver-restaurer/conservation-preventive/objets-valeur/textiles).",
                "Sortez le sac et attendez une journée avant de l'ouvrir. L'eau se condense alors sur le plastique et le lainage reste sec.",
                "Gardez le sac fermé encore trois semaines et regardez si quelque chose bouge. Si oui, recommencez.",
                "Brossez le vêtement dehors pour enlever la soie et les cocons vides. Vous éviterez une fausse alerte l'an prochain.",
              ],
            },
            "Ne congelez pas un morceau qui a du vinyle souple, du caoutchouc ou un dessin peint. Ces matières deviennent cassantes.",
          ],
        },
        {
          heading: 'La chaleur, si le tissu la supporte',
          blocks: [
            "Le lavage seul ne vient pas toujours à bout des larves, selon Cornell, qui compte sur la sécheuse et donne un minimum de cinq minutes à 50 °C. Pour la chaleur sèche, l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/clothes-moths/) demande au moins 30 minutes à plus de 49 °C. Visez la demi-heure. Pour un chandail de laine, choisissez plutôt le nettoyeur ou le congélateur. La page sur les [mites de vêtements](pest/clothes-moths) donne les températures de lavage.",
          ],
        },
        {
          heading: 'Tapis, divan et piano',
          blocks: [
            "Si les papillons reviennent dans une garde-robe propre, cherchez ailleurs dans la maison.",
            {
              list: [
                "Un petit tapis de laine se suspend dehors. Battez-le et brossez-le pour enlever la plupart des œufs et des larves, selon [Penn State](https://extension.psu.edu/clothes-moth).",
                "Pour un grand tapis, levez les bords et déplacez les meubles, parce que les larves mangent là où personne ne marche. S'il est touché, faites-le nettoyer ou traiter par un professionnel.",
                "Un tapis mur à mur est le plus souvent synthétique, et les mites n'y touchent pas.",
                "Dans un fauteuil rembourré de crin ou de plumes, un produit vaporisé en surface n'atteint pas les larves.",
                "Un piano contient des feutres de laine. S'il sonne mal ou si des touches collent, appelez un technicien de piano. Il pourrait proposer de les remplacer par du feutre synthétique.",
                "Aspirez aussi les bouches d'air et le dessous des plinthes, où les poils de chat et de chien s'accumulent.",
              ],
            },
          ],
        },
        {
          heading: 'Le cèdre et les boules à mites',
          blocks: [
            "Un coffre de cèdre protège s'il ferme bien, mais l'odeur du bois ne règle pas une infestation.",
            "Les boules à mites sont des pesticides. Dans un [avis de 2012](https://recalls-rappels.canada.ca/fr/avis-rappel/nouvelles-exigences-etiquetage-et-emballage-boules-mites-contenant-du-naphtalene), Santé Canada a limité celles au naphtalène à un usage intérieur, dans un contenant hermétique. Les accrocher dans une garde-robe ou les glisser dans un tiroir ne respecte pas cette règle. Leurs vapeurs peuvent causer des maux de tête et des nausées, et un bébé exposé au naphtalène peut faire de l'anémie. Un enfant peut aussi les prendre pour des bonbons. [Québec](https://www.quebec.ca/culture/patrimoine-archeologie/proteger/conserver-restaurer/conservation-preventive/objets-valeur/textiles) conseille de les éviter.",
            "Si vous héritez d'un manteau qui sent la boule à mites, aérez-le dehors, loin des enfants et des animaux, jusqu'à ce que l'odeur soit partie. Ça peut prendre plusieurs jours. Lavez-le ensuite, ou faites-le nettoyer, avant de le porter. En cas d'ingestion, appelez le Centre antipoison du Québec au 1 800 463-5060.",
          ],
        },
        {
          heading: "Savoir si c'est fini",
          blocks: [
            "Les mites de vêtements sont lentes. L'Université de Californie compte de quatre à six mois entre un œuf et ceux de la génération suivante, alors trois semaines sans papillon ne prouvent rien. Accrochez un piège à phéromones dans la garde-robe et surveillez-le au moins six mois. Lisez l'emballage avant de l'acheter, parce que chacune des deux espèces de mites de vêtements a sa propre phéromone. Le piège attrape seulement des mâles, ce qui suffit pour vous avertir.",
            "Vous pouvez régler le cas d'une garde-robe sans nous. Si le piège se remplit encore après le ménage, ou si un tapis de laine mur à mur est touché, [appelez-nous](contact). L'inspection est gratuite.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Faut-il traiter tous les vêtements de la garde-robe?',
          answer: "Sortez-les tous, mais concentrez-vous sur la laine, la soie, la fourrure et le duvet. Ce que vous portez souvent est rarement touché, selon l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef609). Les larves préfèrent le manteau que personne n'a bougé depuis deux ans.",
        },
        {
          question: 'Puis-je vaporiser un insecticide sur mes chandails?',
          answer: "Non. Penn State dit de ne jamais appliquer de pesticide sur les vêtements ou la literie. Le froid, la chaleur et le nettoyage à sec font le travail.",
        },
        {
          question: 'Les sacs sous vide protègent-ils la laine?',
          answer: "Oui, si le vêtement est propre et traité avant d'y entrer. Cornell les recommande au même titre qu'un contenant bien fermé. Un chandail qui contient déjà des œufs reste infesté dans son sac.",
        },
        {
          question: 'Un seul papillon dans la cuisine, est-ce une mite de vêtements?',
          answer: "Probablement pas. Celles-ci fuient la lumière et restent près des lainages. Dans la cuisine, ouvrez la farine et les noix, puis suivez notre guide sur les [mites alimentaires](guide/get-rid-of-pantry-moths).",
        },
      ],
    },
    en: {
      title: 'Clothes moths: how to get rid of them',
      description: 'Holes in your clothes are not always moths. How to tell, how to freeze wool so it works the first time, and what to do about a rug or a piano.',
      cardText: 'How to recognize a moth hole, freeze wool and check the rug or the piano.',
      heading: 'Getting rid of clothes moths',
      summary: 'Look at the fabric first. Moths eat wool, silk and fur, and usually leave clean cotton alone. Freeze the damaged woollens for a week at -20 °C or send them to the dry cleaner, then vacuum the closet and under the rugs.',
      sections: [
        {
          heading: 'Is it really a moth hole?',
          blocks: [
            {
              table: {
                caption: 'Holes in clothes: who did it',
                head: ['Cause', 'Fabric', 'What you see'],
                rows: [
                  ['Clothes moth', 'Wool, silk, fur, feathers', 'Furrows grazed in the surface, then holes. Silk or small cases on the fabric'],
                  ['[Carpet beetle](pest/carpet-beetles)', 'The same ones', 'Often one large chewed area. Empty skins, brown and hairy'],
                  ['Rubbing or a snag', 'Any fabric, often a cotton T-shirt', 'A hole with no silk and no skins'],
                ],
              },
            },
            '[Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/fabric-pests) gives two examples for that third row: a seat belt buckle, and a pant button pressed against the counter while you cook. It suggests looking for that kind of explanation when the fabric does not come from an animal.',
            'Cotton can still get eaten if it is stained with food or sweat, or blended with wool. Read the label before you decide.',
          ],
        },
        {
          heading: 'Freezing wool so it works the first time',
          blocks: [
            'The [Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/controlling-insects-low-temperature.html) wrote the method for museums, and it can be done in an ordinary freezer. It fails when the freezer is not cold enough or the item comes out too soon.',
            {
              steps: [
                'Think about where the garment has been. If it spent the fall at the cottage or in the garage, keep it at room temperature for a month. An insect that is used to the cold survives freezing better.',
                'Put it in a plastic bag, push the air out with your hands and seal the bag tight.',
                'Lay it flat. A bundle half as thick cools four times faster.',
                'Leave it for a week at -20 °C. Check with a thermometer, because some home freezers stop at -18 °C. If yours does not reach -20 °C, allow at least two weeks, the time given by the [Quebec government](https://www.quebec.ca/culture/patrimoine-archeologie/proteger/conserver-restaurer/conservation-preventive/objets-valeur/textiles) (in French).',
                'Take the bag out and wait a day before you open it. The water then condenses on the plastic and the wool stays dry.',
                'Keep the bag closed for another three weeks and watch for anything moving. If something does, start over.',
                'Brush the garment outside to remove silk and empty cocoons. That saves you a false alarm next year.',
              ],
            },
            'Do not freeze anything with soft vinyl, rubber or a painted design. Those materials turn brittle.',
          ],
        },
        {
          heading: 'Heat, if the fabric can take it',
          blocks: [
            'Washing alone does not always finish off the larvae, says Cornell, which relies on the dryer and gives a minimum of five minutes at 50 °C. For dry heat, the [University of California](https://ipm.ucanr.edu/home-and-landscape/clothes-moths/) asks for at least 30 minutes above 49 °C. Aim for the half hour. For a wool sweater, choose the dry cleaner or the freezer instead. The [clothes moth](pest/clothes-moths) page gives the washing temperatures.',
          ],
        },
        {
          heading: 'Rugs, sofas and pianos',
          blocks: [
            'If moths come back to a clean closet, look elsewhere in the home.',
            {
              list: [
                'Hang a small wool rug outside. Beat it and brush it to get rid of most of the eggs and larvae, according to [Penn State](https://extension.psu.edu/clothes-moth).',
                'For a large rug, lift the edges and move the furniture, because larvae feed where nobody walks. If it is infested, have it cleaned or treated by a professional.',
                'Wall-to-wall carpet is usually synthetic, and moths do not touch it.',
                'In an armchair stuffed with horsehair or feathers, a spray on the surface does not reach the larvae.',
                'A piano has wool felts inside. If it sounds off or the keys stick, call a piano technician, who may suggest replacing them with synthetic felt.',
                'Vacuum the air vents and under the baseboards too, where cat and dog hair collects.',
              ],
            },
          ],
        },
        {
          heading: 'Cedar and mothballs',
          blocks: [
            'A cedar chest protects your clothes if it closes tightly, but the smell of the wood does not end an infestation.',
            'Mothballs are pesticides. In a [2012 notice](https://recalls-rappels.canada.ca/en/alert-recall/new-labelling-and-packaging-requirements-naphthalene-containing-mothballs), Health Canada limited the naphthalene kind to indoor use in an airtight container. Hanging them in a closet or slipping them in a drawer breaks that rule. The vapours can cause headaches and nausea, and a baby exposed to naphthalene can develop anemia. A child can also mistake them for candy. [Quebec](https://www.quebec.ca/culture/patrimoine-archeologie/proteger/conserver-restaurer/conservation-preventive/objets-valeur/textiles) (in French) says to avoid them.',
            'If you inherit a coat that smells of mothballs, air it outside, away from children and pets, until the smell is gone. That can take several days. Then wash it or have it cleaned before you wear it. If someone swallows one, call the Quebec Poison Control Centre at 1 800 463-5060.',
          ],
        },
        {
          heading: 'Knowing when it is over',
          blocks: [
            'Clothes moths are slow. The University of California counts four to six months from one egg to the eggs of the next generation, so three weeks without a moth prove nothing. Hang a pheromone trap in the closet and keep an eye on it for at least six months. Read the box before you buy, because each of the two clothes moth species has its own pheromone. The trap only catches males, which is enough to warn you.',
            'You can deal with a closet without us. If the trap keeps filling after the cleanup, or a wall-to-wall wool carpet is infested, [call us](contact). The inspection is free.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do I have to treat everything in the closet?',
          answer: 'Take it all out, but put your effort into wool, silk, fur and down. What you wear often is seldom infested, says the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef609). Larvae prefer the coat nobody has moved in two years.',
        },
        {
          question: 'Can I spray insecticide on my sweaters?',
          answer: 'No. Penn State says never to apply pesticides to clothing or bedding. Cold, heat and dry cleaning do the job.',
        },
        {
          question: 'Do vacuum storage bags protect wool?',
          answer: 'Yes, if the garment is clean and treated before it goes in. Cornell recommends them alongside tightly sealed containers. A sweater that already has eggs in it is still infested inside its bag.',
        },
        {
          question: 'I saw one moth in the kitchen. Is it a clothes moth?',
          answer: 'Probably not. Clothes moths avoid light and stay close to woollens. In the kitchen, open the flour and the nuts, then follow our [pantry moth](guide/get-rid-of-pantry-moths) guide.',
        },
      ],
    },
  },
};

export default getRidOfClothesMoths;
