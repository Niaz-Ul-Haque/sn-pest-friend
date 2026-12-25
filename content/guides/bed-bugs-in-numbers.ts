import type { Guide } from '../types';

const bedBugsInNumbers: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'bed-bugs',
  dataset: {
    basedOn: 'https://donnees.montreal.ca/dataset/declarations-exterminations-punaises-de-lit',
    period: '2011-07-05/2026-10-22',
    name: { fr: "Déclarations d'exterminations de punaises de lit à Montréal", en: 'Bed bug extermination declarations in Montreal' },
    description: {
      fr: "Déclarations d'exterminations de punaises de lit à Montréal, par année, du 5 juillet 2011 au 22 octobre 2026, avec les logements traités en 2017 et en 2025. Les totaux sont de nous, à partir des données ouvertes de la Ville. La Ville ne valide pas ces données.",
      en: "Bed bug extermination declarations in Montreal, by year from July 5, 2011 to October 22, 2026, with the homes treated in 2017 and 2025. We added up the totals from the City's open data. The City does not check this data.",
    },
    variables: { fr: ['Déclarations', 'Logements traités'], en: ['Declarations', 'Homes treated'] },
  },
  related: ['pest/bed-bugs', 'guide/get-rid-of-bed-bugs', 'guide/moving-day', 'guide/pests-from-neighbours', 'guide/choose-exterminator'],
  sources: [
    { label: "Ville de Montréal, données ouvertes, déclarations d'exterminations de punaises de lit", url: 'https://donnees.montreal.ca/dataset/declarations-exterminations-punaises-de-lit' },
    { label: 'Ville de Montréal, déclarer une extermination de punaises de lit', url: 'https://montreal.ca/demarches/declarer-une-intervention-dextermination-de-punaises-de-lit' },
    { label: 'Santé publique de Montréal, les punaises de lit, état de situation (2019)', url: 'https://ciusss-centresudmtl.gouv.qc.ca/sites/ciussscsmtl/files/media/document/CP_PunaisesLit_2019_EtatSituationMTL.pdf' },
    { label: 'Ville de Montréal, comment se débarrasser des punaises de lit', url: 'https://montreal.ca/articles/comment-se-debarrasser-des-punaises-de-lit-98709' },
  ],
  text: {
    fr: {
      title: 'Punaises de lit à Montréal en chiffres, de 2012 à 2026',
      description: "Le nombre de déclarations faites à la Ville chaque année, ce qu'on peut conclure de la baisse depuis 2024 et pourquoi on ne classe pas les quartiers.",
      cardText: 'Les déclarations faites à la Ville, année par année, et ce que la baisse récente permet de conclure.',
      heading: 'Les punaises de lit à Montréal en chiffres',
      summary: "Les exterminateurs ont fait 492 déclarations de punaises de lit à la Ville en 2025, contre 3 544 en 2023 et 5 638 en 2013. La Ville ne valide pas ces données et les dit peu fiables. La baisse peut venir d'un manque de déclarations.",
      sections: [
        {
          heading: 'Les déclarations, année par année',
          blocks: [
            "Les exterminateurs doivent déclarer à la Ville leur travail contre les punaises de lit, et la Ville publie ces déclarations dans ses [données ouvertes](https://donnees.montreal.ca/dataset/declarations-exterminations-punaises-de-lit). On a téléchargé le fichier au complet le 25 décembre 2026 et compté ses 52 835 déclarations.",
            "La Ville prévient que ces données « ont un faible degré de fiabilité », parce que les exterminateurs les entrent à la main et qu'elle ne les valide pas. Le fichier couvre les immeubles d'habitation des 19 arrondissements. Il ne donne pas l'adresse, car chaque déclaration est déplacée à une intersection de la rue.",
            {
              bars: {
                caption: 'Déclarations par année à Montréal, entrées par les exterminateurs et non validées par la Ville',
                head: ['Année', 'Déclarations'],
                rows: [
                  ['2012', 2751],
                  ['2013', 5638],
                  ['2014', 5057],
                  ['2015', 5269],
                  ['2016', 4434],
                  ['2017', 4455],
                  ['2018', 3885],
                  ['2019', 3604],
                  ['2020', 2667],
                  ['2021', 3565],
                  ['2022', 3976],
                  ['2023', 3544],
                  ['2024', 1280],
                  ['2025', 492],
                ],
              },
            },
            "Le graphique s'arrête aux années complètes. Le fichier commence le 5 juillet 2011 et contient 1 747 déclarations pour cette année-là. Pour 2026, il en compte 471 jusqu'au 22 octobre, contre 449 à la même date en 2025. Les données viennent de la Ville de Montréal, sous [licence CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr), et on a fait les totaux par année nous-mêmes.",
          ],
        },
        {
          heading: 'Ce que la baisse de 2024 permet de conclure',
          blocks: [
            "Les déclarations ont chuté de 64 % entre 2023 et 2024. Le fichier ne dit pas pourquoi. Il y a peut-être eu moins d'infestations, ou moins d'exterminateurs qui déclarent leur travail, et ces données ne permettent pas de trancher.",
            "Le contenu des déclarations a changé aussi. De 2012 à 2019, 6 % d'entre elles n'indiquaient aucun traitement, seulement une date d'inspection. De 2020 à 2023, c'était 59 %. Un total annuel mélange donc des inspections et des traitements, dans des proportions qui varient beaucoup.",
            'En 2019, la santé publique de Montréal écrivait déjà que les infestations sont « largement sous déclarées aux autorités municipales » ([état de situation, PDF](https://ciusss-centresudmtl.gouv.qc.ca/sites/ciussscsmtl/files/media/document/CP_PunaisesLit_2019_EtatSituationMTL.pdf)).',
          ],
        },
        {
          heading: 'Pourquoi on ne classe pas les quartiers',
          blocks: [
            "Un quartier qui a deux fois plus de logements aura plus de déclarations, même si ses logements ne sont pas plus touchés. La Ville recommande de lire les chiffres « selon le nombre de logements dans le quartier de référence ou dans l'arrondissement ».",
            "Une seule entrée peut aussi fausser le portrait d'un quartier. La Ville signale une déclaration de 2013 qui indique 901 logements, probablement une faute de frappe. En 2025, un seul quartier compte 470 des 1 045 logements traités dans toute la ville, pour 32 déclarations. C'est peut-être une ou deux grandes tours, ou une autre erreur.",
          ],
        },
        {
          heading: 'Combien de ménages en ont eu',
          blocks: [
            "Une enquête auprès des ménages répond mieux à cette question. La plus récente qu'on a trouvée porte sur 2017 et vient de la santé publique de Montréal.",
            {
              table: {
                caption: "Ménages de l'île de Montréal qui ont dit avoir eu des punaises de lit en 2017",
                head: ['Groupe', 'Part des ménages'],
                rows: [
                  ["Toute l'île", '2,8 %, soit environ 24 000 ménages'],
                  ['Locataires', '4,0 %'],
                  ['Propriétaires', '0,7 %'],
                  ['Immeubles de 12 logements et plus', '6,3 %'],
                  ['Immeubles de 5 logements et moins', '1,9 %'],
                ],
              },
            },
            "La même année, les déclarations faites à la Ville totalisaient 8 873 logements traités, et un immeuble déclaré deux fois y compte deux fois. Les deux chiffres se comparent mal, car l'enquête couvre toute l'île et le fichier seulement la ville. L'écart va quand même dans le sens de la sous-déclaration dont parle la santé publique.",
          ],
        },
        {
          heading: 'Qui déclare quoi',
          blocks: [
            "L'exterminateur doit déclarer chaque intervention [dans un délai de 5 jours](https://montreal.ca/demarches/declarer-une-intervention-dextermination-de-punaises-de-lit), selon le Règlement sur la salubrité, l'entretien et la sécurité des logements. Le fichier contient la date de l'inspection, le nombre d'exterminations et les dates de début et de fin. Demandez à votre exterminateur s'il a fait la déclaration.",
            "Si vous êtes locataire, votre rôle est d'aviser votre propriétaire tout de suite. S'il ne fait rien, la Ville demande d'[appeler le 311](https://montreal.ca/articles/comment-se-debarrasser-des-punaises-de-lit-98709). Notre guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) explique la suite.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Existe-t-il une carte ou un registre des logements infestés à Montréal?',
          answer: "Pas par adresse. La page des [données ouvertes](https://donnees.montreal.ca/dataset/declarations-exterminations-punaises-de-lit) mène à une visualisation et à un fichier avec des coordonnées, mais chaque point est déplacé à une intersection. On ne peut donc pas savoir de quel immeuble il s'agit. Avant de signer un bail, posez la question au propriétaire et [inspectez le logement](guide/moving-day).",
        },
        {
          question: "Y a-t-il une période de l'année plus chargée?",
          answer: "Septembre et octobre, mais l'écart est petit. De 2012 à 2025, ces deux mois regroupent 20 % des déclarations, alors que deux mois moyens en compteraient 17 %. Mai est le mois le plus calme. Le fichier n'explique pas pourquoi, et la date est celle de la déclaration, qui peut venir bien après la première punaise.",
        },
        {
          question: "Y a-t-il plus de punaises de lit à Montréal qu'avant?",
          answer: "Ces données ne permettent pas de le dire. Selon la santé publique, la part des ménages touchés est restée entre 2 et 3 % de 2010 à 2017. On n'a pas trouvé d'enquête plus récente.",
        },
        {
          question: 'Il y a une déclaration près de chez moi. Quoi faire?',
          answer: "Regardez les coutures du matelas, le sommier et l'arrière de la tête de lit. Une déclaration sur votre rue ne veut pas dire que votre immeuble est touché. Si vous trouvez un insecte ou des points noirs, [envoyez-nous une photo](whatsapp) et on vous dira ce que c'est. Si c'est l'appartement d'à côté qui est infesté, lisez notre guide sur les [parasites chez le voisin](guide/pests-from-neighbours).",
        },
      ],
    },
    en: {
      title: 'Bed bugs in Montreal in numbers, 2012 to 2026',
      description: 'How many bed bug declarations exterminators file with the City each year, what the drop since 2024 can tell you, and why we do not rank neighbourhoods.',
      cardText: 'Declarations filed with the City, year by year, and what the recent drop can tell you.',
      heading: 'Bed bugs in Montreal in numbers',
      summary: 'Exterminators filed 492 bed bug declarations with the City in 2025, down from 3,544 in 2023 and 5,638 in 2013. The City does not check this data and calls it unreliable. The drop may come from fewer forms being filed.',
      sections: [
        {
          heading: 'Declarations, year by year',
          blocks: [
            'Exterminators have to declare their bed bug work to the City, and the City publishes the declarations as [open data](https://donnees.montreal.ca/dataset/declarations-exterminations-punaises-de-lit) (in French). We downloaded the full file on December 25, 2026 and counted its 52,835 declarations.',
            'The City warns that this data has a low degree of reliability, because exterminators enter it by hand and the City does not validate it. The file covers residential buildings in the 19 boroughs. It does not give the address, since each declaration is moved to an intersection on the street.',
            {
              bars: {
                caption: 'Declarations per year in Montreal, entered by exterminators and not validated by the City',
                head: ['Year', 'Declarations'],
                rows: [
                  ['2012', 2751],
                  ['2013', 5638],
                  ['2014', 5057],
                  ['2015', 5269],
                  ['2016', 4434],
                  ['2017', 4455],
                  ['2018', 3885],
                  ['2019', 3604],
                  ['2020', 2667],
                  ['2021', 3565],
                  ['2022', 3976],
                  ['2023', 3544],
                  ['2024', 1280],
                  ['2025', 492],
                ],
              },
            },
            'The chart only covers full years. The file starts on July 5, 2011 and has 1,747 declarations for that year. For 2026 it has 471 up to October 22, compared with 449 by the same date in 2025. The data comes from the City of Montreal under a [CC BY 4.0 licence](https://creativecommons.org/licenses/by/4.0/), and we added up the yearly totals ourselves.',
          ],
        },
        {
          heading: 'What the 2024 drop can tell you',
          blocks: [
            'Declarations fell 64% from 2023 to 2024. The file does not say why. There may have been fewer infestations, or fewer exterminators filing, and this data cannot settle it.',
            'What people declare has changed too. From 2012 to 2019, 6% of declarations listed no treatment, only an inspection date. From 2020 to 2023, it was 59%. A yearly total therefore mixes inspections and treatments, and the mix shifts a lot from year to year.',
            'Back in 2019, Montreal public health wrote that infestations are largely under-reported to the City ([status report, PDF in French](https://ciusss-centresudmtl.gouv.qc.ca/sites/ciussscsmtl/files/media/document/CP_PunaisesLit_2019_EtatSituationMTL.pdf)).',
          ],
        },
        {
          heading: 'Why we do not rank neighbourhoods',
          blocks: [
            'A neighbourhood with twice as many homes will have more declarations, even if its homes are no more infested. The City recommends reading the counts against the number of homes in the neighbourhood or borough.',
            'A single entry can also distort the picture. The City points to one 2013 declaration that lists 901 homes, probably a typo. In 2025, one neighbourhood accounts for 470 of the 1,045 homes treated in the whole city, from 32 declarations. That could be a large tower or two, or another mistake.',
          ],
        },
        {
          heading: 'How many households had them',
          blocks: [
            'A household survey answers that question better. The latest one we found covers 2017 and comes from Montreal public health.',
            {
              table: {
                caption: 'Households on the island of Montreal that said they had bed bugs in 2017',
                head: ['Group', 'Share of households'],
                rows: [
                  ['Whole island', '2.8%, or about 24,000 households'],
                  ['Tenants', '4.0%'],
                  ['Homeowners', '0.7%'],
                  ['Buildings with 12 units or more', '6.3%'],
                  ['Buildings with 5 units or fewer', '1.9%'],
                ],
              },
            },
            'That same year, the declarations filed with the City added up to 8,873 treated homes, and a building declared twice counts twice. The two figures are hard to compare, since the survey covers the whole island and the file only covers the city. The gap still points the same way as the under-reporting public health describes.',
          ],
        },
        {
          heading: 'Who has to declare what',
          blocks: [
            'The exterminator has to declare each job [within 5 days](https://montreal.ca/en/declare-bedbug-extermination-work), under the by-law on the sanitation, maintenance and safety of dwellings. The file holds the inspection date, the number of exterminations, and the start and end dates. Ask your exterminator whether the declaration was filed.',
            'If you rent, your part is to tell your landlord right away. If the landlord does nothing, the City says to [call 311](https://montreal.ca/en/articles/how-to-get-rid-bed-bugs-98709). Our guide on [who pays the exterminator](guide/who-pays-exterminator) covers what comes next.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Is there a map or registry of bed bug infestations in Montreal?',
          answer: 'Not by address. The [open data page](https://donnees.montreal.ca/dataset/declarations-exterminations-punaises-de-lit) (in French) leads to a visualization and a file with coordinates, but every point is moved to an intersection, so you cannot tell which building it was. Before you sign a lease, ask the landlord and [check the apartment](guide/moving-day) yourself.',
        },
        {
          question: 'Is there a busier time of year?',
          answer: 'September and October, but not by much. From 2012 to 2025, those two months make up 20% of all declarations, when two average months would make up 17%. May is the quietest month. The file does not explain why, and the date is when the form was filed, which can be well after someone saw the first bug.',
        },
        {
          question: 'Are there more bed bugs in Montreal than before?',
          answer: 'This data cannot tell you. According to public health, the share of affected households stayed between 2 and 3% from 2010 to 2017. We did not find a more recent survey.',
        },
        {
          question: 'There is a declaration near my place. What should I do?',
          answer: 'Look at the mattress seams, the box spring and behind the headboard. A declaration on your street does not mean your building is affected. If you find an insect or black dots, [send us a photo](whatsapp) and we will tell you what it is. If the infested apartment is right next door, read our guide on [pests from a neighbour](guide/pests-from-neighbours).',
        },
      ],
    },
  },
};

export default bedBugsInNumbers;
