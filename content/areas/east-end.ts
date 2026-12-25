import type { Area } from '../types';

const eastEnd: Area = {
  updated: '2026-12-25',
  pests: ['wasps', 'mice', 'field-mice', 'ticks', 'carpenter-ants', 'rats'],
  nearby: ['montreal-nord', 'anjou'],
  sources: [
    { label: 'Ville de Montréal, profil sociodémographique 2016 de Rivière-des-Prairies et Pointe-aux-Trembles', url: 'https://ville.montreal.qc.ca/pls/portal/url/item/5383CF28F327F0F6E0530A930132F0F6' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de Rivière-des-Prairies et Pointe-aux-Trembles', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/20_evaluation_patrimoine_rdp.pdf' },
    { label: 'Ville de Montréal, parc-nature de la Pointe-aux-Prairies', url: 'https://montreal.ca/lieux/parc-nature-de-la-pointe-aux-prairies' },
    { label: 'Ville de Montréal, contrôle des populations des cerfs de Virginie', url: 'https://montreal.ca/articles/controle-des-populations-des-cerfs-de-virginie-68175' },
    { label: "Ville de Montréal, les collectes dans l'arrondissement", url: 'https://montreal.ca/articles/pour-sy-retrouver-avec-les-collectes-rdp-pat-5839' },
    { label: 'Ville de Montréal, réaménagement de la rue Notre-Dame Est', url: 'https://montreal.ca/articles/reamenagement-de-la-rue-notre-dame-est-dans-le-vieux-pointe-aux-trembles-71766' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Rivière-des-Prairies et Pointe-aux-Trembles',
      description: "Guêpes dans le soffite d'un jumelé, mulots près du parc-nature, fourmis dans un ancien chalet : on va à RDP et à PAT 7 jours sur 7. 514 582-4400.",
      heading: 'Exterminateur à Rivière-des-Prairies et à Pointe-aux-Trembles',
      summary: "En 2016, la moitié des logements de l'arrondissement étaient des maisons. On commence donc dehors, par la fondation, les soffites et le cabanon. Appelez-nous au 514 582-4400. On part de LaSalle, à environ 27 km du Vieux-Pointe-aux-Trembles et 33 km de la bibliothèque de Rivière-des-Prairies.",
      facts: [
        { label: 'Distance', value: 'Environ 27 km de LaSalle à PAT, 33 km à RDP' },
        { label: 'Bâtiments typiques', value: 'Maisons détachées, jumelées et en rangée, petits immeubles' },
        { label: 'Avis au propriétaire', value: 'Par écrit : texto, courriel, poste ou main propre' },
        { label: 'Ordures', value: 'Bac noir fermé recommandé, à acheter vous-même' },
      ],
      sections: [
        {
          heading: 'Jumelés et maisons en rangée : le nid est peut-être à côté',
          blocks: [
            'Au recensement de 2016, 24 % des logements étaient des maisons jumelées ou en rangée, et 31 % de tous les logements dataient de 1981 à 1990. Après 35 à 45 ans, le scellant autour des tuyaux et des fenêtres peut avoir séché et fendu.',
            "D'une maison à l'autre, le soffite peut être continu. Des [guêpes](pest/wasps) qui entrent au-dessus de votre porte ont donc peut-être leur nid du côté du voisin. Regardez de loin, en plein jour, et notez l'endroit exact où elles disparaissent. Laissez le trou ouvert, sinon elles risquent de sortir par l'intérieur. Le traitement d'un nid se fait à partir de 150 $.",
            "Contre les [souris](pest/mice), faites le tour des deux maisons avec le voisin. Vérifiez la ligne où les fondations se touchent, l'entrée du gaz et les tuyaux du climatiseur. Si un seul de vous deux bouche ses trous, la souris peut passer par l'autre côté.",
          ],
        },
        {
          heading: 'Tiques et mulots autour du parc-nature',
          blocks: [
            "Le parc-nature de la Pointe-aux-Prairies couvre 261 hectares. La Ville y a réduit le nombre de cerfs en 2026, et elle écrit que leur surabondance aide la [tique](pest/ticks) à se propager. Après une marche ou une journée à désherber près du boisé, examinez vos jambes, l'arrière de vos genoux et le chien. Si vous trouvez une tique sur vous, enlevez-la avec une pince fine et appelez le 811. Les étapes sont dans [ce guide](guide/remove-tick).",
            "À l'automne, le [mulot](pest/field-mice) quitte les hautes herbes et cherche un abri pour l'hiver. Le cabanon peut faire l'affaire, et la maison aussi. Coupez l'herbe au ras de la fondation, mettez les graines d'oiseaux dans un contenant de métal et éloignez le bois de chauffage du mur.",
          ],
        },
        {
          heading: "Les anciens chalets au bord de l'eau",
          blocks: [
            "Autour de la 64e Avenue, entre la rue Notre-Dame Est et le fleuve, une étude de la Ville décrivait surtout, en 2004, des habitations de villégiature. Elle en mentionne aussi sur la 69e Avenue, dans le vieux village de Rivière-des-Prairies. Une maison bâtie pour l'été peut avoir un vide sanitaire très bas et des poutres proches de la terre. Si ce bois reste humide, il convient aux [fourmis charpentières](pest/carpenter-ants).",
            "Passez une lampe de poche sous la maison. Cherchez de la sciure en petits tas, et piquez les poutres avec un tournevis : la pointe ne devrait pas s'enfoncer. En avril 2026, l'eau a gagné les parcs du Bout-de-l'Île et Pierre-Payet, sans toucher de maison, selon la [Ville](https://montreal.ca/articles/crue-printaniere-2023-riviere-des-prairies-pointe-aux-trembles-4848). Après une crue, laissez sécher le dessous de la maison avant de refermer la trappe.",
          ],
        },
        {
          heading: 'Un bac noir plutôt que des sacs',
          blocks: [
            "Pour les ordures, la [Ville recommande](https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-ordures-menageres) ici un bac roulant noir et fermé, « pour une meilleure cohabitation avec les animaux sauvages ». Les sacs de plastique sont permis mais déconseillés. L'arrondissement ne fournit pas ce bac. Achetez-en un de 240 ou de 360 litres, avec la prise européenne que demande la Ville.",
            "Un sac ouvert par un raton laveur peut ensuite nourrir un [rat](pest/rats). La Ville permet de sortir les ordures la veille après 19 h ou le jour même avant 7 h. Si vous n'avez que des sacs, choisissez le matin.",
            "On ne capture pas les ratons laveurs, mais le guide sur [les ratons à Montréal](guide/raccoons) dit quoi faire et qui appeler. Pour les rats, on pose des trappes et des stations d'appât verrouillées, et on bouche les entrées de la maison.",
          ],
        },
      ],
      faqs: [
        {
          question: "Ils ont creusé pour l'égout devant chez moi, rue Notre-Dame Est. Quoi vérifier au sous-sol?",
          answer: "Regardez le drain de plancher, la toilette qui ne sert plus et le mur d'où sort le tuyau d'égout. D'après la [Ville](https://montreal.ca/sujets/rats-et-rongeurs), des rats peuvent sortir pendant une excavation et entrer par une fissure de plus de 15 mm. Photographiez le mur pour pouvoir comparer dans un mois. Le [chantier](https://montreal.ca/articles/reamenagement-de-la-rue-notre-dame-est-dans-le-vieux-pointe-aux-trembles-71766) va de la 1re à la 13e Avenue, avec un bout de la 7e et de la 9e. En août 2026, la Ville voulait finir avant la fin de l'année, avec des ajustements possibles en 2027. Pour un rat vu dans la rue, appelez le 311.",
        },
        {
          question: "Comment savoir si c'est un mulot ou une souris?",
          answer: "Regardez le ventre. Il est blanc chez le mulot, comme les pattes, et plutôt gris ou beige chez la souris commune. Les trappes sont les mêmes. Avant de ramasser les crottes, aérez la pièce 30 minutes et mouillez-les avec un désinfectant, sans balai ni aspirateur : le mulot peut porter l'[hantavirus](guide/hantavirus), qui est rare au Québec.",
        },
        {
          question: "Des guêpes sortent d'un trou dans mon gazon. Est-ce que je peux tondre?",
          answer: "Pas de ce côté-là. Le bruit de la tondeuse suffit parfois à les faire attaquer. Gardez les enfants et le chien loin du trou, et ne versez rien dedans. Si le nid est près de la porte ou du patio, appelez-nous. S'il est au fond du terrain, le guide sur les [nids dans le sol](guide/ground-wasp-nest) explique quand on peut attendre l'hiver.",
        },
      ],
    },
    en: {
      title: 'Exterminator, Rivière-des-Prairies and Pointe-aux-Trembles',
      description: 'Wasps in the soffit of a semi, field mice near the nature park, ants in an old summer house: we come to RDP and PAT seven days a week. 514 582-4400.',
      heading: 'Exterminator in Rivière-des-Prairies and Pointe-aux-Trembles',
      summary: 'In 2016, half the homes in this borough were houses, so we start outside, with the foundation, the soffits and the shed. Call us at 514 582-4400. We drive from LaSalle, about 27 km from old Pointe-aux-Trembles and 33 km from the Rivière-des-Prairies library.',
      facts: [
        { label: 'Distance', value: 'About 27 km from LaSalle to PAT, 33 km to RDP' },
        { label: 'Typical buildings', value: 'Detached, semi-detached and row houses, low-rises' },
        { label: 'Notice to landlord', value: 'In writing: text, email, mail or by hand' },
        { label: 'Garbage', value: 'Closed black bin recommended, buy your own' },
      ],
      sections: [
        {
          heading: 'Semis and row houses: the nest may be next door',
          blocks: [
            'In the 2016 census, 24% of homes here were semi-detached or row houses, and 31% of all homes dated from 1981 to 1990. After 35 to 45 years, the caulking around pipes and windows may have dried out and cracked.',
            "The soffit can run without a break from one house to the next. [Wasps](pest/wasps) going in above your door may have their nest on the neighbour's side. Watch from a distance in daylight and note the exact spot where they disappear. Leave the hole open, or they may come out inside. Treating a nest starts at $150.",
            'For [mice](pest/mice), walk around both houses with your neighbour. Check the line where the foundations meet, the gas entry and the air conditioner pipes. If only one of you seals the holes, the mouse can use the other side.',
          ],
        },
        {
          heading: 'Ticks and field mice around the nature park',
          blocks: [
            'Pointe-aux-Prairies nature park covers 261 hectares. The city reduced its deer herd in 2026, and says that too many deer help [ticks](pest/ticks) spread. After a walk, or a day of weeding near the woods, check your legs, the backs of your knees and the dog. If you find a tick on yourself, pull it off with fine tweezers and call 811. The steps are in [this guide](guide/remove-tick).',
            'In fall, [field mice](pest/field-mice) leave the tall grass and look for shelter for the winter. A shed will do, and so will a house. Cut the grass short along the foundation, keep birdseed in a metal container and move the firewood away from the wall.',
          ],
        },
        {
          heading: 'Old summer houses by the water',
          blocks: [
            'Around 64e Avenue, between rue Notre-Dame Est and the river, a 2004 city study described mostly summer homes. It also mentions some on 69e Avenue, in the old village of Rivière-des-Prairies. A house built for summer can have a very low crawl space, with beams close to the soil. If that wood stays damp, it suits [carpenter ants](pest/carpenter-ants).',
            "Shine a flashlight under the house. Look for small piles of sawdust, and push a screwdriver into the beams: the tip should not sink in. In April 2026, water reached the Bout-de-l'Île and Pierre-Payet parks, though no houses were affected, according to the [city](https://montreal.ca/articles/crue-printaniere-2023-riviere-des-prairies-pointe-aux-trembles-4848) (in French). After high water, let the underside of the house dry before you close the hatch.",
          ],
        },
        {
          heading: 'Use a black bin if you can',
          blocks: [
            'For garbage, the [city recommends](https://montreal.ca/en/how-to/get-details-about-household-waste-collections) a closed black wheeled bin in this borough, so that people and wild animals get along better. Plastic bags are allowed but discouraged. The borough does not supply the bin. Buy one that holds 240 or 360 litres and has the European grip the city asks for.',
            'A bag torn open by a raccoon can feed a [rat](pest/rats) afterward. The city lets you put garbage out after 7 p.m. the night before, or before 7 a.m. on the day. If bags are all you have, pick the morning.',
            'We do not trap raccoons, but our guide to [raccoons in Montreal](guide/raccoons) covers what to do and who to call. For rats, we set traps and locked bait stations and seal the ways into the house.',
          ],
        },
      ],
      faqs: [
        {
          question: 'They dug up the sewer in front of my house on Notre-Dame East. What should I check in the basement?',
          answer: 'Look at the floor drain, any toilet nobody uses and the wall where the sewer pipe goes out. According to the [city](https://montreal.ca/en/topics/rodent-control), rats can surface during excavation and get in through a crack wider than 15 mm. Photograph the wall so you can compare it in a month. The [worksite](https://montreal.ca/articles/reamenagement-de-la-rue-notre-dame-est-dans-le-vieux-pointe-aux-trembles-71766) (page in French) runs from 1re to 13e Avenue, with a stretch of 7e and 9e. In August 2026, the city was aiming to finish by the end of the year, with possible adjustments in 2027. For a rat in the street, call 311.',
        },
        {
          question: 'How can I tell a field mouse from a house mouse?',
          answer: 'Look at the belly. A field mouse has a white one, and white feet. A house mouse is more grey or beige underneath. The traps are the same. Before you pick up droppings, air out the room for 30 minutes and wet them with disinfectant. Do not sweep or vacuum. Field mice can carry [hantavirus](guide/hantavirus), which is rare in Quebec.',
        },
        {
          question: 'Wasps are coming out of a hole in my lawn. Can I mow?',
          answer: 'Not on that side. The noise of the mower is sometimes enough to make them attack. Keep children and the dog away from the hole, and do not pour anything into it. If the nest is near a door or the patio, call us. If it is at the far end of the yard, our guide to [ground nests](guide/ground-wasp-nest) explains when you can wait for winter.',
        },
      ],
    },
  },
};

export default eastEnd;
