import type { Guide } from '../types';

const diatomaceousEarth: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'silverfish',
  related: ['guide/borax-for-ants', 'guide/get-rid-of-bed-bugs', 'guide/get-rid-of-cockroaches', 'pest/silverfish', 'pest/fleas'],
  sources: [
    { label: 'Santé Canada, fourmis', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html' },
    { label: 'Santé Canada, comment se débarrasser des punaises de lit', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-debarrasser.html' },
    { label: 'INSPQ, les punaises de lit, retour vers le futur', url: 'https://www.inspq.qc.ca/bise/les-punaises-de-lit-retour-vers-le-futur' },
    { label: 'Gouvernement du Québec, contrôler les organismes indésirables (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf' },
    { label: 'National Pesticide Information Center, Diatomaceous Earth', url: 'https://npic.orst.edu/factsheets/degen.html' },
    { label: 'US EPA, Pesticides to Control Bed Bugs', url: 'https://www.epa.gov/bedbugs/pesticides-control-bed-bugs' },
  ],
  text: {
    fr: {
      title: "Terre de diatomées contre les insectes : mode d'emploi",
      description: 'Quels insectes la terre de diatomées tue, quel sac acheter, où en mettre, combien de temps attendre et pourquoi elle déçoit contre les punaises de lit.',
      cardText: 'Les insectes sur lesquels elle agit, où en mettre et pourquoi ne pas la respirer.',
      heading: 'Terre de diatomées : contre quels insectes ça marche?',
      summary: "Cette poudre dessèche les insectes qui marchent dedans. Elle aide contre les fourmis, les coquerelles et les poissons d'argent si elle reste sèche, en couche mince, dans les fissures. Comptez environ deux semaines. Contre les punaises de lit, elle suffit rarement.",
      sections: [
        {
          heading: 'Ce que c\'est et comment elle tue',
          blocks: [
            "C'est une poudre de fossiles marins microscopiques, faite surtout de silice. Santé Canada explique qu'elle égratigne l'enveloppe de l'insecte, qui se déshydrate et meurt. Il n'a pas besoin d'en manger, mais il doit passer dedans. Un insecte qui vole ou qui contourne la poudre s'en sort.",
            {
              table: {
                caption: 'La terre de diatomées, insecte par insecte',
                head: ['Insecte', 'Utile?', 'Où en mettre, ou quoi faire à la place'],
                rows: [
                  ['Fourmis', 'Oui, sur celles qui la traversent', 'Fissures et crevasses. Pour atteindre le nid, posez un [appât](guide/borax-for-ants)'],
                  ['Coquerelles', 'Oui, lentement', "Fentes sèches de la cuisine. Un appât tue de 2 à 4 jours après avoir été mangé"],
                  ["[Poissons d'argent](pest/silverfish)", 'Oui', 'Le long des plinthes, sous et derrière les électros'],
                  ['Perce-oreilles', 'Oui', "Dedans ou dehors, jusqu'à ce que la pluie l'emporte"],
                  ['[Puces](pest/fleas)', 'Sur les adultes', "Mince couche dans les fentes, là où l'aspirateur ne passe pas"],
                  ['Punaises de lit', 'Rarement assez', 'Voir la section plus bas'],
                  ['[Cloportes](pest/woodlice)', 'Inutile à l\'intérieur', 'Ils y meurent vite, faute d\'humidité'],
                  ['Mouches, mites alimentaires', 'Non', 'Trouvez le drain, le fruit ou le sac infesté'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Quel sac acheter',
          blocks: [
            "Prenez un produit qui porte un numéro d'homologation de Santé Canada et qui nomme votre insecte. Son étiquette dit combien en mettre et dans quelles pièces. Un pesticide sans ce numéro est illégal au Canada.",
            {
              list: [
                "La qualité alimentaire n'est pas un gage de sécurité. Le centre américain d'information sur les pesticides (NPIC) prévient que [ses risques et son effet contre les insectes n'ont pas été testés](https://npic.orst.edu/faq/de.html).",
                "Celle pour piscine est à proscrire. L'[agence américaine de l'environnement](https://www.epa.gov/bedbugs/pesticides-control-bed-bugs) avertit que les poudres pour piscine ou pour aliments présentent un plus grand risque quand on les respire.",
              ],
            },
          ],
        },
        {
          heading: 'Où en mettre et en quelle quantité',
          blocks: [
            {
              steps: [
                "Passez l'aspirateur à l'endroit prévu, avant de poudrer.",
                'Faites sortir les autres occupants et les animaux, puis arrêtez les ventilateurs.',
                'Mettez un masque antipoussière, des lunettes de protection et des manches longues.',
                "Déposez une mince couche dans les fissures et derrière les électros, à la dose de l'étiquette. Si vous voyez un petit tas blanc, il y en a trop.",
                "Ne passez ni balai ni vadrouille à cet endroit pendant deux semaines.",
              ],
            },
            "N'en mettez pas devant une bouche d'air ou une porte battante, ni dans un corridor passant, parce que la poussière remonte dans l'air. Choisissez un endroit qu'un enfant ou un animal ne peut pas atteindre, loin des comptoirs. Santé Canada demande aussi de ne traiter ni la literie, ni une personne, ni un animal, sauf si l'étiquette le permet clairement.",
          ],
        },
        {
          heading: 'Combien de temps attendre, et pourquoi la garder au sec',
          blocks: [
            "Selon un guide du [gouvernement du Québec](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf) pour les écoles et les garderies, les insectes traités se mettent à chercher de l'eau après environ une semaine et meurent en général dans les deux semaines. Voir encore des coquerelles au cinquième jour est donc normal.",
            "La poudre agit tant qu'elle est sèche et que personne n'y touche. Remplacez-la si elle a été mouillée ou balayée. Sous un évier qui coule, le long d'un mur de sous-sol humide ou près de la douche, elle ne donne rien. Réparez la fuite ou partez le déshumidificateur d'abord. Souvent, ça règle déjà une partie du problème, puisque les poissons d'argent et les cloportes sont là pour l'humidité.",
          ],
        },
        {
          heading: 'Terre de diatomées et punaises de lit',
          blocks: [
            "Santé Canada la cite parmi les outils des spécialistes, à combiner avec d'autres moyens, et [recommande fortement d'en engager un](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-debarrasser.html). Un [article publié par l'INSPQ](https://www.inspq.qc.ca/bise/les-punaises-de-lit-retour-vers-le-futur) la range parmi les insecticides homologués contre les punaises, à laisser à un gestionnaire de parasites qualifié. On y lit que les occupants qui appliquent eux-mêmes un insecticide sont particulièrement à risque, et qu'un matelas se traite à la vapeur.",
            "L'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef636) la juge salissante et rarement utile pour éliminer une infestation. Dans un essai mené au Kentucky, on l'a mise seule dans six appartements. Cinq ont été retirés avant la fin parce que les locataires étaient insatisfaits, et le nombre moyen de punaises avait monté de 1 %. Le seul logement réglé avait une petite infestation et un locataire souvent parti. Ces résultats viennent du résumé qu'en fait un [article de la revue Insects](https://doi.org/10.3390/insects7040074), en 2016.",
            "Si vous en avez déjà mis sur le lit, n'en rajoutez pas et dites-le au technicien. Notre guide sur les [punaises de lit](guide/get-rid-of-bed-bugs) dit quoi faire en attendant.",
          ],
        },
        {
          heading: 'Ne respirez pas la poussière',
          blocks: [
            "Elle peut irriter le nez, les yeux et la peau. En très grande quantité, elle peut faire tousser et couper le souffle, selon le [NPIC](https://npic.orst.edu/factsheets/degen.html). Ces insecticides contiennent parfois un peu de silice cristalline, une forme associée à la silicose et à la bronchite chronique quand on en respire longtemps.",
            "Aérez et sortez de la pièce si vous toussez. Info-Santé répond au 811, et le Centre antipoison du Québec au 1 800 463-5060. Si quelqu'un a de la difficulté à respirer, faites le 911.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Puis-je en mettre sur mon chat ou mon chien?',
          answer: "Seulement si l'étiquette dit que le produit est fait pour ça. Une poudre vendue pour les fissures ne va pas dans le pelage, où l'animal la respire. Pour des puces, demandez un traitement à votre vétérinaire.",
        },
        {
          question: "Peut-on la mélanger avec de l'eau et la vaporiser?",
          answer: "Suivez l'étiquette, et si elle n'en parle pas, non. Une fois mouillée, la poudre n'agit plus.",
        },
        {
          question: 'Comment la ramasser après?',
          answer: "Prenez un linge humide et gardez votre masque. L'aspirateur et le balai remettent la poussière dans l'air. Rincez le linge à part et recommencez jusqu'à ce qu'il n'y ait plus de voile blanc.",
        },
      ],
    },
    en: {
      title: 'Diatomaceous earth for bugs: what it works on',
      description: 'Which bugs diatomaceous earth kills, which bag to buy, how thin to spread it, how long it takes, and why it rarely gets rid of bed bugs when used on its own.',
      cardText: 'The bugs it works on, where to put it and why you should not breathe it.',
      heading: 'Which bugs does diatomaceous earth kill?',
      summary: 'This powder dries out insects that walk through it. It helps with ants, cockroaches and silverfish as long as it stays dry, in a thin layer, inside cracks. Allow about two weeks. It is rarely enough for bed bugs.',
      sections: [
        {
          heading: 'What it is and how it kills',
          blocks: [
            'It is a powder made of crushed microscopic marine fossils, mostly silica. Health Canada explains that it scratches the outer skin of the insect, which then dehydrates and dies. The insect does not need to eat it, but it does have to walk through it. Anything that flies or goes around the powder gets away.',
            {
              table: {
                caption: 'Diatomaceous earth, bug by bug',
                head: ['Bug', 'Useful?', 'Where to put it, or what to do instead'],
                rows: [
                  ['Ants', 'Yes, on the ones that cross it', 'Cracks and crevices. To reach the nest, use [bait](guide/borax-for-ants)'],
                  ['Cockroaches', 'Yes, slowly', 'Dry gaps in the kitchen. Bait kills 2 to 4 days after they eat it'],
                  ['[Silverfish](pest/silverfish)', 'Yes', 'Along baseboards, under and behind appliances'],
                  ['Earwigs', 'Yes', 'Indoors or out, until rain washes it away'],
                  ['[Fleas](pest/fleas)', 'On adults', 'A thin layer in cracks the vacuum does not reach'],
                  ['Bed bugs', 'Rarely enough', 'See the section below'],
                  ['[Woodlice](pest/woodlice)', 'Pointless indoors', 'They soon die inside, where the air is too dry'],
                  ['Flies, pantry moths', 'No', 'Find the drain, the fruit or the infested bag'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Which bag to buy',
          blocks: [
            'Get a product with a Health Canada registration (PCP) number and your insect named on the label. That label tells you how much to use and in which rooms. A pesticide without that number is illegal in Canada.',
            {
              list: [
                'Food grade does not mean tested. The US National Pesticide Information Center (NPIC) warns that [its risks and its effect on pests are untested](https://npic.orst.edu/faq/de.html).',
                'Leave the pool kind at the store. The [US Environmental Protection Agency](https://www.epa.gov/bedbugs/pesticides-control-bed-bugs) warns that powders sold for pools or for food carry a higher risk when you breathe them in.',
              ],
            },
          ],
        },
        {
          heading: 'Where to put it and how much',
          blocks: [
            {
              steps: [
                'Vacuum the spot first, before any powder goes down.',
                'Send everyone else out, pets included, then turn off the fans.',
                'Put on a dust mask, eye protection and long sleeves.',
                'Lay a thin film in cracks and behind appliances, at the rate on the label. If you can see a little white pile, that is too much.',
                'Keep the broom and mop away from that spot for two weeks.',
              ],
            },
            'Avoid air vents, swinging doors and busy hallways, because the dust gets kicked back up. Pick a spot no child or pet can reach, away from counters. Health Canada also says not to treat bedding, a person or a pet unless the label clearly allows it.',
          ],
        },
        {
          heading: 'How long it takes, and why it has to stay dry',
          blocks: [
            'According to a [Quebec government guide](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/controler-organismes-indesirables.pdf) for schools and daycares (in French), treated insects start searching for water after about a week and generally die within two. So it is normal to still see roaches on day five.',
            'The powder works for as long as it stays dry and undisturbed. Replace it if it gets wet or swept up. Under a leaking sink, along a damp basement wall or beside the shower, it does nothing. Fix the leak or run the dehumidifier first. That often solves part of the problem anyway, since silverfish and woodlice are there for the moisture.',
          ],
        },
        {
          heading: 'Diatomaceous earth and bed bugs',
          blocks: [
            "Health Canada lists it among the tools professionals combine, and [strongly recommends hiring one](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-get-rid-them.html). An [article published by the INSPQ](https://www.inspq.qc.ca/bise/les-punaises-de-lit-retour-vers-le-futur) (in French), Quebec's public health institute, lists it with the insecticides registered for bed bugs and leaves those to qualified pest control operators. It says occupants who apply insecticide themselves are particularly at risk, and that mattresses should be treated with steam.",
            'The [University of Kentucky](https://entomology.mgcafe.uky.edu/ef636) calls it messy and says it seldom helps much to eliminate an infestation. In a trial run in Kentucky, it was used alone in six apartments. Five were pulled out early because the tenants were unhappy, and the average number of bed bugs had gone up by 1%. The one apartment that was cleared had a small infestation and a tenant who was often away. These results come from the summary in a 2016 [article in the journal Insects](https://doi.org/10.3390/insects7040074).',
            'If you have already put some on the bed, do not add more, and tell the technician. Our [bed bug guide](guide/get-rid-of-bed-bugs) covers what to do in the meantime.',
          ],
        },
        {
          heading: 'Do not breathe the dust',
          blocks: [
            'It can irritate the nose, eyes and skin. A very large amount can make you cough and leave you short of breath, according to [NPIC](https://npic.orst.edu/factsheets/degen.html). These insecticides sometimes contain a little crystalline silica, a form linked to silicosis and chronic bronchitis when people breathe it in over a long time.',
            'If it makes you cough, open a window and leave the room. Info-Santé is at 811 and the Quebec Poison Control Centre is at 1 800 463-5060. Call 911 if someone has trouble breathing.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can I put it on my cat or dog?',
          answer: 'Only if the label says the product is made for that. Powder sold for cracks does not belong in fur, where the animal will breathe it in. For fleas, ask your vet for a treatment.',
        },
        {
          question: 'Can I mix it with water and spray it?',
          answer: 'Follow the label, and if it says nothing about water, no. Once wet, the powder stops working.',
        },
        {
          question: 'How do I clean it up?',
          answer: 'Use a damp cloth and keep your mask on. Vacuums and brooms put the dust back in the air. Rinse the cloth separately and keep going until the white film is gone.',
        },
      ],
    },
  },
};

export default diatomaceousEarth;
