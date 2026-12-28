import type { Business } from '../types';

const monthlyContract: Business = {
  updated: '2026-12-27',
  photo: 'ants',
  related: ['guide/commercial-contract', 'guide/pest-log', 'business/restaurants', 'business/warehouses', 'business/property-managers'],
  sources: [
    { label: 'Gouvernement du Québec, recourir à une entreprise de gestion parasitaire', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire' },
    { label: "Agence canadienne d'inspection des aliments, lutte antiparasitaire", url: 'https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire' },
  ],
  text: {
    fr: {
      name: 'Contrat mensuel',
      cardText: "Une visite par mois pour vérifier les pièges et les points d'entrée. Chaque visite coûte moins cher qu'une visite unique.",
      title: "Contrat d'extermination mensuel à Montréal",
      description: "À quoi sert une visite chaque mois, qui en a besoin et qui peut s'en passer, ce qu'on vérifie et comment commencer. Inspection et soumission gratuites.",
      heading: "Contrat mensuel de gestion parasitaire pour les commerces et les immeubles",
      summary: "Avec le service mensuel, on revient chaque mois vérifier les pièges, les stations et les endroits à risque, et chaque visite coûte moins cher qu'une visite unique. Tous les commerces n'en ont pas besoin. Pour un problème isolé, un traitement ponctuel peut suffire.",
      sections: [
        {
          heading: 'À quoi sert la visite du mois',
          blocks: [
            "Un traitement répond à un problème que vous avez vu. La visite régulière cherche celui que personne n'a encore remarqué : les premières crottes derrière un frigo, un joint de porte qui s'use, des captures qui augmentent au même endroit.",
            "L'[Agence canadienne d'inspection des aliments](https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire) recommande aux entreprises qu'elle réglemente de faire vérifier les pièges et les stations régulièrement, et plus souvent quand il y a des signes d'infestation.",
          ],
        },
        {
          heading: 'Chaque mois, chaque saison ou une seule fois',
          blocks: [
            {
              table: {
                caption: 'Le rythme qui convient le plus souvent',
                head: ['Votre situation', 'Rythme', 'Pourquoi'],
                rows: [
                  ['Restaurant, épicerie ou boulangerie', 'Chaque mois', 'Nourriture, eau et livraisons toute l\'année'],
                  ['Entrepôt avec des quais actifs', 'Chaque mois', 'Portes ouvertes et marchandise qui entre'],
                  ['Immeuble où les coquerelles ou les souris reviennent', 'Chaque mois, puis on réévalue', 'Il faut suivre plusieurs logements'],
                  ['Bureau ou boutique sans aliments, fourmis au printemps', 'Chaque saison', 'Le problème suit les saisons'],
                  ['Nid de guêpes, ou une souris entrée par une porte réparée', 'Une seule fois', 'La cause est réglée'],
                ],
              },
            },
            "Au moment de la soumission, demandez si vous pourrez passer à une visite par saison après quelques mois sans capture ni signe.",
          ],
        },
        {
          heading: "Ce qu'on vérifie à chaque passage",
          blocks: [
            "La liste change selon le bâtiment. Demandez qu'elle soit écrite dans votre soumission.",
            {
              checklist: [
                'Chaque piège et chaque station, avec les captures ou la consommation d\'appât',
                'Les endroits où l\'équipe ou les locataires ont vu quelque chose depuis la dernière visite',
                'Les traces neuves : crottes, peaux, emballages rongés',
                'Les portes, les joints et les trous notés la fois d\'avant',
                'La salle des déchets, les drains et la réserve',
                'Les réparations qui restent à faire de votre côté',
              ],
            },
            "Entre deux visites, notez chaque signalement dans un [registre](guide/pest-log), avec la date et l'endroit. La visite suivante commence par là.",
          ],
        },
        {
          heading: 'Comment le prix est fixé',
          blocks: [
            "Le montant est à déterminer selon le travail : la superficie ou le nombre de logements, le parasite, le nombre de pièges à suivre et la fréquence. Le calculateur vous donne une [estimation](commercialQuote), et l'inspection gratuite sert à l'ajuster.",
          ],
        },
        {
          heading: 'Pour commencer',
          blocks: [
            {
              steps: [
                "Appelez au 514 582-4400 ou remplissez l'[estimation en ligne](commercialQuote).",
                "On inspecte les lieux, sans frais. Selon le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire), l'entreprise doit inspecter avant d'intervenir.",
                'Vous recevez une soumission avec les travaux, les endroits visés et le prix par visite.',
                'S\'il y a une infestation, on la traite d\'abord. Les visites mensuelles prennent le relais pour le suivi.',
              ],
            },
          ],
        },
        {
          heading: 'À demander avant de signer',
          blocks: [
            "Posez ces questions à chaque entreprise, la nôtre comprise, et demandez les réponses par écrit :",
            {
              list: [
                'Combien de temps dure l\'entente, et comment y mettre fin',
                'Ce que vous recevez après chaque visite',
                'Ce qui arrive si un problème survient entre deux visites, et à quel coût',
                "Les produits prévus, avec leur numéro d'homologation",
                'Les parasites inclus et ceux qui ne le sont pas',
              ],
            },
            "Le guide [choisir un contrat de gestion parasitaire](guide/commercial-contract) explique comment comparer deux offres.",
          ],
        },
      ],
      faqs: [
        {
          question: "Faut-il un contrat pour faire traiter une seule fois?",
          answer: "Non. Vous pouvez demander un traitement unique et décider ensuite si un suivi vaut la peine.",
        },
        {
          question: 'Peut-on commencer après un traitement qu\'une autre entreprise a fait?',
          answer: "Oui. Envoyez-nous ce que vous avez : produits, dates et endroits traités. On inspecte quand même avant de proposer un rythme.",
        },
        {
          question: "On a trois adresses. Peut-on les réunir?",
          answer: "Donnez-nous les trois adresses dans la même demande. On inspecte chaque lieu, puisque le travail n'y est pas le même, et la soumission indique ce que chacun demande.",
        },
        {
          question: 'Les visites peuvent-elles se faire avant l\'ouverture?',
          answer: "Quand c'est possible, on travaille en dehors de vos heures d'ouverture. On est ouverts 7 jours. Donnez-nous vos heures au moment de la demande.",
        },
      ],
    },
    en: {
      name: 'Monthly contract',
      cardText: 'A visit every month to check traps and entry points. Each visit costs less than a one-time visit.',
      title: 'Monthly pest control contract in Montreal',
      description: 'What a monthly visit is for, who needs one and who can do without, what we check and how to start. Free inspection and quote for businesses.',
      heading: 'Monthly pest control for businesses and buildings',
      summary: 'With monthly service, we come back every month to check traps, stations and trouble spots, and each visit costs less than a one-time visit. Not every business needs it. For a one-off problem, a single treatment may be enough.',
      sections: [
        {
          heading: 'What the monthly visit is for',
          blocks: [
            'A treatment answers a problem you have seen. A regular visit looks for the one nobody has noticed yet: the first droppings behind a fridge, a door seal wearing out, catches rising in the same spot.',
            'The [Canadian Food Inspection Agency](https://inspection.canada.ca/en/preventive-controls/pest-control) recommends that the businesses it regulates have traps and stations checked regularly, and more often when there are signs of an infestation.',
          ],
        },
        {
          heading: 'Monthly, every season or once',
          blocks: [
            {
              table: {
                caption: 'The schedule that usually fits',
                head: ['Your situation', 'How often', 'Why'],
                rows: [
                  ['Restaurant, grocery store or bakery', 'Every month', 'Food, water and deliveries all year'],
                  ['Warehouse with busy docks', 'Every month', 'Open doors and goods coming in'],
                  ['Building where cockroaches or mice keep coming back', 'Every month, then we reassess', 'Several units need tracking'],
                  ['Office or shop with no food, ants in spring', 'Every season', 'The problem follows the seasons'],
                  ['A wasp nest, or one mouse through a door since repaired', 'Once', 'The cause is dealt with'],
                ],
              },
            },
            'When you ask for the quote, find out whether you can move to one visit a season after a few months with no catches or signs.',
          ],
        },
        {
          heading: 'What we check on each visit',
          blocks: [
            'The list changes from one building to another. Ask to have it written in your quote.',
            {
              checklist: [
                'Every trap and station, with catches or bait eaten',
                'The spots where staff or tenants saw something since the last visit',
                'New traces: droppings, shed skins, gnawed packaging',
                'The doors, seals and holes noted the time before',
                'The garbage room, drains and storage',
                'Repairs still to be done on your side',
              ],
            },
            'Between visits, write every sighting in a [log](guide/pest-log), with the date and place. The next visit starts there.',
          ],
        },
        {
          heading: 'How the price is set',
          blocks: [
            'The amount is to be determined by the work: the floor area or number of units, the pest, how many traps to follow and how often we come. The calculator gives you an [estimate](commercialQuote), and the free inspection refines it.',
          ],
        },
        {
          heading: 'How to start',
          blocks: [
            {
              steps: [
                'Call 514 582-4400 or fill in the [online estimate](commercialQuote).',
                'We inspect the premises at no charge. According to the [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company), a company must inspect before it acts.',
                'You get a quote with the work, the areas concerned and the price per visit.',
                'If there is an infestation, we treat it first. The monthly visits then take over to track it.',
              ],
            },
          ],
        },
        {
          heading: 'What to ask before you sign',
          blocks: [
            'Ask every company these questions, us included, and get the answers in writing:',
            {
              list: [
                'How long the agreement lasts, and how to end it',
                'What you receive after each visit',
                'What happens if a problem shows up between visits, and at what cost',
                'The products planned, with their registration numbers',
                'Which pests are included and which are not',
              ],
            },
            'The guide on [choosing a commercial pest control contract](guide/commercial-contract) explains how to compare two offers.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do we need a contract to have one treatment done?',
          answer: 'No. You can ask for a single treatment and decide later whether follow-up is worth it.',
        },
        {
          question: 'Can we start after another company has treated?',
          answer: 'Yes. Send us what you have: products, dates and areas treated. We still inspect before suggesting how often to come.',
        },
        {
          question: 'We have three addresses. Can we put them together?',
          answer: 'Give us all three addresses in one request. We inspect each site, since the work is not the same, and the quote shows what each one needs.',
        },
        {
          question: 'Can visits happen before we open?',
          answer: 'We work outside your opening hours when we can. We are open 7 days, so tell us your hours when you ask for the quote.',
        },
      ],
    },
  },
};

export default monthlyContract;
