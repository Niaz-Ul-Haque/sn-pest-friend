import type { Area } from '../types';

const anjou: Area = {
  updated: '2026-12-25',
  pests: ['cockroaches', 'bed-bugs', 'spiders', 'mice', 'carpenter-ants'],
  nearby: ['saint-leonard', 'east-end', 'mercier-hochelaga'],
  sources: [
    { label: 'Ville de Montréal, Anjou', url: 'https://montreal.ca/apropos/anjou' },
    { label: "Ville de Montréal, profil sociodémographique 2016 d'Anjou", url: 'https://ville.montreal.qc.ca/pls/portal/url/item/5383BC14CE396000E0530A9301326000' },
    { label: "Ville de Montréal, évaluation du patrimoine urbain d'Anjou", url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/02_evaluation_patrimoine_anj.pdf' },
    { label: 'Ville de Montréal, demander une inspection dans un logement', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement' },
    { label: 'Ville de Montréal, collecte des ordures ménagères', url: 'https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-ordures-menageres' },
    { label: 'Projet ligne bleue, nouvelles stations', url: 'https://www.projetlignebleue.info/nouvelles-stations' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Anjou : condos, maisons et commerces',
      description: 'Coquerelle dans la salle de lavage, araignées près du lac, souris dans un split-level : on se rend à Anjou 7 jours sur 7. Appelez au 514 582-4400.',
      heading: 'Un exterminateur qui se déplace à Anjou',
      summary: "Si vous êtes locataire à Anjou, envoyez l'avis au propriétaire par courrier recommandé. Gardez-en une copie avec le reçu de la poste, parce que l'arrondissement demande les deux. Pour une inspection gratuite, appelez-nous au 514 582-4400. On part de LaSalle, à environ 26 km des Galeries d'Anjou.",
      facts: [
        { label: 'Distance', value: "Environ 26 km de LaSalle aux Galeries d'Anjou" },
        { label: 'Bâtiments typiques', value: 'Petits immeubles, tours, bungalows et split-levels' },
        { label: 'Avis au propriétaire', value: 'Courrier recommandé, 10 jours ouvrables pour agir' },
        { label: 'Ordures par commerce', value: '720 litres au maximum' },
      ],
      sections: [
        {
          heading: 'La salle de lavage, premier endroit à vérifier',
          blocks: [
            "Au recensement de 2016, 57 % des logements d'Anjou étaient des appartements dans un immeuble de moins de cinq étages. Si le vôtre a une salle de lavage commune, tout le monde y dépose son linge, et les laveuses y laissent de la chaleur et de l'eau.",
            "Pour savoir s'il y a des [coquerelles](pest/cockroaches), descendez tard le soir, allumez d'un coup et regardez le plancher derrière les appareils. Si vous en voyez une, prenez-la en photo et parlez de la salle de lavage dans la lettre recommandée au propriétaire. Traiter votre cuisine ne changera rien à la pièce du bas.",
            'Contre les [punaises de lit](pest/bed-bugs), transportez votre linge dans un sac fermé et videz-le directement dans la machine, sans passer par la table à plier. Au moins 30 minutes de sécheuse au cycle le plus chaud tuent les punaises dans les vêtements. Le lit et les murs, eux, demandent un traitement.',
          ],
        },
        {
          heading: 'Anjou-sur-le-Lac : araignées au balcon, souris au garage',
          blocks: [
            "Au nord de la rue Bombardier, ce quartier longe un lac artificiel. Le soir, une lampe de balcon près de l'eau peut attirer des moucherons, et les [araignées](pest/spiders) font leurs toiles là où il y a des insectes. Éteignez-la pendant une semaine et enlevez les toiles au balai. Si les araignées reviennent à l'intérieur, on peut les traiter.",
            "Dans une copropriété, une [souris](pest/mice) vue au garage ou dans un casier de rangement concerne tout l'immeuble. Écrivez au syndicat avec la date, l'endroit et une photo des crottes. Le guide sur [la vermine dans un condo](guide/condo-pests) explique ce qui relève de vous et ce qui relève des parties communes.",
          ],
        },
        {
          heading: 'Split-levels de la Loire : cherchez au plus bas',
          blocks: [
            "Les secteurs de la Loire et du boulevard Yves-Prévost sont surtout faits de bungalows et de split-levels, selon une étude de la Ville de 2004. Entre deux demi-étages, il peut rester des vides où une souris circule sans qu'on la voie. Le bruit trompe, alors fiez-vous aux crottes. Cherchez-les au niveau le plus bas, sous l'escalier et derrière le chauffe-eau, et placez vos trappes là, contre le mur.",
            "Des pas rapides au plafond en plein jour font plutôt penser à un écureuil. On ne s'occupe pas des animaux sauvages, mais [ce guide](guide/squirrels-in-attic) vous dit par quoi commencer.",
            "Autour d'Yves-Prévost, les rues sont bordées d'arbres matures. Faites tailler les branches qui touchent au toit. S'il reste une vieille souche au fond de la cour, regardez-la aussi : des [fourmis charpentières](pest/carpenter-ants) peuvent y nicher et entrer dans la maison pour manger.",
          ],
        },
        {
          heading: "Aux Galeries ou au parc d'affaires, comptez vos sacs",
          blocks: [
            "Le boulevard des Galeries-d'Anjou et son centre commercial regroupent plus de 175 boutiques, restaurants et services, et le marché public Les Halles d'Anjou est dans les environs. Au nord-est, le secteur industriel couvre 40 % de l'arrondissement et compte plus de 600 entreprises.",
            "La collecte municipale prend au plus 720 litres d'ordures par établissement, l'équivalent de deux bacs de 360 litres. La même limite vaut pour un commerce de l'avenue de Chaumont ou de la rue Jarry Est, dans le Haut-Anjou. Si votre cuisine en produit davantage, les sacs qui restent dehors peuvent nourrir des souris et des rats. Réglez ça avec un conteneur fermé avant de payer pour des trappes.",
            'Dans un bureau ou un entrepôt, on demande à voir la salle à manger des employés : sous le frigo, derrière la machine distributrice, dans le bac de canettes. La page [pour les entrepôts](business/warehouses) décrit ce service.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Quels papiers faut-il pour demander une inspection à Anjou?',
          answer: "Il en faut deux : une copie de l'avis envoyé par courrier recommandé et le reçu d'expédition de Postes Canada. L'avis donne 10 jours ouvrables au propriétaire. S'il ne fait rien, appelez le 311 ou présentez-vous au Bureau Accès Montréal. Un propriétaire dont le locataire refuse de préparer le logement doit fournir les mêmes documents. Tout est sur la [page de la Ville](https://montreal.ca/demander-une-inspection-dans-un-logement), une fois Anjou choisi dans la liste.",
        },
        {
          question: "J'habite près du chantier du métro, avenue de Bourgneuf. Que surveiller?",
          answer: "Faites le tour de votre terrain chaque semaine et cherchez un trou frais contre la fondation ou sous le cabanon. Le guide sur les [terriers de rats](guide/rat-burrows) montre comment savoir s'il sert encore. La Ville écrit que des rats peuvent sortir pendant une excavation, sans parler de ce chantier-ci. Le 23 décembre 2026, la [page du projet](https://www.projetlignebleue.info/nouvelles-stations) indiquait que l'excavation des deux accès de la station Anjou n'était pas terminée. Pour un rat sur le trottoir ou dans un parc, appelez le 311.",
        },
        {
          question: 'Mon immeuble a 20 logements et pas de bac brun. Où vont les restes de table?',
          answer: "Dans les ordures, tant que la collecte n'est pas rendue chez vous. À Anjou, elle s'étend par étapes aux immeubles de 9 logements et plus depuis mai 2024, en commençant au nord du boulevard Métropolitain. Pour savoir si c'est votre tour, consultez [Info-collectes](https://montreal.ca/info-collectes). D'ici là, fermez bien le sac et ne le laissez pas une nuit dans le corridor. Si de petites mouches tournent autour de la poubelle, voyez [comment s'en débarrasser](guide/get-rid-of-fruit-flies).",
        },
      ],
    },
    en: {
      title: 'Exterminator in Anjou: condos, houses and shops',
      description: 'A cockroach in the laundry room, spiders near the lake, mice in a split-level: we come to Anjou seven days a week from LaSalle. Call 514 582-4400.',
      heading: 'An exterminator who comes to Anjou',
      summary: "If you rent in Anjou, send the notice to your landlord by registered mail. Keep a copy and the postal receipt, because the borough asks for both. For a free inspection, call us at 514 582-4400. We come from LaSalle, about 26 km from Galeries d'Anjou.",
      facts: [
        { label: 'Distance', value: "About 26 km from LaSalle to Galeries d'Anjou" },
        { label: 'Typical buildings', value: 'Low-rises, towers, bungalows and split-levels' },
        { label: 'Notice to landlord', value: 'Registered mail, 10 working days to act' },
        { label: 'Garbage per business', value: '720 litres at most' },
      ],
      sections: [
        {
          heading: 'Check the laundry room first',
          blocks: [
            'In the 2016 census, 57% of homes in Anjou were apartments in buildings under five storeys. If yours has a shared laundry room, everyone puts their clothes down in there, and the washers leave heat and water behind.',
            'To find out if there are [cockroaches](pest/cockroaches), go down late in the evening, switch the light on and look at the floor behind the machines. If you see one, take a photo and mention the laundry room in your registered letter to the landlord. Treating your own kitchen will do nothing for the room downstairs.',
            'For [bed bugs](pest/bed-bugs), carry your laundry in a closed bag and empty it straight into the machine, skipping the folding table. At least 30 minutes in the dryer on the hottest setting kills the bugs in your clothes. The bed and the walls still need a treatment.',
          ],
        },
        {
          heading: 'Anjou-sur-le-Lac: spiders on the balcony, mice in the garage',
          blocks: [
            'This neighbourhood north of rue Bombardier runs along an artificial lake. A balcony light near water can draw gnats in the evening, and [spiders](pest/spiders) spin their webs where the insects are. Leave it off for a week and sweep the webs down with a broom. If spiders keep turning up inside, we can treat for them.',
            'In a condo, a [mouse](pest/mice) in the garage or in a storage locker is a problem for the whole building. Write to the syndicate with the date, the place and a photo of the droppings. Our guide to [condo pests](guide/condo-pests) explains which parts are yours to look after and which are common.',
          ],
        },
        {
          heading: 'Split-levels around de la Loire: start at the lowest level',
          blocks: [
            "The de la Loire and boulevard Yves-Prévost areas are mostly bungalows and split-levels, according to a 2004 city study. Between two half floors there can be hollow spaces where a mouse moves around unseen. Sound is misleading, so go by the droppings. Look for them on the lowest level, under the stairs and behind the water heater, and set your traps there against the wall.",
            'Quick footsteps overhead in daylight are more likely a squirrel. We do not handle wildlife, but [this guide](guide/squirrels-in-attic) tells you where to start.',
            'The streets around Yves-Prévost are lined with mature trees. Have any branch that touches the roof cut back. If there is an old stump at the end of the yard, check it too, since [carpenter ants](pest/carpenter-ants) can nest in it and come into the house to feed.',
          ],
        },
        {
          heading: 'At the Galeries or the business park, count your bags',
          blocks: [
            "Boulevard des Galeries-d'Anjou and its mall have more than 175 stores, restaurants and services, and the public market, Les Halles d'Anjou, is in the same area. To the northeast, the industrial district covers 40% of the borough and has more than 600 companies.",
            'City collection takes 720 litres of garbage per business at most, which is two 360-litre bins. The same limit applies to a shop on avenue de Chaumont or on Jarry East in Haut-Anjou. If your kitchen makes more than that, the bags left outside can feed mice and rats. Sort that out with a closed container before you pay for traps.',
            'In an office or a warehouse, we ask to see the staff lunchroom: under the fridge, behind the vending machine, in the bin of empty cans. Our [warehouse](business/warehouses) page describes that service.',
          ],
        },
      ],
      faqs: [
        {
          question: 'What paperwork do I need for a city inspection in Anjou?',
          answer: 'Two things: a copy of the notice you sent by registered mail, and the Canada Post shipping receipt. The notice gives the landlord 10 working days. If nothing is done, call 311 or go to the Accès Montréal office. A landlord whose tenant refuses to prepare the unit has to bring the same documents. It is all on the [city page](https://montreal.ca/en/request-dwelling-inspection) once you pick Anjou from the list.',
        },
        {
          question: 'I live near the metro site on avenue de Bourgneuf. What should I watch for?',
          answer: 'Walk around your lot every week and look for a fresh hole against the foundation or under the shed. Our guide to [rat burrows](guide/rat-burrows) shows how to tell if one is in use. The city says rats can come out during excavation, without mentioning this site. On December 23, 2026, the [project page](https://www.projetlignebleue.info/nouvelles-stations) (in French) listed the excavation of both Anjou station entrances as still under way. For a rat on the sidewalk or in a park, call 311.',
        },
        {
          question: 'My building has 20 units and no brown bin. Where do food scraps go?',
          answer: 'In the garbage, until the collection reaches you. Anjou has been adding buildings of 9 units or more in stages since May 2024, starting north of boulevard Métropolitain. To see if it is your turn, check [Info-Collectes](https://montreal.ca/en/info-collections). Meanwhile, tie the bag shut and do not leave it in the hallway overnight. If small flies are circling the garbage can, see [how to get rid of them](guide/get-rid-of-fruit-flies).',
        },
      ],
    },
  },
};

export default anjou;
