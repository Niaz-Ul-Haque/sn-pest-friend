import type { Pest } from '../types';

const carpetBeetles: Pest = {
  updated: '2026-12-24',
  related: ['pest/clothes-moths', 'pest/bed-bugs', 'pest/silverfish', 'guide/bed-bug-bites'],
  sources: [
    { label: 'University of California IPM, carpet beetles', url: 'https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/' },
    { label: 'Gouvernement du Québec, entretenir des textiles', url: 'https://www.quebec.ca/culture/patrimoine-archeologie/proteger/conserver-restaurer/conservation-preventive/objets-valeur/textiles' },
    { label: 'Institut canadien de conservation, lutte contre les insectes par exposition au froid', url: 'https://www.canada.ca/fr/institut-conservation/services/publications-conservation-preservation/notes-institut-canadien-conservation/lutte-contre-insectes-exposition-froid.html' },
    { label: 'Canadian Conservation Institute, insect pests and their signs', url: 'https://www.canada.ca/en/conservation-institute/services/agents-deterioration/pests/insects-diagnostic-signs.html' },
    { label: 'Emerging Infectious Diseases (2021), skin reactions to carpet beetle larvae', url: 'https://wwwnc.cdc.gov/eid/article/27/7/20-3245_article' },
  ],
  text: {
    fr: {
      title: 'Anthrènes des tapis à Montréal : larves et traitement',
      description: "Larves poilues dans un tapis ou un tiroir? L'anthrène mange la laine et les poils, mais ne pique pas. Comment trouver la source, laver, congeler et traiter.",
      heading: 'Anthrènes des tapis : reconnaître les larves et les éliminer',
      summary: "L'anthrène des tapis est un petit coléoptère dont la larve poilue mange la laine, la fourrure, les plumes et les poils d'animaux. Trouvez ce qu'elle mange, lavez-le à l'eau chaude ou congelez-le deux semaines, puis passez l'aspirateur à fond le long des plinthes.",
      imageAlt: 'Anthrène des tapis, petit coléoptère rond moucheté de noir, de blanc et de jaune foncé',
      imageCaption: "L'adulte mesure environ 2,5 mm. Les trous dans les tissus viennent de sa larve, rayée et poilue.",
      facts: [
        { label: 'Taille', value: 'Adulte de 2,5 mm environ, larve de 3 à 8 mm' },
        { label: 'Mange', value: "Laine, soie, fourrure, plumes, poils d'animaux" },
        { label: 'Piqûre', value: 'Aucune, mais ses poils peuvent irriter la peau' },
        { label: 'Stade larvaire', value: 'De 7 à 21 mois' },
      ],
      signs: [
        {
          title: 'Des larves poilues',
          text: 'Elles sont rayées de brun pâle et de brun foncé, avec des touffes de poils raides. Cherchez-les sous un tapis, au fond d\'un tiroir ou contre une plinthe.',
        },
        {
          title: 'Des peaux vides',
          text: "La larve change de peau en grandissant et laisse derrière elle des coquilles brunes et hérissées, légères comme une pelure d'oignon.",
        },
        {
          title: 'Une grande zone rongée',
          text: "L'anthrène s'acharne souvent sur un seul endroit du tapis ou du manteau. Une mite de vêtements fait des trous dispersés et laisse de la soie.",
        },
        {
          title: 'Des petits coléoptères aux fenêtres',
          text: "Les adultes vont vers la lumière du jour. Vous en verrez surtout au printemps et au début de l'été, sur les rebords de fenêtre.",
        },
      ],
      actNow: [
        "Suivez les larves et les peaux jusqu'à leur nourriture : tapis de laine, manteau rangé, coussin de plumes, poils de chat sous le divan, insectes morts.",
        "Mettez ce qui est irrécupérable dans un sac fermé et sortez-le aux ordures.",
        "Lavez à l'eau chaude tout ce qui le supporte. Le reste va au nettoyage à sec, ou au congélateur pendant deux semaines dans un sac scellé.",
        "Passez l'aspirateur sous les meubles, dans les garde-robes et le long des plinthes. Videz-le dehors tout de suite, car il peut contenir des œufs.",
        "Repassez-le souvent pendant le mois qui suit. Les œufs mettent de 10 à 20 jours à éclore.",
      ],
      treatment: [
        "Deux ou trois adultes sur un rebord de fenêtre ne demandent pas d'exterminateur. Appelez-nous si les larves reviennent après un vrai ménage, si vous ne trouvez pas ce qu'elles mangent ou si un tapis mur à mur est touché dans plus d'une pièce.",
        "On confirme d'abord l'insecte, souvent à partir d'une peau vide. Ensuite on cherche la source, qui n'est pas toujours un tissu : un nid d'oiseau dans un mur ou une [souris](pest/mice) morte sous un plancher nourrit aussi des larves. Quand un traitement est justifié, on applique un produit homologué par Santé Canada dans les fissures, le long des plinthes et sous les bords du tapis. On ne vaporise ni les vêtements ni la literie : ils se lavent.",
        "Les personnes et les animaux sortent pendant l'application, et on vous donne l'heure du retour. Pour les anthrènes, le prix se donne au téléphone. L'inspection et la soumission sont gratuites : [envoyez-nous une photo](contact) de la larve ou de la peau.",
      ],
      identification: [
        "L'adulte a l'air d'une minuscule coccinelle mouchetée de noir, de blanc et de jaune foncé. Une espèce voisine, l'attagène, est ovale, noire et luisante, et atteint 5 mm. Sa larve est lisse, s'amincit vers l'arrière et finit par une touffe de longs poils.",
        "La larve est souvent prise pour une punaise de lit. Comparez :",
        {
          table: {
            caption: "Larve d'anthrène, larve de mite ou punaise de lit",
            head: ['', "Larve d'anthrène", 'Larve de mite de vêtements', 'Punaise de lit'],
            rows: [
              ['Aspect', 'Poilue, rayée de brun', 'Blanche et luisante, tête foncée', 'Plate, ovale, brune, sans touffes de poils'],
              ['Taille', '3 à 8 mm selon l\'espèce', '10 à 13 mm', '4 à 7 mm (adulte)'],
              ['Traces', 'Peaux vides et hérissées', 'Tubes ou étuis de soie', 'Points noirs sur le matelas'],
              ['Se nourrit de', "Laine, plumes, poils d'animaux", 'Laine, fourrure, plumes', 'Sang'],
              ['Pique', 'Non', 'Non', 'Oui, surtout la nuit'],
            ],
          },
        },
        "Si votre insecte est dans une autre colonne, allez voir la page des [mites de vêtements](pest/clothes-moths) ou celle des [punaises de lit](pest/bed-bugs).",
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle pond une quarantaine d'œufs près de la nourriture. Ils éclosent en 10 à 20 jours." },
        { title: 'Larve', text: "Elle mange pendant 220 à 630 jours. C'est à ce stade que vos lainages s'abîment." },
        { title: 'Nymphe', text: 'Elle se transforme en 10 à 13 jours, sans se nourrir.' },
        { title: 'Adulte', text: 'Il vit de 2 à 6 semaines et mange du pollen et du nectar. Il cherche à sortir, ce qui explique sa présence aux fenêtres.' },
      ],
      hidingPlaces: [
        "Sous les meubles lourds et les bords de tapis que l'aspirateur n'atteint jamais",
        'Garde-robes et coffres où des lainages dorment depuis des mois',
        'Oreillers, coussins et meubles rembourrés de plumes ou de crin',
        "Fentes de plinthes et grilles de chauffage pleines de poils d'animaux",
        "Vieux nids d'oiseaux ou de guêpes dans un mur ou un entretoit",
      ],
      health: [
        "L'anthrène ne pique pas et ne se nourrit pas de sang. Les poils de la larve peuvent toutefois causer une réaction allergique : des boutons qui démangent et qui passent pour des piqûres de puces ou de punaises. En 2020, des médecins de Nice ont examiné 11 personnes de sept familles qui avaient ce problème. Aucune n'avait de punaises, et tout le monde a guéri avec un traitement médical et un grand ménage, sans insecticide.",
        "Avant de conclure à des punaises, cherchez l'insecte. Notre guide sur les [piqûres de punaises de lit](guide/bed-bug-bites) montre où regarder dans un lit. Pour une question de santé, Info-Santé répond au 811.",
      ],
      prevention: [
        { title: 'Rangez propre et fermé', text: 'Lavez les lainages avant de les entreposer, puis mettez-les dans un bac hermétique.' },
        { title: "Déplacez les meubles", text: "Un aspirateur sous le divan et derrière la commode enlève les poils et les peluches qui nourrissent les larves." },
        { title: 'Secouez les bouquets', text: 'Les adultes vivent sur les fleurs et entrent souvent avec un bouquet du jardin. Secouez-le dehors avant de le rentrer.' },
        { title: 'Réparez les moustiquaires', text: "Les adultes volent. Vérifiez les fenêtres, les portes et les bouches d'aération." },
        { title: 'Enlevez les nids abandonnés', text: "Un vieux nid d'oiseau ou de guêpes contient des plumes et des insectes morts, donc un repas pour des larves." },
      ],
      extraSections: [
        {
          heading: "Congeler un lainage pour tuer les larves et les œufs",
          blocks: [
            {
              steps: [
                "Placez l'article dans un sac de plastique transparent, chassez l'air à la main et scellez-le.",
                'Laissez-le deux semaines au congélateur de la maison. Le gouvernement du Québec recommande cette durée pour un textile infesté.',
                "Sortez le sac sans l'ouvrir et attendez une journée. L'humidité se déposera sur le plastique au lieu du tissu.",
                'Brossez ou aspirez le lainage pour enlever les peaux et les larves mortes.',
              ],
            },
            "L'Institut canadien de conservation accepte une seule semaine si le congélateur descend à -20 °C. On lit parfois 72 heures en ligne : c'est trop court d'après ces deux sources.",
          ],
        },
        {
          heading: 'Tapis de laine ou tapis synthétique?',
          blocks: [
            "Un tapis de nylon ou de polyester ne nourrit pas l'anthrène. Les larves que vous y trouvez mangent les poils et les débris coincés sur les bords, et l'aspirateur règle une bonne partie du problème.",
            "Un tapis de laine peut être mangé. Soulevez les coins et regardez l'envers, surtout sous les meubles. Une carpette se fait nettoyer à sec, ce qui tue tous les stades. Un tapis mur à mur en laine est plus difficile, parce qu'il faut traiter les deux faces.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les anthrènes piquent?',
          answer: "Non. Les larves mangent des fibres animales et les adultes, du pollen. Si vous avez des boutons, il peut s'agir d'une réaction aux poils des larves, ou d'un autre insecte comme la puce.",
        },
        {
          question: 'Pourquoi ai-je des anthrènes dans la maison?',
          answer: "Les adultes entrent par une fenêtre ou avec des fleurs coupées, puis pondent là où il y a de la laine, des plumes ou des poils. Un vieux nid dans un mur suffit aussi. Une maison propre peut en avoir.",
        },
        {
          question: "Combien de temps faut-il pour s'en débarrasser?",
          answer: "Plusieurs semaines au moins, parfois des mois, parce qu'une larve peut vivre jusqu'à 21 mois. Une fois la source enlevée, posez un piège collant sur les rebords de fenêtre et continuez l'aspirateur. Si vous ne trouvez plus ni larve ni peau fraîche, le ménage a porté.",
        },
        {
          question: 'Faut-il jeter un tapis infesté?',
          answer: "Rarement. Le nettoyage à sec ou l'eau chaude tue les œufs, les larves et les adultes. Jetez-le seulement si la laine est trop mangée pour valoir le prix du nettoyage.",
        },
        {
          question: "Peut-on trouver des larves d'anthrène dans un lit?",
          answer: "Oui, si le lit contient de la laine, des plumes ou des poils d'animaux. Elles y sont pour ces fibres. Regardez quand même les coutures du matelas : si vous voyez des points noirs ou une punaise plate et brune, appelez sans attendre.",
        },
      ],
    },
    en: {
      title: 'Carpet beetle larvae in Montreal: how to get rid of them',
      description: 'Hairy larvae in a rug or drawer? Carpet beetles eat wool and pet hair but do not bite. How to find the source, what to wash or freeze, and when to call.',
      heading: 'Carpet beetles: spot the larvae and get rid of them',
      summary: 'Carpet beetles are small beetles whose hairy larvae eat wool, fur, feathers and pet hair. Find what they are eating, wash it hot or freeze it for two weeks, then vacuum hard along the baseboards.',
      imageAlt: 'Carpet beetle, a small round beetle speckled black, white and dark yellow',
      imageCaption: 'The adult is about 2.5 mm long. Its striped, hairy larva is what makes holes in fabric.',
      facts: [
        { label: 'Size', value: 'Adult about 2.5 mm, larva 3 to 8 mm' },
        { label: 'Eats', value: 'Wool, silk, fur, feathers, pet hair' },
        { label: 'Bites', value: 'No, but its hairs can irritate skin' },
        { label: 'Larval stage', value: '7 to 21 months' },
      ],
      signs: [
        {
          title: 'Hairy larvae',
          text: 'They have light and dark brown stripes and tufts of stiff hair. Look under a rug, at the back of a drawer or against a baseboard.',
        },
        {
          title: 'Empty skins',
          text: 'Larvae shed as they grow. The skins are brown, bristly and light as onion peel.',
        },
        {
          title: 'One large chewed patch',
          text: 'Carpet beetles tend to stay on one part of a rug or coat. Clothes moths make scattered holes and leave silk behind.',
        },
        {
          title: 'Small beetles at the window',
          text: 'Adults head for daylight. You will mostly see them on windowsills in spring and early summer.',
        },
      ],
      actNow: [
        'Follow the larvae and skins to their food: a wool rug, a stored coat, a feather cushion, cat hair under the couch, dead insects.',
        'Bag anything that is beyond saving and take it out with the garbage.',
        'Wash whatever can take hot water. The rest goes to the dry cleaner, or into the freezer for two weeks in a sealed bag.',
        'Vacuum under furniture, inside closets and along baseboards. Empty the vacuum outside right away, since it can hold eggs.',
        'Vacuum often for the next month. Eggs take 10 to 20 days to hatch.',
      ],
      treatment: [
        'Two or three adults on a windowsill do not call for an exterminator. Call us if larvae come back after a proper cleaning, if you cannot find what they are eating, or if wall-to-wall carpet is affected in more than one room.',
        'We confirm the insect first, often from an empty skin. Then we look for the source, which is not always fabric: a bird nest in a wall or a dead [mouse](pest/mice) under a floor feeds larvae too. If treatment makes sense, we apply a product registered by Health Canada in cracks, along baseboards and under the carpet edges. We do not spray clothing or bedding. Those get washed.',
        'People and pets go out during the application, and we tell you when to come back. The price for carpet beetles is given by phone. The inspection and quote are free: [send us a photo](contact) of the larva or the skin.',
      ],
      identification: [
        'The adult looks like a tiny ladybug speckled black, white and dark yellow. A close relative, the black carpet beetle, is oval, shiny and up to 5 mm long. Its larva is smooth, narrows toward the back and ends in a tuft of long hairs.',
        'People often take the larva for a bed bug. Compare them:',
        {
          table: {
            caption: 'Carpet beetle larva, clothes moth larva or bed bug',
            head: ['', 'Carpet beetle larva', 'Clothes moth larva', 'Bed bug'],
            rows: [
              ['Look', 'Hairy, striped brown', 'Shiny white with a dark head', 'Flat, oval, brown, no hair tufts'],
              ['Size', '3 to 8 mm, depending on species', '10 to 13 mm', '4 to 7 mm (adult)'],
              ['Traces', 'Empty bristly skins', 'Silk tubes or cases', 'Black dots on the mattress'],
              ['Feeds on', 'Wool, feathers, pet hair', 'Wool, fur, feathers', 'Blood'],
              ['Bites', 'No', 'No', 'Yes, mostly at night'],
            ],
          },
        },
        'If yours is in another column, go to our page on [clothes moths](pest/clothes-moths) or [bed bugs](pest/bed-bugs).',
      ],
      lifecycle: [
        { title: 'Egg', text: 'A female lays about 40 eggs near food. They hatch in 10 to 20 days.' },
        { title: 'Larva', text: 'It feeds for 220 to 630 days. This is the stage that ruins your wool.' },
        { title: 'Pupa', text: 'It changes into an adult in 10 to 13 days and does not feed.' },
        { title: 'Adult', text: 'It lives 2 to 6 weeks on pollen and nectar. It is trying to get outside, which is why you find it at windows.' },
      ],
      hidingPlaces: [
        'Under heavy furniture and rug edges the vacuum never reaches',
        'Closets and chests where wool has been sitting for months',
        'Pillows, cushions and furniture stuffed with feathers or horsehair',
        'Baseboard gaps and heating vents full of pet hair',
        'Old bird or wasp nests in a wall or attic',
      ],
      health: [
        'Carpet beetles do not bite or feed on blood. The hairs on the larva can cause an allergic reaction, though: itchy bumps that pass for flea or bed bug bites. In 2020, doctors in Nice, France, saw 11 people from seven families with this problem. None had bed bugs, and all of them healed after medical treatment and a deep clean, without insecticide.',
        'Look for the insect before you decide it is bed bugs. Our guide to [bed bug bites](guide/bed-bug-bites) shows where to check on a bed. For a health question, call Info-Santé at 811.',
      ],
      prevention: [
        { title: 'Store it clean and closed', text: 'Wash wool before you put it away, then keep it in an airtight bin.' },
        { title: 'Move the furniture', text: 'Vacuuming under the couch and behind the dresser removes the hair and lint that larvae live on.' },
        { title: 'Shake out bouquets', text: 'Adults live on flowers and often ride in on a garden bouquet. Give it a shake outside first.' },
        { title: 'Fix the screens', text: 'Adults fly. Check windows, doors and vents for gaps.' },
        { title: 'Clear abandoned nests', text: 'An old bird or wasp nest holds feathers and dead insects, which is a meal for larvae.' },
      ],
      extraSections: [
        {
          heading: 'Freezing wool to kill larvae and eggs',
          blocks: [
            {
              steps: [
                'Put the item in a clear plastic bag, press the air out by hand and seal it.',
                'Leave it in your home freezer for two weeks. That is what the Quebec government recommends for an infested textile.',
                'Take the bag out without opening it and wait a day. Moisture will settle on the plastic instead of the fabric.',
                'Brush or vacuum the item to remove skins and dead larvae.',
              ],
            },
            'The Canadian Conservation Institute accepts a single week if the freezer gets down to -20 °C. You may read 72 hours online, which is too short according to both sources.',
          ],
        },
        {
          heading: 'Wool carpet or synthetic carpet?',
          blocks: [
            'Nylon and polyester carpet do not feed carpet beetles. Larvae you find there are eating the hair and debris packed along the edges, and a vacuum solves much of the problem.',
            'Wool carpet can be eaten. Lift the corners and check the underside, especially below furniture. An area rug can be dry-cleaned, which kills every stage. Wall-to-wall wool is harder because both sides need treatment.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do carpet beetles bite?',
          answer: 'No. Larvae eat animal fibres and adults eat pollen. If you have bumps, it may be a reaction to the larval hairs, or another insect such as a flea.',
        },
        {
          question: 'Why do I have carpet beetles?',
          answer: 'Adults come in through a window or on cut flowers, then lay eggs where there is wool, feathers or hair. An old nest in a wall is enough too. Clean homes get them.',
        },
        {
          question: 'How long does it take to get rid of them?',
          answer: 'Several weeks at least, sometimes months, because a larva can live up to 21 months. Once the source is gone, put a sticky trap on the windowsills and keep vacuuming. When you stop finding larvae and fresh skins, the cleaning has worked.',
        },
        {
          question: 'Do I have to throw out an infested rug?',
          answer: 'Rarely. Dry cleaning or hot water kills eggs, larvae and adults. Throw it out only if the wool is too eaten to be worth the cleaning bill.',
        },
        {
          question: 'Can carpet beetle larvae be in my bed?',
          answer: 'Yes, if the bed has wool, feathers or pet hair in it. They are there for the fibre. Check the mattress seams anyway. If you see black dots or a flat brown bug, call right away.',
        },
      ],
    },
  },
};

export default carpetBeetles;
