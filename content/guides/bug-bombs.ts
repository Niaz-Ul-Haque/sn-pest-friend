import type { Guide } from '../types';

const bugBombs: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'cockroaches',
  related: ['guide/get-rid-of-cockroaches', 'guide/get-rid-of-bed-bugs', 'guide/get-rid-of-fleas', 'guide/choose-exterminator', 'pest/cockroaches'],
  sources: [
    { label: "Santé Canada, modifications à l'homologation des pesticides contenant des pyréthrines", url: 'https://www.canada.ca/fr/sante-canada/services/publications/securite-produits/modifications-homologation-pesticides-contenant-pyrethrines-usages-non-agricoles.html' },
    { label: 'LégisQuébec, Code de gestion des pesticides', url: 'https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201' },
    { label: 'Santé Canada, utilisation sécuritaire des pesticides', url: 'https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html' },
    { label: 'BMC Public Health, study of bug bombs in infested homes (2019)', url: 'https://doi.org/10.1186/s12889-018-6371-z' },
    { label: 'Journal of Economic Entomology, foggers against bed bugs (2012)', url: 'https://doi.org/10.1603/ec12037' },
    { label: 'CDC, illnesses and injuries related to total release foggers (2018)', url: 'https://doi.org/10.15585/mmwr.mm6704a4' },
  ],
  text: {
    fr: {
      title: 'Bombe insecticide au Québec : permise dans un logement?',
      description: "Santé Canada a révoqué l'homologation des bombes insecticides pour la maison. Les règles, le risque de feu, et pourquoi les coquerelles survivent.",
      cardText: 'Ce que disent Santé Canada et le Québec, les dangers, et quoi faire à la place.',
      heading: 'Bombes insecticides et fumigènes : est-ce permis dans un logement?',
      summary: "Non, n'en videz pas chez vous. Les bombes insecticides vendues pour l'intérieur de la maison ont perdu leur homologation, et l'étiquette des modèles commerciaux qui restent interdit de les vider dans une habitation. Elles manquent aussi les coquerelles et les punaises de lit, qui restent à l'abri dans les fentes.",
      sections: [
        {
          heading: 'Ce que disent les règles',
          blocks: [
            "En mars 2023, Santé Canada a réévalué les pyréthrines, l'insecticide de beaucoup de bombes. Selon sa [décision](https://publications.gc.ca/collections/collection_2023/sc-hc/h113-28/H113-28-2023-6-fra.pdf), respirer les gouttelettes qui flottent encore après l'application pose un risque inacceptable, même à la plus petite dose homologuée. L'homologation de toutes les bombes domestiques à base de pyréthrines a été révoquée. La vente devait cesser le [2 mars 2024](https://www.canada.ca/fr/sante-canada/services/publications/securite-produits/modifications-homologation-pesticides-contenant-pyrethrines-usages-non-agricoles.html), et l'utilisation, le 2 septembre 2024. Un modèle à la [perméthrine](https://www.canada.ca/fr/sante-canada/services/publications/securite-produits/changements-homologation-pesticides-contenant-permethrine-usages-structures.html) ne pouvait déjà plus être utilisé depuis août 2022.",
            "Le 25 décembre 2026, on a cherché dans le [registre des étiquettes](https://pr-rp.hc-sc.gc.ca/ls-re/index-fra.php) de Santé Canada. On y a trouvé quatre bombes encore homologuées pour l'intérieur. Ce sont toutes des produits commerciaux, et chaque étiquette interdit de les vider dans une habitation.",
            "Au Québec, l'article 42 du [Code de gestion des pesticides](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201) dit : « Il est interdit d'effectuer un traitement aérosol de pesticides dans un bâtiment qui sert d'habitation sauf au moyen d'une bonbonne pressurisée. » Il vise les personnes qui doivent avoir un permis ou un certificat, donc les exterminateurs. On n'a trouvé aucune règle provinciale sur la personne qui vide une bombe dans son propre logement. Pour elle, c'est la règle fédérale qui compte : utiliser un pesticide non homologué est [illégal au Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-debarrasser.html).",
          ],
        },
        {
          heading: 'Pourquoi elles ratent les coquerelles et les punaises',
          blocks: [
            "La brume monte, puis retombe sur le plancher, le comptoir et le lit. Selon le [NPIC](https://npic.orst.edu/ingred/ptype/fogger.html), un centre d'information américain sur les pesticides, elle n'entre pas dans les fentes où les insectes se cachent.",
            {
              table: {
                caption: 'Ce que les chercheurs ont mesuré',
                head: ['Insecte', 'Essai', 'Résultat'],
                rows: [
                  ['Coquerelles en liberté', 'Quatre modèles, 20 logements ([2019](https://doi.org/10.1186/s12889-018-6371-z))', 'Aucune baisse dans les pièges après 2 et 4 semaines'],
                  ['Coquerelles prises dans ces logements, puis mises en cage au plancher et dans une armoire du haut', 'Mêmes logements', "Aucun modèle n'en a tué plus de 38 %"],
                  ['Punaises de lit', 'Trois modèles, 2 heures ([2012](https://doi.org/10.1603/ec12037))', "Peu ou pas d'effet dans presque tous les cas. Un tissu mince suffisait à les protéger"],
                ],
              },
            },
            "Beaucoup de coquerelles résistent aussi au produit. Des chercheurs ont testé la cyperméthrine, courante dans les bombes américaines, sur des coquerelles prises là où les bombes avaient échoué. Il en fallait environ [200 fois plus](https://doi.org/10.1093/jee/toz120) que pour tuer une coquerelle de laboratoire.",
            "L'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef643) ajoute que ces produits repoussent les insectes, qui s'enfoncent alors dans les murs. En immeuble, ça peut les mener [chez le voisin](guide/pests-from-neighbours).",
          ],
        },
        {
          heading: 'Feu, explosion et intoxication',
          blocks: [
            {
              list: [
                "Le gaz qui pousse le produit hors de la canette peut prendre feu. Des maisons ont brûlé parce que la veilleuse d'une cuisinière ou d'une fournaise était restée allumée, rapporte l'Université du Kentucky.",
                "Une bombe vidée dans un placard ou un autre petit espace peut exploser. C'est écrit sur l'étiquette des modèles commerciaux.",
                "Dans 10 États américains, les autorités ont compté [3 222 cas de maladie](https://doi.org/10.15585/mmwr.mm6704a4) liés à ces bombes entre 2007 et 2015, dont quatre décès. Les deux causes les plus signalées : être resté sur place et être rentré trop tôt. Les symptômes respiratoires étaient les plus fréquents.",
                "L'insecticide se dépose là où vous cuisinez. Dans l'étude de 2019, les résidus sur les surfaces horizontales de la cuisine ont été multipliés par 85 (valeur médiane).",
              ],
            },
          ],
        },
        {
          heading: "Si quelqu'un vient d'en vider une",
          blocks: [
            {
              steps: [
                "Sortez avec les enfants et les animaux. Ne retournez pas chercher un objet.",
                "S'il y a un feu, ou si une personne respire mal ou perd connaissance, appelez le 911. Pour un autre malaise, appelez le Centre antipoison du Québec au [1 800 463-5060](tel:+18004635060).",
                "Avertissez les voisins de palier.",
                "Restez dehors [au moins 12 heures](https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html), comme le demande Santé Canada après un pesticide, ou plus si l'étiquette le dit.",
                "Au retour, un seul adulte ouvre les fenêtres, puis ressort. Laissez aérer quelques heures, sans flamme ni cigarette.",
                "Mettez des gants et lavez à l'eau chaude savonneuse les surfaces de cuisine, la vaisselle restée sortie et les jouets.",
                "Notez le nom du produit et la date. L'exterminateur voudra le savoir.",
              ],
            },
          ],
        },
        {
          heading: 'Quoi faire à la place',
          blocks: [
            {
              list: [
                "Coquerelles : des pièges collants pour trouver la cachette, puis du [gel-appât](guide/get-rid-of-cockroaches) dans les fentes. Dans l'étude de 2019, le gel a nettement réduit leur nombre dans 10 logements.",
                "Punaises de lit : la sécheuse au plus chaud pour le linge, l'aspirateur, puis un [traitement](guide/get-rid-of-bed-bugs) dans les cachettes.",
                "[Fourmis](guide/get-rid-of-ants) : un appât, qu'elles rapportent au nid.",
              ],
            },
            "Si vous louez, avisez le propriétaire avant d'acheter quoi que ce soit. Chez nous, l'inspection est gratuite. Un traitement commence à 120 $ pour des [coquerelles](pest/cockroaches) et à 150 $ pour des [punaises de lit](pest/bed-bugs), taxes incluses. Vous ne savez pas quel insecte c'est? Envoyez une photo [par WhatsApp](whatsapp).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Un exterminateur peut-il utiliser un brumisateur chez moi?',
          answer: "Pas dans une habitation. La [fiche du gouvernement du Québec](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf) dit aux entreprises d'utiliser seulement une bonbonne pressurisée à usage unique et de poser une affiche. Si on vous propose ça, demandez le numéro d'homologation et lisez l'étiquette dans le registre avant d'accepter.",
        },
        {
          question: 'Bombe insecticide et fumigation, est-ce la même chose?',
          answer: "Non, même si on dit souvent « fumigène » pour les deux. La bombe lâche des gouttelettes qui retombent. La fumigation tue avec un gaz, une vapeur ou de la fumée. Au Québec, un gaz comme la phosphine demande un permis et un certificat à part, et l'entreprise doit sceller toutes les ouvertures.",
        },
        {
          question: "J'ai encore une bombe dans l'armoire. J'en fais quoi?",
          answer: "Ne la videz pas et ne la percez pas. À Montréal, les aérosols et les pesticides vont à l'[écocentre](https://montreal.ca/sujets/residus-domestiques-dangereux) avec les résidus domestiques dangereux. D'ici là, rangez-la loin de la chaleur et des enfants. Un numéro d'homologation imprimé sur une vieille canette ne prouve pas qu'il est encore valide.",
        },
        {
          question: 'Un fumigène contre les puces de chat, ça marche?',
          answer: "Mal. La brume se rend difficilement sous le lit et derrière les meubles, là où une application ciblée fait mieux, selon l'Université du Kentucky. Aucun insecticide ne traverse le cocon où la puce devient adulte. Faites traiter le chat par le vétérinaire et passez l'aspirateur [pendant deux semaines](guide/get-rid-of-fleas).",
        },
        {
          question: 'Est-ce que je peux en commander en ligne?',
          answer: "Santé Canada déconseille d'acheter un pesticide en ligne, sauf un produit homologué offert par un détaillant canadien. Ceux d'un vendeur étranger ne sont pas forcément autorisés ici. Cherchez le numéro d'homologation canadien, puis vérifiez dans le registre qu'il est toujours en vigueur et que l'usage dans une habitation est permis.",
        },
      ],
    },
    en: {
      title: 'Bug bombs in Quebec: can you use a fogger at home?',
      description: 'Health Canada cancelled bug bombs made for home use. What the federal and Quebec rules say, the fire risk, and why cockroaches and bed bugs survive.',
      cardText: 'What Health Canada and Quebec say, the dangers, and what to do instead.',
      heading: 'Bug bombs and foggers: are they allowed in a home in Quebec?',
      summary: 'No, do not set one off at home. Bug bombs sold for use inside the home have lost their registration, and the labels of the commercial ones that remain forbid fogging a dwelling. They also miss cockroaches and bed bugs, which stay sheltered in cracks.',
      sections: [
        {
          heading: 'What the rules say',
          blocks: [
            "In March 2023, Health Canada re-evaluated pyrethrins, the insecticide in many bug bombs. Its [decision](https://publications.gc.ca/collections/collection_2023/sc-hc/h113-28/H113-28-2023-6-eng.pdf) found that breathing the droplets left in the air was an unacceptable risk, even at the lowest registered rate. All household bug bombs made with pyrethrins lost their registration. Stores had to stop selling them on [March 2, 2024](https://www.canada.ca/en/health-canada/services/publications/product-safety/changes-registration-pyrethrins-pesticides-non-agricultural-uses.html), and people had to stop using them on September 2, 2024. One made with [permethrin](https://www.canada.ca/en/health-canada/services/publications/product-safety/changes-registration-permethrin-pesticides-uses-structures.html) had already been off limits since August 2022.",
            "On December 25, 2026, we searched Health Canada's [label database](https://pr-rp.hc-sc.gc.ca/ls-re/index-eng.php). We found four bug bombs still registered for indoor use. All of them are commercial products, and every label forbids fogging a dwelling.",
            "In Quebec, section 42 of the [Pesticides Management Code](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%201) reads: \"It is prohibited to carry out pesticide spraying in a building used as a dwelling except with an aerosol can.\" It applies to people who need a permit or certificate, which means exterminators. We found no provincial rule about someone setting off a bug bomb in their own apartment. For them, the federal rule is the one that counts: using a pesticide that is not registered is [illegal in Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-get-rid-them.html).",
          ],
        },
        {
          heading: 'Why they miss cockroaches and bed bugs',
          blocks: [
            'The mist goes up, then settles on the floor, the counter and the bed. According to [NPIC](https://npic.orst.edu/ingred/ptype/fogger.html), a U.S. pesticide information centre, it does not reach the cracks where insects hide.',
            {
              table: {
                caption: 'What researchers measured',
                head: ['Insect', 'Test', 'Result'],
                rows: [
                  ['Cockroaches living in the home', 'Four products, 20 homes ([2019](https://doi.org/10.1186/s12889-018-6371-z))', 'No drop in the traps after 2 and 4 weeks'],
                  ['Cockroaches caught in those homes, then caged on the floor and in an upper cabinet', 'Same homes', 'No product killed more than 38%'],
                  ['Bed bugs', 'Three products, 2 hours ([2012](https://doi.org/10.1603/ec12037))', 'Little or no effect in nearly every case. A thin cloth was enough to protect them'],
                ],
              },
            },
            'Many cockroaches are also resistant to the product. Researchers tested cypermethrin, common in U.S. bug bombs, on cockroaches from homes where bug bombs had failed. It took about [200 times as much](https://doi.org/10.1093/jee/toz120) as it does to kill a laboratory cockroach.',
            'The [University of Kentucky](https://entomology.mgcafe.uky.edu/ef643) adds that these products repel insects, which then move deeper into the walls. In an apartment building, that can take them to [the neighbours](guide/pests-from-neighbours).',
          ],
        },
        {
          heading: 'Fire, explosion and poisoning',
          blocks: [
            {
              list: [
                'The gas that pushes the product out of the can may catch fire. Houses have burned because the pilot light on a stove or furnace was left on, the University of Kentucky reports.',
                'A bug bomb set off in a closet or other small space can explode. The labels of the commercial ones say so.',
                'In 10 U.S. states, authorities counted [3,222 illnesses](https://doi.org/10.15585/mmwr.mm6704a4) linked to bug bombs between 2007 and 2015, four of them fatal. The two causes reported most were staying inside and going back in too early. Respiratory symptoms were the most common.',
                'The insecticide lands where you cook. In the 2019 study, residues on horizontal kitchen surfaces rose 85-fold (median value).',
              ],
            },
          ],
        },
        {
          heading: 'If someone has just set one off',
          blocks: [
            {
              steps: [
                'Get out with the children and pets. Do not go back in for anything.',
                'If there is a fire, or if someone has trouble breathing or passes out, call 911. For any other symptom, call the Quebec Poison Control Centre at [1 800 463-5060](tel:+18004635060).',
                'Warn the neighbours on your floor.',
                'Stay out for [at least 12 hours](https://www.canada.ca/en/health-canada/services/about-pesticides/use-pesticides-safely.html), as Health Canada asks after any pesticide, or longer if the label says so.',
                'When you return, one adult opens the windows and steps back out. Air the place for a few hours, with no flame or cigarette.',
                'Put on gloves and wash kitchen surfaces, dishes that were left out and toys in hot, soapy water.',
                'Write down the product name and the date. The exterminator will want to know.',
              ],
            },
          ],
        },
        {
          heading: 'What to do instead',
          blocks: [
            {
              list: [
                'Cockroaches: sticky traps to find where they hide, then [gel bait](guide/get-rid-of-cockroaches) in the cracks. In the 2019 study, gel sharply cut their numbers in 10 homes.',
                'Bed bugs: the dryer on its hottest setting for fabrics, the vacuum, then a [treatment](guide/get-rid-of-bed-bugs) aimed at the hiding places.',
                '[Ants](guide/get-rid-of-ants): a bait, which they carry back to the nest.',
              ],
            },
            "If you rent, tell your landlord before you buy anything. With us, the inspection is free. Treatment starts at $120 for [cockroaches](pest/cockroaches) and $150 for [bed bugs](pest/bed-bugs), taxes included. Not sure which insect it is? Send a photo [on WhatsApp](whatsapp).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Can an exterminator use a fogging machine in my home?',
          answer: "Not in a dwelling. The [Quebec government's sheet](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf) (in French) tells companies to use only a single-use pressurized can and to put up a poster. If a company offers you this, ask for the registration number and read the label in the database before you agree.",
        },
        {
          question: 'Is a bug bomb the same as fumigation?',
          answer: 'No, although people often use one word for both. A bug bomb releases droplets that settle. Fumigation kills with a gas, a vapour or smoke. In Quebec, a gas such as phosphine requires its own permit and certificate, and the company has to seal every opening.',
        },
        {
          question: 'I still have a bug bomb in the cupboard. What do I do with it?',
          answer: "Do not set it off or puncture it. In Montreal, aerosols and pesticides go to the [ecocentre](https://montreal.ca/en/topics/hazardous-household-waste) with hazardous household waste. Until then, keep it away from heat and children. A registration number printed on an old can does not prove that it is still valid.",
        },
        {
          question: 'Does a fogger work on cat fleas?',
          answer: 'Poorly. The mist has trouble getting under beds and behind furniture, where a targeted treatment does better, says the University of Kentucky. No insecticide gets through the cocoon where a flea turns into an adult. Have the vet treat the cat and vacuum [for two weeks](guide/get-rid-of-fleas).',
        },
        {
          question: 'Can I order one online?',
          answer: 'Health Canada says not to buy a pesticide online unless it is a registered product from a Canadian retailer. Products from foreign vendors may not be authorized here. Look for the Canadian registration number, then check in the database that it is still active and that use in a dwelling is allowed.',
        },
      ],
    },
  },
};

export default bugBombs;
