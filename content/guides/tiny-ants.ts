import type { Guide } from '../types';

const tinyAnts: Guide = {
  published: '2026-12-24',
  updated: '2026-12-25',
  photo: 'ants',
  related: ['pest/ants', 'guide/get-rid-of-ants', 'guide/borax-for-ants', 'guide/who-pays-exterminator', 'guide/flying-ants'],
  sources: [
    { label: "Office municipal d'habitation de Montréal, fiches d'identification d'insectes (PDF)", url: 'https://www.omhm.qc.ca/sites/default/files/2018-10/Fiches_insectes_2014%20final%20imprime.pdf' },
    { label: 'Santé Canada, fourmis', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/fourmis.html' },
    { label: 'Entomofaune du Québec, liste des espèces de fourmis (PDF)', url: 'https://mississippientomologicalmuseum.org.msstate.edu/Researchtaxapages/Formicidaepages/ant_pubs_other_authors/QuebecAntsFrancoer2010.pdf' },
    { label: 'Ohio State University, Pharaoh Ant', url: 'https://ohioline.osu.edu/factsheet/HYG-2136-10' },
    { label: 'Purdue University, Pharaoh ant treatment study (PDF)', url: 'https://www.entm.purdue.edu/ants/pubs/8.pdf' },
    { label: 'Penn State Extension, Pavement Ant', url: 'https://extension.psu.edu/pavement-ant' },
  ],
  text: {
    fr: {
      title: 'Petites fourmis dans la maison : laquelle avez-vous?',
      description: "Fourmi pharaon, de pavé, odorante ou ravisseuse : un tableau pour les distinguer et la raison de ne rien vaporiser avant de savoir laquelle vous avez.",
      cardText: "Jaune ou brune, dans la cuisine ou la salle de bain : quoi faire et quoi ne pas vaporiser.",
      heading: 'Quelle est cette petite fourmi dans la maison?',
      summary: "Regardez la couleur. Une fourmi jaune ou rougeâtre d'environ 2 mm est peut-être une fourmi pharaon. Ne vaporisez rien, parce que la colonie pourrait se diviser. En immeuble, avisez le propriétaire, car tous les logements doivent être vérifiés. Une petite fourmi brune ou noire est plus souvent une fourmi de pavé. Contre elle, commencez par un appât.",
      sections: [
        {
          heading: 'Quatre petites fourmis à comparer',
          blocks: [
            {
              table: {
                caption: 'Petites fourmis de maison présentes au Québec',
                head: ['Fourmi', 'Taille et couleur', "L'indice", 'Où est le nid'],
                rows: [
                  ['Pharaon', 'Environ 2 mm, jaune à rougeâtre', 'En file dans la cuisine et la salle de bain, même en hiver', "Au chaud dans l'immeuble : murs, plinthes, tuyaux d'eau chaude"],
                  ['Ravisseuse', '1 à 1,5 mm, jaune à brun pâle', 'La plus petite, attirée par le gras et la viande', 'Dans le sol, une fente ou un mur'],
                  ['De pavé', '2,5 à 4 mm, brune à noire', "Petits tas de sable près d'une fissure", 'Sous la dalle, le trottoir ou le patio'],
                  ['[Odorante](pest/odorous-house-ants)', '2,4 à 3,3 mm, brune à noire', "Sent mauvais quand on l'écrase", "Dehors sous une pierre, ou dans un mur près de l'eau"],
                ],
              },
            },
            "Les quatre figurent dans la liste des fourmis du Québec dressée par l'entomologiste André Francoeur. La pharaon et la ravisseuse se ressemblent beaucoup, et il faut une loupe pour compter les segments au bout de leurs antennes. Collez-en trois ou quatre sur du ruban transparent et [envoyez-nous une photo](whatsapp) de très près.",
            "Si la vôtre fait 6 mm ou plus, comparez-la plutôt avec la [fourmi charpentière](pest/carpenter-ants).",
          ],
        },
        {
          heading: 'Fourmi pharaon : pourquoi ne rien vaporiser',
          blocks: [
            "Chez la plupart des fourmis, une reine s'envole pour fonder une colonie. Chez la fourmi pharaon, une reine et quelques ouvrières partent à pied avec des larves et s'installent plus loin dans le bâtiment. Un insecticide qui les repousse peut déclencher ce départ.",
            "Des chercheurs de l'Université Purdue l'ont vérifié en laboratoire avec la cyperméthrine, un insecticide répulsif. Des colonies se sont divisées, mais seulement après 35 jours. On peut donc croire que l'aérosol a fonctionné, puis voir des fourmis dans une autre pièce le mois suivant.",
            "Tuer la file sur le comptoir change peu de choses, parce qu'environ 90 % de la colonie reste cachée. Un nid peut tenir dans un dé à coudre.",
          ],
        },
        {
          heading: "Pourquoi il faut vérifier tout l'immeuble",
          blocks: [
            "Une infestation de [fourmis pharaon](pest/pharaoh-ants) compte plusieurs nids, et les fourmis circulent entre eux le long des tuyaux et des fils. Si un logement est oublié, les autres se repeuplent à partir de là.",
            "L'Office municipal d'habitation de Montréal demande à ses employés d'intervenir dès qu'il y a des fourmis pharaon dans un logement, peu importe le nombre. Pour la fourmi de pavé, l'Office intervient seulement quand il y en a beaucoup à l'intérieur.",
            "Le traitement repose sur des appâts placés dans tout le bâtiment et remplacés jusqu'à ce que plus rien ne bouge. L'[Université Texas A&M](https://urbanentomology.tamu.edu/urban-pests/ants/pharoah/) parle de plusieurs mois, parfois d'un an, selon l'ampleur du problème. Traiter votre cuisine une seule fois laisserait les autres nids en place.",
          ],
        },
        {
          heading: 'Quoi faire si vous vivez en appartement',
          blocks: [
            {
              steps: [
                "Photographiez la file et une fourmi de près. Notez les pièces, les heures et l'endroit où elles disparaissent.",
                "Écrivez au propriétaire le jour même. Précisez qu'il s'agit peut-être de fourmis pharaon et qu'il ne faut pas vaporiser. Le guide [qui paie l'exterminateur](guide/who-pays-exterminator) contient un modèle d'avis.",
                "Demandez aux voisins d'à côté, d'en haut et d'en bas s'ils en voient aussi.",
                "Mettez le sucre, le gras et la nourriture des animaux dans des contenants fermés. Essuyez les surfaces à l'eau savonneuse. S'il y a déjà un appât, n'y touchez pas et ne lavez pas la piste qui y mène.",
                "Laissez entrer le technicien à chaque visite, même si vous n'en voyez plus.",
              ],
            },
            "Le propriétaire d'un immeuble peut nous joindre par la page [pour les gestionnaires immobiliers](business/property-managers) pour faire inspecter plusieurs logements.",
          ],
        },
        {
          heading: 'De pavé, odorante ou ravisseuse',
          blocks: [
            "Pour ces trois-là, un appât homologué sur la piste est la bonne première étape. Les fourmis de pavé mangent de tout. Les odorantes préfèrent le sucré, et les [ravisseuses](https://extension.psu.edu/thief-ant) le gras ou les protéines. Posez-en deux sortes et laissez-les au moins deux semaines. Les étapes complètes sont dans le guide pour [se débarrasser des fourmis](guide/get-rid-of-ants).",
            "Avant de préparer une recette trouvée en ligne, lisez ce que Santé Canada dit du [borax contre les fourmis](guide/borax-for-ants).",
          ],
        },
        {
          heading: 'Dans la cuisine ou dans la salle de bain',
          blocks: [
            "Dans la cuisine, elles viennent manger. Suivez la file à partir de la nourriture, jusqu'à la fente d'où elles sortent.",
            "Dans la salle de bain, elles cherchent de l'eau ou de la chaleur. Regardez sous le lavabo, autour du tuyau d'eau chaude et le long du bain. De petites fourmis jaunes à cet endroit en janvier sont un indice de plus pour la pharaon, qui se reproduit toute l'année dans un bâtiment chauffé. De petites fourmis noires au sous-sol en hiver peuvent venir d'un nid de fourmis de pavé sous la dalle.",
            "Le prix dépend du nombre de nids et de pièces touchées. L'inspection et la soumission sont gratuites, pour un logement comme pour un immeuble.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Y a-t-il des fourmis pharaon à Montréal?',
          answer: "Oui, l'Office municipal d'habitation de Montréal leur consacre une fiche dans le guide de ses employés. On n'a trouvé aucun chiffre sur le nombre d'immeubles touchés. C'est une espèce introduite, qui vit ici dans les bâtiments chauffés.",
        },
        {
          question: 'La fourmi pharaon est-elle dangereuse?',
          answer: "L'Office la classe comme inoffensive, et elle ne pique pas les gens. Dans un hôpital, on la prend au sérieux parce qu'elle peut contaminer du matériel stérile. Chez vous, jetez la nourriture où vous en trouvez.",
        },
        {
          question: 'Puis-je poser un appât en attendant le propriétaire?',
          answer: "Un appât homologué risque beaucoup moins de diviser la colonie qu'un aérosol. Dites-le quand même au propriétaire et gardez l'emballage, parce que le technicien doit savoir ce qui a été utilisé. Placez-le hors de portée des enfants et des animaux.",
        },
        {
          question: "Pourquoi y en a-t-il au dixième étage?",
          answer: "La fourmi pharaon n'a pas besoin du sol. Selon l'[Université de Californie](https://ipm.ucanr.edu/TOOLS/ANTKEY/pharaoh.html), elle niche dans les murs, derrière l'isolant d'un frigo ou même dans du linge plié, et elle suit les tuyaux et les fils d'une pièce à l'autre. Une fourmi de pavé à cette hauteur serait plus étonnante, puisqu'elle niche dans la terre.",
        },
      ],
    },
    en: {
      title: 'Tiny ants in the house: which kind do you have?',
      description: 'Pharaoh, pavement, odorous house or thief ant: a table to tell them apart, and why you should not spray until you know which one is in your kitchen.',
      cardText: 'Yellow or brown, in the kitchen or the bathroom: what to do and what not to spray.',
      heading: 'What are these tiny ants in my house?',
      summary: 'Check the colour first. A yellow or reddish ant about 2 mm long may be a pharaoh ant. Do not spray, because the colony could split. In an apartment, tell your landlord, since the whole building needs to be checked. A small brown or black ant is more often a pavement ant. Start with bait for those.',
      sections: [
        {
          heading: 'Four tiny ants compared',
          blocks: [
            {
              table: {
                caption: 'Small house ants found in Quebec',
                head: ['Ant', 'Size and colour', 'What gives it away', 'Where the nest is'],
                rows: [
                  ['Pharaoh', 'About 2 mm, yellow to reddish', 'Lines in the kitchen and bathroom, even in winter', 'Somewhere warm indoors: walls, baseboards, hot water pipes'],
                  ['Thief', '1 to 1.5 mm, yellow to light brown', 'The smallest, drawn to grease and meat', 'In soil, a crack or a wall'],
                  ['Pavement', '2.5 to 4 mm, brown to black', 'Little piles of sand near a crack', 'Under the slab, sidewalk or patio'],
                  ['[Odorous house](pest/odorous-house-ants)', '2.4 to 3.3 mm, brown to black', 'Smells rotten when crushed', 'Outside under a rock, or in a wall near water'],
                ],
              },
            },
            'All four are on the list of Quebec ants compiled by entomologist André Francoeur. Pharaoh and thief ants look very much alike, and it takes a magnifier to count the segments at the tip of the antennae. Stick three or four on clear tape and [send us a photo](whatsapp) taken from very close.',
            'If yours is 6 mm or longer, compare it with a [carpenter ant](pest/carpenter-ants) instead.',
          ],
        },
        {
          heading: 'Pharaoh ants: why you should not spray',
          blocks: [
            'In most ants, a queen flies off to start a colony. In pharaoh ants, a queen and a few workers walk away with some larvae and settle elsewhere in the building. An insecticide that repels them can set off that move.',
            'Researchers at Purdue University tested this in the lab with cypermethrin, a repellent insecticide. Some colonies split, but only after 35 days. You could think the spray had worked, then see ants in another room the next month.',
            'Killing the line on the counter changes very little, because about 90% of the colony stays hidden. A nest can fit in a thimble.',
          ],
        },
        {
          heading: 'Why the whole building has to be checked',
          blocks: [
            'A [pharaoh ant](pest/pharaoh-ants) infestation has several nests, and the ants move between them along pipes and wires. If one apartment is missed, the others fill up again from there.',
            "Montreal's public housing office tells its staff to act as soon as there are pharaoh ants in a unit, whatever the number. For pavement ants, it acts only when there are a lot of them indoors.",
            'Treatment relies on bait placed throughout the building and replaced until nothing is moving. [Texas A&M University](https://urbanentomology.tamu.edu/urban-pests/ants/pharoah/) says that can take several months to a year, depending on how bad it is. Treating your kitchen once would leave the other nests in place.',
          ],
        },
        {
          heading: 'What to do in an apartment',
          blocks: [
            {
              steps: [
                'Photograph the line, and one ant up close. Note the rooms, the times and the place where they disappear.',
                'Write to your landlord the same day. Say they may be pharaoh ants and that nobody should spray. Our guide on [who pays the exterminator](guide/who-pays-exterminator) has a notice you can copy.',
                'Ask the neighbours beside, above and below you if they see them too.',
                'Put sugar, grease and pet food in closed containers. Wipe surfaces with soapy water. If there is already bait out, leave it alone and do not wash the trail leading to it.',
                'Let the technician in at every visit, even if you have stopped seeing ants.',
              ],
            },
            'Building owners can reach us through the page [for property managers](business/property-managers) to have several units inspected.',
          ],
        },
        {
          heading: 'Pavement, odorous house or thief ants',
          blocks: [
            'For these three, a registered bait on the trail is the right first step. Pavement ants eat almost anything. Odorous house ants prefer sweets, and [thief ants](https://extension.psu.edu/thief-ant) go for grease or protein. Set out two kinds and leave them for at least two weeks. The full method is in our guide on [how to get rid of ants](guide/get-rid-of-ants).',
            'Before you mix a recipe from the internet, read what Health Canada says about [borax for ants](guide/borax-for-ants).',
          ],
        },
        {
          heading: 'Ants in the kitchen or in the bathroom',
          blocks: [
            'In the kitchen they come to eat. Follow the line from the food back to the crack they come out of.',
            'In the bathroom they are after water or warmth. Look under the sink, around the hot water pipe and along the tub. Tiny yellow ants there in January are one more clue for pharaoh ants, which breed all year in heated buildings. Small black ants in the basement in winter may come from a pavement ant nest under the slab.',
            'The price depends on how many nests and rooms are involved. The inspection and quote are free, for one apartment or a whole building.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are there pharaoh ants in Montreal?',
          answer: "Yes. Montreal's public housing office has a page on them in its staff handbook. We found no figures on how many buildings are affected. The species was introduced here and lives in heated buildings.",
        },
        {
          question: 'Are pharaoh ants dangerous?',
          answer: 'The housing office lists them as harmless, and they do not sting people. Hospitals take them seriously because they can contaminate sterile supplies. At home, throw out any food you find them in.',
        },
        {
          question: 'Can I put out bait while I wait for my landlord?',
          answer: 'A registered bait is much less likely to split the colony than a spray. Tell your landlord anyway and keep the package, because the technician needs to know what was used. Keep it out of reach of children and pets.',
        },
        {
          question: 'Why are there ants on the tenth floor?',
          answer: 'Pharaoh ants do not need soil. The [University of California](https://ipm.ucanr.edu/TOOLS/ANTKEY/pharaoh.html) says they nest in walls, behind fridge insulation or even in folded laundry, and follow pipes and wires from room to room. A pavement ant that high up would be more surprising, since it nests in the ground.',
        },
      ],
    },
  },
};

export default tinyAnts;
