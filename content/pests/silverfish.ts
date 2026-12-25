import type { Pest } from '../types';

const silverfish: Pest = {
  updated: '2026-12-24',
  related: ['pest/booklice', 'pest/centipedes', 'pest/carpet-beetles', 'pest/cockroaches'],
  sources: [
    { label: "Santé Canada, lépisme argenté (poisson d'argent) et thermobie", url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/lepisme-argente-et-thermobie.html' },
    { label: 'Health Canada, silverfish and firebrats', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/silverfish-firebrats.html' },
    { label: 'University of California IPM, silverfish and firebrats', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7475.html' },
    { label: 'Virginia Tech, silverfish and firebrats (PDF)', url: 'https://accomack.ext.vt.edu/content/dam/pubs_ext_vt_edu/ENTO/ENTO-24/ENTO-537.pdf' },
    { label: 'Penn State Extension, bristletails: silverfish and firebrats', url: 'https://extension.psu.edu/bristletails-silverfish-and-firebrats' },
    { label: 'Santé publique de Montréal, humidité et santé respiratoire', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf' },
  ],
  text: {
    fr: {
      title: "Poissons d'argent à Montréal : s'en débarrasser",
      description: "Un poisson d'argent dans le bain n'est pas dangereux, mais il signale une pièce trop humide. Quoi faire ce soir, et à partir de quand traiter à Montréal.",
      heading: "Poissons d'argent dans la maison",
      summary: "Le poisson d'argent (lépisme argenté) ne pique pas et ne rend pas malade. Il vit dans les pièces humides et mange de l'amidon, du papier et des miettes. Asséchez la salle de bain, passez l'aspirateur et posez des pièges. Traitez si vous en voyez encore toutes les semaines.",
      imageAlt: "Poisson d'argent (lépisme argenté) avec ses longues antennes et ses trois filaments",
      imageCaption: "Un adulte mesure de 10 à 15 mm et se termine par trois filaments.",
      facts: [
        { label: 'Taille', value: '10 à 15 mm' },
        { label: 'Danger', value: 'Aucun pour les gens' },
        { label: 'Dégâts', value: 'Papier, colle, papier peint' },
        { label: 'Aime', value: "75 à 95 % d'humidité" },
      ],
      signs: [
        {
          title: 'Un insecte argenté dans le bain',
          text: "Il est tombé dedans en cherchant de l'eau et ne peut pas remonter la paroi lisse. Il ne vient pas du drain.",
        },
        {
          title: 'Une fuite rapide quand vous déplacez une boîte',
          text: "Il se cache le jour et sort la nuit. Dérangé, il file vers la fente la plus proche.",
        },
        {
          title: 'Du papier gratté ou troué',
          text: "Ses mâchoires sont faibles et raclent la surface. Cherchez des trous irréguliers et des lettres à moitié effacées dans les livres et le papier peint.",
        },
        {
          title: 'Une poussière brillante',
          text: "Ce sont des écailles. Si vous en voyez sur une étagère ou sous une boîte abîmée, vous avez probablement trouvé le coupable.",
        },
      ],
      actNow: [
        "Faites marcher le ventilateur de la salle de bain après chaque douche et essuyez le fond du bain le soir.",
        "Entourez un petit pot de verre de ruban à masquer, mettez-y un peu de nourriture et laissez-le debout près de l'endroit où vous les voyez. Ils grimpent sur le ruban, tombent dedans et y restent.",
        "Passez l'aspirateur le long des plinthes, dans les armoires et derrière la toilette, pour enlever les miettes et les œufs.",
        "Sortez les livres et les boîtes de carton des pièces humides.",
        "Cherchez une fuite sous l'évier, derrière la toilette et autour du chauffe-eau.",
      ],
      treatment: [
        "Pour un insecte de temps en temps, gardez votre argent. L'[Université de Californie](https://ipm.ucanr.edu/PMG/PESTNOTES/pn7475.html) réserve les insecticides aux grosses infestations et rappelle qu'ils ne donnent rien si l'eau et les cachettes restent en place.",
        "Un traitement vaut la peine si vous en voyez dans plusieurs pièces, si vos pièges se remplissent encore une fois la pièce asséchée, ou si des livres et des papiers importants sont touchés. On trouve la source d'humidité, puis on applique un produit homologué par Santé Canada dans les fentes, derrière les plinthes et autour des tuyaux. Les insectes cachés dans les murs doivent sortir et toucher le produit, donc vous pouvez en voir encore pendant 10 à 14 jours, selon Santé Canada.",
        'Pour préparer la visite :',
        {
          list: [
            'Videz le dessous des éviers et le bas des placards touchés.',
            'Dégagez les plinthes de la salle de bain, de la buanderie et du sous-sol.',
            "Gardez vos pièges sans les vider, parce qu'on voudra compter ce qu'il y a dedans.",
            "Prévoyez de sortir avec vos animaux pendant l'application. Le technicien vous dira quand rentrer.",
          ],
        },
      ],
      identification: [
        "Le poisson d'argent est plat, sans ailes et couvert d'écailles argentées. Son corps s'amincit vers l'arrière et finit par trois longs filaments. Les petits sont blancs et mesurent environ 2 mm.",
        {
          table: {
            caption: "Poisson d'argent, thermobie, scutigère ou psoque",
            head: ['Insecte ou bestiole', 'Taille', 'Apparence', 'Où'],
            rows: [
              ["Poisson d'argent", '10 à 15 mm', 'Argenté uni, trois filaments', 'Salle de bain, buanderie, sous-sol'],
              ['Thermobie', 'Environ 12 mm', 'Même forme, gris ou brun tacheté', 'Fournaise, four, chauffe-eau, grenier'],
              ['[Scutigère](pest/centipedes)', '25 à 50 mm', '15 paires de longues pattes', 'Murs et plancher du sous-sol'],
              ['[Psoque](pest/booklice)', '1 à 2 mm', 'Beige ou presque transparent, grosse tête', 'Livres, murs et boîtes humides'],
            ],
          },
        },
        "Si vous en voyez près de la fournaise et jamais dans la salle de bain, pensez à la thermobie. Elle supporte un air beaucoup plus sec et cherche la chaleur, alors un déshumidificateur ne suffira pas.",
      ],
      lifecycle: [
        { title: 'Œufs', text: "Une ponte compte environ 50 œufs, cachés dans une fente, un tissu ou la poussière. Ils éclosent en 19 à 32 jours." },
        { title: 'Petits', text: "Blancs et dodus, ils n'ont pas encore d'écailles. Ils ressemblent ensuite à des adultes en miniature." },
        { title: 'Croissance', text: "Il leur faut environ 60 jours pour devenir adultes au-dessus de 24 °C, et jusqu'à 500 jours sous 10 °C." },
        { title: 'Adultes', text: "Ils vivent environ 3 ans et muent toute leur vie. La population grossit lentement, donc en voir beaucoup veut dire qu'ils sont là depuis longtemps." },
      ],
      hidingPlaces: [
        'Sous la baignoire et derrière la toilette',
        "Autour des tuyaux d'eau, qu'ils suivent d'un étage à l'autre",
        'Derrière les plinthes et les cadres de porte',
        'Buanderie et sous-sol, dans les boîtes de carton',
        'Bibliothèques et classeurs rarement ouverts',
        'Vide dans les murs et sous les planchers',
      ],
      health: [
        "Santé Canada dit que le poisson d'argent ne fait pas de mal aux humains et qu'on le trouve nuisible surtout à cause de son apparence. Il ne mord pas, ne pique pas et ne transmet pas de maladie, selon [Virginia Tech](https://accomack.ext.vt.edu/content/dam/pubs_ext_vt_edu/ENTO/ENTO-24/ENTO-537.pdf).",
        "L'humidité qui le fait vivre pose plus de problèmes. La santé publique de Montréal rappelle qu'un logement trop humide favorise les moisissures, qui peuvent aggraver l'asthme. Si vous voyez des taches de moisissure au même endroit, commencez par là.",
      ],
      prevention: [
        { title: 'Gardez moins de 50 % en hiver', text: "C'est le maximum que recommande la santé publique de Montréal en période de chauffage, et 35 % par grand froid. Un hygromètre coûte peu." },
        { title: 'Réparez ce qui coule', text: "Une goutte sous l'évier ou un tuyau qui sue suffit à les garder. Isolez les tuyaux d'eau froide." },
        { title: 'Bouchez autour des tuyaux', text: "Ils passent d'un logement à l'autre par ces trous. Un peu de scellant ferme le chemin." },
        { title: 'Rangez le papier au sec', text: "Mettez les photos et les livres dans des bacs à couvercle, loin du mur de fondation." },
        { title: 'Fermez la nourriture sèche', text: 'Farine, céréales, pâtes et nourriture pour animaux vont dans des contenants hermétiques.' },
        { title: 'Inspectez ce qui entre', text: "Vieux livres, boîtes de carton et meubles usagés transportent des adultes et des œufs." },
      ],
      extraSections: [
        {
          heading: 'Livres, papier peint et photos',
          blocks: [
            "Le poisson d'argent mange la colle des reliures, l'apprêt du papier peint et le papier lui-même. Dans une maison ordinaire, les dégâts restent petits. Santé Canada parle de dommages considérables seulement quand l'infestation est grosse et dure depuis longtemps.",
            "Pour une collection à laquelle vous tenez, déplacez les livres de temps en temps, laissez un espace entre la bibliothèque et le mur extérieur, et ne rangez rien directement sur le plancher du sous-sol. Un insecte beaucoup plus petit sur les pages, de 1 à 2 mm, est plutôt un [psoque](pest/booklice), qui n'abîme pas le papier.",
          ],
        },
        {
          heading: 'Pourquoi un condo neuf peut en avoir',
          blocks: [
            "Le béton frais et le bois encore vert dégagent de l'humidité, et la colle à papier peint sert de nourriture. L'Université de Californie précise que ces insectes arrivent aussi avec le bois et les panneaux de gypse. En trouver dans un immeuble neuf ne veut donc pas dire que les voisins sont malpropres.",
            "Ventilez beaucoup et faites tourner un déshumidificateur pendant que le bâtiment sèche. Si vous en voyez dans plusieurs logements, avisez le syndicat de copropriété : ils se déplacent le long des tuyaux, et traiter un seul appartement risque de ne pas suffire.",
          ],
        },
      ],
      faqs: [
        {
          question: "Est-ce que les poissons d'argent sont dangereux?",
          answer: "Non. Ils ne piquent pas et Santé Canada dit qu'ils ne font pas de mal aux humains. Ils peuvent tacher ou gruger du papier et du tissu amidonné. Ils indiquent surtout que la pièce est trop humide.",
        },
        {
          question: "Pourquoi j'ai des poissons d'argent dans la salle de bain?",
          answer: "Parce qu'ils cherchent l'eau et un air très humide. Ils tombent dans le bain ou le lavabo en venant boire, et la paroi glisse trop pour qu'ils ressortent. Ils ne montent pas par le drain, donc le boucher ne changera rien.",
        },
        {
          question: "Un seul poisson d'argent, est-ce une infestation?",
          answer: "Pas forcément. Posez deux ou trois pots pièges pendant une semaine. S'ils restent vides, asséchez la pièce et passez à autre chose. S'ils se remplissent, les insectes sont là depuis un bon moment, parce qu'ils se reproduisent lentement.",
        },
        {
          question: "Comment se débarrasser des poissons d'argent pour de bon?",
          answer: "Faites baisser l'humidité, réparez les fuites, aspirez et bouchez les fentes autour des tuyaux. Un produit aide seulement ensuite. Oubliez les bombes fumigènes : l'Université de Californie les déconseille contre cet insecte, et ils sont interdits dans les logements au Québec.",
        },
        {
          question: "Est-ce que les poissons d'argent viennent de la saleté?",
          answer: "L'humidité compte plus que le ménage. Un logement impeccable avec une fuite derrière le bain peut très bien en avoir. L'aspirateur aide quand même, parce que la poussière et les miettes les nourrissent.",
        },
        {
          question: "Combien coûte un traitement contre les poissons d'argent?",
          answer: "À partir de 100 $ pour un logement, taxes incluses. L'inspection est gratuite. En location, lisez d'abord [qui paie l'exterminateur](guide/who-pays-exterminator), puis voyez la page des [prix](prices).",
        },
      ],
    },
    en: {
      title: 'Silverfish in Montreal: How to Get Rid of Them',
      description: 'A silverfish in the tub will not hurt you, but it does mean the room is too damp. What to do tonight, and when treatment in Montreal is worth paying for.',
      heading: 'Silverfish in your home',
      summary: 'Silverfish do not bite or make people sick. They live in damp rooms and eat starch, paper and crumbs. Dry out the bathroom, vacuum along the baseboards and set jar traps. Pay for treatment if you still see them every week after that.',
      imageAlt: 'Silverfish with long antennae and three tail bristles',
      imageCaption: 'An adult is 10 to 15 mm long and ends in three thin bristles.',
      facts: [
        { label: 'Size', value: '10 to 15 mm' },
        { label: 'Danger', value: 'None to people' },
        { label: 'Damage', value: 'Paper, glue, wallpaper' },
        { label: 'Likes', value: '75 to 95% humidity' },
      ],
      signs: [
        {
          title: 'A silver insect stuck in the tub',
          text: 'It fell in looking for water and cannot climb the smooth side. It did not come up the drain.',
        },
        {
          title: 'A quick dart when you move a box',
          text: 'Silverfish hide during the day and come out at night. Disturb one and it heads for the nearest crack.',
        },
        {
          title: 'Scraped or holed paper',
          text: 'Their jaws are weak, so they scrape the surface. Look for ragged holes and half-missing letters in books and wallpaper.',
        },
        {
          title: 'Shiny dust',
          text: 'Those are scales. If you find some on a shelf or under a damaged box, silverfish are the likely cause.',
        },
      ],
      actNow: [
        'Run the bathroom fan after every shower and wipe the tub dry before bed.',
        'Wrap masking tape around a small glass jar, drop in a bit of food and stand it where you see them. They climb the tape, fall in and cannot get out.',
        'Vacuum along baseboards, inside cupboards and behind the toilet to pick up crumbs and eggs.',
        'Move books and cardboard boxes out of damp rooms.',
        'Check for a leak under the sink, behind the toilet and around the water heater.',
      ],
      treatment: [
        'If you see one now and then, keep your money. The [University of California](https://ipm.ucanr.edu/PMG/PESTNOTES/pn7475.html) reserves insecticide for large infestations and says it will not work while the water and hiding places are still there.',
        'Treatment is worth it if you see them in several rooms, if your traps keep filling after the room has dried out, or if books and papers you care about are being damaged. We find where the moisture comes from, then apply a product registered by Health Canada in cracks, behind baseboards and around pipes. Insects hiding in the walls have to come out and touch it, so Health Canada says to expect results in 10 to 14 days.',
        'To get ready:',
        {
          list: [
            'Empty the space under the sinks and the bottom of affected closets.',
            'Clear the baseboards in the bathroom, laundry room and basement.',
            'Leave your traps as they are, since we will want to count what is inside.',
            'Plan to be out with your pets during the application. The technician will tell you when to come back.',
          ],
        },
      ],
      identification: [
        'A silverfish is flat, wingless and covered in silver scales. The body narrows toward the back and ends in three long bristles. Young ones are white and about 2 mm long.',
        {
          table: {
            caption: 'Silverfish, firebrat, house centipede or booklouse',
            head: ['What it is', 'Size', 'Looks like', 'Where'],
            rows: [
              ['Silverfish', '10 to 15 mm', 'Plain silver, three bristles', 'Bathroom, laundry room, basement'],
              ['Firebrat', 'About 12 mm', 'Same shape, mottled grey or brown', 'Furnace, oven, water heater, attic'],
              ['[House centipede](pest/centipedes)', '25 to 50 mm', '15 pairs of long legs', 'Basement walls and floors'],
              ['[Booklouse](pest/booklice)', '1 to 2 mm', 'Tan or nearly clear, big head', 'Damp books, walls and boxes'],
            ],
          },
        },
        'If you see them near the furnace and never in the bathroom, think firebrat. It copes with much drier air and looks for heat, so a dehumidifier alone will not solve it.',
      ],
      lifecycle: [
        { title: 'Eggs', text: 'A clutch is about 50 eggs, tucked into a crack, cloth or dust. They hatch in 19 to 32 days.' },
        { title: 'Young', text: 'White and plump, with no scales yet. After a few moults they look like small adults.' },
        { title: 'Growth', text: 'They need about 60 days to mature above 24 °C, and up to 500 days below 10 °C.' },
        { title: 'Adults', text: 'They live about 3 years and moult all their lives. Numbers build slowly, so a lot of them means they have been there a long time.' },
      ],
      hidingPlaces: [
        'Under the tub and behind the toilet',
        'Around water pipes, which they follow from floor to floor',
        'Behind baseboards and door frames',
        'Laundry rooms and basements, in cardboard boxes',
        'Bookcases and filing cabinets nobody opens',
        'Wall cavities and the space under floors',
      ],
      health: [
        'Health Canada calls them harmless to humans and says they count as pests mostly because of how they look. They do not bite, sting or spread disease, according to [Virginia Tech](https://accomack.ext.vt.edu/content/dam/pubs_ext_vt_edu/ENTO/ENTO-24/ENTO-537.pdf).',
        'The dampness that keeps them alive is a bigger concern. Montreal public health warns that a humid home grows mould, which can make asthma worse. If you see mould stains in the same spot, deal with those first.',
      ],
      prevention: [
        { title: 'Stay under 50% in winter', text: 'That is the most Montreal public health recommends while the heating is on, and 35% in very cold weather. A humidity gauge is cheap.' },
        { title: 'Fix what drips', text: 'One leak under a sink or a sweating pipe is enough to keep them going. Insulate cold water pipes.' },
        { title: 'Seal around pipes', text: 'They move between apartments through those holes. A bit of sealant closes the route.' },
        { title: 'Store paper somewhere dry', text: 'Keep photos and books in bins with lids, away from the foundation wall.' },
        { title: 'Close up dry food', text: 'Flour, cereal, pasta and pet food belong in containers with tight lids.' },
        { title: 'Check what you bring in', text: 'Old books, cardboard boxes and used furniture can carry adults and eggs.' },
      ],
      extraSections: [
        {
          heading: 'Books, wallpaper and photos',
          blocks: [
            'Silverfish eat the glue in bindings, the paste behind wallpaper and paper itself. In an ordinary home the damage stays small. Health Canada says it becomes significant only with a very large infestation that has gone on for a long time.',
            'If you have a collection you care about, move the books around now and then, leave a gap between the bookcase and the outside wall, and keep everything off the basement floor. Something much smaller on the pages, 1 to 2 mm, is more likely a [booklouse](pest/booklice), which does not damage paper.',
          ],
        },
        {
          heading: 'Why a new condo can have them',
          blocks: [
            'Fresh concrete and green lumber give off moisture, and wallpaper paste is food. The University of California adds that silverfish also arrive with lumber and wallboard. Finding them in a new building does not mean your neighbours are dirty.',
            'Air the place out and run a dehumidifier while the building dries. If several units have them, tell the condo board: they travel along pipes, and treating one apartment may not be enough.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are silverfish harmful?',
          answer: 'No. They do not bite, and Health Canada calls them harmless to humans. They can stain or nibble paper and starched fabric. Mostly they tell you the room is too humid.',
        },
        {
          question: 'Why are there silverfish in my bathroom?',
          answer: 'They want water and very humid air. They fall into the tub or sink while looking for a drink, and the sides are too slippery to climb. They do not come up the drain, so plugging it changes nothing.',
        },
        {
          question: 'Does one silverfish mean an infestation?',
          answer: 'Not necessarily. Put out two or three jar traps for a week. If they stay empty, dry out the room and move on. If they fill up, the insects have been there for a while, because they breed slowly.',
        },
        {
          question: 'How do I get rid of silverfish for good?',
          answer: 'Lower the humidity, fix leaks, vacuum and seal the gaps around pipes. A product only helps after that. Skip the foggers: the University of California advises against them for silverfish, and they are banned inside homes in Quebec.',
        },
        {
          question: 'Do silverfish mean my home is dirty?',
          answer: 'Humidity matters more than housekeeping. A spotless apartment with a leak behind the tub can easily have them. Vacuuming still helps, since dust and crumbs feed them.',
        },
        {
          question: 'How much does silverfish treatment cost?',
          answer: 'It starts at $100 for an apartment, taxes included, and the inspection is free. If you rent, read [who pays the exterminator](guide/who-pays-exterminator) first, then check the [prices](prices) page.',
        },
      ],
    },
  },
};

export default silverfish;
