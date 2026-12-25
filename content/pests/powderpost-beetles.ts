import type { Pest } from '../types';

const powderpostBeetles: Pest = {
  updated: '2026-12-25',
  related: ['guide/holes-in-wood', 'pest/carpenter-ants', 'pest/termites', 'guide/buying-house-pests', 'guide/small-bugs'],
  sources: [
    { label: 'Institut canadien de conservation, insectes et signes de présence', url: 'https://www.canada.ca/fr/institut-conservation/services/agents-deterioration/ravageurs/insectes-signes-presence.html' },
    { label: "Institut canadien de conservation, lutte contre les insectes par l'exposition au froid", url: 'https://www.canada.ca/fr/institut-conservation/services/publications-conservation-preservation/notes-institut-canadien-conservation/lutte-contre-insectes-exposition-froid.html' },
    { label: 'University of Kentucky, powderpost beetles (PDF)', url: 'https://entomology.ca.uky.edu/files/ef616.pdf' },
    { label: 'Oregon State University, powderpost beetles (PDF)', url: 'https://entomology.oregonstate.edu/sites/agscid7/files/entomology/Powderpost_Beetles.pdf' },
    { label: 'Iowa State University, powderpost beetles', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/powderpost-beetles' },
    { label: 'Office de la protection du consommateur, garanties légales', url: 'https://www.opc.gouv.qc.ca/consommateur/sujet/garanties/loi/application-legale' },
  ],
  text: {
    fr: {
      title: 'Lycte : petits trous dans le bois et poudre fine',
      description: "Petits trous ronds dans un meuble et poudre de bois dessous? Comment savoir si c'est un lycte, si les trous sont actifs et comment congeler un petit objet.",
      heading: 'Lyctes : petits trous et poudre de bois',
      summary: "Des trous ronds de 1 à 3 mm et une poudre fine sous un meuble ou un plancher de bois franc font penser au lycte, un petit coléoptère dont la larve mange le bois. Les dégâts avancent lentement. Aspirez la poudre, marquez les trous et vérifiez s'il en apparaît de nouveaux.",
      imageCaption: "Le lycte est mince, brun et long de quelques millimètres. On remarque ses trous bien avant de voir l'insecte.",
      facts: [
        { label: 'Trous', value: 'Ronds, 1 à 3 mm' },
        { label: 'Poudre', value: 'Fine comme du talc' },
        { label: 'Bois visé', value: 'Chêne, frêne, noyer, bambou' },
        { label: 'Urgence', value: "Faible, on peut d'abord vérifier" },
      ],
      signs: [
        {
          title: 'Des trous de la taille d\'une tête d\'épingle',
          text: "Chaque trou est une sortie. L'adulte l'a percé pour quitter le bois après y avoir grandi.",
        },
        {
          title: 'Une poudre de bois sous un meuble',
          text: "Elle forme de petits tas sous les trous ou à côté. Frottez-la entre les doigts : celle du lycte est douce, celle de la petite vrillette est souvent granuleuse.",
        },
        {
          title: 'Un plancher neuf qui se perce',
          text: "Les lyctes sortent surtout dans les premières années. Presque toujours, les œufs ou les larves étaient déjà dans le bois à la livraison.",
        },
        {
          title: 'De petits coléoptères sur un rebord de fenêtre',
          text: "Certains vont vers la lumière. S'ils sont dans la cuisine, comparez-les d'abord aux [insectes de la farine](pest/flour-beetles), qui leur ressemblent.",
        },
      ],
      actNow: [
        "Photographiez les trous et la poudre avec une pièce de monnaie à côté.",
        "Aspirez toute la poudre, puis entourez chaque trou au crayon ou couvrez-le d'un ruban daté.",
        "Glissez une feuille foncée sous le meuble. La poudre pâle s'y voit tout de suite.",
        "Emballez un petit meuble suspect dans du plastique et éloignez-le des autres.",
        "Retrouvez la facture si le plancher ou le meuble est récent. Ne poncez rien avant d'avoir parlé au marchand.",
      ],
      treatmentHeading: "Ce qui vaut la peine d'être fait",
      treatment: [
        "Vous avez le temps. Selon l'Université du Kentucky, les dégâts progressent lentement et beaucoup d'infestations s'éteignent d'elles-mêmes, parce que l'amidon du bois diminue en vieillissant. Elle parle même d'attendre et de surveiller comme d'un choix raisonnable.",
        "Pour quelques planches touchées, remplacez-les, puis attendez au moins six mois avant de refaire le fini du plancher. Un produit au borate pénètre seulement dans le bois nu, alors il ne sert à rien par-dessus un vernis. Au Canada, il lui faut aussi un numéro d'homologation. Pour un meuble ancien, parlez à un restaurateur avant d'appliquer quoi que ce soit.",
        "Un exterminateur est utile pour nommer l'insecte, ou quand les trous sont dans les poutres d'un sous-sol humide. Envoyez une photo [par WhatsApp](whatsapp) ou [écrivez-nous](contact). L'inspection est gratuite, et le prix dépend de la quantité de bois touché.",
      ],
      identification: [
        "Regardez ce qui tombe du bois. C'est l'indice qui sépare le mieux les quatre insectes que les gens soupçonnent.",
        {
          table: {
            caption: 'Quel insecte est dans le bois?',
            head: ['Insecte', 'Ce que vous voyez', 'Ce qui tombe', 'Bois', 'Où'],
            rows: [
              ['Lycte', 'Trous ronds, 1 à 3 mm', 'Poudre fine comme du talc', 'Bois francs et bambou', 'Partout au Canada'],
              ['Petite vrillette', 'Trous ronds, environ 1,5 à 3 mm', 'Poudre souvent granuleuse', 'Bois francs et mous, humides', "Surtout des objets venus d'Europe, parfois la charpente"],
              ['[Fourmi charpentière](pest/carpenter-ants)', 'Grosses fourmis, galeries lisses', "Sciure en copeaux, morceaux d'insectes", 'Bois humide', 'Courante à Montréal'],
              ['[Termite](pest/termites)', 'Tubes de terre, galeries sales', 'Aucun tas de sciure', 'Bois relié au sol par les tubes', 'Aucune population confirmée à Montréal'],
            ],
          },
        },
        "La fourmi charpentière creuse sans manger le bois. Les trois autres le mangent.",
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle pond dans les pores du bois nu. Le vernis, la peinture et la cire l'en empêchent." },
        { title: 'Larve', text: "Elle creuse sous la surface et se nourrit d'amidon. On ne voit rien pendant des mois." },
        { title: 'Adulte', text: "Il mesure de 3 à 6 mm et perce sa sortie, surtout au printemps ou en été." },
        { title: 'Durée', text: "Souvent de 9 à 12 mois. Dans un bois pauvre en amidon, quelques adultes peuvent sortir pendant environ cinq ans." },
      ],
      hidingPlaces: [
        'Un plancher de chêne, de frêne ou de noyer posé récemment',
        'Le dessous et le dos non vernis des meubles',
        'Les paniers, stores et meubles en bambou',
        'Les moulures et cadres de porte en bois franc',
        'Les planches de grange et le bois récupéré',
      ],
      health: [
        "Les lyctes ne mordent pas les gens, d'après l'[Université de Floride](https://blogs.ifas.ufl.edu/volusiaco/2026/04/30/avoid-bringing-home-the-powderpost-beetles-from-yard-and-estate-sales-2/). Si vous avez des piqûres et un vieux meuble percé, ce sont deux problèmes différents. Regardez plutôt du côté des [punaises de lit](pest/bed-bugs).",
      ],
      prevention: [
        { title: 'Inspectez avant d\'acheter', text: "Retournez les meubles usagés et tapez dessus. Des trous et de la poudre fraîche sont une raison de les laisser là." },
        { title: 'Finissez le bois nu', text: "Vernissez, peignez ou cirez aussi le dessous. Bouchez les vieux trous, parce qu'une femelle peut y pondre." },
        { title: 'Méfiez-vous du bois de grange', text: "Examinez chaque planche avant de la poser dans le salon. Demandez au vendeur si elle a été chauffée ou séchée au four." },
        { title: 'Gardez le sous-sol sec', text: "La petite vrillette a besoin d'un bois qui contient de 13 à 30 % d'eau. Une maison chauffée et sèche ne lui convient pas." },
      ],
      extraSections: [
        {
          heading: 'Vieux trous ou infestation active',
          blocks: [
            "De la poudre sous un meuble ne prouve rien à elle seule. L'Université d'État de l'Iowa note qu'elle continue de tomber des vieilles galeries longtemps après la mort des insectes, à la moindre vibration.",
            {
              table: {
                caption: 'Comment lire les trous et la poudre',
                head: ['Indice', 'Probablement actif', 'Probablement ancien'],
                rows: [
                  ['Couleur de la poudre', 'Bois fraîchement scié', 'Jaunie, en croûte ou poussiéreuse'],
                  ['Intérieur du trou', 'Pâle, sans trace de teinture', 'Foncé comme le bois autour'],
                  ['Après le ménage', 'Nouveaux trous et nouvelle poudre', 'Aucun nouveau trou'],
                ],
              },
            },
            "En hiver, ne concluez pas trop vite. Les adultes sortent surtout au printemps et en été, alors revérifiez à ce moment-là. L'Iowa suggère de boucher les trous et de regarder de nouveau 6 à 12 mois plus tard.",
          ],
        },
        {
          heading: 'Congeler un petit objet en bois',
          blocks: [
            "L'[Institut canadien de conservation](https://www.canada.ca/fr/institut-conservation/services/publications-conservation-preservation/notes-institut-canadien-conservation/lutte-contre-insectes-exposition-froid.html) utilise le froid pour les objets de musée. Pour un bol, un cadre ou un panier :",
            {
              steps: [
                "Mettez l'objet dans un sac de polyéthylène transparent, chassez l'air et scellez.",
                "S'il arrive du garage ou du chalet en saison froide, gardez le sac environ un mois à 20 °C avant de le congeler. Un insecte habitué au froid y résiste mieux.",
                "Laissez-le au moins une semaine sous -20 °C. Vérifiez avec un thermomètre, car certains congélateurs de maison s'arrêtent à -18 °C.",
                "Sortez le sac sans l'ouvrir et attendez une journée.",
                "Gardez-le scellé à la température de la pièce pendant trois semaines ou plus, pour voir si quelque chose bouge.",
              ],
            },
            "Une pièce deux fois plus épaisse met quatre fois plus de temps à refroidir. Ne congelez pas une peinture sur toile. Un bois peint ou verni risque un peu de craqueler sous -20 °C.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les lyctes vont se répandre dans toute la maison?',
          answer: "C'est peu probable. Ils pondent seulement dans du bois franc nu, et la charpente d'une maison est généralement en bois mou, comme l'épinette ou le pin. Un meuble verni à côté n'est pas une cible. Des trous dans une poutre d'épinette font plutôt penser à la petite vrillette, et là, une inspection vaut la peine.",
        },
        {
          question: 'Mon plancher neuf a des petits trous. Qui paie?',
          answer: "Commencez par le marchand. La garantie légale du Québec couvre un défaut important qui existait avant l'achat, qu'on ne vous a pas mentionné et que vous ne pouviez pas voir, selon l'[Office de la protection du consommateur](https://www.opc.gouv.qc.ca/consommateur/sujet/garanties/loi/application-legale). Gardez des planches, de la poudre et vos photos datées.",
        },
        {
          question: 'Y a-t-il des lyctes au Québec?',
          answer: "Oui. L'Institut canadien de conservation les dit répartis à l'échelle du Canada. Ils arrivent chez les gens dans du bois franc ou du bambou déjà infesté.",
        },
        {
          question: 'Est-ce que je peux vaporiser un insecticide dans les trous?',
          answer: "Ça ne règle presque rien. Les trous sont des sorties, donc l'insecte est déjà parti, et les larves sont ailleurs sous la surface. N'utilisez jamais un produit dont l'étiquette ne mentionne pas le bois et cet insecte.",
        },
      ],
    },
    en: {
      title: 'Powderpost beetles: tiny holes in wood furniture',
      description: 'Tiny round holes in wood and fine powder underneath? How to tell powderpost beetles from ants and termites, check if they are active and freeze an item.',
      heading: 'Powderpost beetles: tiny holes and wood powder',
      summary: 'Round holes 1 to 3 mm wide and fine powder under furniture or a hardwood floor suggest powderpost beetles, small insects whose larvae eat wood. The damage is slow. Vacuum up the powder, mark the holes and check whether new ones appear.',
      imageCaption: 'A powderpost beetle is slim, brown and a few millimetres long. People notice the holes long before they see the insect.',
      facts: [
        { label: 'Holes', value: 'Round, 1 to 3 mm' },
        { label: 'Powder', value: 'Fine as talc' },
        { label: 'Wood it eats', value: 'Oak, ash, walnut, bamboo' },
        { label: 'Urgency', value: 'Low, you have time to check' },
      ],
      signs: [
        {
          title: 'Holes the size of a pinhead',
          text: 'Each hole is an exit. The adult chewed it to leave the wood after growing up inside.',
        },
        {
          title: 'Wood powder under furniture',
          text: 'It collects in little piles under or beside the holes. Rub it between your fingers. Powderpost beetle dust is smooth, and furniture beetle dust often feels gritty.',
        },
        {
          title: 'Holes showing up in a new floor',
          text: 'Powderpost beetles mostly come out in the first few years. The eggs or larvae were nearly always in the wood when it was delivered.',
        },
        {
          title: 'Small beetles on a windowsill',
          text: 'Some go toward light. If they are in the kitchen, compare them first with [flour beetles](pest/flour-beetles), which look similar.',
        },
      ],
      actNow: [
        'Take photos of the holes and the powder with a coin beside them.',
        'Vacuum up all the powder, then circle each hole in pencil or cover it with dated tape.',
        'Slide a sheet of dark paper under the piece. Pale powder shows up on it right away.',
        'Wrap a small suspect piece in plastic and move it away from the others.',
        'Find the receipt if the floor or furniture is recent. Do not sand anything until you have talked to the seller.',
      ],
      treatmentHeading: 'What is worth doing',
      treatment: [
        'You have time. The University of Kentucky says the damage progresses slowly and many infestations die out by themselves, because the starch in wood drops as it ages. It even lists waiting and watching as a reasonable choice.',
        'If a few boards are affected, replace them, then wait at least six months before refinishing the floor. Borate products only soak into bare wood, so they do nothing on top of varnish. In Canada they also need a registration number. For an antique, talk to a furniture restorer before you apply anything.',
        'An exterminator helps to name the insect, or when the holes are in the beams of a damp basement. Send us a photo [on WhatsApp](whatsapp) or [write to us](contact). The inspection is free, and the price depends on how much wood is affected.',
      ],
      identification: [
        'Look at what falls out of the wood. It is the best way to separate the four insects people suspect.',
        {
          table: {
            caption: 'Which insect is in the wood?',
            head: ['Insect', 'What you see', 'What falls out', 'Wood', 'Where'],
            rows: [
              ['Powderpost beetle', 'Round holes, 1 to 3 mm', 'Powder as fine as talc', 'Hardwood and bamboo', 'Across Canada'],
              ['Furniture beetle', 'Round holes, about 1.5 to 3 mm', 'Powder, often gritty', 'Damp hardwood and softwood', 'Mostly objects from Europe, sometimes house framing'],
              ['[Carpenter ant](pest/carpenter-ants)', 'Big ants, smooth tunnels', 'Sawdust like shavings, bits of insects', 'Damp wood', 'Common in Montreal'],
              ['[Termite](pest/termites)', 'Mud tubes, dirty tunnels', 'No piles of sawdust', 'Wood linked to the soil by the tubes', 'No confirmed population in Montreal'],
            ],
          },
        },
        'Carpenter ants dig through wood without eating it. The other three eat it.',
      ],
      lifecycle: [
        { title: 'Egg', text: 'The female lays in the pores of bare wood. Varnish, paint and wax stop her.' },
        { title: 'Larva', text: 'It tunnels below the surface and lives on starch. Nothing shows for months.' },
        { title: 'Adult', text: 'It is 3 to 6 mm long and chews its way out, mostly in spring or summer.' },
        { title: 'Timing', text: 'Often 9 to 12 months. In wood that is low in starch, a few adults can keep coming out for about five years.' },
      ],
      hidingPlaces: [
        'An oak, ash or walnut floor laid recently',
        'The unvarnished back and underside of furniture',
        'Bamboo baskets, blinds and furniture',
        'Hardwood mouldings and door frames',
        'Barn boards and salvaged wood',
      ],
      health: [
        'Powderpost beetles do not bite people, according to the [University of Florida](https://blogs.ifas.ufl.edu/volusiaco/2026/04/30/avoid-bringing-home-the-powderpost-beetles-from-yard-and-estate-sales-2/). If you have bites and an old piece of furniture with holes, those are two separate problems. Check the bed for [bed bugs](pest/bed-bugs).',
      ],
      prevention: [
        { title: 'Inspect before you buy', text: 'Turn used furniture over and tap on it. Holes with fresh powder are a reason to leave it there.' },
        { title: 'Finish bare wood', text: 'Varnish, paint or wax the underside too. Plug old holes, because a female can lay eggs in them.' },
        { title: 'Be careful with barn board', text: 'Look over every plank before it goes up in the living room. Ask the seller whether it was heated or kiln-dried.' },
        { title: 'Keep the basement dry', text: 'Furniture beetles need wood that is 13 to 30% water. A dry, heated house does not suit them.' },
      ],
      extraSections: [
        {
          heading: 'Old holes or an active infestation',
          blocks: [
            'Powder under a piece of furniture proves nothing by itself. Iowa State University notes that it keeps sifting out of old tunnels long after the insects are gone, whenever something shakes the wood.',
            {
              table: {
                caption: 'How to read the holes and powder',
                head: ['Clue', 'Probably active', 'Probably old'],
                rows: [
                  ['Colour of the powder', 'Freshly sawn wood', 'Yellowed, caked or dusty'],
                  ['Inside the hole', 'Pale, no trace of stain', 'As dark as the wood around it'],
                  ['After cleaning', 'New holes and new powder', 'No new holes'],
                ],
              },
            },
            'Do not decide too fast in winter. Adults come out mostly in spring and summer, so check again then. Iowa State suggests plugging the holes and looking again 6 to 12 months later.',
          ],
        },
        {
          heading: 'Freezing a small wooden object',
          blocks: [
            'The [Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/controlling-insects-low-temperature.html) uses cold on museum objects. For a bowl, a frame or a basket:',
            {
              steps: [
                'Put the object in a clear polyethylene bag, press out the air and seal it.',
                'If it comes from a garage or cottage in the cold season, keep the bag at about 20 °C for a month before you freeze it. An insect that is used to the cold survives it better.',
                'Leave it for at least a week below -20 °C. Check with a thermometer, because some home freezers stop at -18 °C.',
                'Take the bag out without opening it and wait a day.',
                'Keep it sealed at room temperature for three weeks or more to see if anything moves.',
              ],
            },
            'A piece twice as thick takes four times as long to cool. Do not freeze a painting on canvas. Painted or varnished wood has a slight risk of cracking below -20 °C.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Will powderpost beetles spread through the whole house?',
          answer: 'It is unlikely. They only lay eggs in bare hardwood, and house framing is usually softwood such as spruce or pine. A varnished table next to the infested one is not a target. Holes in a spruce beam point to furniture beetles instead, and those are worth an inspection.',
        },
        {
          question: 'My new floor has tiny holes. Who pays?',
          answer: 'Start with the seller. Quebec\'s legal warranty covers a significant defect that existed before you bought it, that nobody mentioned and that you could not have seen, according to the [Office de la protection du consommateur](https://www.opc.gouv.qc.ca/en/consumer/topic/warranties/law/application-legal-warranties). Keep some boards, some powder and your dated photos.',
        },
        {
          question: 'Are there powderpost beetles in Quebec?',
          answer: 'Yes. The Canadian Conservation Institute lists them across Canada. They reach homes inside hardwood or bamboo that is already infested.',
        },
        {
          question: 'Can I spray insecticide into the holes?',
          answer: 'It does very little. The holes are exits, so that insect has already left, and the larvae are elsewhere below the surface. Never use a product whose label does not mention wood and this insect.',
        },
      ],
    },
  },
};

export default powderpostBeetles;
