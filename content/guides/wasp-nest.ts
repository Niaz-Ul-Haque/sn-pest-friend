import type { Guide } from '../types';

const waspNest: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'wasps',
  imageAlt: {
    fr: "Gros plan d'une guêpe noire et brune à bandes jaunes posée sur une pierre",
    en: 'Close-up of a black and brown wasp with yellow bands resting on a stone',
  },
  related: ['pest/wasps', 'pest/hornets', 'guide/pest-calendar', 'prices', 'contact'],
  sources: [
    { label: 'Santé Canada, guêpes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/guepes.html' },
    { label: 'CAA-Québec, la guêpe', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-guepe' },
    { label: 'Gouvernement du Québec, frelons, guêpes et abeilles', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/prevention-biosecurite/sante-abeilles/frelons-guepes-abeilles' },
    { label: 'City of Montreal, insect pests', url: 'https://montreal.ca/en/topics/insect-pests' },
    { label: 'Government of British Columbia, Yellow Jackets', url: 'https://www2.gov.bc.ca/gov/content/environment/pesticides-pest-management/managing-pests/insects/yellow-jackets' },
    { label: "INSPQ, soigner une piqûre d'insecte", url: 'https://www.inspq.qc.ca/node/670856' },
  ],
  text: {
    fr: {
      title: "Nid de guêpes : que faire et quand l'enlever",
      description: "Laisser le nid, l'enlever soi-même ou appeler? Un tableau pour décider, les étapes pour un petit nid et quoi faire s'il est dans un mur ou dans le sol.",
      cardText: "Quand laisser le nid, quand l'enlever et pourquoi ne jamais boucher le trou.",
      heading: "J'ai trouvé un nid de guêpes, que faire?",
      summary: "Si personne ne passe près du nid, laissez-le. Il sera vide en novembre ou en décembre et s'enlèvera alors sans grand risque. Appelez s'il est dans un mur, dans le sol ou près d'une porte, ou si quelqu'un chez vous est allergique. Ne bouchez pas le trou d'entrée.",
      sections: [
        {
          heading: 'Le laisser, l\'enlever ou appeler',
          blocks: [
            {
              table: {
                caption: "Quoi faire selon l'endroit où se trouve le nid",
                head: ['Le nid', 'Quoi faire'],
                rows: [
                  ['Au fond du terrain, loin du passage', "Laissez-le jusqu'en novembre ou décembre"],
                  ["Petit, ouvert, de la taille d'une main, facile à atteindre", "Vous pouvez l'enlever vous-même, le soir"],
                  ["Gros nid gris fermé, à moins de 3 m d'une entrée", 'Appelez'],
                  ['Dans un mur, un soffite ou un grenier', "Ne bouchez rien et appelez"],
                  ["Dans le sol, près d'une terrasse ou d'une aire de jeux", "Gardez vos distances et appelez"],
                  ['Trouvé en hiver', "Enlevez-le, les guêpes à l'intérieur sont mortes"],
                ],
              },
            },
            "Une personne allergique aux piqûres ne devrait s'occuper d'aucun nid, même petit. Santé Canada et le gouvernement du Québec recommandent d'ailleurs de confier ce travail à un professionnel dès que le nid est actif.",
          ],
        },
        {
          heading: "À ne pas faire près d'un nid",
          blocks: [
            {
              list: [
                "Verser de l'essence dans un nid. Elle s'enflamme, ses vapeurs sont dangereuses et le risque de piqûre augmente.",
                "Tondre le gazon ou creuser près d'un nid au sol.",
                "Arroser d'insecticide l'extérieur d'un gros nid fermé. Le produit reste en surface et les guêpes sortent.",
                "Écraser une guêpe près du nid. Elle libère une alarme chimique qui en appelle d'autres.",
                "Braquer une lumière blanche sur le nid le soir.",
              ],
            },
          ],
        },
        {
          heading: 'Enlever un petit nid soi-même',
          blocks: [
            "Ces étapes valent pour un petit nid qui pend à une seule tige et que vous atteignez les deux pieds au sol. S'il faut une échelle, laissez faire quelqu'un d'équipé.",
            {
              steps: [
                "Observez le nid de jour, à distance, et choisissez par où vous reculerez.",
                'Attendez la tombée du jour. Les guêpes sont alors rentrées et moins actives.',
                'Mettez un chandail à manches longues, un pantalon long, des gants et un filet qui couvre la tête et le cou.',
                "Éclairez avec une lampe de poche munie d'un filtre rouge, sans viser le nid.",
                "Enveloppez tout le nid dans un sac de plastique solide, puis détachez la tige.",
                'Fermez le sac aussitôt et glissez-le dans un deuxième.',
                'Mettez le tout au congélateur au moins 48 heures avant de le jeter.',
                "Retournez voir le lendemain, de loin. S'il reste un va-et-vient, arrêtez là et appelez.",
              ],
            },
            "Pour un très petit nid, CAA-Québec propose de vaporiser 1 part de savon à vaisselle dans 3 parts d'eau. Si les guêpes se mettent à piquer pendant que vous travaillez, éloignez-vous le plus vite possible.",
          ],
        },
        {
          heading: 'Un nid dans un mur ou un soffite',
          blocks: [
            "Des guêpes entrent et sortent par une fente de la brique ou du revêtement, et vous ne voyez pas de nid. Il est dans la cavité.",
            "Laissez la fente ouverte. Selon le gouvernement de la Colombie-Britannique, des guêpes enfermées peuvent ronger le bois ou suivre les fils électriques jusque dans la maison. Si une tache humide apparaît sur le plafond ou le mur du même côté, n'y touchez pas : le nid peut être juste derrière.",
            "En attendant la visite, fermez les fenêtres les plus proches et gardez les enfants et le chien loin de ce mur. Filmez le va-et-vient à distance. La vidéo nous montre l'entrée exacte.",
            "La fente se bouche plus tard, une fois la colonie morte. Sinon, une nouvelle reine peut s'y installer au printemps.",
          ],
        },
        {
          heading: 'Un nid dans le sol',
          blocks: [
            "On le découvre souvent en tondant. L'entrée est un simple trou, et le nid peut se trouver à plus d'un mètre de là, ce qui rend les produits versés dans le trou peu fiables. CAA-Québec déconseille de le détruire soi-même.",
            "Délimitez la zone et n'y marchez plus. S'il ne dérange personne, la colonie disparaîtra à l'automne.",
            "Plusieurs petits trous dans du sable, chacun avec une seule guêpe, c'est autre chose. Il s'agit probablement de guêpes fouisseuses. La Ville de Montréal les considère comme utiles et juge très faible le risque de se faire piquer.",
          ],
        },
        {
          heading: 'Après une piqûre',
          blocks: [
            "Lavez la peau à l'eau et au savon, puis appliquez une compresse froide de 10 à 15 minutes.",
            "Appelez le 911 si la personne a de la difficulté à respirer, si ses lèvres ou sa langue enflent, si elle vomit soudainement ou si elle perd connaissance. Ce sont les signes d'une réaction allergique grave. Pour une question moins urgente, Info-Santé répond au 811.",
          ],
        },
        {
          heading: 'Ce qu\'on fait quand vous appelez',
          blocks: [
            "On traite le nid, puis on l'enlève s'il est accessible. Le prix commence à 150 $, taxes incluses. Un nid collé à une porte est une urgence : comptez de 2 à 4 heures dans le Grand Montréal. [Écrivez-nous avec une photo](contact) prise de loin, ou lisez notre page sur les [guêpes](pest/wasps). Si l'insecte est noir et blanc, voyez plutôt les [frelons](pest/hornets).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Quel est le meilleur moment pour enlever un nid?',
          answer: "Le printemps ou le début de l'été, quand le nid est petit, ou l'hiver, quand il est vide. La fin de l'été est la pire période : les guêpes sont alors les plus actives. Dans la journée, choisissez le début de la soirée.",
        },
        {
          question: 'Est-ce que les guêpes reviennent dans le même nid?',
          answer: "En général, non. Seules les jeunes reines survivent à l'hiver, cachées sous les feuilles mortes ou dans un autre abri. Une nouvelle reine peut toutefois bâtir au même endroit au printemps.",
        },
        {
          question: 'Les pièges à guêpes fonctionnent-ils?',
          answer: "Ils en attrapent peu et ne règlent pas un nid. Ils peuvent aussi attirer plus de guêpes autour. Si vous en posez un, placez-le loin de la table et des enfants, avec un appât de protéines comme de la nourriture pour chien. Le sucre attrape aussi des abeilles.",
        },
        {
          question: 'Est-ce que la Ville de Montréal enlève les nids?',
          answer: "Pas sur un terrain privé. Pour un insecte dangereux chez vous, la Ville demande d'appeler un exterminateur. Pour un parc ou un autre lieu public, son site explique comment faire un signalement.",
        },
        {
          question: 'Comment savoir si ce sont des abeilles?',
          answer: "Une abeille est velue et plus trapue. Une guêpe est plus mince, avec moins de poils et des couleurs plus vives. Si vous pensez avoir des abeilles, ne touchez à rien et appelez le ministère de l'Agriculture au 1 844 264-6289.",
        },
      ],
    },
    en: {
      title: 'Wasp nest: what to do and when to remove it',
      description: 'Leave it, remove it yourself or call? A table to help you decide, steps for a small nest, and what to do if it is inside a wall or in the ground.',
      cardText: 'When to leave the nest, when to remove it and why you never plug the hole.',
      heading: 'I found a wasp nest. What should I do?',
      summary: 'If nobody walks near the nest, leave it. It will be empty by November or December, and you can then take it down with little risk. Call if it is in a wall, in the ground or near a door, or if someone at home is allergic. Do not plug the entrance hole.',
      sections: [
        {
          heading: 'Leave it, remove it or call',
          blocks: [
            {
              table: {
                caption: 'What to do depending on where the nest is',
                head: ['The nest', 'What to do'],
                rows: [
                  ['At the back of the yard, away from foot traffic', 'Leave it until November or December'],
                  ['Small, open, the size of a hand, easy to reach', 'You can remove it yourself, in the evening'],
                  ['Big, grey and closed, within 3 m of an entrance', 'Call'],
                  ['In a wall, soffit or attic', 'Plug nothing and call'],
                  ['In the ground near a patio or play area', 'Keep away and call'],
                  ['Found in winter', 'Take it down, the wasps inside are dead'],
                ],
              },
            },
            'Anyone allergic to stings should not deal with a nest of any size. Health Canada and the Quebec government both recommend leaving an active nest to a professional.',
          ],
        },
        {
          heading: 'What not to do near a nest',
          blocks: [
            {
              list: [
                'Pouring gasoline into a nest. It catches fire, the fumes are dangerous and it raises the risk of stings.',
                'Mowing or digging near a ground nest.',
                'Spraying insecticide on the outside of a big closed nest. The product stays on the surface and the wasps come out.',
                'Crushing a wasp near the nest. It gives off a chemical alarm that calls others.',
                'Pointing a white light at the nest in the evening.',
              ],
            },
          ],
        },
        {
          heading: 'Remove a small nest yourself',
          blocks: [
            'These steps are for a small nest hanging from a single stalk that you can reach with both feet on the ground. If you need a ladder, leave it to someone with the gear.',
            {
              steps: [
                'Watch the nest from a distance during the day and choose the way you will back out.',
                'Wait for dusk. By then the wasps are home and less active.',
                'Put on long sleeves, long pants, gloves and a net that covers your head and neck.',
                'Use a flashlight with a red filter, and do not point it at the nest.',
                'Wrap the whole nest in a strong plastic bag, then detach the stalk.',
                'Close the bag right away and put it inside a second one.',
                'Leave it in the freezer for at least 48 hours before throwing it out.',
                'Check again the next day, from a distance. If wasps are still coming and going, stop there and call.',
              ],
            },
            'For a very small nest, CAA-Québec suggests spraying 1 part dish soap mixed with 3 parts water. If the wasps start stinging while you work, get away from the nest as fast as you can.',
          ],
        },
        {
          heading: 'A nest in a wall or soffit',
          blocks: [
            'Wasps go in and out of a gap in the brick or siding, and you cannot see a nest. It is in the cavity.',
            'Leave the gap open. According to the British Columbia government, trapped wasps can chew through wood or follow the wiring into the house. If a damp patch appears on the ceiling or wall on that side, do not touch it, because the nest may be right behind.',
            'While you wait for us, close the nearest windows and keep children and the dog away from that wall. Film the traffic from a distance. The video shows us the exact entrance.',
            'The gap gets sealed later, once the colony is dead. If it stays open, a new queen can settle there in spring.',
          ],
        },
        {
          heading: 'A nest in the ground',
          blocks: [
            'People often find these while mowing. The entrance is a plain hole, and the nest can be more than a metre away from it, so anything poured down the hole may miss. CAA-Québec advises against destroying one yourself.',
            'Mark off the area and stop walking there. If it bothers nobody, the colony will die off in the fall.',
            'Several small holes in sand, each with a single wasp, are something else. Those are probably digger wasps. The City of Montreal considers them beneficial and says the risk of being stung is very low.',
          ],
        },
        {
          heading: 'After a sting',
          blocks: [
            'Wash the skin with soap and water, then hold a cold compress on it for 10 to 15 minutes.',
            'Call 911 if the person has trouble breathing, if their lips or tongue swell, if they suddenly vomit or if they pass out. Those are signs of a serious allergic reaction. For a less urgent question, Info-Santé answers at 811.',
          ],
        },
        {
          heading: 'What we do when you call',
          blocks: [
            'We treat the nest, then take it down if it can be reached. The price starts at $150, taxes included. A nest right by a door is an emergency, and we can usually be there in 2 to 4 hours in Greater Montreal. [Message us with a photo](contact) taken from a distance, or read our page on [wasps](pest/wasps). If the insect is black and white, see [hornets](pest/hornets) instead.',
          ],
        },
      ],
      faqs: [
        {
          question: 'When is the best time to remove a wasp nest?',
          answer: 'Spring or early summer, when the nest is small, or winter, when it is empty. Late summer is the worst time, because that is when wasps are most active. On any given day, choose early evening.',
        },
        {
          question: 'Do wasps come back to the same nest?',
          answer: 'Usually not. Only young queens survive the winter, hidden under dead leaves or in another shelter. A new queen may still build in the same spot in spring.',
        },
        {
          question: 'Do wasp traps work?',
          answer: 'They catch few wasps and do not deal with a nest. They can also draw more wasps to the area. If you use one, place it far from the table and the children, with a protein bait such as dog food. Sugar catches bees too.',
        },
        {
          question: 'Does the City of Montreal remove wasp nests?',
          answer: 'Not on private property. For a dangerous insect at your place, the City tells you to call an exterminator. For a park or another public area, its website explains how to report it.',
        },
        {
          question: 'How do I know if they are bees?',
          answer: "A bee is hairy and stockier. A wasp is slimmer, with less hair and brighter colours. If you think you have bees, leave them alone and call Quebec's agriculture ministry at 1 844 264-6289.",
        },
      ],
    },
  },
};

export default waspNest;
