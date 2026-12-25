import type { Guide } from '../types';

const sealOutMice: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'mice',
  related: ['guide/mouse-traps', 'guide/mice-in-walls', 'guide/get-rid-of-mice', 'guide/who-pays-exterminator', 'pest/mice', 'guide/mice-in-car'],
  sources: [
    { label: 'CDC, How to Seal Up to Prevent Rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html' },
    { label: 'Santé Canada, rats et souris', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/rats-et-souris.html' },
    { label: 'NC State Extension, Management of Structure-Invading Mice', url: 'https://content.ces.ncsu.edu/surveillance-and-management-of-common-structure-invading-mice' },
    { label: 'Ville de Montréal, règlement 03-096 sur la salubrité des logements', url: 'https://portail-m4s.s3.montreal.ca/pdf/reglement_sur_la_salubrite_et_lentretien_des_logements_-_ville_de_montreal.pdf' },
    { label: 'Santé publique de Montréal, coquerelles et rongeurs', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf' },
    { label: 'Service de sécurité incendie de Montréal, sèche-linge', url: 'https://sim.montreal.ca/seche-linges' },
  ],
  text: {
    fr: {
      title: 'Par où entrent les souris et comment boucher les trous',
      description: "Un trou de 6 mm suffit à une souris. Voyez où chercher dans un plex, un condo ou un sous-sol, et quel matériau mettre dans chaque sorte de trou.",
      cardText: "Où chercher les trous, quoi mettre dedans et ce qui revient au propriétaire.",
      heading: 'Par où les souris entrent-elles dans la maison?',
      summary: "Une souris passe dans un trou de 6 mm, la largeur d'un crayon. Cherchez autour des tuyaux, sous les portes et au bas des murs. Mettez de la laine d'acier 00 et du calfeutrant dans les petits trous, du métal ou du ciment dans les gros.",
      sections: [
        {
          heading: "À partir de quelle grosseur un trou laisse passer une souris",
          blocks: [
            "Si un crayon entre, une souris entre. C'est la mesure du [CDC américain](https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html), soit 6 mm. Santé Canada parle plutôt d'une fente de la taille d'une pièce de 10 cents, qui est plus large. Fiez-vous au crayon.",
            "Cherchez aussi en hauteur. Un trou de câble au-dessus des armoires compte autant qu'un trou au plancher. Des crottes fraîches à côté d'une ouverture vous disent par laquelle commencer.",
          ],
        },
        {
          heading: 'Où regarder selon votre logement',
          blocks: [
            {
              table: {
                caption: 'Les endroits à vérifier',
                head: ['Logement', 'Chez vous', 'Dehors et dans les espaces communs'],
                rows: [
                  ['Duplex ou triplex', "Tuyaux qui passent d'un étage à l'autre, plancher des garde-robes", "Porte et fenêtres du sous-sol, bas du revêtement, tour des tuyaux d'eau et de gaz"],
                  ['Condo', 'Dessous des éviers, tour du bain et des conduits de ventilation', 'Garage, local à déchets, trous où passent les tuyaux et les fils'],
                  ['Logement au sous-sol', 'Tour du drain de plancher, coin entre le mur et la dalle', 'Seuil de la porte, cadres de fenêtres, fissures de la fondation'],
                  ['Maison', 'Tour du foyer, vide sanitaire, entretoit', 'Soffites, évents de toit, porte de garage, tour de la sortie de sécheuse'],
                ],
              },
            },
            "Dans un plex, on commence par la plomberie de la cuisine. La liste complète est sur notre page [extermination de souris](pest/mice).",
          ],
        },
        {
          heading: 'Quel matériau pour quel trou',
          blocks: [
            {
              table: {
                caption: 'Quoi mettre dans chaque ouverture',
                head: ['Ouverture', 'Quoi mettre', 'À savoir'],
                rows: [
                  ["Petit trou autour d'un tuyau", "Laine d'acier 00 bien tassée, couverte de calfeutrant", 'Sans calfeutrant, elle rouille et la souris passe sur le côté'],
                  ['Petit trou dans un endroit humide', 'Treillis de cuivre, couvert de calfeutrant', 'Le cuivre ne rouille pas'],
                  ['Trou plus large, de forme irrégulière', 'Lattis métallique à plâtre, couvert de ciment ou de plâtre', "Ses bords coupent, mettez des gants"],
                  ['Trou qui donne sur un vide', 'Plaque de tôle galvanisée, fixée sur tout le tour', 'Se peint comme le mur'],
                  ['Fissure dans la fondation', 'Ciment', 'Vérifiez au ras du sol, là où la terre cache la fente'],
                  ["Bas d'une porte extérieure", "Bas de porte anti-rongeurs, rempli d'un treillis de métal", 'Les souris rongent le caoutchouc ordinaire'],
                  ["Évent d'entretoit ou de vide sanitaire", 'Grillage de métal à mailles de 6 mm, sans calfeutrant', "L'air doit continuer de passer. Vérifiez d'abord qu'aucun animal n'est à l'intérieur"],
                ],
              },
            },
            "La laine d'acier est inflammable. N'en mettez pas dans une prise ni près de la flamme d'un chauffe-eau au gaz. Autour d'un tuyau de fournaise ou de cheminée, laissez faire un technicien.",
          ],
        },
        {
          heading: 'Les ouvertures à ne pas bloquer',
          blocks: [
            {
              list: [
                "Ne bouchez jamais l'entrée d'air ni la sortie des gaz d'une fournaise, d'un chauffe-eau, d'un foyer ou d'une sécheuse au gaz. Du monoxyde de carbone pourrait rester dans la maison. La [Régie du bâtiment du Québec](https://www.rbq.gouv.qc.ca/vous-etes/citoyen/conseils-de-securite/a-la-maison/utilisation-du-propane) donne cette consigne pour le propane, et elle vaut aussi pour le gaz naturel, le mazout et le bois. Si vous ne savez pas à quoi sert un tuyau ou une grille, n'y touchez pas et faites vérifier.",
                "Gardez libres les deux bouches extérieures de l'échangeur d'air. La [SCHL](https://www.cmhc-schl.gc.ca/fr/professionnels/innovation-et-leadership-dans-le-secteur/expertise-de-lindustrie/logement-des-autochtones/creation-et-gestion-de-logements-pour-les-autochtones/solutions-dentretien/lentretien-dun-ventilateur-recuperateur-de-chaleur-) demande d'en enlever les feuilles, la neige et le givre.",
                "Ne posez pas de grillage sur la sortie de sécheuse. Santé Canada en suggère un, mais la charpie s'y accumule, et la [Société d'habitation du Québec](https://cdn-contenu.quebec.ca/cdn-contenu/adm/org/shq/Espacepartenaires/guides/guide-ERP-ACL/guide-realisation-projets-annexe-5-2021.pdf) n'accepte aucune moustiquaire à cet endroit dans les logements de son programme AccèsLogis. Le [service d'incendie](https://sim.montreal.ca/seche-linges) demande de vérifier souvent que la charpie, la neige ou la glace ne bloquent pas le conduit. Calfeutrez le tour, et remplacez un volet qui ferme mal.",
                "Ne calfeutrez pas les chantepleures, ces fentes laissées entre les briques au bas des murs et au-dessus des fenêtres. L'eau sort par là, et l'air y circule. [Garantie de construction résidentielle](https://www.garantiegcr.com/fr/acheteur/leproprioasonaffaire/maconnerie/) demande de les garder dégagées.",
                "Avant de fermer un trou du toit, assurez-vous qu'aucun animal n'y vit. Pour des [chauves-souris](guide/bat-in-house), le [gouvernement du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/quoi-faire-en-presence-de-chauves-souris-dans-un-batiment) recommande d'agir entre octobre et mai. En été, vous enfermeriez les petits. Il est aussi [interdit à Montréal](https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages) de capturer, de déplacer ou de tuer un écureuil ou un raton laveur. On ne s'occupe pas de ces animaux, alors appelez une entreprise spécialisée en faune.",
              ],
            },
          ],
        },
        {
          heading: 'Dans quel ordre travailler',
          blocks: [
            {
              steps: [
                "Posez [des trappes](guide/mouse-traps) le jour où vous commencez. Des souris sont peut-être déjà à l'intérieur. Enlevez aussi les crottes, [sans les balayer](guide/mouse-or-rat-droppings).",
                'Bouchez le tour des tuyaux dans la cuisine, la salle de bain et la salle de lavage.',
                'Sortez faire le tour du bâtiment. Regardez la fondation, puis les portes et les fenêtres.',
                "Gardez le toit pour la fin. Vérifiez d'abord qu'aucun animal ne vit dans l'entretoit.",
                "Après une semaine, cherchez de nouvelles crottes. S'il y en a, il reste un trou ou une souris.",
              ],
            },
            "Si vous entendez gratter mais ne voyez aucun trou, lisez [souris dans les murs](guide/mice-in-walls).",
          ],
        },
        {
          heading: 'Ce que fait le locataire, ce que fait le propriétaire',
          blocks: [
            "À Montréal, le [règlement sur la salubrité](https://portail-m4s.s3.montreal.ca/pdf/reglement_sur_la_salubrite_et_lentretien_des_logements_-_ville_de_montreal.pdf) exige que le toit, les murs extérieurs, la fondation, les portes et les fenêtres soient étanches. La [santé publique](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf) demande au propriétaire de boucher les trous et les fissures du bâtiment.",
            "Si vous louez, écrivez-lui rapidement. Joignez une photo de chaque trou avec un crayon à côté, pour montrer la grosseur. La [Ville de Montréal](https://montreal.ca/demander-une-inspection-dans-un-logement) demande aux locataires de ne pas régler eux-mêmes un problème de vermine, car c'est au propriétaire de faire venir un exterminateur. En attendant, un tampon de laine d'acier autour d'un tuyau peut dépanner. Demandez-lui avant de percer ou de cimenter. S'il ne répond pas, voyez [qui paie et quoi faire](guide/who-pays-exterminator).",
            "[En condo](guide/condo-pests), la structure et les corridors font généralement partie des parties communes, que le [syndicat](https://cdn-contenu.quebec.ca/cdn-contenu/adm/org/shq/Documents/publications/Guide-Explicatif-Mesures-Copropriete-Divise.pdf) doit entretenir.",
            "Quand on traite un logement, on bouche les trous qu'on peut atteindre. L'[inspection est gratuite](quote), et le traitement commence à 120 $, taxes incluses.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que la mousse isolante arrête les souris?',
          answer: "Pas toute seule, parce qu'elles la rongent. Le CDC l'accepte seulement pour tenir la laine d'acier en place dans un petit trou.",
        },
        {
          question: "Peut-on utiliser des tampons à récurer en laine d'acier?",
          answer: "Pour dépanner, oui, selon l'Université de Californie, mais ils peuvent rouiller. L'Université d'État de la Caroline du Nord précise que seul le calibre 00 décourage les rongeurs.",
        },
        {
          question: 'Les souris peuvent-elles monter au troisième étage?',
          answer: "Oui. Une souris grimpe sur un mur rugueux, court le long d'un câble et saute jusqu'à 30 cm. Dans un triplex, elle suit aussi les tuyaux d'un logement à l'autre.",
        },
        {
          question: 'Faut-il attraper toutes les souris avant de boucher les trous?',
          answer: "Non, faites les deux en même temps. Les trous bouchés arrêtent les nouvelles, et les trappes prennent celles qui sont déjà chez vous. Laissez les trappes en place au moins deux semaines.",
        },
      ],
    },
    en: {
      title: 'How mice get in the house and how to seal the gaps',
      description: 'A 6 mm hole is enough for a mouse. See where to look in a plex, a condo or a basement apartment, and which material to use for each kind of gap.',
      cardText: 'Where to look for holes, what to put in them and what is up to the landlord.',
      heading: 'How do mice get into the house?',
      summary: 'A mouse fits through a 6 mm hole, the width of a pencil. Look around pipes, under doors and along the bottom of walls. Use 00 steel wool and caulk in small holes, and metal or cement in large ones.',
      sections: [
        {
          heading: 'How big a mouse hole has to be',
          blocks: [
            'If a pencil fits, so does a mouse. That is the measure the [US CDC](https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html) gives, or 6 mm. Health Canada talks about a crack the size of a dime, which is wider. Go with the pencil.',
            'Look up as well. A cable hole above the cabinets counts as much as a hole at floor level. Fresh droppings beside an opening tell you which one to start with.',
          ],
        },
        {
          heading: 'Where to look in your type of home',
          blocks: [
            {
              table: {
                caption: 'Places to check',
                head: ['Home', 'Inside your unit', 'Outside and in shared spaces'],
                rows: [
                  ['Duplex or triplex', 'Pipes that run from one floor to the next, closet floors', 'Basement door and windows, bottom of the siding, around the water and gas pipes'],
                  ['Condo', 'Under the sinks, around the bathtub and the ventilation ducts', 'Garage, garbage room, holes where pipes and wires go through'],
                  ['Basement apartment', 'Around the floor drain, corner where the wall meets the slab', 'Door sill, window frames, foundation cracks'],
                  ['House', 'Around the fireplace, crawl space, attic', 'Soffits, roof vents, garage door, around the dryer vent'],
                ],
              },
            },
            'In a plex we start with the kitchen plumbing. The full list is on our [mouse extermination](pest/mice) page.',
          ],
        },
        {
          heading: 'Which material for which gap',
          blocks: [
            {
              table: {
                caption: 'What to put in each opening',
                head: ['Opening', 'What to use', 'Good to know'],
                rows: [
                  ['Small hole around a pipe', '00 steel wool packed tight, covered with caulk', 'Without caulk it rusts, and a mouse can work its way around it'],
                  ['Small hole in a damp spot', 'Copper mesh, covered with caulk', 'Copper does not rust'],
                  ['Larger hole with an odd shape', 'Metal lath for plaster, covered with cement or plaster', 'The edges are sharp, so wear gloves'],
                  ['Hole with an empty space behind it', 'Galvanized sheet metal, fastened all the way around', 'You can paint it like the wall'],
                  ['Crack in the foundation', 'Cement', 'Check at ground level, where soil hides the gap'],
                  ['Bottom of an outside door', 'Rodent-proof door sweep, filled with metal mesh', 'Mice chew through ordinary rubber'],
                  ['Attic or crawl space vent', 'Metal screen with 6 mm mesh, no caulk', 'Air still has to get through. First make sure there is no animal inside'],
                ],
              },
            },
            'Steel wool is flammable. Do not put it in an electrical outlet or near the flame of a gas water heater. Around a furnace or chimney pipe, leave the work to a technician.',
          ],
        },
        {
          heading: 'Openings you should not block',
          blocks: [
            {
              list: [
                'Never block the air intake or the exhaust of a furnace, water heater, fireplace or gas dryer. Carbon monoxide could stay in the house. The [Régie du bâtiment du Québec](https://www.rbq.gouv.qc.ca/en/you-are/citizen/safety-advice/at-home/propane-use/) gives this instruction for propane, and it applies to natural gas, oil and wood as well. If you do not know what a pipe or grille is for, leave it alone and have it checked.',
                'Keep both outdoor openings of the air exchanger clear. [CMHC](https://www.cmhc-schl.gc.ca/professionals/industry-innovation-and-leadership/industry-expertise/indigenous-housing/develop-manage-indigenous-housing/maintenance-solutions/how-to-maintain-heat-recovery-ventilator) says to remove leaves, snow and frost from them.',
                "Do not put a screen on the dryer vent. Health Canada suggests one, but lint builds up on it, and the [Société d'habitation du Québec](https://cdn-contenu.quebec.ca/cdn-contenu/adm/org/shq/Espacepartenaires/guides/guide-ERP-ACL/guide-realisation-projets-annexe-5-2021.pdf) (in French) allows none there in homes built under its AccèsLogis program. The [fire department](https://sim.montreal.ca/en/household-dryers) says to check often that lint, snow or ice is not blocking the duct. Caulk around it, and replace a flap that does not close well.",
                'Do not caulk weep holes, the slots left between bricks at the bottom of walls and above windows. Water drains out and air moves through them. The province\'s new-home warranty body, [GCR](https://www.garantiegcr.com/fr/acheteur/leproprioasonaffaire/maconnerie/) (in French), says to keep them clear.',
                'Before you close a hole in the roof, make sure nothing lives there. For [bats](guide/bat-in-house), the [Quebec government](https://www.quebec.ca/en/agriculture-environnement-et-ressources-naturelles/biodiversite/wildlife/living-with-wildlife/what-to-do-when-bats-are-found-in-a-building) recommends doing this between October and May. In summer you would trap the young inside. It is also [illegal in Montreal](https://montreal.ca/en/topics/birds-and-other-wild-animals) to capture, relocate or kill a squirrel or a raccoon. We do not handle these animals, so call a company that specializes in wildlife.',
              ],
            },
          ],
        },
        {
          heading: 'What order to work in',
          blocks: [
            {
              steps: [
                'Set [some traps](guide/mouse-traps) the day you start. There may already be mice inside. Clean up the droppings too, [without sweeping them](guide/mouse-or-rat-droppings).',
                'Seal around the pipes in the kitchen, the bathroom and the laundry room.',
                'Go outside and walk around the building. Look at the foundation, then the doors and windows.',
                'Leave the roof for last. First make sure no animal is living in the attic.',
                'After a week, look for new droppings. If you find any, there is still a hole or a mouse.',
              ],
            },
            'If you hear scratching but cannot find a hole, read [mice in walls](guide/mice-in-walls).',
          ],
        },
        {
          heading: 'What tenants do and what landlords do',
          blocks: [
            'In Montreal, the [housing by-law](https://portail-m4s.s3.montreal.ca/pdf/reglement_sur_la_salubrite_et_lentretien_des_logements_-_ville_de_montreal.pdf) (in French) requires the roof, outside walls, foundation, doors and windows to be weathertight. [Public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf) (in French) asks landlords to fill the holes and cracks in the building.',
            'If you rent, write to your landlord quickly. Send a photo of each hole with a pencil beside it to show the size. The [City of Montreal](https://montreal.ca/en/request-dwelling-inspection) tells tenants not to fix a pest problem themselves, because the landlord has to bring in an exterminator. Meanwhile, a wad of steel wool around a pipe can help. Ask before you drill or use cement. If you get no answer, see [who pays and what to do](guide/who-pays-exterminator).',
            '[In a condo](guide/condo-pests), the structure and the hallways are usually common areas, and the [syndicate](https://cdn-contenu.quebec.ca/cdn-contenu/adm/org/shq/Documents/publications/Guide-Explicatif-Mesures-Copropriete-Divise.pdf) (in French) has to maintain them.',
            'When we treat a home, we seal the holes we can reach. The [inspection is free](quote), and treatment starts at $120, taxes included.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Does spray foam keep mice out?',
          answer: 'Not on its own, because they chew through it. The CDC accepts it only to hold steel wool in place in a small hole.',
        },
        {
          question: 'Can I use steel wool scouring pads?',
          answer: 'As a stopgap, yes, says the University of California, but they can rust. North Carolina State University adds that only the 00 grade deters rodents.',
        },
        {
          question: 'Can mice climb to the third floor?',
          answer: 'Yes. A mouse can climb a rough wall, run along a cable and jump up to 30 cm. In a triplex it also follows the pipes from one apartment to the next.',
        },
        {
          question: 'Do I have to catch every mouse before I seal the holes?',
          answer: 'No, do both at once. The sealed holes stop new mice, and the traps catch the ones already in your home. Keep the traps out for at least two weeks.',
        },
      ],
    },
  },
};

export default sealOutMice;
