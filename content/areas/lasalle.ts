import type { Area } from '../types';

const lasalle: Area = {
  updated: '2026-12-24',
  pests: ['mice', 'rats', 'bed-bugs', 'cockroaches', 'carpenter-ants', 'wasps'],
  nearby: ['verdun', 'lachine', 'sud-ouest'],
  sources: [
    { label: 'Ville de Montréal, découvrez LaSalle', url: 'https://montreal.ca/apropos/lasalle' },
    { label: 'Ville de Montréal, profil sociodémographique 2016 de LaSalle', url: 'https://ville.montreal.qc.ca/pls/portal/url/ITEM/5383B49CA185E044E0530A930132E044' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de LaSalle', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/10_evaluation_patrimoine_las.pdf' },
    { label: 'Ville de Montréal, demander une inspection dans un logement (LaSalle)', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement?arrondissement=LSL' },
    { label: 'Ville de Montréal, conduite d\'eau potable, rues Jean-Milot et Clément', url: 'https://montreal.ca/articles/construction-dune-conduite-deau-potable-lasalle-rues-jean-milot-et-clement-87903' },
    { label: 'Ville de Montréal, réfection de la 6e Avenue à LaSalle', url: 'https://montreal.ca/articles/refection-complete-de-la-6e-avenue-et-reconfiguration-de-la-rue-george-108055' },
  ],
  text: {
    fr: {
      title: 'Exterminateur LaSalle, rue Lise | SN Pest Control',
      description: "Exterminateur établi au 2311, rue Lise, à LaSalle. Souris, rats, punaises de lit et coquerelles dans les plex et les maisons. Urgence : 514 582-4400.",
      heading: 'Un exterminateur établi à LaSalle',
      summary: "Notre adresse est à LaSalle, au 2311, rue Lise. Appelez-nous au 514 582-4400 ou envoyez une photo de ce que vous avez vu. On vous dit de quel parasite il s'agit et à partir de quel prix on le traite. En cas d'urgence, on arrive en 2 à 4 heures.",
      facts: [
        { label: 'Notre adresse', value: '2311, rue Lise, LaSalle' },
        { label: 'Bâtiments typiques', value: 'Duplex et immeubles de moins de cinq étages' },
        { label: 'À surveiller', value: 'Les souris, surtout dans un duplex avec sous-sol' },
        { label: 'Rat dans un parc ou une rue', value: 'Appelez le 311' },
      ],
      sections: [
        {
          heading: 'Par où commencer, du Bronx aux Highlands',
          blocks: [
            "Un plex du Bronx et une tour d'Angrignon Est n'ont pas les mêmes points faibles. Trouvez votre secteur, puis regardez d'abord à l'endroit indiqué.",
            {
              table: {
                caption: 'Quatre secteurs de LaSalle et le premier endroit à vérifier',
                head: ['Secteur', 'Bâtiments', "À vérifier d'abord"],
                rows: [
                  ['Village des Rapides (le Bronx)', 'Plex en rangée de deux étages, surtout des années 1920 à 1950', 'Le tour des tuyaux de cuisine et les murs partagés, pour les [souris](pest/mice)'],
                  ['Highlands', 'Maisons individuelles du début du 20e siècle, en bois ou en brique, sur des rues boisées', 'Le bois humide du toit et de la galerie, pour les [fourmis charpentières](pest/carpenter-ants)'],
                  ['Saints-Anges', "Maisons de 1920 à 1950, près des usines et de la voie ferrée", 'La fondation et le drain du sous-sol, pour les [rats](pest/rats)'],
                  ['Angrignon Est', "Tours d'habitation", 'La tête de lit et le mur du voisin, pour les [punaises de lit](pest/bed-bugs)'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Dans un duplex, on demande à voir les deux logements',
          blocks: [
            "Au recensement de 2016, 56 % des logements de LaSalle étaient dans un bâtiment de type duplex. La moitié avaient été construits de 1961 à 1980. Depuis, bien des tuyaux et des hottes y ont été remplacés. Il reste parfois un trou plus grand que nécessaire derrière, et 6 mm suffisent à une souris.",
            "L'évier du haut est souvent branché sur la même colonne que celui du bas. Si on bouche seulement en bas, les souris continuent de monter. On inspecte donc les deux cuisines et le sous-sol. Pensez aussi à la porte de garage : si vous voyez le jour sous le caoutchouc, une souris passe.",
            "Si vous vivez en bas et louez le haut, avisez votre locataire 24 heures avant la visite, de vive voix ou par écrit. C'est le délai que donne le Tribunal administratif du logement.",
          ],
        },
        {
          heading: 'Rats et travaux autour de Jean-Milot et de Newman',
          blocks: [
            "La Ville a prévu, de juin 2025 à octobre 2026, la pose d'une grosse conduite d'eau sous Jean-Milot, Clément, Saint-Patrick, Louis-Fortier, la 90e Avenue et une partie de Newman. La 6e Avenue, entre Champlain et le boulevard LaSalle, devait être refaite de mai à octobre 2026.",
            "Selon la Ville, des rats peuvent sortir quand on creuse ou quand un égout est endommagé. Si vous en voyez depuis le début d'un de ces chantiers, notez la date et l'adresse la plus proche, puis [signalez-les au 311](guide/report-rats).",
            "Pour un rat dans la maison, la Ville renvoie au propriétaire, parce que le problème vient en général du raccordement à l'égout. On cherche le passage et on pose des pièges. Si un tuyau est brisé, il faudra aussi un plombier, et on vous le dit dans la soumission.",
          ],
        },
        {
          heading: 'Locataire à LaSalle : une lettre recommandée',
          blocks: [
            "Avant d'intervenir, la Ville veut une preuve que votre propriétaire est au courant. Sa page pour LaSalle demande un avis par courrier recommandé.",
            {
              steps: [
                "Écrivez ce que vous avez vu, dans quelle pièce et depuis quand. Demandez au propriétaire d'agir dans les 10 jours ouvrables.",
                'Postez la lettre en recommandé. Gardez la copie, les photos et le reçu de Postes Canada.',
                "S'il ne fait rien, apportez le tout au Bureau Accès Montréal de LaSalle ou appelez le 311.",
              ],
            },
            "Le propriétaire paie dans la plupart des cas. Notre guide explique [qui doit payer l'exterminateur](guide/who-pays-exterminator) et les exceptions. À LaSalle, un propriétaire peut aussi contacter la Ville si son locataire refuse de préparer le logement.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Combien coûte un exterminateur à LaSalle?',
          answer: "Le prix de départ est de 120 $ pour des souris, des rats, des coquerelles ou des fourmis, et de 150 $ pour des punaises de lit ou un nid de guêpes. Les taxes sont comprises et l'inspection est gratuite. Tous les montants sont sur la page des [prix](prices).",
        },
        {
          question: "J'ai vu un rat au parc des Rapides. Ma maison est-elle à risque?",
          answer: "Signalez-le au 311, qui s'occupe des parcs. Chez vous, faites le tour de la fondation et cherchez les fissures de plus de 15 mm. Selon la Ville, un rat peut entrer par là. Regardez aussi au sous-sol : des crottes de 13 mm ou plus voudraient dire qu'il y en a déjà un.",
        },
        {
          question: "Puis-je vous appeler le soir si j'habite à côté?",
          answer: "Oui. La ligne d'urgence répond 24 heures sur 24, et on est ouverts sept jours sur sept. On est peut-être déjà chez un autre client, alors le délai pour une urgence reste de 2 à 4 heures, même à LaSalle.",
        },
        {
          question: 'Traitez-vous les commerces de Newman et la zone industrielle?',
          answer: "Oui. Dans un entrepôt, on commence par les quais de chargement et le bas des portes. Dans un restaurant, par la cuisine et les drains. La page [pour les commerces](commercial) donne les prix par visite et le rabais pour un service régulier.",
        },
      ],
    },
    en: {
      title: 'Exterminator in LaSalle, on rue Lise | SN Pest Control',
      description: 'We are the exterminator at 2311 rue Lise in LaSalle. Mice, rats, bed bugs and cockroaches in duplexes, towers and houses. Emergencies: 514 582-4400.',
      heading: 'An exterminator based in LaSalle',
      summary: 'We are at 2311 rue Lise in LaSalle. Call 514 582-4400 or send a photo of what you found, and we will tell you which pest it is and what treatment starts at. For an emergency, expect us in 2 to 4 hours.',
      facts: [
        { label: 'Our address', value: '2311 rue Lise, LaSalle' },
        { label: 'Typical buildings', value: 'Duplexes and low-rises under five storeys' },
        { label: 'Watch for', value: 'Mice, especially in a duplex with a basement' },
        { label: 'Rat in a park or street', value: 'Call 311' },
      ],
      sections: [
        {
          heading: 'Where to look first, from the Bronx to the Highlands',
          blocks: [
            'A row plex in the Bronx and a tower in Angrignon Est have different weak spots. Find your part of LaSalle in the table and check that spot before anything else.',
            {
              table: {
                caption: 'Four parts of LaSalle and the first place to check',
                head: ['Neighbourhood', 'Buildings', 'First place to look'],
                rows: [
                  ['Village des Rapides (the Bronx)', 'Two-storey row plexes, mostly 1920s to 1950s', 'Gaps around kitchen pipes and shared walls, for [mice](pest/mice)'],
                  ['Highlands', 'Detached houses from the early 1900s, wood or brick, on wooded streets', 'Damp wood on the roof edge and porch, for [carpenter ants](pest/carpenter-ants)'],
                  ['Saints-Anges', 'Houses from 1920 to 1950, near factories and the rail line', 'The foundation and basement drain, for [rats](pest/rats)'],
                  ['Angrignon Est', 'Apartment towers', 'The headboard and the wall you share with a neighbour, for [bed bugs](pest/bed-bugs)'],
                ],
              },
            },
          ],
        },
        {
          heading: 'In a duplex, we ask to see both units',
          blocks: [
            'In the 2016 census, 56% of LaSalle homes were in duplex-type buildings, and half had been built between 1961 and 1980. Plenty of pipes and range hoods have been replaced since then. Sometimes a hole bigger than it needed to be is still there behind them, and a mouse only needs 6 mm.',
            'The upstairs sink often drains into the same stack as the one downstairs. Seal the lower kitchen only and the mice keep climbing, so we inspect both kitchens and the basement. Look at the garage door too. If you can see daylight under the rubber, a mouse can get in.',
            'If you live downstairs and rent out the top floor, tell your tenant 24 hours before we visit. Verbal notice is fine. That is the rule given by the Tribunal administratif du logement, the rental board.',
          ],
        },
        {
          heading: 'Rats and the roadwork near Jean-Milot and Newman',
          blocks: [
            'The city scheduled a large water main under Jean-Milot, Clément, Saint-Patrick, Louis-Fortier, 90e Avenue and part of Newman, from June 2025 to October 2026. A full rebuild of 6e Avenue, between Champlain and boulevard LaSalle, was planned for May to October 2026.',
            'Digging and damaged sewers can bring rats to the surface, according to the city. If you have seen any since the work began on your street, write down the date and the nearest address, then [report them to 311](guide/report-rats).',
            'A rat inside a house is up to the owner, because the city says the trouble is usually in the sewer connection. We find the way in and set traps. If a pipe is broken you will need a plumber as well, and our quote will say so.',
          ],
        },
        {
          heading: 'Renting in LaSalle: send a registered letter',
          blocks: [
            'The city wants proof that your landlord knows about the problem before it steps in. On its page for LaSalle, it asks for a notice sent by registered mail.',
            {
              steps: [
                'Write down what you saw, in which room and since when. Ask the landlord to act within 10 working days.',
                'Send the letter by registered mail. Keep a copy, your photos and the Canada Post receipt.',
                'If nothing happens, take all of it to the Accès Montréal office in LaSalle, or call 311.',
              ],
            },
            'In most cases the landlord pays. Our guide on [who pays the exterminator](guide/who-pays-exterminator) covers the exceptions. Landlords in LaSalle can also contact the city when a tenant refuses to prepare the unit.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How much does an exterminator cost in LaSalle?',
          answer: 'Prices start at $120 for mice, rats, cockroaches or ants, and at $150 for bed bugs or a wasp nest. Taxes are included and the inspection is free. Every amount is on our [prices](prices) page.',
        },
        {
          question: 'I saw a rat in Parc des Rapides. Is my house at risk?',
          answer: 'Report it to 311, which handles parks. At home, walk around the foundation and look for a crack wider than 15 mm, the size the city gives as an entry point. Check the basement as well. Droppings 13 mm or longer would mean one is already inside.',
        },
        {
          question: 'Can I call at night if I live nearby?',
          answer: 'Yes. The emergency line answers 24 hours a day and we are open seven days a week. We may already be at another job, so the wait for an emergency is still 2 to 4 hours, even in LaSalle.',
        },
        {
          question: 'Do you treat businesses on Newman and in the industrial area?',
          answer: 'Yes. In a warehouse we start with the loading docks and the bottom of the doors. In a restaurant we start with the kitchen and drains. The [commercial](commercial) page has prices per visit and the discount for regular service.',
        },
      ],
    },
  },
};

export default lasalle;
