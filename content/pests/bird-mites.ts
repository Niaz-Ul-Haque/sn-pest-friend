import type { Pest } from '../types';

const birdMites: Pest = {
  updated: '2026-12-25',
  related: ['pest/bed-bugs', 'guide/identify-bug-bites', 'pest/clover-mites', 'guide/pigeons-on-balcony', 'pest/rats'],
  sources: [
    { label: "Environnement et Changement climatique Canada, protection des nids d'oiseaux migrateurs", url: 'https://www.canada.ca/fr/environnement-changement-climatique/services/prevention-effets-nefastes-oiseaux-migrateurs/fiche-information-protection-nids-vertu-rom-2022.html' },
    { label: 'CHU Sainte-Justine, dépliant sur la gale (PDF)', url: 'https://www.chusj.org/getmedia/08471b5c-5d66-48d1-864c-b82f0f7a507e/depliant_F-4703_la-gale_FR.pdf.aspx?ext=.pdf' },
    { label: 'University of Guelph, Poultry Red Mite', url: 'https://www.uoguelph.ca/ahl/node/13572' },
    { label: 'University of California, Davis, Biting Nest Mites (PDF)', url: 'https://bohart.ucdavis.edu/sites/g/files/dgvnsk4616/files/media/documents/note_57_biting_nest_mites.pdf' },
    { label: 'Washington State University, Tropical Rat Mites', url: 'https://pestsense.cahnrs.wsu.edu/fact-sheet/tropical-rat-mites/' },
    { label: 'Los Angeles County Public Health, Rat and Bird Mites (PDF)', url: 'https://admin.publichealth.lacounty.gov/eh/docs/safety/rat-bird-mites-los-angeles-county.pdf' },
  ],
  text: {
    fr: {
      title: "Acariens d'oiseaux dans la maison : piqûres et nid",
      description: "Des piqûres, aucune punaise de lit et un nid près de la fenêtre? Reconnaître les acariens d'oiseaux et savoir quand la loi permet d'enlever le nid.",
      heading: "Acariens d'oiseaux dans la maison",
      summary: "Les acariens d'oiseaux vivent dans un nid et piquent les gens quand les oiseaux n'y sont plus. Ils ne s'installent pas sur la peau. Pour s'en débarrasser, il faut trouver le nid, vérifier que vous avez le droit de l'enlever, puis boucher l'ouverture. Un nid de rats ou de souris peut causer le même problème.",
      imageCaption: "Un acarien d'oiseau n'est pas plus gros que le point à la fin d'une phrase.",
      facts: [
        { label: 'Taille', value: "Celle d'un point dans un texte" },
        { label: 'Couleur', value: 'Pâle ou noir, rouge après un repas' },
        { label: 'Vit dans', value: "Un nid d'oiseau ou de rongeur" },
        { label: 'Sur la peau', value: "Pique, mais n'y reste pas" },
      ],
      signs: [
        {
          title: 'Des piqûres, mais rien dans le matelas',
          text: "Vous vous grattez au réveil et vous ne trouvez ni punaise ni point noir dans les coutures du matelas ou du sommier.",
        },
        {
          title: 'Des points minuscules qui marchent',
          text: "Sur un mur, un rebord de fenêtre ou votre bras. On les voit à l'œil nu quand ils bougent.",
        },
        {
          title: 'Un nid contre le bâtiment',
          text: "Regardez sous l'avant-toit, au grenier et dans les jardinières suspendues. Des fientes ou des brins d'herbe au sol en trahissent la présence.",
        },
        {
          title: 'Un début soudain',
          text: "Les oisillons viennent de partir, au printemps ou en été, ou les rats de l'immeuble viennent d'être éliminés. Les acariens cherchent alors un autre repas.",
        },
      ],
      actNow: [
        "Prenez une douche. L'eau suffit à enlever les acariens qui sont sur vous.",
        "Lavez à l'eau chaude la literie et les vêtements laissés par terre, puis passez-les à la sécheuse à chaud.",
        "Aspirez le tapis, le sofa et le tour des fenêtres. Fermez le sac et sortez-le aux poubelles.",
        "Collez un des points sur du ruban adhésif transparent et photographiez-le de près, pour qu'on puisse l'identifier.",
        "Cherchez le nid sans y toucher tout de suite. S'il contient un oiseau ou des œufs, la loi vous oblige généralement à attendre.",
      ],
      treatment: [
        "Tant que le nid reste là, d'autres acariens peuvent entrer. Si vous avez le droit d'enlever le nid et qu'il est facile à atteindre, vous pouvez probablement régler ça sans nous. Ceux qui restent dans la maison finissent par mourir de faim, selon l'[Université de Californie à Davis](https://bohart.ucdavis.edu/sites/g/files/dgvnsk4616/files/media/documents/note_57_biting_nest_mites.pdf).",
        "On ne s'occupe pas des oiseaux, pigeons compris. La [Ville de Montréal](https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages) rappelle qu'il est interdit de capturer, de relocaliser ou de tuer un animal sauvage. On peut identifier l'insecte ou l'acarien, écarter les [punaises de lit](pest/bed-bugs) et traiter une infestation de [rats](pest/rats) ou de [souris](pest/mice).",
        "Appelez au 514 582-4400 et dites-nous où vous voyez les points. On vous dira si une visite est utile, et l'inspection est gratuite. Tout produit utilisé à l'intérieur est homologué par Santé Canada et appliqué selon son étiquette, une fois les gens et les animaux sortis.",
      ],
      identification: [
        "Une piqûre ne suffit pas pour trancher. Cherchez d'où elle vient.",
        {
          table: {
            caption: "Acariens d'oiseaux, punaises de lit ou gale",
            head: ['Indice', "Acariens d'oiseaux", 'Punaises de lit', 'Gale'],
            rows: [
              ['Où ils vivent', "Nid d'oiseau ou de rongeur", 'Matelas, sommier, fentes près du lit', 'Dans la peau'],
              ['À quoi ils ressemblent', 'Un point qui marche', 'Un insecte brun et plat de 4 à 7 mm', "On ne les voit pas marcher dans la maison"],
              ['Sur la peau', 'Bosses rouges qui piquent', 'Bosses, parfois en ligne ou en groupe', 'Boutons et petits sillons de quelques millimètres'],
              ['Où sur le corps', "N'importe où", 'Souvent la peau découverte la nuit', 'Entre les doigts, aux poignets, aux aisselles, à la taille'],
              ['Qui appeler', 'Un exterminateur, si le nid est vide et que ça continue', 'Un exterminateur, et le propriétaire si vous louez', 'Un pharmacien, un médecin ou Info-Santé'],
            ],
          },
        },
        "L'acarien rouge des volailles pique les pigeons, les poules et plusieurs oiseaux sauvages la nuit, puis se cache dans le nid ou dans une fente. L'acarien des volailles du Nord passe presque toute sa vie sur l'oiseau. Les moineaux et les étourneaux qui nichent sur les maisons peuvent porter les deux. Celui du rat mesure de 1 à 1,5 mm. Des points rouges qui courent au soleil sur une fenêtre, sans aucune piqûre, sont plutôt des [acariens du trèfle](pest/clover-mites).",
      ],
      lifecycle: [
        { title: 'Dans le nid occupé', text: "Les acariens se nourrissent des parents et des petits. Leur nombre augmente beaucoup pendant ce temps." },
        { title: 'En une semaine', text: "C'est le temps qu'il faut, au plus court, à l'acarien rouge des volailles pour passer de l'œuf à l'adulte." },
        { title: 'Quand le nid se vide', text: "Ils partent à pied vers la chaleur et le gaz carbonique d'un autre hôte, donc vers les pièces où vous êtes." },
        { title: 'Sans oiseau ni rongeur', text: 'Ils piquent, mais ne se reproduisent pas. Certains tiennent des semaines ou des mois avant de mourir de faim.' },
      ],
      hidingPlaces: [
        'Sous un avant-toit ou une corniche',
        'Dans le coin des gouttières',
        'Dans le grenier',
        'Dans une jardinière suspendue au balcon',
        'Dans un nid de rats, au grenier ou dans un mur',
        'Le jour, dans les fentes autour du nid',
      ],
      health: [
        "Ces acariens ne vivent ni sur la peau ni dessous, et l'UC Davis écrit qu'ils ne transmettent pas de maladie. L'[Université de Guelph](https://www.uoguelph.ca/ahl/node/13572) est plus prudente et n'écarte pas cette possibilité. Les piqûres démangent, et certaines personnes y font une forte réaction allergique. Appelez alors Info-Santé au 811, ou le 911 si quelqu'un respire mal.",
        "La gale est causée par un autre acarien, qui creuse la peau humaine. Elle se soigne avec une crème ou une lotion, et une personne qui a des symptômes doit consulter. Pour la maison, le [ministère de la Santé](https://publications.msss.gouv.qc.ca/msss/fichiers/guide-garderie/chap7-gale_2026-12.pdf) demande de laver à l'eau chaude les vêtements, la literie et les serviettes dont la personne s'est servie dans les trois jours avant le traitement et pendant celui-ci, puis de les sécher au cycle le plus chaud pendant au moins 20 minutes. Ce qui ne se lave pas passe au moins trois jours dans un sac de plastique fermé. Le [CHU Sainte-Justine](https://www.chusj.org/getmedia/08471b5c-5d66-48d1-864c-b82f0f7a507e/depliant_F-4703_la-gale_FR.pdf.aspx?ext=.pdf) écrit qu'un insecticide n'est pas nécessaire sur les meubles ni dans les pièces, donc vous n'avez pas besoin d'un exterminateur.",
      ],
      prevention: [
        { title: "Bouchez l'accès une fois le nid parti", text: "Un grillage solide sur l'évent ou sous l'avant-toit empêche les oiseaux de revenir nicher au même endroit." },
        { title: 'Taillez les branches', text: "Ces acariens ne sautent pas et ne volent pas. Une branche qui touche au mur leur sert de passage." },
        { title: 'Ne nourrissez pas les pigeons', text: "C'est interdit à Montréal. Notre guide sur les [pigeons au balcon](guide/pigeons-on-balcony) explique quoi faire quand ils insistent." },
        { title: 'Après des rats, enlevez aussi le nid', text: "Les acariens du rat peuvent rester un problème jusqu'à deux mois après le départ des rats, selon l'[Université d'État de Washington](https://pestsense.cahnrs.wsu.edu/fact-sheet/tropical-rat-mites/)." },
      ],
      extraSections: [
        {
          heading: "Avez-vous le droit d'enlever le nid?",
          blocks: [
            "Au Canada, il est interdit d'enlever, d'endommager, de détruire ou de déranger le nid d'un oiseau migrateur quand il contient un oiseau vivant ou un œuf viable. La [règle fédérale](https://www.canada.ca/fr/environnement-changement-climatique/services/prevention-effets-nefastes-oiseaux-migrateurs/fiche-information-protection-nids-vertu-rom-2022.html) est en vigueur sous cette forme depuis le 30 juillet 2022 et vaut aussi sur votre balcon. Elle couvre par exemple le merle d'Amérique, la tourterelle triste et le roselin familier. L'étourneau, le moineau domestique et le pigeon biset, celui des balcons, ne sont pas sur la [liste fédérale](https://www.canada.ca/fr/environnement-changement-climatique/services/protection-legale-oiseaux-migrateurs/liste.html).",
            {
              list: [
                "Nid occupé d'un oiseau migrateur : attendez que les petits soient partis. Des permis existent, dans des situations limitées.",
                "Nid vide : pour la plupart des espèces, la règle fédérale permet de l'enlever.",
                "Nid d'une des 18 espèces de l'annexe 1, comme le grand héron ou le grand pic : il est protégé toute l'année, même vide. Il faut le signaler à Environnement et Changement climatique Canada, puis attendre de 12 à 36 mois, selon l'espèce, sans qu'un oiseau migrateur l'occupe.",
              ],
            },
            "Le Québec a aussi sa loi. L'article 26 de la Loi sur la conservation et la mise en valeur de la faune interdit de détruire le nid d'un animal sauvage, sans préciser que le nid doit être occupé. Il prévoit une exception quand vous ne pouvez pas empêcher l'animal d'endommager votre propriété. Avant d'enlever un nid, même vide, demandez au [ministère responsable de la faune](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/quoi-faire-presence-animaux-sauvages-propriete) si vous pouvez le faire, au 1 877 346-6763.",
            "Dans la zone qui comprend Montréal, le fédéral situe la [période de nidification](https://www.canada.ca/fr/environnement-changement-climatique/services/prevention-effets-nefastes-oiseaux-migrateurs/periodes-generales-nidification/periodes-nidification.html) de la mi-avril à la fin d'août.",
          ],
        },
        {
          heading: "Enlever un nid vide",
          blocks: [
            {
              steps: [
                "Une fois que vous savez que vous pouvez l'enlever, observez le nid de loin pour confirmer qu'aucun oiseau n'y revient.",
                "Mettez des gants. Glissez la main dans un sac de plastique, prenez le nid, puis retournez le sac autour de lui.",
                "Fermez bien le sac et jetez-le.",
                "Nettoyez la surface où le nid était posé, puis bouchez les fentes autour.",
              ],
            },
            "Un nid de souris demande plus de précautions. Lisez d'abord notre guide sur l'[hantavirus](guide/hantavirus). Si le nid est en hauteur, demandez de l'aide au propriétaire.",
          ],
        },
      ],
      faqs: [
        {
          question: "Les acariens d'oiseaux peuvent-ils vivre sur les humains?",
          answer: "Non. Ils piquent et repartent. Ils ne peuvent pas se reproduire avec du sang humain, et une douche enlève ceux qui sont sur la peau.",
        },
        {
          question: "Combien de temps restent-ils après l'enlèvement du nid?",
          answer: "Ça dépend de l'espèce. L'[Université d'État de l'Utah](https://extension.usu.edu/planthealth/ipm/notes_nuisance/bird-mites) parle d'un mois au plus sans hôte. L'Université de Guelph donne jusqu'à neuf mois sans repas pour l'acarien rouge des volailles. Passez l'aspirateur souvent, et appelez-nous si les piqûres continuent.",
        },
        {
          question: 'Puis-je enlever un nid avec des oisillons si je me fais piquer?',
          answer: "Non. La loi fédérale l'interdit sans permis pour un oiseau migrateur, et la loi québécoise protège aussi les nids. Jusqu'au départ des petits, gardez la fenêtre la plus proche fermée, scellez les fentes et lavez la literie à l'eau chaude.",
        },
        {
          question: 'Je me fais piquer et je ne trouve ni nid ni insecte. Que faire?',
          answer: "Notre guide sur les [piqûres d'insectes](guide/identify-bug-bites) passe les causes en revue. Si les marques continuent, voyez un médecin, car la cause n'est peut-être pas un insecte.",
        },
      ],
    },
    en: {
      title: 'Bird mites in the house: bites, bed bugs and nests',
      description: 'Bites, no bed bugs, and a bird nest near the window? How to recognize bird mites, what to wash, and when Canadian law lets you take the nest down.',
      heading: 'Bird mites in your home',
      summary: 'Bird mites live in a nest and bite people once the birds are gone. They do not settle on skin. To get rid of them you have to find the nest, check that you are allowed to remove it, then close the opening. A rat or mouse nest can cause the same problem.',
      imageCaption: 'A bird mite is no bigger than the period at the end of a sentence.',
      facts: [
        { label: 'Size', value: 'A period on a page' },
        { label: 'Colour', value: 'Pale or black, red after a meal' },
        { label: 'Lives in', value: 'A bird or rodent nest' },
        { label: 'On skin', value: 'Bites, but does not stay' },
      ],
      signs: [
        {
          title: 'Bites, but nothing in the mattress',
          text: 'You wake up itchy and find no bed bugs or black dots in the seams of the mattress or box spring.',
        },
        {
          title: 'Tiny specks that walk',
          text: 'On a wall, a windowsill or your arm. You can see them without a magnifier when they move.',
        },
        {
          title: 'A nest against the building',
          text: 'Look under the eaves, in the attic and in hanging planters. Droppings or dry grass on the ground can give it away.',
        },
        {
          title: 'It started suddenly',
          text: 'The chicks have just left, in spring or summer, or the rats in the building were just killed. The mites then go looking for another meal.',
        },
      ],
      actNow: [
        'Take a shower. Water is enough to remove the mites that are on you.',
        'Wash bedding and any clothes left on the floor in hot water, then run them through a hot dryer.',
        'Vacuum the carpet, the sofa and around the windows. Close the bag and take it out to the garbage.',
        'Stick one of the specks to clear tape and take a close photo so that it can be identified.',
        'Look for the nest, but do not touch it yet. If there is a bird or eggs in it, the law generally makes you wait.',
      ],
      treatment: [
        'As long as the nest is there, more mites can come in. If you are allowed to remove it and it is easy to reach, you can probably deal with this without us. The mites left in the house eventually starve, according to the [University of California, Davis](https://bohart.ucdavis.edu/sites/g/files/dgvnsk4616/files/media/documents/note_57_biting_nest_mites.pdf).',
        'We do not deal with birds, pigeons included. The [City of Montreal](https://montreal.ca/en/topics/birds-and-other-wild-animals) reminds residents that it is illegal to capture, relocate or kill wild animals. We can identify the insect or mite, rule out [bed bugs](pest/bed-bugs) and treat a [rat](pest/rats) or [mouse](pest/mice) infestation.',
        'Call 514 582-4400 and tell us where you see the specks. We will say whether a visit is useful, and the inspection is free. Any product used indoors is registered by Health Canada and applied according to its label, after people and pets have left.',
      ],
      identification: [
        'A bite is not enough to settle it. Look for where it came from.',
        {
          table: {
            caption: 'Bird mites, bed bugs or scabies',
            head: ['Clue', 'Bird mites', 'Bed bugs', 'Scabies'],
            rows: [
              ['Where they live', 'Bird or rodent nest', 'Mattress, box spring, cracks near the bed', 'In the skin'],
              ['What they look like', 'A speck that walks', 'A flat brown insect, 4 to 7 mm', 'You do not see them walking around the house'],
              ['On the skin', 'Itchy red bumps', 'Bumps, sometimes in a row or cluster', 'Bumps and thin wavy lines a few millimetres long'],
              ['Where on the body', 'Anywhere', 'Often skin left uncovered at night', 'Between fingers, wrists, armpits, waist'],
              ['Who to call', 'An exterminator, if the nest is empty and it goes on', 'An exterminator, and your landlord if you rent', 'A pharmacist, a doctor or Info-Santé'],
            ],
          },
        },
        'The poultry red mite bites pigeons, chickens and several wild birds at night, then hides in the nest or in a crack. The northern fowl mite spends most of its life on the bird. Sparrows and starlings that nest on houses can carry both. The tropical rat mite is 1 to 1.5 mm long. Red specks running on a sunny window, with no bites at all, are more likely [clover mites](pest/clover-mites).',
      ],
      lifecycle: [
        { title: 'While the nest is in use', text: 'The mites feed on the parents and chicks. Their numbers climb during this time.' },
        { title: 'In as little as a week', text: 'That is the shortest time a poultry red mite needs to go from egg to adult.' },
        { title: 'When the nest empties', text: 'They walk toward the heat and carbon dioxide of another host, which means the rooms you use most.' },
        { title: 'With no bird or rodent', text: 'They bite but cannot reproduce. Some last weeks or months before they starve.' },
      ],
      hidingPlaces: [
        'Under eaves or a ledge',
        'In the angles of gutters',
        'In the attic',
        'In a planter hanging on the balcony',
        'In a rat nest, in the attic or inside a wall',
        'By day, in cracks around the nest',
      ],
      health: [
        'These mites do not live on or under the skin, and UC Davis says they do not transmit disease. The [University of Guelph](https://www.uoguelph.ca/ahl/node/13572) is more cautious and does not rule it out. The bites itch, and some people have a strong allergic reaction to them. In that case call Info-Santé at 811, or 911 if someone has trouble breathing.',
        "Scabies is caused by a different mite, one that burrows into human skin. It is treated with a cream or lotion, and anyone with symptoms should see a health professional. At home, the [Quebec health ministry](https://publications.msss.gouv.qc.ca/msss/fichiers/guide-garderie/chap7-gale_2026-12.pdf) (PDF in French) asks you to wash the clothes, bedding and towels the person used in the three days before treatment and during it in hot water, then dry them on the hottest cycle for at least 20 minutes. Anything that cannot be washed spends at least three days in a closed plastic bag. [CHU Sainte-Justine](https://www.chusj.org/getmedia/571018eb-4e85-4301-adae-b4d59b790af6/depliant-F-4703_Scabies_Mai-2022_web.pdf.aspx?ext=.pdf), Montreal's children's hospital, says insecticide is not necessary on furniture or in the rooms, so you do not need an exterminator.",
      ],
      prevention: [
        { title: 'Close the way in once the nest is gone', text: 'Sturdy wire mesh over the vent or under the eaves keeps birds from nesting in the same spot again.' },
        { title: 'Trim branches', text: 'These mites cannot jump or fly. A branch that touches the wall gives them a path.' },
        { title: 'Do not feed pigeons', text: 'It is prohibited in Montreal. Our guide to [pigeons on the balcony](guide/pigeons-on-balcony) explains what to do when they keep coming.' },
        { title: 'After rats, remove the nest too', text: 'Rat mites can stay a problem for up to two months after the rats are gone, according to [Washington State University](https://pestsense.cahnrs.wsu.edu/fact-sheet/tropical-rat-mites/).' },
      ],
      extraSections: [
        {
          heading: 'Are you allowed to remove the nest?',
          blocks: [
            "In Canada it is illegal to remove, damage, destroy or disturb a migratory bird's nest when it contains a live bird or a viable egg. The [federal rule](https://www.canada.ca/en/environment-climate-change/services/avoiding-harm-migratory-birds/fact-sheet-nest-protection-under-mbr-2022.html) has read this way since July 30, 2022, and it applies on your balcony too. It covers the American robin, the mourning dove and the house finch, for example. Starlings, house sparrows and the common city pigeon are not on the [federal list](https://www.canada.ca/en/environment-climate-change/services/migratory-birds-legal-protection/list.html).",
            {
              list: [
                "A migratory bird's nest in use: wait until the young have left. Permits exist, in limited situations.",
                'Empty nest: for most species, the federal rule lets you take it down.',
                'Nest of one of the 18 species on Schedule 1, such as the great blue heron or the pileated woodpecker: it is protected all year, even empty. You have to report it to Environment and Climate Change Canada, then wait 12 to 36 months, depending on the species, with no migratory bird using it.',
              ],
            },
            "Quebec has its own law too. Section 26 of the Act respecting the conservation and development of wildlife forbids destroying a wild animal's nest, and it does not say the nest has to be in use. It makes an exception when you cannot keep the animal from damaging your property. Before you take down a nest, even an empty one, ask the [Quebec wildlife ministry](https://www.quebec.ca/en/agriculture-environnement-et-ressources-naturelles/biodiversite/wildlife/living-with-wildlife/wild-animals-on-your-property) whether you can, at 1 877 346-6763.",
            'For the zone that includes Montreal, the federal government puts the [nesting period](https://www.canada.ca/en/environment-climate-change/services/avoiding-harm-migratory-birds/general-nesting-periods/nesting-periods.html) from mid-April to late August.',
          ],
        },
        {
          heading: 'Taking down an empty nest',
          blocks: [
            {
              steps: [
                'Once you know you are allowed to remove it, watch the nest from a distance to confirm that no bird is coming back to it.',
                'Put on gloves. Slip your hand into a plastic bag, take hold of the nest, then turn the bag inside out around it.',
                'Close the bag tightly and throw it out.',
                'Clean the surface where the nest was sitting, then seal the cracks around it.',
              ],
            },
            'A mouse nest calls for more care. Read our guide to [hantavirus](guide/hantavirus) first. If the nest is high up, ask the landlord for help.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can bird mites live on humans?',
          answer: 'No. They bite and leave. They cannot reproduce on human blood, and a shower removes the ones on your skin.',
        },
        {
          question: 'How long do bird mites last after the nest is removed?',
          answer: 'It depends on the species. [Utah State University](https://extension.usu.edu/planthealth/ipm/notes_nuisance/bird-mites) says up to a month without a host. The University of Guelph gives up to nine months without a meal for the poultry red mite. Vacuum often, and call us if the bites continue.',
        },
        {
          question: 'Can I remove a nest with chicks in it if I am getting bitten?',
          answer: 'No. Federal law forbids it without a permit for a migratory bird, and Quebec law protects nests as well. Until the chicks leave, keep the nearest window closed, seal the cracks and wash bedding in hot water.',
        },
        {
          question: 'I have bites but cannot find a nest or a bug. What now?',
          answer: 'Our guide to [bug bites](guide/identify-bug-bites) goes through the causes. If the marks keep coming, see a doctor, because the cause may not be an insect.',
        },
      ],
    },
  },
};

export default birdMites;
