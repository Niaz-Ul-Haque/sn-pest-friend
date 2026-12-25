import type { Area } from '../types';

const outremont: Area = {
  updated: '2026-12-25',
  pests: ['mice', 'rats', 'cockroaches', 'carpenter-ants', 'wasps', 'ants'],
  nearby: ['plateau', 'cdn-ndg', 'saint-laurent'],
  sources: [
    { label: "Ville de Montréal, évaluation du patrimoine urbain d'Outremont", url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/17_evaluation_patrimoine_out.pdf' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de Mont-Royal', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/16_evaluation_patrimoine_mtr.pdf' },
    { label: 'Ville de Montréal, demander une inspection dans un logement (Outremont)', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement?arrondissement=OUT' },
    { label: 'Ville de Montréal, modalités de la collecte des résidus alimentaires', url: 'https://montreal.ca/demarches/connaitre-les-modalites-de-la-collecte-des-residus-alimentaires' },
    { label: 'Ville de Mont-Royal, pesticides', url: 'https://www.ville.mont-royal.qc.ca/fr/services/environnement/pesticides' },
    { label: "Ville de Mont-Royal, règlement 1480 sur la vente et l'utilisation des pesticides", url: 'https://www.ville.mont-royal.qc.ca/storage/app/media/ma-ville/vie-democratique/reglements-municipaux/2026/1480%20-%20Pesticides%20-%20EN%20VIGUEUR.pdf' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Outremont et Ville de Mont-Royal',
      description: 'Outremont suit les règles de Montréal et la Ville de Mont-Royal a les siennes, surtout pour les pesticides. On va des deux côtés. 514 582-4400.',
      heading: 'Exterminateur à Outremont et à Mont-Royal',
      summary: "Outremont est un arrondissement de Montréal, tandis que Mont-Royal (VMR) est une ville à part, avec son propre règlement sur les pesticides. On fait les deux à partir de LaSalle, à 14 ou 15 km. Au 514 582-4400, dites-nous de quel côté vous habitez, parce que les démarches changent.",
      facts: [
        { label: 'Distance', value: 'Environ 15 km de LaSalle au métro Outremont' },
        { label: 'Bâtiments typiques', value: 'Triplex, immeubles des années 1920, maisons jumelées' },
        { label: 'Avis au propriétaire', value: 'À Outremont, lettre recommandée et 10 jours ouvrables' },
        { label: 'Numéro de la ville', value: 'Outremont, 311. Mont-Royal, 514 734-2900' },
      ],
      sections: [
        {
          heading: "Outremont : les immeubles de l'avenue Bernard",
          blocks: [
            "Entre Hutchison et McEachran, les trois quarts des bâtiments de l'avenue Bernard datent des années 1920. Ce sont surtout des immeubles d'appartements de trois ou quatre étages, avec des commerces au demi-sous-sol et au rez-de-chaussée. Pour les [souris](pest/mice), on commence par les ouvertures du demi-sous-sol. Si vous habitez au-dessus d'un commerce, dites-le en appelant, parce qu'il faudra peut-être inspecter le local aussi.",
            "Pour une [coquerelle](pest/cockroaches), écrivez au propriétaire le jour même. On voudra voir les logements qui touchent au vôtre et l'endroit où l'immeuble garde ses poubelles. Si vous tenez un café ou un restaurant sur Bernard, Laurier ou Van Horne, nos tarifs sont sur la page [pour les commerces](commercial).",
          ],
        },
        {
          heading: 'Outremont : le bac brun passe par la ruelle',
          blocks: [
            "À Outremont, le bac brun se place dans la ruelle, les roues vers le bâtiment, avant 8 h le jour de la collecte. Sans ruelle, il va devant. Dans l'ancien quartier ouvrier, autour de Van Horne, tous les îlots de triplex ont une ruelle.",
            "Une fois par mois, vérifiez le vôtre. Un rebord grignoté ou un couvercle qui ne ferme plus, et un [rat](pest/rats) peut y manger chaque nuit. Mettez les restes dans un sac de papier et rincez le fond. S'il y a déjà des asticots, suivez le guide sur les [vers blancs dans le bac brun](guide/compost-bin-maggots).",
            "Un rat dans la ruelle se signale au 311. S'il est dans la maison, [la Ville](https://montreal.ca/sujets/rats-et-rongeurs) laisse au propriétaire le soin d'engager un exterminateur et de faire réparer l'ouverture.",
            "Pour appliquer un pesticide dehors à Outremont, l'exterminateur doit avoir un permis annuel de la Ville de Montréal. Avant de réserver, demandez à l'entreprise si elle l'a, la nôtre comprise. Le guide pour [choisir un exterminateur](guide/choose-exterminator) montre où le vérifier.",
          ],
        },
        {
          heading: 'Mont-Royal : ce que le règlement 1480 change dans votre cour',
          blocks: [
            "Ce règlement, en vigueur depuis le 1er juin 2026, interdit les pesticides à l'extérieur des bâtiments, sauf dans certains cas. Les rats, les souris, les nids de [guêpes](pest/wasps) et les fourmis charpentières font partie des exceptions. La Ville exige tout de même un permis pour appliquer un produit chimique dehors. Un particulier qui enfreint le règlement risque une amende de 500 $ à 1 000 $ la première fois.",
            "Le règlement bannit aussi six ingrédients de poison à rats, même à l'intérieur, dont le brodifacoum et la bromadiolone. Lisez l'étiquette avant de ressortir un vieil appât du cabanon. Quant aux exterminateurs, il leur faut un permis de Mont-Royal, valide pour une année civile, avant d'utiliser un pesticide. Au moment de réserver, demandez à l'entreprise, la nôtre comprise, si elle a celui de l'année en cours. La Ville peut le confirmer au 514 734-2900.",
            "Quelques [fourmis](pest/ants) près de la terrasse, c'est normal, selon la Ville. Elle suggère des pièges au borax à 5 % près des points d'entrée. Achetez-les tout faits; le guide sur le [borax contre les fourmis](guide/borax-for-ants) dit pourquoi.",
          ],
        },
        {
          heading: 'Mont-Royal : vérandas fermées et garages détachés',
          blocks: [
            "Sur Balfour et Dunrae, plusieurs vérandas ont été aménagées pour servir l'hiver. Regardez l'endroit où la véranda rejoint la maison. Si l'eau s'y infiltre, le bois reste humide, et c'est ce que cherchent les [fourmis charpentières](pest/carpenter-ants).",
            "Du côté de Walpole, les garages sont souvent au fond du terrain. Une souris peut y passer l'automne avant d'essayer la maison. La Ville rappelle que les [mangeoires d'oiseaux](https://www.ville.mont-royal.qc.ca/fr/services/residents/services-animaux) attirent parfois les petits rongeurs, alors gardez les graines dans un contenant de métal fermé. Les [bacs](https://www.ville.mont-royal.qc.ca/fr/services/environnement/collecte-de-matieres-residuelles) peuvent sortir après 19 h la veille, mais la Ville conseille d'attendre au matin, avant 7 h, pour ne pas attirer les animaux.",
          ],
        },
      ],
      faqs: [
        {
          question: "Mon locataire d'Outremont ne prépare pas le logement. Que puis-je faire?",
          answer: "Envoyez-lui un avis écrit qui lui donne 10 jours ouvrables, par la poste, et gardez le reçu de Postes Canada. Si rien ne bouge, appelez le 311 en gardant ces deux documents sous la main. La Ville regarde alors si elle peut intervenir. Sa [page sur les inspections](https://montreal.ca/demander-une-inspection-dans-un-logement?arrondissement=OUT) mentionne ce cas précis.",
        },
        {
          question: 'Je loue à Mont-Royal et il y a des coquerelles. Est-ce que le 311 peut aider?',
          answer: "Non, le 311 est un service de Montréal. Avisez votre propriétaire par écrit et gardez une preuve d'envoi. Appelez ensuite l'hôtel de ville de Mont-Royal au 514 734-2900 : son [règlement 1467](https://www.ville.mont-royal.qc.ca/fr/ma-ville/vie-democratique/reglements-municipaux) exige que les fondations et le toit empêchent la vermine et les insectes d'entrer. Si le propriétaire refuse de traiter, le recours est au Tribunal administratif du logement.",
        },
        {
          question: 'Ma pelouse de Mont-Royal est retournée par plaques. Est-ce un insecte?',
          answer: "Peut-être deux problèmes en un. Les mouffettes et les ratons laveurs creusent le gazon pour manger des vers blancs. La Ville nomme le scarabée japonais et le hanneton européen, et conseille de tondre à 8 cm et de ne pas éclairer la cour la nuit en été. Le guide sur le [scarabée japonais](guide/japanese-beetles) montre comment vérifier. On ne s'occupe pas des animaux sauvages.",
        },
      ],
    },
    en: {
      title: 'Exterminator in Outremont and Town of Mount Royal',
      description: 'Outremont follows Montreal rules. The Town of Mount Royal (TMR) has its own, especially for pesticides. We work in both. Call 514 582-4400.',
      heading: 'Exterminator in Outremont and the Town of Mount Royal',
      summary: 'Outremont is a borough of Montreal, while the Town of Mount Royal (TMR) is a separate city with its own pesticide by-law. We cover both from LaSalle, 14 or 15 km away. When you call 514 582-4400, tell us which one you live in, because the steps are different.',
      facts: [
        { label: 'Distance', value: 'About 15 km from LaSalle to Outremont metro' },
        { label: 'Typical buildings', value: 'Triplexes, 1920s apartment blocks, semi-detached homes' },
        { label: 'Notice to landlord', value: 'In Outremont, registered letter and 10 working days' },
        { label: 'City phone number', value: 'Outremont, 311. TMR, 514 734-2900' },
      ],
      sections: [
        {
          heading: 'Outremont: the apartment blocks on Bernard',
          blocks: [
            'Between Hutchison and McEachran, three out of four buildings on avenue Bernard went up in the 1920s. Most are apartment blocks of three or four storeys, with shops in the semi-basement and on the ground floor. For [mice](pest/mice), we start with the openings at semi-basement level. If you live above a shop, tell us when you call, because we may need to inspect the shop as well.',
            'If you see a [cockroach](pest/cockroaches), write to your landlord the same day. We will want to see the apartments that touch yours and the spot where the building keeps its garbage. If you run a café or restaurant on Bernard, Laurier or Van Horne, our rates are on the [commercial](commercial) page.',
          ],
        },
        {
          heading: 'Outremont: the brown bin goes in the lane',
          blocks: [
            "In Outremont, the brown bin goes in the lane, wheels toward the building, before 8 a.m. on collection day. If you have no lane, put it out front. In the old workers' district around Van Horne, all the triplex blocks have one.",
            'Check your bin once a month. If the rim is chewed or the lid no longer closes, a [rat](pest/rats) can eat there every night. Put scraps in a paper bag and rinse out the bottom. If you already have maggots, see our guide to [maggots in the compost bin](guide/compost-bin-maggots).',
            'Report a rat in the lane to 311. If it is inside the house, [the city](https://montreal.ca/en/topics/rodent-control) leaves it to the owner to hire an exterminator and get the opening repaired.',
            'To use a pesticide outdoors in Outremont, an exterminator needs a yearly permit from the City of Montreal. Before you book, ask the company whether it has one, ours included. Our guide to [choosing an exterminator](guide/choose-exterminator) shows where to look it up.',
          ],
        },
        {
          heading: 'TMR: what by-law 1480 means for your yard',
          blocks: [
            'This by-law, in force since June 1, 2026, bans pesticides outside buildings, except in certain cases. Rats, mice, [wasp](pest/wasps) nests and carpenter ants are among the exceptions. The town still requires a permit to apply a chemical product outdoors. An individual who breaks the by-law can be fined $500 to $1,000 the first time.',
            'The by-law also bans six rat poison ingredients, indoors too, including brodifacoum and bromadiolone. Read the label before you dig an old bait out of the shed. Exterminators need a permit from the town, good for one calendar year, before they use a pesticide. When you book, ask the company, ours included, whether it has the permit for the current year. The town can confirm it at 514 734-2900.',
            'A few [ants](pest/ants) around the patio are normal, the town says. It suggests 5% borax traps near the places where they come in. Buy them ready-made. Our guide to [borax for ants](guide/borax-for-ants) says why.',
          ],
        },
        {
          heading: 'TMR: closed-in verandas and detached garages',
          blocks: [
            'On Balfour and Dunrae, several verandas have been converted for winter use. Look at the spot where the veranda meets the house. If water gets in there, the wood stays damp, and damp wood is what [carpenter ants](pest/carpenter-ants) look for.',
            'Around Walpole, garages are often at the back of the lot. A mouse can spend the fall in one before it tries the house. The town points out that [bird feeders](https://www.ville.mont-royal.qc.ca/en/services/residents/pets-wild-animals) sometimes attract small rodents, so keep the seed in a closed metal container. [Bins](https://www.ville.mont-royal.qc.ca/en/services/environment/residual-materials-collection-1) can go out after 7 p.m. the evening before, but to keep animals away the town suggests waiting until morning, before 7 a.m.',
          ],
        },
      ],
      faqs: [
        {
          question: 'My Outremont tenant will not prepare the apartment. What can I do?',
          answer: 'Mail a written notice that gives the tenant 10 working days, and keep the Canada Post receipt. If nothing changes, call 311 with both documents in hand. The city then looks at whether it can step in. Its [inspection page](https://montreal.ca/en/request-dwelling-inspection) covers tenants who do not get ready for an extermination.',
        },
        {
          question: 'I rent in TMR and there are cockroaches. Can 311 help?',
          answer: 'No, 311 is a City of Montreal service. Notify your landlord in writing and keep proof that you sent it. Then call the TMR town hall at 514 734-2900. Its [by-law 1467](https://www.ville.mont-royal.qc.ca/en/my-town/democratic-life/municipal-by-laws) requires foundations and roofs that keep out vermin and insects. If your landlord refuses to treat, the place to go is the rental board (TAL).',
        },
        {
          question: 'Patches of my lawn in TMR are being torn up. Is it an insect?',
          answer: 'You may have two problems at once. Skunks and raccoons dig up grass to eat white grubs. The town names the Japanese beetle and the European chafer, and suggests mowing at 8 cm and keeping yard lights off on summer nights. Our [Japanese beetle guide](guide/japanese-beetles) shows how to check. We do not handle wildlife.',
        },
      ],
    },
  },
};

export default outremont;
