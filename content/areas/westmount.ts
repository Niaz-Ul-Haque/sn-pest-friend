import type { Area } from '../types';

const westmount: Area = {
  updated: '2026-12-25',
  pests: ['mice', 'cockroaches', 'bed-bugs', 'carpenter-ants', 'rats', 'wasps'],
  nearby: ['cdn-ndg', 'sud-ouest', 'downtown'],
  sources: [
    { label: 'Ville de Westmount, ressources pour les locataires', url: 'https://westmount.org/fr/services/services-municipaux/ressources-pour-les-locataires' },
    { label: "Ville de Westmount, règlement 1648 sur l'occupation et l'entretien des immeubles", url: 'https://westmount.org/storage/app/media/ville/administration-et-finances/reglementation-municipale/1648-adoption.pdf' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de Westmount', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/27_evaluation_patrimoine_wes.pdf' },
    { label: 'Ville de Côte-Saint-Luc, ressources pour locataires', url: 'https://cotesaintluc.org/fr/reglements-municipaux/locataires/' },
    { label: 'Ville de Côte-Saint-Luc, lutter contre les rongeurs', url: 'https://cotesaintluc.org/fr/prevention/rongeurs/' },
    { label: 'Ville de Hampstead, règlement 732-1 sur les pesticides', url: 'https://www.hampstead.qc.ca/wp-content/uploads/2024/08/Consolidation_732-1_Pesticides_FR-1.pdf' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de Côte-Saint-Luc, Hampstead et Montréal-Ouest', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/05_evaluation_patrimoine_csl.pdf' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Westmount, Côte-Saint-Luc et Hampstead',
      description: 'Les règles sur les ordures, les logements et les pesticides changent entre Westmount, Côte-Saint-Luc et Hampstead. On va dans les trois : 514 582-4400.',
      heading: 'Exterminateur à Westmount, à Côte-Saint-Luc et à Hampstead',
      summary: "Dans ces trois villes, le 311 et les règlements de Montréal ne s'appliquent pas. On s'y rend de LaSalle, à 8 ou 9 km selon la ville. Au 514 582-4400, commencez par nous dire laquelle est la vôtre, parce qu'à Hampstead un permis peut être nécessaire avant de traiter.",
      facts: [
        { label: 'Distance', value: "Environ 8 km de LaSalle à l'hôtel de ville de Westmount" },
        { label: 'Bâtiments typiques', value: 'Maisons en rangée, bungalows et immeubles locatifs' },
        { label: 'Avis au propriétaire', value: 'À Côte-Saint-Luc, lettre certifiée et 10 jours' },
        { label: 'Pesticides à Hampstead', value: 'Permis temporaire de la Ville, valide 10 jours' },
      ],
      sections: [
        {
          heading: 'Trois hôtels de ville, trois horaires pour les ordures',
          blocks: [
            "Hampstead l'écrit sur sa [page des collectes](https://www.hampstead.qc.ca/fr/environnement/collecte-de-matieres-residuelles/) : ses sacs jaunes restent en dedans jusqu'à 5 h 30, le matin même, pour éviter des problèmes de vermine. [Westmount](https://westmount.org/fr/services/services-municipaux/collectes) et [Côte-Saint-Luc](https://cotesaintluc.org/fr/collecte-des-dechets/informations/) ont aussi leurs heures.",
            {
              table: {
                caption: 'Quand sortir les ordures et qui appeler',
                head: ['Ville', 'Ordures', 'Question sur un logement'],
                rows: [
                  ['Westmount', 'Poubelle dès 20 h la veille, sac dès 6 h le matin', 'Aménagement urbain, 514 989-5270'],
                  ['Côte-Saint-Luc', 'Bac fermé dès 22 h la veille, aucun sac à côté', 'Formulaire de la Ville, après une lettre certifiée'],
                  ['Hampstead', 'Bac dès 18 h la veille, sac jaune dès 5 h 30', 'Hôtel de ville, 514 369-8200'],
                ],
              },
            },
            "Là où vous avez le choix, prenez le contenant à couvercle. Un [rat](pest/rats) n'a pas de mal à percer un sac, et s'il y trouve à manger, il peut revenir la semaine suivante.",
            "À Côte-Saint-Luc, [la Ville](https://cotesaintluc.org/fr/prevention/rongeurs/) dit que la présence de rats pourrait être liée à l'âge du secteur et aux gares de triage du CP. Si vous en voyez un dans un parc ou une ruelle, appelez le 514 485-6800.",
          ],
        },
        {
          heading: "Locataire à Côte-Saint-Luc : deux papiers avant l'inspecteur",
          blocks: [
            "Le règlement 2595 de Côte-Saint-Luc interdit la vermine et les [punaises de lit](pest/bed-bugs) dans un logement. La Ville peut envoyer quelqu'un, mais seulement si votre dossier est complet.",
            {
              steps: [
                'Envoyez au propriétaire une lettre certifiée qui décrit le problème et lui laisse 10 jours pour le régler ou proposer un plan.',
                'Conservez une copie de la lettre et la preuve de livraison.',
                "S'il ne répond pas ou si rien ne change, remplissez le formulaire de la [page pour locataires](https://cotesaintluc.org/fr/reglements-municipaux/locataires/) et joignez les deux documents.",
              ],
            },
            "Le même règlement vous oblige à laisser entrer l'exterminateur et à préparer les lieux s'il le demande. Pour des [coquerelles](pest/cockroaches), la Ville conseille de vider les armoires de la cuisine et de la salle de bain, de dégraisser les murs et la hotte, et de n'utiliser aucun insecticide, maison ou acheté.",
          ],
        },
        {
          heading: 'À Westmount, la liste des trous est dans le règlement',
          blocks: [
            "Depuis le 27 mars 2026, le règlement 1648 oblige à corriger les ouvertures par où entrent les insectes et la vermine. Faites le tour de la maison avec sa liste :",
            {
              list: [
                'fissures et trous non scellés dans les murs ou les fondations;',
                'joints mal calfeutrés ou sans grillage;',
                'seuils et cadres mal ajustés;',
                'fenêtres ouvrantes sans moustiquaire.',
              ],
            },
            "Autour de Dorchester et du bas de l'avenue Greene, la plupart des maisons sont attachées et ont été construites entre 1870 et 1914. Des [souris](pest/mice) entrées chez un voisin peuvent finir dans votre cuisine. Demandez aux gens des deux côtés s'ils entendent gratter, puis dites-le-nous.",
            "Pour tenir les animaux sauvages loin du toit, [la Ville](https://westmount.org/fr/services/services-municipaux/animaux) recommande de couper les branches proches du bâtiment. Ça aide aussi contre les [fourmis charpentières](pest/carpenter-ants), qui se servent des branches et des fils comme chemins.",
          ],
        },
        {
          heading: 'Un permis à vérifier avant de réserver, surtout à Hampstead',
          blocks: [
            "Le règlement 732-1 interdit les pesticides partout à Hampstead, sauf dans quelques cas. Une infestation en est un, si quelqu'un obtient d'abord un permis temporaire de la Ville. Le traitement doit se faire du lundi au samedi, entre 9 h et 16 h. Les occupants de votre immeuble et des bâtiments voisins doivent recevoir un avis écrit de 48 à 72 heures avant.",
            "Le texte ne prévoit pas d'exception pour l'intérieur d'une maison. Avant de réserver, demandez à l'entreprise, la nôtre comprise, s'il faut un permis et qui le demande. Appelez ensuite la Ville au 514 369-8200 pour confirmer la réponse.",
            "Si vous avez un nid de [guêpes](pest/wasps) à Hampstead, laissez la canette au magasin. Seule une personne qui a un permis ou un certificat du ministère de l'Environnement peut y appliquer un pesticide. Un particulier risque une amende de 100 $ à 1 000 $ dès la première infraction.",
            "À Côte-Saint-Luc, la Ville n'exige pas de permis pour du poison à rats utilisé dans un bâtiment. Dehors, l'exterminateur doit avoir un permis annuel. Demandez à l'entreprise si elle l'a, la nôtre comprise. À Westmount, appelez la Ville au 514 989-5200 pour savoir si un permis est exigé.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Après un traitement contre les punaises à Côte-Saint-Luc, quand puis-je rentrer?',
          answer: "La Ville dit d'attendre au moins 6 heures. C'est 12 heures pour les enfants et pour les personnes allergiques ou qui ont des problèmes respiratoires, et 24 heures pour les femmes enceintes, les bébés et les petits qui ne marchent pas encore. Les animaux sortent aussi. Si l'avis laissé par le technicien indique un délai plus long, suivez l'avis. Le guide [après le traitement](guide/after-treatment) couvre la suite.",
        },
        {
          question: "Le concierge de mon immeuble à Westmount ne fait rien. Est-ce qu'un courriel compte?",
          answer: "Oui, si on vous répond. Sans accusé de réception, la Ville prévient que vous ne pourrez pas prouver l'envoi. Envoyez donc la même demande par courrier recommandé, avec des photos datées. Westmount parle d'un délai raisonnable, sans donner de nombre de jours. Ensuite, appelez l'aménagement urbain au 514 989-5270 ou le Tribunal administratif du logement.",
        },
        {
          question: "J'ai un bungalow à Côte-Saint-Luc. Par où entrent les souris?",
          answer: "Dans les rues de bungalows et de split-levels bâtis en série, commencez par le voisin. S'il a déjà trouvé un trou chez lui, le vôtre est peut-être au même endroit. Regardez ensuite la porte de garage, la sortie de sécheuse et le passage des tuyaux dans la fondation. Pour des souris, le prix dépend des entrées à boucher, et l'inspection est gratuite.",
        },
      ],
    },
    en: {
      title: 'Exterminator in Westmount, Côte-Saint-Luc, Hampstead',
      description: 'Rules on garbage, rentals and pesticides differ between Westmount, Côte-Saint-Luc and Hampstead. We work in all three. Call 514 582-4400.',
      heading: 'Exterminator in Westmount, Côte-Saint-Luc and Hampstead',
      summary: "Montreal's 311 line and by-laws do not cover these three cities. We drive over from LaSalle, 8 or 9 km depending on which one you live in. Tell us that first when you call 514 582-4400, because Hampstead may require a permit before anything is treated.",
      facts: [
        { label: 'Distance', value: 'About 8 km from LaSalle to Westmount City Hall' },
        { label: 'Typical buildings', value: 'Row houses, bungalows and rental buildings' },
        { label: 'Notice to landlord', value: 'In Côte-Saint-Luc, certified letter and 10 days' },
        { label: 'Pesticides in Hampstead', value: 'Temporary town permit, valid for 10 days' },
      ],
      sections: [
        {
          heading: 'Three city halls, three garbage schedules',
          blocks: [
            'Hampstead says it on its [collection page](https://www.hampstead.qc.ca/en/environment/waste-collection/): yellow bags stay inside until 5:30 a.m. on pickup day, to prevent vermin problems. [Westmount](https://westmount.org/en/services/municipal-services/waste-collection) and [Côte-Saint-Luc](https://cotesaintluc.org/en/waste-collection/information/) have their own hours.',
            {
              table: {
                caption: 'When to put garbage out and who to call',
                head: ['City', 'Garbage', 'Question about a rental'],
                rows: [
                  ['Westmount', 'Bin from 8 p.m. the night before, bag from 6 a.m.', 'Urban Planning, 514 989-5270'],
                  ['Côte-Saint-Luc', 'Closed bin from 10 p.m. the night before, no bags beside it', "City's online form, after a certified letter"],
                  ['Hampstead', 'Bin from 6 p.m. the night before, yellow bag from 5:30 a.m.', 'Town hall, 514 369-8200'],
                ],
              },
            },
            'Where you have a choice, use the container with a lid. A [rat](pest/rats) has no trouble chewing through a bag, and if it finds food it may be back next week.',
            'In Côte-Saint-Luc, [the city](https://cotesaintluc.org/en/prevention/rodent-control/) says rats could be linked to the age of the area and the CP rail yards nearby. If you see one in a park or a lane, call 514 485-6800.',
          ],
        },
        {
          heading: 'Renting in Côte-Saint-Luc: two documents before an inspector comes',
          blocks: [
            "Côte-Saint-Luc's by-law 2595 bans vermin and [bed bugs](pest/bed-bugs) in a dwelling. The city can send someone, but only once your file is complete.",
            {
              steps: [
                'Send your landlord a certified letter that describes the problem and allows 10 days to fix it or propose a plan.',
                'Keep a copy of the letter and the proof of delivery.',
                "If you get no answer, or nothing changes, fill in the form on the city's [page for tenants](https://cotesaintluc.org/en/by-laws/resources-for-tenants/) and attach both documents.",
              ],
            },
            'The same by-law says you must let the exterminator in and get the place ready if asked. For [cockroaches](pest/cockroaches), the city tells you to empty the kitchen and bathroom cupboards, clean the grease off the walls and range hood, and use no insecticide, homemade or store-bought.',
          ],
        },
        {
          heading: 'Westmount put the list of holes in a by-law',
          blocks: [
            'Since March 27, 2026, by-law 1648 has required openings that let in insects and vermin to be fixed. Walk around your house with its list:',
            {
              list: [
                'cracks and unsealed holes in the walls or foundation',
                'joints that are badly caulked or missing mesh',
                'door sills and frames that do not fit',
                'opening windows with no screen',
              ],
            },
            'Around Dorchester and the lower end of Greene, most houses are attached and were built between 1870 and 1914. [Mice](pest/mice) that got in next door can end up in your kitchen. Ask the people on both sides if they hear scratching, and pass it on to us.',
            'To keep wild animals off the roof, [the city](https://westmount.org/en/services/municipal-services/animals) suggests cutting back branches close to the building. That helps with [carpenter ants](pest/carpenter-ants) too, since they use branches and wires as roads.',
          ],
        },
        {
          heading: 'Check for a permit before you book, especially in Hampstead',
          blocks: [
            'By-law 732-1 bans pesticides everywhere in Hampstead, with a few exceptions. An infestation is one of them, as long as someone gets a temporary town permit first. The treatment has to be done Monday to Saturday, between 9 a.m. and 4 p.m. People in your building and the ones next to it must get a written notice 48 to 72 hours ahead.',
            'The text makes no exception for the inside of a house. Before you book, ask the company, ours included, whether you need a permit and who applies for it. Then call the town at 514 369-8200 to confirm the answer.',
            'If you have a [wasp](pest/wasps) nest in Hampstead, leave the spray can at the store. Only someone with a permit or certificate from the Quebec environment ministry may apply a pesticide there. A first offence can cost an individual $100 to $1,000.',
            'Côte-Saint-Luc does not require a permit for rat poison used inside a building. Outdoors, the exterminator must have a yearly permit. Ask the company whether it has one, ours included. In Westmount, call the city at 514 989-5200 to find out whether you need one.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How long after a bed bug treatment can I go home in Côte-Saint-Luc?',
          answer: 'The city says to wait at least 6 hours. Make it 12 for children and for anyone with allergies or breathing problems, and 24 for pregnant women, babies, and toddlers who are not walking yet. Pets have to leave as well. If the notice your technician leaves gives a longer time, go by the notice. Our guide on what to do [after treatment](guide/after-treatment) covers the rest.',
        },
        {
          question: 'The super in my Westmount building does nothing. Does an email count?',
          answer: 'It does if someone answers it. The city warns that without a reply or a read receipt you cannot prove you sent it. Send the same request by registered mail, with dated photos. Westmount says to allow a reasonable time and gives no number of days. After that, call Urban Planning at 514 989-5270 or go to the rental board (TAL).',
        },
        {
          question: 'I have a bungalow in Côte-Saint-Luc. How are mice getting in?',
          answer: 'On streets where the bungalows and split-levels were built to the same plan, ask your neighbour first. If they found a hole, yours may be in the same place. Then look at the garage door, the dryer vent, and where pipes go through the foundation. For mice, the price depends on how many entry points need closing, and the inspection is free.',
        },
      ],
    },
  },
};

export default westmount;
