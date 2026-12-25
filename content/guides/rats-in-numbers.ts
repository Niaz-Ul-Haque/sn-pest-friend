import type { Guide } from '../types';

const ratsInNumbers: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'rats',
  dataset: {
    basedOn: 'https://donnees.montreal.ca/dataset/requete-311',
    period: '2022-01-01/2026-12-24',
    name: { fr: "Demandes au 311 pour des rats à l'extérieur à Montréal", en: '311 requests about outdoor rats in Montreal' },
    description: {
      fr: "Demandes au 311 pour des rats à l'extérieur à Montréal, par année de 2022 au 24 décembre 2026, puis par mois et par arrondissement de 2022 à 2025. Le tri et les totaux sont de nous, à partir des données ouvertes de la Ville.",
      en: "311 requests about outdoor rats in Montreal, by year from 2022 to December 24, 2026, then by month and by borough from 2022 to 2025. We sorted and counted them using the City's open data.",
    },
    variables: { fr: ['Demandes au 311'], en: ['311 requests'] },
  },
  related: ['guide/report-rats', 'guide/keep-rats-away', 'guide/rat-burrows', 'guide/get-rid-of-rats', 'pest/rats'],
  sources: [
    { label: 'Ville de Montréal, données ouvertes, Requêtes 311', url: 'https://donnees.montreal.ca/dataset/requete-311' },
    { label: 'Creative Commons, licence Attribution 4.0', url: 'https://creativecommons.org/licenses/by/4.0/deed.fr' },
    { label: 'The Canadian Press, rat complaints in Montreal, August 2025', url: 'https://globalnews.ca/news/11317813/rat-complaints-montreal-demand-action/' },
  ],
  text: {
    fr: {
      title: 'Rats à Montréal en chiffres, par mois et arrondissement',
      description: "On a compté 3 537 demandes au 311 pour des rats à l'extérieur, de 2022 à 2025. Voyez les années, les mois et les arrondissements, avec leurs limites.",
      cardText: "Les demandes au 311 par année, par mois et par arrondissement, et ce qu'elles ne disent pas.",
      heading: 'Rats à Montréal : combien de demandes au 311?',
      summary: "La Ville a enregistré 3 537 demandes au 311 pour des rats à l'extérieur de 2022 à 2025, dont 934 en 2025. Environ six sur dix arrivent de mai à septembre. Une demande est le signalement d'une personne. Elle ne dit pas combien de rats vivent à Montréal.",
      sections: [
        {
          heading: 'Les demandes par année',
          blocks: [
            {
              bars: {
                caption: "Demandes au 311 pour des rats à l'extérieur, par année",
                head: ['Année', 'Demandes'],
                rows: [
                  ['2022', 668],
                  ['2023', 899],
                  ['2024', 1036],
                  ['2025', 934],
                  ['2026, au 24 décembre', 812],
                ],
              },
            },
            "Le total a monté jusqu'en 2024, puis il a baissé en 2025. Une baisse ne prouve pas qu'il y a moins de rats. Si personne n'appelle pour ceux de votre ruelle, ils ne sont pas dans ces chiffres.",
          ],
        },
        {
          heading: "Ce qu'on a compté",
          blocks: [
            "Les données viennent du fichier [Requêtes 311](https://donnees.montreal.ca/dataset/requete-311) de la Ville de Montréal, publié sous licence [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr) et mis à jour chaque jour. On l'a lu le 25 décembre 2026, et la dernière inscription datait du 24. Le tri et les additions sont de nous.",
            {
              list: [
                "On prend la catégorie « Extermination à l'extérieur - Rats », et seulement les requêtes, quand quelqu'un demande à la Ville d'intervenir.",
                "On laisse de côté les demandes d'information, les plaintes et les commentaires. Avec eux, 2024 passe de 1 036 à 1 366.",
                'La vermine et les rongeurs dans un logement ont leur propre catégorie. Ils ne sont pas dans nos totaux.',
                "Une demande compte même si la Ville n'est pas intervenue. De 2022 à 2025, elle en a refusé 132.",
              ],
            },
            "En août 2025, [La Presse canadienne](https://globalnews.ca/news/11317813/rat-complaints-montreal-demand-action/) parlait de plus de 1 700 appels en 2024. Ce chiffre, fourni par la Ville après une demande d'accès à l'information, comprend aussi les plaintes, les commentaires et les demandes d'information. On n'arrive pas à ce total avec le fichier public, même en additionnant tous les types.",
          ],
        },
        {
          heading: 'Les mois les plus chargés',
          blocks: [
            {
              bars: {
                caption: 'Demandes par mois, de 2022 à 2025 additionnés',
                head: ['Mois', 'Demandes'],
                rows: [
                  ['Janvier', 104],
                  ['Février', 98],
                  ['Mars', 218],
                  ['Avril', 326],
                  ['Mai', 474],
                  ['Juin', 367],
                  ['Juillet', 424],
                  ['Août', 506],
                  ['Septembre', 394],
                  ['Octobre', 319],
                  ['Novembre', 199],
                  ['Décembre', 108],
                ],
              },
            },
            'De mai à septembre, on compte 61 % des demandes. De décembre à février, 9 %. La hausse commence en mars, avec plus du double de février.',
            "Août a le plus gros total des quatre années réunies, mais il ne mène pas chaque fois. Mai l'a dépassé en 2023, puis en 2025 par une seule demande, 141 contre 140. En 2026, juillet est en tête avec 112.",
          ],
        },
        {
          heading: 'Les demandes par arrondissement',
          blocks: [
            {
              bars: {
                caption: 'Demandes par arrondissement, de 2022 à 2025 additionnés',
                head: ['Arrondissement', 'Demandes'],
                rows: [
                  ['[Villeray, Saint-Michel et Parc-Extension](area/villeray)', 607],
                  ['[Ville-Marie](area/downtown)', 567],
                  ['[Le Plateau-Mont-Royal](area/plateau)', 372],
                  ['[Mercier et Hochelaga-Maisonneuve](area/mercier-hochelaga)', 300],
                  ['[Le Sud-Ouest](area/sud-ouest)', 281],
                  ['[Ahuntsic-Cartierville](area/ahuntsic)', 266],
                  ['[Rosemont et La Petite-Patrie](area/rosemont)', 240],
                  ['[Côte-des-Neiges et Notre-Dame-de-Grâce](area/cdn-ndg)', 180],
                  ['[Rivière-des-Prairies et Pointe-aux-Trembles](area/east-end)', 159],
                  ['[Saint-Léonard](area/saint-leonard)', 128],
                  ['[Montréal-Nord](area/montreal-nord)', 100],
                  ['Pierrefonds-Roxboro', 91],
                  ['[LaSalle](area/lasalle)', 77],
                  ['[Saint-Laurent](area/saint-laurent)', 43],
                  ['[Verdun](area/verdun)', 43],
                  ['[Anjou](area/anjou)', 34],
                  ['[Outremont](area/outremont)', 21],
                  ["L'Île-Bizard et Sainte-Geneviève", 10],
                ],
              },
            },
            "Ce graphique ne classe pas les endroits qui ont le plus de rats. Les arrondissements n'ont pas la même population, et chacun traite les demandes à sa façon. La Ville écrit elle-même que ces différences rendent la comparaison difficile.",
            "On a retiré [Lachine](area/lachine), parce que son compte nous paraît incomplet : 18 demandes en quatre ans, dont 16 en 2022. Selon la Ville, certaines demandes sont transférées dans un autre système. On ne sait pas si c'est ce qui se passe à Lachine.",
            'Laval, Longueuil, Westmount et les autres villes ne sont pas dans ce fichier.',
          ],
        },
        {
          heading: 'Quoi faire chez vous, et quand',
          blocks: [
            {
              table: {
                caption: 'Les demandes au 311 et les gestes à poser',
                head: ['Quand', 'Demandes', 'Quoi faire'],
                rows: [
                  ['Mars', 'Elles repartent à la hausse', "Vérifiez le clapet antiretour, la laine d'acier posée dans les trous et le bas des portes"],
                  ['Mai à septembre', 'Les mois les plus chargés', 'Cherchez un [terrier](guide/rat-burrows) dans la cour, et [appelez le 311](guide/report-rats) pour un rat dans la rue, la ruelle ou un parc'],
                  ['Septembre', 'Elles commencent à baisser', '[Faites le tour de la maison](guide/keep-rats-away) avec un crayon et bouchez les trous avant les premiers froids'],
                  ['Décembre à février', 'Les mois les plus tranquilles', "N'attendez pas le printemps pour un rat déjà en dedans. [Posez des trappes](guide/get-rid-of-rats)"],
                ],
              },
            },
            "Si vous louez, avisez votre propriétaire par écrit d'un rat dans le logement. On s'occupe des [rats](pest/rats) dans les maisons et les immeubles. L'[inspection est gratuite](quote), et le traitement commence à 120 $, taxes incluses.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Quelle est la population de rats à Montréal?',
          answer: "On n'a trouvé aucun décompte officiel. Le 311 compte des signalements, et on ne peut pas en tirer un nombre de rats. Si vous lisez un chiffre en millions, cherchez d'où il vient.",
        },
        {
          question: "Y a-t-il plus de rats à Montréal qu'avant?",
          answer: "Le fichier ne permet pas de le dire. Les demandes ont augmenté de 55 % entre 2022 et 2024, puis baissé de 10 % en 2025. On ne sait pas si ce sont les rats qui ont changé ou l'habitude d'appeler.",
        },
        {
          question: "Qu'est-ce qui arrive à une demande au 311?",
          answer: 'Des 3 537 demandes de 2022 à 2025, 3 376 sont marquées « Terminée ». Le fichier ne dit pas ce que la Ville a fait sur place. Gardez votre [numéro de demande](guide/report-rats) pour faire un suivi.',
        },
        {
          question: 'Puis-je citer ces chiffres?',
          answer: "Oui. La licence demande de créditer la Ville de Montréal, de mettre un lien vers la licence et d'indiquer les modifications. Ici, on a trié les demandes par type et fait les additions.",
        },
      ],
    },
    en: {
      title: 'Rats in Montreal in numbers, by month and borough',
      description: 'We counted 3,537 requests to 311 about outdoor rats in Montreal from 2022 to 2025. See the years, months and boroughs, and what the numbers leave out.',
      cardText: '311 requests by year, month and borough, and what they cannot tell you.',
      heading: 'Rats in Montreal: how many requests does 311 get?',
      summary: 'The City recorded 3,537 requests to 311 about outdoor rats from 2022 to 2025, including 934 in 2025. About six in ten come in between May and September. A request is one person reporting. It does not tell you how many rats live in Montreal.',
      sections: [
        {
          heading: 'Requests by year',
          blocks: [
            {
              bars: {
                caption: '311 requests about outdoor rats, by year',
                head: ['Year', 'Requests'],
                rows: [
                  ['2022', 668],
                  ['2023', 899],
                  ['2024', 1036],
                  ['2025', 934],
                  ['2026, to December 24', 812],
                ],
              },
            },
            'The total rose until 2024, then dropped in 2025. A drop does not prove there are fewer rats. If nobody calls about the ones in your alley, they are not in these numbers.',
          ],
        },
        {
          heading: 'What we counted',
          blocks: [
            "The data comes from the City of Montreal's [311 requests file](https://donnees.montreal.ca/dataset/requete-311), published under a [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/) licence and updated every day. We read it on December 25, 2026, and the last entry was from the 24th. The sorting and the totals are ours.",
            {
              list: [
                'We use the category for outdoor rats, "Extermination à l\'extérieur - Rats", and only the requests, where someone asks the City to do something.',
                'We leave out requests for information, complaints and comments. With them, 2024 goes from 1,036 to 1,366.',
                'Vermin and rodents inside a dwelling have their own category. They are not in our totals.',
                'A request counts even if the City took no action. From 2022 to 2025, it refused 132 of them.',
              ],
            },
            'In August 2025, [The Canadian Press](https://globalnews.ca/news/11317813/rat-complaints-montreal-demand-action/) reported more than 1,700 calls in 2024. That number, which the City gave in response to an access-to-information request, also covers complaints, comments and requests for information. We cannot reach that total with the public file, even when we add up every type.',
          ],
        },
        {
          heading: 'The busiest months',
          blocks: [
            {
              bars: {
                caption: 'Requests by month, 2022 to 2025 added together',
                head: ['Month', 'Requests'],
                rows: [
                  ['January', 104],
                  ['February', 98],
                  ['March', 218],
                  ['April', 326],
                  ['May', 474],
                  ['June', 367],
                  ['July', 424],
                  ['August', 506],
                  ['September', 394],
                  ['October', 319],
                  ['November', 199],
                  ['December', 108],
                ],
              },
            },
            'May to September brings in 61% of the requests. December to February brings in 9%. The climb starts in March, with more than twice as many as February.',
            'August has the biggest total over the four years, but it does not lead every time. May beat it in 2023, and again in 2025 by a single request, 141 to 140. In 2026, July is ahead with 112.',
          ],
        },
        {
          heading: 'Requests by borough',
          blocks: [
            {
              bars: {
                caption: 'Requests by borough, 2022 to 2025 added together',
                head: ['Borough', 'Requests'],
                rows: [
                  ['[Villeray, Saint-Michel and Parc-Extension](area/villeray)', 607],
                  ['[Ville-Marie](area/downtown)', 567],
                  ['[Le Plateau-Mont-Royal](area/plateau)', 372],
                  ['[Mercier and Hochelaga-Maisonneuve](area/mercier-hochelaga)', 300],
                  ['[Le Sud-Ouest](area/sud-ouest)', 281],
                  ['[Ahuntsic-Cartierville](area/ahuntsic)', 266],
                  ['[Rosemont and La Petite-Patrie](area/rosemont)', 240],
                  ['[Côte-des-Neiges and Notre-Dame-de-Grâce](area/cdn-ndg)', 180],
                  ['[Rivière-des-Prairies and Pointe-aux-Trembles](area/east-end)', 159],
                  ['[Saint-Léonard](area/saint-leonard)', 128],
                  ['[Montréal-Nord](area/montreal-nord)', 100],
                  ['Pierrefonds-Roxboro', 91],
                  ['[LaSalle](area/lasalle)', 77],
                  ['[Saint-Laurent](area/saint-laurent)', 43],
                  ['[Verdun](area/verdun)', 43],
                  ['[Anjou](area/anjou)', 34],
                  ['[Outremont](area/outremont)', 21],
                  ["L'Île-Bizard and Sainte-Geneviève", 10],
                ],
              },
            },
            'This chart does not rank the places with the most rats. Boroughs have different populations, and each one handles requests in its own way. The City itself writes that these differences make boroughs hard to compare.',
            'We took out [Lachine](area/lachine) because its count looks incomplete: 18 requests in four years, 16 of them in 2022. The City says some requests are moved to another system. We do not know if that is what happens in Lachine.',
            'Laval, Longueuil, Westmount and the other cities are not in this file.',
          ],
        },
        {
          heading: 'What to do at home, and when',
          blocks: [
            {
              table: {
                caption: '311 requests and what to do',
                head: ['When', 'Requests', 'What to do'],
                rows: [
                  ['March', 'They start to climb', 'Check the backwater valve, the steel wool in the holes you filled and the bottoms of doors'],
                  ['May to September', 'The busiest months', 'Look for a [burrow](guide/rat-burrows) in the yard, and [call 311](guide/report-rats) about a rat in the street, an alley or a park'],
                  ['September', 'They start to drop', '[Walk around the house](guide/keep-rats-away) with a pencil and seal the holes before the first cold nights'],
                  ['December to February', 'The quietest months', 'Do not wait for spring if a rat is already inside. [Set traps](guide/get-rid-of-rats)'],
                ],
              },
            },
            'If you rent, tell your landlord in writing about a rat in your home. We treat [rats](pest/rats) in houses and apartment buildings. The [inspection is free](quote), and treatment starts at $120, taxes included.',
          ],
        },
      ],
      faqs: [
        {
          question: 'What is the rat population of Montreal?',
          answer: 'We found no official count. 311 counts reports, and you cannot work out a number of rats from them. If you read a figure in the millions, look for where it came from.',
        },
        {
          question: 'Are there more rats in Montreal than before?',
          answer: 'The file cannot tell you. Requests went up 55% between 2022 and 2024, then down 10% in 2025. We do not know if the rats changed or if people became more used to calling.',
        },
        {
          question: 'What happens to a 311 request?',
          answer: 'Of the 3,537 requests from 2022 to 2025, 3,376 are marked "Terminée" (completed). The file does not say what the City did on site. Keep your [request number](guide/report-rats) so that you can follow up.',
        },
        {
          question: 'Can I quote these numbers?',
          answer: 'Yes. The licence asks you to credit the City of Montreal, link to the licence and say what was changed. Here, we sorted the requests by type and added them up.',
        },
      ],
    },
  },
};

export default ratsInNumbers;
