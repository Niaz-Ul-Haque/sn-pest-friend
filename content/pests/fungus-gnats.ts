import type { Pest } from '../types';

const fungusGnats: Pest = {
  updated: '2026-12-24',
  related: ['guide/small-flies', 'pest/fruit-flies', 'pest/springtails', 'pest/drain-flies', 'guide/small-bugs'],
  sources: [
    { label: 'University of Wisconsin Extension, fungus gnats on houseplants', url: 'https://hort.extension.wisc.edu/articles/fungus-gnats-on-houseplants/' },
    { label: 'University of Saskatchewan, fungus gnats', url: 'https://gardening.usask.ca/articles-and-lists/articles-insects/article-fungus-gnats.php' },
    { label: 'Colorado State University Extension, fungus gnats as houseplant and indoor pests', url: 'https://extension.colostate.edu/resource/fungus-gnats-as-houseplant-and-indoor-pests/' },
    { label: "Santé Canada, registre des étiquettes de pesticides", url: 'https://pr-rp.hc-sc.gc.ca/ls-re/index-fra.php' },
    { label: 'Santé Canada, utilisation sécuritaire des pesticides', url: 'https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html' },
    { label: 'Penn State Extension, fungus gnats in indoor plants', url: 'https://extension.psu.edu/fungus-gnats-in-indoor-plants' },
  ],
  text: {
    fr: {
      title: "Mouche de terreau : s'en débarrasser sans exterminateur",
      description: "De petits moucherons noirs autour de vos plantes? Laissez sécher la terre, posez des cartons jaunes et comptez un mois. Un exterminateur est inutile ici.",
      heading: "Mouches de terreau dans les plantes d'intérieur",
      summary: "La mouche de terreau est un moucheron noir d'environ 3 mm qui naît dans la terre humide de vos plantes. Laissez sécher le dessus des pots entre les arrosages et posez des cartons collants jaunes. Comptez de trois à quatre semaines. Vous n'avez pas besoin d'un exterminateur.",
      imageCaption: 'La mouche de terreau a de longues pattes et des ailes transparentes teintées de gris.',
      facts: [
        { label: 'Taille', value: 'Environ 3 mm' },
        { label: 'Source', value: 'La terre humide des pots' },
        { label: 'Pique', value: 'Non' },
        { label: "Pour s'en défaire", value: '3 à 4 semaines' },
      ],
      signs: [
        {
          title: 'Des moucherons noirs autour des plantes',
          text: "Ils marchent sur la terre du pot ou volent juste au-dessus. La lumière les attire aussi vers la fenêtre, la lampe et l'écran d'ordinateur.",
        },
        {
          title: 'De petits vers à tête noire',
          text: "Les larves mesurent jusqu'à 6 mm et ont le corps blanc ou transparent. Grattez la terre humide près de la surface pour les voir.",
        },
        {
          title: 'Des traces argentées sur le terreau',
          text: "Les larves laissent parfois de fines traces brillantes, un peu comme une limace.",
        },
        {
          title: 'Une plante qui jaunit ou ramollit',
          text: "Ça arrive quand les larves sont très nombreuses et mangent les racines. L'Université du Wisconsin dit que c'est rare à la maison.",
        },
      ],
      actNow: [
        "Enfoncez un doigt dans chaque pot. Si la terre est mouillée à 2 cm de profondeur, n'arrosez pas cette plante aujourd'hui.",
        "Plantez un carton collant jaune au bord des pots touchés. Il attrape les adultes, y compris des femelles qui allaient pondre.",
        "Posez une tranche de patate crue sur la terre et regardez dessous après trois ou quatre jours. Les larves s'y rassemblent et vous saurez quels pots traiter.",
        "Enlevez les feuilles mortes et les fruits tombés sur le terreau.",
        "Éloignez les plantes touchées de vos semis et de vos plantes saines.",
      ],
      treatment: [
        "Vous pouvez régler ça vous-même. La source est un pot que vous pouvez déplacer, assécher ou rempoter, et la visite d'un exterminateur n'y ajouterait pas grand-chose.",
        {
          steps: [
            "Attendez que les 2 ou 3 premiers centimètres de terre soient secs avant d'arroser. Les œufs et les jeunes larves survivent mal au sec.",
            "Si la plante a soif, arrosez par la soucoupe. Les racines boivent et la surface reste sèche.",
            "Couvrez la terre de 1 à 2,5 cm de sable grossier ou de gravier fin. La femelle cherche des fissures humides pour pondre.",
            "Gardez les cartons jaunes en place et changez-les quand ils sont pleins.",
            "Rempotez si le terreau est vieux, compact et toujours détrempé.",
          ],
        },
        "Continuez pendant trois ou quatre semaines, même si vous voyez moins de moucherons après quelques jours. Les œufs, les larves et les adultes sont présents en même temps, alors les cartons seuls ne suffisent pas.",
        "S'il en reste après un mois de terre sèche, l'insecte est peut-être une autre [petite mouche](guide/small-flies). Envoyez-nous une photo [par WhatsApp](whatsapp) et on vous dira laquelle.",
      ],
      identification: [
        "On dirait un tout petit moustique : corps mince, longues pattes, longues antennes. Sur une photo rapprochée, on voit une nervure en Y sur l'aile. Vous lirez aussi les noms mouche de terreau et sciaride, qui désignent le même insecte.",
        {
          table: {
            caption: 'Quatre bestioles près des plantes',
            head: ['Bestiole', 'Apparence', 'Ce qu\'elle fait', 'Où chercher'],
            rows: [
              ['Mouche de terreau', '3 mm, noire, longues pattes', 'Vole mal, reste près du pot', 'Terre humide'],
              ['[Mouche à fruits](pest/fruit-flies)', '3 mm, brun clair, souvent aux yeux rouges', 'Plane autour des fruits', 'Fruits mûrs, recyclage, compost'],
              ['[Collembole](pest/springtails)', '1 à 2 mm, sans ailes', 'Saute, ne vole pas', 'Terre et soucoupes mouillées'],
              ['[Moustique](pest/mosquitoes)', "Longue trompe à l'avant de la tête", 'La femelle pique', 'Eau dormante, dehors'],
            ],
          },
        },
      ],
      lifecycle: [
        { title: 'Œuf', text: "La femelle en pond jusqu'à 200 dans les fissures de la terre humide. Ils éclosent en trois à six jours." },
        { title: 'Larve', text: 'Pendant une à deux semaines, elle mange des champignons, des algues et des débris de plantes.' },
        { title: 'Pupe', text: 'Elle reste de quatre à cinq jours près de la surface de la terre.' },
        { title: 'Adulte', text: "Il vit environ une semaine. De l'œuf à l'adulte, il faut de trois à quatre semaines à la température d'une maison." },
      ],
      hidingPlaces: [
        "Pots arrosés trop souvent, surtout en hiver",
        "Plantes rentrées du balcon à l'automne",
        'Plante achetée récemment',
        'Semis sous des lampes de croissance',
        'Bac à vers et vermicompost',
        "Drain rempli de débris, plus rarement",
      ],
      health: [
        "La mouche de terreau ne pique pas, et l'adulte ne mange rien. Elle est agaçante quand elle vole près du visage, sans plus.",
        "Méfiez-vous plutôt des recettes maison trouvées en ligne. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html) demande de ne jamais fabriquer ses propres pesticides. Si quelqu'un a avalé ou respiré un produit, appelez le Centre antipoison du Québec au 1 800 463-5060.",
      ],
      prevention: [
        { title: 'Arrosez moins en hiver', text: "Quand les jours raccourcissent, la plante boit moins. Gardez le même rythme qu'en juillet et la terre reste mouillée pendant des jours." },
        { title: 'Isolez les nouvelles plantes', text: "Gardez-les à part quelques semaines, avec un carton jaune dans le pot." },
        { title: 'Vérifiez avant de rentrer les pots', text: "À l'automne, les plantes qui ont passé l'été dehors ramènent souvent des larves. Laissez sécher la terre avant de les placer près des autres." },
        { title: 'Choisissez un pot qui se vide', text: "Un pot troué laisse sortir le surplus d'eau. Videz la soucoupe une fois que la plante a bu." },
      ],
      extraSections: [
        {
          heading: 'Bti et autres produits : ce qui est permis au Canada',
          blocks: [
            "Beaucoup de conseils en ligne viennent des États-Unis et recommandent de mettre dans l'arrosoir des granules de Bti contre les moustiques. Le Bti est une bactérie qui tue certaines larves. On a consulté le [registre des étiquettes de Santé Canada](https://pr-rp.hc-sc.gc.ca/ls-re/index-fra.php) le 24 décembre 2026, et l'usage permis ici est différent.",
            {
              table: {
                caption: 'Quatre produits et leur usage permis',
                head: ['Produit', 'Usage', 'Pour vos plantes?'],
                rows: [
                  ['Bti contre la mouche de terreau', 'Classe commerciale, en serre', 'Non'],
                  ['Bti vendu aux particuliers', "Larves de moustiques, dans l'eau stagnante", 'Non'],
                  ['Piège lumineux à colle', "Classe domestique, à l'intérieur, nomme la mouche de terreau", 'Oui, pour attraper les adultes'],
                  ['Carton collant jaune', 'Piège sans insecticide', 'Oui'],
                ],
              },
            },
            "Notre recherche n'a trouvé aucun insecticide de classe domestique qui nomme la mouche de terreau. Santé Canada demande d'utiliser un pesticide seulement pour l'usage inscrit sur son étiquette. Avant d'acheter, vérifiez qu'elle nomme la mouche de terreau et les plantes d'intérieur, et qu'elle porte un numéro d'homologation.",
          ],
        },
        {
          heading: 'Ce qui ne marche pas',
          blocks: [
            {
              list: [
                "Le piège au vinaigre. Il attire les mouches à fruits et laisse les mouches de terreau indifférentes.",
                "Vaporiser l'air de la pièce. L'Université du Wisconsin juge cette méthode inefficace.",
                "Le savon et l'huile de neem. Ils agissent trop peu longtemps sur les adultes et n'atteignent pas les larves, selon l'Université d'État du Colorado.",
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: "D'où viennent les mouches de terreau?",
          answer: "Le plus souvent d'une plante achetée, d'un sac de terreau ou d'un pot qui a passé l'été dehors. Elles s'installent ensuite dans les plantes que vous arrosez trop.",
        },
        {
          question: 'Est-ce que je dois jeter ma plante?',
          answer: "Rarement. Les larves vivent dans la terre, alors laissez-la sécher, puis rempotez si elle reste détrempée.",
        },
        {
          question: "J'ai tout fait sécher et il y en a encore. Où chercher?",
          answer: "Tendez une étamine sur chaque pot, puis sur le drain. L'[Université du Maryland](https://extension.umd.edu/resource/fungus-gnats) propose ce test : les moucherons s'accumulent sous le tissu à l'endroit d'où ils sortent.",
        },
        {
          question: 'Combien coûte un exterminateur pour des mouches de terreau?',
          answer: "On n'a pas de prix affiché, parce que vous n'avez pas besoin de nous pour ça. Au téléphone, on vous dirait d'acheter des cartons jaunes et de laisser sécher la terre.",
        },
      ],
    },
    en: {
      title: 'Fungus gnats in the house: how to get rid of them',
      description: 'Tiny black flies around your houseplants? Let the soil dry, add yellow sticky cards and allow about a month. You do not need an exterminator for this.',
      heading: 'Fungus gnats in houseplants',
      summary: 'A fungus gnat is a black fly about 3 mm long that hatches in the damp soil of your houseplants. Let the top of each pot dry between waterings and put out yellow sticky cards. Allow three to four weeks. You do not need an exterminator.',
      imageCaption: 'A fungus gnat has long legs and clear, grey-tinted wings.',
      facts: [
        { label: 'Size', value: 'About 3 mm' },
        { label: 'Source', value: 'Damp potting soil' },
        { label: 'Bites', value: 'No' },
        { label: 'Time to clear', value: '3 to 4 weeks' },
      ],
      signs: [
        {
          title: 'Small black flies around the plants',
          text: 'They walk on the soil or fly just above it. Light also draws them to the window, the lamp and your computer screen.',
        },
        {
          title: 'Tiny worms with black heads',
          text: 'The larvae grow to 6 mm and have a white or see-through body. Scratch the damp soil near the surface to find them.',
        },
        {
          title: 'Silvery trails on the soil',
          text: 'The larvae sometimes leave thin, shiny trails, a bit like a slug.',
        },
        {
          title: 'A plant that yellows or wilts',
          text: 'This happens when there are a great many larvae eating the roots. The University of Wisconsin says it is rare in homes.',
        },
      ],
      actNow: [
        'Push a finger into every pot. If the soil is wet 2 cm down, do not water that plant today.',
        'Stand a yellow sticky card at the edge of each affected pot. It catches adults, including females about to lay eggs.',
        'Lay a slice of raw potato on the soil and look under it after three or four days. The larvae gather there, so you will know which pots to treat.',
        'Pick dead leaves and fallen fruit off the soil.',
        'Move the affected plants away from seedlings and healthy plants.',
      ],
      treatment: [
        'You can fix this yourself. The source is a pot you can move, dry out or repot, and a visit from an exterminator would add very little.',
        {
          steps: [
            'Wait until the top 2 or 3 cm of soil is dry before you water. Eggs and young larvae do poorly in dry soil.',
            'If the plant is thirsty, water it from the saucer. The roots drink and the surface stays dry.',
            'Cover the soil with 1 to 2.5 cm of coarse sand or fine gravel. The female looks for damp cracks to lay her eggs in.',
            'Leave the yellow cards in place and change them when they fill up.',
            'Repot if the soil is old, packed down and always soggy.',
          ],
        },
        'Keep going for three or four weeks, even if you see fewer flies after a few days. Eggs, larvae and adults are all present at once, so cards alone will not finish the job.',
        'If you still have them after a month of dry soil, you may have a different [small fly](guide/small-flies). Send us a photo [on WhatsApp](whatsapp) and we will tell you which one.',
      ],
      identification: [
        'It looks like a tiny mosquito, with a thin body, long legs and long antennae. In a close-up photo you can see a Y-shaped vein on the wing. It is also called a dark-winged fungus gnat.',
        {
          table: {
            caption: 'Four small creatures found near plants',
            head: ['Creature', 'Appearance', 'What it does', 'Where to look'],
            rows: [
              ['Fungus gnat', '3 mm, black, long legs', 'Flies weakly, stays near the pot', 'Damp soil'],
              ['[Fruit fly](pest/fruit-flies)', '3 mm, light brown, often with red eyes', 'Hovers around fruit', 'Ripe fruit, recycling, compost'],
              ['[Springtail](pest/springtails)', '1 to 2 mm, no wings', 'Jumps, does not fly', 'Wet soil and saucers'],
              ['[Mosquito](pest/mosquitoes)', 'Long mouthpart at the front of the head', 'The female bites', 'Standing water, outdoors'],
            ],
          },
        },
      ],
      lifecycle: [
        { title: 'Egg', text: 'The female lays up to 200 in cracks in damp soil. They hatch in three to six days.' },
        { title: 'Larva', text: 'For one to two weeks it eats fungi, algae and bits of dead plant.' },
        { title: 'Pupa', text: 'It stays near the soil surface for four to five days.' },
        { title: 'Adult', text: 'It lives for about a week. Egg to adult takes three to four weeks at household temperature.' },
      ],
      hidingPlaces: [
        'Pots watered too often, mostly in winter',
        'Plants brought in from the balcony in fall',
        'A plant you bought recently',
        'Seedlings under grow lights',
        'Worm bins and vermicompost',
        'A drain full of debris, less often',
      ],
      health: [
        'Fungus gnats do not bite, and the adults do not eat. They are annoying when they fly near your face, and that is about all.',
        'Be more careful with home recipes found online. [Health Canada](https://www.canada.ca/en/health-canada/services/about-pesticides/use-pesticides-safely.html) asks people never to make their own pesticides. If someone has swallowed or breathed in a product, call the Quebec Poison Control Centre at 1 800 463-5060.',
      ],
      prevention: [
        { title: 'Water less in winter', text: 'Plants drink less when the days get short. Keep up your July routine and the soil stays wet for days.' },
        { title: 'Keep new plants apart', text: 'Give them a few weeks on their own, with a yellow card in the pot.' },
        { title: 'Check pots before bringing them in', text: 'Plants that spent the summer outside often carry larvae indoors in fall. Let the soil dry before you put them near the others.' },
        { title: 'Pick a pot that drains', text: 'A pot with holes lets extra water out. Empty the saucer once the plant has had its drink.' },
      ],
      extraSections: [
        {
          heading: 'Bti and other products: what Canada allows',
          blocks: [
            'A lot of online advice comes from the United States and tells you to put Bti mosquito granules in the watering can. Bti is a bacterium that kills certain larvae. We looked at the [Health Canada label registry](https://pr-rp.hc-sc.gc.ca/ls-re/index-eng.php) on December 24, 2026, and the permitted use here is different.',
            {
              table: {
                caption: 'Four products and their permitted use',
                head: ['Product', 'Use', 'For your houseplants?'],
                rows: [
                  ['Bti for fungus gnats', 'Commercial class, in greenhouses', 'No'],
                  ['Bti sold to homeowners', 'Mosquito larvae, in standing water', 'No'],
                  ['Light trap with glue', 'Domestic class, indoors, names fungus gnats', 'Yes, to catch adults'],
                  ['Yellow sticky card', 'Trap with no insecticide', 'Yes'],
                ],
              },
            },
            'Our search found no domestic class insecticide that names fungus gnats. Health Canada asks people to use a pesticide only for the purpose on its label. Before you buy one, check that the label names fungus gnats and indoor plants, and that it carries a registration number.',
          ],
        },
        {
          heading: 'What does not work',
          blocks: [
            {
              list: [
                'A vinegar trap. It draws fruit flies, and fungus gnats ignore it.',
                'Spraying the air in the room. The University of Wisconsin calls this ineffective.',
                'Soap and neem oil. They do not act on adults for long enough and do not reach the larvae, according to Colorado State University.',
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: 'Where do fungus gnats come from?',
          answer: 'Usually from a plant you bought, a bag of potting soil or a pot that spent the summer outside. They then settle in the plants you overwater.',
        },
        {
          question: 'Do I have to throw my plant out?',
          answer: 'Rarely. The larvae live in the soil, so let it dry, then repot if it stays soggy.',
        },
        {
          question: 'I dried everything out and still have them. Where do I look?',
          answer: 'Stretch cheesecloth over each pot, then over the drain. The [University of Maryland](https://extension.umd.edu/resource/fungus-gnats) suggests this test, because the flies collect under the cloth wherever they are coming from.',
        },
        {
          question: 'How much does an exterminator cost for fungus gnats?',
          answer: 'We have no posted price, because you do not need us for this. On the phone we would tell you to buy yellow cards and let the soil dry.',
        },
      ],
    },
  },
};

export default fungusGnats;
