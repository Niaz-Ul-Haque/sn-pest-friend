import type { Guide } from '../types';

const bedBugProducts: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'bed-bugs',
  related: ['pest/bed-bugs', 'guide/get-rid-of-bed-bugs', 'guide/bed-bug-covers', 'guide/diatomaceous-earth', 'guide/bed-bugs-after-treatment'],
  sources: [
    { label: "Santé Canada, punaises de lit : comment s'en débarrasser?", url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-debarrasser.html' },
    { label: 'Santé Canada, recherche dans les étiquettes de pesticides', url: 'https://pr-rp.hc-sc.gc.ca/ls-re/index-fra.php' },
    { label: 'Santé Canada, mise en garde contre des insecticides non homologués (2024)', url: 'https://recalls-rappels.canada.ca/fr/avis-rappel/sante-canada-met-en-garde-contre-presence-sur-marche-insecticides-non-homologues' },
    { label: 'Santé Canada, insecticides non homologués contre les punaises de lit (2015)', url: 'https://recalls-rappels.canada.ca/fr/avis-rappel/sante-canada-avertit-canadiens-ne-pas-utiliser-insecticides-non-homologues-pour-lutte' },
    { label: 'Université Rutgers, ce qui fonctionne et ce qui gaspille votre argent (en anglais)', url: 'https://extension.rutgers.edu/fs1251' },
    { label: 'Université du Kentucky, punaises de lit (en anglais)', url: 'https://entomology.mgcafe.uky.edu/ef636' },
  ],
  text: {
    fr: {
      title: 'Produits contre les punaises de lit : quoi acheter ou éviter',
      description: 'Aérosol, terre de diatomées, vapeur, piège ou bombe insecticide : ce que chaque produit du magasin peut faire contre les punaises de lit, et les dangers.',
      cardText: "Ce que les produits du magasin peuvent faire, et ceux qui peuvent mettre le feu ou empoisonner quelqu'un.",
      heading: 'Produits contre les punaises de lit : quoi acheter, quoi éviter',
      summary: "Un produit du magasin règle rarement une infestation à lui seul. Misez plutôt sur la sécheuse, la vapeur, les housses et les intercepteurs. Un aérosol tue surtout les punaises qu'il touche. N'achetez jamais un insecticide sans numéro d'homologation, et oubliez les bombes insecticides et l'alcool.",
      sections: [
        {
          heading: "Vérifiez d'abord le numéro d'homologation",
          blocks: [
            "Au Canada, un insecticide doit porter un numéro d'homologation d'au plus cinq chiffres, suivi d'une mention de la Loi sur les produits antiparasitaires. S'il n'en a pas, [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-debarrasser.html) demande de ne pas l'acheter et de ne pas l'utiliser.",
            "Le 25 décembre 2026, on a cherché « bed bugs » dans les [étiquettes de Santé Canada](https://pr-rp.hc-sc.gc.ca/ls-re/index-fra.php). Ces mots figurent sur l'étiquette de 109 produits homologués à usage domestique. Parmi eux, 43 contiennent des pyréthrines, 37 de la perméthrine et 6 de la terre de diatomées.",
            "Le numéro permet de vendre le produit pour les usages écrits sur l'étiquette. Il ne garantit pas que vos punaises partiront.",
          ],
        },
        {
          heading: 'Ce que chaque produit peut faire',
          blocks: [
            {
              table: {
                caption: 'Produits vendus au public et leurs limites',
                head: ['Produit', "Ce qu'il fait", 'Sa limite'],
                rows: [
                  ['Sécheuse', 'Tue les punaises et les œufs, au plus chaud pendant 30 minutes', 'Seulement ce qui entre dedans'],
                  ['Nettoyeur à vapeur, 100 °C', 'Tue les punaises et les œufs que la vapeur atteint', 'Il faut avancer lentement et recommencer'],
                  ['[Housses et intercepteurs](guide/bed-bug-covers)', 'Enferment les punaises du lit et attrapent les autres en chemin', 'Ne traitent pas la pièce'],
                  ['Aérosol homologué', 'Tue les punaises touchées par le jet', "Peu d'effet une fois sec"],
                  ['[Terre de diatomées](guide/diatomaceous-earth) homologuée', 'Assèche les insectes qui marchent dedans', 'Salissante, et rarement suffisante'],
                  ['Piège collant', 'Sert contre les coquerelles', "N'est pas fait pour les punaises de lit, selon l'[EPA](https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control)"],
                  ['Appareil à ultrasons', 'Rien contre les punaises', "Les quatre modèles d'une [étude de 2012](https://doi.org/10.1603/ec12166) ne les ont pas repoussées"],
                ],
              },
            },
            "L'[Université Rutgers](https://extension.rutgers.edu/fs1251) classe la plupart des insecticides vendus au public parmi les achats inutiles. Elle explique que la majorité des populations de punaises étudiées résistent aux pyréthrinoïdes, la famille de la perméthrine. L'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef636) ajoute que la plupart des aérosols agissent peu une fois secs.",
          ],
        },
        {
          heading: 'Si vous avez déjà un aérosol à la maison',
          blocks: [
            "On vous conseille de ne pas vaporiser. Le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit) prévient qu'un insecticide mal utilisé peut nuire à votre santé et rendre les punaises plus résistantes. Si vous le faites quand même, suivez l'étiquette à la lettre.",
            {
              list: [
                "Lisez où le produit peut aller. On a comparé des étiquettes : un aérosol à la perméthrine interdit le matelas et les meubles, alors que d'autres, aux pyréthrines, permettent les coutures du matelas.",
                "N'en mettez jamais sur une personne, un animal, la literie, un lit de bébé ou des jouets.",
                "Faites sortir tout le monde, animaux compris, et respectez le délai de retour de l'étiquette.",
                "Gardez la canette loin d'une flamme ou d'une cigarette.",
                "Si un exterminateur s'en vient, n'ajoutez rien et dites-lui ce que vous avez déjà mis.",
              ],
            },
          ],
        },
        {
          heading: "Ce qu'il ne faut jamais utiliser",
          blocks: [
            {
              list: [
                "Une [bombe insecticide](guide/bug-bombs) (fogger). Dans une [étude de 2012](https://doi.org/10.1603/ec12037), trois modèles du commerce ont eu peu ou pas d'effet sur des punaises capturées dans des lieux infestés, même après 2 heures. Le produit n'entre pas dans leurs cachettes.",
                "De l'alcool à friction, du kérosène ou de l'essence. Ils prennent feu facilement. À Rutgers, l'alcool vaporisé directement a tué au plus la moitié des punaises.",
                "Un pesticide prévu pour l'extérieur, comme un produit de jardin ou de ferme. Santé Canada demande de ne pas s'en servir dans une maison.",
                "Un générateur d'ozone. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-debarrasser.html) dit de ne pas s'en servir, parce que le gaz peut causer des problèmes respiratoires.",
                "Un insecticide rapporté de voyage ou acheté en ligne sans numéro canadien. En 2015, [deux enfants sont morts](https://recalls-rappels.canada.ca/fr/avis-rappel/sante-canada-avertit-canadiens-ne-pas-utiliser-insecticides-non-homologues-pour-lutte) au Canada après l'usage d'un pesticide importé contre les punaises, apparemment à base de phosphine.",
                "Un produit au dichlorvos (DDVP), comme ceux vendus sous le nom Sniper. Santé Canada a publié une [mise en garde en 2024](https://recalls-rappels.canada.ca/fr/avis-rappel/sante-canada-met-en-garde-contre-presence-sur-marche-insecticides-non-homologues). S'y exposer peut causer des sueurs, des nausées, des maux de tête et même des convulsions.",
              ],
            },
            "Si quelqu'un se sent mal après avoir été exposé, sortez-le à l'air frais et appelez le Centre antipoison au 1 800 463-5060. S'il respire mal ou perd connaissance, composez le 911. Pour vous débarrasser du produit, apportez-le à un [écocentre](https://montreal.ca/sujets/residus-domestiques-dangereux) avec les résidus domestiques dangereux.",
          ],
        },
        {
          heading: 'Où mettre votre argent',
          blocks: [
            "Si vous êtes locataire, avisez votre propriétaire avant d'acheter quoi que ce soit. La [Ville de Montréal](https://montreal.ca/articles/comment-se-debarrasser-des-punaises-de-lit-98709) demande aux locataires de ne pas régler le problème eux-mêmes, et c'est au propriétaire de faire venir un exterminateur. Notre guide explique [qui paie](guide/who-pays-exterminator).",
            "Commencez par une housse pour le matelas, une pour le sommier et un intercepteur par patte de lit. Ils servent encore après le passage d'un exterminateur. Un nettoyeur à vapeur vaut la peine si vous avez un divan ou un sommier en tissu à traiter.",
            "Comparez ensuite le total avec une soumission pour un traitement. La nôtre est gratuite, comme l'inspection, et le prix dépend entre autres du nombre de pièces où on dort. La page sur les [punaises de lit](pest/bed-bugs) décrit ce qu'on fait sur place.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Les huiles essentielles tuent-elles les punaises de lit?',
          answer: "Rarement assez. Une [étude de 2014](https://pubmed.ncbi.nlm.nih.gov/26470082/) a testé en laboratoire 9 produits à base d'huiles essentielles et 2 détergents. Seulement 2 des 11 ont tué plus de 90 % des jeunes punaises vaporisées directement. Les punaises cachées dans votre sommier ne reçoivent pas ce jet.",
        },
        {
          question: 'Peut-on vaporiser le matelas?',
          answer: "Seulement si l'étiquette le permet, et jamais un lit de bébé. Laissez sécher au complet avant de remettre les draps. La vapeur suivie d'une [housse](guide/bed-bug-covers) évite de mettre un insecticide là où vous dormez.",
        },
        {
          question: 'Pourquoi en reste-t-il après trois canettes?',
          answer: "Le jet n'atteint pas les punaises au fond des fentes, et beaucoup résistent au produit. Les [œufs](guide/bed-bug-eggs) éclosent aussi plus tard. Arrêtez d'en ajouter, gardez les canettes et montrez-les à l'exterminateur.",
        },
        {
          question: 'Comment savoir si mon produit est légal?',
          answer: "Cherchez son numéro d'homologation dans le [registre de Santé Canada](https://pr-rp.hc-sc.gc.ca/ls-re/index-fra.php). Vous pouvez aussi nous [envoyer une photo de l'étiquette](whatsapp), et on vous dira si le numéro y est.",
        },
      ],
    },
    en: {
      title: 'Bed bug sprays and products: what to buy or avoid in Canada',
      description: 'Spray, diatomaceous earth, steam, trap or fogger: what each store-bought product can do about bed bugs in Canada, and which ones are dangerous to use.',
      cardText: 'What store-bought products can do, and which ones can start a fire or poison someone.',
      heading: 'Bed bug sprays and products: what to buy, what to avoid',
      summary: 'A store product rarely clears an infestation on its own. Rely on the dryer, a steamer, encasements and interceptors instead. A spray mostly kills the bugs it touches. Never buy an insecticide without a registration number, and leave foggers and rubbing alcohol alone.',
      sections: [
        {
          heading: 'Check the registration number first',
          blocks: [
            'In Canada an insecticide must carry a registration (PCP) number of up to five digits, next to a mention of the Pest Control Products Act. If it has none, [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-get-rid-them.html) says not to buy it or use it.',
            'On December 25, 2026, we searched for "bed bugs" in the [Health Canada label database](https://pr-rp.hc-sc.gc.ca/ls-re/index-eng.php). Those words are on the label of 109 registered products for home use. Of those, 43 contain pyrethrins, 37 contain permethrin and 6 contain diatomaceous earth.',
            'The number means the product can be sold for the uses written on its label. It does not guarantee that your bed bugs will be gone.',
          ],
        },
        {
          heading: 'What each product can do',
          blocks: [
            {
              table: {
                caption: 'Products sold to the public, and their limits',
                head: ['Product', 'What it does', 'Its limit'],
                rows: [
                  ['Clothes dryer', 'Kills bugs and eggs, on the hottest cycle for 30 minutes', 'Only what fits inside'],
                  ['Steam cleaner, 100 °C', 'Kills the bugs and eggs the steam reaches', 'You have to go slowly, more than once'],
                  ['[Encasements and interceptors](guide/bed-bug-covers)', 'Lock in the bugs in the bed and catch others on their way', 'Do not treat the room'],
                  ['Registered spray', 'Kills the bugs the spray hits', 'Little effect once dry'],
                  ['Registered [diatomaceous earth](guide/diatomaceous-earth)', 'Dries out insects that walk through it', 'Messy, and rarely enough'],
                  ['Sticky trap', 'Works on cockroaches', 'Not meant for bed bugs, says the [EPA](https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control)'],
                  ['Ultrasonic device', 'Nothing against bed bugs', 'The four models in a [2012 study](https://doi.org/10.1603/ec12166) did not repel them'],
                ],
              },
            },
            '[Rutgers University](https://extension.rutgers.edu/fs1251) lists most consumer insecticide sprays among the things that waste your money. It says most of the bed bug populations studied resist pyrethroids, the family permethrin belongs to. The [University of Kentucky](https://entomology.mgcafe.uky.edu/ef636) adds that most sprays do little once they have dried.',
          ],
        },
        {
          heading: 'If you already have a spray at home',
          blocks: [
            'We advise against spraying. The [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/exterminating-bed-bugs) warns that insecticide used the wrong way can harm your health and make bed bugs more resistant. If you do it anyway, follow the label to the letter.',
            {
              list: [
                'Read where the product may go. We compared labels: one permethrin spray forbids mattresses and furniture, while others, made with pyrethrins, allow mattress seams.',
                'Never put it on a person, a pet, bedding, a crib or toys.',
                'Get everyone out, pets included, and wait as long as the label says before going back in.',
                'Keep the can away from flames and cigarettes.',
                'If an exterminator is on the way, add nothing and tell them what you already used.',
              ],
            },
          ],
        },
        {
          heading: 'What never to use',
          blocks: [
            {
              list: [
                'A fogger, or [bug bomb](guide/bug-bombs). In a [2012 study](https://doi.org/10.1603/ec12037), three store models had little or no effect on bed bugs collected from infested sites, even after 2 hours. The mist does not get into their hiding places.',
                'Rubbing alcohol, kerosene or gasoline. They catch fire easily. At Rutgers, alcohol sprayed right on the bugs killed half of them at most.',
                'A pesticide meant for outdoors, such as a garden or farm product. Health Canada says not to use one inside a home.',
                'An ozone generator. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-get-rid-them.html) says not to use one, because the gas can cause breathing problems.',
                'An insecticide brought back from a trip or bought online with no Canadian number. In 2015, [two children died](https://recalls-rappels.canada.ca/en/alert-recall/health-canada-warns-canadians-not-use-unregistered-bedbug-control-products) in Canada after an imported pesticide, apparently phosphine, was used against bed bugs.',
                'A dichlorvos (DDVP) product, such as those sold as Sniper. Health Canada issued a [warning in 2024](https://recalls-rappels.canada.ca/en/alert-recall/health-canada-warns-about-unregistered-insecticides-marketplace). Exposure can cause sweating, nausea, headaches and even convulsions.',
              ],
            },
            'If someone feels sick after being exposed, get them into fresh air and call the Quebec Poison Control Centre at 1 800 463-5060. If they have trouble breathing or pass out, call 911. To get rid of the product, take it to an [ecocentre](https://montreal.ca/en/topics/hazardous-household-waste) with household hazardous waste.',
          ],
        },
        {
          heading: 'Where to put your money',
          blocks: [
            'If you rent, tell your landlord before you buy anything. The [City of Montreal](https://montreal.ca/en/articles/how-to-get-rid-bed-bugs-98709) asks tenants not to deal with the problem on their own, and the landlord has to call an exterminator. Our guide explains [who pays](guide/who-pays-exterminator).',
            'Start with one encasement for the mattress, one for the box spring and an interceptor for each bed leg. You will still use them after an exterminator has been. A steam cleaner is worth it if you have a fabric couch or box spring to treat.',
            'Then compare the total with a quote for treatment. Ours is free, like the inspection, and the price depends partly on how many rooms people sleep in. The [bed bug page](pest/bed-bugs) describes what we do on site.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do essential oils kill bed bugs?',
          answer: 'Rarely enough of them. A [2014 study](https://pubmed.ncbi.nlm.nih.gov/26470082/) tested 9 essential oil products and 2 detergents in a lab. Only 2 of the 11 killed more than 90% of the young bed bugs they were sprayed on. The bugs hidden in your box spring never get that direct spray.',
        },
        {
          question: 'Can I spray my mattress?',
          answer: 'Only if the label allows it, and never a crib. Let it dry completely before you put the sheets back. Steam followed by an [encasement](guide/bed-bug-covers) keeps insecticide away from where you sleep.',
        },
        {
          question: 'Why are there still bugs after three cans?',
          answer: 'The spray does not reach bugs deep in the cracks, and many of them resist it. [Eggs](guide/bed-bug-eggs) also hatch later. Stop adding more, keep the cans and show them to the exterminator.',
        },
        {
          question: 'How do I know if my product is legal?',
          answer: 'Look up its registration number in the [Health Canada database](https://pr-rp.hc-sc.gc.ca/ls-re/index-eng.php). You can also [send us a photo of the label](whatsapp) and we will tell you whether the number is there.',
        },
      ],
    },
  },
};

export default bedBugProducts;
