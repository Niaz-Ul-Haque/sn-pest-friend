import type { Guide } from '../types';

const getRidOfSilverfish: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'silverfish',
  related: ['pest/silverfish', 'pest/booklice', 'guide/diatomaceous-earth', 'guide/get-rid-of-clothes-moths', 'contact'],
  sources: [
    { label: 'Santé Canada, lépisme argenté et thermobie', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/lepisme-argente-et-thermobie.html' },
    { label: "Santé Canada, problèmes d'humidité et moisissure", url: 'https://www.canada.ca/fr/sante-canada/services/publications/vie-saine/prendre-charge-problemes-humidite-et-moisissure-votre-demeure.html' },
    { label: "Gouvernement du Québec, humidité dans l'habitation", url: 'https://www.quebec.ca/habitation-territoire/chauffage-consommation-energie/conseils-consommation-energie-maison/isolation-etancheite-ventilation/humidite' },
    { label: 'University of California, Silverfish and Firebrats', url: 'https://ipm.ucanr.edu/home-and-landscape/silverfish-and-firebrats/' },
    { label: 'Norwegian Institute of Public Health, Long-tailed silverfish', url: 'https://www.fhi.no/en/pe/skadedyrveilederen/other-insects/long-tailed-silverfish/' },
    { label: 'Virginia Tech, Silverfish (PDF)', url: 'https://accomack.ext.vt.edu/content/dam/pubs_ext_vt_edu/ENTO/ENTO-24/ENTO-537.pdf' },
  ],
  text: {
    fr: {
      title: "Comment se débarrasser des poissons d'argent",
      description: "Salle de bain, sous-sol, garde-robe pleine de papier : quoi faire dans chaque pièce, à quel taux d'humidité, et ce que les pièges ne peuvent pas régler.",
      cardText: "Pièce par pièce, avec les bons chiffres d'humidité et l'espèce qui supporte l'air sec.",
      heading: "Se débarrasser des poissons d'argent, pièce par pièce",
      summary: "Passez l'aspirateur souvent, ramenez l'humidité entre 30 et 50 % et sortez les boîtes de papier des pièces humides. Les pièges servent à trouver les insectes et ne suffisent pas à les éliminer. Si vous en voyez dans des pièces sèches, vous avez peut-être l'espèce grise, et le plan change.",
      sections: [
        {
          heading: "Commencez par mesurer l'humidité",
          blocks: [
            "Achetez un hygromètre et laissez-le une journée dans chaque pièce où vous voyez des insectes. Le poisson d'argent aime une humidité de 75 à 95 %. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/publications/vie-saine/prendre-charge-problemes-humidite-et-moisissure-votre-demeure.html) recommande de garder un logement entre 30 et 50 % et de partir un déshumidificateur au-delà.",
            "En été, ouvrir les fenêtres du sous-sol peut empirer les choses. Quand l'air dehors dépasse 70 % d'humidité, le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/chauffage-consommation-energie/conseils-consommation-energie-maison/isolation-etancheite-ventilation/humidite) conseille plutôt le déshumidificateur. En hiver, ouvrez deux fenêtres pendant deux ou trois minutes.",
            "L'air sec ne remplace pas le ménage. Santé Canada en fait la solution la plus efficace contre cet insecte, parce que l'aspirateur enlève les miettes et les œufs. Il faut aussi couper l'eau, puisqu'un poisson d'argent qui trouve de l'eau peut passer presque un an sans manger, selon [Virginia Tech](https://accomack.ext.vt.edu/content/dam/pubs_ext_vt_edu/ENTO/ENTO-24/ENTO-537.pdf).",
          ],
        },
        {
          heading: 'Quoi faire dans chaque pièce',
          blocks: [
            {
              table: {
                caption: 'Le travail à faire cette semaine',
                head: ['Pièce', 'Ce qui les attire', 'Quoi faire'],
                rows: [
                  ['Salle de bain', 'Vapeur, fuites, moisissure', "Ventilateur pendant et après la douche. Aspirez derrière la toilette et sous le lavabo, puis réparez ce qui coule"],
                  ['Sous-sol', 'Tuyaux qui suent, boîtes de carton', "Déshumidificateur. Isolez les tuyaux froids et remplacez les boîtes par des bacs à couvercle"],
                  ['Garde-robe ou rangement', 'Papier, livres, coton et lin, air immobile', "Videz tout, aspirez les tablettes et les coins, faites circuler l'air avec un ventilateur"],
                  ['Cuisine', 'Miettes, farine, nourriture sèche', "Aspirez derrière et sous les électros. Rangez les aliments secs dans des contenants fermés"],
                ],
              },
            },
            "On oublie souvent la garde-robe. Ils vivent autour des tablettes et derrière les plinthes, et une pile de vieux relevés ou de cahiers d'école leur donne à la fois un abri et un repas. Gardez ce que vous devez garder dans un bac fermé et recyclez le reste.",
            "Bouchez ensuite les trous autour des tuyaux. Ils s'en servent pour passer d'un étage ou d'un logement à l'autre.",
          ],
        },
        {
          heading: 'Ce que les pièges peuvent faire',
          blocks: [
            "Un piège collant à coquerelles, posé dans un coin ou le long d'un mur, vous dit où il y en a. Un petit pot de verre fait aussi l'affaire. La page sur les [poissons d'argent](pest/silverfish) explique comment le préparer. Mettez-en un par pièce, notez la date dessus et comptez après deux semaines.",
            "Commencez le ménage par la pièce où vous en attrapez le plus. La source peut quand même être ailleurs, parce que ces insectes se déplacent loin pour manger, précise l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/silverfish-and-firebrats/). Et même plein, un piège en prend seulement quelques-uns pendant que les œufs éclosent dans les fentes.",
          ],
        },
        {
          heading: "Si vous en voyez dans des pièces sèches",
          blocks: [
            "Une autre espèce, le poisson d'argent gris (Ctenolepisma longicaudatum), a été signalée à Montréal. Sur [iNaturalist](https://www.inaturalist.org/observations?place_id=27630&taxon_id=546132&quality_grade=research), où le public publie ses photos, une quinzaine d'observations faites dans l'île ont été confirmées par d'autres utilisateurs. C'est trop peu pour dire si elle est répandue ici. Elle supporte mieux l'air sec que l'espèce commune et se trouve même dans des pièces sans tuyau, selon l'[Institut norvégien de santé publique](https://www.fhi.no/en/pe/skadedyrveilederen/other-insects/long-tailed-silverfish/).",
            {
              table: {
                caption: "Poisson d'argent, poisson d'argent gris et thermobie",
                head: ['Insecte', 'Aspect', 'Où', 'Ce qui aide'],
                rows: [
                  ["Poisson d'argent", 'Argenté et brillant', 'Pièces humides', "Ménage et air sec"],
                  ["Poisson d'argent gris", 'Gris foncé, terne et poilu, filament du milieu long comme le corps', 'Salle de bain, cuisine, mais aussi des pièces sans plomberie. En Norvège, surtout des immeubles récents', "Appâts posés dans tout l'immeuble, avec le ménage"],
                  ['Thermobie', 'Tachetée de gris ou de brun', 'Fournaise, four, chauffe-eau', 'Ménage autour des appareils chauds'],
                ],
              },
            },
            "L'air sec nuit à la reproduction de l'espèce grise sans l'empêcher de vivre dans une pièce sèche. L'institut norvégien, qui a publié plusieurs études sur elle, juge aussi que les pièges collants ne suffisent pas. Il mise sur l'appât, appliqué dans l'immeuble au complet. Il faut donc en parler au propriétaire ou au syndicat de copropriété. Au Canada, le produit doit porter un numéro d'homologation.",
            "Elle voyage dans les boîtes de carton et les meubles. Un petit objet douteux peut passer une semaine au congélateur à -20 °C, dans un sac fermé. C'est ce que recommande l'[Institut canadien de conservation](https://www.canada.ca/fr/institut-conservation/services/publications-conservation-preservation/notes-institut-canadien-conservation/lutte-contre-insectes-exposition-froid.html) contre les insectes qui s'attaquent aux collections des musées, et il précise que le froid a bien marché contre les poissons d'argent.",
          ],
        },
        {
          heading: 'Combien de temps continuer',
          blocks: [
            {
              steps: [
                "La première fin de semaine, posez les pièges et l'hygromètre, réparez les fuites et videz la garde-robe.",
                "Les deux semaines suivantes, passez l'aspirateur le long des plinthes et gardez l'humidité sous 50 %.",
                "Après deux semaines, comptez ce qu'il y a dans les pièges et remplacez-les.",
                "Tenez au moins jusqu'à la sixième semaine. Les œufs prennent de 19 à 32 jours à éclore, et plus longtemps au froid.",
                "Comparez les deux derniers comptes. S'ils ne baissent pas dans une pièce sèche et propre, faites identifier l'insecte.",
              ],
            },
            "Pour ça, [envoyez-nous une photo](whatsapp) prise de près, avec les filaments bien visibles. Un insecte par mois dans le bain ne justifie pas un exterminateur. Si les pièges se remplissent dans plusieurs pièces, le traitement commence à 100 $ pour un logement, taxes incluses.",
          ],
        },
      ],
      faqs: [
        {
          question: "Les poissons d'argent font-ils des trous dans les vêtements?",
          answer: "Ils peuvent manger le coton, le lin, la soie et la rayonne, selon Virginia Tech, et ils cherchent l'amidon des tissus empesés. Des trous dans la laine viennent plus souvent d'une mite ou d'un anthrène. Notre guide sur les [mites de vêtements](guide/get-rid-of-clothes-moths) aide à les distinguer.",
        },
        {
          question: 'La terre de diatomées est-elle une bonne idée?',
          answer: "Le long des plinthes et derrière les électros, Santé Canada la compte parmi les options. Évitez de respirer la poussière et n'en mettez pas dans une salle de bain humide, parce qu'elle agit seulement au sec. Voyez le guide sur la [terre de diatomées](guide/diatomaceous-earth).",
        },
        {
          question: 'Dois-je jeter mes livres et mes boîtes?',
          answer: "Les livres, non. Époussetez-les, aspirez la tablette et remettez-les dans une pièce sèche. Les boîtes de carton restées au sous-sol peuvent aller au recyclage une fois vidées.",
        },
        {
          question: 'Le déshumidificateur va-t-il tous les tuer?',
          answer: "Probablement pas à lui seul. L'Université de Californie dit qu'il aide à les éloigner, parce qu'ils ont besoin de beaucoup d'humidité. Virginia Tech prévient que nettoyer et assécher les lieux ne suffira sans doute pas à éliminer une infestation. Il faut aussi boucher les trous, et parfois traiter.",
        },
      ],
    },
    en: {
      title: 'How to get rid of silverfish, room by room',
      description: 'Bathroom, basement, closet full of paper: what to do in each room, what humidity to aim for, and the grey species that a dehumidifier will not chase out.',
      cardText: 'Room by room, with humidity targets and the species that can live in dry air.',
      heading: 'Getting rid of silverfish, room by room',
      summary: 'Vacuum often, bring the humidity down to between 30% and 50%, and move boxes of paper out of damp rooms. Traps are for finding the insects and will not wipe them out. If you see them in dry rooms, you may have the grey species, which calls for a different plan.',
      sections: [
        {
          heading: 'Start by measuring the humidity',
          blocks: [
            'Buy a hygrometer and leave it for a day in each room where you see them. Silverfish like air at 75% to 95% humidity. [Health Canada](https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html) recommends keeping a home between 30% and 50%, and running a dehumidifier above that.',
            'In summer, opening the basement windows can make things worse. When the air outside is above 70% humidity, the [Quebec government](https://www.quebec.ca/en/housing-territory/heating-energy-consumption/reducing-energy-consumption-at-home/building-insulation-management/basement-moisture) suggests a dehumidifier instead. In winter, open two windows for two or three minutes.',
            'Dry air does not replace cleaning. Health Canada calls cleaning the most important part of controlling this insect, because the vacuum takes away crumbs and eggs. You also have to cut off the water, since a silverfish that finds water can go almost a year without food, according to [Virginia Tech](https://accomack.ext.vt.edu/content/dam/pubs_ext_vt_edu/ENTO/ENTO-24/ENTO-537.pdf).',
          ],
        },
        {
          heading: 'What to do in each room',
          blocks: [
            {
              table: {
                caption: "This week's work",
                head: ['Room', 'What draws them', 'What to do'],
                rows: [
                  ['Bathroom', 'Steam, leaks, mould', 'Run the fan during and after showers. Vacuum behind the toilet and under the sink, then fix whatever drips'],
                  ['Basement', 'Sweating pipes, cardboard boxes', 'Dehumidifier. Insulate the cold pipes and swap the boxes for bins with lids'],
                  ['Closet or storage room', 'Paper, books, cotton and linen, still air', 'Empty it, vacuum the shelves and corners, and move the air with a fan'],
                  ['Kitchen', 'Crumbs, flour, dry food', 'Vacuum behind and under the appliances. Keep dry food in closed containers'],
                ],
              },
            },
            'The closet often gets forgotten. Silverfish live around the shelves and behind the baseboards, and a pile of old statements or school notebooks gives them shelter and a meal. Put what you have to keep in a closed bin and recycle the rest.',
            'Then seal the gaps around pipes. Silverfish use them to get from one floor or one apartment to the next.',
          ],
        },
        {
          heading: 'What traps can do',
          blocks: [
            'A sticky cockroach trap in a corner or along a wall tells you where they are. A small glass jar works too, and the [silverfish](pest/silverfish) page explains how to set one up. Put one in each room, write the date on it and count after two weeks.',
            'Start cleaning in the room where you catch the most. The source may still be somewhere else, since these insects travel far to feed, as the [University of California](https://ipm.ucanr.edu/home-and-landscape/silverfish-and-firebrats/) points out. And even a full trap only takes a few while eggs keep hatching in the cracks.',
          ],
        },
        {
          heading: 'If you see them in dry rooms',
          blocks: [
            'Another species, the grey or long-tailed silverfish (Ctenolepisma longicaudatum), has been reported in Montreal. On [iNaturalist](https://www.inaturalist.org/observations?place_id=27630&taxon_id=546132&quality_grade=research), where the public posts photos, other users have confirmed about fifteen sightings on the island. That is too few to say how common it is here. It copes with dry air better than the common species and turns up even in rooms with no plumbing, according to the [Norwegian Institute of Public Health](https://www.fhi.no/en/pe/skadedyrveilederen/other-insects/long-tailed-silverfish/).',
            {
              table: {
                caption: 'Silverfish, grey silverfish and firebrat',
                head: ['Insect', 'Look', 'Where', 'What helps'],
                rows: [
                  ['Silverfish', 'Silver and shiny', 'Damp rooms', 'Cleaning and dry air'],
                  ['Grey silverfish', 'Dark grey, dull and hairy, middle tail filament as long as the body', 'Bathroom and kitchen, but also rooms with no plumbing. In Norway, mostly newer buildings', 'Bait placed through the whole building, along with cleaning'],
                  ['Firebrat', 'Mottled grey or brown', 'Furnace, oven, water heater', 'Cleaning around hot appliances'],
                ],
              },
            },
            'Dry air makes it harder for the grey species to reproduce, but it can still live in a dry room. The Norwegian institute, which has published several studies on it, also finds that glue traps are not enough. It relies on bait applied across the entire building. That makes it a matter for the landlord or the condo board. In Canada, the product must carry a registration number.',
            'It travels in cardboard boxes and furniture. A small suspect item can go in the freezer for a week at -20 °C, in a sealed bag. The [Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/controlling-insects-low-temperature.html) recommends this for the insects that attack museum collections, and says it has worked on silverfish.',
          ],
        },
        {
          heading: 'How long to keep going',
          blocks: [
            {
              steps: [
                'On the first weekend, set out the traps and the hygrometer, fix the leaks and empty the closet.',
                'For the next two weeks, vacuum along the baseboards and keep the humidity under 50%.',
                'After two weeks, count what is in the traps and replace them.',
                'Hold on until at least the sixth week. Eggs take 19 to 32 days to hatch, and longer in the cold.',
                'Compare the last two counts. If they are not dropping in a clean, dry room, get the insect identified.',
              ],
            },
            'For that, [send us a photo](whatsapp) taken up close, with the tail filaments in view. One insect a month in the bathtub does not call for an exterminator. If traps are filling up in several rooms, treatment starts at $100 for a home, taxes included.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do silverfish make holes in clothes?',
          answer: 'They can eat cotton, linen, silk and rayon, according to Virginia Tech, and they go after the starch in clothing. Holes in wool are more often the work of a moth or a carpet beetle. Our [clothes moth](guide/get-rid-of-clothes-moths) guide helps you tell them apart.',
        },
        {
          question: 'Is diatomaceous earth a good idea?',
          answer: 'Health Canada lists it as an option along baseboards and behind appliances. Avoid breathing the dust, and skip the damp bathroom, because it only works dry. See the [diatomaceous earth](guide/diatomaceous-earth) guide.',
        },
        {
          question: 'Do I have to throw out my books and boxes?',
          answer: 'Not the books. Dust them, vacuum the shelf and put them back in a dry room. Cardboard boxes that have been sitting in the basement can go in the recycling once they are empty.',
        },
        {
          question: 'Will a dehumidifier kill them all?',
          answer: 'Probably not by itself. The University of California says it helps discourage them, because they need a lot of moisture. Virginia Tech warns that cleaning up and drying out the place will probably not eliminate an infestation. You also have to seal the gaps, and sometimes treat.',
        },
      ],
    },
  },
};

export default getRidOfSilverfish;
