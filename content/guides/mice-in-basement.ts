import type { Guide } from '../types';

const miceInBasement: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'mice',
  related: ['guide/seal-out-mice', 'guide/mouse-traps', 'guide/mice-in-walls', 'guide/mouse-or-rat-droppings', 'pest/mice'],
  sources: [
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'Centers for Disease Control and Prevention, Seal Up to Prevent Rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html' },
    { label: 'Centers for Disease Control and Prevention, How to Clean Up After Rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html' },
    { label: 'Internet Center for Wildlife Damage Management, House Mouse Biology', url: 'https://icwdm.org/species/rodents/house-mice/house-mouse-biology/' },
    { label: 'University of California IPM, House Mouse', url: 'https://ipm.ucanr.edu/home-and-landscape/house-mouse/' },
    { label: "Santé Canada, risques pour la santé associés à l'amiante", url: 'https://www.canada.ca/fr/sante-canada/services/qualite-air/contaminants-air-interieur/risques-pour-sante-associes-amiante.html' },
  ],
  text: {
    fr: {
      title: 'Souris au sous-sol : les trouver sans ouvrir les murs',
      description: 'Sous-sol fini, gypse et plafond suspendu : où les souris se cachent, comment trouver leur entrée et où poser les trappes sans rien démolir.',
      cardText: "Trouver l'entrée du côté non fini, piéger au pied du gypse et trier les boîtes souillées.",
      heading: 'Comment se débarrasser des souris dans un sous-sol fini?',
      summary: "Commencez par le côté non fini : la fournaise, le chauffe-eau et l'endroit où les tuyaux traversent la fondation. Les trous y sont visibles. Posez ensuite une trappe par mètre au pied des murs où il y a des crottes. Les souris sortent manger, alors vous n'avez pas à ouvrir le gypse.",
      sections: [
        {
          heading: 'Où elles se tiennent dans un sous-sol fini',
          blocks: [
            {
              list: [
                'Près du chauffe-eau et de la fournaise. Les souris aiment [nicher à la chaleur](https://icwdm.org/species/rodents/house-mice/house-mouse-biology/).',
                'Au-dessus des tuiles du plafond suspendu.',
                "Derrière le gypse, dans l'isolant.",
                "Derrière et sous les boîtes que personne ne bouge, surtout s'il y a du carton, du tissu ou du papier à déchirer.",
              ],
            },
            "Elles viennent aussi au sous-sol pour manger. Regardez la moulée du chien ou du chat, les graines d'oiseaux et le garde-manger de réserve. L'eau est plus facile à trouver : une souris se contente d'un robinet qui goutte ou de la buée sur un tuyau.",
          ],
        },
        {
          heading: "Chercher l'entrée sans rien démolir",
          blocks: [
            {
              steps: [
                "Dans la pièce de la fournaise, suivez chaque tuyau, fil et conduit jusqu'au mur extérieur. Le [CDC américain](https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html) ajoute le drain de plancher et le joint entre le mur et la dalle.",
                "Sortez et regardez le même mur de l'autre côté. Vérifiez le bas du revêtement, les fenêtres, la porte et les fissures au ras du sol. Un trou où entre un crayon suffit.",
                "Dans la partie finie, ouvrez ce qui s'ouvre déjà : le placard sous l'escalier, le panneau d'accès de la plomberie, le meuble-lavabo.",
                'Si le plafond a été posé après 1990, soulevez doucement une ou deux tuiles près du mur extérieur, avec des gants, un masque N95 et des lunettes. Des crottes peuvent tomber. Éclairez les tuyaux et les poutres, et cherchez des traces noires et grasses.',
                "Marquez chaque trou avec du ruban, puis bouchez-le. Le guide pour [empêcher les souris d'entrer](guide/seal-out-mice) dit quel matériau prendre.",
              ],
            },
            "Avant 1990, on mettait de l'amiante dans bien des matériaux. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/qualite-air/contaminants-air-interieur/risques-pour-sante-associes-amiante.html) nomme les tuiles de plafond et de plancher, le plâtre et le gypse. Si votre sous-sol est de cette époque, ne soulevez aucune tuile et ne coupez rien avant de l'avoir fait analyser.",
          ],
        },
        {
          heading: 'Où poser les trappes',
          blocks: [
            {
              list: [
                "Au pied des murs où il y a des crottes, une [trappe à ressort](guide/mouse-traps) par mètre. Autour d'un trou visible, [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html) en recommande de 5 à 10.",
                'Des deux côtés du même mur : dans la pièce finie, derrière le divan ou le meuble de la télé, et dans la pièce de la fournaise.',
                "Sur le dessus d'un muret ou d'une tablette, si vous y voyez des crottes. L'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/house-mouse/) dit qu'on peut en mettre sur les rebords.",
                'Pas directement sur une tuile de plafond. Une trappe qui se déclenche là-haut est difficile à voir et à vérifier chaque jour.',
                'Dans une boîte verrouillée, si un enfant ou un animal joue au sous-sol.',
              ],
            },
            "N'utilisez pas de [poison](guide/rodent-poison). Une souris empoisonnée peut mourir derrière le gypse, et l'odeur reste dans la pièce.",
            'Gardez les trappes au moins deux semaines. Remettez-les deux ou trois semaines après la dernière prise, pour attraper les jeunes devenus assez gros.',
          ],
        },
        {
          heading: 'Trier les boîtes, les vêtements et les papiers',
          blocks: [
            "Aérez 30 minutes et mettez des gants. Le [CDC américain](https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html) donne ces consignes pour ce qui a touché des crottes ou de l'urine.",
            {
              table: {
                caption: 'Quoi faire de ce qui était rangé au sous-sol',
                head: ['Objet', 'Quoi faire'],
                rows: [
                  ['Boîte de carton souillée', 'La jeter'],
                  ['Bac de plastique, verre, métal', 'Le désinfecter'],
                  ['Vêtements, literie, toutous', "Les laver à l'eau chaude avec du détergent, puis les sécher à haute température"],
                  ['Livres, papiers, photos', "Les laisser quelques heures dehors au soleil, ou au moins trois semaines dans une pièce sans souris. Six semaines, c'est mieux"],
                  ['Isolant souillé', 'Le mettre dans des sacs de plastique fermés'],
                ],
              },
            },
            'Rangez ensuite dans des bacs avec couvercle, à quelques centimètres du mur. Vous verrez les nouvelles crottes, et vous aurez la place pour une trappe. Pour le plancher et les tablettes, suivez les étapes du [nettoyage des crottes](guide/mouse-or-rat-droppings).',
          ],
        },
        {
          heading: 'Quand nous appeler',
          blocks: [
            "Appelez si vous en prenez encore après deux semaines, ou si l'entrée est cachée derrière un mur fini. Attendez notre visite avant de couper le gypse. Si les crottes mesurent 13 mm ou plus, vous avez un [rat](pest/rats), et il est peut-être passé par un tuyau d'égout brisé.",
            "Si vous louez, écrivez d'abord au propriétaire. Autrement, l'[inspection est gratuite](quote), et le traitement des [souris](pest/mice) commence à 120 $, taxes incluses.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les souris du sous-sol vont monter à la cuisine?',
          answer: "Elles le peuvent. Une souris grimpe bien, et les tuyaux de l'évier passent souvent par le sous-sol. Posez aussi deux ou trois trappes sous l'évier et derrière la cuisinière.",
        },
        {
          question: 'Peuvent-elles entrer par le drain de plancher?',
          answer: "Regardez d'abord autour du drain, là où le ciment est fissuré. Si vous voyez de grosses crottes ou de la terre près du drain, pensez plutôt à un rat, et faites vérifier le tuyau.",
        },
        {
          question: 'Dois-je enlever le plafond suspendu?',
          answer: "D'habitude, non. Si le plafond a été posé après 1990, soulevez quelques tuiles près des murs et des tuyaux, et remplacez celles qui sont tachées d'urine. L'enlever au complet se justifie si l'isolant au-dessus est souillé presque partout.",
        },
        {
          question: "Les souris viennent-elles à cause de l'humidité?",
          answer: "Elles cherchent surtout la chaleur et la nourriture, et elles boivent très peu. Réparez quand même un tuyau qui coule. Sans eau, elles risquent de se reproduire moins, selon l'ICWDM, un site américain sur les dommages causés par la faune.",
        },
      ],
    },
    en: {
      title: 'Mice in the basement: find them without opening walls',
      description: 'Finished basement, drywall and drop ceiling: where mice hide, how to find the way they get in, and where to set traps without tearing anything down.',
      cardText: 'Find the way in from the unfinished side, trap along the drywall and sort the soiled boxes.',
      heading: 'How do you get rid of mice in a finished basement?',
      summary: 'Start on the unfinished side: the furnace, the water heater and the spot where pipes go through the foundation. You can see the holes there. Then set one trap per metre along the walls where you find droppings. Mice come out to eat, so you do not have to open the drywall.',
      sections: [
        {
          heading: 'Where they stay in a finished basement',
          blocks: [
            {
              list: [
                'Near the water heater and furnace. Mice like to [nest close to heat](https://icwdm.org/species/rodents/house-mice/house-mouse-biology/).',
                'Above the drop ceiling tiles.',
                'Behind the drywall, in the insulation.',
                'Behind and under boxes that nobody moves, especially if there is cardboard, fabric or paper to shred.',
              ],
            },
            'They also come to the basement to eat. Check the dog or cat food, the bird seed and the extra pantry shelves. Water is easier to find: a dripping tap or the condensation on a pipe is enough for a mouse.',
          ],
        },
        {
          heading: 'Look for the way in without tearing anything down',
          blocks: [
            {
              steps: [
                'In the furnace room, follow each pipe, wire and duct to the outside wall. The [CDC in the United States](https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html) adds the floor drain and the joint between the wall and the slab.',
                'Go outside and look at the same wall from the other side. Check the bottom of the siding, the windows, the door and any cracks at ground level. A hole that fits a pencil is big enough.',
                'In the finished part, open what already opens: the closet under the stairs, the plumbing access panel, the bathroom vanity.',
                'If the ceiling was put in after 1990, gently lift one or two tiles near the outside wall, with gloves, an N95 mask and safety glasses. Droppings may fall. Shine a light on the pipes and beams, and look for dark, greasy marks.',
                'Mark each hole with tape, then seal it. The guide to [keeping mice out](guide/seal-out-mice) says which material to use.',
              ],
            },
            'Before 1990, asbestos went into many building materials. [Health Canada](https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html) names ceiling and floor tiles, plaster and drywall. If your basement dates from then, do not lift any tiles or cut anything until it has been tested.',
          ],
        },
        {
          heading: 'Where to set the traps',
          blocks: [
            {
              list: [
                'Along the walls where you see droppings, one [snap trap](guide/mouse-traps) per metre. Around a visible hole, [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html) recommends 5 to 10.',
                'On both sides of the same wall: in the finished room, behind the couch or TV stand, and in the furnace room.',
                'On top of a half wall or shelf, if you see droppings there. The [University of California](https://ipm.ucanr.edu/home-and-landscape/house-mouse/) says traps can go on ledges.',
                'Not right on a ceiling tile. A trap that goes off up there is hard to see and to check every day.',
                'In a locked box, if a child or pet plays in the basement.',
              ],
            },
            'Do not use [poison](guide/rodent-poison). A poisoned mouse can die behind the drywall, and the smell stays in the room.',
            'Leave the traps out for at least two weeks. Set them again two or three weeks after your last catch, to get the young ones once they have grown.',
          ],
        },
        {
          heading: 'Sort the boxes, clothes and papers',
          blocks: [
            'Air out the room for 30 minutes and put on gloves. The [CDC in the United States](https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html) gives these instructions for anything that touched droppings or urine.',
            {
              table: {
                caption: 'What to do with things stored in the basement',
                head: ['Item', 'What to do'],
                rows: [
                  ['Soiled cardboard box', 'Throw it out'],
                  ['Plastic bin, glass, metal', 'Disinfect it'],
                  ['Clothes, bedding, stuffed animals', 'Wash in hot water with detergent, then dry on high heat'],
                  ['Books, papers, photos', 'Leave them outside in the sun for several hours, or in a room without mice for at least three weeks. Six weeks is better'],
                  ['Soiled insulation', 'Put it in closed plastic bags'],
                ],
              },
            },
            'Afterwards, store things in bins with lids, a few centimetres from the wall. You will see new droppings, and there will be room for a trap. For the floor and shelves, follow the steps for [cleaning up droppings](guide/mouse-or-rat-droppings).',
          ],
        },
        {
          heading: 'When to call us',
          blocks: [
            'Call if you are still catching mice after two weeks, or if the way in is hidden behind a finished wall. Wait for our visit before you cut the drywall. If the droppings are 13 mm or longer, you have a [rat](pest/rats), and it may have come through a broken sewer pipe.',
            'If you rent, write to your landlord first. Otherwise, the [inspection is free](quote), and treatment for [mice](pest/mice) starts at $120, taxes included.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Will mice in the basement come up to the kitchen?',
          answer: 'They can. Mice climb well, and the pipes for the kitchen sink often run through the basement. Set two or three traps under the sink and behind the stove as well.',
        },
        {
          question: 'Can they get in through the floor drain?',
          answer: 'Look around the drain first, where the concrete is cracked. If you see large droppings or dirt near the drain, think of a rat instead, and have the pipe checked.',
        },
        {
          question: 'Do I have to take down the drop ceiling?',
          answer: 'Usually not. If the ceiling was put in after 1990, lift a few tiles near the walls and pipes, and replace the ones stained with urine. Taking it all down makes sense if the insulation above is soiled almost everywhere.',
        },
        {
          question: 'Do mice come in because of the damp?',
          answer: 'They mostly look for warmth and food, and they drink very little. Fix a leaking pipe anyway. Without water, they may breed less, according to the ICWDM, an American site on wildlife damage.',
        },
      ],
    },
  },
};

export default miceInBasement;
