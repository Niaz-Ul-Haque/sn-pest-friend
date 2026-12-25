import type { Pest } from '../types';

const carpenterAnts: Pest = {
  updated: '2026-12-24',
  related: ['pest/ants', 'pest/termites', 'guide/get-rid-of-ants', 'guide/choose-exterminator', 'prices'],
  sources: [
    { label: 'Santé Canada, fourmis charpentières', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis-charpentieres.html' },
    { label: 'CAA-Québec, la fourmi', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-fourmi' },
    { label: 'Protégez-Vous, fourmis charpentières', url: 'https://www.protegez-vous.ca/habitation/fourmis-charpentieres' },
    { label: 'NC State University, biology and control of carpenter ants', url: 'https://content.ces.ncsu.edu/biology-and-control-of-carpenter-ants' },
  ],
  text: {
    fr: {
      title: 'Fourmis charpentières à Montréal : signes et traitement',
      description: "Grosses fourmis noires, sciure ou fourmis ailées en hiver? Comment trouver le nid, quoi réparer ensuite et le prix de départ : 120 $, taxes incluses.",
      heading: 'Fourmis charpentières dans la maison',
      summary: "De grosses fourmis noires dans la maison en hiver, ou des fourmis ailées à l'intérieur, indiquent probablement un nid dans la structure. Elles creusent le bois humide sans le manger. Il faut trouver le nid, le traiter, puis réparer ce qui mouille le bois.",
      imageCaption: "La fourmi charpentière noire est l'une des plus grosses fourmis du Québec. Elle a la taille très mince et les antennes coudées.",
      facts: [
        { label: 'Taille', value: 'De 6 à 25 mm' },
        { label: 'Quand elle sort', value: 'Surtout après le coucher du soleil' },
        { label: 'Bois préféré', value: "Humide, 15 % d'eau ou plus" },
        { label: 'Distance parcourue', value: "Jusqu'à 90 m du nid" },
      ],
      signs: [
        {
          title: 'De petits tas de sciure',
          text: "On dirait des copeaux de crayon, avec parfois des morceaux d'insectes dedans. Balayez, puis regardez le lendemain. Un tas qui revient au même endroit veut dire que des fourmis creusent tout près. De la poudre fine sous de petits trous ronds fait plutôt penser aux [lyctes](pest/powderpost-beetles).",
        },
        {
          title: "Des fourmis ailées à l'intérieur",
          text: 'Elles se rassemblent souvent aux fenêtres pour sortir. Santé Canada y voit le signe d\'une colonie dans le bâtiment.',
        },
        {
          title: 'De grosses fourmis le soir',
          text: "Vous en croisez une ou deux dans la salle de bain ou sous l'évier, tard, quand la lumière est restée éteinte.",
        },
        {
          title: 'Un froissement dans le mur',
          text: "Il est léger et plus facile à entendre la nuit. Collez l'oreille au mur près de l'endroit où vous trouvez la sciure.",
        },
        {
          title: 'De petites fentes dans une moulure',
          text: 'Les ouvrières poussent leurs débris par ces ouvertures. Vérifiez les cadres de fenêtres et les marches de bois.',
        },
        {
          title: 'Du bois mou',
          text: "Appuyez avec un tournevis sur le bas d'un cadre ou d'une marche. S'il s'enfonce, le bois est pourri ou creusé, et l'eau vient de quelque part.",
        },
      ],
      actNow: [
        "Après le coucher du soleil, suivez une fourmi sans la déranger. Notez le mur, le cadre ou la prise où elle disparaît.",
        'Prenez en photo la fourmi, ses ailes si elle en a, et la sciure. [Envoyez-nous le tout](whatsapp).',
        "Cherchez l'eau : une tache au plafond, une gouttière qui déborde, un joint de douche usé, un cadre de fenêtre noirci.",
        "Sortez le bois de chauffage qui est dans la maison ou le garage.",
        "Ne vaporisez pas les fourmis que vous voyez. Elles changent de chemin et le nid devient plus difficile à trouver.",
      ],
      treatment: [
        "On vous demande d'abord où et à quelle heure vous les voyez, et s'il y a déjà eu un dégât d'eau. On inspecte ensuite les endroits humides, le grenier, le sous-sol et le tour de la maison. La colonie mère est souvent dehors, dans une souche ou un arbre, et celle de la maison est un nid satellite. On cherche donc les deux.",
        "Quand le nid est accessible, on le traite directement. Sinon, on place un appât sur leurs pistes et les ouvrières le rapportent au nid. Selon l'Université d'État de la Caroline du Nord, il faut compter de 7 à 10 jours avant de voir nettement moins de fourmis. Nos produits sont homologués par Santé Canada, et tout le monde sort pendant l'application d'un pesticide, animaux compris.",
        'Pour préparer la visite :',
        {
          list: [
            "Dégagez la trappe du grenier, le vide sanitaire et l'espace sous les éviers.",
            "Gardez un peu de sciure et deux ou trois fourmis dans un sac.",
            "N'appliquez aucun insecticide près des pistes avant la visite.",
            "Préparez la liste des fuites et des rénovations dont vous vous souvenez, même les vieilles.",
          ],
        },
        "Après, laissez l'appât et les fourmis mortes où ils sont. D'autres fourmis peuvent les rapporter au nid, et le produit avec. Il reste ensuite à réparer le bois et la fuite, comme on l'explique plus bas.",
      ],
      identification: [
        "La fourmi charpentière noire est foncée au complet. La rouge a le devant du corps brun rougeâtre. Les ouvrières d'un même nid n'ont pas toutes la même taille, alors une petite à côté d'une grosse ne veut pas dire deux espèces.",
        {
          table: {
            caption: 'Fourmi charpentière ou termite',
            head: ['Indice', 'Fourmi charpentière', 'Termite'],
            rows: [
              ['Milieu du corps', 'Très étroit', 'Large, sans étranglement'],
              ['Antennes', 'Coudées', 'Droites'],
              ['Ce qu\'elle fait du bois', 'Elle le creuse et rejette la sciure', 'Il le mange'],
              ['Intérieur des galeries', 'Lisse et propre', 'Avec une matière qui ressemble à de la boue'],
              ['À Montréal', 'Courante', 'Aucune population confirmée'],
            ],
          },
        },
        "Si vous hésitez encore, notre page sur les [termites](pest/termites) compare aussi les insectes ailés. Pour une fourmi plus petite qui sort du patio, voyez plutôt les [fourmis de pavé](pest/pavement-ants).",
      ],
      lifecycle: [
        {
          title: 'Une reine seule',
          text: "Après l'accouplement, elle s'installe dans du bois humide. La colonie peut prendre jusqu'à six ans pour arriver à maturité.",
        },
        {
          title: 'La colonie adulte',
          text: "Elle compte environ 2 000 à 3 000 ouvrières. La reine peut vivre jusqu'à 15 ans et ne quitte pas le nid principal.",
        },
        {
          title: 'Les nids satellites',
          text: "Un groupe d'ouvrières déménage plus près de la nourriture, souvent dans une maison. Ce nid n'a pas de reine, mais la sciure et le bruit sont les mêmes.",
        },
        {
          title: "L'essaimage",
          text: 'Les fourmis ailées naissent en automne et prennent leur vol au printemps. Une grande colonie en produit de 200 à 400 par année.',
        },
      ],
      hidingPlaces: [
        "Les cadres de fenêtres et de portes qui prennent l'eau",
        'Le grenier et le bord du toit, surtout derrière une gouttière bouchée',
        "L'intérieur des murs et des portes creuses",
        "L'isolant en mousse",
        'Les marches, les galeries et les balcons de bois',
        'Dehors : souches, arbres morts, bûches et cordes de bois',
      ],
      health: [
        "Santé Canada parle de dégâts au bois et ne signale pas de maladie liée à ces fourmis. C'est la maison qui est à risque. Les fourmis commencent dans du bois humide, et une grosse colonie peut continuer dans du bois sain.",
        "Leur présence peut aussi révéler une fuite. Si le nid est près d'une douche ou d'une fenêtre, vérifiez les joints et le bois autour.",
      ],
      prevention: [
        {
          title: 'Réparez les fuites en premier',
          text: 'Le toit, les gouttières, le robinet extérieur, le contour du bain. Un bois qui reste sec les attire moins.',
        },
        {
          title: 'Éloignez le bois de chauffage',
          text: "Cordez-le loin du mur, sous un abri aéré, et rentrez seulement ce que vous brûlez dans la journée.",
        },
        {
          title: 'Coupez les branches',
          text: 'Laissez au moins 30 cm entre les arbres et la maison. Les fils et les branches leur servent de chemin.',
        },
        {
          title: 'Enlevez les souches',
          text: 'Une souche ou un bout de bois enterré près de la fondation peut abriter la colonie mère.',
        },
        {
          title: 'Entretenez les balcons',
          text: 'Repeignez-les régulièrement et remplacez une planche pourrie avant que le reste suive.',
        },
        {
          title: 'Calfeutrez les passages',
          text: "Vérifiez l'entrée des câbles, des tuyaux et de l'air climatisé, ainsi que les fissures de la fondation.",
        },
      ],
      extraSections: [
        {
          heading: 'Quoi réparer après le traitement',
          blocks: [
            "Un nid traité dans un mur encore mouillé peut être remplacé par un autre. Santé Canada recommande de régler l'humidité et de changer le bois pourri ou infesté.",
            {
              steps: [
                "Réglez la source d'eau. Rien d'autre ne tient si le bois continue de se mouiller.",
                "Ouvrez ce qu'il faut pour voir l'étendue des dégâts. Il faut parfois enlever une moulure, un bout de gypse ou un morceau de revêtement.",
                "Remplacez le bois mou ou vidé. Pour une poutre ou une solive, faites-la évaluer par un entrepreneur en structure.",
                "Laissez sécher et aérez avant de refermer.",
                "Calfeutrez, puis surveillez l'endroit au printemps suivant.",
              ],
            },
          ],
        },
        {
          heading: "Ce que la saison vous dit",
          blocks: [
            {
              table: {
                caption: 'Fourmis charpentières selon le moment où vous les voyez',
                head: ['Ce que vous voyez', 'Ce que ça veut dire'],
                rows: [
                  ['Fourmis ailées dans la maison en hiver', 'Le nid est presque sûrement dans le bâtiment chauffé. Faites inspecter maintenant.'],
                  ['Grosses ouvrières dans la maison en hiver', 'Même conclusion, même sans ailes.'],
                  ["Nuée de fourmis ailées à l'intérieur au printemps", 'Une colonie bien installée essaime depuis la maison.'],
                  ['Une ou deux ouvrières au printemps', 'Elles peuvent venir du dehors pour manger. Surveillez pendant une ou deux semaines.'],
                  ["Fourmis dans un arbre ou une souche en été", "Rien à traiter si le nid est loin de la maison. Protégez-Vous rappelle qu'elles ont leur place dans l'écosystème."],
                ],
              },
            },
          ],
        },
      ],
      faqs: [
        {
          question: "Comment savoir si j'ai un nid de fourmis charpentières?",
          answer: "Cherchez de la sciure qui revient au même endroit, un froissement dans le mur la nuit et de grosses fourmis après le coucher du soleil. Des fourmis ailées ou des ouvrières à l'intérieur en hiver sont le signe le plus clair.",
        },
        {
          question: 'Les fourmis charpentières mangent-elles le bois?',
          answer: "Non. Elles le creusent pour se loger et rejettent la sciure. Elles mangent des insectes, des liquides sucrés et ce qu'elles trouvent dans la cuisine.",
        },
        {
          question: 'Quels dégâts font-elles?',
          answer: "Elles creusent les cadres de fenêtres, les marches, les portes creuses et parfois des poutres. Protégez-Vous note qu'il faut parfois remplacer le bois attaqué et refaire un mur ou un plafond. Plus on trouve le nid tôt, moins il y a de bois à changer. Si vous venez d'acheter la maison, lisez le guide sur le [vice caché](guide/buying-house-pests).",
        },
        {
          question: 'Pourquoi reviennent-elles chaque année?',
          answer: "Souvent parce qu'on a traité le nid satellite et que la colonie mère est encore dans une souche ou un arbre voisin. L'autre raison est un bois resté humide. Vérifiez les deux avant de payer un nouveau traitement.",
        },
        {
          question: 'Puis-je les éliminer moi-même?',
          answer: "Un appât homologué placé sur la piste après le coucher du soleil peut suffire pour un petit nid. Si vous ne trouvez pas le nid, ou s'il y a de la sciure à plusieurs endroits, faites inspecter la maison. Protégez-Vous recommande aussi un spécialiste, parce qu'il faut trouver plusieurs nids.",
        },
        {
          question: 'Combien coûte un exterminateur pour les fourmis charpentières?',
          answer: "Notre prix de départ est de 120 $, taxes incluses. Il monte s'il y a plusieurs nids ou si le nid est difficile à atteindre. Le remplacement du bois abîmé n'est pas compris. L'inspection et la [soumission](quote) sont gratuites, et la liste complète est sur la page des [prix](prices).",
        },
      ],
    },
    en: {
      title: 'Carpenter ants in Montreal: signs and treatment',
      description: 'Big black ants, sawdust or winged ants indoors in winter? How the nest is found, what to repair afterward, and our starting price of $120, taxes included.',
      heading: 'Carpenter ants in the house',
      summary: 'Big black ants indoors in winter, or winged ants inside at any time, probably mean there is a nest in the structure. They hollow out damp wood without eating it. You need to find the nest, treat it, then fix whatever is wetting the wood.',
      imageCaption: 'The black carpenter ant is one of the largest ants in Quebec. It has a very narrow waist and bent antennae.',
      facts: [
        { label: 'Size', value: '6 to 25 mm' },
        { label: 'When it comes out', value: 'Mostly after sunset' },
        { label: 'Wood it likes', value: 'Damp, 15% moisture or more' },
        { label: 'How far it travels', value: 'Up to 90 m from the nest' },
      ],
      signs: [
        {
          title: 'Small piles of sawdust',
          text: 'It looks like pencil shavings, sometimes with bits of insect mixed in. Sweep it up and check the next day. If a pile comes back in the same place, ants are digging close by. Fine powder under small round holes suggests [powderpost beetles](pest/powderpost-beetles) instead.',
        },
        {
          title: 'Winged ants indoors',
          text: 'They often gather at windows and try to get out. Health Canada treats this as a sign of a colony in the building.',
        },
        {
          title: 'Big ants in the evening',
          text: 'You run into one or two in the bathroom or under the sink, late, after the lights have been off for a while.',
        },
        {
          title: 'A dry rustling in the wall',
          text: 'The sound is faint and easier to hear at night. Put your ear to the wall near the spot where you found sawdust.',
        },
        {
          title: 'Narrow slits in the trim',
          text: 'Workers push their debris out through these openings. Check window frames and wooden steps.',
        },
        {
          title: 'Soft wood',
          text: 'Press a screwdriver into the bottom of a frame or a step. If it sinks in, the wood is rotten or hollow, and water is coming from somewhere.',
        },
      ],
      actNow: [
        'After sunset, follow one ant without disturbing it. Note the wall, frame or outlet where it disappears.',
        'Photograph the ant, its wings if it has any, and the sawdust. [Send us the pictures](whatsapp).',
        'Look for water: a stain on the ceiling, an overflowing gutter, worn caulking around the shower, a darkened window frame.',
        'Move firewood out of the house and garage.',
        'Do not spray the ants you see. They change route and the nest gets harder to find.',
      ],
      treatment: [
        'We start by asking where and when you see them, and whether there was ever water damage. Then we inspect the damp spots, the attic, the basement and the outside of the house. The parent colony is often outdoors in a stump or a tree, and the one in the house is a satellite nest. We look for both.',
        'If we can reach the nest, we treat it directly. If not, we put bait on their trails and the workers take it home. NC State University says to allow 7 to 10 days before you see far fewer ants. Our products are registered by Health Canada, and everyone leaves while a pesticide is applied, pets included.',
        'To get ready:',
        {
          list: [
            'Clear the way to the attic hatch, the crawl space and the area under the sinks.',
            'Keep a little sawdust and two or three ants in a bag.',
            'Put no insecticide near the trails before we visit.',
            'List the leaks and renovations you remember, old ones too.',
          ],
        },
        'Afterward, leave the bait and the dead ants where they are. Other ants may carry them back to the nest, and the product goes with them. The other half of the job is repairing the leak and the wood, which we explain below.',
      ],
      identification: [
        'The black carpenter ant is dark all over. The red one has a reddish-brown front half. Workers from the same nest come in different sizes, so a small one beside a big one does not mean two species.',
        {
          table: {
            caption: 'Carpenter ant or termite',
            head: ['Clue', 'Carpenter ant', 'Termite'],
            rows: [
              ['Waist', 'Very narrow', 'Thick, no pinch in the middle'],
              ['Antennae', 'Bent like an elbow', 'Straight'],
              ['What it does with wood', 'Digs it out and drops sawdust', 'Eats it'],
              ['Inside the tunnels', 'Smooth and clean', 'Lined with something like mud'],
              ['In Montreal', 'Common', 'No confirmed population'],
            ],
          },
        },
        'If you are still unsure, our [termite](pest/termites) page compares the winged insects as well. For a smaller ant coming out of the patio, see [pavement ants](pest/pavement-ants).',
      ],
      lifecycle: [
        {
          title: 'One queen',
          text: 'After mating, she settles into damp wood. The colony can take up to six years to mature.',
        },
        {
          title: 'The adult colony',
          text: 'It has about 2,000 to 3,000 workers. The queen can live up to 15 years and stays in the main nest.',
        },
        {
          title: 'Satellite nests',
          text: 'A group of workers moves closer to food, often into a house. This nest has no queen, but it makes the same sawdust and the same noise.',
        },
        {
          title: 'Swarming',
          text: 'Winged ants are produced in the fall and fly in spring. A large colony makes 200 to 400 of them a year.',
        },
      ],
      hidingPlaces: [
        'Window and door frames that take on water',
        'The attic and roof edge, especially behind a blocked gutter',
        'Inside walls and hollow doors',
        'Foam insulation',
        'Wooden steps, porches and balconies',
        'Outdoors: stumps, dead trees, logs and woodpiles',
      ],
      health: [
        'Health Canada describes damage to wood and does not mention any disease linked to these ants. The risk is to the house. They start in damp wood, and a big colony can carry on into sound wood.',
        'They can also point to a leak. If the nest is near a shower or a window, check the caulking and the wood around it.',
      ],
      prevention: [
        {
          title: 'Fix leaks first',
          text: 'Roof, gutters, outdoor tap, the edge of the tub. Dry wood attracts them less.',
        },
        {
          title: 'Keep firewood away',
          text: 'Stack it away from the wall under a ventilated shelter, and bring in only what you will burn that day.',
        },
        {
          title: 'Cut back branches',
          text: 'Leave at least 30 cm between trees and the house. Ants use wires and branches as roads.',
        },
        {
          title: 'Take out stumps',
          text: 'A stump or a piece of buried wood near the foundation can hold the parent colony.',
        },
        {
          title: 'Look after balconies',
          text: 'Repaint them regularly and replace a rotten board before the others go too.',
        },
        {
          title: 'Seal the openings',
          text: 'Check where cables, pipes and the air conditioner enter, and any crack in the foundation.',
        },
      ],
      extraSections: [
        {
          heading: 'What to repair after treatment',
          blocks: [
            'If the wall is still wet, another nest can replace the one we treated. Health Canada recommends fixing the moisture and replacing decayed or infested wood.',
            {
              steps: [
                'Fix the source of the water. No other repair will last if the wood keeps getting wet.',
                'Open up enough to see how far the damage goes. You may have to take off some trim, drywall or siding.',
                'Replace wood that is soft or hollow. For a beam or a joist, have a structural contractor look at it.',
                'Let everything dry and air out before closing the wall.',
                'Caulk, then check the spot again the next spring.',
              ],
            },
          ],
        },
        {
          heading: 'What the season tells you',
          blocks: [
            {
              table: {
                caption: 'Carpenter ants by the time of year you see them',
                head: ['What you see', 'What it means'],
                rows: [
                  ['Winged ants in the house in winter', 'The nest is almost certainly in the heated building. Have it inspected now.'],
                  ['Big workers in the house in winter', 'Same conclusion, even without wings.'],
                  ['A swarm of winged ants indoors in spring', 'An established colony is swarming from inside the house.'],
                  ['One or two workers in spring', 'They may be coming in from outside to feed. Watch for a week or two.'],
                  ['Ants in a tree or a stump in summer', 'Nothing to treat if the nest is far from the house. Protégez-Vous points out that they have a place in the ecosystem.'],
                ],
              },
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'How do I know if I have a carpenter ant nest?',
          answer: 'Look for sawdust that comes back in the same place, a rustling in the wall at night and big ants after sunset. Winged ants or workers indoors in winter are the clearest sign.',
        },
        {
          question: 'Do carpenter ants eat wood?',
          answer: 'No. They hollow it out to live in and push the sawdust out. They eat insects, sweet liquids and whatever they find in the kitchen.',
        },
        {
          question: 'What damage do carpenter ants do?',
          answer: 'They tunnel through window frames, steps, hollow doors and sometimes beams. Protégez-Vous notes that the damaged wood may have to be replaced and a wall or ceiling rebuilt. The sooner the nest is found, the less wood there is to replace. If you just bought the house, read our guide to [hidden defects](guide/buying-house-pests).',
        },
        {
          question: 'Why do they come back every year?',
          answer: 'Often because the satellite nest was treated and the parent colony is still in a stump or tree nearby. The other reason is wood that stayed damp. Check both before you pay for another treatment.',
        },
        {
          question: 'Can I get rid of them myself?',
          answer: 'A registered bait placed on the trail after sunset may be enough for a small nest. If you cannot find the nest, or there is sawdust in several places, have the house inspected. Protégez-Vous also recommends a specialist, because there are several nests to find.',
        },
        {
          question: 'How much does carpenter ant treatment cost?',
          answer: 'Our starting price is $120, taxes included. It goes up if there are several nests or if the nest is hard to reach. Replacing damaged wood is not included. The inspection and [quote](quote) are free, and the full list is on our [prices](prices) page.',
        },
      ],
    },
  },
};

export default carpenterAnts;
