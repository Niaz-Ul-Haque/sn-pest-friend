import type { Guide } from '../types';

const miceInAttic: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'mice',
  related: ['guide/noises-in-walls', 'guide/mice-in-walls', 'guide/seal-out-mice', 'guide/squirrels-in-attic', 'pest/mice'],
  sources: [
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'CAA-Québec, la souris et le rat', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat' },
    { label: 'Internet Center for Wildlife Damage Management, House Mouse Damage Identification', url: 'https://icwdm.org/species/rodents/house-mice/house-mouse-damage-identification/' },
    { label: 'University of California IPM, House Mouse', url: 'https://ipm.ucanr.edu/home-and-landscape/house-mouse/' },
    { label: 'Centers for Disease Control and Prevention, Seal Up to Prevent Rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html' },
    { label: 'ENERGY STAR, Tips for Working in the Attic', url: 'https://www.energystar.gov/saveathome/seal_insulate/do-it-yourself-guide/sealing-air-leaks-attic/tips-working-attic' },
  ],
  text: {
    fr: {
      title: 'Souris dans le grenier : les signes et quoi faire',
      description: "Des crottes sur l'isolant, un grattement au plafond la nuit? Voyez si ce sont des souris, par où elles montent, où poser les trappes et quand appeler.",
      cardText: "Lire les traces sur l'isolant, poser les trappes en haut et en bas, puis fermer le toit.",
      heading: 'Des souris dans le grenier : comment les attraper?',
      summary: "Cherchez des crottes de 3 à 6 mm et de l'isolant déchiqueté. Posez des trappes à ressort dans le grenier et à l'étage en dessous, parce qu'une souris mange près de son nid. Fermez les trous du toit en dernier, quand vous êtes certain qu'aucun autre animal n'y vit.",
      sections: [
        {
          heading: 'Avant de monter',
          blocks: [
            {
              list: [
                "Si l'isolant est de la vermiculite, ou si vous ne savez pas ce que c'est, restez en bas. La vermiculite peut contenir de l'amiante, et [Santé Canada](https://www.canada.ca/fr/sante-canada/services/qualite-air/contaminants-air-interieur/risques-pour-sante-associes-amiante.html) demande de ne pas y toucher.",
                "Marchez sur les solives, jamais sur l'isolant ni sur le gypse du plafond. [ENERGY STAR](https://www.energystar.gov/saveathome/seal_insulate/do-it-yourself-guide/sealing-air-leaks-attic/tips-working-attic) donne la même consigne et conseille d'y aller le matin quand il fait chaud.",
                'Apportez une lampe et mettez des gants. Dans cet espace fermé, portez aussi un masque N95, à cause de la poussière des crottes.',
                "Si vous entendez des pas lourds, ne montez pas. C'est peut-être un [raton laveur](guide/raccoons).",
              ],
            },
            "Si vous êtes locataire, écrivez plutôt au propriétaire. L'entretoit et le toit sont à sa charge.",
          ],
        },
        {
          heading: 'Des souris, ou un autre animal?',
          blocks: [
            "Le guide des [bruits dans les murs et le plafond](guide/noises-in-walls) classe les animaux d'après l'heure. Une fois en haut, fiez-vous aux traces.",
            {
              table: {
                caption: 'Les traces dans un grenier',
                head: ['Ce que vous trouvez', 'Animal probable', 'La suite'],
                rows: [
                  ['Crottes de 3 à 6 mm le long des poutres, isolant déchiqueté', 'Souris', 'Trappes, puis trous à boucher'],
                  ['Crottes de 13 mm ou plus', 'Rat', '[Trappes à rat](guide/get-rid-of-rats). Celles à souris sont trop petites'],
                  ["Crottes en tas, luisantes, qui s'émiettent facilement", 'Chauve-souris', "N'y touchez pas et ne balayez rien. Lisez [chauve-souris dans la maison](guide/bat-in-house)"],
                  ['Avant-toit rongé, course en plein jour', 'Écureuil', "Ne bouchez pas le trou s'il peut y avoir des [petits au nid](guide/squirrels-in-attic)"],
                ],
              },
            },
            "On s'occupe des souris et des rats. Pour un écureuil ou une chauve-souris, appelez une entreprise spécialisée en faune.",
          ],
        },
        {
          heading: "Par où elles montent jusqu'au toit",
          blocks: [
            "Une souris grimpe sur un mur rugueux et court le long d'un câble. Elle peut donc entrer par le toit. Elle peut aussi entrer au sous-sol et monter à l'intérieur des murs, le long des tuyaux et des fils.",
            {
              list: [
                'Dehors, regardez les soffites, les pignons et le bord du toit. Le [CDC américain](https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html) ajoute le tour des évents et les trous où passent les fils et les tuyaux.',
                "Dans le grenier, éclairez l'endroit où chaque tuyau et chaque fil traverse le plancher.",
                "En bas, vérifiez le dessous des éviers et l'entrée des tuyaux au [sous-sol](guide/mice-in-basement).",
              ],
            },
            "Pour un évent de grenier ou un soffite, Santé Canada recommande un grillage de métal fin, qui laisse passer l'air. Le guide pour [empêcher les souris d'entrer](guide/seal-out-mice) dit quoi mettre dans les autres trous.",
          ],
        },
        {
          heading: 'Poser les trappes en haut et en bas',
          blocks: [
            "Une souris s'éloigne rarement de plus de 10 m de son nid et de sa nourriture, selon l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/house-mouse/). Il y a peu à manger dans un grenier. Si le nid est là, cherchez aussi des crottes à l'étage juste en dessous.",
            {
              steps: [
                "À l'étage, posez une trappe par mètre le long des murs où il y a des crottes. Commencez par les garde-robes et la cuisine.",
                'Dans le grenier, placez-les sur une planche ou une surface plane, collées au bois, près des crottes les plus fraîches.',
                'Regardez-les chaque jour. Si vous ne pouvez pas monter aussi souvent, mettez-les seulement en bas.',
                "Bouchez les trous du bas pendant que les trappes sont en place. Fermez ceux du toit en dernier, une fois certain qu'aucun autre animal n'y vit.",
                'Remettez des trappes deux ou trois semaines après la dernière prise, comme le conseille [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html).',
              ],
            },
            "Pas de piège collant dans un grenier, parce qu'une chauve-souris pourrait s'y prendre. Pas de poison non plus : la souris risque de mourir dans l'isolant ou dans un mur.",
          ],
        },
        {
          heading: "L'isolant, les fils et l'assurance",
          blocks: [
            "Les souris déchirent l'isolant pour bâtir leur nid. L'[ICWDM](https://icwdm.org/species/rodents/house-mice/house-mouse-damage-identification/), un site américain sur les dommages causés par la faune, écrit qu'elles en abîment vite beaucoup dans les bâtiments d'élevage, et qu'on voit les mêmes dégâts dans les maisons et les appartements. Finissez les trappes et les trous avant de payer pour de l'isolant neuf.",
            "Pour enlever l'isolant souillé, aérez 30 minutes, mouillez les crottes de désinfectant et attendez 10 minutes. Mettez-le ensuite dans des sacs de plastique fermés. Ne passez ni balai ni aspirateur. Les étapes sont dans le guide sur les [crottes](guide/mouse-or-rat-droppings).",
            "Regardez les fils en même temps. S'il y en a un de rongé, coupez ce circuit au panneau et appelez un électricien avant de le recouvrir.",
            "N'attendez pas grand-chose de l'assurance habitation. Selon [CAA-Québec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat), un contrat de base ne couvre généralement pas les dommages causés par les souris. On en parle dans le guide sur l'[assurance et les parasites](guide/insurance).",
          ],
        },
        {
          heading: 'Quand nous appeler',
          blocks: [
            "Appelez si vous en prenez encore après deux semaines, si vous ne pouvez pas monter ou si vous ne trouvez pas l'entrée. Vous pouvez aussi [nous envoyer une photo des crottes](whatsapp), avec une pièce de monnaie à côté.",
            "L'[inspection est gratuite](quote). On vous donne le prix du traitement des [souris](pest/mice) avant de commencer.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les souris vivent dans la laine de verre?',
          answer: "Elles nichent souvent dans l'isolant, selon CAA-Québec. L'isolant ne les arrête pas. Une boule de papier ou de laine déchiquetée, avec des crottes autour, est probablement un nid.",
        },
        {
          question: "Restent-elles dans le grenier tout l'hiver?",
          answer: "Oui, si elles trouvent à manger tout près. La souris commune est active toute l'année et elle entre surtout quand l'automne se refroidit. Elle préfère nicher près de la chaleur, alors regardez aussi autour du chauffe-eau.",
        },
        {
          question: 'Ces crottes sont-elles vieilles ou récentes?',
          answer: "Nettoyez un petit coin et retournez voir après une semaine. S'il y a de nouvelles crottes, des souris passent encore là.",
        },
        {
          question: "Faut-il changer tout l'isolant?",
          answer: "Pas toujours. Enlevez les parties souillées par l'urine et les crottes, et celles qui sont déchiquetées. Si presque tout le grenier est touché, demandez une soumission à une entreprise d'isolation, une fois les souris parties.",
        },
      ],
    },
    en: {
      title: 'Mice in the attic: signs, damage and what to do',
      description: 'Droppings on the insulation, scratching overhead at night? How to tell if it is mice, how they get up there, where to set traps and when to call.',
      cardText: 'Read the signs on the insulation, set traps upstairs and down, then close the roof.',
      heading: 'Mice in the attic: how do you catch them?',
      summary: 'Look for droppings 3 to 6 mm long and shredded insulation. Set snap traps in the attic and on the floor below, because a mouse eats close to its nest. Close the holes in the roof last, once you are sure no other animal lives up there.',
      sections: [
        {
          heading: 'Before you go up',
          blocks: [
            {
              list: [
                'If the insulation is vermiculite, or you do not know what it is, stay downstairs. Vermiculite can contain asbestos, and [Health Canada](https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html) says to leave it alone.',
                'Walk on the joists, never on the insulation or the ceiling drywall. [ENERGY STAR](https://www.energystar.gov/saveathome/seal_insulate/do-it-yourself-guide/sealing-air-leaks-attic/tips-working-attic) gives the same instruction and suggests going up in the morning in hot weather.',
                'Bring a light and wear gloves. In a closed space like this, wear an N95 mask as well, because of the dust from droppings.',
                'If you hear heavy steps, do not go up. It may be a [raccoon](guide/raccoons).',
              ],
            },
            'If you rent, write to your landlord instead. The attic and roof are theirs to look after.',
          ],
        },
        {
          heading: 'Mice, or another animal?',
          blocks: [
            'The guide to [noises in walls and ceilings](guide/noises-in-walls) sorts the animals by time of day. Once you are up there, go by what you see.',
            {
              table: {
                caption: 'Signs in an attic',
                head: ['What you find', 'Likely animal', 'What next'],
                rows: [
                  ['Droppings 3 to 6 mm long beside the beams, shredded insulation', 'Mouse', 'Traps, then holes to seal'],
                  ['Droppings 13 mm or longer', 'Rat', '[Rat traps](guide/get-rid-of-rats). Mouse traps are too small'],
                  ['Shiny droppings in a pile, which crumble easily', 'Bat', 'Do not touch or sweep anything. Read [bat in the house](guide/bat-in-house)'],
                  ['Chewed eaves, running in broad daylight', 'Squirrel', 'Do not close the hole if there may be [young in the nest](guide/squirrels-in-attic)'],
                ],
              },
            },
            'We handle mice and rats. For a squirrel or a bat, call a company that specializes in wildlife.',
          ],
        },
        {
          heading: 'How they get up to the roof',
          blocks: [
            'A mouse can climb a rough wall and run along a cable, so it can come in at roof level. It can also get in through the basement and climb inside the walls, along pipes and wires.',
            {
              list: [
                'Outside, look at the soffits, the gables and the edge of the roof. The [CDC in the United States](https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html) adds the area around vents and the holes for wires and pipes.',
                'In the attic, shine a light where each pipe and wire comes through the floor.',
                'Downstairs, check under the sinks and where the pipes come into the [basement](guide/mice-in-basement).',
              ],
            },
            'For an attic vent or a soffit, Health Canada recommends fine metal mesh, which lets the air through. The guide to [keeping mice out](guide/seal-out-mice) says what to put in the other holes.',
          ],
        },
        {
          heading: 'Set traps upstairs and down',
          blocks: [
            'A mouse seldom goes more than 10 m from its nest and food, according to the [University of California](https://ipm.ucanr.edu/home-and-landscape/house-mouse/). There is little to eat in an attic. If the nest is there, look for droppings on the floor right below it too.',
            {
              steps: [
                'On the floor below, set one trap per metre along the walls where you see droppings. Start with the closets and the kitchen.',
                'In the attic, put traps on a board or another flat surface, against the wood, near the freshest droppings.',
                'Look at them every day. If you cannot go up that often, only set the ones downstairs.',
                'Seal the holes downstairs while the traps are out. Close the ones in the roof last, once you are sure no other animal lives up there.',
                'Set the traps again two or three weeks after your last catch, as [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html) advises.',
              ],
            },
            'Do not use glue traps in an attic, because a bat could get stuck. Skip the poison too: the mouse is likely to die in the insulation or in a wall.',
          ],
        },
        {
          heading: 'Insulation, wires and insurance',
          blocks: [
            'Mice tear up insulation to build their nests. The [ICWDM](https://icwdm.org/species/rodents/house-mice/house-mouse-damage-identification/), an American site on wildlife damage, writes that they quickly ruin a lot of it in livestock buildings, and that houses and apartments get the same kind of damage. Finish the trapping and the sealing before you pay for new insulation.',
            'To take out soiled insulation, air out the space for 30 minutes, wet the droppings with disinfectant and wait 10 minutes. Then put it in closed plastic bags. Do not sweep or vacuum. The steps are in the guide to [droppings](guide/mouse-or-rat-droppings).',
            'Look at the wires while you are there. If one is chewed, turn off that circuit at the panel and call an electrician before you cover it up.',
            'Do not count on home insurance. According to [CAA-Quebec](https://www.caaquebec.com/en/advices/maintaining-a-home/guides/guide-to-animal-pests/mice-and-rats), basic policies generally do not cover damage caused by mice. There is more in the guide to [insurance and pests](guide/insurance).',
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            'Call if you are still catching mice after two weeks, if you cannot get up there or if you cannot find the way in. You can also [send us a photo of the droppings](whatsapp) with a coin beside them.',
            'The [inspection is free](quote). We give you the price of the [mice](pest/mice) treatment before we start.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do mice live in fibreglass insulation?',
          answer: 'They often nest in insulation, according to CAA-Quebec, and it does not stop them from passing through. A ball of shredded paper or insulation, with droppings around it, is probably a nest.',
        },
        {
          question: 'Do they stay in the attic all winter?',
          answer: 'Yes, if they find food close by. House mice are active all year and mostly come in when fall turns cold. They like to nest near heat, so look around the water heater as well.',
        },
        {
          question: 'Are these droppings old or new?',
          answer: 'Clean one small spot and look again after a week. If there are new droppings, mice still use that route.',
        },
        {
          question: 'Do I have to replace all the insulation?',
          answer: 'Not always. Take out the parts soiled by urine and droppings, and the parts that are shredded. If most of the attic is affected, ask an insulation company for a quote once the mice are gone.',
        },
      ],
    },
  },
};

export default miceInAttic;
