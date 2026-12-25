import type { Guide } from '../types';

const getRidOfAnts: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'ants',
  imageAlt: {
    fr: "Gros plan d'une fourmi orangée sur une tige verte",
    en: 'Close-up of an orange-brown ant on a green stem',
  },
  related: ['pest/ants', 'pest/carpenter-ants', 'guide/pest-calendar', 'prices'],
  sources: [
    { label: 'Santé Canada, fourmis', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html' },
    { label: 'Health Canada, Boric acid and your health', url: 'https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html' },
    { label: 'CAA-Québec, la fourmi', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-fourmi' },
    { label: 'City of Montreal, pesticide use', url: 'https://montreal.ca/en/topics/pesticide-use' },
    { label: 'University of California IPM, Ants', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7411.html' },
  ],
  text: {
    fr: {
      title: 'Comment se débarrasser des fourmis dans la maison',
      description: "Quel appât choisir, où le poser, combien de temps le laisser et pourquoi ranger l'aérosol. Les étapes pour vider une piste de fourmis dans la cuisine.",
      cardText: "Où poser l'appât, combien de temps le laisser et quoi faire si les fourmis l'ignorent.",
      heading: 'Comment se débarrasser des fourmis?',
      summary: "Suivez la piste jusqu'à la fissure, rangez ce que les fourmis mangent, puis posez deux sortes d'appât sur leur passage. Laissez-les en place au moins deux semaines sans rien vaporiser autour. Vous devriez voir moins de fourmis après 5 à 10 jours.",
      sections: [
        {
          heading: 'Une éclaireuse, une piste ou un nid dans le mur',
          blocks: [
            "Le nombre de fourmis et la saison disent quoi faire en premier.",
            {
              table: {
                caption: 'Ce que vous voyez et par où commencer',
                head: ['Ce que vous voyez', 'Ce que ça veut dire', 'Première chose à faire'],
                rows: [
                  ['Une ou deux fourmis au printemps', 'Des éclaireuses qui cherchent à manger', 'Laver à l\'eau savonneuse et surveiller'],
                  ['Une file au même endroit chaque jour', 'Un nid établi, souvent dehors près de la fondation', 'Poser un appât sur la piste'],
                  ['Des fourmis en hiver, ou des fourmis ailées dans la maison', 'Un nid probablement dans le bâtiment', 'Poser un appât et faire inspecter'],
                  ['De grosses fourmis noires et du bran de scie', '[Fourmis charpentières](pest/carpenter-ants)', 'Chercher le nid et le bois humide'],
                  ['Des fourmis jaunes de moins de 2 mm', 'Peut-être des fourmis pharaons', "Ne rien vaporiser, faire identifier l'espèce"],
                ],
              },
            },
            "Une éclaireuse qui rentre au nid laisse une odeur, et les autres la suivent. Une éponge et de l'eau savonneuse suffisent pour l'effacer quand vous n'en voyez qu'une ou deux. Si la file est déjà installée, passez à l'appât.",
          ],
        },
        {
          heading: 'La méthode, étape par étape',
          blocks: [
            {
              steps: [
                "Suivez la file avant de nettoyer. Trouvez les deux bouts : ce qu'elles mangent et la fissure par où elles sortent.",
                "Rangez la nourriture, videz la poubelle et lavez le reste du comptoir. Laissez la piste intacte près de la fissure pour l'instant.",
                "Achetez deux appâts différents, un sucré et un gras ou à base de protéines. Vérifiez qu'il y a un numéro d'homologation de Santé Canada sur l'étiquette.",
                'Posez plusieurs stations sur leur trajet, près de la fissure, hors de portée des enfants et des animaux.',
                'Regardez laquelle les attire et ajoutez-en de cette sorte.',
                'Laissez-les en place au moins deux semaines. Remplacez une station vide ou un appât séché.',
                "Quand plus rien ne passe, lavez la piste à l'eau savonneuse et bouchez la fissure avec du scellant.",
              ],
            },
            "L'appât est lent exprès. L'ouvrière doit rester en vie assez longtemps pour le rapporter et nourrir les autres. Pour une grosse colonie, comptez plusieurs semaines.",
          ],
        },
        {
          heading: 'Les fourmis ignorent votre appât',
          blocks: [
            {
              list: [
                "Rapprochez-le de la piste. Une station posée à l'autre bout du comptoir ne sert à rien.",
                "Changez de sorte. La fourmi de pavé mange de tout, mais les très petites fourmis jaunes préfèrent le gras et les protéines.",
                "Retirez la concurrence. Entre le bol du chat et votre appât, elles choisiront le bol. Placez-le dans une assiette creuse remplie d'eau, que les fourmis ne traversent pas.",
                "Arrêtez l'aérosol. Santé Canada avertit qu'il peut rendre l'appât inutile. Sur une piste à l'intérieur, il peut même séparer la colonie, et vous aurez alors deux nids à trouver.",
              ],
            },
          ],
        },
        {
          heading: 'Le mélange maison de sucre et de borax',
          blocks: [
            "La recette est partout, même chez CAA-Québec. Santé Canada demande pourtant de [ne pas fabriquer de pesticide maison avec de l'acide borique](https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html), et le borax peut en produire. Personne n'a vérifié le dosage de votre bol, et les enfants sont parmi les plus à risque en cas de surexposition.",
            "Certains appâts du commerce contiennent déjà de l'acide borique, à une dose fixée et dans une station fermée. Si quelqu'un en avale, appelez le Centre antipoison du Québec au 1 800 463-5060.",
          ],
        },
        {
          heading: 'Si le nid est dehors',
          blocks: [
            "De petits cratères de sable entre les dalles ou au pied de la fondation trahissent la fourmi de pavé. Loin de la maison, laissez-la tranquille. Près du mur, vous avez deux options sans pesticide.",
            {
              list: [
                "Inondez le nid avec le boyau d'arrosage, plusieurs fois. La colonie peut finir par s'installer plus loin.",
                "Versez de l'eau bouillante et du détergent dans le trou. La colonie diminue pour un temps, mais elle s'en remet. Portez des souliers fermés.",
              ],
            },
            "Avant de mettre un insecticide sur le terrain, lisez l'étiquette. La Ville de Montréal [interdit 33 ingrédients de pesticides](https://montreal.ca/en/topics/pesticide-use) depuis 2022, et une amende est possible.",
            "Pour qu'elles ne trouvent plus le chemin de la cuisine, éloignez le composteur et le bois de chauffage du mur, et coupez les branches qui touchent la maison.",
          ],
        },
        {
          heading: 'Quand appeler un exterminateur',
          blocks: [
            {
              list: [
                "Il y a encore une file après deux semaines d'appât bien placé.",
                "Vous voyez des fourmis en janvier, ou des fourmis ailées à l'intérieur.",
                'Elles sont grosses et noires, et vous trouvez du bran de scie.',
                "Vous vivez en immeuble et le voisin en a aussi.",
              ],
            },
            "Chez nous, le traitement commence à 120 $ pour un logement, taxes incluses. La page sur les [fourmis](pest/ants) explique comment on cherche le nid. Vous pouvez aussi [demander une soumission](quote) en ligne.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que le vinaigre éloigne les fourmis?',
          answer: "On n'a trouvé aucune source officielle qui le recommande, et la page de Santé Canada sur les fourmis n'en parle pas. L'eau savonneuse efface déjà la piste. Ni l'un ni l'autre n'atteint le nid.",
        },
        {
          question: "Comment sortir les fourmis d'un pot de plante?",
          answer: "Sortez la plante dehors et plongez le pot dans de l'eau mélangée à du savon insecticide. L'Université de Californie suggère de 1 à 2 cuillères à soupe par pinte américaine, soit environ 15 à 30 ml par litre. Si l'étiquette de votre produit donne une autre dose, suivez l'étiquette.",
        },
        {
          question: 'Pourquoi les fourmis reviennent-elles chaque printemps?',
          answer: "Parce que le nid dehors est resté en place et que la fissure est toujours ouverte. Les éclaireuses repassent au même endroit. Bouchez l'ouverture à la fin du traitement, puis vérifiez-la en avril.",
        },
        {
          question: 'La terre de diatomée fonctionne-t-elle?',
          answer: "Oui, dans une fissure sèche où la poudre ne sera pas dérangée. Elle dessèche les insectes qui la traversent et perd son effet une fois mouillée. Achetez un produit homologué et ne respirez pas la poussière.",
        },
      ],
    },
    en: {
      title: 'How to get rid of ants in the house',
      description: 'Which bait to buy, where to put it, how long to leave it and why the spray can stays in the closet. Clear steps for a trail of ants in the kitchen.',
      cardText: 'Where to put the bait, how long to leave it and what to do if the ants ignore it.',
      heading: 'How do I get rid of ants?',
      summary: 'Follow the trail to the crack, put away what the ants are eating, then set two kinds of bait on their route. Leave them for at least two weeks and spray nothing nearby. You should see fewer ants after 5 to 10 days.',
      sections: [
        {
          heading: 'A scout, a trail or a nest in the wall',
          blocks: [
            'The number of ants and the time of year tell you what to do first.',
            {
              table: {
                caption: 'What you see and where to start',
                head: ['What you see', 'What it means', 'First thing to do'],
                rows: [
                  ['One or two ants in spring', 'Scouts looking for food', 'Wipe with soapy water and keep watch'],
                  ['A line in the same place every day', 'An established nest, often outside near the foundation', 'Put bait on the trail'],
                  ['Ants in winter, or winged ants indoors', 'A nest that is probably in the building', 'Put out bait and get an inspection'],
                  ['Big black ants and sawdust', '[Carpenter ants](pest/carpenter-ants)', 'Look for the nest and the damp wood'],
                  ['Yellow ants under 2 mm long', 'Possibly pharaoh ants', 'Spray nothing, get the species identified'],
                ],
              },
            },
            'A scout on its way home leaves a scent, and the others follow it. When you only see one or two, a sponge and soapy water will wipe it out. If the line is already there, go to bait.',
          ],
        },
        {
          heading: 'The method, step by step',
          blocks: [
            {
              steps: [
                'Follow the line before you clean. Find both ends: what they are eating and the crack they come out of.',
                'Put the food away, empty the garbage and wash the rest of the counter. Leave the trail near the crack alone for now.',
                'Buy two different baits, one sweet and one greasy or protein-based. Check for a Health Canada PCP number on the label.',
                'Set several stations on their route, close to the crack, out of reach of children and pets.',
                'See which one they go to and add more of that kind.',
                'Leave them for at least two weeks. Replace a station that is empty or bait that has dried out.',
                'Once nothing is walking there, wash the trail with soapy water and caulk the crack.',
              ],
            },
            'Bait is slow on purpose. The worker has to live long enough to carry it home and feed the others. A large colony can take several weeks.',
          ],
        },
        {
          heading: 'The ants ignore your bait',
          blocks: [
            {
              list: [
                'Move it closer to the trail. A station at the far end of the counter does nothing.',
                'Try another kind. Pavement ants eat almost anything, but the very small yellow ants prefer grease and protein.',
                'Remove the competition. Between the cat bowl and your bait, they will pick the bowl. Stand it in a shallow dish of water, which ants will not cross.',
                'Stop spraying. Health Canada warns that spray can make bait useless. On an indoor trail it can also split the colony, and then you have two nests to find.',
              ],
            },
          ],
        },
        {
          heading: 'The homemade borax and sugar mix',
          blocks: [
            "The recipe is everywhere, even on the CAA-Québec site. Health Canada still says [not to make homemade pesticides with boric acid](https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html), and borax can produce it. Nobody has checked the dose in your bowl, and children are among those most at risk from overexposure.",
            'Some store-bought baits already contain boric acid, at a set dose and inside a closed station. If someone swallows any, call the Quebec Poison Control Centre at 1 800 463-5060.',
          ],
        },
        {
          heading: 'If the nest is outside',
          blocks: [
            'Small craters of sand between patio slabs or along the foundation are a sign of pavement ants. Far from the house, leave them be. Near the wall, you have two options without pesticide.',
            {
              list: [
                'Flood the nest with the garden hose, several times. The colony may end up moving farther away.',
                'Pour boiling water and detergent down the hole. The colony shrinks for a while, then recovers. Wear closed shoes.',
              ],
            },
            'Read the label before you put any insecticide on your yard. Montreal has [banned 33 pesticide ingredients](https://montreal.ca/en/topics/pesticide-use) since 2022, and you could be fined.',
            'To keep them from finding the kitchen again, move the composter and firewood away from the wall and cut back branches that touch the house.',
          ],
        },
        {
          heading: 'When to call an exterminator',
          blocks: [
            {
              list: [
                'There is still a line after two weeks of well-placed bait.',
                'You see ants in January, or winged ants indoors.',
                'They are big and black, and you are finding sawdust.',
                'You live in an apartment building and the neighbour has them too.',
              ],
            },
            'Our treatment starts at $120 for an apartment, taxes included. The page on [ants](pest/ants) explains how we look for the nest. You can also [get a quote](quote) online.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Does vinegar keep ants away?',
          answer: "We found no official source that recommends it, and Health Canada's page on ants does not mention it. Soapy water already removes the trail. Neither one reaches the nest.",
        },
        {
          question: 'How do I get ants out of a potted plant?',
          answer: 'Take the plant outside and dunk the pot in water mixed with insecticidal soap. The University of California suggests 1 to 2 tablespoons per US quart, or about 15 to 30 ml per litre. If the label on your product gives another dose, follow the label.',
        },
        {
          question: 'Why do ants come back every spring?',
          answer: 'Because the nest outside is still there and so is the crack. Scouts pass the same spot again. Seal the opening at the end of the treatment, then check it in April.',
        },
        {
          question: 'Does diatomaceous earth work on ants?',
          answer: 'Yes, in a dry crack where the powder will not be disturbed. It dries out insects that walk through it and stops working once it gets wet. Buy a registered product and do not breathe the dust.',
        },
      ],
    },
  },
};

export default getRidOfAnts;
