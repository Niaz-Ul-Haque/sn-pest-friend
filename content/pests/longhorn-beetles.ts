import type { Pest } from '../types';

const longhornBeetles: Pest = {
  updated: '2026-12-25',
  related: ['guide/holes-in-wood', 'pest/powderpost-beetles', 'pest/carpenter-ants', 'guide/christmas-tree-bugs', 'pest/conifer-seed-bugs'],
  sources: [
    { label: "Agence canadienne d'inspection des aliments, longicorne asiatique", url: 'https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/insectes/longicorne-asiatique' },
    { label: "Agence canadienne d'inspection des aliments, longicorne asiatique et insectes analogues", url: 'https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/insectes/longicorne-asiatique/fiches-dinformation' },
    { label: "Agence canadienne d'inspection des aliments, surveillance phytosanitaire, rapport 2025-2026", url: 'https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/surveillance-phytosanitaire/rapport-2025-2026' },
    { label: "Association des producteurs d'arbres de Noël du Québec, longicorne noir (PDF)", url: 'https://www.agrireseau.net/horticulture-arbresdenoel/documents/LONGI.PDF' },
    { label: 'Iowa State University, firewood insects', url: 'https://yardandgarden.extension.iastate.edu/encyclopedia/firewood-insects' },
    { label: 'University of California, wood-boring beetles in homes', url: 'https://ipm.ucanr.edu/home-and-landscape/wood-boring-beetles-in-homes/' },
  ],
  text: {
    fr: {
      title: "Longicorne dans la maison : le noir ou l'asiatique?",
      description: "Un gros coléoptère à très longues antennes sort presque toujours d'une bûche. Comment écarter le longicorne asiatique, et quand il faut appeler l'ACIA.",
      heading: 'Longicornes : ceux des bûches et celui à signaler',
      summary: "Un longicorne trouvé près du foyer sort d'une bûche et n'abîmera pas la maison. Avant de le mettre dehors, regardez derrière son cou. Une tache blanche à cet endroit indique le longicorne noir, une espèce d'ici. S'il est noir luisant, sans cette tache, gardez-le et appelez l'Agence canadienne d'inspection des aliments (ACIA).",
      imageCaption: 'Un longicorne noir. La tache blanche entre le cou et les ailes le distingue du longicorne asiatique.',
      facts: [
        { label: 'Taille', value: '18 à 35 mm, sans les antennes' },
        { label: 'Vient de', value: "Une bûche ou un arbre affaibli" },
        { label: 'Asiatique', value: "Absent du Canada en 2025, selon l'ACIA" },
        { label: 'Pour signaler', value: '1 800 442-2342 (ACIA)' },
      ],
      signs: [
        {
          title: 'Un gros coléoptère près du foyer',
          text: "Il apparaît un jour ou deux après l'arrivée des bûches et se dirige vers une fenêtre ou une lampe. Ses antennes sont aussi longues que son corps, ou plus.",
        },
        {
          title: 'De petits tas de sciure sous les bûches',
          text: "La larve du longicorne noir repousse la sciure hors du bois. On la voit au pied de la corde, surtout sous du pin, du sapin ou de l'épinette.",
        },
        {
          title: 'Un adulte dans une construction neuve',
          text: "La larve était déjà dans l'arbre quand on l'a scié. L'adulte sort plus tard d'une planche, mais il ne peut pas réinfester le bois de la maison.",
        },
        {
          title: 'Un trou rond dans un érable vivant',
          text: "De 6 à 14 mm de diamètre, avec de la sciure ou une sève mousseuse sur l'écorce. Là, c'est l'ACIA qu'il faut appeler.",
        },
      ],
      actNow: [
        'Glissez un pot par-dessus l\'insecte et un carton dessous. Ne l\'écrasez pas tout de suite.',
        'Prenez une photo de dessus, assez proche pour voir le point où les ailes rejoignent le cou.',
        "S'il a une tache blanche à cet endroit et que vous brûlez du conifère, sortez-le.",
        "S'il est noir luisant avec des taches blanches, gardez-le dans le pot fermé et notez l'adresse et l'arbre le plus proche.",
        'Rapportez dehors les bûches que vous ne brûlerez pas aujourd\'hui.',
      ],
      treatmentHeading: 'Faut-il un exterminateur pour un longicorne?',
      treatment: [
        "Non, dans presque tous les cas. L'[Université d'État de l'Iowa](https://yardandgarden.extension.iastate.edu/encyclopedia/firewood-insects) écrit que les longicornes sortis du bois de chauffage n'abîment pas le bois de la maison. La femelle cherche un arbre mourant ou fraîchement coupé pour pondre, et votre salon n'en contient pas.",
        "N'arrosez pas les bûches d'insecticide. Le produit n'atteint pas la larve au cœur du bois, et il peut se retrouver dans l'air de la pièce quand la bûche brûle.",
        "Appelez-nous plutôt pour un de ces indices :",
        {
          list: [
            'des trous ronds de 1 à 3 mm avec une poudre fine, qui font penser aux [lyctes](pest/powderpost-beetles);',
            "de la sciure grossière qui revient au même endroit, signe possible de [fourmis charpentières](pest/carpenter-ants);",
            "un insecte du bois que vous n'arrivez pas à nommer.",
          ],
        },
        "Une [photo par WhatsApp](whatsapp) suffit souvent pour trancher.",
      ],
      identification: [
        "On confond souvent les insectes de ce tableau. La tache derrière le cou est l'indice le plus rapide.",
        {
          table: {
            caption: 'Longicorne asiatique ou sosie',
            head: ['Insecte', 'Taille', 'Dos', 'Derrière le cou', 'Arbre', 'Quoi faire'],
            rows: [
              ['Longicorne asiatique', '20 à 35 mm', 'Noir luisant, taches blanches', 'Noir', 'Érable, et parfois bouleau, peuplier ou saule', "Le garder et appeler l'ACIA"],
              ['Longicorne noir', '18 à 27 mm', 'Brun à noir mat, piqué de petits creux', 'Tache blanche', 'Pin, sapin, épinette', 'Le sortir'],
              ['Autres longicornes des bûches', 'Variable', 'Souvent très coloré', 'Variable', 'Bois mort ou mourant', 'Le sortir'],
              ['[Punaise des cônes](pest/conifer-seed-bugs)', "Jusqu'à 20 mm", 'Brun rougeâtre à grisâtre', 'Sans tache blanche', 'Conifères', "L'aspirer et boucher les fentes"],
            ],
          },
        },
        "Les antennes du longicorne asiatique sont noires avec des anneaux blancs ou bleutés, et plus longues que le corps. On l'appelle aussi longicorne étoilé.",
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle du longicorne noir pond l'été dans les fentes de l'écorce d'un conifère affaibli ou abattu." },
        { title: 'Larve', text: 'Blanchâtre et sans pattes, elle atteint de 40 à 50 mm. Son cycle dure souvent deux ans, selon le [ministère des Ressources naturelles et des Forêts](https://mrnf.gouv.qc.ca/documents/forets/recherche/AT_SSRF-32.pdf).' },
        { title: 'Adulte', text: "Il perce un trou rond dans l'écorce pour sortir. Dehors, les adultes sont actifs à partir du printemps." },
        { title: 'Au salon', text: "La chaleur de la maison le fait sortir en plein hiver. Il n'y trouve ni arbre ni partenaire." },
      ],
      hidingPlaces: [
        "Les bûches de pin, de sapin ou d'épinette encore couvertes d'écorce",
        "Les tas de branches et de vieux sapins de Noël",
        "Les murs d'un camp en bois rond non écorcé",
        "Les planches et les poutres d'une construction récente",
        "Les palettes et les caisses de bois importées, d'où peut venir le longicorne asiatique",
        'Le bord de la fenêtre la plus proche du foyer',
      ],
      health: [
        "Les insectes des bûches ne posent pas de danger pour les gens ni pour leurs biens dans la grande majorité des cas, selon l'Université d'État de l'Iowa. Prenez tout de même un longicorne avec un pot plutôt qu'avec les doigts, car ses mâchoires percent le bois.",
        "Le vrai tort du longicorne asiatique est dehors. Il tue des érables en santé, et la larve fait les dégâts à l'intérieur du tronc.",
      ],
      prevention: [
        { title: 'Rentrez le bois du jour', text: "Une bûche froide garde ses insectes immobiles. Il leur faut environ deux jours au chaud pour bouger." },
        { title: 'Achetez votre bois près de chez vous', text: "L'ACIA conseille du bois coupé à moins de 80 km du point de vente. La [règle sur le bois de chauffage](guide/holes-in-wood) dans la région de Montréal est expliquée dans notre guide." },
        { title: 'Écorcez le bois rond', text: "Pour un chalet, une clôture ou un meuble rustique, enlevez l'écorce. La femelle pond dans ses fentes." },
        { title: 'Regardez un arbre en août', text: "L'ACIA fait d'août le mois de l'inspection des arbres. Prenez deux minutes pour chercher des trous ronds et de la sciure sur vos érables." },
      ],
      extraSections: [
        {
          heading: 'Le longicorne asiatique est-il au Canada?',
          blocks: [
            "Pas en ce moment, d'après l'[ACIA](https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/insectes/longicorne-asiatique). On a vérifié sa page et son dernier rapport en décembre 2026.",
            {
              list: [
                "2003 : première détection au pays, dans la région de Toronto.",
                "2013 : deuxième foyer, à Mississauga et à Toronto.",
                "2020 : éradication déclarée, après cinq ans d'enquêtes sans en trouver un seul.",
                "2025 : 1 739 sites inspectés au Canada, dont 273 au Québec. Aucun longicorne asiatique.",
              ],
            },
            "Ce rapport dit que le Canada est considéré comme exempt de ce ravageur. L'ACIA continue de chercher, parce qu'il peut revenir dans du bois d'emballage. Si vous croyez en voir un, conservez l'insecte et appelez au 1 800 442-2342, ou remplissez son [formulaire](https://active.inspection.gc.ca/netapp/contactus/contactusf.aspx). En 2025, son unité de surveillance a reçu 71 signalements du public pour cette espèce.",
          ],
        },
        {
          heading: "Longicorne brun de l'épinette : présent en Beauce",
          blocks: [
            "Un autre longicorne venu d'Europe est réglementé au pays. En 2025, l'ACIA a de nouveau trouvé le longicorne brun de l'épinette à deux endroits dans la MRC de Beauce-Sartigan, et un adulte dans un piège de la MRC d'Arthabaska. Toute la Nouvelle-Écosse est déjà en zone réglementée.",
            "Il s'attaque aux épinettes stressées et laisse les maisons tranquilles. Un longicorne brun dans votre cuisine n'est probablement pas celui-là, puisque plusieurs espèces du bois de chauffage sont brunes. Si vous l'avez trouvé avec du bois d'épinette de la Beauce, prenez une photo et signalez-le aussi.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Un longicorne peut-il manger la charpente de ma maison?',
          answer: "La plupart ne s'attaquent pas au bois sec. L'[Institut canadien de conservation](https://www.canada.ca/fr/institut-conservation/services/agents-deterioration/ravageurs/insectes-signes-presence.html) nomme une exception, le perceur du vieux bois, et le situe essentiellement dans l'est des États-Unis.",
        },
        {
          question: "J'ai fendu une bûche et trouvé une grosse larve blanche. Est-ce grave?",
          answer: "Non. Les larves de longicornes se trouvent souvent en fendant du bois. Brûlez la bûche ou laissez-la dehors, où un oiseau s'en chargera. Si le bois vient d'un érable encore vivant, montrez une photo à l'ACIA.",
        },
        {
          question: 'Est-ce que le longicorne noir va attaquer mes arbres?',
          answer: "Il préfère les conifères déjà malades, brûlés ou coupés. L'adulte grignote l'écorce des jeunes pousses de sapin, dont le bout rougit. Enlevez le bois mort et les branches coupées près des arbres en santé.",
        },
        {
          question: 'Puis-je avoir ramené un longicorne avec mon sapin de Noël?',
          answer: "C'est possible, puisque le longicorne noir vit dans les sapins et les tas de rebuts. Notre guide sur les [insectes du sapin de Noël](guide/christmas-tree-bugs) dit quoi secouer avant de le rentrer.",
        },
        {
          question: 'Combien coûte un exterminateur pour un longicorne?',
          answer: "Vous n'aurez probablement rien à payer, parce qu'il n'y a rien à traiter. Si les traces viennent d'un autre insecte du bois, l'inspection est gratuite et on fixe le prix après avoir vu le bois.",
        },
      ],
    },
    en: {
      title: 'Longhorn beetle in the house: is it the Asian one?',
      description: 'A big beetle with very long antennae almost always came out of a log. How to rule out the Asian longhorned beetle, and when you need to call the CFIA.',
      heading: 'Longhorn beetles: the firewood kind and the one to report',
      summary: 'A longhorn beetle near the fireplace came out of a log and will not damage the house. Before you put it outside, look behind its neck. A white spot there means a whitespotted sawyer, a native beetle. If it is shiny black without that spot, keep it and call the Canadian Food Inspection Agency (CFIA).',
      imageCaption: 'A whitespotted sawyer. The white spot between the neck and the wings sets it apart from the Asian longhorned beetle.',
      facts: [
        { label: 'Size', value: '18 to 35 mm, antennae not included' },
        { label: 'Comes from', value: 'A log or a weakened tree' },
        { label: 'Asian species', value: 'Not in Canada in 2025, says the CFIA' },
        { label: 'To report', value: '1-800-442-2342 (CFIA)' },
      ],
      signs: [
        {
          title: 'A big beetle near the fireplace',
          text: 'It shows up a day or two after the logs come in and heads for a window or a lamp. Its antennae are as long as its body, or longer.',
        },
        {
          title: 'Small piles of sawdust under the logs',
          text: 'The larva of the whitespotted sawyer pushes sawdust out of the wood. You see it at the foot of the woodpile, mostly under pine, fir or spruce.',
        },
        {
          title: 'An adult in a new building',
          text: 'The larva was already in the tree when it was milled. The adult comes out of a board later, but it cannot reinfest the wood in the house.',
        },
        {
          title: 'A round hole in a living maple',
          text: 'It is 6 to 14 mm across, with sawdust or foamy sap on the bark. That one is a call to the CFIA.',
        },
      ],
      actNow: [
        'Put a jar over the beetle and slide a card underneath. Do not crush it yet.',
        'Take a photo from above, close enough to see the point where the wings meet the neck.',
        'If there is a white spot there and you burn softwood, put it outside.',
        'If it is shiny black with white spots, keep it in the closed jar and write down the address and the nearest tree.',
        'Take back outside any logs you will not burn today.',
      ],
      treatmentHeading: 'Do you need an exterminator for a longhorn beetle?',
      treatment: [
        'In almost every case, no. [Iowa State University](https://yardandgarden.extension.iastate.edu/encyclopedia/firewood-insects) writes that longhorned beetles from firewood will not harm the wood in your home. The female looks for a dying or freshly cut tree to lay her eggs, and your living room does not have one.',
        'Do not spray logs with insecticide. The product does not reach the larva deep in the wood, and it can end up in the air of the room when the log burns.',
        'Call us instead for one of these:',
        {
          list: [
            'round holes 1 to 3 mm wide with fine powder, which suggest [powderpost beetles](pest/powderpost-beetles);',
            'coarse sawdust that comes back in the same place, a possible sign of [carpenter ants](pest/carpenter-ants);',
            'a wood insect you cannot put a name to.',
          ],
        },
        'A [photo on WhatsApp](whatsapp) is often enough to settle it.',
      ],
      identification: [
        'The insects in this table are easy to mix up. The spot behind the neck is the fastest clue.',
        {
          table: {
            caption: 'Asian longhorned beetle or look-alike',
            head: ['Insect', 'Size', 'Back', 'Behind the neck', 'Tree', 'What to do'],
            rows: [
              ['Asian longhorned beetle', '20 to 35 mm', 'Shiny black, white spots', 'Black', 'Maple, sometimes birch, poplar or willow', 'Keep it and call the CFIA'],
              ['Whitespotted sawyer', '18 to 27 mm', 'Dull brown to black, pitted', 'White spot', 'Pine, fir, spruce', 'Put it outside'],
              ['Other firewood longhorns', 'Varies', 'Often brightly marked', 'Varies', 'Dead or dying wood', 'Put it outside'],
              ['[Conifer seed bug](pest/conifer-seed-bugs)', 'Up to 20 mm', 'Reddish to greyish brown', 'No white spot', 'Conifers', 'Vacuum it and seal the gaps'],
            ],
          },
        },
        'The antennae of the Asian longhorned beetle are black with white or bluish rings. They run longer than the body.',
      ],
      lifecycle: [
        { title: 'Egg', text: 'The female whitespotted sawyer lays in summer, in bark crevices on a weakened or felled conifer.' },
        { title: 'Larva', text: "Whitish and legless, it grows to 40 to 50 mm. The cycle often takes two years, according to [Quebec's natural resources ministry](https://mrnf.gouv.qc.ca/documents/forets/recherche/AT_SSRF-32.pdf) (in French)." },
        { title: 'Adult', text: 'It cuts a round hole in the bark to get out. Outdoors, adults are active from spring on.' },
        { title: 'In the living room', text: 'The warmth of the house brings it out in the middle of winter. It finds no tree and no mate there.' },
      ],
      hidingPlaces: [
        'Pine, fir or spruce logs with the bark still on',
        'Piles of branches and old Christmas trees',
        'The walls of a cabin built with unpeeled logs',
        'Boards and beams in a recent building',
        'Imported wooden pallets and crates, a possible route for the Asian longhorned beetle',
        'The sill of the window closest to the fireplace',
      ],
      health: [
        'Most firewood insects pose no danger to people or their belongings, according to Iowa State University. Still, pick up a longhorn beetle with a jar rather than your fingers, because its jaws can cut through wood.',
        'The harm the Asian longhorned beetle does is outdoors. It kills healthy maples, and the larva does the damage inside the trunk.',
      ],
      prevention: [
        { title: "Bring in the day's wood", text: 'A cold log keeps its insects still. They need about two days in the warmth to start moving.' },
        { title: 'Buy wood close to home', text: 'The CFIA suggests wood cut within 80 km of where it is sold. Our guide explains the [firewood rule](guide/holes-in-wood) for the Montreal area.' },
        { title: 'Peel round wood', text: 'For a cottage, a fence or rustic furniture, take the bark off. The female lays her eggs in its cracks.' },
        { title: 'Look at a tree in August', text: 'The CFIA makes August its tree check month. Take two minutes to look for round holes and sawdust on your maples.' },
      ],
      extraSections: [
        {
          heading: 'Is the Asian longhorned beetle in Canada?',
          blocks: [
            'Not at the moment, according to the [CFIA](https://inspection.canada.ca/en/plant-health/invasive-pests-and-plants/insects/asian-longhorned-beetle). We checked its page and its latest report in December 2026.',
            {
              list: [
                '2003: first detection in the country, in the Toronto area.',
                '2013: a second outbreak, in Mississauga and Toronto.',
                '2020: declared eradicated, after five years of surveys without a single find.',
                '2025: 1,739 sites inspected in Canada, 273 of them in Quebec. No Asian longhorned beetle.',
              ],
            },
            'That report says Canada is considered free of this pest. The CFIA keeps looking, because the beetle can come back in wood packaging. If you think you see one, keep the insect and call 1-800-442-2342, or fill in its [form](https://active.inspection.gc.ca/netapp/contactus/contactuse.aspx). In 2025 its survey unit received 71 reports from the public about this species.',
          ],
        },
        {
          heading: 'Brown spruce longhorn beetle: found in the Beauce',
          blocks: [
            'Another longhorn beetle, from Europe, is regulated in this country. In 2025 the CFIA again found the brown spruce longhorn beetle at two places in the Beauce-Sartigan MRC, and one adult in a trap in the Arthabaska MRC. All of Nova Scotia is already a regulated area.',
            'It attacks stressed spruce trees and leaves houses alone. A brown longhorn in your kitchen is probably not that one, since several firewood species are brown. If you found it with spruce wood from the Beauce, take a photo and report it too.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can a longhorn beetle eat the frame of my house?',
          answer: 'Most of them do not attack dry wood. The [Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/agents-deterioration/pests/insects-diagnostic-signs.html) names one exception, the old house borer, and places it essentially in the eastern United States.',
        },
        {
          question: 'I split a log and found a big white grub. Is that bad?',
          answer: 'No. Longhorn larvae often turn up when you split wood. Burn the log or leave it outside, where a bird will deal with it. If the wood comes from a maple that was still alive, show a photo to the CFIA.',
        },
        {
          question: 'Will the whitespotted sawyer attack my trees?',
          answer: 'It prefers conifers that are already sick, burned or cut. The adult gnaws the bark of young fir shoots, and the tips turn red. Clear dead wood and cut branches away from healthy trees.',
        },
        {
          question: 'Could I have brought one in with my Christmas tree?',
          answer: 'It is possible, since whitespotted sawyers live in fir trees and in piles of discarded ones. Our guide to [Christmas tree bugs](guide/christmas-tree-bugs) covers what to shake out before you bring the tree in.',
        },
        {
          question: 'How much does an exterminator cost for a longhorn beetle?',
          answer: 'You will probably have nothing to pay, because there is nothing to treat. If the signs come from another wood insect, the inspection is free and we set the price after seeing the wood.',
        },
      ],
    },
  },
};

export default longhornBeetles;
