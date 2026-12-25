import type { Pest } from '../types';

const woodlice: Pest = {
  updated: '2026-12-24',
  related: ['pest/centipedes', 'pest/earwigs', 'pest/carpenter-ants', 'pest/spiders'],
  sources: [
    { label: 'Santé Canada, scolopendres, mille-pattes et cloportes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/scolopendres-mille-pattes-et-cloportes.html' },
    { label: 'Health Canada, centipedes, millipedes, sowbugs and pillbugs', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/centipedes-millipedes-sowbugs-pillbugs.html' },
    { label: 'University of Kentucky, sowbugs and pillbugs', url: 'https://entomology.mgcafe.uky.edu/ef439' },
    { label: 'University of Missouri Extension, sowbugs and pillbugs', url: 'https://extension.missouri.edu/publications/g7362' },
    { label: 'Clemson University, sowbugs and pillbugs', url: 'https://hgic.clemson.edu/factsheet/sowbugs-pillbugs/' },
    { label: 'Cornell University, moisture pests', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/moisture-pests' },
  ],
  text: {
    fr: {
      title: 'Cloportes dans la maison à Montréal : que faire',
      description: "Les cloportes ne mordent pas et ne mangent pas la charpente. S'ils survivent dans votre sous-sol, il est trop humide. Où chercher l'eau et quoi boucher.",
      heading: 'Cloportes dans le sous-sol',
      summary: "Le cloporte est un petit crustacé gris qui ne mord pas et n'abîme pas la maison. Il meurt en quelques jours dans une pièce sèche. Si vous en voyez des vivants chaque semaine, cherchez une fuite, une fissure ou du bois pourri. Un balai suffit pour ceux qui sont entrés.",
      imageAlt: 'Cloporte gris avec son dos en plaques et ses sept paires de pattes',
      imageCaption: "Le cloporte respire par des branchies et sèche vite à l'intérieur.",
      facts: [
        { label: 'Taille', value: 'Moins de 2 cm' },
        { label: 'Danger', value: 'Aucun, ni morsure ni maladie' },
        { label: 'Dégâts', value: 'Aucun dans la maison' },
        { label: 'Signale', value: "Un problème d'eau" },
      ],
      signs: [
        {
          title: 'Des cloportes secs le long du mur',
          text: "Ils sont entrés et sont morts de déshydratation. C'est ce qui arrive dans un sous-sol sec, et il n'y a rien à traiter.",
        },
        {
          title: 'Des cloportes vivants chaque semaine',
          text: "La pièce est assez humide pour les garder en vie. Regardez sous les tapis et les boîtes posées sur le béton.",
        },
        {
          title: 'Un groupe près d\'une fenêtre de sous-sol',
          text: "Ils entrent par les fissures de la fondation et le cadre des fenêtres. En voir plusieurs à l'intérieur veut dire qu'il y en a beaucoup dans la terre, juste de l'autre côté du mur.",
        },
        {
          title: 'Des cloportes dans du bois mou',
          text: "Ils mangent du bois déjà pourri. Enfoncez un tournevis à cet endroit : si le bois cède, il faut le remplacer et trouver l'eau.",
        },
      ],
      actNow: [
        "Balayez ou aspirez les cloportes, morts et vivants. Aucun produit n'est nécessaire.",
        "Soulevez ce qui est posé directement sur le béton : tapis, cartons, sacs. Faites sécher et remontez le tout sur une tablette.",
        "Mettez le déshumidificateur ou un petit ventilateur en marche dans le coin où vous en trouvez.",
        "Dehors, de l'autre côté du même mur, retirez les feuilles, les planches et le paillis.",
        "Pendant la prochaine pluie, regardez où l'eau tombe des gouttières et si elle reste contre la fondation.",
      ],
      treatment: [
        "Traiter des cloportes est de l'argent gaspillé dans la plupart des cas, et on aime mieux vous le dire avant que vous appeliez. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/scolopendres-mille-pattes-et-cloportes.html) ne recommande pas d'insecticide à l'intérieur, parce qu'ils se déshydratent tout seuls. L'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef439) ajoute que les produits appliqués dehors règlent rarement un problème qui revient, tant que l'eau reste là.",
        "Une visite devient utile quand ils sont nombreux malgré un sous-sol asséché, quand vous ne trouvez pas par où ils entrent, ou quand d'autres bestioles sont apparues en même temps. On inspecte la fondation, les fenêtres et le bois humide, et on vous dit ce qu'il faut boucher. Si un produit est justifié, il est homologué par Santé Canada et on l'applique aux points d'entrée. Tout le monde sort pendant l'application.",
        "Les cloportes ne sont pas dans notre liste de prix. Décrivez la situation au téléphone ou envoyez une photo, et on vous donne un montant. Avant la visite, dégagez le bas des murs du sous-sol et notez où l'eau s'infiltre.",
      ],
      identification: [
        "Le cloporte est ovale, gris, bombé sur le dessus et couvert de plaques qui se chevauchent. Il a sept paires de pattes. C'est un crustacé, plus proche de la crevette que de l'insecte. Deux sortes vivent autour des maisons.",
        {
          table: {
            caption: 'Cloporte commun, cloporte vulgaire ou mille-pattes',
            head: ['Animal', 'Se roule en boule', 'Bout du corps', 'Couleur et forme'],
            rows: [
              ['Cloporte commun', 'Non', 'Deux petites pointes visibles', 'Gris clair à ardoise, plutôt plat'],
              ['Cloporte vulgaire', 'Oui, en boule serrée', 'Lisse, sans pointes', 'Gris foncé à noir, bombé'],
              ['Mille-pattes du jardin', "S'enroule en spirale", 'Rond', 'Corps long, deux paires de pattes par segment'],
              ['[Scutigère](pest/centipedes)', 'Non', 'Deux pattes arrière très longues', 'Corps plat, 15 paires de longues pattes'],
            ],
          },
        },
        "En anglais, le premier s'appelle « sowbug » et le second « pillbug ». Vous n'avez pas besoin de les distinguer pour agir, puisque les deux cherchent la même humidité.",
      ],
      lifecycle: [
        { title: 'Œufs', text: "La femelle porte ses œufs dans une poche sous son ventre pendant trois à quatre semaines." },
        { title: 'Petits', text: "Après l'éclosion, ils restent encore quelques semaines dans la poche. Une portée compte environ deux douzaines de petits, une ou deux fois par année." },
        { title: 'Adultes', text: "Un cloporte vit environ 3 ans, dehors, dans la terre et les feuilles mortes. Il sort la nuit pour ne pas sécher." },
        { title: 'Printemps pluvieux', text: "C'est après un printemps long et mouillé qu'ils entrent le plus dans les sous-sols, selon l'Université Clemson." },
      ],
      hidingPlaces: [
        'Sous le paillis et les feuilles mortes contre la fondation',
        'Sous les pots de fleurs, les dalles et les tapis extérieurs',
        'Dans la fente entre la galerie et le mur',
        'Dans les margelles de fenêtres de sous-sol',
        'Sous les cartons et les tapis posés sur le béton',
        'Dans le bois pourri et le bois de chauffage mouillé',
      ],
      health: [
        "Selon Santé Canada, les cloportes ne mordent pas, ne piquent pas, ne transmettent aucune maladie et ne s'attaquent ni à la nourriture, ni aux vêtements, ni au bois. Un enfant ou un chat peut en toucher un sans danger.",
        "L'eau qui les attire mérite plus d'attention. Un sous-sol assez humide pour les garder en vie peut aussi faire pousser de la moisissure et ramollir le bois, ce qui intéresse les [fourmis charpentières](pest/carpenter-ants).",
      ],
      prevention: [
        { title: "Éloignez l'eau du mur", text: "Rallongez les descentes de gouttière et refaites la pente pour que la pluie coule loin de la maison." },
        { title: 'Reculez le paillis', text: "Cornell suggère une bande de pierre concassée de 45 à 90 cm, sans plantes, le long de la fondation." },
        { title: 'Colmatez la fondation', text: "Fissures, tour des tuyaux, cadres de fenêtres de sous-sol. Faites-le avant l'automne." },
        { title: 'Asséchez le sous-sol', text: "Faites tourner un déshumidificateur ou un petit ventilateur, et rangez les cartons sur des tablettes." },
        { title: 'Remplacez le bois pourri', text: "Seuil de porte, cadre de fenêtre, bas d'escalier : tant qu'il reste du bois mou et mouillé, ils ont de quoi manger." },
      ],
      extraSections: [
        {
          heading: 'Ce que les cloportes disent de votre sous-sol',
          blocks: [
            "Ils respirent par des branchies et ne tiennent que quelques jours dans l'air sec. S'ils vivent chez vous, l'eau vient de quelque part. Faites le tour dans cet ordre :",
            {
              list: [
                "Les gouttières bouchées et les descentes qui se vident au pied du mur.",
                'Les margelles de fenêtres qui se remplissent quand il pleut.',
                "Les tuyaux d'eau froide qui suent en été.",
                "Le puisard, le chauffe-eau et le raccord de la laveuse.",
                "Un plancher de terre battue dans un vide sanitaire, qui peut être couvert d'une membrane de plastique.",
              ],
            },
            "Si vous êtes locataire, envoyez des photos à votre propriétaire par écrit. C'est à lui de réparer une infiltration, et notre guide explique [qui paie l'exterminateur](guide/who-pays-exterminator) quand il en faut un.",
          ],
        },
        {
          heading: 'Cloportes au potager et dans les plantes',
          blocks: [
            "Dehors, ils rendent service. Ils décomposent les feuilles et le bois mort, et le sol en profite. Laissez-les tranquilles dans le compost.",
            "Ils grugent parfois des semis, des racines ou des fruits posés sur la terre mouillée. Arrosez le matin et glissez une planchette sous les fraises et les courges pour les garder loin du sol. Pour une plante d'intérieur, videz la soucoupe et laissez sécher la terre entre deux arrosages.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les cloportes sont dangereux?',
          answer: "Non. Santé Canada dit qu'ils ne mordent pas, ne piquent pas et ne transmettent aucune maladie. Leur présence répétée à l'intérieur signale par contre un problème d'humidité.",
        },
        {
          question: "Pourquoi y a-t-il des cloportes dans mon sous-sol?",
          answer: "Ils vivent dans la terre contre la fondation et entrent par une fissure ou une fenêtre en cherchant de l'humidité. S'il fait sec chez vous, ils meurent en quelques jours. S'ils restent en vie, cherchez l'eau.",
        },
        {
          question: 'Est-ce que les cloportes mangent le bois de la maison?',
          answer: "Ils mangent du bois déjà pourri et laissent le bois sain. Le dégât vient de l'eau. Si vous trouvez de la sciure ou des trous dans une poutre, pensez plutôt aux [fourmis charpentières](pest/carpenter-ants) et appelez-nous.",
        },
        {
          question: 'Comment se débarrasser des cloportes naturellement?',
          answer: "Balayez-les, asséchez le sous-sol et retirez les feuilles et le paillis collés au mur. Bouchez ensuite les fissures. Vous n'avez pas besoin d'insecticide : tant que l'eau reste là, un produit ne règle pas le problème.",
        },
        {
          question: 'Faut-il un exterminateur pour des cloportes?',
          answer: "Rarement. Appelez-nous s'il en entre beaucoup malgré un sous-sol sec, ou si vous n'êtes pas certain de ce que vous voyez. L'inspection et la soumission sont gratuites, et le prix vous est donné par téléphone.",
        },
      ],
    },
    en: {
      title: 'Woodlice in Montreal Basements: What to Do',
      description: 'Woodlice (sowbugs and pillbugs) do not bite or eat your house. If they stay alive in your Montreal basement, it is too damp. Where to look for the water.',
      heading: 'Woodlice, sowbugs and pillbugs in the basement',
      summary: 'Woodlice are small grey crustaceans that do not bite or damage a house. In a dry room they die within days. If you see live ones every week, look for a leak, a crack or rotting wood. A broom is enough for the ones already inside.',
      imageAlt: 'Grey woodlouse with overlapping plates and seven pairs of legs',
      imageCaption: 'Woodlice breathe through gills and dry out fast indoors.',
      facts: [
        { label: 'Size', value: 'Under 2 cm' },
        { label: 'Danger', value: 'None, no bites and no disease' },
        { label: 'Damage', value: 'None inside the house' },
        { label: 'Points to', value: 'A water problem' },
      ],
      signs: [
        {
          title: 'Dried-up woodlice along the wall',
          text: 'They got in and died of dehydration. That is what happens in a dry basement, and there is nothing to treat.',
        },
        {
          title: 'Live woodlice every week',
          text: 'The room is damp enough to keep them going. Look under rugs and boxes that sit on the concrete.',
        },
        {
          title: 'A cluster near a basement window',
          text: 'They get in through foundation cracks and window frames. Several indoors means there are a lot in the soil on the other side of the wall.',
        },
        {
          title: 'Woodlice in soft wood',
          text: 'They eat wood that is already rotten. Push a screwdriver in: if the wood gives, it needs replacing and the water needs finding.',
        },
      ],
      actNow: [
        'Sweep or vacuum them up, dead or alive. You do not need a product.',
        'Lift whatever sits on the concrete, such as rugs, boxes and bags. Let it dry and move it to a shelf.',
        'Run a dehumidifier or a small fan in the corner where you find them.',
        'Go outside to the same wall and pull away leaves, boards and mulch.',
        'Next time it rains, watch where the gutters empty and whether water sits against the foundation.',
      ],
      treatment: [
        'Most of the time, treating woodlice is a waste of money, and we would rather say so before you call. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/centipedes-millipedes-sowbugs-pillbugs.html) does not recommend indoor insecticide because they dehydrate without any help. The [University of Kentucky](https://entomology.mgcafe.uky.edu/ef439) adds that spraying outdoors is unlikely to fix a recurring problem while the moisture is still there.',
        'A visit helps when there are many of them in a basement you have already dried out, when you cannot find the way in, or when other creatures showed up at the same time. We check the foundation, the windows and any damp wood, and tell you what to seal. If a product is justified, it is registered by Health Canada and we apply it at the entry points. Everyone leaves during the application.',
        'Woodlice are not on our price list. Describe what you see by phone or send a photo, and we will give you an amount. Before the visit, clear the base of the basement walls and note where water gets in.',
      ],
      identification: [
        'A woodlouse is oval and grey, with a rounded back made of overlapping plates and seven pairs of legs. It is a crustacean, closer to a shrimp than to an insect. Two kinds live around houses.',
        {
          table: {
            caption: 'Sowbug, pillbug, millipede or house centipede',
            head: ['Animal', 'Rolls into a ball', 'Back end', 'Colour and shape'],
            rows: [
              ['Sowbug', 'No', 'Two small points you can see', 'Light grey to slate, fairly flat'],
              ['Pillbug', 'Yes, a tight ball', 'Smooth, no points', 'Dark grey to black, domed'],
              ['Millipede', 'Coils into a spiral', 'Round', 'Long body, two pairs of legs per segment'],
              ['[House centipede](pest/centipedes)', 'No', 'Two very long back legs', 'Flat body, 15 pairs of long legs'],
            ],
          },
        },
        'Pillbugs are the ones children call roly-polies. You do not need to tell the two apart to deal with them, since both are after the same moisture.',
      ],
      lifecycle: [
        { title: 'Eggs', text: 'The female carries her eggs in a pouch on her underside for three to four weeks.' },
        { title: 'Young', text: 'After hatching they stay in the pouch for a few more weeks. A brood is about two dozen young, once or twice a year.' },
        { title: 'Adults', text: 'A woodlouse lives about 3 years, outdoors, in soil and dead leaves. It comes out at night so it does not dry up.' },
        { title: 'Wet springs', text: 'They get into basements most often after a long, wet spring, according to Clemson University.' },
      ],
      hidingPlaces: [
        'Under mulch and dead leaves against the foundation',
        'Under flower pots, paving stones and outdoor mats',
        'In the gap between the porch and the wall',
        'In basement window wells',
        'Under boxes and rugs on bare concrete',
        'In rotten wood and wet firewood',
      ],
      health: [
        'Health Canada says woodlice do not bite, sting or spread disease, and do not infest food, clothing or wood. A child or a cat can touch one without any trouble.',
        'The water that draws them deserves more attention. A basement damp enough to keep them alive can also grow mould and soften wood, and soft wood attracts [carpenter ants](pest/carpenter-ants).',
      ],
      prevention: [
        { title: 'Send water away from the wall', text: 'Extend the downspouts and regrade so rain runs away from the house.' },
        { title: 'Pull the mulch back', text: 'Cornell suggests a strip of crushed stone 45 to 90 cm wide, with no plants, along the foundation.' },
        { title: 'Seal the foundation', text: 'Cracks, gaps around pipes, basement window frames. Get it done before fall.' },
        { title: 'Dry the basement', text: 'Run a dehumidifier or a small fan, and keep boxes on shelves.' },
        { title: 'Replace rotten wood', text: 'Doorsills, window frames, the bottom step: as long as there is soft, wet wood, they have something to eat.' },
      ],
      extraSections: [
        {
          heading: 'What woodlice say about your basement',
          blocks: [
            'They breathe through gills and last only a few days in dry air. If they are living in your home, water is coming from somewhere. Check in this order:',
            {
              list: [
                'Clogged gutters, and downspouts that empty at the foot of the wall.',
                'Window wells that fill up when it rains.',
                'Cold water pipes that sweat in summer.',
                'The sump pit, the water heater and the washing machine hookup.',
                'A dirt floor in a crawl space, which can be covered with a plastic vapour barrier.',
              ],
            },
            'If you rent, send photos to your landlord in writing. A leaking wall is theirs to repair, and our guide covers [who pays the exterminator](guide/who-pays-exterminator) if you end up needing one.',
          ],
        },
        {
          heading: 'Woodlice in the garden and in plants',
          blocks: [
            'Outside, they are useful. They break down leaves and dead wood, which feeds the soil. Leave them alone in the compost.',
            'They do nibble seedlings, roots or fruit lying on wet ground. Water in the morning and slip a small board under strawberries and squash to keep them off the ground. For a houseplant, empty the saucer and let the soil dry out between waterings.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are woodlice dangerous?',
          answer: 'No. Health Canada says they do not bite, sting or transmit disease. If they keep showing up indoors, though, you have a moisture problem.',
        },
        {
          question: 'Why do I have woodlice in my basement?',
          answer: 'They live in the soil against the foundation and come in through a crack or a window, looking for moisture. In a dry basement they die within days. If they stay alive, look for the water.',
        },
        {
          question: 'Do woodlice eat the wood in my house?',
          answer: 'They eat wood that is already rotten and leave sound wood alone. The water did the damage. If you find sawdust or holes in a beam, think of [carpenter ants](pest/carpenter-ants) and call us.',
        },
        {
          question: 'How do I get rid of woodlice naturally?',
          answer: 'Sweep them up, dry out the basement and pull leaves and mulch off the wall. Then seal the cracks. You do not need insecticide, and a spray will not solve it while the water is still there.',
        },
        {
          question: 'Do I need an exterminator for woodlice?',
          answer: 'Rarely. Call us if a lot of them get into a dry basement, or if you are not sure what you are looking at. The inspection and quote are free, and we give the price by phone.',
        },
      ],
    },
  },
};

export default woodlice;
