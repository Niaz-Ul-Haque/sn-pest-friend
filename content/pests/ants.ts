import type { Pest } from '../types';

const ants: Pest = {
  updated: '2026-12-24',
  related: ['pest/carpenter-ants', 'guide/get-rid-of-ants', 'pest/termites', 'guide/pest-calendar', 'prices'],
  sources: [
    { label: 'Santé Canada, fourmis', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html' },
    { label: 'Health Canada, ants', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/ants.html' },
    { label: 'CAA-Québec, la fourmi', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-insectes-nuisibles/la-fourmi' },
    { label: 'NC State University, carpenter ants', url: 'https://content.ces.ncsu.edu/biology-and-control-of-carpenter-ants' },
    { label: 'Gouvernement du Québec, organismes indésirables dans la maison', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/gestion-organismes-indesirables-maison' },
  ],
  text: {
    fr: {
      title: 'Exterminateur de fourmis à Montréal | SN Pest Control',
      description: "Des fourmis dans la cuisine? Suivez la file jusqu'au nid et ne vaporisez rien. Traitement à partir de 120 $, taxes incluses. Appelez au 514 582-4400.",
      heading: 'Fourmis dans la maison à Montréal',
      summary: "Une file de fourmis relie leur nid à quelque chose à manger. Suivez-la jusqu'à la fissure d'où elles sortent, rangez la nourriture et ne vaporisez pas : l'insecticide peut diviser la colonie en plusieurs nids. Si elles sont grosses et noires, lisez plutôt la page sur les [fourmis charpentières](pest/carpenter-ants).",
      imageAlt: 'Fourmis de pavé brunes vues de près',
      imageCaption: "La fourmi de pavé est petite, brune ou noire. Elle niche surtout dehors, sous les dalles et l'asphalte.",
      facts: [
        { label: 'Taille', value: 'De 1 mm à plus de 10 mm' },
        { label: 'Les plus courantes ici', value: 'Fourmi de pavé et fourmi charpentière' },
        { label: 'En hiver', value: 'Nid probable dans la maison' },
        { label: "Durée d'un appât", value: 'Au moins 2 semaines' },
      ],
      signs: [
        {
          title: 'Une file qui prend toujours le même chemin',
          text: "Elle longe une plinthe, un comptoir ou un tuyau. À un bout il y a de la nourriture ou de l'eau, à l'autre la fissure par où elles entrent.",
        },
        {
          title: 'De petits cratères de sable',
          text: "Vous en verrez entre les dalles du patio, dans l'asphalte ou au pied de la fondation. C'est la fourmi de pavé qui creuse son nid.",
        },
        {
          title: 'Une seule fourmi au printemps',
          text: "Il s'agit probablement d'une éclaireuse qui cherche à manger. Essuyez le comptoir, puis surveillez l'endroit pendant quelques jours.",
        },
        {
          title: 'Des fourmis en plein hiver',
          text: 'En janvier, elles ne viennent pas de la cour. La colonie est probablement dans un mur, un grenier ou sous un plancher chauffé.',
        },
        {
          title: "Des fourmis ailées à l'intérieur",
          text: 'Les ailes poussent aux fourmis qui vont se reproduire. Si elles sortent dans la maison, le nid y est probablement aussi.',
        },
        {
          title: 'De la sciure au pied du mur',
          text: "La fourmi de pavé n'en laisse pas. De petits tas qui reviennent après le balai font penser à des fourmis charpentières.",
        },
      ],
      actNow: [
        "Suivez la file avant de la nettoyer. Prenez une photo de l'endroit exact où les fourmis disparaissent.",
        'Mettez le sucre, le miel, les céréales et la nourriture sèche des animaux dans des contenants fermés. Posez le bol du chat dans une assiette peu profonde remplie d\'eau.',
        "Rangez l'aérosol. Il tue les fourmis que vous voyez, pas la reine, et il gêne l'appât qu'on posera ensuite.",
        'Essuyez les comptoirs, videz la poubelle et rincez les contenants du recyclage ce soir.',
        "[Envoyez-nous une photo](contact) d'une fourmi à côté d'une pièce de monnaie. La taille nous aide à reconnaître l'espèce.",
      ],
      treatment: [
        "On identifie d'abord l'espèce, puis on suit la piste jusqu'au nid. Un nid sous le patio et un nid dans un mur de cuisine demandent un travail différent, alors on cherche dedans et dehors.",
        "À l'intérieur, on travaille surtout avec un appât. Les ouvrières le rapportent au nid et le partagent avec les autres, et c'est pour ça qu'il doit agir lentement. Nos produits sont homologués par Santé Canada et appliqués selon l'étiquette. Quand on applique un pesticide, les personnes et les animaux sortent, et on vous dit à quelle heure rentrer.",
        'Avant notre visite :',
        {
          list: [
            "Videz l'armoire sous l'évier et dégagez les plinthes où passent les fourmis.",
            "Ne vaporisez rien sur leur chemin. Elles évitent un appât posé sur un insecticide.",
            'Notez les pièces et les heures où vous en voyez.',
            "Dites-nous s'il y a déjà eu une fuite ou un dégât d'eau.",
          ],
        },
        "Après la visite, laissez l'appât en place même si vous voyez encore des fourmis autour. Santé Canada recommande de le garder au moins deux semaines. Si elles reviennent pendant la garantie, on retraite sans frais.",
      ],
      identification: [
        "Regardez la taille avant la couleur. La fourmi charpentière est l'une des plus grosses au Québec, et sa présence veut souvent dire que du bois est humide quelque part. La fourmi de pavé salit un comptoir, mais elle n'abîme pas la charpente.",
        {
          table: {
            caption: 'Fourmi de pavé ou fourmi charpentière',
            head: ['Indice', 'Fourmi de pavé', 'Fourmi charpentière'],
            rows: [
              ['Taille', 'Petite', 'Ouvrières de 6 à 16 mm'],
              ['Couleur', 'Brune ou noire', 'Noire, parfois avec du rouge ou du brun'],
              ['Nid', 'Sous les dalles, sous l\'asphalte, près des fondations', "Bois humide, murs, grenier, isolant"],
              ['Ce qu\'elle laisse', 'Petits cratères de sable', 'Petits tas de sciure'],
              ['Dégâts', 'Aucun au bois', 'Galeries dans le bois'],
            ],
          },
        },
        "Santé Canada nomme aussi la petite fourmi noire, la fourmi odorante, la fourmi ravisseuse et la fourmi pharaon parmi celles qui entrent dans les maisons. Certaines mesurent à peine 1 mm. Pour celles-là, une photo prise de très près vaut mieux qu'une description.",
      ],
      lifecycle: [
        {
          title: 'La reine',
          text: 'Elle pond dans le nid et on ne la voit presque jamais. Tant qu\'elle vit, la colonie remplace les ouvrières que vous écrasez dans la cuisine.',
        },
        {
          title: "De l'œuf à l'adulte",
          text: "L'œuf donne une larve, puis une nymphe, puis une fourmi adulte. Les ouvrières nourrissent les larves, donc un appât bien choisi se rend jusqu'à elles.",
        },
        {
          title: 'Les ouvrières',
          text: 'Ce sont elles que vous voyez sur le comptoir. Elles laissent une piste derrière elles et les autres la suivent.',
        },
        {
          title: 'Les fourmis ailées',
          text: "Des mâles et de futures reines qui partent s'accoupler. Dehors, c'est normal. Dans le salon, il faut chercher un nid.",
        },
      ],
      hidingPlaces: [
        'Sous les dalles du patio, le pavé et les marches de béton',
        'Dans les fissures de la fondation',
        'Derrière les plinthes et dans les murs vides',
        "Autour de l'évier, où elles trouvent de l'eau",
        'Sous une pierre ou une bûche dans la cour',
      ],
      health: [
        "Les fourmis sont surtout une nuisance. Selon Santé Canada, la plupart des espèces courantes ne sont pas agressives, même si certaines peuvent piquer. Dehors, elles mangent d'autres insectes, et un nid au fond du terrain peut rester là.",
        "Méfiez-vous des recettes maison. Le borax est toxique, donc gardez-le hors de portée des enfants et des animaux. Si quelqu'un en avale, appelez le Centre antipoison du Québec au 1 800 463-5060.",
      ],
      prevention: [
        {
          title: 'Coupez les vivres',
          text: 'Gardez les aliments dans du verre ou du plastique rigide avec un couvercle. Une boîte de céréales entamée suffit à nourrir une file.',
        },
        {
          title: "Enlevez l'eau",
          text: "Réparez le robinet qui goutte et essuyez le fond de l'évier le soir.",
        },
        {
          title: 'Bouchez les fissures',
          text: "Passez du calfeutrant le long des plinthes, dans les fissures du mur et autour des tuyaux. Attendez que l'appât ait fini son travail, sinon les fourmis chercheront un autre trajet.",
        },
        {
          title: 'Éloignez un nid collé à la maison',
          text: "Santé Canada suggère d'inonder le nid extérieur avec le boyau d'arrosage. La colonie finit par s'installer plus loin.",
        },
        {
          title: 'Taillez ce qui touche au mur',
          text: 'Une branche appuyée sur la maison sert de pont aux fourmis, surtout aux charpentières.',
        },
      ],
      extraSections: [
        {
          heading: 'Si vous avez déjà vaporisé',
          blocks: [
            "Une piste vaporisée dans la maison peut pousser une partie de la colonie à former un nouveau nid, et vous voyez alors des fourmis dans une deuxième pièce.",
            {
              steps: [
                "Arrêtez l'aérosol dès maintenant.",
                "Notez les surfaces que vous avez traitées et gardez la canette. Dites-nous le nom du produit.",
                "Attendez que les fourmis reprennent un trajet clair, puis placez l'appât sur une surface qui n'a pas été vaporisée.",
              ],
            },
          ],
        },
        {
          heading: 'En appartement ou dans un plex',
          blocks: [
            "Le nid peut être sous le balcon du voisin ou dans un mur commun. Traiter votre cuisine seulement risque de ne pas suffire, alors demandez aux voisins s'ils en voient aussi.",
            "Avisez votre propriétaire par écrit avec une photo et la date. Au Québec, il est responsable par défaut. Notre guide explique [qui doit payer l'exterminateur](guide/who-pays-exterminator).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Comment se débarrasser des fourmis dans la cuisine?',
          answer: "Rangez ce qu'elles mangent, repérez la fissure d'où elles sortent et placez un appât sur leur chemin. Laissez-le au moins deux semaines sans rien vaporiser autour. Les étapes sont dans notre guide [comment se débarrasser des fourmis](guide/get-rid-of-ants).",
        },
        {
          question: 'Est-ce que le borax tue les fourmis?',
          answer: "Il peut en tuer, mais ne préparez pas le mélange vous-même. Santé Canada demande de [ne pas fabriquer de pesticide maison avec de l'acide borique](https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html), et le borax peut en produire. Prenez un appât homologué, déjà dosé et dans une station fermée.",
        },
        {
          question: "Pourquoi j'ai des fourmis en hiver?",
          answer: "Parce que le nid est probablement dans le bâtiment, au chaud. Si elles sont grosses et noires, ce sont presque sûrement des fourmis charpentières. Il vaut la peine de faire inspecter la maison avant le printemps.",
        },
        {
          question: "L'eau bouillante détruit-elle le nid?",
          answer: "Elle réduit la colonie pour un temps, selon Santé Canada, puis le nid peut se refaire. Elle ne sert que dehors. Contre un nid dans un mur, il faut un appât ou un traitement du nid.",
        },
        {
          question: 'Combien coûte un exterminateur pour les fourmis?',
          answer: "Chez nous, le traitement d'un logement commence à 120 $, taxes incluses. Le montant dépend du nombre de fourmis et de l'endroit où se trouve le nid. Les autres prix sont sur la page des [prix](prices).",
        },
      ],
    },
    en: {
      title: 'Ant Exterminator Montreal | SN Pest Control',
      description: 'Ants in the kitchen? Follow the line back to the nest and put the spray away. Treatment starts at $120, taxes included. Call us at 514 582-4400.',
      heading: 'Ants in your home in Montreal',
      summary: 'A line of ants runs between the nest and something they are eating. Follow it to the crack they come out of, put the food away and do not spray, because insecticide can split one colony into several. If they are big and black, go to our page on [carpenter ants](pest/carpenter-ants).',
      imageAlt: 'Close-up of small brown pavement ants',
      imageCaption: 'Pavement ants are small and brown or black. They mostly nest outdoors, under slabs and asphalt.',
      facts: [
        { label: 'Size', value: '1 mm to over 10 mm' },
        { label: 'Most common here', value: 'Pavement ants and carpenter ants' },
        { label: 'In winter', value: 'Nest is probably indoors' },
        { label: 'How long to leave bait', value: 'At least 2 weeks' },
      ],
      signs: [
        {
          title: 'A line that keeps the same route',
          text: 'It runs along a baseboard, a counter or a pipe. One end is food or water. The other end is the crack they use to get in.',
        },
        {
          title: 'Small craters of sand',
          text: 'Look between patio slabs, in cracked asphalt and at the foot of the foundation. Pavement ants push the sand up as they dig.',
        },
        {
          title: 'A single ant in spring',
          text: 'This is probably a scout looking for food. Wipe the counter and keep an eye on that spot for a few days.',
        },
        {
          title: 'Ants in the middle of winter',
          text: 'In January they are not walking in from the yard. The colony is probably in a wall, an attic or under a heated floor.',
        },
        {
          title: 'Winged ants indoors',
          text: 'Ants that are ready to mate have wings. If they come out inside your home, the nest is probably inside too.',
        },
        {
          title: 'Sawdust at the foot of a wall',
          text: 'Pavement ants do not leave any. Small piles that come back after you sweep suggest carpenter ants.',
        },
      ],
      actNow: [
        'Follow the line before you wipe it up. Take a photo of the exact spot where the ants disappear.',
        'Move sugar, honey, cereal and dry pet food into closed containers. Set the cat bowl in a shallow dish of water.',
        'Put the spray can away. It kills the ants you can see, the queen stays alive, and it spoils the bait we would use next.',
        'Wipe the counters, take out the garbage and rinse the recycling tonight.',
        '[Send us a photo](contact) of one ant next to a coin. Its size helps us name the species.',
      ],
      treatment: [
        'We identify the species first, then follow the trail to the nest. A nest under the patio and a nest inside a kitchen wall are different jobs, so we check indoors and out.',
        'Inside, we mostly work with bait. Workers carry it home and share it, which is why it has to act slowly. Our products are registered by Health Canada and used according to the label. When we apply a pesticide, people and pets leave, and we tell you what time you can go back in.',
        'Before we visit:',
        {
          list: [
            'Empty the cabinet under the sink and clear the baseboards where you see ants.',
            'Do not spray anything on their route. Ants avoid bait placed on top of insecticide.',
            'Write down which rooms you see them in, and when.',
            'Tell us about any leak or water damage, even an old one.',
          ],
        },
        'After the visit, leave the bait alone even if ants are still walking around it. Health Canada says to keep it out for at least two weeks. If they return during the warranty, we treat again at no charge.',
      ],
      identification: [
        'Check the size before the colour. Carpenter ants are among the biggest ants in Quebec, and they often mean there is damp wood somewhere. Pavement ants are a bother on the counter, but they leave the framing alone.',
        {
          table: {
            caption: 'Pavement ant or carpenter ant',
            head: ['Clue', 'Pavement ant', 'Carpenter ant'],
            rows: [
              ['Size', 'Small', 'Workers are 6 to 16 mm'],
              ['Colour', 'Brown or black', 'Black, sometimes with red or brown'],
              ['Nest', 'Under slabs and asphalt, near foundations', 'Damp wood, walls, attic, insulation'],
              ['What it leaves behind', 'Small craters of sand', 'Small piles of sawdust'],
              ['Damage', 'None to wood', 'Tunnels in wood'],
            ],
          },
        },
        'Health Canada also lists little black ants, odorous house ants, thief ants and pharaoh ants among the species that come indoors. Some are barely 1 mm long. For those, a very close photo tells us more than a description.',
      ],
      lifecycle: [
        {
          title: 'The queen',
          text: 'She lays eggs in the nest and you will almost never see her. As long as she lives, the colony replaces the workers you squash in the kitchen.',
        },
        {
          title: 'From egg to adult',
          text: 'The egg becomes a larva, then a pupa, then an adult. Workers feed the larvae, so the right bait reaches them too.',
        },
        {
          title: 'The workers',
          text: 'These are the ones on your counter. They leave a trail behind them and the others follow it.',
        },
        {
          title: 'Winged ants',
          text: 'Males and future queens on their way to mate. Outdoors this is normal. In the living room, it means you should look for a nest.',
        },
      ],
      hidingPlaces: [
        'Under patio slabs, paving stones and concrete steps',
        'In foundation cracks',
        'Behind baseboards and inside hollow walls',
        'Around the sink, where they find water',
        'Under a rock or a log in the yard',
      ],
      health: [
        'Ants are mostly a nuisance. Health Canada says most common species are not aggressive, although some can sting. Outside they eat other insects, and a nest at the back of the yard can stay where it is.',
        'Be careful with home recipes. Borax is toxic, so keep it away from children and pets. If someone swallows it, call the Quebec Poison Control Centre at 1 800 463-5060.',
      ],
      prevention: [
        {
          title: 'Cut off the food',
          text: 'Keep food in glass or hard plastic with a lid. One open cereal box is enough to feed a line of ants.',
        },
        {
          title: 'Take away the water',
          text: 'Fix the dripping tap and dry the bottom of the sink at night.',
        },
        {
          title: 'Seal the cracks',
          text: 'Caulk along baseboards, wall cracks and pipes. Wait until the bait has done its work, or the ants will find another way around.',
        },
        {
          title: 'Move a nest away from the house',
          text: 'Health Canada suggests flooding an outdoor nest with the garden hose. The colony ends up settling farther off.',
        },
        {
          title: 'Trim what touches the wall',
          text: 'A branch leaning on the house is a bridge for ants, carpenter ants above all.',
        },
      ],
      extraSections: [
        {
          heading: 'If you have already sprayed',
          blocks: [
            'Spraying a trail indoors can push part of the colony to start a new nest, and then you see ants in a second room.',
            {
              steps: [
                'Stop spraying now.',
                'Write down which surfaces you treated and keep the can. Tell us the name of the product.',
                'Wait for the ants to settle into a clear route again, then put bait on a surface that was never sprayed.',
              ],
            },
          ],
        },
        {
          heading: 'In an apartment or a plex',
          blocks: [
            'The nest may be under a neighbour\'s balcony or in a shared wall. Treating only your kitchen might not be enough, so ask the neighbours if they see ants too.',
            "Tell your landlord in writing, with a photo and the date. In Quebec the landlord is responsible by default. Our guide explains [who pays the exterminator](guide/who-pays-exterminator).",
          ],
        },
      ],
      faqs: [
        {
          question: 'How do I get rid of ants in the kitchen?',
          answer: 'Put away what they are eating, find the crack they come out of and place bait on their route. Leave it for at least two weeks and spray nothing near it. The full steps are in our guide on [how to get rid of ants](guide/get-rid-of-ants).',
        },
        {
          question: 'Does borax kill ants?',
          answer: 'It can kill some, but do not mix it yourself. Health Canada says [not to make homemade pesticides with boric acid](https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html), and borax can produce it. Buy a registered bait that is already dosed and comes in a closed station.',
        },
        {
          question: 'Why do I have ants in winter?',
          answer: 'Because the nest is probably inside the building, where it is warm. If they are big and black, they are almost certainly carpenter ants. It is worth having the house inspected before spring.',
        },
        {
          question: 'Does boiling water destroy the nest?',
          answer: 'It shrinks the colony for a while, according to Health Canada, and then the nest can recover. It is only for outdoor nests. One inside a wall needs bait or a treatment of the nest itself.',
        },
        {
          question: 'How much does an ant exterminator cost?',
          answer: 'With us, treating an apartment starts at $120, taxes included. The amount depends on how many ants there are and where the nest is. The rest of our prices are on the [prices](prices) page.',
        },
      ],
    },
  },
};

export default ants;
