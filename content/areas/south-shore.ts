import type { Area } from '../types';

const southShore: Area = {
  updated: '2026-12-24',
  pests: ['rats', 'mice', 'bed-bugs', 'ants', 'wasps', 'ticks'],
  nearby: ['verdun', 'downtown'],
  sources: [
    { label: 'Santé Montérégie, logement insalubre à Longueuil', url: 'https://extranet.santemonteregie.qc.ca/app/uploads/2024/02/depliant-trajectoire-logement-insalubre.pdf' },
    { label: 'Ville de Longueuil, règlement CM-2003-094 sur les pesticides', url: 'https://cms.longueuil.quebec/sites/default/files/medias/documents/reglements-urbanisme/2020-09/cm-2003-094_codification_administrative_avec_liens_1_janvier.pdf' },
    { label: 'Ville de Brossard, règlement REG-350 sur les pesticides', url: 'https://brossard.ca/app/uploads/2025/04/REG-350.pdf' },
    { label: "Ville de Saint-Lambert, infiltrations d'eau et refoulements", url: 'https://www.saint-lambert.ca/services-aux-citoyens/ma-propriete/mesures-contre-les-infiltrations-et-refoulements/' },
    { label: 'Mobilité Montréal, chantiers routiers majeurs, mai 2026', url: 'https://mobilitemontreal.gouv.qc.ca/app/uploads/2026/05/fiche-technique-des-chantiers-routiers-majeurs.pdf' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Rive-Sud : Longueuil, Brossard, St-Lambert',
      description: 'Rats près du chantier de la Grande Allée, souris à Saint-Lambert, punaises à Longueuil : quoi faire dans chaque ville, et quand il faut un permis dehors.',
      heading: 'Exterminateur sur la Rive-Sud de Montréal',
      summary: "On traverse le fleuve depuis LaSalle : comptez 19 km jusqu'au terminus Panama et 23 km jusqu'au métro Longueuil. Longueuil et Brossard n'exigent pas de permis pour un traitement à l'intérieur. Dehors, il en faut souvent un, et la demande revient au propriétaire du terrain.",
      facts: [
        { label: 'Distance', value: '19 km (terminus Panama) à 23 km (métro Longueuil)' },
        { label: 'Bâtiments', value: 'Petits immeubles à Longueuil, maisons récentes à Brossard' },
        { label: 'Qui appeler', value: 'Longueuil 311, Brossard 450 923-6311, Saint-Lambert 450 672-4444' },
        { label: 'À surveiller', value: "Tiques d'avril à novembre, rats près des chantiers" },
      ],
      sections: [
        {
          heading: 'Longueuil : écrivez dès le premier jour',
          blocks: [
            "Au recensement de 2016, 48 % des logements de Longueuil étaient dans un immeuble de moins de cinq étages. À LeMoyne et à Greenfield Park, un résident sur deux vit dans un bâtiment d'avant 1971, contre un sur cinq à Saint-Hubert (2021). Dans ces vieux bâtiments, on cherche les [souris](pest/mice) autour des tuyaux et dans les murs partagés. Dans une maison de Saint-Hubert, on commence dehors, par le bas du revêtement.",
            "Un locataire parle d'abord au propriétaire. S'il ne se passe rien, envoyez-lui une mise en demeure avec preuve de réception et donnez-lui 10 jours. S'il ne répond toujours pas, composez le 311 (450 463-7311 de l'extérieur) pour demander un inspecteur. Le dépliant local prévient qu'il peut s'écouler plusieurs semaines entre chaque étape, alors n'attendez pas pour écrire. Le Comité logement Rive-Sud, au 450 699-3060, peut vous aider.",
          ],
        },
        {
          heading: "Brossard : la Grande Allée en chantier jusqu'en 2028",
          blocks: [
            "La Grande Allée est refaite avec ses conduites souterraines entre les rues Bellevue et Jonergin, jusqu'en novembre 2028. Quand on creuse près d'un égout, des rats peuvent se déplacer. Des deux côtés de la rue, à Brossard comme à Longueuil, gardez les bacs fermés et ne laissez pas de graines d'oiseaux au sol. Le guide pour [éloigner les rats](guide/keep-rats-away) couvre la cour et le sous-sol.",
            "Une maison neuve a aussi ses parasites. À Brossard, environ 42 % des logements datent de 2000 ou après, selon le [portrait de 2021](https://observatoire.cmm.qc.ca/pdf/portraits/Portrait_58007.pdf) de la Communauté métropolitaine de Montréal. Autour de ces maisons, les [fourmis](pest/ants) de pavé s'installent sous l'entrée et font de petits volcans de sable entre les pierres. Elles ne mangent pas la structure. On traite si elles entrent dans la cuisine.",
          ],
        },
        {
          heading: "Saint-Lambert : une liste contre l'eau qui sert aussi contre les souris",
          blocks: [
            "Selon la même source, 43 % des logements de Saint-Lambert ont été construits avant 1970, et une vieille fondation a eu le temps de fendre. La Ville publie une liste pour éviter les infiltrations d'eau, et les rongeurs se servent des mêmes ouvertures. Vérifiez ces points en septembre :",
            {
              list: [
                'les fissures de la fondation, parce que 6 mm suffisent à une souris;',
                'la distance entre le sol et les fenêtres du sous-sol, au moins 20 cm;',
                'les margelles, sans feuilles mortes ni trou au fond;',
                'le clapet antiretour du drain de plancher, qui doit fermer pour vrai.',
              ],
            },
          ],
        },
        {
          heading: 'Un permis pour traiter dans la cour',
          blocks: [
            "À Longueuil et à Brossard, un pesticide autre qu'à faible impact exige un permis dès qu'on travaille dehors. Il est valide 10 jours, il est gratuit à Brossard, et il faut d'abord démontrer qu'il s'agit d'une infestation et que les autres méthodes ont échoué. À Saint-Lambert, posez la question au 450 672-4444.",
            "Un [nid de guêpes](pest/wasps) loin des portes peut donc rester en place jusqu'à ce que la colonie meure, à la fin de l'automne. S'il est à côté de l'entrée ou d'une cour d'école, appelez-nous tôt, parce que la demande de permis prend du temps.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Qui paie pour des punaises de lit dans un appartement de Longueuil?',
          answer: "Le propriétaire, selon le dépliant de Santé Montérégie sur les logements insalubres. C'est lui qui fait venir un exterminateur certifié. Des exceptions existent si le locataire a causé le problème, et on les explique dans [qui paie l'exterminateur](guide/who-pays-exterminator).",
        },
        {
          question: 'Y a-t-il des tiques au parc Michel-Chartrand?',
          answer: "Les tiques sont établies dans la région, alors faites comme s'il y en avait. La Montérégie a compté 214 cas de maladie de Lyme en 2024, et les trois quarts ont commencé entre mai et août. Restez dans les sentiers et examinez votre peau au retour. Si vous en trouvez une, retirez-la avec une pince fine ([la méthode](pest/ticks)).",
        },
        {
          question: 'Est-ce que vous traversez le pont la fin de semaine?',
          answer: "Oui, on travaille 7 jours sur 7. Pour une urgence sur la Rive-Sud, prévoyez de 2 à 4 heures. L'inspection et la soumission sont gratuites, et les [prix](prices) de départ sont affichés.",
        },
      ],
    },
    en: {
      title: 'Exterminator on the South Shore: Longueuil and Brossard',
      description: 'Rats near the Grande Allée roadwork, mice in Saint-Lambert, bed bugs in Longueuil: what to do in each city, and when an outdoor treatment needs a permit.',
      heading: "Exterminator on Montreal's South Shore",
      summary: 'We cross the river from LaSalle. It is 19 km to the Panama terminus and 23 km to Longueuil metro. Longueuil and Brossard do not ask for a permit when the treatment is indoors. Outdoors you often need one, and the property owner has to apply.',
      facts: [
        { label: 'Distance', value: '19 km (Panama terminus) to 23 km (Longueuil metro)' },
        { label: 'Buildings', value: 'Low-rises in Longueuil, newer houses in Brossard' },
        { label: 'Who to call', value: 'Longueuil 311, Brossard 450 923-6311, Saint-Lambert 450 672-4444' },
        { label: 'Watch for', value: 'Ticks from April to November, rats near roadwork' },
      ],
      sections: [
        {
          heading: 'Longueuil: put it in writing on day one',
          blocks: [
            'In the 2016 census, 48% of homes in Longueuil were in buildings under five storeys. In LeMoyne and Greenfield Park, one resident in two lives in a building from before 1971, compared with one in five in Saint-Hubert (2021). In those older buildings we look for [mice](pest/mice) around pipes and in shared walls. At a house in Saint-Hubert we start outside, at the bottom of the siding.',
            'Tenants should speak to the landlord first. If nothing changes, send a formal notice with proof of delivery. Allow 10 days. If you hear nothing, dial 311 (450 463-7311 from outside the city) and ask for an inspector. The local tenant leaflet warns that several weeks can pass between steps, so do not wait to write. The Comité logement Rive-Sud, at 450 699-3060, can help.',
          ],
        },
        {
          heading: 'Brossard: Grande Allée is dug up until 2028',
          blocks: [
            'Grande Allée is being rebuilt, underground pipes included, between Bellevue and Jonergin streets until November 2028. Digging near a sewer can make rats move. On both sides of the street, in Brossard and in Longueuil, keep bins closed and do not leave birdseed on the ground. Our guide to [keeping rats away](guide/keep-rats-away) covers the yard and the basement.',
            'New houses get pests too. In Brossard, about 42% of homes date from 2000 or later, according to the [2021 profile](https://observatoire.cmm.qc.ca/pdf/portraits/Portrait_58007.pdf) by the Communauté métropolitaine de Montréal. Around them, pavement [ants](pest/ants) settle under the driveway and push up little volcanoes of sand between the stones. They do not eat the structure. We treat them if they get into the kitchen.',
          ],
        },
        {
          heading: 'Saint-Lambert: a flood checklist that also stops mice',
          blocks: [
            'According to the Communauté métropolitaine de Montréal, 43% of homes in Saint-Lambert were built before 1970, and an old foundation has had time to crack. The city publishes a list for keeping water out, and rodents use the same openings. Go through these points in September:',
            {
              list: [
                'cracks in the foundation, because 6 mm is enough for a mouse;',
                'the distance between the soil and the basement windows, at least 20 cm;',
                'window wells, free of dead leaves and with no hole at the bottom;',
                'the backwater valve on the floor drain, which has to close properly.',
              ],
            },
          ],
        },
        {
          heading: 'A permit to treat the yard',
          blocks: [
            'In Longueuil and Brossard, any pesticide that is not on the low-impact list needs a permit once the work is outdoors. It lasts 10 days and is free in Brossard, and you first have to show that there is an infestation and that other methods have failed. In Saint-Lambert, ask at 450 672-4444.',
            'A [wasp nest](pest/wasps) far from any door can therefore stay where it is until the colony dies in late fall. Beside an entrance or a schoolyard, call us early to leave time for the permit.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Who pays for bed bugs in a Longueuil apartment?',
          answer: 'The landlord, according to the Santé Montérégie leaflet on unfit housing, and the exterminator must be certified. There are exceptions if the tenant caused the problem. We explain them in [who pays the exterminator](guide/who-pays-exterminator).',
        },
        {
          question: 'Are there ticks in Parc Michel-Chartrand?',
          answer: 'Ticks are established in the region, so act as if there are. The Montérégie region counted 214 cases of Lyme disease in 2024, and three quarters of them began between May and August. Stay on the trails and check your skin when you get home. If you find one, take it off with fine tweezers ([how to do it](pest/ticks)).',
        },
        {
          question: 'Do you cross the bridge on weekends?',
          answer: 'Yes, we work 7 days a week. For an emergency on the South Shore, plan on 2 to 4 hours. The inspection and quote are free, and the starting [prices](prices) are posted.',
        },
      ],
    },
  },
};

export default southShore;
