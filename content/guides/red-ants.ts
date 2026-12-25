import type { Guide } from '../types';

const redAnts: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'red-ants',
  related: ['pest/pavement-ants', 'pest/pharaoh-ants', 'pest/carpenter-ants', 'guide/wasp-nest', 'guide/identify-bug-bites'],
  sources: [
    { label: 'Entomofaune du Québec, les fourmis nuisibles au Québec (PDF)', url: 'https://entomofaune.qc.ca/entomofaune/fourmis/Fourmis-Publications/FourmisnuisiblesQuebecv2.pdf' },
    { label: 'Myrmecological News, worldwide spread of the ruby ant, Myrmica rubra (PDF)', url: 'https://myrmecologicalnews.org/cms/index.php?option=com_download&view=download&filename=volume14/mn14_87-96_non-printable.pdf&format=raw' },
    { label: 'University of Florida and University of Maine, European fire ant (PDF)', url: 'https://edis.ifas.ufl.edu/publication/IN746/pdf' },
    { label: 'Invasive Species Centre, European fire ant', url: 'https://www.invasivespeciescentre.ca/invasive-species/meet-the-species/invasive-insects/european-fire-ant/' },
    { label: 'Ohio State University, Allegheny mound ants', url: 'https://bygl.osu.edu/node/2416' },
    { label: 'U.S. Department of Agriculture, imported fire ants', url: 'https://www.aphis.usda.gov/plant-pests-diseases/ifa' },
    { label: "Manuel Merck, piqûres d'abeilles, de guêpes, de frelons et de fourmis", url: 'https://www.merckmanuals.com/fr-ca/accueil/l%C3%A9sions-et-intoxications/morsures-et-piq%C3%BBres/piq%C3%BBres-d-abeilles-de-gu%C3%AApes-de-frelons-et-de-fourmis' },
  ],
  text: {
    fr: {
      title: 'Fourmi rouge au Québec : piqûre, nid et quoi faire',
      description: "Une fourmi rougeâtre de 4 à 5 mm vous a piqué au jardin? Comment reconnaître la fourmi rouge européenne, soigner la piqûre et réduire les nids dans la cour.",
      cardText: "Laquelle pique, quoi faire après une piqûre et pourquoi ce n'est pas la fourmi de feu du sud.",
      heading: 'Fourmis rouges qui piquent : laquelle avez-vous?',
      summary: "La fourmi rouge européenne vit au Québec. Elle mesure de 4 à 5 mm et pique quand on dérange son nid. La fourmi de feu du sud des États-Unis n'est pas dans la liste des fourmis d'ici. Mettez du froid sur la piqûre et appelez le 911 si la personne respire mal.",
      sections: [
        {
          heading: 'Quatre fourmis rougeâtres du Québec',
          blocks: [
            {
              table: {
                caption: 'Reconnaître une fourmi rougeâtre',
                head: ['Fourmi', 'Taille et couleur', 'Où', 'Pique ou mord'],
                rows: [
                  ['Rouge européenne (Myrmica rubra)', '4 à 5 mm, brun rougeâtre', 'Sol humide et un peu ombragé, sous une roche ou une planche', 'Pique'],
                  ['À monticules (Formica exsectoides)', '4,5 à 7 mm, tête brun-rouge, abdomen noir', "Gros monticule de terre en plein soleil, jusqu'à 1,2 m de haut", 'Mord si on approche du nid'],
                  ['[Charpentière](pest/carpenter-ants) rouge et noire', '6 à 16 mm', 'Bois humide', 'Mord, ne pique pas'],
                  ['[Pharaon](pest/pharaoh-ants)', '1,5 à 2 mm, jaune à rougeâtre', 'Cuisine et salle de bain', 'Ne pique pas les gens'],
                ],
              },
            },
            "Le Québec compte aussi plusieurs espèces indigènes du genre Myrmica, qui ressemblent beaucoup à l'européenne. La douleur est un bon indice. L'entomologiste André Francoeur, qui a dressé la liste des fourmis du Québec, [écrit](https://entomofaune.qc.ca/entomofaune/fourmis/SF_Myrmicinae.html) que Myrmica rubra est la seule, d'après son expérience de terrain, qui peut faire aussi mal qu'une guêpe.",
          ],
        },
        {
          heading: 'Depuis quand est-elle ici?',
          blocks: [
            "Elle vient d'Europe et d'Asie. Des chercheurs ont [retracé sa présence au Québec](https://myrmecologicalnews.org/cms/index.php?option=com_download&view=download&filename=volume14/mn14_87-96_non-printable.pdf&format=raw) jusqu'en 1915, et l'ont trouvée aussi loin au nord que la ville de Québec. Quand leur étude est parue, en 2011, la plupart des mentions nord-américaines dataient des dix années précédentes, ce qui laisse croire qu'elle s'étend.",
            "On n'a pas trouvé de relevé officiel propre à Montréal. Sur iNaturalist, des bénévoles l'ont toutefois reconnue sur des photos prises à [Verdun](https://www.inaturalist.org/observations/170027712) et dans [Le Sud-Ouest](https://www.inaturalist.org/observations/173151222). Une photo ne suffit pas toujours pour la distinguer d'une Myrmica indigène, alors faites identifier la vôtre avant de conclure.",
          ],
        },
        {
          heading: 'Y a-t-il des fourmis de feu au Québec?',
          blocks: [
            "La fourmi rouge européenne s'appelle « European fire ant » en anglais, et le nom porte à confusion. La vraie fourmi de feu, Solenopsis invicta, vit dans le sud des États-Unis, dans une partie de la Californie et à Porto Rico, selon le [ministère américain de l'Agriculture](https://www.aphis.usda.gov/plant-pests-diseases/ifa). Elle ne figure pas parmi les 108 espèces recensées au Québec.",
            "Le nid les distingue. La fourmi de feu bâtit un monticule dur qui peut atteindre 45 à 60 cm de haut. L'européenne n'en fait pas de visible, et on peut marcher dessus sans le savoir.",
          ],
        },
        {
          heading: 'Quoi faire après une piqûre',
          blocks: [
            {
              steps: [
                "Éloignez-vous du nid et faites tomber les fourmis de la peau, des bas et des souliers. Une même fourmi peut piquer plusieurs fois.",
                "Lavez la peau à l'eau et au savon, puis appliquez pendant 10 à 15 minutes de la glace enveloppée dans un linge fin. Il n'y a pas de dard à retirer, les fourmis n'en laissent pas.",
                "Demandez à votre pharmacien si une crème ou un antihistaminique vous convient.",
              ],
            },
            "La douleur, la rougeur, l'enflure et les démangeaisons sont normales, selon le [Manuel Merck](https://www.merckmanuals.com/fr-ca/accueil/l%C3%A9sions-et-intoxications/morsures-et-piq%C3%BBres/piq%C3%BBres-d-abeilles-de-gu%C3%AApes-de-frelons-et-de-fourmis). Les réactions allergiques sont peu fréquentes, mais les universités de Floride et du Maine signalent quelques cas graves avec cette fourmi.",
            "Appelez le 911 si la personne respire mal ou siffle en respirant, si ses lèvres ou sa langue enflent, si elle vomit soudainement ou si elle perd connaissance. Ce sont les mêmes signes que pour une [piqûre de guêpe](guide/wasp-nest). Si c'est moins urgent, appelez Info-Santé au 811.",
          ],
        },
        {
          heading: 'Réduire les nids dans la cour',
          blocks: [
            "Aucun insecticide testé par l'Université du Maine n'a éliminé une population de fourmis rouges européennes. Rendre le terrain moins accueillant aide à en garder peu. Portez des gants, des souliers fermés et le pantalon dans les bas.",
            {
              list: [
                "Enlevez les planches, les bûches et les roches posées au sol.",
                "Tondez l'herbe haute et arrosez moins, pour que le sol sèche.",
                'Taillez ce qui garde le sol à l\'ombre.',
                "Examinez les plantes en pot, la terre et le paillis avant de les installer. C'est souvent ainsi qu'elle voyage.",
                "Ne donnez pas de terre ni de plantes qui viennent d'un coin infesté.",
              ],
            },
            "À Montréal, un insecticide domestique homologué reste permis dehors si son ingrédient n'est pas parmi les 33 interdits. La fourmi rouge n'est toutefois pas dans la liste des cas où un exterminateur peut y appliquer un produit commercial. Les règles sont résumées sur la page des [fourmis de pavé](pest/pavement-ants).",
          ],
        },
        {
          heading: 'La faire identifier',
          blocks: [
            "Le Centre sur les espèces envahissantes propose une méthode simple. Par un matin frais, posez des tranches de pomme près du nid. Une heure plus tard, ramassez avec des gants une tranche couverte de fourmis, mettez-la dans un contenant fermé et laissez-la au congélateur jusqu'au lendemain.",
            "Prenez ensuite une photo de près avec une règle et [envoyez-la-nous](whatsapp). On vous dira si elle ressemble à une fourmi rouge européenne, à une pharaon ou à une charpentière. Pour les deux dernières, on peut traiter à l'intérieur, et le prix dépend entre autres du nombre de nids.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que la fourmi rouge européenne niche dans les maisons?',
          answer: "Les nids décrits par les chercheurs sont dehors, dans la terre humide, sous des débris ou au pied des arbres. Une fourmi rougeâtre de 2 mm dans la cuisine en hiver est plus probablement une fourmi pharaon.",
        },
        {
          question: "Puis-je verser de l'eau bouillante sur le nid?",
          answer: "Ça risque de donner peu de résultats. Une même colonie occupe plusieurs nids, compte plusieurs reines et déménage souvent pendant l'été. Vous vous exposez aussi aux piqûres en vous approchant.",
        },
        {
          question: 'Pourquoi y en a-t-il partout sur le terrain?',
          answer: "Les nids peuvent être très rapprochés. Dans les endroits infestés du nord-est des États-Unis, on en compte de 0,5 à 1,5 par mètre carré, contre 0,3 au plus en Angleterre.",
        },
        {
          question: 'Est-ce que mon chien peut se faire piquer?',
          answer: "Oui, s'il dérange un nid. Les chercheurs nomment les animaux de compagnie parmi ceux qui risquent d'en déranger un. Gardez-le loin de l'endroit et appelez votre vétérinaire si sa réaction vous inquiète.",
        },
      ],
    },
    en: {
      title: 'Red ants in Quebec: stings, nests and what to do',
      description: 'Stung in the garden by a reddish ant 4 to 5 mm long? How to recognize the European fire ant, treat the sting and cut down on nests in your yard.',
      cardText: 'Which one stings, what to do after a sting and why it is not the southern fire ant.',
      heading: 'Red ants that sting: which one do you have?',
      summary: 'The European fire ant lives in Quebec. It is 4 to 5 mm long and stings when its nest is disturbed. The fire ant of the southern United States is not on the list of Quebec ants. Put something cold on the sting and call 911 if the person has trouble breathing.',
      sections: [
        {
          heading: 'Four reddish ants found in Quebec',
          blocks: [
            {
              table: {
                caption: 'How to recognize a reddish ant',
                head: ['Ant', 'Size and colour', 'Where', 'Stings or bites'],
                rows: [
                  ['European fire ant (Myrmica rubra)', '4 to 5 mm, reddish brown', 'Damp, lightly shaded soil, under a rock or board', 'Stings'],
                  ['Allegheny mound ant (Formica exsectoides)', '4.5 to 7 mm, reddish-brown head, black abdomen', 'Large soil mound in full sun, up to 1.2 m high', 'Bites if you come near the nest'],
                  ['Red and black [carpenter ant](pest/carpenter-ants)', '6 to 16 mm', 'Damp wood', 'Bites, does not sting'],
                  ['[Pharaoh ant](pest/pharaoh-ants)', '1.5 to 2 mm, yellow to reddish', 'Kitchen and bathroom', 'Does not sting people'],
                ],
              },
            },
            'Quebec also has several native Myrmica species that look a lot like the European one. Pain is a good clue. Entomologist André Francoeur, who compiled the list of Quebec ants, [writes](https://entomofaune.qc.ca/entomofaune/fourmis/SF_Myrmicinae.html) (in French) that in his field experience Myrmica rubra is the only one that can hurt as much as a wasp.',
          ],
        },
        {
          heading: 'How long has it been here?',
          blocks: [
            'It comes from Europe and Asia. Researchers [traced it in Quebec](https://myrmecologicalnews.org/cms/index.php?option=com_download&view=download&filename=volume14/mn14_87-96_non-printable.pdf&format=raw) back to 1915, and found it as far north as Quebec City. When their study came out in 2011, most North American records were from the previous ten years, which suggests it is spreading.',
            'We found no official record specific to Montreal. On iNaturalist, though, volunteers have recognized it in photos taken in [Verdun](https://www.inaturalist.org/observations/170027712) and [Le Sud-Ouest](https://www.inaturalist.org/observations/173151222). A photo is not always enough to tell it from a native Myrmica, so have yours identified before you decide what it is.',
          ],
        },
        {
          heading: 'Are there fire ants in Quebec?',
          blocks: [
            'The name "European fire ant" causes confusion. The red imported fire ant, Solenopsis invicta, lives in the southern United States, parts of California and Puerto Rico, according to the [U.S. Department of Agriculture](https://www.aphis.usda.gov/plant-pests-diseases/ifa). It is not among the 108 species recorded in Quebec.',
            'The nest tells them apart. Imported fire ants build a hard mound that can reach 45 to 60 cm high. The European one makes no obvious mound, so you can step on it without knowing.',
          ],
        },
        {
          heading: 'What to do after a sting',
          blocks: [
            {
              steps: [
                'Move away from the nest and brush the ants off your skin, socks and shoes. One ant can sting several times.',
                'Wash the skin with soap and water, then apply ice wrapped in a thin cloth for 10 to 15 minutes. There is no stinger to pull out, because ants do not leave one.',
                'Ask your pharmacist whether a cream or an antihistamine is right for you.',
              ],
            },
            'Pain, redness, swelling and itching are normal, according to the [Merck Manual](https://www.merckmanuals.com/en-ca/home/injuries-and-poisoning/bites-and-stings/bee-wasp-hornet-and-ant-stings). Allergic reactions are uncommon, but the universities of Florida and Maine report a few severe cases with this ant.',
            'Call 911 if the person is wheezing or has trouble breathing, if their lips or tongue swell, if they suddenly vomit or if they pass out. The signs are the same as for a [wasp sting](guide/wasp-nest). If it is less urgent, call Info-Santé at 811.',
          ],
        },
        {
          heading: 'Cut down on nests in the yard',
          blocks: [
            'No insecticide tested by the University of Maine has eliminated a population of European fire ants. Making the yard less inviting helps keep their numbers low. Wear gloves and closed shoes, and tuck your pants into your socks.',
            {
              list: [
                'Remove boards, logs and rocks lying on the ground.',
                'Mow tall grass and water less, so the soil dries out.',
                'Prune whatever keeps the ground in shade.',
                'Check potted plants, soil and mulch before you put them in. That is often how this ant travels.',
                'Do not give away soil or plants from an infested spot.',
              ],
            },
            'In Montreal, a registered domestic insecticide is still allowed outdoors if its ingredient is not one of the 33 banned ones. Red ants are not on the list of cases where an exterminator may apply a commercial product there, though. The rules are summed up on our [pavement ants](pest/pavement-ants) page.',
          ],
        },
        {
          heading: 'Have it identified',
          blocks: [
            'The Invasive Species Centre suggests a simple method. On a cool morning, set apple slices near the nest. An hour later, wear gloves to pick up a slice covered in ants, put it in a closed container and leave it in the freezer overnight.',
            'Then take a close photo with a ruler and [send it to us](whatsapp). We will tell you if it looks like a European fire ant, a pharaoh ant or a carpenter ant. For the last two, we can treat inside the home, and the price depends partly on the number of nests.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do European fire ants nest inside houses?',
          answer: 'The nests researchers describe are outside, in damp soil, under debris or at the foot of trees. A reddish ant 2 mm long in the kitchen in winter is more likely a pharaoh ant.',
        },
        {
          question: 'Can I pour boiling water on the nest?',
          answer: 'It will probably not do much. One colony uses several nests, has several queens and often moves during the summer. You also put yourself in range of the stings.',
        },
        {
          question: 'Why are they all over my yard?',
          answer: 'Nests can be very close together. In infested parts of the northeastern United States there are 0.5 to 1.5 per square metre, compared with 0.3 at most in England.',
        },
        {
          question: 'Can my dog get stung?',
          answer: 'Yes, if it disturbs a nest. Researchers name pets among those likely to do so by accident. Keep it away from the spot and call your vet if its reaction worries you.',
        },
      ],
    },
  },
};

export default redAnts;
