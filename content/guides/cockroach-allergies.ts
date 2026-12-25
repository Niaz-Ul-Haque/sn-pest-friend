import type { Guide } from '../types';

const cockroachAllergies: Guide = {
  published: '2026-12-25',
  updated: '2026-12-25',
  photo: 'cockroaches',
  related: ['guide/get-rid-of-cockroaches', 'guide/cockroach-eggs', 'guide/pests-from-neighbours', 'guide/who-pays-exterminator', 'pest/cockroaches'],
  sources: [
    { label: 'Direction de santé publique de Montréal, moisissures, coquerelles et rongeurs (dépliant, 2011)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf' },
    { label: 'Direction de santé publique de Montréal, étude sur la santé respiratoire des enfants (2011)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Moisissures_EtudeSanteRespiratoireEnfants.pdf' },
    { label: 'Asthma and Allergy Foundation of America, cockroach allergy', url: 'https://aafa.org/allergies/types-of-allergies/insect-allergy/cockroach-allergy/' },
    { label: 'New England Journal of Medicine, cockroach allergy and asthma in children (1997)', url: 'https://doi.org/10.1056/NEJM199705083361904' },
    { label: 'Journal of Allergy and Clinical Immunology, cockroach allergen abatement (2003)', url: 'https://doi.org/10.1067/mai.2003.1597' },
    { label: 'Journal of Allergy and Clinical Immunology, bait and asthma in children (2017)', url: 'https://doi.org/10.1016/j.jaci.2016.10.019' },
  ],
  text: {
    fr: {
      title: 'Coquerelles, allergies et asthme : quoi faire chez soi',
      description: "Les crottes de coquerelles peuvent aggraver l'asthme d'un enfant. Ce que les études ont mesuré, comment nettoyer et ce qu'un locataire peut demander.",
      cardText: "Ce que les études ont mesuré, comment nettoyer et combien de temps ça prend.",
      heading: 'Coquerelles, allergies et asthme chez les enfants',
      summary: "Les crottes et les débris de coquerelles contiennent des allergènes qui se mêlent à la poussière et peuvent causer ou aggraver l'asthme et la rhinite. Pour les réduire, il faut d'abord éliminer les coquerelles, puis nettoyer. Comptez des mois. Dans un essai américain, l'allergène avait baissé de 96 % sur le plancher des cuisines après six mois.",
      sections: [
        {
          heading: 'Comment une coquerelle peut nuire à la respiration',
          blocks: [
            "Leur salive, leurs crottes et les morceaux de leur corps sont des allergènes. Quand la poussière se soulève, on les respire. La [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf) écrit que cette poussière peut causer la rhinite et l'asthme.",
            "Les signes d'allergie ressemblent à un rhume qui ne finit pas : éternuements, nez bouché ou qui coule, yeux qui piquent, toux. Avec l'asthme, l'enfant peut avoir la respiration qui siffle ou la poitrine serrée, et se réveiller la nuit. Ces signes ont bien d'autres causes, alors parlez-en à un médecin ou à Info-Santé, au 811. Si un enfant a du mal à respirer, appelez le 911.",
          ],
        },
        {
          heading: 'Ce que les études ont trouvé',
          blocks: [
            "À Montréal, la santé publique a interrogé en 2006 les parents d'environ 8 000 enfants de 6 mois à 12 ans. Des coquerelles étaient présentes dans 4,5 % de ces foyers. Le risque de rhinite allergique en hiver y était [environ 25 % plus élevé](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Moisissures_EtudeSanteRespiratoireEnfants.pdf). Pour l'asthme, c'est surtout l'humidité et les moisissures qui ressortaient parmi les problèmes de logement. Cherchez donc les fuites en même temps que les coquerelles.",
            "Une [étude américaine](https://doi.org/10.1056/NEJM199705083361904) a suivi pendant un an 476 enfants asthmatiques des quartiers centraux de grandes villes. Ceux qui étaient allergiques aux coquerelles et dont la chambre contenait beaucoup d'allergène ont été hospitalisés plus de trois fois plus souvent que les autres (0,37 fois par an contre 0,11).",
            "À La Nouvelle-Orléans, des chercheurs ont posé de l'appât chez des enfants qui faisaient de l'asthme modéré ou grave. Sur un an, ces enfants ont eu [moins de symptômes et de visites médicales imprévues](https://doi.org/10.1016/j.jaci.2016.10.019) que ceux du groupe témoin. L'essai comptait 102 enfants. Continuez les médicaments prescrits, même si les coquerelles disparaissent.",
          ],
        },
        {
          heading: "Combien de temps avant que l'allergène baisse",
          blocks: [
            "Les coquerelles meurent en quelques jours ou quelques semaines, mais leurs débris restent. Voici ce que des chercheurs ont mesuré dans la poussière de logements infestés aux États-Unis.",
            {
              table: {
                caption: "L'allergène avant et après, d'après les résumés de quatre essais",
                head: ['Essai', 'Ce qui a été fait', "Résultat sur l'allergène"],
                rows: [
                  ['[2003](https://doi.org/10.1067/mai.2003.1597), 31 logements, dont 16 traités', 'Appât, ménage par des professionnels et conseils aux occupants', 'Après 6 mois, 96 % de moins sur le plancher de la cuisine et 84 % de moins dans les lits'],
                  ['[2004](https://doi.org/10.1016/j.jaci.2003.10.042), suite du même essai, 21 logements', 'Appât seulement, aux mois 6 et 9', 'Dans les logements déjà traités, presque aucun changement entre 6 et 12 mois'],
                  ['[1999](https://doi.org/10.1016/s0091-6749%2899%2970477-x), 48 logements', "Deux applications d'insecticide, ménage laissé aux familles", 'Moitié moins dans la cuisine après 2 mois, puis retour au point de départ ou plus haut à 12 mois'],
                  ['[2007](https://doi.org/10.1016/j.jaci.2007.07.003), 60 logements', "Appât posé par des entomologistes, ou service d'une entreprise commerciale", 'Avec les entomologistes, 91 % de moins dans la cuisine à 12 mois. Avec les entreprises, pas de baisse significative par rapport au groupe témoin'],
                ],
              },
            },
            "Les auteurs de l'essai de 2007 concluent que la baisse dépend du soin mis à éliminer les coquerelles. Avant d'engager une entreprise, demandez-lui comment elle comptera les coquerelles avant et après, quand elle reviendra vérifier et si les logements voisins seront inspectés.",
            "Même après la baisse de 96 %, les planchers de cuisine de l'essai de 2003 dépassaient encore, en moyenne, le seuil que les chercheurs associent aux symptômes d'asthme. Gardez des pièges collants pendant trois mois et recommencez le ménage régulièrement.",
          ],
        },
        {
          heading: 'Nettoyer sans soulever la poussière',
          blocks: [
            {
              steps: [
                "La veille du traitement, dégraissez la cuisine. S'il y a de la graisse à manger, les coquerelles s'intéressent moins à l'appât.",
                "Quand les pièges restent presque vides, passez l'aspirateur derrière la cuisinière et le frigo, dans les armoires et sous les lits, de préférence avec un filtre HEPA. Faites-le quand l'enfant asthmatique est ailleurs.",
                "Plongez le sac de l'aspirateur dans de l'eau savonneuse, comme le conseille [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html).",
                "Lavez les planchers, les comptoirs et l'intérieur des armoires à l'eau avec un nettoyant ordinaire. Ne lavez pas les endroits où il y a de l'appât.",
                "Lavez la literie de l'enfant et passez l'aspirateur sur le matelas et le divan.",
              ],
            },
            "L'eau de Javel n'est pas nécessaire. Dans une [étude de 2001](https://doi.org/10.1016/S1081-1206%2810%2962324-1), elle n'a pas semblé améliorer le résultat. Évitez aussi les aérosols et les [bombes insecticides](guide/get-rid-of-cockroaches). L'[Asthma and Allergy Foundation of America](https://aafa.org/allergies/types-of-allergies/insect-allergy/cockroach-allergy/) juge que les appâts et les pièges peuvent être un meilleur choix, parce que les produits vaporisés irritent certaines personnes allergiques ou asthmatiques.",
          ],
        },
        {
          heading: 'Ce que vous pouvez demander si vous êtes locataire',
          blocks: [
            "Signalez les coquerelles au propriétaire par écrit, avec une photo, et précisez qu'un enfant asthmatique vit dans le logement. La santé publique de Montréal demande au propriétaire de :",
            {
              list: [
                "faire venir un exterminateur qualifié pour traiter tout l'immeuble",
                'boucher les trous et les fissures',
                "réparer les fuites et l'humidité excessive",
                'garder les contenants à déchets fermés et leur local propre',
              ],
            },
            "S'il ne fait rien, appelez le 311 pour demander une inspection. Notre guide explique [qui paie l'exterminateur](guide/who-pays-exterminator), et un autre parle des [coquerelles du voisin](guide/pests-from-neighbours).",
            "L'inspection est gratuite chez nous. Le traitement d'un logement contre les [coquerelles](pest/cockroaches) commence à 120 $, taxes incluses, avec un gel appât posé dans les fentes.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Comment savoir si mon enfant est allergique aux coquerelles?',
          answer: "Il faut voir un médecin. Il pose des questions sur les symptômes et peut demander un test cutané ou une prise de sang. Un test positif ne suffit pas à lui seul : le médecin le compare à ce que vit l'enfant. Dites-lui que vous avez vu des coquerelles, et depuis quand.",
        },
        {
          question: 'Une coquerelle morte peut-elle causer une réaction?',
          answer: "Oui, selon l'Asthma and Allergy Foundation of America. Ramassez les mortes à l'aspirateur au lieu de les laisser sécher derrière les électros. Les [œufs vides et les crottes](guide/cockroach-eggs) sont à enlever aussi.",
        },
        {
          question: "Est-ce qu'un purificateur d'air suffit?",
          answer: "Non, il ne touche pas aux coquerelles. Dans un [essai américain](https://doi.org/10.1016/S1081-1206%2810%2961012-5) auprès de 100 enfants, on a combiné un purificateur, l'extermination, des housses de matelas et des conseils. Les enfants ont eu moins de symptômes le jour, mais les symptômes la nuit et les visites à l'urgence n'ont pas changé de façon significative.",
        },
        {
          question: 'Le traitement est-il un risque pour une personne asthmatique?',
          answer: "Dites au technicien qu'il y a de l'asthme à la maison avant qu'il choisisse le produit. La personne doit sortir pendant l'application et [attendre au moins 12 heures](guide/after-treatment) avant de rentrer, ou plus si l'avis le dit. Pour ses médicaments, parlez à son médecin ou à un pharmacien.",
        },
      ],
    },
    en: {
      title: 'Cockroach allergies and asthma: what helps at home',
      description: "Cockroach droppings can make a child's asthma worse. What the studies measured, how to clean, how long it takes and what a tenant can ask for.",
      cardText: 'What the studies measured, how to clean and how long it takes.',
      heading: 'Cockroaches, allergies and asthma in children',
      summary: 'Cockroach droppings and body parts contain allergens that mix with dust and can cause or worsen asthma and allergic rhinitis. To lower the level, you have to get rid of the cockroaches first, then clean. Expect it to take months. In one American trial, the allergen on kitchen floors was down 96% after six months.',
      sections: [
        {
          heading: 'How cockroaches affect breathing',
          blocks: [
            'Their saliva, droppings and body parts are allergens. When dust gets stirred up, people breathe them in. [Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf) (in French) writes that this dust can cause rhinitis and asthma.',
            'An allergy looks like a cold that never ends: sneezing, a stuffy or runny nose, itchy eyes, a cough. With asthma, a child may wheeze, feel tightness in the chest and wake up at night. These signs have many other causes, so talk to a doctor or to Info-Santé, at 811. If a child has trouble breathing, call 911.',
          ],
        },
        {
          heading: 'What the studies found',
          blocks: [
            'In 2006, Montreal public health surveyed the parents of about 8,000 children aged 6 months to 12 years. There were cockroaches in 4.5% of those homes. Where there were cockroaches, the risk of winter allergic rhinitis was [about 25% higher](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Moisissures_EtudeSanteRespiratoireEnfants.pdf) (in French). For asthma, dampness and mould stood out most among the housing problems. So look for leaks while you look for cockroaches.',
            'An [American study](https://doi.org/10.1056/NEJM199705083361904) followed 476 children with asthma from inner-city areas for a year. Those who were allergic to cockroaches and had a lot of the allergen in their bedroom were hospitalized more than three times as often as the others (0.37 times a year compared with 0.11).',
            'In New Orleans, researchers placed bait in the homes of children with moderate to severe asthma. Over a year, those children had [fewer symptoms and unplanned medical visits](https://doi.org/10.1016/j.jaci.2016.10.019) than the comparison group. The trial had 102 children in all. Keep up any prescribed medication, even if the cockroaches are gone.',
          ],
        },
        {
          heading: 'How long before the allergen drops',
          blocks: [
            'Cockroaches die within days or weeks, but what they leave behind stays. This is what researchers measured in the dust of infested homes in the United States.',
            {
              table: {
                caption: 'Allergen before and after, from the abstracts of four trials',
                head: ['Trial', 'What was done', 'Effect on the allergen'],
                rows: [
                  ['[2003](https://doi.org/10.1067/mai.2003.1597), 31 homes, 16 of them treated', 'Bait, cleaning by professionals and advice to the occupants', 'After 6 months, 96% less on the kitchen floor and 84% less in the beds'],
                  ['[2004](https://doi.org/10.1016/j.jaci.2003.10.042), same trial continued, 21 homes', 'Bait only, at months 6 and 9', 'In the homes already treated, almost no change between months 6 and 12'],
                  ['[1999](https://doi.org/10.1016/s0091-6749%2899%2970477-x), 48 homes', 'Two insecticide applications, cleaning left to the families', 'Half as much in the kitchen after 2 months, then back to the starting point or higher at 12 months'],
                  ['[2007](https://doi.org/10.1016/j.jaci.2007.07.003), 60 homes', 'Bait placed by entomologists, or service from a commercial company', 'With the entomologists, 91% less in the kitchen at 12 months. With the companies, no significant drop compared with the control group'],
                ],
              },
            },
            'The authors of the 2007 trial conclude that the drop depends on how thoroughly the cockroaches are eliminated. Before you hire a company, ask how it will count cockroaches before and after, when it will come back to check, and whether the neighbouring units will be inspected.',
            'Even after the 96% drop, kitchen floors in the 2003 trial were still, on average, above the level researchers link to asthma symptoms. Leave sticky traps out for three months and keep repeating the cleaning.',
          ],
        },
        {
          heading: 'Cleaning without stirring up dust',
          blocks: [
            {
              steps: [
                'The day before the treatment, degrease the kitchen. Cockroaches with grease to eat are less interested in bait.',
                'Once the traps stay almost empty, vacuum behind the stove and fridge, inside the cupboards and under the beds, with a HEPA filter if you can. Do it when the child with asthma is somewhere else.',
                'Put the vacuum bag in soapy water, as [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/cockroaches.html) advises.',
                'Wash floors, counters and the inside of cupboards with water and an ordinary cleaner. Do not wash the spots where there is bait.',
                "Wash the child's bedding, and vacuum the mattress and couch.",
              ],
            },
            'You do not need bleach. In a [2001 study](https://doi.org/10.1016/S1081-1206%2810%2962324-1), it did not seem to improve the result. Skip aerosol sprays and [bug bombs](guide/get-rid-of-cockroaches) as well. The [Asthma and Allergy Foundation of America](https://aafa.org/allergies/types-of-allergies/insect-allergy/cockroach-allergy/) says baits and traps may be a better choice, because sprays may irritate some people with allergies or asthma.',
          ],
        },
        {
          heading: 'What you can ask for as a tenant',
          blocks: [
            'Report the cockroaches to your landlord in writing, with a photo, and say that a child with asthma lives in the home. Montreal public health asks landlords to:',
            {
              list: [
                'bring in a qualified exterminator to treat the whole building',
                'seal holes and cracks',
                'repair leaks and excess humidity',
                'keep garbage containers closed and the garbage room clean',
              ],
            },
            'If nothing happens, call 311 and ask for an inspection. Our guide explains [who pays the exterminator](guide/who-pays-exterminator), and another covers [cockroaches from a neighbour](guide/pests-from-neighbours).',
            'Our inspection is free. [Cockroach](pest/cockroaches) treatment for an apartment starts at $120, taxes included, with gel bait placed in the cracks.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How do I know if my child is allergic to cockroaches?',
          answer: "You need to see a doctor, who will ask about symptoms and may order a skin test or a blood test. A positive test is not enough on its own, so the doctor compares it with what the child is going through. Mention that you have seen cockroaches, and since when.",
        },
        {
          question: 'Can a dead cockroach cause a reaction?',
          answer: 'Yes, according to the Asthma and Allergy Foundation of America. Vacuum up the dead ones instead of letting them dry out behind the appliances. The [empty egg cases and droppings](guide/cockroach-eggs) need to go too.',
        },
        {
          question: 'Is an air purifier enough?',
          answer: 'No, it does nothing to the cockroaches. An [American trial](https://doi.org/10.1016/S1081-1206%2810%2961012-5) with 100 children combined a purifier with extermination, mattress covers and advice. The children had fewer daytime symptoms, but night symptoms and emergency visits did not change significantly.',
        },
        {
          question: 'Is the treatment a risk for someone with asthma?',
          answer: "Tell the technician there is asthma in the home before they choose the product. The person has to be out during the application and [wait at least 12 hours](guide/after-treatment) before going back in, or longer if the notice says so. For their medication, talk to their doctor or a pharmacist.",
        },
      ],
    },
  },
};

export default cockroachAllergies;
