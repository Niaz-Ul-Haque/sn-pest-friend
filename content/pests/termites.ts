import type { Pest } from '../types';

const termites: Pest = {
  updated: '2026-12-24',
  related: ['pest/carpenter-ants', 'pest/ants', 'guide/choose-exterminator', 'contact'],
  sources: [
    { label: 'Institut canadien de conservation, principaux insectes nuisibles', url: 'https://www.canada.ca/fr/institut-conservation/services/agents-deterioration/ravageurs/insectes-signes-presence.html' },
    { label: 'Canadian Conservation Institute, major insect pests', url: 'https://www.canada.ca/en/conservation-institute/services/agents-deterioration/pests/insects-diagnostic-signs.html' },
    { label: 'Health Canada, carpenter ants', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/carpenter-ants.html' },
    { label: 'The Canadian Encyclopedia, termite', url: 'https://thecanadianencyclopedia.ca/en/article/termite' },
    { label: 'Phys.org, Western University study of Ontario termites', url: 'https://phys.org/news/2012-12-biologists-canadian-termite-invasion.html' },
    { label: 'City of Montreal, insect pests', url: 'https://montreal.ca/en/topics/insect-pests' },
  ],
  text: {
    fr: {
      title: 'Termites à Montréal? Souvent des fourmis charpentières',
      description: "Aucune source officielle ne confirme de termites établis à Montréal. Comparez l'insecte, les ailes et la sciure avant de payer un traitement.",
      heading: 'Termites à Montréal : ce que vous avez probablement vu',
      summary: "On n'a trouvé aucune source officielle qui confirme une population de termites établie à Montréal. De la sciure, du bois creusé ou des insectes ailés près d'une fenêtre viennent le plus souvent de [fourmis charpentières](pest/carpenter-ants). Gardez un insecte et faites-le identifier avant de payer quoi que ce soit.",
      imageAlt: 'Termites souterrains de l\'Est, au corps pâle, vus de près',
      imageCaption: "Le termite souterrain de l'Est est pâle et n'a pas la taille étroite d'une fourmi. Au Canada, on le trouve surtout dans le sud de l'Ontario.",
      facts: [
        { label: 'Établis à Montréal', value: 'Non confirmé' },
        { label: 'Où au Canada', value: "Sud de l'Ontario, de la Colombie-Britannique et du Manitoba" },
        { label: 'Apparence', value: 'Pâle, de 5 à 15 mm' },
        { label: 'Souvent confondu avec', value: 'La fourmi charpentière' },
      ],
      signs: [
        {
          title: 'De petits tas de sciure',
          text: "Pensez aux fourmis charpentières. Elles creusent le bois et poussent les débris dehors. Les termites mangent le bois et ne laissent pas de tas de sciure.",
        },
        {
          title: 'Des insectes ailés à la fenêtre',
          text: "Regardez le milieu du corps. S'il est très étroit, vous avez une fourmi. S'il est aussi large que le reste, gardez l'insecte et envoyez-nous une photo.",
        },
        {
          title: 'Des ailes tombées sur le rebord',
          text: "Les termites perdent leurs ailes après le vol, mais les reines des fourmis aussi. Quatre ailes de même longueur font penser à un termite. Deux grandes et deux petites, à une fourmi.",
        },
        {
          title: 'Du bois mou ou creux',
          text: "C'est souvent de la pourriture ou des fourmis. Cassez un petit morceau. Des galeries lisses et propres sont l'œuvre de fourmis. Si elles sont remplies d'une matière boueuse, envoyez-nous une photo.",
        },
        {
          title: 'Des tubes de terre sur la fondation',
          text: "Ce signe-là pointe vraiment vers des termites. Ils construisent ces tunnels entre le sol et le bois. Ne les grattez pas et prenez une photo avec une pièce de monnaie à côté.",
        },
      ],
      actNow: [
        'Attrapez un ou deux insectes dans un petit pot ou avec du ruban adhésif transparent.',
        'Photographiez-les de côté, de très près, pour montrer le milieu du corps, les antennes et les ailes.',
        "Prenez aussi une photo de la sciure ou des tubes, et notez la pièce et la date.",
        "[Envoyez-nous les photos](contact) et dites-nous depuis quand vous voyez ces insectes.",
        "Ne signez pas de traitement contre les termites avant d'avoir une identification.",
      ],
      treatment: [
        "On commence par nommer l'insecte. Une bonne photo suffit parfois. Sinon, on vient voir le bois, et l'inspection est gratuite.",
        "Si ce sont des fourmis charpentières, on cherche le nid et l'eau qui a ramolli le bois. Ce traitement commence à 120 $, taxes incluses.",
        'Gardez ceci pour nous :',
        {
          list: [
            "L'insecte lui-même, dans un pot ou un sac fermé",
            'Vos photos, avec un objet à côté pour montrer la taille',
            "Les dégâts d'eau et les rénovations dont vous vous souvenez",
            "La provenance du bois ou des meubles arrivés récemment, surtout s'ils viennent de l'Ontario",
          ],
        },
        "Si l'insecte ressemble vraiment à un termite, faites confirmer l'espèce par un entomologiste avant tout traitement. Un cas à Montréal serait assez inhabituel pour mériter un deuxième avis. On n'affiche pas de prix pour les termites, alors appelez-nous si vous en êtes là.",
      ],
      identification: [
        "Une loupe ou le zoom du téléphone suffit. Trois endroits comptent : le milieu du corps, les antennes et la longueur des ailes.",
        {
          table: {
            caption: 'Fourmi charpentière, petite fourmi ailée ou termite',
            head: ['Indice', 'Fourmi charpentière', 'Petite fourmi ailée', 'Termite'],
            rows: [
              ['Milieu du corps', 'Très étroit', 'Très étroit', 'Large'],
              ['Antennes', 'Coudées', 'Coudées', 'Droites'],
              ['Ailes', 'Celles de devant plus longues', 'Celles de devant plus longues', 'Quatre ailes semblables'],
              ['Couleur', 'Noire, parfois rougeâtre', 'Brune ou noire', 'Pâle chez les ouvriers'],
              ['Trace', 'Tas de sciure', 'Petits cratères de sable dehors', 'Tubes de terre'],
              ['À Montréal', 'Courante', 'Courante', 'Aucune population confirmée'],
            ],
          },
        },
        "Des ailées dans la maison en hiver sont presque sûrement des fourmis charpentières qui nichent dans le bâtiment. Si elles sont petites et sortent d'une fente du plancher au rez-de-chaussée, voyez la page sur les [fourmis](pest/ants).",
      ],
      lifecycle: [
        {
          title: 'Le vol du printemps',
          text: "Là où il y a des termites, des adultes ailés sortent en groupe au début du printemps. Ils s'accouplent, puis leurs ailes tombent.",
        },
        {
          title: 'Une colonie lente à grandir',
          text: "Un couple fonde le nid. Il peut s'écouler jusqu'à dix ans avant que la colonie soit mature.",
        },
        {
          title: 'Ouvriers et soldats',
          text: 'Les ouvriers sont pâles et se tiennent dans le sol ou le bois. Les soldats sont plus gros et plus foncés, avec de longues mâchoires courbées.',
        },
      ],
      hidingPlaces: [
        "Dans le sol, d'où ils montent vers le bois",
        'Dans une poutre, un poteau ou une marche qui touche la terre',
        'Dans des tubes de terre le long de la fondation',
        'Dans du bois humide au sous-sol ou au vide sanitaire',
      ],
      health: [
        "Aucune de nos sources ne décrit de risque pour la santé. Les termites abîment le bois. Les fourmis charpentières aussi, et le bois humide qui les attire mérite d'être réparé dans tous les cas.",
      ],
      prevention: [
        {
          title: 'Séparez le bois et la terre',
          text: "Une marche, un poteau ou un treillis posé directement au sol reste humide et attire les insectes du bois.",
        },
        {
          title: 'Gardez le sous-sol sec',
          text: "Réparez les fuites, éloignez l'eau des gouttières et aérez le vide sanitaire.",
        },
        {
          title: 'Regardez le bois qui arrive',
          text: "Les termites de l'Ontario sont arrivés à Toronto dans des matériaux transportés par bateau. Avant de rentrer un vieux meuble ou du bois récupéré, cherchez des galeries et de la terre séchée.",
        },
        {
          title: 'Laissez faire le traitement préventif',
          text: "Rien ne justifie de traiter le sol contre un insecte dont la présence n'est pas confirmée ici. Gardez plutôt cet argent pour une gouttière ou un cadre de fenêtre.",
        },
      ],
      extraSections: [
        {
          heading: 'Les termites au Canada',
          blocks: [
            "L'Institut canadien de conservation, un organisme fédéral, limite la menace au sud de l'Ontario, de la Colombie-Britannique et du Manitoba. Santé Canada écrit aussi que les termites vivent seulement dans certaines régions du pays.",
            "Dans l'Est, l'espèce est arrivée à Toronto entre 1935 et 1938. Une étude de l'Université Western publiée en 2012 a échantillonné le Grand Toronto, Elora, Fergus, Kincardine, Guelph et Leamington. Toutes ces villes sont en Ontario.",
            "Une source est moins précise. L'Encyclopédie canadienne dit que l'espèce vit dans plusieurs régions densément peuplées de l'est du pays, sans nommer le Québec. C'est pour ça qu'on écrit « non confirmé ».",
          ],
        },
        {
          heading: 'Si on vous propose un traitement contre les termites',
          blocks: [
            'Avant de signer, demandez ceci par écrit :',
            {
              list: [
                "Le nom de l'espèce et le nom de la personne qui l'a identifiée",
                "Une photo de l'insecte trouvé chez vous",
                "Le produit prévu, son numéro d'homologation et les endroits où il sera appliqué",
              ],
            },
            "Au Québec, le contrat doit déjà indiquer les produits, leur numéro et les endroits traités. Notre guide explique [comment choisir un exterminateur](guide/choose-exterminator) et vérifier son permis.",
          ],
        },
      ],
      faqs: [
        {
          question: "Est-ce qu'il y a des termites au Québec?",
          answer: "Aucune source officielle qu'on a consultée ne confirme une population établie. L'Institut canadien de conservation nomme seulement le sud de l'Ontario, de la Colombie-Britannique et du Manitoba. Si quelqu'un vous dit en avoir trouvé chez vous, demandez à voir l'insecte.",
        },
        {
          question: 'Comment différencier un termite ailé et une fourmi ailée?',
          answer: "Regardez le milieu du corps et les ailes. La fourmi a la taille très étroite, des antennes coudées et des ailes de devant plus longues. Le termite est large, avec des antennes droites et quatre ailes semblables.",
        },
        {
          question: 'Que faire si je trouve de la sciure près d\'un mur?',
          answer: "Prenez une photo, balayez, puis regardez au même endroit le lendemain. Un tas qui revient indique une galerie active, le plus souvent de fourmis charpentières. Cherchez une fente juste au-dessus et une source d'eau tout près.",
        },
        {
          question: 'Ai-je besoin d\'une inspection annuelle pour les termites?',
          answer: "Rien ne le justifie à Montréal, où aucune population n'est confirmée. Un tour de la maison au printemps pour trouver le bois mou, les fuites et la sciure vous sera plus utile.",
        },
        {
          question: 'Qui peut identifier un insecte trouvé chez moi?',
          answer: "Envoyez-nous une photo nette par WhatsApp. Si l'insecte a abîmé votre propriété, la [Ville de Montréal](https://montreal.ca/sujets/insectes-nuisibles-ou-ravageurs) dirige aussi les gens vers « Demandez à nos experts », le service d'Espace pour la vie.",
        },
      ],
    },
    en: {
      title: 'Termites in Montreal? More Likely Carpenter Ants',
      description: 'No official source confirms that termites are established in Montreal. Compare the insect, the wings and the sawdust before you pay for a treatment.',
      heading: 'Termites in Montreal: what you probably saw',
      summary: 'We found no official source confirming an established termite population in Montreal. Sawdust, hollow wood or winged insects at a window usually come from [carpenter ants](pest/carpenter-ants). Keep one of the insects and have it identified before you pay for anything.',
      imageAlt: 'Close-up of pale eastern subterranean termites',
      imageCaption: 'The eastern subterranean termite is pale and has no ant-like waist. In Canada it lives mostly in southern Ontario.',
      facts: [
        { label: 'Established in Montreal', value: 'Not confirmed' },
        { label: 'Where in Canada', value: 'Southern Ontario, British Columbia and Manitoba' },
        { label: 'Appearance', value: 'Pale, 5 to 15 mm' },
        { label: 'Often mistaken for', value: 'Carpenter ants' },
      ],
      signs: [
        {
          title: 'Small piles of sawdust',
          text: 'Think carpenter ants. They dig into wood and push the debris out. Termites eat the wood and do not leave piles of sawdust.',
        },
        {
          title: 'Winged insects at the window',
          text: 'Look at the middle of the body. If it is very narrow, you have an ant. If it is as wide as the rest, keep the insect and send us a photo.',
        },
        {
          title: 'Wings left on the sill',
          text: 'Termites drop their wings after flying, but queen ants do too. Four wings of the same length suggest a termite. Two long and two short suggest an ant.',
        },
        {
          title: 'Soft or hollow wood',
          text: 'This is often rot, or ants. Break off a small piece. Smooth, clean tunnels are the work of ants. If they are packed with something muddy, send us a photo.',
        },
        {
          title: 'Mud tubes on the foundation',
          text: 'This one really does point to termites. They build these tunnels between the soil and the wood. Do not scrape them off, and take a photo with a coin beside them.',
        },
      ],
      actNow: [
        'Catch one or two insects in a small jar or on clear tape.',
        'Photograph them from the side, very close, to show the middle of the body, the antennae and the wings.',
        'Photograph the sawdust or tubes too, and write down the room and the date.',
        '[Send us the photos](contact) and tell us how long you have been seeing these insects.',
        'Do not sign up for a termite treatment until the insect has been identified.',
      ],
      treatment: [
        'We start by naming the insect. A good photo is sometimes enough. If it is not, we come and look at the wood, and the inspection is free.',
        'If they are carpenter ants, we look for the nest and for the water that softened the wood. That treatment starts at $120, taxes included.',
        'Keep these for us:',
        {
          list: [
            'The insect itself, in a jar or a closed bag',
            'Your photos, with an object beside it to show the size',
            'Any water damage or renovations you remember',
            'Where recently delivered wood or furniture came from, especially if it was Ontario',
          ],
        },
        'If the insect really does look like a termite, have an entomologist confirm the species before any treatment. A case in Montreal would be unusual enough to deserve a second opinion. We do not post a price for termites, so call us if it comes to that.',
      ],
      identification: [
        'A magnifying glass or your phone zoom will do. Check three places: the middle of the body, the antennae and the length of the wings.',
        {
          table: {
            caption: 'Carpenter ant, small winged ant or termite',
            head: ['Clue', 'Carpenter ant', 'Small winged ant', 'Termite'],
            rows: [
              ['Middle of the body', 'Very narrow', 'Very narrow', 'Wide'],
              ['Antennae', 'Bent', 'Bent', 'Straight'],
              ['Wings', 'Front pair longer', 'Front pair longer', 'Four similar wings'],
              ['Colour', 'Black, sometimes reddish', 'Brown or black', 'Workers are pale'],
              ['What it leaves', 'Piles of sawdust', 'Small sand craters outdoors', 'Mud tubes'],
              ['In Montreal', 'Common', 'Common', 'No confirmed population'],
            ],
          },
        },
        'Winged insects indoors in winter are almost certainly carpenter ants with a nest in the building. If they are small and come up through a gap in the ground floor, see our [ants](pest/ants) page.',
      ],
      lifecycle: [
        {
          title: 'The spring flight',
          text: 'Where termites live, winged adults come out in groups in early spring. They mate, and then their wings fall off.',
        },
        {
          title: 'A slow-growing colony',
          text: 'One pair starts the nest. It can take up to ten years for the colony to mature.',
        },
        {
          title: 'Workers and soldiers',
          text: 'Workers are pale and stay in the soil or the wood. Soldiers are bigger and darker, with long curved jaws.',
        },
      ],
      hidingPlaces: [
        'In the soil, from which they climb to the wood',
        'In a beam, post or step that touches the ground',
        'In mud tubes along the foundation',
        'In damp wood in a basement or crawl space',
      ],
      health: [
        'None of our sources describes a health risk. Termites damage wood. So do carpenter ants, and the damp wood that attracts them should be repaired either way.',
      ],
      prevention: [
        {
          title: 'Keep wood off the soil',
          text: 'A step, post or lattice sitting right on the ground stays damp and draws wood insects.',
        },
        {
          title: 'Keep the basement dry',
          text: 'Fix leaks, send gutter water away from the house and air out the crawl space.',
        },
        {
          title: 'Check wood that comes in',
          text: "Ontario's termites reached Toronto in materials carried by ship. Before you bring in old furniture or salvaged lumber, look for tunnels and dried mud.",
        },
        {
          title: 'Skip the preventive treatment',
          text: 'Nothing justifies treating the soil against an insect that is not confirmed here. Put that money into a gutter or a window frame.',
        },
      ],
      extraSections: [
        {
          heading: 'Termites in Canada',
          blocks: [
            'The Canadian Conservation Institute, a federal body, limits the hazard to southern Ontario, southern British Columbia and southern Manitoba. Health Canada also writes that termites are found only in certain areas of the country.',
            'In the east, the species reached Toronto between 1935 and 1938. A Western University study published in 2012 sampled Greater Toronto, Elora, Fergus, Kincardine, Guelph and Leamington. All of them are in Ontario.',
            'One source is less precise. The Canadian Encyclopedia says the species lives in many densely populated areas of eastern Canada and does not name Quebec. That is why we write "not confirmed".',
          ],
        },
        {
          heading: 'If someone offers you a termite treatment',
          blocks: [
            'Before you sign, ask for these in writing:',
            {
              list: [
                'The name of the species and of the person who identified it',
                'A photo of the insect found in your home',
                'The product they plan to use, its registration number and where it will be applied',
              ],
            },
            'In Quebec the contract already has to list the products, their numbers and the areas treated. Our guide explains [how to choose an exterminator](guide/choose-exterminator) and check their permit.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Are there termites in Quebec?',
          answer: 'No official source we checked confirms an established population. The Canadian Conservation Institute names only southern Ontario, southern British Columbia and southern Manitoba. If someone says they found some in your home, ask to see the insect.',
        },
        {
          question: 'How do I tell a winged termite from a winged ant?',
          answer: 'Look at the middle of the body and the wings. An ant has a very narrow waist, bent antennae and longer front wings. A termite is wide, with straight antennae and four similar wings.',
        },
        {
          question: 'What if I find sawdust near a wall?',
          answer: 'Take a photo, sweep it up and check the same spot the next day. A pile that comes back means an active tunnel, usually made by carpenter ants. Look for a slit just above it and a source of water close by.',
        },
        {
          question: 'Do I need a yearly termite inspection?',
          answer: 'Nothing justifies one in Montreal, where no population is confirmed. A walk around the house in spring to find soft wood, leaks and sawdust will do you more good.',
        },
        {
          question: 'Who can identify an insect I found at home?',
          answer: 'Send us a clear photo on WhatsApp. If the insect damaged your property, the [City of Montreal](https://montreal.ca/en/topics/insect-pests) also points people to "Ask our experts", a service run by Espace pour la vie.',
        },
      ],
    },
  },
};

export default termites;
