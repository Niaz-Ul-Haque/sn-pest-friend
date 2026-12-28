import type { Area } from '../types';

const verdun: Area = {
  updated: '2026-12-25',
  pests: ['cockroaches', 'mice', 'bed-bugs', 'rats', 'carpenter-ants', 'ticks'],
  nearby: ['lasalle', 'sud-ouest', 'south-shore'],
  sources: [
    { label: 'Ville de Montréal, profil sociodémographique 2016 de Verdun', url: 'https://ville.montreal.qc.ca/pls/portal/url/ITEM/5383CB73F85C6062E0530A9301326062' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de Verdun', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/24_evaluation_patrimoine_ver.pdf' },
    { label: 'Ville de Montréal, porter plainte contre un établissement alimentaire', url: 'https://montreal.ca/demarches/porter-plainte-contre-un-etablissement-alimentaire' },
    { label: 'Ville de Montréal, Domaine Saint-Paul', url: 'https://montreal.ca/lieux/domaine-saint-paul' },
    { label: "Ville de Montréal, travaux dans l'arrondissement de Verdun", url: 'https://montreal.ca/articles/travaux-dans-larrondissement-de-verdun-13962' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Verdun : plex, Wellington, Île-des-Sœurs',
      description: "Coquerelles au-dessus d'un resto de Wellington, souris dans un plex, punaises dans une tour de L'Île-des-Sœurs : on vient à Verdun. 514 582-4400.",
      heading: "Exterminateur à Verdun et à L'Île-des-Sœurs",
      summary: "On part de LaSalle, l'arrondissement voisin : environ 6 km jusqu'au métro De l'Église et 12 km jusqu'à L'Île-des-Sœurs. Appelez-nous au 514 582-4400 et dites-nous s'il y a un commerce sous votre logement. Ça change l'endroit où on commence à chercher.",
      facts: [
        { label: 'Distance', value: "Environ 6 km de LaSalle au métro De l'Église" },
        { label: 'Bâtiments typiques', value: 'Plex de brique, petits immeubles et tours' },
        { label: 'Avis au propriétaire', value: 'Écrit (texto accepté), 10 jours ouvrables pour agir' },
        { label: 'Vermine dans un commerce alimentaire', value: 'Inspection des aliments, 514 280-4300' },
      ],
      sections: [
        {
          heading: "Au-dessus d'un commerce de la Well",
          blocks: [
            "Sur Wellington, les immeubles ont en général trois étages : un commerce en bas, des logements en haut. Si le commerce est un restaurant, sa cuisine et la vôtre peuvent se partager un passage de tuyaux. Les [coquerelles](pest/cockroaches) y trouvent la chaleur et l'eau, et elles montent.",
            "Avisez votre propriétaire en premier, parce qu'il peut faire ouvrir les deux locaux. Traiter seulement votre appartement ne suffira pas si la source est au rez-de-chaussée.",
            "Si vous avez vu des rongeurs ou de la vermine à l'intérieur du commerce, la Ville prend ces plaintes au 514 280-4300. Pour des déchets ou des rats derrière la bâtisse, c'est plutôt le 311. Et si le commerce est à vous, on regarde la cuisine, le sous-sol et la porte de livraison pendant la même visite. Notre service aux [commerces](commercial) couvre ce genre de cas.",
          ],
        },
        {
          heading: 'Ruelles, portes cochères et souris',
          blocks: [
            "Au recensement de 2016, 46 % des logements de Verdun dataient d'avant 1961. Dans les rues bâties entre 1900 et 1920, l'arrière donne souvent sur une ruelle. C'est le côté à inspecter pour les [souris](pest/mice) : porte de cour, sortie de sécheuse, marches du sous-sol.",
            "Sur la rue de l'Église, entre Hickson et Galt, les terrains ont été découpés avant qu'on trace des ruelles. On atteint la cour par une porte cochère, un passage qui traverse le rez-de-chaussée. Des poubelles rangées là nourrissent les rongeurs à l'abri, juste sous un plancher. Fermez bien les couvercles et montrez-nous les tuyaux qui percent le plafond du passage.",
          ],
        },
        {
          heading: "Crawford : l'espace derrière le mur du demi-étage",
          blocks: [
            "Le voisinage Crawford est fait de maisons de brique d'un étage et demi. En haut, le plafond suit la pente du toit et laisse un vide derrière les murs bas. Une souris ou un nid de guêpes peut y rester des semaines avant qu'on l'entende.",
            "Dégagez la petite trappe avant notre visite. Si vous balayez de la sciure au même endroit plusieurs jours de suite, gardez-en un peu : c'est un signe de [fourmis charpentières](pest/carpenter-ants), et elles s'installent là où le toit prend l'eau.",
          ],
        },
        {
          heading: "L'Île-des-Sœurs, côté condos et côté boisé",
          blocks: [
            "Dans un condo en hauteur, écrivez au syndicat ou au gestionnaire le jour où vous trouvez une punaise de lit. On doit pouvoir inspecter les logements autour du vôtre, et il faut prévenir leurs occupants.",
            "Dehors, le Domaine Saint-Paul est interdit aux animaux de compagnie, même en laisse. Parmi les raisons, la Ville mentionne les tiques que les chiens ramassent dans le boisé. Si vous marchez dans les sentiers, examinez vos jambes au retour. Notre page sur les [tiques](pest/ticks) montre comment en retirer une.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Mon propriétaire exige une lettre recommandée. A-t-il raison?',
          answer: "Pour la Ville, non. Sa [page sur les inspections](https://montreal.ca/demander-une-inspection-dans-un-logement) accepte aussi, à Verdun, un texto, un courriel, une remise en main propre avec signature ou témoin, ou un huissier. Par contre, elle décrit la lettre recommandée comme une preuve essentielle au Tribunal administratif du logement. Envoyez un texto ce soir et la lettre ensuite. Les étapes suivantes sont dans [qui doit payer l'exterminateur](guide/who-pays-exterminator).",
        },
        {
          question: 'Les travaux du boulevard LaSalle sont finis. Les rats vont-ils partir?',
          answer: "Ne comptez pas là-dessus. La Ville a terminé l'égout et l'aqueduc entre la 2e Avenue et Gordon, mais un rat qui mange et dort chez vous n'a pas de raison de déménager. Cherchez l'ouverture par où il est entré, puis suivez les étapes du guide [comment se débarrasser des rats](guide/get-rid-of-rats).",
        },
        {
          question: 'Est-ce plus cher pour une maison de Crawford que pour un appartement?',
          answer: "Pas forcément. Le prix dépend du travail à faire, par exemple des trous à boucher pour des souris. Pour des punaises de lit, une grande maison en demande plus, parce qu'il faut traiter chaque pièce où quelqu'un dort. Le [calculateur](quote) demande le nombre de chambres.",
        },
      ],
    },
    en: {
      title: "Exterminator in Verdun, Wellington to Nuns' Island",
      description: "Cockroaches above a Wellington restaurant, mice in a plex, bed bugs in a Nuns' Island tower: we cover all of Verdun from LaSalle. Call 514 582-4400.",
      heading: "Exterminator in Verdun and Nuns' Island",
      summary: "We come from LaSalle, right next door. It is about 6 km to De l'Église metro and 12 km to Nuns' Island. When you call 514 582-4400, tell us if there is a business under your apartment, because that changes where we start looking.",
      facts: [
        { label: 'Distance', value: "About 6 km from LaSalle to De l'Église metro" },
        { label: 'Typical buildings', value: 'Brick plexes, low-rises and towers' },
        { label: 'Notice to landlord', value: 'In writing (a text counts), 10 working days to act' },
        { label: 'Vermin inside a food business', value: 'City food inspection, 514 280-4300' },
      ],
      sections: [
        {
          heading: 'Living above a shop on the Well',
          blocks: [
            'Buildings on Wellington are usually three storeys: a business at street level and apartments on top. When that business is a restaurant, its kitchen and yours may share a pipe chase. [Cockroaches](pest/cockroaches) find heat and water in there, and they climb.',
            'Tell your landlord first, since the landlord can get both spaces opened. If the source is on the ground floor, treating your apartment alone will not be enough.',
            'If you have seen rodents or vermin inside the business itself, the city takes those complaints at 514 280-4300. For garbage or rats out behind the building, call 311 instead. If the business is yours, we check the kitchen, basement and delivery door in the same visit. Our [commercial](commercial) service covers cases like this.',
          ],
        },
        {
          heading: 'Lanes, carriage entrances and mice',
          blocks: [
            'In the 2016 census, 46% of Verdun homes dated from before 1961. On streets built between 1900 and 1920, the back of the building often faces a lane. Check that side for [mice](pest/mice): the yard door, the dryer vent, the basement steps.',
            "On rue de l'Église, between Hickson and Galt, the lots were laid out before the city had lanes. You reach the yard through a carriage entrance, a passage cut through the ground floor. Garbage bins stored in there feed rodents out of the rain, directly under someone's floor. Keep the lids shut, and show us any pipes that go through the ceiling of the passage.",
          ],
        },
        {
          heading: 'Crawford: the space behind the upstairs wall',
          blocks: [
            'The Crawford area is made up of storey-and-a-half brick houses. Upstairs, the ceiling follows the roof and leaves a hollow behind the low walls. A mouse or a wasp nest can sit in there for weeks before anyone hears it.',
            'Clear the small hatch before we visit. If you sweep up sawdust in the same spot several days in a row, keep a bit of it. It is a sign of [carpenter ants](pest/carpenter-ants), which settle where a roof lets in water.',
          ],
        },
        {
          heading: "Nuns' Island: the condos and the woods",
          blocks: [
            'In a high-rise condo, write to the syndicate or building manager the day you find a bed bug. We need to inspect the units around yours, and the people living there have to be told.',
            'Outside, pets are banned from the Domaine Saint-Paul woods, even on a leash. One of the reasons the city gives is the ticks dogs pick up there. If you walk the trails, check your legs when you get home. Our [ticks](pest/ticks) page shows how to take one out.',
          ],
        },
      ],
      faqs: [
        {
          question: 'My landlord insists on a registered letter. Is that right?',
          answer: "The city does not require it. In Verdun, its [inspection page](https://montreal.ca/en/request-dwelling-inspection) also accepts a text, an email, hand delivery with a signature or witness, or a bailiff. That page does call a registered letter essential proof if your case goes to the rental board (TAL). Send a text tonight and the letter after. For what happens next, see [who pays the exterminator](guide/who-pays-exterminator).",
        },
        {
          question: 'The work on boulevard LaSalle is done. Will the rats leave?',
          answer: 'Do not count on it. The city has finished the sewer and water lines between 2e Avenue and Gordon, but a rat that eats and sleeps at your place has no reason to move. Find the opening it used, then follow the steps in [how to get rid of rats](guide/get-rid-of-rats).',
        },
        {
          question: 'Does a house in Crawford cost more than an apartment?',
          answer: 'Not always. The price depends on the work, such as the holes to seal for mice. Bed bugs take more work in a big house, because every room where someone sleeps has to be treated. The [calculator](quote) asks how many bedrooms you have.',
        },
      ],
    },
  },
};

export default verdun;
