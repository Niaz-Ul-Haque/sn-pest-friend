import type { Guide } from '../types';

const pestControlWords: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'cockroaches',
  related: ['guide/choose-exterminator', 'guide/bug-bombs', 'guide/pesticide-rules', 'guide/after-treatment'],
  sources: [
    { label: 'Office québécois de la langue française, extermination', url: 'https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17566057/extermination' },
    { label: 'LégisQuébec, Code de gestion des pesticides', url: 'https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201' },
    { label: 'LégisQuébec, règlement sur les permis et les certificats de pesticides', url: 'https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%202' },
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: 'Santé Canada, biocides', url: 'https://www.canada.ca/fr/sante-canada/services/medicaments-produits-sante/biocides.html' },
    { label: 'National Pesticide Information Center, fiche sur le méthoprène (en anglais)', url: 'https://npic.orst.edu/factsheets/methogen.html' },
  ],
  text: {
    fr: {
      title: 'Extermination, fumigation, gestion parasitaire : les mots',
      description: 'La fumigation se fait au gaz, dans un lieu scellé. Voyez ce que veulent dire extermination, pesticide, biocide, appât, résiduel et IGR sur une soumission.',
      cardText: "Les mots d'une soumission, avec les définitions officielles.",
      heading: "Extermination, fumigation, gestion parasitaire : que veulent dire les mots d'une soumission?",
      summary: "Extermination et gestion parasitaire désignent le même travail. La fumigation est un traitement au gaz dans un lieu scellé. Elle demande son propre permis, et les parasites courants d'un logement ne l'exigent habituellement pas. Sur une soumission, demandez le nom de chaque produit et son numéro d'homologation.",
      sections: [
        {
          heading: 'Extermination, exterminateur et gestion parasitaire',
          blocks: [
            "L'Office québécois de la langue française définit l'[extermination](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17566057/extermination) comme le processus qui élimine les insectes, les animaux et les autres organismes nuisibles des bâtiments et de leurs abords, par des moyens mécaniques ou chimiques. Poser des trappes en fait donc partie.",
            "Pour nommer la personne, l'Office propose [spécialiste en gestion parasitaire](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8453375/specialiste-en-gestion-parasitaire) et admet aussi exterminateur. Le permis du Québec reprend ce terme : C5, [application en gestion parasitaire](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%202).",
            "La [lutte antiparasitaire](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8413178/lutte-antiparasitaire) vise à limiter une population nuisible par des moyens naturels ou artificiels. La lutte intégrée, qu'on abrège IPM en anglais, combine plusieurs méthodes pour ramener les nuisibles à un [niveau acceptable](https://www.canada.ca/fr/sante-canada/services/securite-produits-consommation/pesticides-lutte-antiparasitaire/public/proteger-votre-sante-environnement/pelouses-saines.html). Dans un logement, cela veut dire boucher les entrées, retirer la nourriture, piéger, puis appliquer un produit là où il le faut.",
          ],
        },
        {
          heading: 'La fumigation se fait au gaz, dans un lieu scellé',
          blocks: [
            "L'Office la décrit comme l'opération qui consiste à disperser un [fumigant](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8407977/fumigation) dans une enceinte fermée ou dans le sol. Le Code de gestion des pesticides encadre de près la fumigation au gaz :",
            {
              list: [
                "toutes les ouvertures doivent être scellées pour garder le gaz à l'intérieur (article 45)",
                "les animaux doivent avoir quitté les lieux, les entrées sont scellées et des affiches sont posées (article 46)",
                "personne n'entre tant que la concentration de gaz n'est pas descendue sous celles de l'étiquette (article 48)",
              ],
            },
            "La fumigation à la phosphine, au bromure de méthyle ou au fluorure de sulfuryle, entre autres, demande la [sous-catégorie C6](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%202) du permis. Le permis C5 d'une entreprise de gestion parasitaire ne la couvre pas. Vérifié dans les deux règlements le 25 décembre 2026.",
            "Contre les coquerelles, les punaises de lit, les souris et les fourmis, on emploie habituellement des appâts, des trappes, des produits appliqués dans les fentes ou la chaleur. Si une soumission pour un logement parle de fumigation, demandez s'il s'agit vraiment d'un gaz. Une [bombe insecticide](guide/bug-bombs) n'en est pas une.",
          ],
        },
        {
          heading: "Les autres mots d'une soumission",
          blocks: [
            {
              table: {
                caption: 'Termes courants et leur sens',
                head: ['Mot', "Ce qu'il veut dire"],
                rows: [
                  ['Pesticide', "Selon la [Loi sur les pesticides](https://www.legisquebec.gouv.qc.ca/fr/document/lc/P-9.3), une substance ou un micro-organisme destiné à contrôler, détruire, amoindrir, attirer ou repousser un organisme nuisible."],
                  ['Insecticide', "Un [pesticide qui détruit les insectes](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26505346/insecticide), leurs larves et leurs œufs."],
                  ['Biopesticide', "Un pesticide [fabriqué à partir d'organismes vivants](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8367982/biopesticide)."],
                  ['Biocide', "Au Canada, un [désinfectant ou un assainisseur de surface](https://www.canada.ca/fr/sante-canada/services/medicaments-produits-sante/biocides.html), qui détruit des micro-organismes. Il ne sert pas contre les insectes."],
                  ['Appât', "Une substance qui attire les insectes ou les rongeurs. En gestion parasitaire, c'est souvent un gel ou un bloc qui contient un pesticide. Contre les rongeurs dans un logement, l'exterminateur doit l'employer [sous forme solide et à l'abri de tout contact](https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-9.3,%20r.%201), par exemple dans une station."],
                  ['Poudre', "Une poussière fine placée dans les fentes. La [terre à diatomées](guide/diatomaceous-earth), faite de fossiles marins broyés, reste active tant qu'elle est au sec."],
                  ['Résiduel ou rémanent', "Un produit dont [l'activité persiste après l'application](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26556001/remanent). Selon Santé Canada, ces produits, appliqués dans les fentes, sont les plus utilisés contre les coquerelles."],
                  ['RCI ou IGR', "Régulateur de croissance des insectes. Le [méthoprène](https://npic.orst.edu/factsheets/methogen.html) agit comme une hormone d'insecte. Il peut empêcher la mue, la ponte ou le passage à l'âge adulte, donc la reproduction."],
                ],
              },
            },
          ],
        },
        {
          heading: 'Ce qu\'une soumission devrait nommer',
          blocks: [
            "Le gouvernement du Québec demande qu'un contrat de gestion parasitaire donne [les noms exacts des produits et leurs numéros d'homologation](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire). Sur l'étiquette, ce numéro est accompagné de la mention de la Loi sur les produits antiparasitaires.",
            "Demandez aussi les endroits traités, la raison du traitement et l'heure à laquelle vous pourrez rentrer. Si vous lisez dichlorvos ou propoxur dans une soumission pour votre logement, posez la question. Depuis le 6 juillet 2025, leur application est [interdite dans les habitations](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf), sauf sous forme solide dans un piège ou une station.",
            "Pour vérifier le permis avant de signer, voyez [comment choisir un exterminateur](guide/choose-exterminator).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Extermination et désinfection, est-ce pareil?',
          answer: "Non. L'extermination vise les insectes, les rongeurs et les autres nuisibles. La désinfection vise les micro-organismes, par exemple quand on [nettoie des crottes de souris](guide/mouse-or-rat-droppings).",
        },
        {
          question: 'Un produit non homologué, est-ce permis?',
          answer: "Non. Santé Canada écrit que les pesticides non homologués sont [illégaux au Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-debarrasser.html), parce qu'il n'en a évalué ni la sécurité ni l'efficacité. Cherchez le numéro sur l'étiquette avant d'acheter, surtout en ligne.",
        },
        {
          question: 'Comment dit-on ces mots en anglais?',
          answer: "En anglais, un exterminateur est un exterminator, la lutte antiparasitaire se dit pest control et la lutte intégrée, integrated pest management (IPM). Un appât est un bait, une poudre un dust et un produit rémanent un residual product.",
        },
      ],
    },
    en: {
      title: 'Extermination, fumigation, IPM: words on a quote',
      description: 'Fumigation uses gas in a sealed space. See what extermination, pest control, pesticide, biocide, bait, residual and IGR mean on a quote.',
      cardText: 'The words on a quote, with the official definitions.',
      heading: 'Extermination, fumigation, pest management: what do the words on a quote mean?',
      summary: 'Extermination and pest management are the same job. Fumigation is a gas treatment in a sealed space. It has its own permit, and the common pests in a home do not usually call for it. On a quote, ask for the name of each product and its registration number.',
      sections: [
        {
          heading: 'Extermination, exterminator and pest management',
          blocks: [
            'The Office québécois de la langue française defines [extermination](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/17566057/extermination) (in French) as the process that removes insects, animals and other harmful organisms from buildings and their surroundings, by mechanical or chemical means. Setting traps is part of it.',
            'As a job title, the Office suggests [pest management specialist](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8453375/specialiste-en-gestion-parasitaire) and also accepts exterminator. The Quebec permit uses the same words: C5, [Application for Pest Management](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%202).',
            '[Pest control](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8413178/lutte-antiparasitaire) means limiting a harmful population by natural or artificial means. Integrated pest management, shortened to IPM, combines several methods to bring pests down to an [acceptable level](https://www.canada.ca/en/health-canada/services/consumer-product-safety/pesticides-pest-management/public/protecting-your-health-environment/healthy-lawns.html). In a home, that means closing the way in, removing food, trapping, then applying a product where it is needed.',
          ],
        },
        {
          heading: 'Fumigation uses gas in a sealed space',
          blocks: [
            'The Office describes it as dispersing a [fumigant](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8407977/fumigation) inside a closed space or in the soil. The Pesticides Management Code sets tight rules for gas fumigation:',
            {
              list: [
                'every opening must be sealed to keep the gas inside (section 45)',
                'animals must be out, the entrances are sealed and signs are posted (section 46)',
                'no one goes in until the gas level has dropped below the levels on the label (section 48)',
              ],
            },
            'Fumigation with phosphine, methyl bromide or sulfuryl fluoride, among others, requires [subclass C6](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%202) of the permit. The C5 permit of a pest management company does not cover it. Checked in both regulations on December 25, 2026.',
            'Cockroaches, bed bugs, mice and ants are usually handled with baits, traps, products applied into cracks or heat. If a quote for a home says fumigation, ask whether it really means a gas. A [bug bomb](guide/bug-bombs) is not fumigation.',
          ],
        },
        {
          heading: 'The other words on a quote',
          blocks: [
            {
              table: {
                caption: 'Common terms and what they mean',
                head: ['Word', 'What it means'],
                rows: [
                  ['Pesticide', 'Under the [Pesticides Act](https://www.legisquebec.gouv.qc.ca/en/document/cs/P-9.3), a substance or microorganism intended to control, destroy, mitigate, attract or repel a harmful organism.'],
                  ['Insecticide', 'A [pesticide that destroys insects](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26505346/insecticide), their larvae and their eggs.'],
                  ['Biopesticide', 'A pesticide [made from living organisms](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8367982/biopesticide).'],
                  ['Biocide', 'In Canada, a [surface disinfectant or sanitizer](https://www.canada.ca/en/health-canada/services/drugs-health-products/biocides.html), which destroys microorganisms. It is not used against insects.'],
                  ['Bait', 'A substance that draws insects or rodents. In pest management it is often a gel or a block containing a pesticide. Against rodents in a home, an exterminator must use it [in solid form and out of reach of contact](https://www.legisquebec.gouv.qc.ca/en/document/cr/P-9.3,%20r.%201), in a station for example.'],
                  ['Dust', 'A fine powder placed in cracks. [Diatomaceous earth](guide/diatomaceous-earth), made of crushed marine fossils, stays active as long as it is dry.'],
                  ['Residual', 'A product whose [activity lasts after application](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26556001/remanent). Health Canada says residual products applied into cracks are the most commonly used against cockroaches.'],
                  ['IGR', 'Insect growth regulator. [Methoprene](https://npic.orst.edu/factsheets/methogen.html) acts like an insect hormone. It can stop moulting, egg-laying or the change into an adult, so the insects do not reproduce.'],
                ],
              },
            },
          ],
        },
        {
          heading: 'What a quote should name',
          blocks: [
            'The Quebec government says a pest management contract should give [the exact names of the products and their registration numbers](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company). On the label it reads, for example, Reg. No. 00000 P.C.P. Act, short for Pest Control Products Act.',
            'Ask as well for the areas to be treated, the reason for the treatment and the time you can go back in. If you read dichlorvos or propoxur on a quote for your home, raise it. Since July 6, 2025, applying them is [prohibited in dwellings](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf) (in French), except in solid form in a trap or station.',
            'To check the permit before you sign, see [how to choose an exterminator](guide/choose-exterminator).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are extermination and disinfection the same?',
          answer: 'No. Extermination targets insects, rodents and other pests. Disinfection targets microorganisms, for example when you [clean up mouse droppings](guide/mouse-or-rat-droppings).',
        },
        {
          question: 'Can I use a product that is not registered?',
          answer: 'No. Health Canada says unregistered pesticides are [illegal in Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-get-rid-them.html), since it has not reviewed their safety or how well they work. Look for the number on the label before you buy, especially online.',
        },
        {
          question: 'What are these words in French?',
          answer: 'In French, an exterminator is an exterminateur, pest control is lutte antiparasitaire and integrated pest management is lutte intégrée. A bait is an appât, a dust is a poudre and a residual product is a produit rémanent.',
        },
      ],
    },
  },
};

export default pestControlWords;
