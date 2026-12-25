import type { Guide } from '../types';

const japaneseBeetles: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'japanese-beetles',
  related: ['guide/skunk-under-shed', 'guide/raccoons', 'guide/pest-calendar', 'pest/ground-beetles'],
  sources: [
    { label: "Réseau d'avertissements phytosanitaires, scarabée japonais dans les petits fruits (PDF)", url: 'https://www.agrireseau.net/documents/Document_113441.pdf' },
    { label: 'Gouvernement du Québec, scarabée japonais', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/scarabee-japonais' },
    { label: 'Santé Canada, vers blancs', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/vers-blancs.html' },
    { label: 'Protégez-Vous, vers blancs dans le gazon', url: 'https://www.protegez-vous.ca/habitation/vers-blancs-et-pelouse-que-faire' },
    { label: 'Ville de Montréal, utilisation des pesticides', url: 'https://montreal.ca/sujets/utilisation-des-pesticides' },
    { label: "Gouvernement de l'Ontario, scarabée japonais dans les pépinières et les pelouses", url: 'https://www.ontario.ca/fr/page/le-scarabee-japonais-dans-les-pepinieres-et-les-pelouses' },
  ],
  text: {
    fr: {
      title: 'Scarabée japonais et vers blancs : quoi faire à Montréal',
      description: 'Scarabées japonais sur vos plantes ou vers blancs sous la pelouse : un calendrier, le ramassage à la main, les nématodes et ce que Montréal interdit.',
      cardText: 'Quand ramasser les adultes, quand traiter la pelouse et pourquoi éviter les pièges.',
      heading: 'Scarabée japonais et vers blancs dans la pelouse',
      summary: "Ramassez les scarabées à la main, tôt le matin, en juillet et en août. Contre les larves, appliquez des nématodes entre la mi-août et le début de septembre, sur un sol mouillé. Oubliez les pièges près de vos plantes : ils attirent souvent plus de scarabées qu'ils n'en prennent.",
      sections: [
        {
          heading: "Reconnaître l'adulte et sa larve",
          blocks: [
            {
              table: {
                caption: 'Quatre coléoptères dont la larve est un ver blanc',
                head: ['Insecte', "L'adulte", 'Un indice'],
                rows: [
                  ['Scarabée japonais', 'Environ 1 cm, vert métallique, ailes cuivrées, touffes de poils blancs sur les côtés', "Il ne reste que les nervures des feuilles"],
                  ['Scarabée du rosier', 'De 10 à 12 mm, gris-brun', 'Mêmes dégâts, mais dès le début de juin'],
                  ['Hanneton européen', 'Environ 1,3 cm, brun pâle', "L'adulte ne touche pas aux plantes et finit souvent dans la piscine"],
                  ['Hanneton commun', "Jusqu'à 2,5 cm, brun-rouge luisant", 'Sa larve met trois ans à devenir adulte'],
                ],
              },
            },
            "Les larves se ressemblent toutes. Elles sont blanches, courbées en C, avec une tête brune et six pattes. Seul le dessin des épines au bout du corps les distingue, et il faut une loupe pour voir le V du scarabée japonais. Un petit ver blanc trouvé à l'intérieur vient d'ailleurs, et le guide sur les [petits vers dans la maison](guide/worms-in-house) aide à le nommer. Un coléoptère noir qui court au sous-sol est plutôt un [carabe](pest/ground-beetles).",
          ],
        },
        {
          heading: 'Le calendrier dans le sud du Québec',
          blocks: [
            {
              table: {
                caption: "Le cycle d'un an du scarabée japonais et le bon moment pour agir",
                head: ['Période', 'Ce qui se passe', 'Quoi faire'],
                rows: [
                  ['Fin avril à début juin', 'Les larves mangent les racines, puis se transforment dans le sol', 'Réparer le gazon. Le sol est souvent trop froid pour les nématodes'],
                  ['Mi-juin à début juillet', 'Les premiers adultes sortent', 'Poser un filet fin sur les petites plantes'],
                  ['Juillet et août', "Le pic des adultes, qui mangent et pondent dans l'herbe", 'Ramasser chaque matin'],
                  ['Mi-août à début septembre', 'De jeunes larves, près de la surface', 'Appliquer les nématodes'],
                  ['Mi-septembre à octobre', "Les larves mangent les racines et le gazon s'abîme", 'Replacer les mottes soulevées et arroser'],
                  ['Novembre à mi-avril', "Les larves s'enfoncent et passent l'hiver", 'Rien'],
                ],
              },
            },
            "Pour les autres insectes de la cour, voyez notre [calendrier mois par mois](guide/pest-calendar).",
          ],
        },
        {
          heading: 'Ramasser les adultes à la main',
          blocks: [
            {
              steps: [
                'Allez-y tôt le matin, pendant que les scarabées sont engourdis.',
                "Secouez la branche au-dessus d'un seau ou d'une toile.",
                "Plongez-les dans de l'eau savonneuse, comme le conseille Santé Canada. Un petit aspirateur à sac jetable fonctionne aussi.",
                "Recommencez tous les jours. Une feuille grignotée dégage une odeur qui en attire d'autres, donc les premiers ramassés comptent beaucoup.",
              ],
            },
            "Regardez derrière la tête avant de les noyer. Des [œufs blancs collés là](https://reseaupommier.irda.qc.ca/wp-content/uploads/2026/05/i22-les-scarabees.pdf) viennent d'une mouche, Istocheta aldrichi, signalée au Québec pour la première fois à Granby en 2009. Sa larve tue le scarabée, puis passe l'hiver dans son cadavre, dans le sol. [Protégez-Vous](https://www.protegez-vous.ca/habitation/comment-se-debarrasser-des-scarabees-japonais) conseille de ne pas éliminer un scarabée qui porte ces œufs.",
          ],
        },
        {
          heading: 'Les pièges peuvent empirer les dégâts',
          blocks: [
            "Les pièges jaune et vert contiennent une odeur de fleur et une phéromone. Québec les juge « complètement inefficaces », parce que les scarabées attirés se posent sur les plantes voisines sans se faire prendre. L'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef451) a mesuré la même chose et note que les plantes près du piège risquent plus de dommages que s'il n'y en avait aucun.",
            "Chez les producteurs de petits fruits, la question reste débattue et des essais sont en cours. Si vous avez déjà un piège, installez-le loin de vos plantes et videz-le au moins deux fois par semaine.",
          ],
        },
        {
          heading: 'Vers blancs : comptez avant de traiter',
          blocks: [
            "De la fin d'août à octobre, le gazon peut jaunir par plaques qui se soulèvent comme un tapis. Repliez un carré d'environ 30 cm sur 30 cm et comptez. Quelques larves, c'est normal. À partir de 8 à 10, Santé Canada considère que la pelouse risque d'être abîmée.",
            "Des trous faits la nuit sont un autre signe. Les [mouffettes](guide/skunk-under-shed) et les [ratons laveurs](guide/raccoons) retournent le gazon pour manger les larves. Replacez les mottes avant qu'elles sèchent, puis arrosez.",
            "Gardez l'herbe haute, de 8 à 10 cm, parce que les femelles pondent plus volontiers dans un gazon court. Évitez aussi d'arroser sans raison en juillet et en août. Les œufs ont besoin d'un sol humide pour éclore.",
          ],
        },
        {
          heading: 'Appliquer des nématodes',
          blocks: [
            "Ce sont des vers microscopiques qui tuent les larves dans le sol. Contre les vers blancs, l'espèce à chercher sur l'emballage est Heterorhabditis bacteriophora.",
            {
              steps: [
                "Attendez la période de la mi-août au début de septembre. Pour le hanneton européen, visez plutôt la première moitié d'août.",
                "Vérifiez la température du sol. L'Ontario donne 11 °C comme minimum, et l'[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/fact-sheets/heterorhabditis-bacteriophora-beneficial-hb-nematode) écrit que les nématodes donnent leurs meilleurs résultats au-dessus de 20 °C.",
                'Arrosez abondamment la pelouse.',
                'Appliquez le soir, tôt le matin ou par temps nuageux, parce que le soleil abîme les nématodes.',
                'Arrosez encore, puis gardez le sol humide pendant au moins 10 jours.',
              ],
            },
            "N'attendez pas un miracle. Québec mentionne une efficacité qui peut atteindre 90 %, mais un agronome interrogé par Protégez-Vous parle plutôt de 30 à 40 %.",
          ],
        },
        {
          heading: 'Ce que Montréal interdit, et qui appeler',
          blocks: [
            "La Ville interdit 33 ingrédients depuis 2022, et un résident qui les emploie risque une amende de 500 $ à 1 000 $. Le carbaryl, le malathion et l'imidaclopride en font partie, donc ne ressortez pas un vieux contenant du cabanon. La [Ville](https://montreal.ca/sujets/utilisation-des-pesticides) suggère de garder les biopesticides pour le dernier recours. Un insecticide domestique homologué reste permis aussi, s'il ne contient aucun des 33 ingrédients.",
            "Dans les deux cas, l'étiquette doit porter un numéro d'homologation et nommer les vers blancs ou le scarabée japonais. Le [règlement 21-041](https://montreal.ca/reglements-municipaux/recherche/61576d182f8ac90011ca58b5) interdit d'appliquer le produit s'il pleut, si le vent dépasse 10 km/h, s'il fait 25 °C ou plus, ou pendant un avertissement de smog.",
            "On ne traite ni les pelouses ni les jardins. Une jardinerie vend les nématodes et peut vous conseiller. Si vous engagez une entreprise d'entretien de pelouse, vérifiez qu'elle a le permis annuel de la Ville, qui publie la liste des titulaires.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que traiter ma pelouse va protéger mes rosiers?',
          answer: "Non. Les adultes volent facilement plus d'un kilomètre et arrivent de chez les voisins. Traitez la pelouse pour sauver la pelouse, et protégez les rosiers par le ramassage ou un filet.",
        },
        {
          question: 'Quelles plantes le scarabée japonais mange-t-il le moins?',
          answer: "L'[Université du Wisconsin](https://hort.extension.wisc.edu/articles/japanese-beetle/) nomme entre autres le thuya, le lilas, le buis, la clématite, le magnolia, l'if, le pin et l'épinette. Ses préférés sont les rosiers, la vigne, le tilleul, le framboisier et le bleuetier.",
        },
        {
          question: 'Mon tilleul est tout grignoté. Va-t-il mourir?',
          answer: "Un arbre bien établi s'en remet d'habitude et refait ses feuilles le printemps suivant. Arrosez-le pendant les périodes sèches. Si les dommages sont graves plusieurs années de suite, consultez un arboriculteur certifié.",
        },
        {
          question: "Dois-je signaler un scarabée japonais à Montréal?",
          answer: "Non, il est établi au Québec. L'[Agence canadienne d'inspection des aliments](https://inspection.canada.ca/fr/protection-vegetaux/phytoravageurs-plantes-envahissantes/insectes/scarabee-japonais) demande un signalement dans des provinces où il n'est pas établi, comme le Manitoba, la Saskatchewan et l'Alberta.",
        },
      ],
    },
    en: {
      title: 'Japanese beetles and white grubs: what to do in Montreal',
      description: 'Japanese beetles on your plants or white grubs under the lawn: a southern Quebec calendar, hand picking, nematodes and what Montreal does not allow.',
      cardText: 'When to pick off the adults, when to treat the lawn and why to skip the traps.',
      heading: 'Japanese beetles and white grubs in the lawn',
      summary: 'Pick the beetles off by hand, early in the morning, in July and August. For the grubs, apply nematodes between mid-August and early September, on wet soil. Skip the traps near your plants, because they often attract more beetles than they catch.',
      sections: [
        {
          heading: 'Recognize the adult and its grub',
          blocks: [
            {
              table: {
                caption: 'Four beetles whose larva is a white grub',
                head: ['Insect', 'The adult', 'A clue'],
                rows: [
                  ['Japanese beetle', 'About 1 cm, metallic green, coppery wings, tufts of white hair on the sides', 'Only the veins of the leaves are left'],
                  ['Rose chafer', '10 to 12 mm, greyish brown', 'Same damage, but from early June'],
                  ['European chafer', 'About 1.3 cm, light brown', 'The adult leaves plants alone and often ends up in the pool'],
                  ['June beetle', 'Up to 2.5 cm, shiny reddish brown', 'Its grub takes three years to become an adult'],
                ],
              },
            },
            'The grubs all look alike. They are white and curled in a C, with a brown head and six legs. Only the pattern of spines at the tail end tells them apart, and you need a magnifying glass to see the V of a Japanese beetle grub. A small white worm found indoors comes from somewhere else, and our guide to [small worms in the house](guide/worms-in-house) helps you name it. A black beetle running across the basement is more likely a [ground beetle](pest/ground-beetles).',
          ],
        },
        {
          heading: 'The calendar in southern Quebec',
          blocks: [
            {
              table: {
                caption: 'The one-year cycle of the Japanese beetle and when to act',
                head: ['Period', 'What happens', 'What to do'],
                rows: [
                  ['Late April to early June', 'Grubs eat roots, then change into adults in the soil', 'Repair the grass. The soil is often too cold for nematodes'],
                  ['Mid-June to early July', 'The first adults come out', 'Put fine netting over small plants'],
                  ['July and August', 'Adults peak. They feed, and lay eggs in the grass', 'Pick them off every morning'],
                  ['Mid-August to early September', 'Young grubs near the surface', 'Apply nematodes'],
                  ['Mid-September to October', 'Grubs eat the roots and the lawn gets damaged', 'Put lifted sod back and water it'],
                  ['November to mid-April', 'Grubs move deeper and spend the winter', 'Nothing'],
                ],
              },
            },
            'For other insects in the yard, see our [month by month calendar](guide/pest-calendar).',
          ],
        },
        {
          heading: 'Pick off the adults by hand',
          blocks: [
            {
              steps: [
                'Go out early in the morning, while the beetles are sluggish.',
                'Shake the branch over a bucket or a cloth.',
                'Drop them in soapy water, as Health Canada suggests. A small vacuum with a disposable bag works too.',
                'Do it again every day. A chewed leaf gives off an odour that draws others, so the first ones you remove count for a lot.',
              ],
            },
            'Look behind the head before you drown them. [White eggs stuck there](https://reseaupommier.irda.qc.ca/wp-content/uploads/2026/05/i22-les-scarabees.pdf) come from a fly, Istocheta aldrichi, first recorded in Quebec in Granby in 2009. Its larva kills the beetle, then spends the winter in the dead body in the soil. [Protégez-Vous](https://www.protegez-vous.ca/habitation/comment-se-debarrasser-des-scarabees-japonais) advises against getting rid of a beetle that carries these eggs.',
          ],
        },
        {
          heading: 'Traps can make the damage worse',
          blocks: [
            'The yellow and green traps hold a floral scent and a pheromone. The Quebec government calls them completely ineffective, because the beetles they attract land on nearby plants without getting caught. The [University of Kentucky](https://entomology.mgcafe.uky.edu/ef451) measured the same thing and says plants near a trap are likely to suffer more damage than with no trap at all.',
            "Among berry growers the question is still debated, and trials are under way. If you already have a trap, put it far from your plants and empty it at least twice a week.",
          ],
        },
        {
          heading: 'White grubs: count before you treat',
          blocks: [
            'From late August to October, the grass may turn yellow in patches that lift like a rug. Fold back a square of about 30 cm by 30 cm and count. A few grubs are normal. From 8 to 10, Health Canada says they can damage the lawn.',
            'Holes dug overnight are another sign. [Skunks](guide/skunk-under-shed) and [raccoons](guide/raccoons) flip the grass over to eat the grubs. Put the pieces back before they dry out, then water them.',
            'Keep the grass tall, 8 to 10 cm, because females prefer to lay eggs in a short lawn. Avoid watering for no reason in July and August as well. The eggs need moist soil to hatch.',
          ],
        },
        {
          heading: 'Apply nematodes',
          blocks: [
            'These are microscopic worms that kill grubs in the soil. For white grubs, the species to look for on the package is Heterorhabditis bacteriophora.',
            {
              steps: [
                'Wait until mid-August to early September. For European chafers, aim for the first half of August instead.',
                'Check the soil temperature. Ontario gives 11 °C as the minimum, and [Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/fact-sheets/heterorhabditis-bacteriophora-beneficial-hb-nematode) says nematodes do best above 20 °C.',
                'Water the lawn heavily.',
                'Apply in the evening, early in the morning or on a cloudy day, because sunlight harms nematodes.',
                'Water again, then keep the soil moist for at least 10 days.',
              ],
            },
            'Do not expect a miracle. The Quebec government mentions results of up to 90%, but an agronomist interviewed by [Protégez-Vous](https://www.protegez-vous.ca/habitation/vers-blancs-et-pelouse-que-faire) puts it at 30 to 40%.',
          ],
        },
        {
          heading: 'What Montreal bans, and who to call',
          blocks: [
            'The City has banned 33 ingredients since 2022, and a resident who uses them risks a fine of $500 to $1,000. Carbaryl, malathion and imidacloprid are on the list, so do not use up an old container from the shed. The [City](https://montreal.ca/en/topics/using-pesticides) suggests keeping biopesticides as a last resort. A registered domestic insecticide is also allowed if it contains none of the 33 ingredients.',
            'In both cases, the label must carry a registration number and name white grubs or Japanese beetles. [By-law 21-041](https://montreal.ca/reglements-municipaux/recherche/61576d182f8ac90011ca58b5) (in French) does not allow you to apply the product in the rain, in wind over 10 km/h, at 25 °C or warmer, or during a smog warning.',
            'We do not treat lawns or gardens. A garden centre sells nematodes and can advise you. If you hire a lawn care company, check that it has the annual City permit. The City publishes the list of permit holders.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Will treating my lawn protect my roses?',
          answer: 'No. Adults easily fly more than a kilometre and will come over from the neighbours. Treat the lawn to save the lawn, and protect the roses by hand picking or with a net.',
        },
        {
          question: 'Which plants do Japanese beetles eat the least?',
          answer: 'The [University of Wisconsin](https://hort.extension.wisc.edu/articles/japanese-beetle/) lists arborvitae, lilac, boxwood, clematis, magnolia, yew, pine and spruce, among others. Their favourites are roses, grapevines, linden, raspberries and blueberries.',
        },
        {
          question: 'My linden is chewed to lace. Will it die?',
          answer: 'A well-established tree usually recovers and leafs out normally the next spring. Water it during dry spells. If the damage is severe several years in a row, talk to a certified arborist.',
        },
        {
          question: 'Do I have to report a Japanese beetle in Montreal?',
          answer: 'No, it is established in Quebec. The [Canadian Food Inspection Agency](https://inspection.canada.ca/en/plant-health/invasive-pests-and-plants/insects/japanese-beetle) asks for reports in provinces where it is not established, such as Manitoba, Saskatchewan and Alberta.',
        },
      ],
    },
  },
};

export default japaneseBeetles;
