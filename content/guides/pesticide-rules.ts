import type { Guide } from '../types';

const pesticideRules: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'ants',
  related: ['area/west-island', 'guide/bug-bombs', 'guide/after-treatment', 'guide/daycare-pests', 'guide/pest-control-words'],
  sources: [
    { label: 'LégisQuébec, Code de gestion des pesticides', url: 'https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201' },
    { label: 'LégisQuébec, règlement sur les permis et les certificats de pesticides', url: 'https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%202' },
    { label: 'Ville de Montréal, utilisation des pesticides', url: 'https://montreal.ca/sujets/utilisation-des-pesticides' },
    { label: 'Ville de Laval, règlement L-12824 sur les pesticides (PDF)', url: 'https://www.laval.ca/wp-content/uploads/2025/02/reglement-l-12824.pdf' },
    { label: 'Ville de Longueuil, règlement CM-2003-094 sur les pesticides (PDF)', url: 'https://cms.longueuil.quebec/sites/default/files/medias/documents/reglements-urbanisme/2020-09/cm-2003-094_codification_administrative_avec_liens_1_janvier.pdf' },
    { label: 'Santé Canada, utilisation sécuritaire des pesticides', url: 'https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html' },
  ],
  text: {
    fr: {
      title: 'Règlement sur les pesticides : Montréal, Laval, Longueuil',
      description: 'Ce que vous pouvez utiliser chez vous, quand un permis est exigé, les avis, la sortie pendant le traitement et le retour, à Montréal, Laval et Longueuil.',
      cardText: 'Ce qui est permis chez vous, ville par ville, vérifié en décembre 2026.',
      heading: 'Quelles règles pour les pesticides à la maison dans le Grand Montréal?',
      summary: "Chez vous, employez seulement des pesticides homologués au Canada, selon l'étiquette. Pour votre usage personnel, le Québec n'exige pas de permis. Les règlements de Laval et de Longueuil visent surtout l'extérieur. Montréal interdit aussi aux résidents les produits qui contiennent certaines molécules. Après un traitement dans un logement, l'exterminateur remet un avis écrit, sauf dans quelques cas.",
      sections: [
        {
          heading: 'Ce que vous pouvez acheter et utiliser',
          blocks: [
            "Un pesticide non homologué est [illégal au Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-debarrasser.html). Santé Canada demande de vérifier le numéro d'homologation et de [suivre le mode d'emploi](https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html) de l'étiquette.",
            "Au Québec, le pesticide qu'une personne emploie pour elle-même n'est pas soumis aux [permis](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%202) (article 16).",
            "En magasin, le Code interdit de vendre au détail un produit domestique contenant du dichlorvos ou du propoxur pour traiter l'intérieur d'une habitation, sauf sous forme solide dans un piège ou une station ([article 25](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201)).",
            "Les bombes insecticides vendues pour la maison ont perdu leur homologation, comme l'explique notre [guide sur les bombes insecticides](guide/bug-bombs).",
          ],
        },
        {
          heading: 'Ville par ville',
          blocks: [
            {
              table: {
                caption: 'Règlements municipaux vérifiés le 25 décembre 2026',
                head: ['Ville', 'Règlement', 'Pour un résident'],
                rows: [
                  ['Montréal', 'Règlement 21-041', "Depuis le 1er janvier 2022, [33 molécules](https://montreal.ca/sujets/utilisation-des-pesticides) sont interdites, dont l'imidaclopride, le carbaryl, le malathion et le brodifacoum (un poison à rongeurs). Utiliser un produit qui en contient peut valoir une amende. La vente de pesticides domestiques et l'usage à l'extérieur des bâtiments sont aussi réglementés."],
                  ['Laval', 'Règlement L-12824', "Dehors, en zone urbaine, [les biopesticides et les pesticides de classe 5](https://www.laval.ca/wp-content/uploads/2025/02/reglement-l-12824.pdf) sont permis. La classe 5 regroupe surtout de petits formats domestiques prêts à l'emploi. Les autres pesticides sont interdits, sauf exceptions, par exemple contre les fourmis à la base d'un bâtiment, ou avec un permis temporaire quand une infestation persiste."],
                  ['Longueuil', 'Règlement CM-2003-094', "Sans permis, seuls les [produits à faible impact](https://cms.longueuil.quebec/sites/default/files/medias/documents/reglements-urbanisme/2020-09/cm-2003-094_codification_administrative_avec_liens_1_janvier.pdf) (biopesticides et classe 5) sont permis dehors. L'extermination à l'intérieur d'un bâtiment n'est pas visée (article 6)."],
                  ['Ouest-de-l\'Île', 'Selon la municipalité', 'Voyez [notre tableau de l\'Ouest-de-l\'Île](area/west-island).'],
                ],
              },
            },
            "À Laval, avant d'appliquer un pesticide permis par exception, un avis écrit doit être remis au moins 24 heures d'avance aux propriétaires ou occupants des bâtiments du terrain et des terrains voisins (article 14). La version de Laval qu'on a lue est à jour au 28 janvier 2026, celle de Longueuil au 1er janvier 2017, et ni l'une ni l'autre n'a de valeur officielle. Longueuil indiquait en 2025 que [le règlement est toujours en vigueur](https://cms.longueuil.quebec/sites/default/files/medias/documents/2025-07/Entretien%20du%20terrain%20juillet%202025.pdf).",
            "Ce guide donne de l'information générale et ne remplace pas un avis juridique. En cas de doute, appelez votre ville.",
          ],
        },
        {
          heading: 'Quand un exterminateur traite un logement',
          blocks: [
            'Une entreprise a besoin d\'un permis C5 pour appliquer un pesticide chez vous ([comment vérifier](guide/choose-exterminator)). Le [Code de gestion des pesticides](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201) lui impose entre autres ceci :',
            {
              list: [
                "après une application, un avis écrit à tous les occupants concernés (date et heure avant lesquelles ne pas toucher, endroit, produit, numéro d'homologation, entreprise et Centre antipoison), sauf pour un appât solide dans une station et pour les aérosols et fumigations, qui ont leurs propres affiches (articles 43, 46 et 48.4)",
                'les traitements en aérosol dans une habitation, seulement avec une bonbonne pressurisée (article 42)',
                'les poisons à rongeurs à l\'intérieur, sous forme solide dans un piège ou une station (article 48.3)',
                'aucun dichlorvos ni propoxur dans une habitation, sauf la même exception (article 48.2)',
              ],
            },
          ],
        },
        {
          heading: 'Sortir pendant le traitement et revenir',
          blocks: [
            "Pendant qu'une entreprise applique un pesticide, seuls les gens qui font le travail peuvent être sur place (article 40). Le gouvernement du Québec demande de [tenir les enfants et les animaux à l'écart](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire) et de couvrir l'aquarium avant une pulvérisation.",
            "Santé Canada conseille de rester loin des lieux traités [au moins 12 heures](https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html), ou davantage si l'étiquette l'exige, puis d'aérer. L'heure inscrite sur l'avis du technicien est celle à respecter. Les délais selon les personnes de la maison sont dans [le retour après un traitement](guide/after-treatment).",
            "Une garderie et une école ont leurs propres règles : voyez [les parasites en garderie](guide/daycare-pests).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Un propriétaire peut-il traiter lui-même le logement loué?',
          answer: "Ne tenez pas pour acquis que c'est permis. L'exemption de permis vise l'usage personnel, et le règlement prévoit un permis D5 pour appliquer un pesticide en gestion parasitaire dans ses propres activités. Vérifiez d'abord auprès du ministère de l'Environnement, au 1 800 561-1616 ([propriétaires et parasites](guide/landlord-pests)).",
        },
        {
          question: 'Quelles sont les amendes à Laval?',
          answer: "Pour une personne, de 100 $ à 1 000 $ pour une première infraction au règlement L-12824, et le double en cas de récidive (article 27). Les entreprises paient davantage.",
        },
        {
          question: "L'acide borique et la terre à diatomées sont-ils des pesticides?",
          answer: "Oui, quand le produit est vendu pour tuer des parasites. Cherchez le numéro d'homologation et suivez l'étiquette, comme pour les autres. Notre guide explique [la terre à diatomées](guide/diatomaceous-earth).",
        },
      ],
    },
    en: {
      title: 'Pesticide rules at home: Montreal, Laval, Longueuil',
      description: 'What you may use at home, when a permit is required, notices, leaving during treatment and going back, in Montreal, Laval and Longueuil.',
      cardText: 'What is allowed at home, city by city, checked in December 2026.',
      heading: 'What are the pesticide rules for a home in Greater Montreal?',
      summary: 'At home, use only pesticides registered in Canada, as the label says. Quebec does not require a permit for personal use. The Laval and Longueuil by-laws mainly cover the outdoors. Montreal also bans residents from using products with certain molecules. After treating a home, the exterminator leaves a written notice, with a few exceptions.',
      sections: [
        {
          heading: 'What you may buy and use',
          blocks: [
            'An unregistered pesticide is [illegal in Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-get-rid-them.html). Health Canada asks you to check for the registration number and to [follow the directions](https://www.canada.ca/en/health-canada/services/about-pesticides/use-pesticides-safely.html) on the label.',
            'In Quebec, a pesticide that a person uses for their own purposes is exempt from the [permits](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%202) (section 16).',
            'In stores, the Code prohibits retail sale of a domestic product containing dichlorvos or propoxur for pest control inside a dwelling, except in solid form in a trap or station ([section 25](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%201)).',
            'Bug bombs sold for home use have lost their registration, as our [guide to bug bombs](guide/bug-bombs) explains.',
          ],
        },
        {
          heading: 'City by city',
          blocks: [
            {
              table: {
                caption: 'Municipal by-laws checked on December 25, 2026',
                head: ['City', 'By-law', 'For a resident'],
                rows: [
                  ['Montreal', 'By-law 21-041', 'Since January 1, 2022, [33 molecules](https://montreal.ca/en/topics/using-pesticides) are banned, including imidacloprid, carbaryl, malathion and brodifacoum (a rodent poison). Using a product that contains one can bring a fine. The sale of domestic pesticides and use outside buildings are regulated too.'],
                  ['Laval', 'By-law L-12824', 'Outdoors in the urban area, [biopesticides and Class 5 pesticides](https://www.laval.ca/wp-content/uploads/2025/02/reglement-l-12824.pdf) (in French) are allowed. Class 5 is mostly small, ready-to-use domestic products. Other pesticides are banned, with exceptions, for example against ants at the base of a building, or with a temporary permit when an infestation persists.'],
                  ['Longueuil', 'By-law CM-2003-094', 'Without a permit, only [low-impact products](https://cms.longueuil.quebec/sites/default/files/medias/documents/reglements-urbanisme/2020-09/cm-2003-094_codification_administrative_avec_liens_1_janvier.pdf) (in French), meaning biopesticides and Class 5, are allowed outdoors. Extermination inside a building is not covered (article 6).'],
                  ['West Island', 'Depends on the municipality', 'See [our West Island table](area/west-island).'],
                ],
              },
            },
            'In Laval, before applying a pesticide allowed by exception, written notice must reach the owners or occupants of the buildings on the lot and the neighbouring lots at least 24 hours ahead (article 14). The Laval text we read is current to January 28, 2026 and the Longueuil text to January 1, 2017, and neither has official value. Longueuil said in 2025 that [the by-law is still in force](https://cms.longueuil.quebec/sites/default/files/medias/documents/2025-07/Entretien%20du%20terrain%20juillet%202025.pdf) (in French).',
            'This guide is general information and does not replace legal advice. If in doubt, call your city.',
          ],
        },
        {
          heading: 'When an exterminator treats a home',
          blocks: [
            'A company needs a C5 permit to apply a pesticide in your home ([how to check](guide/choose-exterminator)). The [Pesticides Management Code](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%201) requires, among other things:',
            {
              list: [
                "after an application, a written notice to all affected occupants (date and time before which not to touch, place, product, registration number, company and poison centre), except for solid bait in a station and for aerosol and fumigation treatments, which have their own signs (sections 43, 46 and 48.4)",
                'aerosol treatments in a dwelling only with a pressurized can (section 42)',
                'rodent poisons indoors in solid form in a trap or station (section 48.3)',
                'no dichlorvos or propoxur in a dwelling, with the same exception (section 48.2)',
              ],
            },
          ],
        },
        {
          heading: 'Leaving during the treatment and going back',
          blocks: [
            'While a company applies a pesticide, only the people doing the work may be on site (section 40). The Quebec government asks you to [keep children and pets away](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company) and to cover an aquarium before spraying.',
            'Health Canada advises staying away from treated areas for [at least 12 hours](https://www.canada.ca/en/health-canada/services/about-pesticides/use-pesticides-safely.html), or longer if the label says so, then airing out. The time written on the technician\'s notice is the one to follow. Times for the different people in your home are in [going home after a treatment](guide/after-treatment).',
            'Daycares and schools have their own rules: see [pests in a daycare](guide/daycare-pests).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can a landlord treat a rented home on their own?',
          answer: "Do not assume so. The permit exemption covers personal use, and the regulation has a D5 permit for applying a pesticide in pest management in one's own activities. Check first with the environment ministry at 1 800 561-1616 ([landlords and pests](guide/landlord-pests)).",
        },
        {
          question: 'What are the fines in Laval?',
          answer: 'For a person, $100 to $1,000 for a first offence under by-law L-12824, and double for a repeat offence (article 27). Companies pay more.',
        },
        {
          question: 'Are boric acid and diatomaceous earth pesticides?',
          answer: 'Yes, when the product is sold to kill pests. Look for the registration number and follow the label, as for any other. Our guide explains [diatomaceous earth](guide/diatomaceous-earth).',
        },
      ],
    },
  },
};

export default pesticideRules;
