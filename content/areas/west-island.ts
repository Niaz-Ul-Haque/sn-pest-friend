import type { Area } from '../types';

const westIsland: Area = {
  updated: '2026-12-24',
  pests: ['carpenter-ants', 'wasps', 'mice', 'ants', 'rats', 'ticks'],
  nearby: ['lachine', 'saint-laurent'],
  sources: [
    { label: 'City of Pointe-Claire, pesticides', url: 'https://www.pointe-claire.ca/en/environment/air-and-soil-quality/pesticides' },
    { label: 'City of Dorval, animals and insects', url: 'https://www.ville.dorval.qc.ca/en/environment-and-road-maintenance/environment/animals-and-insects' },
    { label: 'Ville de Dollard-des-Ormeaux, règlement sur les pesticides', url: 'https://ville.ddo.qc.ca/wp-content/uploads/2020/10/DDO-R-2015-099-PESTICIDES.pdf' },
    { label: 'City of Dollard-des-Ormeaux, sewer backflow', url: 'https://ville.ddo.qc.ca/en/live/my-house/sewer-backflow/' },
    { label: 'City of Beaconsfield, by-law on pesticide use', url: 'https://www.beaconsfield.ca/storage/app/media/ma-ville/administration-et-finances/reglements/EN/beac_114_%20consolidated_by_law_on_pesticid_use_2019_05_29.pdf' },
  ],
  text: {
    fr: {
      title: "Exterminateur Ouest-de-l'Île : fourmis, guêpes, souris",
      description: 'Pointe-Claire, DDO, Beaconsfield, Kirkland, Dorval, Pierrefonds : le numéro de votre ville, le permis à demander pour traiter dehors et quoi vérifier.',
      heading: "Exterminateur dans l'Ouest-de-l'Île",
      summary: "Si le problème est dans la maison, appelez-nous. S'il est dans la cour, vérifiez d'abord la règle de votre ville, parce que plusieurs exigent un permis pour la plupart des traitements extérieurs. Depuis LaSalle, la route fait 14 km jusqu'à Dorval et de 22 à 25 km pour les autres villes.",
      facts: [
        { label: 'Distance', value: '14 km (Dorval) à 25 km (Pierrefonds)' },
        { label: 'Maisons', value: 'Individuelles à 87 % à Kirkland, à 51 % à Pierrefonds (2016)' },
        { label: 'Qui appeler', value: '311 à Pierrefonds-Roxboro, votre ville ailleurs' },
        { label: 'À surveiller', value: 'Fourmis charpentières et guêpes en été' },
      ],
      sections: [
        {
          heading: 'Traiter dans la cour : la règle de chaque ville',
          blocks: [
            "Pierrefonds-Roxboro est un arrondissement de Montréal. Les cinq autres municipalités du tableau ont chacune leur hôtel de ville et leur règlement, et un permis obtenu à Pointe-Claire ne vaut rien à Beaconsfield.",
            {
              table: {
                caption: "Traitement extérieur dans l'Ouest-de-l'Île, par ville",
                head: ['Ville', 'Téléphone', 'Avant de traiter dehors'],
                rows: [
                  ['Beaconsfield', '514 428-4400', 'Permis pour une infestation ou pour des fourmis au pied du bâtiment, valide 10 jours'],
                  ['Dollard-des-Ormeaux', '514 684-1010', "Permis pour une infestation, quand les autres solutions n'ont pas marché, valide 10 jours ouvrables"],
                  ['Dorval', '514 633-4046', 'Pesticides interdits dehors, sauf exceptions. Permis à 10 $ pour un particulier'],
                  ['Kirkland', '514 694-4100', 'Appelez la ville pour connaître la règle avant de réserver'],
                  ['Pointe-Claire', '514 630-1200', 'Pesticides interdits dehors. Permis possible pour des fourmis dans les 30 cm autour du bâtiment, valide 14 jours'],
                  ['Pierrefonds-Roxboro', '311', "Permis de la Ville de Montréal exigé de l'exterminateur"],
                ],
              },
            },
            "À Dollard-des-Ormeaux, le permis ne vaut que pour le pesticide et l'endroit inscrits sur la demande. Appelez-nous avant de la remplir, on vous donnera le nom du produit prévu.",
          ],
        },
        {
          heading: 'Vivre à côté du bois Angell ou de Terra-Cotta',
          blocks: [
            "Une colonie mère de [fourmis charpentières](pest/carpenter-ants) s'installe souvent dehors, dans une souche ou un arbre mort. Les ouvrières sortent après le coucher du soleil et peuvent marcher jusqu'à 90 m pour manger. Une cour qui touche au bois Angell, au parc Terra-Cotta ou à l'un des quatre parcs-nature de Pierrefonds est donc à leur portée.",
            "Un soir de juin, sortez avec une lampe de poche et éclairez la fondation. Si vous voyez une file de grosses fourmis noires sur le mur ou sur une branche, suivez-la dans les deux sens et prenez une photo. Coupez aussi les branches qui touchent au toit, et cordez le bois de chauffage loin du mur.",
          ],
        },
        {
          heading: 'La porte de garage des maisons de 1950 à 1990',
          blocks: [
            "À Beaconsfield, 57 % des logements datent de 1950 à 1969. À Kirkland, 69 % ont été construits dans les années 1970 et 1980, selon la Communauté métropolitaine de Montréal (2021). Si votre garage communique avec la maison, commencez par là : le caoutchouc du bas de la porte durcit, puis il fend dans les coins.",
            "Fermez la porte en plein jour, éteignez la lumière et regardez au ras du sol. Là où le jour passe sur plus de 6 mm, une souris passe aussi. Changez le joint, bourrez les autres trous de laine d'acier et finissez avec du calfeutrant. La mousse isolante seule se fait gruger. Notre guide pour [se débarrasser des souris](guide/get-rid-of-mice) donne l'ordre des étapes.",
          ],
        },
        {
          heading: 'Un rat au sous-sol : cherchez du côté du tuyau',
          blocks: [
            "Un [rat](pest/rats) qui apparaît dans un sous-sol fini peut venir d'un raccord brisé sous la dalle. À Dollard-des-Ormeaux, pour un égout bloqué, la Ville demande de faire passer une caméra par un plombier. Si le bris est du côté privé, la réparation est à vos frais. S'il est du côté public, envoyez la vidéo et le rapport du plombier à la Ville. Pendant ce temps, on pose les pièges et on ferme les ouvertures autour des tuyaux.",
          ],
        },
      ],
      faqs: [
        {
          question: "Il y a un nid de guêpes dans un arbre de la rue, à Dorval. C'est à qui?",
          answer: "À la ville. Avisez les Travaux publics au 514 633-4046. Si l'arbre est sur votre terrain, Dorval vous demande de faire affaire avec un exterminateur. Notre guide sur les [nids de guêpes](guide/wasp-nest) aide à décider s'il faut agir tout de suite.",
        },
        {
          question: 'Ai-je le droit de vaporiser un nid de guêpes moi-même à Dollard-des-Ormeaux?',
          answer: "Oui, le règlement le permet au propriétaire ou à l'occupant, avec un insecticide domestique conçu pour les nids et seulement sur le nid. Si les guêpes entrent par un trou dans le mur, laissez le trou ouvert et appelez-nous.",
        },
        {
          question: 'Je me promène au Cap-Saint-Jacques. Dois-je penser aux tiques?',
          answer: "Toute l'île de Montréal est considérée à risque depuis 2024, y compris les parcs-nature. Regardez votre peau et celle des enfants au retour, parce qu'une [tique](pest/ticks) retirée en moins de 24 heures transmet très rarement la maladie de Lyme. Pour une question de santé, appelez le 811.",
        },
        {
          question: 'Je loue à Pierrefonds. Est-ce que je passe par Montréal?',
          answer: "Oui. Donnez au propriétaire un avis écrit et 10 jours ouvrables, puis composez le 311. À Kirkland, à Beaconsfield ou dans une autre ville de la liste, appelez plutôt l'hôtel de ville. Le Tribunal administratif du logement, lui, couvre tout le Québec.",
        },
      ],
    },
    en: {
      title: 'Exterminator in the West Island: ants, wasps, mice',
      description: "Pointe-Claire, DDO, Beaconsfield, Kirkland, Dorval, Pierrefonds: your city's number, the permit to ask for before treating outdoors, and what to check.",
      heading: 'Exterminator in the West Island',
      summary: 'If the problem is inside the house, call us. If it is in the yard, check the rule in your city first, because several of them require a permit for most outdoor treatments. From LaSalle, the drive is 14 km to Dorval and 22 to 25 km to the other cities.',
      facts: [
        { label: 'Distance', value: '14 km (Dorval) to 25 km (Pierrefonds)' },
        { label: 'Houses', value: '87% detached in Kirkland, 51% in Pierrefonds (2016)' },
        { label: 'Who to call', value: '311 in Pierrefonds-Roxboro, your own city elsewhere' },
        { label: 'Watch for', value: 'Carpenter ants and wasps in summer' },
      ],
      sections: [
        {
          heading: 'One city, one number, one rule for the yard',
          blocks: [
            'Pierrefonds-Roxboro is a borough of Montreal. The five other municipalities in the table each have their own city hall and by-law, and a permit from Pointe-Claire is worth nothing in Beaconsfield.',
            {
              table: {
                caption: 'Outdoor treatment in the West Island, by city',
                head: ['City', 'Phone', 'Before treating outdoors'],
                rows: [
                  ['Beaconsfield', '514 428-4400', 'Permit for an infestation, or for ants at the base of the building, valid 10 days'],
                  ['Dollard-des-Ormeaux', '514 684-1010', 'Permit for an infestation once other solutions have failed, valid 10 working days'],
                  ['Dorval', '514 633-4046', 'Pesticides banned outdoors, with exceptions. Permit is $10 for an individual'],
                  ['Kirkland', '514 694-4100', 'Call the city for its rule before you book'],
                  ['Pointe-Claire', '514 630-1200', 'Pesticides banned outdoors. Permit possible for ants within 30 cm of the building, valid 14 days'],
                  ['Pierrefonds-Roxboro', '311', 'The exterminator must hold a City of Montreal permit'],
                ],
              },
            },
            'In Dollard-des-Ormeaux, the permit covers only the pesticide and the spot named in the application. Call us before you fill it in and we will give you the name of the product we plan to use.',
          ],
        },
        {
          heading: 'Living next to Angell Woods or Terra-Cotta',
          blocks: [
            'A parent colony of [carpenter ants](pest/carpenter-ants) often lives outdoors, in a stump or a dead tree. The workers come out after sunset and can walk up to 90 m to feed. A yard that backs onto Angell Woods, Terra-Cotta park or one of the four nature parks in Pierrefonds is within their range.',
            'One evening in June, walk around the house with a flashlight. If you see a line of big black ants on the foundation or along a branch, follow it both ways and take a photo. Cut back any branch that touches the roof, too, and stack firewood away from the wall.',
          ],
        },
        {
          heading: 'Garage doors on houses from 1950 to 1990',
          blocks: [
            'In Beaconsfield, 57% of homes date from 1950 to 1969. In Kirkland, 69% were built in the 1970s and 1980s, according to the Communauté métropolitaine de Montréal (2021). If your garage opens into the house, start there: the rubber along the bottom of the door hardens, then splits at the corners.',
            'Close the door in daylight, switch off the light and look along the floor. Where the gap is more than 6 mm, a mouse can get through. Replace the seal, pack the other holes with steel wool and finish with caulking. Foam on its own gets chewed. Our guide to [getting rid of mice](guide/get-rid-of-mice) gives the steps in order.',
          ],
        },
        {
          heading: 'A rat in the basement: look at the pipe',
          blocks: [
            'A [rat](pest/rats) that turns up in a finished basement may have come through a broken joint under the slab. For a blocked sewer, Dollard-des-Ormeaux asks you to have a plumber run a camera. If the break is on the private side, you pay for the repair. If it is on the public side, send the city the video and the written report from the plumber. In the meantime we set the traps and close the gaps around the pipes.',
          ],
        },
      ],
      faqs: [
        {
          question: 'There is a wasp nest in a street tree in Dorval. Whose job is it?',
          answer: "The city's. Notify Public Works at 514 633-4046. If the tree is on your land, Dorval asks you to hire an exterminator. Our [wasp nest](guide/wasp-nest) guide helps you decide whether it needs dealing with right away.",
        },
        {
          question: 'Am I allowed to spray a wasp nest myself in Dollard-des-Ormeaux?',
          answer: 'Yes. The by-law lets an owner or occupant use a household insecticide made for wasp nests, on the nest only. If the wasps are going in through a hole in the wall, leave the hole open and call us.',
        },
        {
          question: 'I walk at Cap-Saint-Jacques. Should I think about ticks?',
          answer: "Yes. The whole island of Montreal has been considered an at-risk area since 2024, nature parks included. Check your own skin and your children's when you get home, because a [tick](pest/ticks) removed within 24 hours very rarely passes on Lyme disease. For a health question, call 811.",
        },
        {
          question: 'I rent in Pierrefonds. Do I go through Montreal?',
          answer: 'Yes. Give the landlord written notice and 10 working days, then dial 311. In Kirkland, Beaconsfield or another city on the list, call city hall instead. The Tribunal administratif du logement covers all of Quebec.',
        },
      ],
    },
  },
};

export default westIsland;
