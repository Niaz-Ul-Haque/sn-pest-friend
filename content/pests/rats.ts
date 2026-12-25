import type { Pest } from '../types';

const rats: Pest = {
  updated: '2026-12-24',
  related: ['pest/mice', 'guide/get-rid-of-rats', 'guide/keep-rats-away', 'guide/mouse-or-rat-droppings', 'guide/report-rats'],
  sources: [
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
    { label: 'Health Canada, rats and mice', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html' },
    { label: 'CAA-Québec, la souris et le rat', url: 'https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-souris-et-le-rat' },
    { label: 'University of California IPM, rats', url: 'https://ipm.ucanr.edu/home-and-landscape/rats/' },
    { label: 'Cornell University, mouse and rat biology', url: 'https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/rodents/mouse-and-rat-biology-and-behavior' },
    { label: 'Government of Alberta, rat and mouse comparison (PDF)', url: 'https://www.alberta.ca/system/files/custom_downloaded_images/afred-rat-and-mouse-comparison-factsheet.pdf' },
    { label: 'Animal Diversity Web, Rattus norvegicus', url: 'https://animaldiversity.org/accounts/Rattus_norvegicus/' },
  ],
  text: {
    fr: {
      title: 'Exterminateur de rats à Montréal | SN Pest Control',
      description: "Un rat dans le mur, au sous-sol ou dans la cour? Par où il entre, qui doit s'en occuper et comment on ferme l'accès. À partir de 120 $. 514 582-4400.",
      heading: 'Extermination de rats à Montréal',
      summary: "Un rat vu à l'intérieur a trouvé un passage : un drain brisé, un tuyau ou une fissure de 12 mm ou plus. Fermez la porte de la pièce, prenez une photo et appelez-nous. On cherche l'accès, on pose des pièges, puis on bouche le trou.",
      imageCaption: 'Le rat surmulot a le corps trapu et une queue épaisse, un peu plus courte que le corps.',
      facts: [
        { label: 'Taille', value: "Jusqu'à 28 cm sans la queue" },
        { label: 'Crottes', value: "13 à 20 mm, comme un noyau d'olive" },
        { label: 'Actif', value: 'Surtout la nuit' },
        { label: 'Où', value: 'Sous-sol, drains, terriers dehors' },
      ],
      signs: [
        {
          title: "Crottes de la taille d'un noyau d'olive",
          text: "Elles mesurent de 13 à 20 mm. Regardez près du bac de recyclage, des sacs de nourriture pour animaux et le long des murs du sous-sol. Si elles ont plutôt la taille d'un grain de riz, vous avez [des souris](pest/mice).",
        },
        {
          title: 'Bruits dans les murs la nuit',
          text: "Des grattements ou des courses dans un mur ou un plafond après le coucher. Notez l'endroit et l'heure, ça aide à trouver le passage.",
        },
        {
          title: 'Traces de gras',
          text: 'À force de repasser au même endroit, le poil des rats laisse une trace foncée sur les tuyaux, les poutres et le bas des murs.',
        },
        {
          title: 'Marques de dents',
          text: 'Deux rainures côte à côte, de 3,5 à 4 mm de large. Celles des souris font 1 à 2 mm. Un rat ronge le bois, le plastique et même le cuivre.',
        },
        {
          title: 'Trous au pied de la maison',
          text: "Un terrier s'ouvre le long de la fondation, sous un tas de bois ou au bord du jardin. Il a une entrée et une sortie de secours.",
        },
        {
          title: 'Pistes dans la poussière',
          text: 'Des empreintes de 2 à 3 cm, parfois avec la ligne de la queue entre les pattes.',
        },
      ],
      actNow: [
        "Fermez la porte de la pièce et bloquez le bas avec une serviette. Gardez les enfants et les animaux ailleurs. N'essayez pas d'attraper le rat.",
        'Photographiez le rat, ou une crotte à côté d\'une pièce de monnaie, et envoyez-nous la photo [par WhatsApp](whatsapp).',
        'Cherchez les trous de 12 mm ou plus : sous les éviers, autour du drain de plancher, le long de la fondation et sous les portes. Montrez-les au technicien.',
        "Enlevez ce qui les nourrit. Fermez la poubelle, mettez la nourriture pour animaux dans un contenant de métal ou de verre et ne jetez aucun reste de repas dans la toilette ou le broyeur.",
        "Si vous louez, avisez le propriétaire par écrit dès aujourd'hui et gardez une copie du message.",
      ],
      treatment: [
        "On traite un rat dans le logement comme une urgence. Dans le Grand Montréal, comptez de 2 à 4 heures avant notre arrivée. Sur place, on fait le tour du sous-sol, des tuyaux, des drains, des portes et des murs extérieurs pour trouver l'entrée. L'inspection est gratuite et vous avez le prix avant qu'on commence.",
        "On installe des pièges à ressort le long des murs, là où il y a des crottes ou des traces de gras. Si un appât est nécessaire, il est solide et placé dans une station verrouillée. Les rats se méfient des objets nouveaux, alors un piège peut rester vide plusieurs jours. Un suivi peut donc être nécessaire.",
        'Avant notre visite :',
        {
          list: [
            "Dégagez le bas des murs au sous-sol et l'espace sous les éviers.",
            'Gardez chiens et chats dans une pièce fermée.',
            'Notez où et quand vous avez vu ou entendu les rats.',
            'Dites-nous si la Ville ou un voisin creuse près de chez vous.',
          ],
        },
        "Ensuite, on bouche les accès avec du métal, du grillage ou du ciment. Un tuyau d'égout brisé demande aussi un plombier, parce que les rats reviendront tant qu'il restera ouvert. La soumission précise ce qu'on bouche et ce qui revient à un autre entrepreneur.",
        "Surveillez les crottes fraîches pendant les semaines qui suivent. Si les rats reviennent pendant la garantie, en général de 30 à 90 jours, on retourne chez vous sans frais.",
      ],
      identification: [
        "À Montréal, le rat des maisons est le rat surmulot, qu'on appelle aussi rat brun ou rat d'égout. On le voit rarement assez longtemps pour le mesurer. Fiez-vous d'abord aux crottes.",
        {
          table: {
            caption: 'Rat ou souris : les différences',
            head: ['Ce que vous regardez', 'Rat surmulot', 'Souris commune'],
            rows: [
              ['Corps sans la queue', "Jusqu'à 28 cm", '6 à 9,5 cm'],
              ['Queue', 'Un peu plus courte que le corps', 'À peu près aussi longue que le corps'],
              ['Oreilles', 'Petites', 'Grandes'],
              ['Museau', 'Arrondi', 'Pointu'],
              ['Crottes', '13 à 20 mm', '3 à 6 mm'],
              ['Trou nécessaire pour entrer', 'Environ 12 mm', '6 mm'],
            ],
          },
        },
        "Un jeune rat peut passer pour une grosse souris. Regardez la tête : la souris a les oreilles et les yeux plus grands, et le museau plus pointu.",
      ],
      lifecycle: [
        { title: 'Naissance', text: 'La gestation dure de 22 à 24 jours. Une portée compte environ 8 petits.' },
        { title: 'Sevrage', text: 'Les jeunes quittent le nid à 3 ou 4 semaines et cherchent leur propre nourriture.' },
        { title: 'Maturité', text: 'Les mâles peuvent se reproduire vers 3 mois, les femelles vers 4 mois.' },
        { title: 'Adulte', text: 'Une femelle a de 4 à 7 portées par année. En liberté, un rat vit environ 2 ans.' },
      ],
      hidingPlaces: [
        'Au sous-sol et dans le vide sanitaire, derrière des boîtes entassées',
        "Dans les drains et les tuyaux d'égout brisés",
        'Dans un terrier le long de la fondation ou sous la galerie',
        'Sous un tas de bois ou de débris dans la cour',
        'Dans un garage encombré',
        'Dans les faux plafonds du rez-de-chaussée',
      ],
      health: [
        'Les rongeurs peuvent transmettre la leptospirose, la salmonellose et la fièvre par morsure de rat, selon les [CDC américains](https://www.cdc.gov/healthy-pets/rodent-control/index.html). On les attrape par une morsure, par des aliments souillés ou au contact des crottes et de l\'urine. Leur poil et leur salive contiennent aussi des allergènes qui peuvent [aggraver l\'asthme](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf).',
        "Ne balayez pas les crottes sèches et ne passez pas l'aspirateur, parce que la poussière se respire. Mettez des gants, mouillez avec un désinfectant, attendez 10 minutes et ramassez avec du papier. Les étapes complètes sont dans [crottes de souris ou de rat](guide/mouse-or-rat-droppings). Après une morsure, appelez Info-Santé au 811.",
      ],
      prevention: [
        {
          title: 'Bouchez à partir de 6 mm',
          text: 'À cette taille, vous bloquez aussi les souris. Prenez du métal, du grillage ou du ciment. Les rats rongent la mousse isolante et le plastique.',
        },
        {
          title: 'Protégez les drains',
          text: 'CAA-Québec suggère un clapet antiretour sur les conduits du sous-sol. Faites aussi fermer les raccords de plomberie qui ne servent plus.',
        },
        { title: 'Vérifiez le bas des portes', text: 'Un jeune rat passe dans un espace de 12 mm. Un coupe-froid en métal le bloque.' },
        {
          title: 'Dégagez la cour',
          text: "Coupez l'herbe haute et rangez le bois à 30 cm du sol, loin de la maison. D'autres idées dans [comment éloigner les rats](guide/keep-rats-away).",
        },
        {
          title: 'Grillagez le composteur',
          text: "Posez un grillage de métal épais dessous. N'y mettez ni viande, ni œufs, ni produits laitiers.",
        },
        { title: 'Fermez les bacs', text: 'Un couvercle bien ajusté empêche les rats de se nourrir dans vos déchets toute la semaine.' },
      ],
      extraSections: [
        {
          heading: "Égout, cour ou mur : d'où vient le rat?",
          blocks: [
            "L'endroit où vous le voyez donne une bonne idée du chemin qu'il a pris, et donc de ce qu'il faut réparer.",
            {
              table: {
                caption: "L'origine probable selon l'endroit",
                head: ['Vous le voyez', 'Origine probable', 'À vérifier'],
                rows: [
                  ['Au sous-sol, près du drain ou de la toilette', "Un tuyau d'égout brisé ou un raccord inutilisé", "Le raccordement à l'égout, les vieux tuyaux et le clapet antiretour"],
                  ['Dans la cour, sous le cabanon ou la galerie', 'Un terrier', 'La fondation, le composteur, les poubelles et le tas de bois'],
                  ["Dans un mur ou un plafond de plex", 'Un espace autour des tuyaux, parfois chez le voisin', "Le passage des tuyaux entre les étages et le sous-sol commun"],
                ],
              },
            },
            'Un chantier peut aussi les déplacer. Selon la Ville de Montréal, les rats montent à la surface quand un égout est endommagé ou pendant une excavation.',
          ],
        },
        {
          heading: "Ville, propriétaire ou locataire : qui s'en occupe?",
          blocks: [
            {
              table: {
                caption: "Qui agit selon l'endroit",
                head: ['Où sont les rats', 'Qui agit', 'Première étape'],
                rows: [
                  ['Dans un logement loué', 'Le propriétaire', "Avisez-le par écrit. S'il ne fait rien, appelez le 311."],
                  ['Dans votre maison', 'Vous', "Faites venir un exterminateur et réparez le raccordement à l'égout au besoin."],
                  ['Dans un parc ou une ruelle', 'La Ville', 'Appelez le 311.'],
                  ['Dans un restaurant ou une épicerie', "L'Inspection des aliments de la Ville", 'Faites un signalement.'],
                ],
              },
            },
            "Le guide [signaler des rats à Montréal](guide/report-rats) donne la marche à suivre. Pour les cas où un locataire peut devoir payer, voyez [qui paie l'exterminateur](guide/who-pays-exterminator).",
          ],
        },
        {
          heading: 'Les règles sur le poison à rats',
          blocks: [
            "Depuis 2022, la Ville de Montréal interdit aux citoyens d'acheter et d'utiliser les produits qui contiennent [six rodenticides](https://montreal.ca/sujets/utilisation-des-pesticides) : brodifacoum, bromadiolone, brométhaline, chlorophacinone, diféthialone et phosphine. Un exterminateur n'a pas le droit de s'en servir non plus. Pour appliquer un autre raticide dehors, il lui faut un permis annuel de la Ville. Elle n'en exige pas à l'intérieur ni dans les égouts.",
            "Le Québec impose aussi ses règles aux entreprises. Le raticide doit être solide et placé dans [un piège qui empêche tout contact](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf) avec une personne ou un animal domestique.",
            "Un raticide ne ferme pas le trou par où ils entrent. Santé Canada recommande de ne jamais s'en servir comme seule méthode.",
          ],
        },
      ],
      faqs: [
        {
          question: "Si je vois un rat, est-ce qu'il y en a d'autres?",
          answer: "C'est possible, mais une seule observation ne suffit pas pour le savoir. Cherchez des crottes fraîches, des traces de gras et des bruits la nuit. Si ces signes continuent après une première prise, il en reste.",
        },
        {
          question: 'Est-ce qu\'un rat peut sortir de la toilette?',
          answer: "Oui. Le rat surmulot nage très bien et peut remonter par un égout ou un tuyau brisé. [Fermez le couvercle et la porte](guide/rat-in-toilet), puis appelez-nous. Il faut ensuite faire vérifier le raccordement à l'égout, qui relève du propriétaire.",
        },
        {
          question: 'Combien de temps faut-il pour se débarrasser des rats?',
          answer: "Ça dépend surtout de l'accès. Les rats peuvent éviter un piège pendant des jours ou des semaines, et un tuyau brisé en laisse entrer d'autres tant qu'il n'est pas réparé. On considère que c'est réglé après une semaine sans prise ni nouveau signe.",
        },
        {
          question: 'Combien coûte un exterminateur de rats à Montréal?',
          answer: "À partir de 120 $ pour un logement, taxes incluses. Une maison, une infestation avancée ou des trous à boucher dans la fondation font monter le montant. Voyez la page des [prix](prices) ou appelez au 514 582-4400.",
        },
        {
          question: 'Les ultrasons, la menthe ou un chat éloignent-ils les rats?',
          answer: "Non. L'Université de Californie note que les rats s'habituent vite aux sons répétés et qu'aucun répulsif ne règle le problème plus que très brièvement. Un chat ne suffit pas non plus. Achetez plutôt des pièges et du grillage.",
        },
        {
          question: 'Est-ce que je dois sortir pendant le traitement?',
          answer: "Pas pour un piège ou un trou à boucher. Si on applique un pesticide, les personnes et les animaux doivent être à l'extérieur, et le technicien vous dit quand rentrer.",
        },
      ],
    },
    en: {
      title: 'Rat exterminator in Montreal | SN Pest Control',
      description: 'Rat in the wall, the basement or the yard? See how it got in, who has to deal with it and how we close the gap. From $120, taxes included. 514 582-4400.',
      heading: 'Rat extermination in Montreal',
      summary: 'A rat inside your home came through an opening: a broken drain, a pipe gap or a crack of 12 mm or more. Shut the door to that room, take a photo and call us. We find the way in, set traps and then close the hole.',
      imageCaption: 'The Norway rat has a stocky body and a thick tail slightly shorter than the body.',
      facts: [
        { label: 'Size', value: 'Up to 28 cm without the tail' },
        { label: 'Droppings', value: '13 to 20 mm, like an olive pit' },
        { label: 'Active', value: 'Mostly at night' },
        { label: 'Where', value: 'Basements, drains, burrows outside' },
      ],
      signs: [
        {
          title: 'Droppings the size of an olive pit',
          text: 'They measure 13 to 20 mm. Look near the recycling bin, bags of pet food and along basement walls. If they are closer to a grain of rice, you have [mice](pest/mice).',
        },
        {
          title: 'Noise in the walls at night',
          text: 'Scratching or running in a wall or ceiling after you go to bed. Write down where and when, because it helps us find their route.',
        },
        {
          title: 'Greasy smudges',
          text: 'Rats use the same paths over and over. Their fur leaves a dark mark on pipes, beams and the bottom of walls.',
        },
        {
          title: 'Tooth marks',
          text: 'Two grooves side by side, 3.5 to 4 mm wide. Mouse marks are 1 to 2 mm. Rats chew wood, plastic and even copper.',
        },
        {
          title: 'Holes beside the house',
          text: 'A burrow opens along the foundation, under a woodpile or at the edge of a garden. It has an entrance and an escape hole.',
        },
        {
          title: 'Tracks in the dust',
          text: 'Footprints 2 to 3 cm long, sometimes with a line between them where the tail dragged.',
        },
      ],
      actNow: [
        'Close the door to the room and block the gap at the bottom with a towel. Keep children and pets out. Do not try to catch the rat.',
        'Take a photo of the rat, or of a dropping next to a coin, and send it to us [on WhatsApp](whatsapp).',
        'Look for holes of 12 mm or more: under sinks, around the floor drain, along the foundation and under doors. Show them to the technician.',
        'Take away the food. Close the garbage, put pet food in a metal or glass container and keep food scraps out of the toilet and garburator.',
        'If you rent, tell your landlord in writing today and keep a copy of the message.',
      ],
      treatment: [
        'A rat inside your home is an emergency, so expect us in 2 to 4 hours in Greater Montreal. We go over the basement, pipes, drains, doors and outside walls to find the way in. The inspection is free, and you get the price before we start.',
        'We set snap traps along the walls where there are droppings or greasy smudges. If bait is needed, it is solid and goes in a locked station. Rats are wary of new objects, so a trap can sit empty for days. That is one reason a follow-up visit may be needed.',
        'Before we arrive:',
        {
          list: [
            'Clear the base of the basement walls and the space under the sinks.',
            'Keep dogs and cats in a closed room.',
            'Write down where and when you saw or heard the rats.',
            'Tell us if the City or a neighbour is digging nearby.',
          ],
        },
        'Once the traps are set, we close the openings with metal, hardware cloth or cement. A broken sewer pipe also needs a plumber, because rats will keep coming until it is fixed. The quote says what we seal and what is a job for another contractor.',
        'Watch for fresh droppings in the following weeks. If rats return during the warranty, usually 30 to 90 days, we come back at no charge.',
      ],
      identification: [
        'The rat you find in Montreal homes is the Norway rat, also called the brown rat or sewer rat. You will rarely see it long enough to judge its size, so go by the droppings first.',
        {
          table: {
            caption: 'Rat or mouse: the differences',
            head: ['What to look at', 'Norway rat', 'House mouse'],
            rows: [
              ['Body without the tail', 'Up to 28 cm', '6 to 9.5 cm'],
              ['Tail', 'Slightly shorter than the body', 'About as long as the body'],
              ['Ears', 'Small', 'Large'],
              ['Nose', 'Blunt', 'Pointed'],
              ['Droppings', '13 to 20 mm', '3 to 6 mm'],
              ['Hole it needs to get in', 'About 12 mm', '6 mm'],
            ],
          },
        },
        'A young rat can pass for a big mouse. Look at the head: a mouse has larger ears and eyes and a more pointed nose.',
      ],
      lifecycle: [
        { title: 'Birth', text: 'Gestation takes 22 to 24 days. A litter has about 8 pups.' },
        { title: 'Weaning', text: 'The young leave the nest at 3 to 4 weeks and start finding their own food.' },
        { title: 'Maturity', text: 'Males can breed at about 3 months and females at about 4 months.' },
        { title: 'Adult', text: 'A female has 4 to 7 litters a year. A wild rat lives about 2 years.' },
      ],
      hidingPlaces: [
        'In the basement or crawl space, behind stacked boxes',
        'In drains and broken sewer pipes',
        'In a burrow along the foundation or under the porch',
        'Under a pile of wood or debris in the yard',
        'In a cluttered garage',
        'Above the ceiling tiles on the ground floor',
      ],
      health: [
        'Rodents can spread leptospirosis, salmonellosis and rat-bite fever, according to the US [CDC](https://www.cdc.gov/healthy-pets/rodent-control/index.html). People catch them from a bite, from contaminated food or from contact with droppings and urine. Rat hair and saliva also carry allergens that can [make asthma worse](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf).',
        'Do not sweep or vacuum dry droppings, because the dust gets into the air you breathe. Put on gloves, soak the droppings with disinfectant, wait 10 minutes and pick them up with paper towels. The full steps are in [mouse or rat droppings](guide/mouse-or-rat-droppings). After a bite, call Info-Santé at 811.',
      ],
      prevention: [
        {
          title: 'Seal anything over 6 mm',
          text: 'At that size you stop mice too. Use metal, hardware cloth or cement. Rats chew through spray foam and plastic.',
        },
        {
          title: 'Protect the drains',
          text: 'CAA-Québec suggests a backwater valve on basement drain lines. Have any unused plumbing connection capped as well.',
        },
        { title: 'Check under the doors', text: 'A young rat fits through a 12 mm gap. Metal weatherstripping blocks it.' },
        {
          title: 'Clear the yard',
          text: 'Cut tall grass and store firewood 30 cm off the ground, away from the house. There is more in [how to keep rats away](guide/keep-rats-away).',
        },
        { title: 'Screen the composter', text: 'Put thick metal mesh underneath. Keep meat, eggs and dairy out of the compost.' },
        { title: 'Close the bins', text: 'A lid that fits tightly keeps rats from feeding on your garbage all week.' },
      ],
      extraSections: [
        {
          heading: 'Sewer, yard or wall: where is the rat coming from?',
          blocks: [
            'Where you see it is a good clue to the route it took, and so to what needs repair.',
            {
              table: {
                caption: 'Likely origin by location',
                head: ['Where you see it', 'Likely origin', 'What to check'],
                rows: [
                  ['In the basement, near the drain or toilet', 'A broken sewer pipe or an unused connection', 'The sewer connection, old pipes and the backwater valve'],
                  ['In the yard, under the shed or porch', 'A burrow', 'The foundation, composter, garbage bins and woodpile'],
                  ['In a wall or ceiling of a plex', "A gap around pipes, sometimes in the neighbour's unit", 'Where pipes pass between floors, and the shared basement'],
                ],
              },
            },
            'Construction can move them too. The City of Montreal says rats come to the surface when a sewer is damaged or during excavation work.',
          ],
        },
        {
          heading: 'City, landlord or tenant: who deals with it?',
          blocks: [
            {
              table: {
                caption: 'Who acts, by location',
                head: ['Where the rats are', 'Who acts', 'First step'],
                rows: [
                  ['In a rented home', 'The landlord', 'Notify them in writing. If nothing happens, call 311.'],
                  ['In a house you own', 'You', 'Call an exterminator and repair the sewer connection if needed.'],
                  ['In a park or alley', 'The City', 'Call 311.'],
                  ['In a restaurant or grocery store', "The City's food inspection division", 'Report it.'],
                ],
              },
            },
            'Our guide on [reporting rats in Montreal](guide/report-rats) has the steps. For cases where a tenant may have to pay, see [who pays the exterminator](guide/who-pays-exterminator).',
          ],
        },
        {
          heading: 'The rules on rat poison',
          blocks: [
            'Since 2022, Montreal residents cannot buy or use products that contain [six rodenticides](https://montreal.ca/en/topics/using-pesticides): brodifacoum, bromadiolone, bromethalin, chlorophacinone, difethialone and phosphine. Exterminators may not use them either. To use any other rodenticide outdoors, an exterminator needs a yearly City permit. The City does not require one indoors or in sewers.',
            'Quebec has its own rules for companies. Rodent bait has to be solid and placed in [a device that prevents any contact](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf) with people or pets.',
            'Poison does not close the hole they came in through. Health Canada says bait should never be the only method you use.',
          ],
        },
      ],
      faqs: [
        {
          question: 'If I see one rat, are there more?',
          answer: 'Possibly, and one sighting cannot tell you. Look for fresh droppings, greasy smudges and noise at night. If those continue after the first catch, there are more.',
        },
        {
          question: 'Can a rat come up through the toilet?',
          answer: 'Yes. Norway rats are strong swimmers and can come up through a sewer or a broken pipe. [Close the lid and the door](guide/rat-in-toilet), then call us. After that, have the sewer connection checked, which is the owner\'s responsibility.',
        },
        {
          question: 'How long does it take to get rid of rats?',
          answer: 'It mostly depends on how they get in. Rats can avoid a trap for days or weeks, and a broken pipe keeps letting others in until it is repaired. We consider it done after a week with no catch and no new signs.',
        },
        {
          question: 'How much does a rat exterminator cost in Montreal?',
          answer: 'From $120 for an apartment, taxes included. The price goes up for a house, a heavier infestation or holes in the foundation. See our [prices](prices) or call 514 582-4400.',
        },
        {
          question: 'Do ultrasonic devices, peppermint or a cat keep rats away?',
          answer: 'No. The University of California notes that rats quickly get used to repeated sounds and that no repellent solves the problem for more than a very short time. A cat is not enough either. Buy traps and hardware cloth instead.',
        },
        {
          question: 'Do I have to leave during treatment?',
          answer: 'Not for traps or sealing. If we apply a pesticide, people and pets must be out, and the technician tells you when you can go back in.',
        },
      ],
    },
  },
};

export default rats;
