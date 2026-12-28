import type { Area } from '../types';

const lachine: Area = {
  updated: '2026-12-24',
  pests: ['bed-bugs', 'rats', 'mice', 'carpenter-ants', 'ticks'],
  nearby: ['lasalle', 'saint-laurent', 'west-island'],
  sources: [
    { label: 'Ville de Montréal, collecte des ordures ménagères (Lachine)', url: 'https://montreal.ca/collectes/collecte-des-ordures-menageres?arrondissement=Lachine' },
    { label: 'Ville de Montréal, travaux et chantiers à Lachine', url: 'https://montreal.ca/articles/travaux-et-chantiers-dans-larrondissement-de-lachine-74140' },
    { label: "Ville de Montréal, programme de l'écoquartier Lachine-Est", url: 'https://montreal.ca/articles/un-programme-particulier-durbanisme-pour-lecoquartier-lachine-est-20856' },
    { label: 'Parcs Canada, les tiques au canal de Lachine', url: 'https://parcs.canada.ca/lhn-nhs/qc/canallachine/securite-safety/terrestre-land/tiques-lyme-ticks' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de Lachine', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/09_evaluation_patrimoine_lac.pdf' },
  ],
  text: {
    fr: {
      title: 'Exterminateur à Lachine : punaises, rats, souris, fourmis',
      description: "À Lachine, le Bureau Accès Montréal a des sacs pour les matelas infestés. Punaises, rats, souris, fourmis : quoi faire et qui appeler. 514 582-4400.",
      heading: 'Exterminateur à Lachine et à Saint-Pierre',
      summary: "On vient de LaSalle, à environ 7 km du marché de Lachine, pour les punaises de lit, les rats, les souris et les fourmis. L'inspection est gratuite. Avant de mettre un matelas au chemin, attendez qu'on vous dise s'il peut être traité.",
      facts: [
        { label: 'Distance', value: 'Environ 7 km de LaSalle au marché de Lachine' },
        { label: 'Sacs pour matelas infestés', value: 'Bureau Accès Montréal de Lachine' },
        { label: 'Bâtiments typiques', value: 'Petits immeubles, duplex, maisons individuelles' },
        { label: 'Avis au propriétaire', value: 'Courrier recommandé, 10 jours ouvrables' },
      ],
      sections: [
        {
          heading: "Jeter un matelas infesté sans en laisser dans l'escalier",
          blocks: [
            {
              steps: [
                "Attendez l'inspection. Un matelas en bon état se traite, puis se ferme dans une housse.",
                "S'il est irrécupérable, demandez un sac au Bureau Accès Montréal de Lachine. Il en garde pour les matelas et les sommiers infestés. Appelez le 311 avant de vous déplacer.",
                "Mettez-le dans le sac dans la chambre et fermez l'ouverture avec du ruban. Écrivez « punaises » dessus.",
                'Sortez-le avec les ordures. À Lachine, les divans et les fauteuils rembourrés partent aussi dans cette collecte.',
              ],
            },
            "Le logement doit être traité même si le lit est parti, parce que les punaises se cachent aussi dans les plinthes et les meubles. Voyez [comment préparer un traitement de punaises](guide/prepare-bed-bug-treatment).",
          ],
        },
        {
          heading: 'Les rats autour des chantiers et de Lachine-Est',
          blocks: [
            "En 2026, la Ville avait au programme le remplacement de conduites dans ces rues :",
            {
              list: [
                '25e Avenue, de Provost à la 24e Avenue',
                '34e Avenue, de Dawes à Notre-Dame, et Dawes, de la 32e à la 34e Avenue',
                "55e Avenue, de Victoria à l'autoroute 20",
              ],
            },
            "Un terrier dérangé par une pelle mécanique oblige les [rats](pest/rats) à chercher ailleurs. Si vous habitez à côté, regardez le drain de plancher du sous-sol et les vieux tuyaux coupés. Un tuyau qui ne sert plus doit avoir un bouchon.",
            "Le même conseil vaudra longtemps autour de Lachine-Est, entre le canal, la rue Victoria, la 6e Avenue et la voie du CP. Le plan adopté par la Ville en 2023 y prévoit jusqu'à 7 800 logements sur au moins 20 ans, dans un ancien secteur industriel.",
          ],
        },
        {
          heading: 'Les maisons de bois du boulevard Saint-Joseph à Victoria',
          blocks: [
            "Entre la 23e et la 27e Avenue, il reste de petites maisons de village en bois et en brique, souvent modifiées avec les années. L'eau entre facilement là où une rallonge rejoint l'ancienne maison. Le bois ramollit et les [fourmis charpentières](pest/carpenter-ants) y creusent.",
            "Faites le tour de la maison avec une lampe et un crayon. Si le crayon entre dans une fente au ras du sol, une [souris](pest/mice) y entre aussi. Bourrez le trou de laine d'acier et notez l'endroit pour nous. On le fermera avec du métal ou du ciment.",
          ],
        },
        {
          heading: 'Entrepôts et ateliers du parc industriel',
          blocks: [
            "Laissez un passage libre entre les palettes et le mur. Sans lui, on ne peut ni voir les crottes ni poser une station au bon endroit. Vérifiez ensuite les joints des quais de chargement, le soir, avec la lumière allumée à l'intérieur : de dehors, vous verrez chaque fente. La page [pour les entrepôts](business/warehouses) explique ce qu'on vérifie d'autre.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Y a-t-il des tiques le long du canal de Lachine?',
          answer: "Oui, c'est possible. Parcs Canada écrit que le risque de maladie de Lyme est « significatif » dans la région du canal. Les tiques sont actives dès 4 °C, quand la neige a fondu. Restez sur le sentier, évitez l'herbe haute et vérifiez aussi le chien. La page sur les [tiques](pest/ticks) explique comment en enlever une.",
        },
        {
          question: 'Un courriel à mon propriétaire suffit-il, à Lachine?',
          answer: "Pour l'informer vite, oui. Mais avant de s'en mêler, la Ville demande une lettre recommandée, selon sa [page sur les inspections](https://montreal.ca/demander-une-inspection-dans-un-logement). Votre lettre doit laisser 10 jours ouvrables au propriétaire. Conservez le reçu de la poste, parce qu'on vous le demandera. Lisez aussi [qui doit payer l'exterminateur](guide/who-pays-exterminator).",
        },
        {
          question: 'Venez-vous à Saint-Pierre?',
          answer: "Oui. L'ancienne ville de Saint-Pierre fait partie de Lachine, donc les sacs pour matelas et la règle du courrier recommandé s'appliquent aussi. Dites-nous si votre bâtiment longe une voie ferrée. On regardera la fondation de ce côté en premier.",
        },
      ],
    },
    en: {
      title: 'Exterminator in Lachine: bed bugs, rats, mice, ants',
      description: 'In Lachine, the Accès Montréal office has bags for infested mattresses. Bed bugs, rats, mice, ants: what to do and who to call. 514 582-4400.',
      heading: 'Exterminator in Lachine and Saint-Pierre',
      summary: 'If you have bed bugs, do not drag the mattress to the curb yet. The inspection is free and we will tell you if it can be treated. We come from LaSalle, about 7 km from the Lachine market, for bed bugs and also for rats, mice and ants.',
      facts: [
        { label: 'Distance', value: 'About 7 km from LaSalle to the Lachine market' },
        { label: 'Bags for infested mattresses', value: 'Accès Montréal office in Lachine' },
        { label: 'Typical buildings', value: 'Low-rises, duplexes, detached houses' },
        { label: 'Notice to landlord', value: 'Registered mail, 10 working days' },
      ],
      sections: [
        {
          heading: 'Getting an infested mattress out without leaving bugs on the stairs',
          blocks: [
            {
              steps: [
                'Wait for the inspection. A mattress in good shape can be treated and then sealed in a cover.',
                'If it cannot be saved, ask for a bag at the Accès Montréal office in Lachine. They keep them for infested mattresses and box springs. Call 311 before you make the trip.',
                'Bag it in the bedroom and tape the opening shut. Write "bed bugs" on it.',
                'Put it out with the garbage. In Lachine, sofas and padded chairs go in that same pickup.',
              ],
            },
            'The apartment still needs treatment after the bed is gone, because bed bugs also hide in baseboards and furniture. See [how to prepare for a bed bug treatment](guide/prepare-bed-bug-treatment).',
          ],
        },
        {
          heading: 'Rats around the worksites and Lachine-Est',
          blocks: [
            'For 2026, the city planned to replace pipes on these streets:',
            {
              list: [
                '25e Avenue, from Provost to 24e Avenue',
                '34e Avenue, from Dawes to Notre-Dame, and Dawes, from 32e to 34e Avenue',
                '55e Avenue, from Victoria to Highway 20',
              ],
            },
            'When an excavator breaks into a burrow, the [rats](pest/rats) have to go somewhere. If you live beside the work, look at the basement floor drain and any old cut-off pipes. A pipe nobody uses should have a cap on it.',
            'The same goes for homes around Lachine-Est, between the canal, rue Victoria, 6e Avenue and the CP tracks, and it will for a long time. The plan the city adopted in 2023 allows for up to 7,800 homes there over at least 20 years, on former industrial land.',
          ],
        },
        {
          heading: 'The wooden houses between boulevard Saint-Joseph and Victoria',
          blocks: [
            'Between 23e and 27e Avenue you still find small village houses in wood and brick, many of them altered over the years. Water tends to get in where an addition meets the old house. The wood goes soft and [carpenter ants](pest/carpenter-ants) tunnel into it.',
            'Walk around the house with a flashlight and a pencil. If the pencil fits in a gap at ground level, so does a [mouse](pest/mice). Stuff the hole with steel wool and remember where it is. We will close it with metal or cement.',
          ],
        },
        {
          heading: 'Warehouses and workshops in the industrial park',
          blocks: [
            'Leave a clear path between the pallets and the wall. Without one, we can neither spot droppings nor put a station where it belongs. Then check the loading dock seals at night with the inside lights on. From outside, every gap will show. The [warehouse](business/warehouses) page lists what else we check.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are there ticks along the Lachine Canal?',
          answer: 'There can be. Parks Canada calls the risk of Lyme disease "significant" in the canal area. Ticks are active from 4 °C once the snow has melted. Stay on the path, keep out of tall grass and check the dog too. The [ticks](pest/ticks) page explains how to remove one.',
        },
        {
          question: 'Is an email to my landlord enough in Lachine?',
          answer: 'To let the landlord know quickly, yes. Before the city gets involved, its [inspection page](https://montreal.ca/en/request-dwelling-inspection) asks for a registered letter that gives the landlord 10 working days. Hang on to the postal receipt, because you will be asked for it. You can also read [who pays the exterminator](guide/who-pays-exterminator).',
        },
        {
          question: 'Do you come to Saint-Pierre?',
          answer: 'Yes. The former town of Saint-Pierre is part of Lachine, so the mattress bags and the registered mail rule apply there too. Tell us if your building runs along a rail line. We will check the foundation on that side first.',
        },
      ],
    },
  },
};

export default lachine;
