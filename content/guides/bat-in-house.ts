import type { Guide } from '../types';

const batInHouse: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'bats',
  related: ['guide/mice-in-walls', 'guide/squirrels-in-attic', 'guide/mouse-or-rat-droppings', 'guide/bed-bug-look-alikes'],
  sources: [
    { label: 'Gouvernement du Québec, problèmes de santé causés par les chauves-souris', url: 'https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/prevenir-les-problemes-de-sante-causes-par-les-chauves-souris' },
    { label: 'Gouvernement du Québec, chauves-souris dans un bâtiment', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/quoi-faire-en-presence-de-chauves-souris-dans-un-batiment' },
    { label: "Gouvernement du Québec, rage chez l'humain", url: 'https://www.quebec.ca/sante/problemes-de-sante/a-z/rage-chez-humain/a-propos' },
    { label: 'Gouvernement du Québec, rage chez les animaux', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/liste-maladies-animales/rage-chez-les-animaux' },
    { label: "Guide canadien d'immunisation, vaccin contre la rage", url: 'https://www.canada.ca/fr/sante-publique/services/publications/vie-saine/guide-canadien-immunisation-partie-4-agents-immunisation-active/page-18-vaccin-contre-rage.html' },
    { label: 'Agence de la santé publique du Canada, les chauves-souris et la rage', url: 'https://www.canada.ca/fr/sante-publique/services/rapports-publications/releve-maladies-transmissibles-canada-rmtc/numero-mensuel/2024-50/numero-12-decembre-2024/chauves-souris-rage.html' },
  ],
  text: {
    fr: {
      title: 'Chauve-souris dans la maison : comment la faire sortir',
      description: "Isolez-la dans une pièce, puis vérifiez s'il y a eu un contact. Voyez quand appeler le 811, quoi faire en hiver et quand fermer le grenier.",
      cardText: "Les dix premières minutes, quand appeler le 811 et comment la faire sortir selon la saison.",
      heading: 'Une chauve-souris vole dans la maison',
      summary: "Sortez tout le monde de la pièce et fermez la porte. Si quelqu'un a pu être touché ou dormait là, gardez la chauve-souris et appelez Info-Santé au 811. L'été, si vous êtes certain qu'il n'y a eu aucun contact, ouvrez la fenêtre et éteignez la lumière. L'hiver, ne la mettez pas dehors.",
      sections: [
        {
          heading: 'Les dix premières minutes',
          blocks: [
            {
              steps: [
                'Faites sortir tout le monde de la pièce, y compris les animaux.',
                "Fermez les portes et les fenêtres pour qu'elle reste dans cette pièce.",
                "Demandez-vous qui a pu la toucher. Pensez aussi à quelqu'un qui dormait là, à un enfant seul et au chat.",
                "S'il y a eu un contact ou s'il reste un doute, ne la laissez pas s'envoler. Lisez la section suivante.",
                "Si vous êtes certain qu'il n'y a eu aucun contact, suivez le tableau plus bas selon la saison.",
              ],
            },
          ],
        },
        {
          heading: "S'il y a eu un contact ou un doute, appelez le 811",
          blocks: [
            "Une chauve-souris peut transmettre la rage par une morsure ou une griffure, même petite, et la blessure peut passer inaperçue. Lavez la peau [15 minutes à l'eau et au savon](https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/prevenir-les-problemes-de-sante-causes-par-les-chauves-souris) et appelez Info-Santé au 811 tout de suite. Si de la salive a touché les yeux, le nez ou la bouche, rincez plusieurs minutes à l'eau courante, sans savon. Une infirmière évaluera la situation. Une fois les symptômes apparus, il n'y a plus de traitement.",
            "Appelez aussi si la chauve-souris était dans la pièce de quelqu'un qui dormait, d'un jeune enfant ou d'une personne qui ne peut pas dire ce qui s'est passé. Le [Guide canadien d'immunisation](https://www.canada.ca/fr/sante-publique/services/publications/vie-saine/guide-canadien-immunisation-partie-4-agents-immunisation-active/page-18-vaccin-contre-rage.html) reconnaît qu'un contact est difficile à évaluer quand la personne ne peut pas le raconter. Dites à l'infirmière si elle s'est réveillée en pleurs ou agitée, ou si elle a une marque.",
            "L'[Agence de la santé publique du Canada](https://www.canada.ca/fr/sante-publique/services/rapports-publications/releve-maladies-transmissibles-canada-rmtc/numero-mensuel/2024-50/numero-12-decembre-2024/chauves-souris-rage.html) recommande de parler à un professionnel de la santé dès qu'on trouve une chauve-souris dans la maison. Si vous hésitez, appelez.",
            "Gardez l'animal, parce qu'on pourrait devoir [l'analyser](https://www.quebec.ca/sante/problemes-de-sante/a-z/rage-chez-humain/a-propos). Si votre chat ou votre chien l'a touchée, ou s'il était seul avec elle, appelez le vétérinaire.",
            "Le dernier cas de rage humaine au Québec remonte à octobre 2000. Le virus circule quand même. Pour 2026, le [tableau du gouvernement](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/liste-maladies-animales/rage-chez-les-animaux), à jour au 1er décembre, montre deux chauves-souris enragées trouvées à Montréal, en juillet et en septembre.",
          ],
        },
        {
          heading: 'La faire sortir, selon la saison',
          blocks: [
            {
              table: {
                caption: 'Quoi faire de la chauve-souris',
                head: ['Situation', 'Quoi faire'],
                rows: [
                  ["L'été, aucun contact", 'Ouvrez la fenêtre, enlevez la moustiquaire, éteignez et refermez la porte derrière vous'],
                  ["L'été, elle ne part pas", "Attrapez-la quand elle se pose et relâchez-la au pied d'un arbre, dans un coin tranquille"],
                  ["L'hiver, aucun contact", "Attrapez-la et appelez un [refuge qui les garde l'hiver](https://chauve-souris.ca/centres-de-rehabilitation-de-la-faune-acceptant-les-chauves-souris). Pour Montréal, c'est le Zoo de Granby, au 450 372-9113, poste 2176"],
                  ['Vivante ou blessée, après un contact ou un doute', 'Gardez-la dans le contenant fermé et appelez le 811'],
                  ['Blessée, aucun contact', "Laissez le contenant dans un endroit sombre et calme, puis appelez le 1 877 346-6763"],
                  ['Morte, aucun contact', 'Mettez le contenant dans un sac, aux ordures'],
                  ['Morte, après un contact ou un doute', 'Mettez le contenant dans un sac, au congélateur, et appelez le 811'],
                ],
              },
            },
          ],
        },
        {
          heading: "L'attraper sans la toucher",
          blocks: [
            {
              steps: [
                "Attendez qu'elle se pose. N'essayez pas de l'attraper en vol.",
                "Enfilez des gants de cuir ou d'épais gants de travail. Le coton et le latex ne suffisent pas.",
                "Couvrez-la d'un contenant rigide, puis glissez un carton dessous.",
                "Collez le carton avec du ruban, en laissant passer un peu d'air.",
                "Désinfectez les gants à l'alcool et lavez-vous les mains.",
              ],
            },
          ],
        },
        {
          heading: "S'il y en a plusieurs au grenier",
          blocks: [
            "Au coucher du soleil, regardez le bord du toit pour voir par où elles sortent. Un passage de 2 cm leur suffit. Des taches noires et des crottes collées au mur marquent souvent l'entrée. Si rien ne sort et que ça gratte la nuit, pensez aux [souris](guide/mice-in-walls) et comparez les [crottes](guide/mouse-or-rat-droppings). Des courses en plein jour, c'est plutôt un [écureuil](guide/squirrels-in-attic).",
            "Ne fermez rien l'été. Les petits ne volent pas encore et mourraient à l'intérieur. Le [gouvernement du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/quoi-faire-en-presence-de-chauves-souris-dans-un-batiment) donne ce calendrier :",
            {
              list: [
                "De septembre à la mi-octobre, bouchez les passages, sauf un ou deux. Sur ceux-là, fixez une moustiquaire en haut et sur les côtés, et laissez le bas libre. Elles sortent et ne rentrent plus.",
                "D'octobre à mai, une fois qu'elles sont toutes parties, bouchez les derniers trous. Vérifiez d'abord, parce que certaines passent l'hiver au grenier.",
              ],
            },
            "Aucun produit n'est homologué contre les chauves-souris et les pièges à colle sont interdits. Selon le gouvernement, les boules à mites, la fumée, la lumière, les ultrasons et les huiles essentielles ne donnent rien.",
          ],
        },
        {
          heading: 'Des espèces protégées',
          blocks: [
            "À Montréal, il est [interdit de capturer, de relocaliser ou de tuer](https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages) les animaux sauvages, et la Ville demande d'être plus prudent encore avec les chauves-souris. La [petite chauve-souris brune](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/petite-chauve-souris-brune), qui niche parfois dans des bâtiments, est désignée menacée au Québec. La liste fédérale la classe en voie de disparition. Les gestes décrits plus haut, pour une chauve-souris entrée chez vous, viennent du gouvernement du Québec.",
            "Vous avez une colonie? Signalez-la à [Chauves-souris aux abris](https://chauve-souris.ca/). Les chercheurs s'en servent pour suivre les populations.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que la plupart des chauves-souris ont la rage?',
          answer: "Non. [Chauves-souris aux abris](https://chauve-souris.ca/les-mythes) l'estime à moins de 0,1 % des chauves-souris en liberté. Parmi celles qu'on envoie au laboratoire, souvent parce qu'elles agissent bizarrement ou ont pu toucher quelqu'un, c'est environ 5 %. Une chauve-souris malade se retrouve souvent au sol, incapable de voler, mais vous ne pouvez pas en être sûr à l'œil. Après un contact, appelez toujours le 811.",
        },
        {
          question: 'Comment nettoyer leurs crottes au grenier?',
          answer: "Ne les balayez pas et n'utilisez pas l'aspirateur de la maison. Le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/nettoyage-d-un-milieu-contamine-par-des-excrements-de-chauves-souris) demande de les mouiller d'abord et de porter des gants de caoutchouc. S'il y en a beaucoup, confiez le travail à des spécialistes, à cause de l'histoplasmose, une infection des poumons.",
        },
        {
          question: 'Faut-il appeler un exterminateur?',
          answer: "Non. On traite les insectes et les rongeurs, et on ne s'occupe pas des chauves-souris. Pour une colonie, une entreprise spécialisée en faune peut poser la moustiquaire à sens unique, à la bonne période.",
        },
        {
          question: 'Des piqûres sont apparues après le départ de la colonie. Pourquoi?',
          answer: "La punaise des chauves-souris peut descendre dans les chambres quand son hôte n'est plus là. Elle ressemble beaucoup à la punaise de lit. Le guide sur les [insectes pris pour des punaises](guide/bed-bug-look-alikes) montre comment les distinguer.",
        },
      ],
    },
    en: {
      title: 'Bat in the house: how to get it out in Quebec',
      description: 'Close it in one room, then work out whether anyone had contact. See when to call 811, what to do in winter and when an attic can be sealed.',
      cardText: 'The first ten minutes, when to call 811 and how to get it out in each season.',
      heading: 'There is a bat flying around the house',
      summary: 'Get everyone out of the room and close the door. If anyone may have been touched or was asleep there, keep the bat and call Info-Santé at 811. In summer, if you are certain there was no contact, open the window and turn off the light. In winter, do not put it outside.',
      sections: [
        {
          heading: 'The first ten minutes',
          blocks: [
            {
              steps: [
                'Get everyone out of the room, pets included.',
                'Close the doors and windows so the bat stays in that room.',
                'Work out who it may have touched. Think of anyone who was asleep there, a child left alone, and the cat.',
                'If there was contact, or you are not sure, do not let it fly off. Read the next section.',
                'If you are certain there was no contact, use the table below for the season you are in.',
              ],
            },
          ],
        },
        {
          heading: 'If there was contact or any doubt, call 811',
          blocks: [
            'A bat can pass on rabies through a bite or a scratch, even a small one, and the wound can go unnoticed. Wash the skin [with soap and water for 15 minutes](https://www.quebec.ca/en/health/advice-and-prevention/health-and-environment/preventing-health-problems-caused-by-bats) and call Info-Santé at 811 right away. If saliva got into the eyes, nose or mouth, rinse for several minutes under running water, without soap. A nurse will assess the situation. Once symptoms start, there is no treatment.',
            'Call as well if the bat was in the room of someone who was asleep, a young child or anyone who cannot say what happened. The [Canadian Immunization Guide](https://www.canada.ca/en/public-health/services/publications/healthy-living/canadian-immunization-guide-part-4-active-vaccines/page-18-rabies-vaccine.html) recognizes that contact is hard to assess when the person cannot give an account. Tell the nurse if they woke up crying or upset, or have a mark.',
            'The [Public Health Agency of Canada](https://www.canada.ca/en/public-health/services/reports-publications/canada-communicable-disease-report-ccdr/monthly-issue/2024-50/issue-12-december-2024/bats-rabies.html) says to speak with a healthcare provider as soon as you find a bat in the house. If you are hesitating, call.',
            'Keep the animal, because it [may need to be analyzed](https://www.quebec.ca/en/health/health-issues/a-z/rabies-in-humans/about). If your cat or dog touched it, or was alone with it, call your vet.',
            'The last human case of rabies in Quebec was in October 2000. The virus is still around. For 2026, the [government table](https://www.quebec.ca/en/agriculture-environment-and-natural-resources/animal-health/animal-diseases/list-animal-diseases/rabies-in-animals), up to date to December 1, shows two rabid bats found in Montreal, one in July and one in September.',
          ],
        },
        {
          heading: 'Getting it out, by season',
          blocks: [
            {
              table: {
                caption: 'What to do with the bat',
                head: ['Situation', 'What to do'],
                rows: [
                  ['Summer, no contact', 'Open the window, take the screen off, turn out the light and close the door behind you'],
                  ['Summer, it will not leave', 'Catch it when it lands and release it at the foot of a tree, in a quiet spot'],
                  ['Winter, no contact', 'Catch it and call a [refuge that keeps bats over winter](https://batwatch.ca/wildlife-rehabilitation-centres-accepting-bats). For Montreal that is the Granby Zoo, 450 372-9113, ext. 2176'],
                  ['Alive or injured, after contact or any doubt', 'Keep it in the closed container and call 811'],
                  ['Injured, no contact', 'Leave the container somewhere dark and quiet, then call 1 877 346-6763'],
                  ['Dead, no contact', 'Put the container in a bag, in the garbage'],
                  ['Dead, after contact or any doubt', 'Put the container in a bag, in the freezer, and call 811'],
                ],
              },
            },
          ],
        },
        {
          heading: 'Catching it without touching it',
          blocks: [
            {
              steps: [
                'Wait for it to land. Do not try to catch it in the air.',
                'Put on leather gloves or thick work gloves. Cotton and latex are not enough.',
                'Cover it with a rigid container, then slide a piece of cardboard underneath.',
                'Tape the cardboard on, and let a little air through.',
                'Disinfect the gloves with alcohol and wash your hands.',
              ],
            },
          ],
        },
        {
          heading: 'If there are several in the attic',
          blocks: [
            'At sunset, watch the edge of the roof to see where they come out. A 2 cm gap is enough for them. Black stains and droppings stuck to the wall often mark the entrance. If nothing flies out and you hear scratching at night, think of [mice](guide/mice-in-walls) and compare the [droppings](guide/mouse-or-rat-droppings). Running in daylight is more likely a [squirrel](guide/squirrels-in-attic).',
            'Do not seal anything in summer. The young cannot fly yet and would die inside. The [Quebec government](https://www.quebec.ca/en/agriculture-environnement-et-ressources-naturelles/biodiversite/wildlife/living-with-wildlife/what-to-do-when-bats-are-found-in-a-building) gives this calendar:',
            {
              list: [
                'From September to mid-October, block the openings except one or two. Over those, fasten window screen at the top and sides and leave the bottom loose. Bats get out and cannot get back in.',
                'From October to May, once they have all left, seal the last holes. Check first, because some bats spend the winter in the attic.',
              ],
            },
            'No product is registered for use on bats, and glue traps are prohibited. According to the government, mothballs, smoke, light, ultrasound and essential oils do nothing.',
          ],
        },
        {
          heading: 'Protected species',
          blocks: [
            'In Montreal it is [prohibited to capture, relocate or kill](https://montreal.ca/en/topics/birds-and-other-wild-animals) wild animals, and the City asks for extra caution with bats. The [little brown bat](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/petite-chauve-souris-brune) (page in French), which sometimes raises its young in buildings, is designated threatened in Quebec. The federal list classes it as endangered. The steps above, for a bat that got into your home, come from the Quebec government.',
            'Do you have a colony? Report it to [Neighbourhood Bat Watch](https://batwatch.ca/). Researchers use the reports to follow bat populations.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do most bats have rabies?',
          answer: 'No. [Neighbourhood Bat Watch](https://batwatch.ca/bat-myths) puts it at less than 0.1% of bats in the wild. Among bats sent for testing, often because they act strangely or may have touched someone, it is around 5%. A sick bat often ends up on the ground, unable to fly, but you cannot be sure by looking. After contact, always call 811.',
        },
        {
          question: 'How do I clean up their droppings in the attic?',
          answer: 'Do not sweep them, and do not use your household vacuum. The [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/cleaning-of-an-environment-contaminated-with-bat-droppings) says to wet them first and wear rubber gloves. If there is a lot, leave the job to specialists because of histoplasmosis, a lung infection.',
        },
        {
          question: 'Should I call an exterminator?',
          answer: 'No. We treat insects and rodents, and we do not handle bats. For a colony, a wildlife control company can install the one-way screen at the right time of year.',
        },
        {
          question: 'We started getting bites after the colony left. Why?',
          answer: 'Bat bugs can come down into bedrooms once their host is gone. They look a lot like bed bugs. Our guide to [bed bug look-alikes](guide/bed-bug-look-alikes) shows how to tell them apart.',
        },
      ],
    },
  },
};

export default batInHouse;
