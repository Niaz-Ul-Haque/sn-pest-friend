import type { Area } from '../types';

const saintLaurent: Area = {
  updated: '2026-12-24',
  pests: ['mice', 'bed-bugs', 'cockroaches', 'rats', 'ants', 'fruit-flies'],
  nearby: ['ahuntsic', 'cdn-ndg', 'lachine', 'west-island'],
  sources: [
    { label: 'Ville de Montréal, Saint-Laurent', url: 'https://montreal.ca/apropos/saint-laurent' },
    { label: 'Ville de Montréal, travaux dans Saint-Laurent', url: 'https://montreal.ca/articles/travaux-dans-saint-laurent-cette-annee-110517' },
    { label: 'Santé publique de Montréal, punaises de lit, état de situation 2017', url: 'https://ciusss-centresudmtl.gouv.qc.ca/sites/ciussscsmtl/files/media/document/CP_PunaisesLit_2019_EtatSituationMTL.pdf' },
    { label: 'Ville de Montréal, matelas et ordures ménagères', url: 'https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-ordures-menageres' },
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Saint-Laurent : condos, maisons, commerces',
      description: "Tour de condos, maison de Norvick ou entrepôt : les parasites n'y entrent pas par le même endroit. Où regarder selon votre quartier et qui appeler.",
      heading: 'Exterminateur à Saint-Laurent',
      summary: "Dans une tour, on cherche les punaises de lit et les coquerelles jusque dans les logements voisins. Dans une maison ou un commerce, on regarde d'abord la fondation et les portes. Notre adresse est à LaSalle, à environ 14 km du métro Côte-Vertu.",
      facts: [
        { label: 'Distance', value: 'Environ 14 km du métro Côte-Vertu' },
        { label: 'Logements', value: '37 % en petit immeuble, 30 % en immeuble de 5 étages ou plus (2016)' },
        { label: 'Commerces', value: '4 500 entreprises, sur 70 % du territoire' },
        { label: 'Lieux publics', value: '311 pour un rat au parc ou dans la ruelle' },
      ],
      sections: [
        {
          heading: 'Où regarder selon votre quartier',
          blocks: [
            "Une maison de 1942 et un condo bâti sur une ancienne carrière n'ont pas les mêmes ouvertures. Le tableau reprend les dates données par l'arrondissement.",
            {
              table: {
                caption: 'Quatre quartiers de Saint-Laurent et par où commencer',
                head: ['Quartier', 'Bâtiments', 'À vérifier en premier'],
                rows: [
                  ['Norvick', '248 maisons individuelles, à partir de 1942', '[Souris](pest/mice) : chaque tuyau et chaque câble qui traverse la fondation'],
                  ['Bois-Franc', "Quartier ouvert en 1993 sur l'ancien aéroport de Cartierville", '[Fourmis de pavé](pest/pavement-ants) : les joints des pavés et le bas des portes'],
                  ['Village Montpellier', "Grands immeubles en copropriété sur l'ancienne carrière", '[Coquerelles](pest/cockroaches) : la plomberie commune et le local à déchets'],
                  ['Vieux-Saint-Laurent', "Commerces et résidences à l'ouest de l'avenue Sainte-Croix", '[Rats](pest/rats) : les bacs, la cour et la porte arrière'],
                ],
              },
            },
            "Norvick a plus de 80 ans. À chaque rénovation, quelqu'un a pu percer le mur et laisser un vide, et 6 mm suffisent à une souris. Si vous habitez plutôt une maison en rangée, parlez-en au voisin, parce que le bruit entendu dans le mur mitoyen vient peut-être de chez lui.",
          ],
        },
        {
          heading: 'Punaises de lit dans une tour',
          blocks: [
            "En 2017, 6,3 % des ménages montréalais installés dans un immeuble de 12 logements ou plus ont signalé des [punaises de lit](pest/bed-bugs) dans l'année, contre 1,9 % dans les immeubles de 5 logements ou moins, selon la santé publique. À Saint-Laurent, près de 30 % des logements étaient dans un immeuble de cinq étages ou plus au recensement de 2016. Si on traite un seul logement, on peut passer à côté du point de départ. On demande donc à voir les logements d'à côté, d'en haut et d'en bas.",
            "Si le condo est à vous, écrivez au syndicat le jour même, pour qu'il donne accès aux espaces communs. Attendez aussi l'inspection avant de jeter votre matelas. S'il doit partir, l'écocentre de Saint-Laurent est le seul à Montréal qui recycle les matelas, dans un projet pilote. Demandez d'abord au 311 s'il en accepte un infesté.",
          ],
        },
        {
          heading: 'Quais de livraison et cuisines commerciales',
          blocks: [
            "Dans un entrepôt, une souris arrive avec une palette ou passe sous une porte de quai au joint usé. On regarde ces joints, les palettes collées au mur, la salle de repos et le conteneur à déchets. On pose ensuite des pièges ou des stations verrouillées, et on bouche les trous.",
            "Dans un restaurant, des mouches à fruits autour du bar mènent souvent à un drain encrassé ou à un tapis de caoutchouc resté humide. Le nettoyage compte alors plus que le produit. Voyez ce qu'on offre aux [commerces](commercial) et la colonne « Commerce » de nos [prix](prices).",
          ],
        },
        {
          heading: "Travaux d'égout de l'hiver 2026-2027",
          blocks: [
            "Selon l'arrondissement (page mise à jour le 4 décembre 2026), des conduites d'égout sont réhabilitées rue Cartier et rue Lecavalier de décembre à février. Rue Crevier, la reconstruction des conduites reprend au printemps 2027, et celle du boulevard Alexis-Nihon est en pause pour l'hiver.",
            "Un égout endommagé ou une excavation peut faire sortir des rats, d'après la Ville. Si vous habitez près d'un de ces chantiers, remettez le couvercle du drain de plancher et faites fermer les raccords de plomberie inutilisés. Des grattements au sous-sol après le début des travaux justifient un appel.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Je loue à Saint-Laurent et mon propriétaire ne répond pas. Que faire?',
          answer: "La Ville conseille de lui donner 10 jours ouvrables. Passé ce délai, appelez le 311, ou le 514 872-0311 si vous êtes à l'extérieur de Montréal. Faites votre demande par écrit, parce que le Tribunal administratif du logement exige une preuve de l'avis. Notre guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) explique la suite.",
        },
        {
          question: 'De petits cratères de sable apparaissent entre mes pavés. Est-ce grave pour la maison?',
          answer: "Ce sont probablement des fourmis de pavé. Elles font leur nid sous la dalle et n'abîment pas le bois. Des fourmis noires de plus de 6 mm avec de la sciure demandent plus d'attention, parce que ce sont peut-être des fourmis charpentières.",
        },
        {
          question: 'Est-ce que vous traitez les entrepôts près du Technoparc?',
          answer: "Oui, ainsi que les bureaux et les restaurants. L'inspection et la soumission sont gratuites. Dites-nous la superficie, le type de marchandise et si des aliments sont entreposés sur place.",
        },
      ],
    },
    en: {
      title: 'Exterminator in Saint-Laurent: condos, houses, businesses',
      description: 'A condo tower, a wartime house in Norvick and a warehouse each let pests in at a different spot. Where to look by neighbourhood, and who to call.',
      heading: 'Exterminator in Saint-Laurent',
      summary: 'In a tower, we follow bed bugs and cockroaches into the neighbouring units. In a house or a business, we look at the foundation and the doors first. Our address is in LaSalle, about 14 km from Côte-Vertu metro.',
      facts: [
        { label: 'Distance', value: 'About 14 km from Côte-Vertu metro' },
        { label: 'Homes', value: '37% in low-rises, 30% in buildings of 5 storeys or more (2016)' },
        { label: 'Businesses', value: '4,500 of them, covering 70% of the borough' },
        { label: 'Public places', value: '311 for a rat in a park or alley' },
      ],
      sections: [
        {
          heading: 'Where to look, by neighbourhood',
          blocks: [
            'A house from 1942 and a condo built over an old quarry do not have the same gaps. The table uses the dates published by the borough.',
            {
              table: {
                caption: 'Four Saint-Laurent neighbourhoods and where to start',
                head: ['Neighbourhood', 'Buildings', 'Check first'],
                rows: [
                  ['Norvick', '248 detached houses, from 1942 on', '[Mice](pest/mice): every pipe and cable that goes through the foundation'],
                  ['Bois-Franc', 'Opened in 1993 on the old Cartierville airport', '[Pavement ants](pest/pavement-ants): paving joints and the bottom of doors'],
                  ['Village Montpellier', 'Large condo buildings on the former quarry', '[Cockroaches](pest/cockroaches): shared plumbing and the garbage room'],
                  ['Vieux-Saint-Laurent', 'Shops and homes west of Sainte-Croix Avenue', '[Rats](pest/rats): bins, the yard and the back door'],
                ],
              },
            },
            'Norvick is more than 80 years old. Every renovation since then was a chance for someone to drill through a wall and leave a gap, and a mouse needs only 6 mm. If you live in a row house instead, talk to the people next door. The noise in the party wall may be coming from their side.',
          ],
        },
        {
          heading: 'Bed bugs in a tower',
          blocks: [
            'In 2017, 6.3% of Montreal households in buildings of 12 or more units reported [bed bugs](pest/bed-bugs) during the year, compared with 1.9% in buildings of 5 units or fewer, according to public health. In Saint-Laurent, nearly 30% of homes were in buildings of five storeys or more in the 2016 census. Treat a single unit and you can miss where the bugs started, so we ask to see the units beside, above and below.',
            'If you own your condo, write to the condo syndicate the same day so that it opens the common areas. Also wait for the inspection before you throw out the mattress. If it does have to go, the Saint-Laurent écocentre is the only one in Montreal that recycles mattresses, as a pilot project. Ask 311 first whether it takes an infested one.',
          ],
        },
        {
          heading: 'Loading docks and commercial kitchens',
          blocks: [
            'In a warehouse, a mouse rides in on a pallet or slips under a dock door with a worn seal. We look at those seals, at pallets pushed against the wall, at the lunch room and at the dumpster. Then we set traps or locked bait stations and close the holes.',
            'In a restaurant, fruit flies around the bar often lead to a dirty drain or a rubber mat that never dries. Cleaning does more than any product there. See what we do for [businesses](commercial) and the "Business" column on our [prices](prices) page.',
          ],
        },
        {
          heading: 'Sewer work in the winter of 2026-2027',
          blocks: [
            'The borough lists sewer lining on Cartier and Lecavalier streets from December to February (page updated December 4, 2026). On Crevier, the pipe rebuild starts again in spring 2027, and the one on Alexis-Nihon is stopped for the winter.',
            'A damaged sewer or an excavation can bring rats to the surface, the city says. If you live near one of these sites, put the cover back on your floor drain and have unused plumbing openings capped. If you start hearing scratching in the basement after the work begins, call us.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I rent in Saint-Laurent and my landlord is not answering. What now?',
          answer: 'The city advises giving the landlord 10 working days. After that, call 311, or 514 872-0311 from outside Montreal. Put your request in writing, because the Tribunal administratif du logement requires proof of the notice. For what comes next, see [who pays the exterminator](guide/who-pays-exterminator).',
        },
        {
          question: 'Small craters of sand keep appearing between my pavers. Is the house at risk?',
          answer: 'Those are probably pavement ants. They nest under the slab and do not damage wood. Black ants longer than 6 mm, with sawdust nearby, deserve more attention because they may be carpenter ants.',
        },
        {
          question: 'Do you treat warehouses near the Technoparc?',
          answer: 'Yes, and offices and restaurants too. The inspection and the quote are free. Tell us the floor area, what you store and whether there is food on site.',
        },
      ],
    },
  },
};

export default saintLaurent;
