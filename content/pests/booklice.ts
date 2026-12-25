import type { Pest } from '../types';

const booklice: Pest = {
  updated: '2026-12-24',
  related: ['pest/silverfish', 'pest/bed-bugs', 'pest/pantry-moths', 'pest/centipedes'],
  sources: [
    { label: "Institut canadien de conservation, les psoques, des indicateurs d'humidité", url: 'https://www.canada.ca/fr/institut-conservation/services/publications-conservation-preservation/notes-institut-canadien-conservation/psoques-humidite.html' },
    { label: 'Commission canadienne des grains, psoque', url: 'https://www.canada.ca/fr/commission-grains/services/qualite-grains/gestion-grain-entrepose/identification-insectes/insectes-ravageurs-secondaires/psoque.html' },
    { label: 'Penn State Extension, booklice', url: 'https://extension.psu.edu/booklice' },
    { label: 'Utah State University Extension, booklice and their relatives (PDF)', url: 'https://extension.usu.edu/pests/uppdl/files/factsheet/booklice.pdf' },
    { label: 'University of Maryland Extension, booklice', url: 'https://extension.umd.edu/resource/booklice' },
    { label: 'Santé publique de Montréal, humidité et santé respiratoire', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_SanteRespiratoireDep_FR.pdf' },
  ],
  text: {
    fr: {
      title: 'Psoques : petites bestioles beiges dans la maison',
      description: "Des points beiges de 1 à 2 mm sur un livre ou un mur sont souvent des psoques. Ils ne piquent pas, mangent de la moisissure et meurent dans l'air sec.",
      heading: 'Psoques (poux des livres) dans la maison',
      summary: "Le psoque, ou pou des livres, est un insecte beige de 1 à 2 mm qui mange de la moisissure. Il ne pique pas et n'est pas un vrai pou. Il ne survit pas plus de trois semaines dans l'air sec, donc un déshumidificateur règle souvent le problème sans insecticide.",
      imageAlt: 'Psoque beige vu de très près, avec sa grosse tête et ses longues antennes',
      imageCaption: 'Un psoque adulte mesure de 1 à 2 mm.',
      facts: [
        { label: 'Taille', value: '1 à 2 mm' },
        { label: 'Danger', value: 'Aucun, il ne pique pas' },
        { label: 'Mange', value: 'Moisissures microscopiques' },
        { label: 'Meurt', value: 'Après 3 semaines dans un air sec' },
      ],
      signs: [
        {
          title: 'Des points beiges qui marchent',
          text: "Sur une page, un rebord de fenêtre ou un mur peint. Ils sont pâles, presque transparents quand ils sont jeunes, et on doit s'approcher pour voir qu'ils bougent.",
        },
        {
          title: 'Toujours dans le même coin humide',
          text: "Une fenêtre où l'eau perle, un mur derrière un meuble, une boîte de livres au sous-sol. Le coin humide est le vrai problème.",
        },
        {
          title: 'Dans un paquet de farine ou de céréales',
          text: "La farine ou le riz a pris l'humidité et une moisissure invisible s'y est installée. C'est elle qu'ils mangent.",
        },
        {
          title: 'Plus nombreux au printemps et en été',
          text: "L'air est chaud et humide, et une génération peut prendre moins d'un mois.",
        },
      ],
      actNow: [
        "Passez l'aspirateur sur les insectes, puis essuyez la surface et séchez-la.",
        "Collez-en un sur du ruban adhésif transparent et prenez une photo de près. Ça permet d'écarter une punaise de lit.",
        "Mesurez l'humidité avec un hygromètre. Au-dessus de 50 %, branchez un déshumidificateur dans la pièce et fermez la porte.",
        "Écartez les meubles et les livres du mur extérieur pour que l'air passe derrière.",
        "Jetez la farine, le riz ou les céréales où vous en trouvez, et gardez le reste dans des pots hermétiques.",
      ],
      treatment: [
        "Des psoques demandent rarement un exterminateur. [Penn State](https://extension.psu.edu/booklice) écrit que régler le problème d'eau fonctionne mieux qu'un pesticide. Un produit tue ceux qu'il touche, la moisissure reste, et d'autres reviennent.",
        "Appelez-nous si vous n'êtes pas certain que ce sont des psoques, surtout si vous en trouvez près du lit, ou s'ils reviennent après un mois d'air sec. On identifie l'insecte, on cherche la source d'humidité et on vous dit si un traitement changerait quelque chose. S'il en faut un, le produit est homologué par Santé Canada, appliqué selon son étiquette, et tout le monde sort pendant ce temps.",
        "Ce service n'a pas de prix affiché : on vous le donne par téléphone. Envoyez d'abord une photo nette par WhatsApp, parce qu'elle peut vous éviter une visite. Si on se déplace, gardez quelques insectes sur du ruban adhésif et ne nettoyez pas la zone la veille.",
      ],
      identification: [
        "Le psoque est mou, plat et sans ailes quand il vit dans une maison. Sa tête est presque aussi large que son corps, avec de longues antennes fines. On le confond parfois avec une punaise de lit qui vient de naître, puisque les deux ont à peu près la même taille.",
        {
          table: {
            caption: 'Psoque, jeune punaise de lit ou autre petite bestiole',
            head: ['Bestiole', 'Taille', 'Ce qui la distingue', 'Où', 'Pique'],
            rows: [
              ['Psoque', '1 à 2 mm', 'Tête aussi large que le corps ou presque', 'Livres, murs, fenêtres humides', 'Non'],
              ['[Jeune punaise de lit](pest/bed-bugs)', 'Environ 1 à 2 mm à la naissance', "Corps rond, tête nettement plus étroite", 'Matelas, sommier, tête de lit', 'Oui, la nuit'],
              ["[Jeune poisson d'argent](pest/silverfish)", 'Environ 2 mm', 'Blanc, trois filaments au bout', 'Salle de bain, buanderie', 'Non'],
              ['Acarien de poussière', "Invisible à l'œil nu", 'Vous ne le verrez pas marcher', 'Literie et tapis', "Non, mais peut aggraver l'asthme"],
            ],
          },
        },
        "L'endroit aide autant que la forme. Des insectes pâles autour d'une fenêtre qui condense sont probablement des psoques. Des insectes dans les coutures du matelas, avec des taches noires, demandent une vérification le jour même.",
      ],
      lifecycle: [
        { title: 'Œufs', text: "La femelle pond un œuf à la fois, jusqu'à deux par jour, et le cache sous des débris. Chez plusieurs espèces, elle n'a pas besoin de mâle." },
        { title: 'Jeunes', text: "Ils ressemblent aux adultes en plus petit et plus pâle, et passent par quatre stades." },
        { title: 'Adultes', text: "Dans un air très humide, ils peuvent vivre de six mois à un an." },
        { title: 'Vitesse', text: "Moins d'un mois de l'œuf à l'adulte quand il fait chaud, plus de trois mois quand il fait frais." },
      ],
      hidingPlaces: [
        'Livres et boîtes de papier au sous-sol',
        'Rebords et cadres de fenêtres qui condensent',
        'Derrière le papier peint et les plinthes humides',
        "Sous les pots de plantes posés sur le rebord d'une fenêtre",
        'Farine, riz et céréales mal fermés',
        'Murs de gypse fermés avant que le bois ait séché',
      ],
      health: [
        "Les psoques ne piquent pas et ne transmettent pas de maladie, selon Penn State. Leur nom de « poux » vient de leur apparence. Les vrais poux vivent sur les animaux ou les gens, ce que les psoques ne font pas.",
        "Prenez plutôt la moisissure au sérieux. La santé publique de Montréal avertit qu'elle peut irriter les yeux et la gorge et aggraver l'asthme. Si quelqu'un tousse davantage dans cette pièce, parlez-en à Info-Santé au 811.",
      ],
      prevention: [
        { title: 'Restez sous 50 %', text: "En dessous de 50 % d'humidité, la moisissure ne pousse pas et les psoques ne se développent plus. L'hiver, c'est aussi le maximum recommandé par la santé publique de Montréal." },
        { title: 'Ventilez aux bons moments', text: "Faites marcher la hotte et le ventilateur de salle de bain, et évitez de faire sécher le linge dans l'appartement." },
        { title: 'Laissez respirer les murs', text: "Gardez quelques centimètres entre les gros meubles et les murs extérieurs, surtout dans une chambre au sous-sol." },
        { title: 'Réparez les fuites', text: "Tuyau, toit, joint de fenêtre : tant que l'eau entre, l'air reste humide." },
        { title: 'Soulevez les plantes', text: "Un espace d'air sous les pots empêche la moisissure de s'installer sur le rebord de la fenêtre." },
      ],
      extraSections: [
        {
          heading: 'Psoques dans un logement neuf ou rénové',
          blocks: [
            "Un appartement refait à neuf peut en avoir aussi. Quand le gypse est posé avant que le bois et les murs aient fini de sécher, l'humidité reste enfermée et la moisissure pousse derrière. Penn State note qu'il faut parfois percer le mur pour le laisser sécher.",
            "Avant d'en arriver là, chauffez, ventilez et faites tourner un déshumidificateur pendant quelques semaines. Si les insectes sortent toujours du même joint ou de la même prise, montrez-le à l'entrepreneur ou au propriétaire avec une photo et la lecture de l'hygromètre.",
          ],
        },
        {
          heading: 'Psoques dans les livres et la nourriture',
          blocks: [
            "Le psoque n'abîme pas le papier comme le [poisson d'argent](pest/silverfish). Il broute la moisissure à la surface. Aérez les livres dans une pièce sèche, brossez-les dehors et rangez-les loin du mur de fondation. L'[Institut canadien de conservation](https://www.canada.ca/fr/institut-conservation/services/publications-conservation-preservation/notes-institut-canadien-conservation/psoques-humidite.html) recommande de baisser l'humidité avant tout, parce que la moisissure qui nourrit les psoques menace aussi les collections.",
            "Dans le garde-manger, jetez le produit touché. Il contient de la moisissure et des excréments. Si vous voyez plutôt des petits papillons ou des fils de soie dans la farine, ce sont des [mites alimentaires](pest/pantry-moths), et la marche à suivre est différente.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que les psoques piquent?',
          answer: "Non, ils ne piquent pas et ne sucent pas le sang. Si vous avez des boutons, la cause est ailleurs. Vérifiez le matelas et le sommier avec notre guide sur les [piqûres de punaises de lit](guide/bed-bug-bites).",
        },
        {
          question: 'Comment savoir si c\'est un psoque ou une punaise de lit?',
          answer: "Regardez la tête. Celle du psoque est presque aussi large que son corps, celle de la punaise est petite par rapport à un corps rond. L'endroit compte aussi : les psoques restent près de l'humidité, les punaises près du lit. Envoyez-nous une photo si vous hésitez.",
        },
        {
          question: 'Comment se débarrasser des psoques?',
          answer: "Baissez l'humidité sous 50 % et tenez bon plus de trois semaines, parce qu'ils survivent jusque-là dans l'air sec. Aspirez ceux que vous voyez, jetez la nourriture touchée et trouvez la fuite ou la condensation.",
        },
        {
          question: "Est-ce que des psoques veulent dire qu'il y a de la moisissure?",
          answer: "Le plus souvent, oui, même si vous ne la voyez pas. Quelques insectes sur une fenêtre en été indiquent un peu de moisissure de surface. Des centaines qui sortent d'un mur suggèrent une fuite cachée, et ça vaut une inspection.",
        },
        {
          question: 'Combien coûte un exterminateur pour des psoques?',
          answer: "On n'a pas de prix affiché, parce que la plupart des gens n'ont pas besoin de nous pour ça. Appelez ou envoyez une photo, et on vous donne un prix par téléphone si une visite est utile. L'inspection est gratuite.",
        },
      ],
    },
    en: {
      title: 'Booklice: Tiny Tan Bugs on Books and Windows',
      description: 'Tiny tan bugs, 1 to 2 mm, on a book, window or wall are often booklice. They do not bite. They eat mould, and dry air gets rid of them without a spray.',
      heading: 'Booklice (psocids) in your home',
      summary: 'Booklice are tan insects, 1 to 2 mm long, that eat mould. They do not bite and they are not true lice. They cannot survive more than three weeks in dry air, so a dehumidifier often solves it with no insecticide.',
      imageAlt: 'Tan booklouse seen very close, with a large head and long antennae',
      imageCaption: 'An adult booklouse is 1 to 2 mm long.',
      facts: [
        { label: 'Size', value: '1 to 2 mm' },
        { label: 'Danger', value: 'None, they do not bite' },
        { label: 'Eat', value: 'Microscopic mould' },
        { label: 'Die', value: 'After 3 weeks in dry air' },
      ],
      signs: [
        {
          title: 'Tan specks that walk',
          text: 'On a page, a windowsill or a painted wall. They are pale, almost clear when young, and you have to get close to see them move.',
        },
        {
          title: 'Always in the same damp corner',
          text: 'A window that drips, a wall behind a dresser, a box of books in the basement. The damp corner is the problem to fix.',
        },
        {
          title: 'In a bag of flour or cereal',
          text: 'The flour or rice took on moisture and mould you cannot see started growing. That is what they are eating.',
        },
        {
          title: 'More of them in spring and summer',
          text: 'The air is warm and humid, and one generation can take less than a month.',
        },
      ],
      actNow: [
        'Vacuum up the insects, then wipe the surface and dry it.',
        'Catch one on clear tape and take a close photo. That lets you rule out a bed bug.',
        'Check the humidity with a gauge. If it reads over 50%, run a dehumidifier in the room with the door closed.',
        'Pull furniture and books away from the outside wall so air can move behind them.',
        'Throw out any flour, rice or cereal that has them, and keep the rest in tightly closed jars.',
      ],
      treatment: [
        'Booklice rarely call for an exterminator. [Penn State](https://extension.psu.edu/booklice) says fixing the water problem works better than pesticide. A spray kills the ones it touches, the mould stays, and more of them come back.',
        'Call us if you are not sure they are booklice, especially if you find them near the bed, or if they are still around after a month of dry air. We identify the insect, look for the source of the damp and tell you if a treatment would change anything. If one is needed, the product is registered by Health Canada and applied according to its label, and everyone leaves while we do it.',
        'We have no posted price for this, so we give it to you by phone. Send a sharp photo on WhatsApp first, because it may save you the visit. If we do come, keep a few insects on tape and do not clean the area the day before.',
      ],
      identification: [
        'Indoor booklice are soft, flat and wingless. The head is almost as wide as the body, with long thin antennae. People sometimes mistake them for newly hatched bed bugs, which are about the same size.',
        {
          table: {
            caption: 'Booklouse, young bed bug or another tiny bug',
            head: ['Bug', 'Size', 'How to tell', 'Where', 'Bites'],
            rows: [
              ['Booklouse', '1 to 2 mm', 'Head as wide as the body, or close to it', 'Damp books, walls and windows', 'No'],
              ['[Young bed bug](pest/bed-bugs)', 'About 1 to 2 mm at hatching', 'Round body, much narrower head', 'Mattress, box spring, headboard', 'Yes, at night'],
              ['[Young silverfish](pest/silverfish)', 'About 2 mm', 'White, three bristles at the tail', 'Bathroom, laundry room', 'No'],
              ['Dust mite', 'Too small to see', 'You will not see it walk', 'Bedding and carpets', 'No, but can make asthma worse'],
            ],
          },
        },
        'Where you found it helps as much as the shape. Pale insects around a sweating window are probably booklice. Insects in the seams of a mattress, with black spots, should be checked the same day.',
      ],
      lifecycle: [
        { title: 'Eggs', text: 'The female lays one egg at a time, up to two a day, and hides it under debris. In many species she does not need a male.' },
        { title: 'Young', text: 'They look like smaller, paler adults and go through four stages.' },
        { title: 'Adults', text: 'In very humid air they can live six months to a year.' },
        { title: 'Speed', text: 'Under a month from egg to adult in warm conditions, more than three months in cool ones.' },
      ],
      hidingPlaces: [
        'Books and boxes of paper in the basement',
        'Windowsills and frames with condensation',
        'Behind wallpaper and damp baseboards',
        'Under potted plants on a windowsill',
        'Flour, rice and cereal that are not sealed',
        'Drywall closed up before the framing was dry',
      ],
      health: [
        'Booklice do not bite and do not carry disease, according to Penn State. They are called lice because of how they look. True lice live on animals or people, and booklice do not.',
        "Take the mould more seriously. Montreal public health warns that it can irritate eyes and throats and make asthma worse. If someone coughs more in that room, call Info-Santé at 811, Quebec's health line.",
      ],
      prevention: [
        { title: 'Stay under 50%', text: 'Below 50% humidity, mould does not grow and booklice stop developing. In winter that is also the most Montreal public health recommends.' },
        { title: 'Use your fans', text: 'Run the range hood and bathroom fan, and avoid drying laundry inside the apartment.' },
        { title: 'Give walls some air', text: 'Leave a few centimetres between large furniture and outside walls, especially in a basement bedroom.' },
        { title: 'Repair leaks', text: 'Pipe, roof or window seal: as long as water gets in, the air stays damp.' },
        { title: 'Raise your plants', text: 'An air space under the pots keeps mould from starting on the windowsill.' },
      ],
      extraSections: [
        {
          heading: 'Booklice in a new or renovated home',
          blocks: [
            'A freshly redone apartment can have booklice too. When drywall goes up before the framing has finished drying, moisture gets trapped and mould grows behind it. Penn State notes that the wall sometimes has to be cut open to let it dry.',
            'Before it comes to that, heat the place, air it out and run a dehumidifier for a few weeks. If the insects always come from the same joint or outlet, show it to the contractor or landlord with a photo and your humidity reading.',
          ],
        },
        {
          heading: 'Booklice in books and food',
          blocks: [
            'Booklice do not damage paper the way [silverfish](pest/silverfish) do. They graze on the mould at the surface. Air the books in a dry room, brush them off outside and store them away from the foundation wall. The [Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/psocids-dampness.html) recommends lowering the humidity first, because the mould that feeds booklice also threatens a collection.',
            'In the pantry, throw out the affected food. It has mould and droppings in it. If you see small moths or silky threads in the flour instead, those are [pantry moths](pest/pantry-moths), and the steps are different.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Do booklice bite?',
          answer: 'No, they do not bite or feed on blood. If you have bumps on your skin, something else caused them. Check the mattress and box spring with our guide to [bed bug bites](guide/bed-bug-bites).',
        },
        {
          question: 'How can I tell a booklouse from a bed bug?',
          answer: 'Look at the head. On a booklouse it is almost as wide as the body, while a bed bug has a small head on a round body. Location helps too: booklice stay near moisture and bed bugs stay near the bed. Send us a photo if you cannot tell.',
        },
        {
          question: 'How do I get rid of booklice?',
          answer: 'Bring the humidity under 50% and keep it there for more than three weeks, because they can last that long in dry air. Vacuum the ones you see, throw out affected food and find the leak or condensation.',
        },
        {
          question: 'Do booklice mean I have mould?',
          answer: 'Most of the time, yes, even if you cannot see it. A few insects on a window in summer point to a little surface mould. Hundreds coming out of a wall suggest a hidden leak, and that is worth an inspection.',
        },
        {
          question: 'How much does an exterminator cost for booklice?',
          answer: 'We do not post a price, because most people do not need us for this. Call or send a photo and we will give you a price by phone if a visit makes sense. The inspection is free.',
        },
      ],
    },
  },
};

export default booklice;
