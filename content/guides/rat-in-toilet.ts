import type { Guide } from '../types';

const ratInToilet: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'rats',
  related: ['pest/rats', 'guide/keep-rats-away', 'guide/report-rats', 'guide/rat-burrows', 'guide/who-pays-exterminator'],
  sources: [
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
    { label: "Ville de Montréal, réparation d'un branchement d'égout", url: 'https://montreal.ca/demarches/demander-la-reparation-dun-branchement-degout' },
    { label: 'Ville de Montréal, clapet antiretour', url: 'https://montreal.ca/articles/clapet-antiretour-la-cle-pour-prevenir-refoulement-degout-et-inondation-27249' },
    { label: 'King County Public Health, Keep Rats Out of Your Toilet', url: 'https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/getting-rid-of-rats-mice/keep-rats-out-of-toilet-sewer' },
    { label: 'University of California, Rats', url: 'https://ipm.ucanr.edu/home-and-landscape/rats/' },
    { label: 'Agence de la santé publique du Canada, prévention des hantavirus', url: 'https://www.canada.ca/fr/sante-publique/services/maladies/hantavirus/prevention-infection-hantavirus.html' },
  ],
  text: {
    fr: {
      title: 'Rat dans la toilette : que faire tout de suite',
      description: "Fermez le couvercle, puis la porte. Comment un rat remonte jusqu'à la cuvette, qui appeler en premier et qui répare le tuyau d'égout à Montréal.",
      cardText: "Les dix premières minutes, puis comment trouver l'ouverture dans le tuyau.",
      heading: 'Il y a un rat dans ma toilette, que faire?',
      summary: "Fermez le couvercle et sortez les enfants et les animaux. Avec du savon à vaisselle et la chasse, le rat repart d'habitude par où il est venu. S'il reste là ou sort de la cuvette, fermez la porte et appelez un exterminateur. Faites ensuite inspecter l'égout par un plombier.",
      sections: [
        {
          heading: 'Les dix premières minutes',
          blocks: [
            {
              steps: [
                "Rabattez le couvercle pour que le rat ne puisse pas sauter hors de la cuvette.",
                "Sortez les enfants et les animaux de la pièce. N'essayez pas de prendre le rat, même avec des gants.",
                "Entrouvrez le couvercle juste assez pour verser du savon à vaisselle liquide dans l'eau, puis refermez. Le savon dégraisse son poil, et le rat flotte moins bien. Si vous aimez mieux ne pas rouvrir, passez à la dernière étape.",
                "Tirez la chasse avec le couvercle fermé, plusieurs fois s'il le faut.",
                "S'il est toujours là, laissez le couvercle fermé, fermez la porte et appelez.",
              ],
            },
            "Le savon et la chasse viennent du service de santé publique du [comté de King](https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/getting-rid-of-rats-mice/keep-rats-out-of-toilet-sewer), à Seattle, qui reçoit ce genre d'appel. Si le rat a déjà sauté de la cuvette, gardez-le enfermé dans la salle de bain et posez-y une trappe à rat. Notre guide sur [les rats dans un logement](guide/get-rid-of-rats) explique où la placer. Après une morsure, appelez Info-Santé au 811.",
            "Si vous louez, avertissez votre propriétaire tout de suite. Au 514 582-4400, on répond 24 heures sur 24, et un rat dans un logement est une urgence : comptez de 2 à 4 heures dans le Grand Montréal.",
          ],
        },
        {
          heading: "Comment il est monté jusque-là",
          blocks: [
            "Les rats nagent dans les égouts et ressortent par une toilette ou un drain brisé, selon l'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/rats/). Le comté de King explique qu'ils suivent l'odeur de la nourriture dans les tuyaux et qu'une grosse pluie peut les pousser vers la maison. Le tuyau de la cuisine est trop étroit pour eux, alors ils montent par la toilette.",
            {
              table: {
                caption: "Par où un rat passe de l'égout à la maison",
                head: ["L'ouverture", 'Ce qui peut vous mettre sur la piste', 'Qui la ferme'],
                rows: [
                  ["Tuyau d'égout brisé sous le terrain", 'Un [trou près de la fondation](guide/rat-burrows) qui se rouvre chaque fois que vous le remplissez', 'Un plombier, après une inspection par caméra'],
                  ['Raccord de plomberie inutilisé', 'Une toilette ou un évier enlevé pendant des rénovations', 'Un plombier, avec un bouchon'],
                  ['Appareil du sous-sol sans clapet antiretour', 'Un refoulement dans le passé', 'Un plombier, qui pose un clapet'],
                  ["Clapet rongé ou coincé", "Un clapet que personne n'a regardé depuis longtemps", "Vous pouvez l'examiner, un plombier le remplace"],
                ],
              },
            },
          ],
        },
        {
          heading: "Ce que fait le plombier, ce que fait l'exterminateur",
          blocks: [
            "Le plombier cherche l'ouverture. Il passe une caméra dans le drain et le branchement, bouche les raccords abandonnés et vérifie les clapets.",
            "L'exterminateur s'occupe du rat qui est sorti et de ceux qui vivent peut-être déjà dans les murs ou au sous-sol. On inspecte, on pose des trappes ou des stations verrouillées et on bouche les accès dans le bâtiment. On ne répare pas les égouts. Le traitement des [rats](pest/rats) commence à 120 $, taxes incluses.",
          ],
        },
        {
          heading: "À Montréal, le propriétaire est responsable du tuyau jusqu'à l'égout municipal",
          blocks: [
            "Quand un rat est trouvé sur une propriété, la Ville considère que le problème vient de l'égout qui la relie au tuyau collecteur. Le propriétaire doit [appeler un exterminateur et faire les réparations](https://montreal.ca/sujets/rats-et-rongeurs). L'entretien, la réparation et le remplacement du branchement sont aussi à sa charge, même sous le trottoir et la rue, jusqu'à l'égout municipal.",
            "L'arrondissement peut réparer la partie sous le terrain public, à [ces conditions](https://montreal.ca/demarches/demander-la-reparation-dun-branchement-degout) :",
            {
              list: [
                "Le tuyau a un bris de structure qui ne vient pas d'une mauvaise utilisation.",
                "Son diamètre est de 150 mm ou moins pour un égout sanitaire, ou de 225 mm ou moins pour un égout pluvial ou unitaire.",
                "Vous fournissez une vidéo et un rapport faits par une entreprise membre de la CMMTQ qui a une licence RBQ. Cette inspection est à vos frais et n'est pas remboursée.",
              ],
            },
            "Si les travaux de la Ville se révèlent injustifiés, la facture vous revient. Notre page pour [signaler des rats](guide/report-rats) dit qui appeler selon l'endroit.",
          ],
        },
        {
          heading: 'Réduire le risque que ça recommence',
          blocks: [
            {
              list: [
                "Gardez le couvercle baissé entre les utilisations.",
                "Ne jetez ni restes de repas ni graisse dans la toilette, l'évier ou le broyeur.",
                "Ouvrez l'accès au clapet deux fois par année, parce que des rats peuvent le ronger. À Montréal, le clapet est obligatoire dans les bâtiments construits depuis 2011, et partout où il y a déjà eu une inondation ou un refoulement d'égout. Dans une maison plus vieille, demandez au plombier de vérifier.",
                "Faites boucher le tuyau d'une toilette que vous enlevez.",
                "Faites passer une caméra dans l'égout d'une vieille maison. À Seattle, les services publics suggèrent de le faire tous les 8 à 10 ans.",
              ],
            },
            "Pour la cour et la fondation, suivez le guide pour [éloigner les rats](guide/keep-rats-away).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Le rat est reparti dans le tuyau. Est-ce réglé?',
          answer: "Non, parce que l'ouverture par laquelle il est entré existe toujours. Gardez le couvercle fermé, évitez de vous servir de cette toilette si vous en avez une autre et faites inspecter l'égout. Cherchez aussi des crottes au sous-sol, au cas où d'autres rats seraient déjà sortis du tuyau.",
        },
        {
          question: 'Est-ce que le siphon devrait bloquer le rat?',
          answer: "L'eau du siphon arrête les gaz d'égout, et un rat la traverse à la nage. Si un drain peu utilisé sent l'égout, son siphon est peut-être à sec. Le [ministère de la Santé du Wisconsin](https://www.dhs.wisconsin.gov/air/sewergas.htm) conseille d'y verser de l'eau de temps en temps. Contre les rats, il faut plutôt un clapet et un tuyau en bon état.",
        },
        {
          question: 'Comment nettoyer la salle de bain après son passage?',
          answer: "Mettez des gants de caoutchouc et ne passez ni balai ni aspirateur sur les crottes. L'[Agence de la santé publique du Canada](https://www.canada.ca/fr/sante-publique/services/maladies/hantavirus/prevention-infection-hantavirus.html) dit de mouiller les crottes et l'urine avec un désinfectant, ou une part d'eau de Javel dans neuf parts d'eau, d'attendre 10 minutes, puis d'essuyer avec des essuie-tout. Ne mélangez jamais l'eau de Javel avec un nettoyant pour la toilette.",
        },
      ],
    },
    en: {
      title: 'Rat in the toilet: what to do right now',
      description: 'Close the lid, then the door. How rats come up the toilet, who to call first, and who has to repair the sewer pipe when it happens in Montreal.',
      cardText: 'The first ten minutes, then how to find the opening in the pipe.',
      heading: 'There is a rat in my toilet. What do I do?',
      summary: 'Put the lid down and get children and pets out of the room. With dish soap and a few flushes, the rat usually goes back down the pipe. If it stays or gets out of the bowl, close the door and call an exterminator. Then have a plumber inspect the sewer line.',
      sections: [
        {
          heading: 'The first ten minutes',
          blocks: [
            {
              steps: [
                'Put the lid down so the rat cannot jump out.',
                'Get children and pets out of the room. Do not try to grab the rat, even with gloves on.',
                'Lift the lid just enough to squirt in some liquid dish soap, then close it again. The soap strips the oil from its fur, so it has trouble floating. If you would rather not open it, go to the last step.',
                'Flush with the lid down. It can take several tries.',
                'If the rat is still there, leave the lid down, close the door and call.',
              ],
            },
            'The soap and flush advice comes from [King County](https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/getting-rid-of-rats-mice/keep-rats-out-of-toilet-sewer), the public health department for Seattle, which takes these calls. If the rat has jumped out, shut it in the bathroom and set a rat trap there. Our guide to [rats in the home](guide/get-rid-of-rats) shows where to put it. After a bite, call Info-Santé at 811.',
            'If you rent, tell your landlord right away. We answer 514 582-4400 day and night, and a rat inside a home counts as an emergency. Expect us in 2 to 4 hours in Greater Montreal.',
          ],
        },
        {
          heading: 'How a rat gets into the bowl',
          blocks: [
            'Rats swim through sewers and come in by a toilet or a broken drain, according to the [University of California](https://ipm.ucanr.edu/home-and-landscape/rats/). King County explains that they follow the smell of food in the pipes, and that heavy rain can push them toward the house. Kitchen pipes are too narrow for a rat, so it comes up through the toilet.',
            {
              table: {
                caption: 'Where a rat gets from the sewer into the house',
                head: ['The opening', 'What may point to it', 'Who closes it'],
                rows: [
                  ['Broken sewer pipe under the yard', 'A [hole by the foundation](guide/rat-burrows) that opens again each time you fill it', 'A plumber, after a camera inspection'],
                  ['Plumbing connection nobody uses', 'A toilet or sink taken out during a renovation', 'A plumber, with a cap'],
                  ['Basement fixture with no backwater valve', 'A sewer backup in the past', 'A plumber, who installs a valve'],
                  ['Valve that is chewed or stuck', 'A valve nobody has looked at in years', 'You can check it, a plumber replaces it'],
                ],
              },
            },
          ],
        },
        {
          heading: 'What the plumber does and what the exterminator does',
          blocks: [
            'The plumber looks for the opening. That means running a camera down the drain and the sewer line, capping old connections and checking the valves.',
            'The exterminator deals with the rat that got out and with any others already living in the walls or the basement. We inspect, set traps or locked bait stations, and seal the ways in from inside the building. We do not repair sewers. Treatment for [rats](pest/rats) starts at $120, taxes included.',
          ],
        },
        {
          heading: 'In Montreal, the owner is responsible for the pipe up to the city sewer',
          blocks: [
            'When a rat turns up on a property, the City treats the sewer that links it to the main as the problem. The owner has to [call an exterminator and get the repairs done](https://montreal.ca/en/topics/rodent-control). The owner also has to maintain, repair and replace the connection, even under the sidewalk and the road, up to the municipal sewer.',
            'The borough may repair the part under public land, on [these conditions](https://montreal.ca/en/how-to/apply-to-have-sewer-connection-repaired):',
            {
              list: [
                'The pipe has a structural break that was not caused by misuse.',
                'It measures 150 mm or less across for a sanitary sewer, or 225 mm or less for a storm or combined sewer.',
                'You supply a video and a report from a CMMTQ member with an RBQ licence. You pay for that inspection and the City does not refund it.',
              ],
            },
            "If the City's work turns out not to have been justified, the bill comes to you. Our page on [reporting rats](guide/report-rats) says who to call for each kind of place.",
          ],
        },
        {
          heading: 'Lower the odds of a second visit',
          blocks: [
            {
              list: [
                'Keep the lid down between uses.',
                'Keep food scraps and grease out of the toilet, the sink and the garbage disposal.',
                'Open the valve access twice a year, because rats can chew the valve. In Montreal, a valve is mandatory in buildings put up since 2011, and in any building that has already had a flood or a sewer backup. In an older house, ask the plumber to check.',
                'When you take out a toilet, have its pipe capped.',
                'Have a camera run through the sewer line of an old house. Seattle utilities suggest doing it every 8 to 10 years.',
              ],
            },
            'For the yard and the foundation, follow our guide on [keeping rats away](guide/keep-rats-away).',
          ],
        },
      ],
      faqs: [
        {
          question: 'The rat went back down. Is it over?',
          answer: 'No, because the opening it used is still there. Keep the lid down, use another toilet if you have one, and get the sewer line inspected. Look for droppings in the basement as well, in case other rats have already come out of the pipe.',
        },
        {
          question: 'Should the water in the trap stop a rat?',
          answer: 'That water holds back sewer gas, and a rat swims right through it. If a drain you rarely use smells like sewage, its trap may be dry. The [Wisconsin health department](https://www.dhs.wisconsin.gov/air/sewergas.htm) says to pour water down it from time to time. To stop a rat you need a valve and a pipe in good shape.',
        },
        {
          question: 'How do I clean the bathroom afterwards?',
          answer: 'Wear rubber gloves, and do not sweep or vacuum the droppings. The [Public Health Agency of Canada](https://www.canada.ca/en/public-health/services/diseases/hantaviruses/prevention-hantavirus-infection.html) says to soak droppings and urine with a disinfectant, or with one part bleach in nine parts water, wait 10 minutes, then wipe up with paper towels. Never mix bleach with toilet bowl cleaner.',
        },
      ],
    },
  },
};

export default ratInToilet;
