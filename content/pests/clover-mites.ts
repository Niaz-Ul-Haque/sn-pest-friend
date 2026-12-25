import type { Pest } from '../types';

const cloverMites: Pest = {
  updated: '2026-12-24',
  related: ['guide/small-bugs', 'pest/bird-mites', 'pest/bed-bugs', 'pest/spiders', 'pest/booklice'],
  sources: [
    { label: 'Alberta Agriculture, Control of Clover Mites', url: 'https://www1.agric.gov.ab.ca/$department/deptdocs.nsf/all/agdex582' },
    { label: 'University of Connecticut, Clover Mites', url: 'https://homegarden.cahnr.uconn.edu/factsheets/clover-mites/' },
    { label: 'Penn State Extension, Clover Mites', url: 'https://extension.psu.edu/clover-mites' },
    { label: 'University of Maryland Extension, Clover Mites', url: 'https://extension.umd.edu/resource/clover-mites' },
    { label: 'Ville de Montréal, utilisation des pesticides', url: 'https://montreal.ca/sujets/utilisation-des-pesticides' },
    { label: 'AgriRéseau, tétranyque à deux points (PDF)', url: 'https://www.agrireseau.net/documents/Document_106866.pdf' },
  ],
  text: {
    fr: {
      title: 'Petite araignée rouge dans la maison : quoi faire?',
      description: "Des points rouges courent sur le rebord de la fenêtre au printemps? Ce sont sans doute des acariens du trèfle. Ils ne piquent pas, mais écrasés, ils tachent.",
      heading: 'Acariens du trèfle, les petits points rouges aux fenêtres',
      summary: "La minuscule araignée rouge qui court au soleil à votre fenêtre, au printemps, est probablement un acarien du trèfle, un parent des araignées qui vit dans la pelouse. Il ne pique ni les gens ni les animaux, et il meurt en quelques jours à l'intérieur. Aspirez-le sans l'écraser, car il laisse une trace rouge.",
      imageCaption: 'Un acarien du trèfle est plus petit qu\'une tête d\'épingle.',
      facts: [
        { label: 'Taille', value: 'Environ 0,75 mm' },
        { label: 'Pique', value: 'Non' },
        { label: 'Saison', value: 'Surtout le printemps' },
        { label: 'Vient de', value: 'La pelouse contre la maison' },
      ],
      signs: [
        {
          title: 'Des points qui courent au soleil',
          text: "Rouge foncé, brun rouille ou vert olive, ils marchent assez vite sur le cadre et le rebord d'une fenêtre ensoleillée.",
        },
        {
          title: 'Un trait rouge sur le chiffon',
          text: "C'est l'acarien écrasé. Passez l'aspirateur avant d'essuyer, pour ne pas étaler la couleur sur le mur ou le rideau.",
        },
        {
          title: "Beaucoup d'un seul coup",
          text: "Ils peuvent arriver par milliers. L'Université du Connecticut situe le sommet en mai, puis leur nombre baisse.",
        },
        {
          title: "Un mur extérieur plein d'acariens",
          text: "Regardez le revêtement au soleil, sous la même fenêtre. S'il y en a là aussi, vous avez trouvé d'où ils viennent.",
        },
      ],
      actNow: [
        "Passez l'aspirateur en tenant l'embout juste au-dessus d'eux, sans frotter. Jetez ensuite le sac, ou videz le contenant dans un sac que vous fermez bien, pour qu'ils ne ressortent pas.",
        "Recommencez chaque jour où il en sort. Ceux qui restent meurent de sécheresse en quelques jours.",
        "Fermez la fenêtre et collez du ruban-cache sur les joints, le temps que la vague passe. Une moustiquaire ne les arrête pas.",
        "Dehors, arrosez le mur à l'eau claire pour les faire tomber. L'effet est temporaire.",
        "Si vous avez des piqûres, cherchez une autre cause, par exemple des [acariens d'oiseaux](pest/bird-mites). Notre guide sur les [piqûres d'insectes](guide/identify-bug-bites) vous aide à trier.",
      ],
      treatment: [
        "Vous pouvez régler ça sans exterminateur dans la plupart des cas. [Penn State](https://extension.psu.edu/clover-mites) écrit qu'un traitement chimique n'est pas nécessaire à l'intérieur, puisque ces acariens ne s'y reproduisent pas et s'y dessèchent.",
        "Attention aux conseils américains pour les plantes et la pelouse. L'[Université d'État de l'Utah](https://extension.usu.edu/planthealth/ipm/ornamental-pest-guide/arthopods/mites/clover-mite), par exemple, nomme le dicofol. Il fait partie des 33 molécules que [Montréal interdit](https://montreal.ca/sujets/utilisation-des-pesticides) depuis le 1er janvier 2022, et un résident qui en utilise peut recevoir une amende.",
        "Appelez-nous si vous n'êtes pas certain de ce que vous voyez, surtout si les points rouges sont près d'un lit ou si quelqu'un se fait piquer. On les identifie sur photo ou sur place, et l'inspection est gratuite. Le prix d'un traitement, s'il en faut un, se donne au téléphone. Le produit est alors homologué par Santé Canada et appliqué selon son étiquette, et les gens et les animaux sortent pendant ce temps.",
      ],
      identification: [
        "Prenez une photo en gros plan et comptez les pattes. L'adulte en a huit. Les deux de devant sont deux ou trois fois plus longues que les autres et pointent vers l'avant, si bien qu'on les prend pour des antennes.",
        {
          table: {
            caption: 'Petit point rouge : acarien du trèfle ou autre chose?',
            head: ['Bestiole', 'Taille', 'Ce qui la distingue', 'Où et quand', 'Pique'],
            rows: [
              ['Acarien du trèfle', 'Environ 0,75 mm', 'Pattes avant très longues', 'Fenêtres au soleil, printemps et automne', 'Non'],
              ['Trombidion, ou acarien velours rouge', '1,5 à 3 mm', 'Rouge vif, velouté', 'Dehors, au jardin', 'Non'],
              ['Tétranyque, ou « araignée rouge » des plantes', 'Environ 0,4 mm', 'Fines toiles sur les feuilles', "Plantes d'intérieur et de jardin", 'Non'],
              ['[Jeune punaise de lit](pest/bed-bugs)', '1,5 mm à la naissance', "Six pattes, rouge vif après un repas", "Matelas et sommier, toute l'année", 'Oui, la nuit'],
              ['Larve de trombiculidé (chigger)', "Jusqu'à 0,5 mm", 'Six pattes, rougeâtre', "Dehors, dans la végétation, fin de l'été et automne", 'Oui'],
            ],
          },
        },
        "Les trombiculidés s'attrapent en marchant dans l'herbe ou les broussailles. L'[Université de la Saskatchewan](https://wcvm.usask.ca/learnaboutparasites/parasites/eutrombicula-species.php) dit qu'il y en a au Canada, mais que leur répartition est très inégale. Des points rouges à la fenêtre en avril sont autre chose.",
      ],
      lifecycle: [
        { title: 'Automne', text: "Les adultes grimpent sur les murs ensoleillés et pondent de petits œufs rouges dans les fentes des arbres et des bâtiments." },
        { title: 'Hiver', text: "Une journée douce suffit à en réveiller. En Pennsylvanie, on en voit parfois dès la mi-janvier." },
        { title: 'Avril et mai', text: "Les œufs éclosent quand il fait plus de 7 °C environ. Les jeunes cherchent de l'herbe et se trompent de chemin." },
        { title: 'Été', text: "La chaleur les arrête. Une nouvelle génération se développe à l'automne. On n'a jamais trouvé de mâle, et les femelles pondent sans accouplement." },
      ],
      hidingPlaces: [
        'Cadres et coulisses des fenêtres, surtout au sous-sol',
        'Fissures de la fondation',
        'Sous le revêtement et les bardeaux',
        "Sous l'écorce des arbres près de la maison",
        'Sous les débris au pied du mur',
        'Entre les parois des murs',
      ],
      health: [
        "Aucun risque connu pour les gens. L'Université du Maryland écrit que l'acarien du trèfle ne pique pas, ne transmet pas de maladie et n'abîme pas la nourriture. Il se nourrit de la sève des plantes, et votre chien ou votre chat ne l'intéresse pas non plus.",
        "Le trombidion, plus gros et velouté, est lui aussi sans conséquence pour l'humain, selon l'[Université du Minnesota](https://apps.extension.umn.edu/garden/diagnose/insect/general-curiosity-insects/relatives/small/velvetmites.html). Laissez-le au jardin, où il chasse d'autres petites bêtes.",
      ],
      prevention: [
        { title: 'Calfeutrez avant avril', text: 'Tour des fenêtres et des portes, fissures de la fondation. Posez un coupe-froid sous les fenêtres qui ferment mal.' },
        { title: "Allez-y doucement avec l'engrais", text: "Un gazon dense et bien engraissé contre la fondation leur convient parfaitement. Une pelouse neuve aussi." },
        { title: 'Tondez court près du mur', text: "Si vous ne pouvez pas enlever le gazon, gardez-le très court du côté ensoleillé." },
        { title: 'Nettoyez les fenêtres du sous-sol', text: "Démontez-les si possible. Brossez le cadre et la coulisse, puis aspirez les acariens et leurs œufs." },
      ],
      extraSections: [
        {
          heading: 'En voit-on souvent au Québec?',
          blocks: [
            "On n'a trouvé aucune source officielle québécoise qui dise à quel point il est commun dans les maisons d'ici. Ce qu'on en sait vient surtout de l'Alberta et du nord-est des États-Unis.",
            "Sur iNaturalist, des gens ont photographié des acariens du même genre, Bryobia, à Montréal et à Brossard, mais l'espèce n'est pas confirmée. Dans son verger, l'[IRDA](https://reseaupommier.irda.qc.ca/wp-content/uploads/2025/06/Bilan-des-observations-phytosanitaires-2024.pdf) a vu quelques spécimens d'une espèce parente en 2024. Avant de conclure, prenez une photo nette de ce qui court à votre fenêtre et envoyez-la-nous.",
          ],
        },
        {
          heading: 'La bande sans gazon le long de la fondation',
          blocks: [
            "L'Alberta, Penn State et l'Université du Connecticut recommandent toutes cette mesure. L'herbe collée à la fondation donne aux acariens un abri et un accès direct au mur.",
            {
              steps: [
                "Repérez le mur où ils montent. C'est d'habitude celui qui fait face au sud.",
                "Enlevez le gazon sur 45 à 60 cm de large, le long de la fondation.",
                "Remplacez-le par du sable grossier ou du gravier fin. L'Alberta note que le béton fonctionne moins bien.",
                "Gardez la bande propre. Des feuilles mortes ou une plante qui touche au mur leur servent de pont.",
              ],
            },
            "Si vous louez, envoyez une photo du mur et de la fenêtre à votre propriétaire, puisque c'est son terrain. Avec une pelouse récente, attendez-vous à les revoir quelques printemps. L'Université du Maryland observe que le problème s'atténue ensuite de lui-même.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce que la petite araignée rouge de maison est dangereuse?',
          answer: "Non. Ce n'est pas une vraie [araignée](pest/spiders), et elle ne pique ni les humains ni les animaux de compagnie. Le seul dégât est la tache rouge qu'elle laisse sur un mur ou un tissu.",
        },
        {
          question: 'Combien de temps les acariens du trèfle restent-ils?',
          answer: "Chaque acarien vit quelques jours à l'intérieur. De nouveaux peuvent entrer pendant plusieurs semaines au printemps, jusqu'à ce que l'été s'installe. Il en revient parfois à l'automne.",
        },
        {
          question: 'Mes plantes ont de petites araignées rouges, est-ce la même chose?',
          answer: "Probablement pas. Sur une plante, avec de fines toiles sous les feuilles, pensez au tétranyque à deux points. Isolez la plante des autres. Il s'en prend à plus de 1 200 espèces de végétaux, mais pas à vous.",
        },
        {
          question: 'Comment savoir si c\'est une jeune punaise de lit?',
          answer: "Une jeune punaise reste cachée près du lit et ne court pas au soleil sur une fenêtre. Elle a six pattes et mesure environ deux fois la taille de l'acarien. En cas de doute, comparez avec nos [sosies de la punaise de lit](guide/bed-bug-look-alikes) ou envoyez-nous une photo.",
        },
      ],
    },
    en: {
      title: 'Tiny red bugs on the windowsill: clover mites',
      description: 'Tiny red bugs running along a sunny windowsill in spring are probably clover mites. They do not bite, but they leave a red stain when you crush them.',
      heading: 'Clover mites, the tiny red bugs at your window',
      summary: 'The tiny red bug running along a sunny windowsill in spring is probably a clover mite, a relative of spiders that lives in the lawn. It does not bite people or pets, and it dies within a few days indoors. Vacuum it up without crushing it, because it leaves a red mark.',
      imageCaption: 'A clover mite is smaller than a pinhead.',
      facts: [
        { label: 'Size', value: 'About 0.75 mm' },
        { label: 'Bites', value: 'No' },
        { label: 'Season', value: 'Mostly spring' },
        { label: 'Comes from', value: 'Grass next to the house' },
      ],
      signs: [
        {
          title: 'Specks that run in the sun',
          text: 'Dark red, rusty brown or olive green, they walk fairly fast along the frame and sill of a sunny window.',
        },
        {
          title: 'A red streak on the cloth',
          text: 'That is a crushed mite. Vacuum before you wipe so you do not smear the colour on the wall or curtain.',
        },
        {
          title: 'A lot of them all at once',
          text: 'They can show up by the thousands. The University of Connecticut puts the peak in May, and then numbers drop.',
        },
        {
          title: 'Mites all over the outside wall',
          text: 'Look at the sunny siding under the same window. If they are there too, you have found where they come from.',
        },
      ],
      actNow: [
        'Vacuum with the nozzle held just above them, without rubbing. Then throw out the bag, or empty the canister into a bag you can close tightly, so they do not get back out.',
        'Repeat on any day more come out. The ones you miss dry out and die within a few days.',
        'Close the window and put masking tape over the joints until the wave is over. A screen will not stop them.',
        'Outside, hose down the wall with plain water to knock them off. The effect is temporary.',
        'If you have bites, look for another cause, such as [bird mites](pest/bird-mites). Our guide to [bug bites](guide/identify-bug-bites) helps you sort them out.',
      ],
      treatment: [
        'You can deal with this without an exterminator in most cases. [Penn State](https://extension.psu.edu/clover-mites) says chemical treatment is not necessary indoors, since these mites do not reproduce there and they dry out.',
        'Be careful with American advice for plants and lawns. [Utah State University](https://extension.usu.edu/planthealth/ipm/ornamental-pest-guide/arthopods/mites/clover-mite), for example, names dicofol. It is one of the 33 ingredients [Montreal has banned](https://montreal.ca/en/topics/using-pesticides) since January 1, 2022, and a resident who uses it may be fined.',
        'Call us if you are not sure what you are looking at, especially if the red specks are near a bed or someone is getting bitten. We identify them from a photo or on site, and the inspection is free. We give the price of a treatment by phone if one is needed. The product is then registered by Health Canada and applied according to its label, and people and pets leave while it is done.',
      ],
      identification: [
        'Take a close-up photo and count the legs. An adult has eight. The front pair is two to three times longer than the others and points forward, so people often take it for antennae.',
        {
          table: {
            caption: 'Tiny red speck: clover mite or something else?',
            head: ['Bug', 'Size', 'How to tell', 'Where and when', 'Bites'],
            rows: [
              ['Clover mite', 'About 0.75 mm', 'Very long front legs', 'Sunny windows, spring and fall', 'No'],
              ['Red velvet mite', '1.5 to 3 mm', 'Bright red, velvety', 'Outdoors, in the garden', 'No'],
              ['Spider mite, the "red spider" on plants', 'About 0.4 mm', 'Fine webs on the leaves', 'Houseplants and garden plants', 'No'],
              ['[Young bed bug](pest/bed-bugs)', '1.5 mm at hatching', 'Six legs, bright red after a meal', 'Mattress and box spring, all year', 'Yes, at night'],
              ['Chigger (larva)', 'Up to 0.5 mm', 'Six legs, reddish', 'Outdoors in vegetation, late summer and fall', 'Yes'],
            ],
          },
        },
        'You pick up chiggers by walking through grass or brush. The [University of Saskatchewan](https://wcvm.usask.ca/learnaboutparasites/parasites/eutrombicula-species.php) says they occur in Canada, but very unevenly. Red specks on a window in April are something else.',
      ],
      lifecycle: [
        { title: 'Fall', text: 'Adults climb sunny walls and lay small red eggs in cracks in trees and buildings.' },
        { title: 'Winter', text: 'One mild day is enough to wake some of them. In Pennsylvania they are sometimes seen as early as mid-January.' },
        { title: 'April and May', text: 'Eggs hatch once it is above about 7 °C. The young go looking for grass and some take a wrong turn.' },
        { title: 'Summer', text: 'Heat stops them, and a new generation develops in fall. No male has ever been found, and females lay eggs without mating.' },
      ],
      hidingPlaces: [
        'Window frames and tracks, mostly in the basement',
        'Cracks in the foundation',
        'Under siding and shingles',
        'Under the bark of trees near the house',
        'Under debris at the foot of the wall',
        'Inside wall cavities',
      ],
      health: [
        'There is no known risk to people. The University of Maryland says clover mites do not bite, carry disease or damage food. They feed on plant sap, and they have no interest in your dog or cat either.',
        'The larger, velvety red mite does people no harm, according to the [University of Minnesota](https://apps.extension.umn.edu/garden/diagnose/insect/general-curiosity-insects/relatives/small/velvetmites.html). Leave it in the garden, where it hunts other tiny creatures.',
      ],
      prevention: [
        { title: 'Caulk before April', text: 'Go around windows and doors and fill cracks in the foundation. Add weatherstripping under windows that do not close tightly.' },
        { title: 'Go easy on fertilizer', text: 'Thick, well-fed grass against the foundation suits them perfectly. So does a new lawn.' },
        { title: 'Mow short near the wall', text: 'If you cannot remove the grass, keep it very short on the sunny side.' },
        { title: 'Clean the basement windows', text: 'Take them out if you can. Brush the frame and track, then vacuum up the mites and their eggs.' },
      ],
      extraSections: [
        {
          heading: 'How common are clover mites in Quebec?',
          blocks: [
            'We found no official Quebec source that says how common they are in homes here. Most of what is known comes from Alberta and the northeastern United States.',
            'On iNaturalist, people have photographed mites of the same genus, Bryobia, in Montreal and Brossard, but the species is not confirmed. [IRDA](https://reseaupommier.irda.qc.ca/wp-content/uploads/2025/06/Bilan-des-observations-phytosanitaires-2024.pdf), a Quebec farm research institute, saw a few of a related species in its orchard in 2024 (PDF in French). Before you settle on an answer, take a sharp photo of what is running on your window and send it to us.',
          ],
        },
        {
          heading: 'A strip without grass along the foundation',
          blocks: [
            'Alberta, Penn State and the University of Connecticut all recommend this. Grass growing right against the foundation gives the mites cover and a direct path to the wall.',
            {
              steps: [
                'Find the wall they climb. It is usually the one that faces south.',
                'Remove the grass in a strip 45 to 60 cm wide along the foundation.',
                'Replace it with coarse sand or fine gravel. Alberta notes that concrete does not work as well.',
                'Keep the strip clean. Dead leaves or a plant touching the wall give them a bridge.',
              ],
            },
            'If you rent, send your landlord a photo of the wall and the window, since the yard is theirs. With a new lawn, expect to see the mites again for a few springs. The University of Maryland finds that the problem then fades by itself.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are the tiny red spiders in my house dangerous?',
          answer: 'No. They are not true [spiders](pest/spiders), and they do not bite people or pets. The only damage is the red stain they leave on a wall or fabric.',
        },
        {
          question: 'How long do clover mites stay?',
          answer: 'Each mite lasts a few days indoors. New ones may keep coming in for several weeks in spring, until summer sets in. Some may return in the fall.',
        },
        {
          question: 'My plants have tiny red spiders. Are they the same thing?',
          answer: 'Probably not. On a plant, with fine webs under the leaves, think of the two-spotted spider mite. Move that plant away from the others. The mite attacks more than 1,200 kinds of plants, and it leaves people alone.',
        },
        {
          question: 'How can I tell a clover mite from a baby bed bug?',
          answer: 'A young bed bug hides near the bed and does not run around on a sunny window. It has six legs and is about twice as long as the mite. If you are not sure, compare it with our [bed bug look-alikes](guide/bed-bug-look-alikes) or send us a photo.',
        },
      ],
    },
  },
};

export default cloverMites;
