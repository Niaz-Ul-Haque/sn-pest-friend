import type { Guide } from '../types';

const cockroachesInAppliances: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'cockroaches',
  related: ['pest/cockroaches', 'guide/get-rid-of-cockroaches', 'guide/cockroach-eggs', 'guide/moving-day', 'guide/prepare-cockroach-treatment'],
  sources: [
    { label: 'University of Kentucky Entomology, cockroach elimination', url: 'https://entomology.mgcafe.uky.edu/ef614' },
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: 'Santé publique de Montréal, coquerelles', url: 'https://santepubliquemontreal.ca/conseils-et-prevention/conseils/coquerelles-blattes' },
    { label: 'Hydro-Québec, situations dangereuses à la maison', url: 'https://www.hydroquebec.com/securite/electricite-risques/situations-dangereuses-maison.html' },
    { label: 'Ville de Montréal, collecte des encombrants', url: 'https://montreal.ca/articles/quoi-deposer-la-collecte-des-encombrants-et-residus-de-construction-100924' },
    { label: 'Journal of Economic Entomology, cockroaches in a high-rise (2019)', url: 'https://doi.org/10.1093/jee/toz128' },
  ],
  text: {
    fr: {
      title: 'Coquerelles dans le frigo, le micro-ondes ou la console',
      description: "Où elles se cachent dans chaque appareil, comment nettoyer sans danger, où mettre l'appât, et quoi faire avant de déménager ou de jeter un électro.",
      cardText: "Où regarder dans chaque appareil, et quoi faire sans l'ouvrir.",
      heading: 'Que faire quand il y a des coquerelles dans les électros?',
      summary: "Débranchez l'appareil, aspirez autour, nettoyez la graisse et l'eau, puis placez une station d'appât fermée derrière ou en dessous. Les coquerelles sortent manger et meurent. N'ouvrez pas le boîtier et ne vaporisez rien dedans. Jetez l'appareil seulement s'il est défectueux ou si l'appât échoue.",
      sections: [
        {
          heading: 'Pourquoi elles vont là',
          blocks: [
            "Un moteur ou un circuit garde l'appareil tiède, il y fait noir et la nourriture est à côté. Dans une tour de 188 logements au New Jersey, les pièges placés près de la cuisinière et du frigo en ont pris [plus que ceux du dessous de l'évier et de la salle de bain](https://doi.org/10.1093/jee/toz128).",
            "La coquerelle germanique s'installe dans les électros de cuisine, mais aussi dans les réveils et d'autres appareils électroniques, dit l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef614). Si vous en trouvez surtout dans la télé ou la console, loin de la cuisine, c'est peut-être la [coquerelle à bandes brunes](guide/identify-cockroaches), et il faut alors chercher dans toutes les pièces.",
          ],
        },
        {
          heading: 'Où regarder, appareil par appareil',
          blocks: [
            "Regardez la nuit, avec une lampe de poche, quand la cuisine est éteinte depuis un moment. Cherchez des points noirs comme du poivre, des peaux vides et un [étui d'œufs](guide/cockroach-eggs) beige de 8 mm.",
            {
              table: {
                caption: "Les cachettes et ce que vous pouvez faire vous-même",
                head: ['Appareil', 'Où regarder', 'Quoi faire'],
                rows: [
                  ['Frigo', "Autour du moteur, à l'arrière, et près du bac qui recueille l'eau", "Videz et lavez le bac. Aspirez la poussière à l'arrière"],
                  ['Cuisinière', 'Tiroir du bas, dessous et côtés graisseux', "Dégraissez les côtés que vous pouvez atteindre. Ne tirez pas un appareil au gaz"],
                  ['Lave-vaisselle', 'Dessous, derrière la plaque du bas et le long des tuyaux', 'Coupez le disjoncteur. Nettoyez le filtre et le joint de la porte'],
                  ['Micro-ondes', "Dessous, derrière et dans les fentes d'aération", "Lavez l'intérieur et le dessous. Gardez le boîtier fermé"],
                  ['Cafetière, grille-pain', "Base, réservoir d'eau et tiroir à miettes", "Videz l'eau et les miettes chaque soir"],
                  ['Console, routeur, télé', "Dessous et fentes d'aération", "Aspirez les fentes de l'extérieur"],
                ],
              },
            },
            "L'arrière du frigo est à nettoyer même sans coquerelles. Le [gouvernement du Québec](https://www.quebec.ca/securite-situations-urgence/securite-incendie/prevenir-incendie/prevenir-les-risques-dincendie-en-lien-avec-les-appareils-electriques) avertit que la poussière et la graisse peuvent y prendre feu.",
          ],
        },
        {
          heading: 'Nettoyer et traiter sans danger',
          blocks: [
            {
              steps: [
                "Débranchez en tirant sur la fiche, comme le demande [Hydro-Québec](https://www.hydroquebec.com/securite/electricite-risques/situations-dangereuses-maison.html). Pour une cuisinière électrique ou un lave-vaisselle, coupez le disjoncteur. Laissez refroidir. Pour le frigo, gardez la porte fermée et faites vite.",
                'Mettez un masque et des gants, puis aspirez les coquerelles, les crottes et les étuis. Plongez le sac dans de l\'eau savonneuse.',
                "Essuyez avec un linge à peine humide et du savon à vaisselle. Laissez sécher complètement avant de rebrancher.",
                "Glissez une station d'appât fermée derrière ou sous l'appareil, contre le mur, hors de portée des enfants et des animaux.",
                'Placez un piège collant à côté et comptez les prises chaque semaine.',
              ],
            },
            "Une station d'appât est un pesticide. Prenez-en une qui porte un numéro d'homologation de Santé Canada et suivez l'étiquette. Si vous louez, avisez d'abord le propriétaire, parce que la santé publique de Montréal déconseille de traiter soi-même son logement.",
            "L'appât n'attire pas de loin, alors il doit être tout près. Santé Canada compte [de 48 à 96 heures](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html) entre le repas et la mort. Un étui d'œufs peut éclore plus tard, donc laissez l'appât au moins un mois et le piège au moins trois mois.",
            "Ne mettez ni aérosol ni poudre dans l'appareil. L'acide borique peut abîmer les composants, selon l'Université du Kentucky, et un aérosol repousse les coquerelles de l'appât. N'ouvrez pas le boîtier d'un micro-ondes. Les réparations reviennent à un [réparateur qualifié](https://www.cchst.ca/oshanswers/phys_agents/microwave_ovens.html).",
          ],
        },
        {
          heading: 'Déménager avec ces appareils',
          blocks: [
            "La [santé publique de Montréal](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/coquerelles-blattes) conseille de vérifier les électros, les meubles et la nourriture avant de partir et avant d'emménager.",
            {
              list: [
                "Faites commencer le traitement au moins un mois avant la date, et dites aux déménageurs ce que vous avez trouvé.",
                "Emballez les petits appareils dans des bacs de plastique fermés. Le carton leur offre des cachettes.",
                "Un grille-pain ou une cafetière, débranchés et vidés, peuvent aller au congélateur dans un sac scellé, à -8 °C ou moins, pendant au moins 24 heures et de préférence une semaine. Pour une console, demandez d'abord au fabricant.",
                "Au nouveau logement, gardez un piège à côté de chaque appareil pendant trois mois.",
                "Avant d'acheter un frigo ou un micro-ondes usagé, regardez à l'arrière et en dessous avec une lampe.",
              ],
            },
          ],
        },
        {
          heading: 'Quand jeter un appareil',
          blocks: [
            "Remplacez-le ou faites-le réparer si le fil est endommagé ou s'il fonctionne mal. Pensez-y aussi s'il en sort encore après un mois d'appât frais. Si l'électro appartient au propriétaire, écrivez-lui avant de le sortir.",
            {
              list: [
                "Un petit appareil va dans un sac bien scellé. Écrivez « coquerelles » dessus, pour que personne ne le ramasse.",
                "Le grille-pain, la cuisinière et la laveuse vont à la [collecte des encombrants](https://montreal.ca/articles/quoi-deposer-la-collecte-des-encombrants-et-residus-de-construction-100924). Démontez la porte de la cuisinière.",
                "Le frigo et le congélateur n'y vont pas, à cause de leur gaz réfrigérant. La Ville renvoie au détaillant, à GoRecycle ou à l'écocentre.",
                "La console, le routeur et la télé vont à un point de dépôt pour produits électroniques.",
              ],
            },
            "Jeter un appareil ne règle pas le reste. S'il y en avait dans le micro-ondes, il y en a probablement dans les armoires. Notre [traitement contre les coquerelles](pest/cockroaches) commence à 120 $, taxes incluses, et l'inspection est gratuite. Notez les appareils touchés pour le technicien.",
          ],
        },
      ],
      faqs: [
        {
          question: "J'ai vu une coquerelle dans le lave-vaisselle. Est-ce que je relave tout?",
          answer: "Oui, relavez ce qui s'y trouvait. La santé publique de Montréal dit que des bactéries se transmettent rarement par la nourriture contaminée, mais ça arrive. Coupez le disjoncteur, puis mettez l'appât sous l'appareil ou derrière la plaque du bas, jamais dans la cuve.",
        },
        {
          question: "Est-ce que je peux utiliser l'appareil pendant le traitement?",
          answer: "Oui, une fois qu'il est propre, sec et rebranché, si l'appât est resté à l'extérieur. Videz les miettes du grille-pain et l'eau de la cafetière après chaque usage. Si le technicien a vaporisé un produit derrière, attendez l'heure qu'il vous a donnée avant d'y toucher.",
        },
        {
          question: 'Peut-on faire marcher le four ou le micro-ondes pour les tuer?',
          answer: "Non. Celles qui vivent dans le boîtier ou l'isolant ne sont pas là où la nourriture chauffe. Nettoyez l'intérieur et laissez l'appât faire le travail dehors.",
        },
        {
          question: 'Le frigo appartient au propriétaire. Qui paie?',
          answer: "Avisez-le par écrit, avec une photo, avant de nettoyer ou de remplacer quoi que ce soit. C'est habituellement lui qui fait venir l'exterminateur. Notre guide explique [qui paie](guide/who-pays-exterminator). Si vous n'êtes pas certain de l'insecte, [envoyez-nous la photo](whatsapp).",
        },
      ],
    },
    en: {
      title: 'Cockroaches in the fridge, dishwasher or microwave',
      description: 'Where cockroaches hide in each appliance, how to clean one safely, where to put the bait, and what to do before you move or throw an appliance out.',
      cardText: 'Where to look in each appliance, and what to do without opening it.',
      heading: 'What to do about cockroaches in your appliances',
      summary: 'Unplug the appliance, vacuum around it, clean up grease and water, then put a closed bait station behind or under it. The cockroaches come out to eat and die. Do not open the casing or spray inside. Throw the appliance out only if it is faulty or the bait fails.',
      sections: [
        {
          heading: 'Why they go there',
          blocks: [
            'A motor or a circuit keeps the appliance warm, it is dark inside, and food is close by. In a 188-unit high-rise in New Jersey, traps beside the stove and fridge caught [more than traps under the sink or in the bathroom](https://doi.org/10.1093/jee/toz128).',
            "German cockroaches settle in kitchen appliances, and also in clocks and other electronics, says the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef614). If you find them mostly in the TV or the console, far from the kitchen, they may be [brown-banded cockroaches](guide/identify-cockroaches), and then you have to look in every room.",
          ],
        },
        {
          heading: 'Where to look, appliance by appliance',
          blocks: [
            'Look at night with a flashlight, once the kitchen has been dark for a while. Check for black specks like pepper, empty skins and a beige [egg case](guide/cockroach-eggs) 8 mm long.',
            {
              table: {
                caption: 'Hiding places and what you can do yourself',
                head: ['Appliance', 'Where to look', 'What to do'],
                rows: [
                  ['Fridge', 'Around the motor at the back, and near the pan that collects water', 'Empty and wash the pan. Vacuum the dust at the back'],
                  ['Stove', 'Bottom drawer, underneath and greasy sides', 'Degrease the sides you can reach. Do not pull out a gas stove'],
                  ['Dishwasher', 'Underneath, behind the bottom panel and along the pipes', 'Turn off the breaker. Clean the filter and the door seal'],
                  ['Microwave', 'Underneath, behind and in the air vents', 'Wash the inside and the underside. Keep the casing closed'],
                  ['Coffee maker, toaster', 'Base, water tank and crumb tray', 'Empty the water and crumbs every evening'],
                  ['Console, router, TV', 'Underneath and in the air vents', 'Vacuum the vents from the outside'],
                ],
              },
            },
            'The back of the fridge needs cleaning even without cockroaches. The [Quebec government](https://www.quebec.ca/securite-situations-urgence/securite-incendie/prevenir-incendie/prevenir-les-risques-dincendie-en-lien-avec-les-appareils-electriques) (in French) warns that dust and grease there can catch fire.',
          ],
        },
        {
          heading: 'Cleaning and treating it safely',
          blocks: [
            {
              steps: [
                'Unplug it by pulling on the plug, as [Hydro-Québec](https://www.hydroquebec.com/safety/electricity-risks/dangerous-situations-home.html) asks. For an electric stove or a dishwasher, turn off the breaker. Let it cool down. For a fridge, keep the door closed and work quickly.',
                'Put on a mask and gloves, then vacuum up the cockroaches, droppings and egg cases. Drop the bag in soapy water.',
                'Wipe with a barely damp cloth and dish soap. Let it dry completely before you plug it back in.',
                'Slide a closed bait station behind or under the appliance, against the wall, out of reach of children and pets.',
                'Put a sticky trap beside it and count the catch every week.',
              ],
            },
            'A bait station is a pesticide. Pick one with a Health Canada registration number and follow the label. If you rent, tell your landlord first, because Montreal public health advises against treating your home yourself.',
            'Bait does not draw them from far away, so it has to be close. Health Canada gives [48 to 96 hours](https://www.canada.ca/en/health-canada/services/pest-control-tips/cockroaches.html) between the meal and death. An egg case can hatch later, so leave the bait for at least a month and the trap for at least three.',
            'Do not put spray or powder inside the appliance. Boric acid can damage the components, according to the University of Kentucky, and a spray drives cockroaches away from the bait. Do not open the casing of a microwave. Repairs are for a [qualified service person](https://www.ccohs.ca/oshanswers/phys_agents/microwave_ovens.html).',
          ],
        },
        {
          heading: 'Moving with these appliances',
          blocks: [
            '[Montreal public health](https://ccsmtl.gouv.qc.ca/sites/ciussscsmtl/files/media/document/CP_Coquerelles_Cockroaches.pdf) advises checking appliances, furniture and food before you leave and before you settle in.',
            {
              list: [
                'Get the treatment started at least a month before the date, and tell the movers what you found.',
                'Pack small appliances in closed plastic bins. Cardboard gives cockroaches places to hide.',
                'A toaster or coffee maker, unplugged and emptied, can go in the freezer in a sealed bag, at -8 °C or colder, for at least 24 hours and preferably a week. For a console, ask the manufacturer first.',
                'In the new place, keep a trap beside each appliance for three months.',
                'Before you buy a used fridge or microwave, check the back and the underside with a flashlight.',
              ],
            },
          ],
        },
        {
          heading: 'When to throw one out',
          blocks: [
            'Replace it or have it repaired if the cord is damaged or it does not work properly. Consider it too if cockroaches are still coming out after a month of fresh bait. If the appliance belongs to your landlord, write to them before you take it out.',
            {
              list: [
                'A small appliance goes in a tightly sealed bag. Write "cockroaches" on it so nobody picks it up.',
                'Toasters, stoves and washers go in the [bulky item collection](https://montreal.ca/en/articles/items-can-be-disposed-bulky-objects-and-construction-material-100924). Take the door off the stove.',
                'Fridges and freezers do not, because of their refrigerant gas. The City points you to the retailer, GoRecycle or the ecocentre.',
                'Consoles, routers and TVs go to an electronics drop-off point.',
              ],
            },
            'Throwing out one appliance leaves the rest. If they were in the microwave, they are probably in the cupboards too. Our [cockroach treatment](pest/cockroaches) starts at $120, taxes included, and the inspection is free. Note which appliances are affected for the technician.',
          ],
        },
      ],
      faqs: [
        {
          question: 'I saw a cockroach in the dishwasher. Do I rewash everything?',
          answer: 'Yes, rewash whatever was in it. Montreal public health says bacteria are passed on through contaminated food only rarely, but it happens. Turn off the breaker, then put the bait under the dishwasher or behind the bottom panel, never in the tub.',
        },
        {
          question: 'Can I use the appliance during the treatment?',
          answer: 'Yes, once it is clean, dry and plugged back in, as long as the bait stayed on the outside. Empty the crumbs from the toaster and the water from the coffee maker after each use. If the technician sprayed something behind it, wait until the time you were given before you touch it.',
        },
        {
          question: 'Can I run the oven or microwave to kill them?',
          answer: 'No. The ones living in the casing or the insulation are not where the food heats up. Clean the inside and let the bait do its work outside.',
        },
        {
          question: 'The fridge belongs to my landlord. Who pays?',
          answer: 'Tell them in writing, with a photo, before you clean or replace anything. The landlord is usually the one who brings in the exterminator. Our guide explains [who pays](guide/who-pays-exterminator). If you are not sure what the insect is, [send us the photo](whatsapp).',
        },
      ],
    },
  },
};

export default cockroachesInAppliances;
