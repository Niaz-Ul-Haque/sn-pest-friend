import type { Pest } from '../types';

const mosquitoes: Pest = {
  updated: '2026-12-24',
  related: ['pest/ticks', 'guide/bed-bug-bites', 'pest/drain-flies', 'guide/pest-calendar'],
  sources: [
    { label: 'Santé Canada, moustiques', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/moustiques.html' },
    { label: 'Health Canada, mosquitoes', url: 'https://www.canada.ca/en/health-canada/services/pest-control-tips/mosquitoes.html' },
    { label: "Gouvernement du Québec, conseils d'utilisation d'un chasse-moustiques", url: 'https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/conseils-dutilisation-dun-chasse-moustiques' },
    { label: 'Gouvernement du Québec, West Nile virus', url: 'https://www.quebec.ca/en/health/health-issues/a-z/west-nile-virus-wnv/about' },
    { label: 'INSPQ, surveillance des moustiques en 2024', url: 'https://www.inspq.qc.ca/zoonoses/moustiques/surveillance/2024' },
    { label: 'Gouvernement du Québec, pesticides et insectes piqueurs', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/protection-de-lenvironnement/pesticides/application/application-pesticide-controle-insectes-piqueurs-milieu-aquatique' },
  ],
  text: {
    fr: {
      title: 'Moustiques à Montréal : quoi faire dans votre cour',
      description: "Videz l'eau stagnante deux fois par semaine, réparez les moustiquaires et choisissez le bon chasse-moustiques. Le virus du Nil à Montréal, en chiffres.",
      heading: "Moustiques et maringouins : commencez par l'eau de votre cour",
      summary: "Videz ce qui retient l'eau au moins deux fois par semaine, réparez les moustiquaires et portez un chasse-moustiques au DEET ou à l'icaridine. Les moustiques se développent dans l'eau stagnante, parfois en moins de 10 jours. Leurs piqûres démangent et, rarement, transmettent le virus du Nil occidental.",
      imageCaption: 'Seule la femelle pique. Il lui faut du sang pour produire ses œufs.',
      facts: [
        { label: 'Saison', value: 'Mai à septembre' },
        { label: "De l'œuf à l'adulte", value: 'Moins de 10 jours par temps chaud' },
        { label: 'Heures actives', value: "Surtout du crépuscule à l'aube" },
        { label: 'Lieu de ponte', value: 'Eau stagnante, même une flaque' },
      ],
      signs: [
        { title: "Des larves qui se tortillent dans l'eau", text: "Regardez dans les soucoupes, les seaux et le baril d'eau de pluie. Les larves ressemblent à de petits vers." },
        { title: 'Des bosses isolées sur la peau découverte', text: "Bras, jambes, cou. Des piqûres en ligne sur une peau découverte la nuit font plutôt penser aux [punaises de lit](guide/bed-bug-bites)." },
        { title: 'Plus de piqûres chez vous que chez le voisin', text: "Il y a sans doute de l'eau qui dort tout près. Commencez par les gouttières et l'arrière du cabanon." },
        { title: 'Un moustique dans la maison en novembre', text: "Le maringouin domestique, une petite espèce, se trouve souvent à l'intérieur à la fin de l'automne et au début du printemps." },
      ],
      actNow: [
        "Faites le tour du terrain et videz les seaux, les soucoupes, les jouets, la brouette et les vieux pneus. Rangez les contenants à l'envers.",
        "Changez l'eau du bain d'oiseaux, de la pataugeoire et des bols laissés dehors au moins deux fois par semaine.",
        "Enlevez les feuilles des gouttières et l'eau qui reste sur la toile de la piscine.",
        "Posez un grillage fin sur le baril d'eau de pluie.",
        "Vérifiez chaque moustiquaire. Un petit trou suffit.",
      ],
      treatmentHeading: "Ce qu'on peut faire pour vous",
      treatment: [
        "On ne vend pas d'arrosage contre les moustiques. Au Québec, il est interdit d'appliquer un pesticide contre les moustiques adultes, sauf en complément d'un traitement des larves, et l'entreprise doit avoir un permis propre aux insectes piqueurs. La Ville de Montréal restreint aussi les pesticides à l'extérieur.",
        "Pour un étang ou un baril que vous ne pouvez pas vider, Santé Canada accepte les larvicides homologués, par exemple au Bti, une bactérie qui tue les larves. Vérifiez le numéro d'homologation et suivez l'étiquette. N'en mettez pas dans un étang qui se déverse dans un fossé ou un ruisseau, parce que Québec exige alors une autorisation. Ailleurs, videz l'eau.",
        "Les petits insectes qui volent dans la maison en plein hiver sont peut-être des [mouches de drain](pest/drain-flies) ou des [mouches à fruits](pest/fruit-flies). Envoyez-nous une photo par WhatsApp ou appelez au 514 582-4400. S'il faut se déplacer, on vous donne le prix au téléphone.",
      ],
      identification: [
        "Le moustique a de longues pattes fines et une trompe droite, bien visible à l'avant de la tête. Sans trompe, vous regardez un autre insecte. Les renseignements du tableau sur les deux autres viennent de [L'Encyclopédie canadienne](https://thecanadianencyclopedia.ca/fr/article/moucheron).",
        {
          table: {
            caption: 'Moustique, moucheron non piqueur et brûlot',
            head: ['Indice', 'Moustique', 'Moucheron non piqueur', 'Brûlot'],
            rows: [
              ['Allure', 'Mince, longues pattes, trompe visible', 'Mince comme un moustique, sans trompe', 'Minuscule et trapu'],
              ['Pique?', 'Oui, la femelle', 'Non', 'Oui, la femelle'],
              ["Où on le voit", "Partout où l'eau dort", 'En gros nuages, le soir', 'Au bord des rivières et des lacs'],
              ['Larves', "Dans l'eau stagnante", "Au fond de l'eau, dans la vase", 'Dans la boue et la terre mouillée'],
            ],
          },
        },
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle pond de 100 à 400 œufs à la fois, souvent à la surface de l'eau. Ils éclosent en un ou deux jours." },
        { title: 'Larve', text: "Elle vit dans l'eau et remonte respirer à la surface. Videz le contenant et elle meurt." },
        { title: 'Nymphe', text: "Elle nage encore, mais ne mange plus. L'adulte sort directement de l'eau." },
        { title: 'Adulte', text: "Mâles et femelles boivent du nectar. Entre 22 et 27 °C, le passage de l'œuf à l'adulte peut prendre moins de 10 jours." },
      ],
      hidingPlaces: [
        'Les soucoupes sous les pots de fleurs',
        'Les gouttières bouchées par les feuilles',
        "Le baril d'eau de pluie sans grillage",
        'Les plis de la toile de piscine',
        "Les vieux pneus et les jouets oubliés dans l'herbe",
        "Les creux du terrain où l'eau reste après la pluie",
      ],
      health: [
        "Le virus du Nil occidental circule dans le sud du Québec, et le risque est aussi élevé en ville qu'à la campagne. Il reste faible pour une personne donnée. Environ 80 % des gens infectés n'ont aucun symptôme, et moins de 1 % ont une forme grave. Les 50 ans et plus, les malades chroniques et les personnes au système immunitaire affaibli sont plus à risque.",
        "Consultez rapidement si vous avez un mal de tête intense, une forte fièvre, le cou raide, de la confusion ou une faiblesse musculaire. Pour toute autre question après une piqûre, appelez Info-Santé 811.",
        "Un virus beaucoup plus rare, celui de l'encéphalite équine de l'Est, a rendu trois personnes malades au Québec en 2024, probablement infectées en Montérégie et à Laval. L'une d'elles est morte.",
      ],
      prevention: [
        { title: 'DEET ou icaridine', text: "À partir de 12 ans, un produit à 30 % de DEET protège jusqu'à 6 heures, et un produit à 20 % d'icaridine, de 8 à 10 heures. Lisez l'étiquette avant d'en remettre." },
        { title: 'Vêtements longs et pâles', text: "Portez-les au lever et au coucher du soleil, quand les moustiques sont le plus actifs." },
        { title: 'Filet sur la poussette', text: "Avant 6 mois, aucun chasse-moustiques n'est recommandé. Couvrez la poussette et le parc d'un filet." },
        { title: 'Piscine en marche', text: "Tant que le filtre fonctionne, l'eau bouge et les moustiques ne s'y reproduisent pas." },
        { title: 'Étang avec poissons', text: 'Certains poissons mangent les larves. Québec suggère d\'en mettre dans les étangs décoratifs.' },
      ],
      extraSections: [
        {
          heading: "L'eau stagnante du voisin ou du parc",
          blocks: [
            "La Ville de Montréal n'intervient pas contre les insectes sur un terrain privé. Par contre, plusieurs arrondissements exigent que les terrains soient nivelés pour que l'eau ne s'y accumule pas. Parlez d'abord à votre voisin. Si rien ne change, consultez les [normes de votre arrondissement](https://montreal.ca/demarches/connaitre-les-normes-dentretien-des-terrains-prives) et appelez le 311.",
            "Pour un parc ou une ruelle, c'est aussi le 311. Le gouvernement du Québec, lui, n'épand pas de larvicide contre le virus du Nil. Certaines municipalités le font pour le confort de leurs résidents.",
          ],
        },
        {
          heading: 'Les appareils qui ne règlent rien',
          blocks: [
            "Selon Santé Canada, les lampes électriques qui grillent les insectes, les lanternes, les serpentins et les appareils à ultrasons ne réduisent pas le nombre de moustiques. Mettez plutôt cet argent dans une bonne moustiquaire.",
          ],
        },
      ],
      faqs: [
        {
          question: "Est-ce qu'il y a le virus du Nil occidental à Montréal?",
          answer: "Oui. En 2024, l'Institut national de santé publique (INSPQ) a compté 81 cas humains au Québec, dont 12 attrapés dans la région de Montréal. Les premiers sont apparus à la fin juin, les derniers à la mi-octobre. En 2025, sept personnes en sont mortes dans la province, selon [l'INSPQ](https://www.inspq.qc.ca/publications/3908).",
        },
        {
          question: 'Est-ce que la citronnelle éloigne les moustiques?',
          answer: "Très peu de temps. Un chasse-moustiques à l'huile de citronnelle protège en général moins d'une heure, et Québec le déconseille pour les bébés et les jeunes enfants. Le DEET, l'icaridine et l'eucalyptus citron durent plus longtemps.",
        },
        {
          question: 'Quel chasse-moustiques choisir pour un enfant?',
          answer: "De 6 mois à 12 ans, Québec recommande un produit à 10 % de DEET ou moins, ou à 20 % d'icaridine ou moins. Le DEET se limite à une application par jour avant 2 ans et à trois par jour ensuite. L'eucalyptus citron ne convient pas aux enfants de 3 ans et moins.",
        },
        {
          question: 'Pourquoi les moustiques me piquent-ils plus que les autres?',
          answer: "Les femelles vous repèrent de loin grâce au gaz carbonique que vous expirez. De près, elles suivent la chaleur et l'odeur de la peau, qui varient d'une personne à l'autre. Certaines personnes réagissent aussi plus fort à la même piqûre.",
        },
        {
          question: 'Comment me débarrasser des moustiques dans la maison?',
          answer: "Une tapette à mouches fait l'affaire. Cherchez ensuite par où ils entrent, d'habitude une moustiquaire percée ou une porte qui ferme mal. Videz aussi les soucoupes de plantes et l'eau qui traîne au sous-sol.",
        },
      ],
    },
    en: {
      title: 'Mosquitoes in Montreal: what to do in your yard',
      description: 'Empty standing water twice a week, fix your screens and pick the right repellent. Includes official figures on West Nile virus in Montreal.',
      heading: 'Mosquitoes in Montreal: start with the water in your yard',
      summary: 'Empty anything that holds water at least twice a week, repair your screens and use a repellent with DEET or icaridin. Mosquitoes grow up in standing water, sometimes in under 10 days. Their bites itch and, rarely, spread West Nile virus.',
      imageCaption: 'Only the female bites. She needs blood to make her eggs.',
      facts: [
        { label: 'Season', value: 'May to September' },
        { label: 'Egg to adult', value: 'Under 10 days in warm weather' },
        { label: 'Active hours', value: 'Mostly dusk to dawn' },
        { label: 'Where they breed', value: 'Standing water, even a puddle' },
      ],
      signs: [
        { title: 'Larvae wriggling in water', text: 'Look in plant saucers, buckets and the rain barrel. The larvae look like tiny worms.' },
        { title: 'Single bumps on bare skin', text: 'Arms, legs, neck. Bites in a line on skin that was uncovered at night point to [bed bugs](guide/bed-bug-bites) instead.' },
        { title: 'More bites at home than next door', text: 'There is probably water sitting close by. Start with the gutters and behind the shed.' },
        { title: 'A mosquito indoors in November', text: 'The northern house mosquito, a small species, is commonly found inside in late fall and early spring.' },
      ],
      actNow: [
        'Walk around the property and empty buckets, saucers, toys, the wheelbarrow and old tires. Store containers upside down.',
        'Change the water in bird baths, wading pools and outdoor pet bowls at least twice a week.',
        'Clear leaves out of the gutters and water off the pool cover.',
        'Put fine mesh over the rain barrel.',
        'Check every window screen. A small hole is enough.',
      ],
      treatmentHeading: 'What we can do for you',
      treatment: [
        'We do not sell yard spraying for mosquitoes. Quebec bans applying a pesticide against adult mosquitoes unless it backs up a treatment of the larvae, and the company needs a permit specific to biting insects. The City of Montreal restricts outdoor pesticides as well.',
        'For a pond or barrel you cannot empty, Health Canada allows registered larvicides, such as Bti, a bacterium that kills the larvae. Check for the registration number and follow the label. Do not use it in a pond that drains into a ditch or stream, because Quebec requires an authorization for that. Everywhere else, empty the water.',
        'Small insects flying around the house in the middle of winter could be [drain flies](pest/drain-flies) or [fruit flies](pest/fruit-flies). Send us a photo on WhatsApp or call 514 582-4400. If we need to come over, we give you the price on the phone.',
      ],
      identification: [
        'A mosquito has long thin legs and a straight snout that sticks out from its head. If there is no snout, you are looking at something else. The details on the other two insects come from [The Canadian Encyclopedia](https://thecanadianencyclopedia.ca/en/article/midge).',
        {
          table: {
            caption: 'Mosquito, non-biting midge and no-see-um',
            head: ['Clue', 'Mosquito', 'Non-biting midge', 'No-see-um'],
            rows: [
              ['Appearance', 'Slim, long legs, visible snout', 'Slim like a mosquito, no snout', 'Tiny and stout'],
              ['Bites?', 'Yes, the female', 'No', 'Yes, the female'],
              ['Where you see it', 'Anywhere near still water', 'In big clouds in the evening', 'Along rivers and lakes'],
              ['Larvae', 'In standing water', 'In the mud under water', 'In mud and wet soil'],
            ],
          },
        },
      ],
      lifecycle: [
        { title: 'Egg', text: 'The female lays 100 to 400 eggs at a time, often on the surface of the water. They hatch in a day or two.' },
        { title: 'Larva', text: 'It lives in the water and comes up to breathe. Tip out the container and it dies.' },
        { title: 'Pupa', text: 'It still swims but no longer eats. The adult climbs straight out of the water.' },
        { title: 'Adult', text: 'Males and females both drink nectar. Between 22 and 27 °C, going from egg to adult can take less than 10 days.' },
      ],
      hidingPlaces: [
        'Saucers under flower pots',
        'Gutters blocked with leaves',
        'A rain barrel without mesh',
        'Folds in the pool cover',
        'Old tires and toys left in the grass',
        'Low spots where water sits after rain',
      ],
      health: [
        'West Nile virus circulates in southern Quebec, and the risk is as high in the city as in the country. For any one person it stays low. About 80% of infected people have no symptoms, and fewer than 1% get a severe form. People aged 50 and over, those with a chronic illness and those with a weakened immune system face more risk.',
        'Get medical help quickly for an intense headache, a high fever, a stiff neck, confusion or muscle weakness. For any other question after a bite, call Info-Santé at 811.',
        'A much rarer virus, eastern equine encephalitis, made three people sick in Quebec in 2024. They were probably infected in Montérégie and Laval. One of them died.',
      ],
      prevention: [
        { title: 'DEET or icaridin', text: 'From age 12, a product with 30% DEET protects for up to 6 hours, and one with 20% icaridin for 8 to 10 hours. Read the label before you reapply.' },
        { title: 'Long, light-coloured clothing', text: 'Wear it around sunrise and sunset, when mosquitoes are busiest.' },
        { title: 'Cover the stroller', text: 'No repellent is recommended before 6 months of age. Cover the stroller and playpen with netting.' },
        { title: 'Keep the pool filter running', text: 'While the filter runs, the water moves and mosquitoes cannot breed in it.' },
        { title: 'Put fish in the pond', text: 'Some fish eat the larvae. Quebec suggests adding them to ornamental ponds.' },
      ],
      extraSections: [
        {
          heading: "Standing water at a neighbour's or in a park",
          blocks: [
            'The City of Montreal does not deal with insects on private property. Several boroughs do require lots to be graded so that water does not collect. Talk to your neighbour first. If nothing changes, look up [your borough\'s upkeep rules](https://montreal.ca/en/how-to/learn-about-maintenance-standards-private-property) and call 311.',
            'For a park or an alley, call 311 as well. The Quebec government does not spread larvicide against West Nile virus. Some municipalities do it to make summer more comfortable for residents.',
          ],
        },
        {
          heading: 'Gadgets that do not work',
          blocks: [
            'Bug zappers, lanterns, coils and ultrasonic devices do not reduce the number of mosquitoes, according to Health Canada. Put the money toward a good screen.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Is there West Nile virus in Montreal?',
          answer: 'Yes. In 2024, the INSPQ, Quebec\'s public health institute, counted 81 human cases in Quebec. Twelve were caught in the Montreal region. The first cases appeared in late June and the last in mid-October. In 2025, seven people died of it in the province, according to [the INSPQ](https://www.inspq.qc.ca/publications/3908).',
        },
        {
          question: 'Does citronella keep mosquitoes away?',
          answer: 'Not for long. A citronella oil repellent generally works for less than an hour, and Quebec advises against it for babies and young children. DEET, icaridin and lemon eucalyptus last longer.',
        },
        {
          question: 'Which mosquito repellent can I use on a child?',
          answer: 'From 6 months to 12 years, Quebec recommends a product with 10% DEET or less, or 20% icaridin or less. DEET is limited to one application a day before age 2, and three a day after that. Lemon eucalyptus is not for children aged 3 and under.',
        },
        {
          question: 'Why do mosquitoes bite me more than other people?',
          answer: 'Females find you from a distance by the carbon dioxide you breathe out. Up close they follow body heat and skin scent, and those differ from one person to the next. Some people also react more strongly to the same bite.',
        },
        {
          question: 'How do I get rid of mosquitoes in the house?',
          answer: 'A fly swatter does the job. Then look for the way in, usually a torn screen or a door that does not close well. Empty plant saucers and any water sitting in the basement too.',
        },
      ],
    },
  },
};

export default mosquitoes;
