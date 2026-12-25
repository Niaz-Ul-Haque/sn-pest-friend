import type { Area } from '../types';

const sudOuest: Area = {
  updated: '2026-12-25',
  pests: ['mice', 'rats', 'bed-bugs', 'cockroaches', 'carpenter-ants', 'pavement-ants'],
  nearby: ['verdun', 'lasalle', 'downtown'],
  sources: [
    { label: "Ville de Montréal, évaluation du patrimoine urbain du Sud-Ouest (copie déposée à l'OCPM)", url: 'https://site.ocpm.qc.ca/sites/default/files/pdf/41/5w.pdf' },
    { label: 'Ville de Montréal, profil des ménages et des logements 2021 du Sud-Ouest', url: 'https://donnees.montreal.ca/fr/dataset/8e35e633-cec1-44c2-9a88-8aca9f41e3fd/resource/f717ea56-a6d3-4225-80a5-3f8317d2831d/download/sud-ouest.html' },
    { label: 'Ville de Montréal, campagne de propreté du Sud-Ouest', url: 'https://montreal.ca/articles/se-ramasse-pour-un-effet-monstre-67040' },
    { label: 'Ville de Montréal, demander une inspection dans un logement (Le Sud-Ouest)', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement?arrondissement=SO' },
    { label: 'Ville de Montréal, chantiers dans Le Sud-Ouest', url: 'https://montreal.ca/articles/chantiers-dans-le-sud-ouest-27322' },
    { label: 'Ville de Montréal, rats et rongeurs', url: 'https://montreal.ca/sujets/rats-et-rongeurs' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Sud-Ouest : Saint-Henri, Griffintown',
      description: 'Souris dans une maison de Pointe-Saint-Charles, punaises de lit dans un condo de Griffintown : on vient de LaSalle, juste à côté. 514 582-4400.',
      heading: 'Exterminateur dans Le Sud-Ouest de Montréal',
      summary: "Le Sud-Ouest touche à LaSalle : environ 2 km jusqu'au métro Monk, 8 km jusqu'à Place-Saint-Henri. Quand vous appelez au 514 582-4400, donnez-nous votre rue et votre étage. Une maison de la Pointe et une tour de Griffintown ne s'inspectent pas dans le même ordre.",
      facts: [
        { label: 'Distance', value: 'Environ 2 km de LaSalle au métro Monk' },
        { label: 'Bâtiments typiques', value: 'Plex de brique, petits immeubles et condos récents' },
        { label: 'Avis au propriétaire', value: 'Lettre recommandée, 10 jours ouvrables pour agir' },
        { label: 'Sortie des ordures', value: 'Entre 5 h et 7 h, le matin de la collecte' },
      ],
      sections: [
        {
          heading: 'À Pointe-Saint-Charles, on commence par la façade',
          blocks: [
            "Autour de la rue Centre, les îlots sont plus grands que l'îlot montréalais habituel et n'ont pas de ruelle. Sur Liverpool, et sur Shearer entre Mullins et la voie ferrée, les logements ouvriers ont été bâtis au ras du trottoir. Une [souris](pest/mice) qui longe le mur peut y trouver une fenêtre de cave mal fermée ou un jour sous la porte.",
            "Ce soir, suivez le bas de la façade avec une lampe de poche. Regardez le tour des fenêtres, l'entrée des câbles et le dessous de la porte. Une souris passe dans un trou de 6 mm. Le guide pour [bloquer les souris](guide/seal-out-mice) dit quoi mettre dedans.",
            "Au recensement de 2021, 11,9 % des logements de Pointe-Saint-Charles avaient besoin de réparations majeures, la plus forte part de l'arrondissement. Si vous louez un de ces logements, photographiez les fissures en même temps que les crottes. Les photos iront dans la même lettre.",
          ],
        },
        {
          heading: 'Deux heures pour sortir les sacs',
          blocks: [
            "Dans Le Sud-Ouest, les ordures, le recyclage et les résidus alimentaires partent le même jour. L'arrondissement demande de tout sortir entre 5 h et 7 h, pour garder les déchets loin des animaux et du vent. Ses inspecteurs donnent des constats.",
            "Un sac laissé dehors la veille peut nourrir un [rat](pest/rats) toute la nuit. Les immeubles de 11 logements ou moins ont droit aux sacs de plastique opaques, mais la Ville [recommande fortement](https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-ordures-menageres) de les mettre dans une poubelle à couvercle. Faites de même entre deux collectes, sur le balcon ou sous l'escalier.",
            "Des sacs éventrés et traînés sur plusieurs mètres font plutôt penser à un animal plus gros. On ne s'occupe pas des animaux sauvages, mais le guide sur les [ratons laveurs](guide/raccoons) dit qui appeler.",
          ],
        },
        {
          heading: 'Griffintown : immeuble neuf, voisins sur quatre côtés',
          blocks: [
            "Un bâtiment récent n'empêche pas les [punaises de lit](pest/bed-bugs) d'arriver dans une valise ou un divan usagé. Les [coquerelles](pest/cockroaches), elles, peuvent suivre la plomberie d'un condo à l'autre. Ouvrez l'armoire sous l'évier : si le trou dans le mur est plus large que le tuyau, c'est un passage.",
            {
              steps: [
                "Photographiez l'insecte à côté d'une pièce de monnaie et notez où il était.",
                "Si le condo est à vous, écrivez au syndicat le jour même. Si vous le louez, avisez le propriétaire du condo, qui joindra le syndicat.",
                "Demandez qu'on inspecte les logements de chaque côté, au-dessus et en dessous.",
                "Laissez le divan où il est. Dans l'ascenseur ou le corridor, il pourrait semer des punaises chez les autres.",
              ],
            },
            'Pour la facture, le guide sur les [parasites dans un condo](guide/condo-pests) explique la différence entre partie privative et partie commune.',
          ],
        },
        {
          heading: 'Les maisons de bois de Saint-Henri et les pelouses de Ville-Émard',
          blocks: [
            "Près du marché Atwater, l'ancien village Saint-Augustin a gardé des maisons revêtues de planches de bois. Au printemps, appuyez un tournevis sur les planches du bas, là où la neige est restée contre le mur. Si le bois s'enfonce, faites-le réparer et surveillez les [fourmis charpentières](pest/carpenter-ants), qui préfèrent le bois humide.",
            "À Ville-Émard, le secteur des vétérans est fait de petites maisons plus espacées. L'été, le problème peut venir du sol. De petits tas de sable entre les pavés sont un signe de [fourmis de pavé](pest/pavement-ants). Si des guêpes entrent et sortent au ras du gazon, rangez la tondeuse et lisez le guide sur le [nid de guêpes dans le sol](guide/ground-wasp-nest).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Puis-je traiter mon logement moi-même en attendant le propriétaire?',
          answer: "La Ville demande de ne pas le faire, même pour des punaises de lit. C'est au propriétaire d'envoyer un exterminateur. Dans Le Sud-Ouest, avisez-le par courrier recommandé et donnez-lui 10 jours ouvrables. Gardez une copie, le reçu de Postes Canada et vos photos. S'il ne bouge pas, appelez le 311 pour demander une [inspection du logement](https://montreal.ca/demander-une-inspection-dans-un-logement?arrondissement=SO).",
        },
        {
          question: "On creuse dans ma rue. Qu'est-ce que je vérifie au sous-sol?",
          answer: "La Ville dit que des rats peuvent sortir quand un égout est endommagé ou pendant une excavation. Cherchez un tuyau inutilisé resté ouvert, un tuyau brisé ou une fissure de plus de 15 mm dans le mur. Si vous voyez un rat dans la rue, appelez le 311. La [page des chantiers](https://montreal.ca/articles/chantiers-dans-le-sud-ouest-27322) de l'arrondissement dit lesquels sont terminés ou en pause.",
        },
        {
          question: 'Quel est le prix pour des souris dans un plex de Saint-Henri?',
          answer: 'Le traitement coûte à partir de 120 $, taxes incluses. On inspecte et on fait la soumission gratuitement. Si les souris sont dans plusieurs logements du plex, dites-le en appelant pour que la soumission couvre tout le bâtiment. Les autres tarifs sont sur la page des [prix](prices).',
        },
      ],
    },
    en: {
      title: 'Exterminator in Sud-Ouest: Saint-Henri, Griffintown',
      description: 'Mice in a Pointe-Saint-Charles row house, bed bugs in a Griffintown condo: we come from LaSalle, the next borough over. Call us at 514 582-4400.',
      heading: "Exterminator in Montreal's Sud-Ouest borough",
      summary: 'Le Sud-Ouest borders LaSalle, where we are based. From there it is about 2 km to Monk metro and 8 km to Place-Saint-Henri. When you call 514 582-4400, give us your street and your floor, because we inspect a house in the Point and a tower in Griffintown in a different order.',
      facts: [
        { label: 'Distance', value: 'About 2 km from LaSalle to Monk metro' },
        { label: 'Typical buildings', value: 'Brick plexes, low-rises and recent condos' },
        { label: 'Notice to landlord', value: 'Registered letter, 10 working days to act' },
        { label: 'Garbage out', value: '5 to 7 a.m. on collection day' },
      ],
      sections: [
        {
          heading: 'In the Point, start with the front wall',
          blocks: [
            "Around rue Centre, the blocks are bigger than the usual Montreal block and have no back lanes. On Liverpool, and on Shearer between Mullins and the tracks, the old workers' homes were built right up against the sidewalk. A [mouse](pest/mice) running along that wall may find a loose basement window or a gap under a door.",
            'Tonight, take a flashlight and follow the bottom of the wall. Check around the windows, where the cables go in, and under the door. A mouse fits through a 6 mm hole. Our guide to [keeping mice out](guide/seal-out-mice) tells you what to fill it with.',
            'In the 2021 census, 11.9% of homes in Pointe-Saint-Charles needed major repairs, the highest share in the borough. If you rent one of them, take pictures of the cracks as well as the droppings. They can go in the same letter to your landlord.',
          ],
        },
        {
          heading: 'You have two hours to put the garbage out',
          blocks: [
            'In Le Sud-Ouest, garbage, recycling and food waste all go on the same day. The borough wants everything put out between 5 and 7 a.m., to keep it away from animals and wind, and its inspectors hand out tickets.',
            'A bag left out the evening before can feed a [rat](pest/rats) all night. Buildings with 11 units or fewer may use opaque plastic bags, though the city [strongly recommends](https://montreal.ca/en/how-to/get-details-about-household-waste-collections) putting them in a can with a lid. Do the same between pickups if you keep garbage on the balcony or under the stairs.',
            'If bags are ripped open and dragged several metres, think of something bigger than a rat. We do not handle wildlife, but our [raccoon guide](guide/raccoons) says who does.',
          ],
        },
        {
          heading: 'Griffintown: new building, neighbours on every side',
          blocks: [
            'A new building does not stop [bed bugs](pest/bed-bugs) from coming in with a suitcase or a used couch. [Cockroaches](pest/cockroaches) can follow the plumbing from one condo to the next. Open the cabinet under your sink. If the hole in the wall is wider than the pipe, they can get through it.',
            {
              steps: [
                'Take a photo of the insect next to a coin and write down where you found it.',
                'If you own the condo, write to the syndicate the same day. If you rent, write to the owner of the unit, who then contacts the syndicate.',
                'Ask for an inspection of the units on both sides, above and below.',
                'Leave the couch where it is. In the elevator or the hallway it could drop bed bugs for someone else to pick up.',
              ],
            },
            'As for the bill, our guide to [pests in a condo](guide/condo-pests) explains what counts as a private portion and what is common.',
          ],
        },
        {
          heading: 'Wooden houses in Saint-Henri, lawns in Ville-Émard',
          blocks: [
            'Near the Atwater Market, the former village of Saint-Augustin still has houses covered in wood clapboard. In spring, press a screwdriver into the lowest boards, where snow sat against the wall. If the wood gives, get it repaired and watch for [carpenter ants](pest/carpenter-ants), which prefer damp wood.',
            "In Ville-Émard, the veterans' housing is made up of small houses set further apart. In summer, the trouble there may come from the ground. Little piles of sand between the pavers are a sign of [pavement ants](pest/pavement-ants). If wasps are flying in and out at grass level, put the mower away and read about [wasp nests in the ground](guide/ground-wasp-nest).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Can I treat my apartment myself while I wait for the landlord?',
          answer: "The city asks you not to, even for bed bugs. Sending an exterminator is the landlord's job. In Le Sud-Ouest, give notice by registered mail and allow 10 working days. Keep a copy, the Canada Post receipt and your photos. If nothing happens, call 311 and ask for a [dwelling inspection](https://montreal.ca/en/request-dwelling-inspection).",
        },
        {
          question: 'They are digging up my street. What should I check in the basement?',
          answer: "The city says rats can come out when a sewer is damaged or during excavation. Look for an unused pipe left open, a broken pipe, or a crack in the wall wider than 15 mm. If you see a rat in the street, call 311. The borough's [list of worksites](https://montreal.ca/articles/chantiers-dans-le-sud-ouest-27322) (in French) shows which ones are finished or on pause.",
        },
        {
          question: 'What does it cost to treat mice in a Saint-Henri plex?',
          answer: 'Treatment starts at $120, taxes included. The inspection and the quote are free. If there are mice in more than one unit, tell us when you call so the quote covers the whole building. Our other rates are on the [prices](prices) page.',
        },
      ],
    },
  },
};

export default sudOuest;
