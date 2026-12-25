import type { Area } from '../types';

const plateau: Area = {
  updated: '2026-12-25',
  pests: ['mice', 'carpenter-ants', 'cockroaches', 'bed-bugs', 'wasps'],
  nearby: ['downtown', 'rosemont', 'outremont'],
  sources: [
    { label: 'Arrondissement du Plateau-Mont-Royal, fiche patrimoine : balcons et escaliers', url: 'https://portail-m4s.s3.montreal.ca/pdf/pmr_fiche_patrimoine_balcons_escaliers.pdf' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain du Plateau-Mont-Royal', url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/11_evaluation_patrimoine_plateau.pdf' },
    { label: 'Ville de Montréal, profil sociodémographique 2016 du Plateau-Mont-Royal', url: 'https://ville.montreal.qc.ca/pls/portal/url/ITEM/53839834697770EEE0530A93013270EE' },
    { label: "Ville de Montréal, réaménagement de l'avenue Laurier Est", url: 'https://montreal.ca/articles/reconstruction-et-reamenagement-de-lavenue-laurier-est-118140' },
    { label: 'Ville de Montréal, déclarer une extermination de punaises de lit', url: 'https://montreal.ca/demarches/declarer-une-intervention-dextermination-de-punaises-de-lit' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Plateau-Mont-Royal : triplex et balcons',
      description: 'Souris dans une rangée de triplex, fourmis charpentières dans un balcon de bois, guêpes près d\'une terrasse : quoi faire sur le Plateau. 514 582-4400.',
      heading: 'Exterminateur sur le Plateau-Mont-Royal',
      summary: "La souris que vous entendez est peut-être entrée deux portes plus loin. Dans une rangée de triplex, on inspecte le sous-sol, les cuisines et les murs communs avant de poser des pièges. L'inspection est gratuite, et on part de LaSalle, à environ 14 km du métro Mont-Royal.",
      facts: [
        { label: 'Distance', value: 'Environ 14 km de LaSalle au métro Mont-Royal' },
        { label: 'Bâtiments typiques', value: 'Triplex en rangée et immeubles de moins de cinq étages' },
        { label: 'Avis au propriétaire', value: "Par la poste, en recommandé, avec 10 jours ouvrables" },
        { label: 'Avant de refaire un balcon', value: "Vérifiez les règles de l'arrondissement" },
      ],
      sections: [
        {
          heading: 'Le plancher du balcon et les fourmis charpentières',
          blocks: [
            "Les balcons d'origine du Plateau ont souvent un plancher de planches bouvetées, emboîtées les unes dans les autres. Quand la peinture lève, l'eau reste dans les joints et le bois pourrit. Des [fourmis charpentières](pest/carpenter-ants) peuvent y nicher, à quelques centimètres du mur de votre chambre.",
            "Enfoncez un tournevis dans la planche la plus foncée. Si elle cède, prenez une photo avant d'y toucher et appelez-nous. On cherche le nid et on le traite. La réparation vient après.",
            "Pour les travaux, la fiche patrimoine de l'arrondissement demande de réparer l'élément d'origine, ou de le refaire à l'identique s'il est irrécupérable. Elle permet toutefois un plancher en fibre de verre ou en plastique bouveté, deux matériaux qui ne pourrissent pas. Confirmez avec le comptoir des permis avant d'acheter.",
          ],
        },
        {
          heading: 'Souris dans une rangée de triplex',
          blocks: [
            "Plus de la moitié des logements du Plateau (57 % en 2016) ont été bâtis avant 1961, et le triplex collé à ses voisins est le modèle dominant dans plusieurs secteurs. Il n'y a donc que deux murs extérieurs, la façade et l'arrière. Les [souris](pest/mice) entrent par là ou arrivent de l'immeuble d'à côté.",
            "Demandez aux voisins de gauche et de droite s'ils ont trouvé des crottes. Leur réponse nous dit par quel mur commencer. Il vaut mieux boucher les trous à tous les étages en même temps. Si on ferme seulement votre cuisine, elles vont dans la suivante.",
          ],
        },
        {
          heading: 'Exterminateur dans le Mile End',
          blocks: [
            "On se déplace dans le Mile End, qui fait partie du Plateau. Entre Jeanne-Mance et Clark, de Fairmount à Van Horne, l'évaluation du patrimoine de la Ville (2005) décrit surtout des duplex de brique de trois étages bâtis au début du 20e siècle. À l'est du boulevard Saint-Laurent, autour de l'ancien village, des immeubles d'appartements des années 1960 et 1970 côtoient les plex.",
            "Dans un plex, demandez aux voisins des deux côtés s'ils ont vu la même chose que vous. Dans un immeuble d'appartements, demandez aussi à ceux d'en haut et d'en bas. Dites-nous leur réponse et votre étage au téléphone, ou envoyez une photo [par WhatsApp](whatsapp).",
          ],
        },
        {
          heading: 'Les maisons divisées de Milton-Parc',
          blocks: [
            "Sur Hutchison, Jeanne-Mance ou Sainte-Famille, la Ville a recensé des maisons de 1875 à 1900 divisées plus tard en deux logements ou plus. Il a fallu y passer des tuyaux pour de nouvelles cuisines. Les coquerelles circulent autour de ces tuyaux, et on place le gel-appât des deux côtés du mur.",
            "Ça demande l'accord de tout le monde. Si un locataire refuse d'ouvrir, le Tribunal administratif du logement peut lui ordonner de donner accès. Avant tout, avisez votre propriétaire par lettre recommandée, comme le demande la [page de la Ville](https://montreal.ca/demander-une-inspection-dans-un-logement) pour le Plateau. Pour la facture, lisez [qui doit payer l'exterminateur](guide/who-pays-exterminator).",
          ],
        },
        {
          heading: 'Préparer son sous-sol avant le chantier de Laurier Est',
          blocks: [
            "La Ville remplacera l'aqueduc et l'égout sous Laurier Est à partir du printemps 2027, de Saint-Hubert à De Brébeuf. Le reste, jusqu'à Papineau, doit commencer en 2029, selon l'échéancier de novembre 2026. Avant l'arrivée des pelles, vérifiez :",
            {
              list: [
                "les sorties de plomberie qui ne servent plus, à fermer avec un bouchon vissé",
                'les fissures de plus de 15 mm dans le mur du côté de la rue',
                'le grillage du drain de plancher',
              ],
            },
            "Le guide [comment éloigner les rats](guide/keep-rats-away) donne d'autres points à vérifier.",
          ],
        },
      ],
      faqs: [
        {
          question: 'La Ville saura-t-elle que mon immeuble a eu des punaises de lit?',
          answer: "Oui. À Montréal, l'exterminateur doit déclarer chaque traitement de punaises de lit à la Ville dans les 5 jours. Un propriétaire ne peut pas nous demander de sauter cette étape.",
        },
        {
          question: 'Il y a un nid de guêpes près de ma terrasse. Qui appeler?',
          answer: "Pour un nid dans un arbre de rue, un parc ou une ruelle, appelez le 311. S'il est sur votre bâtiment ou dans votre cour, c'est à vous de faire venir une entreprise, ou à votre propriétaire si vous louez. Éloignez les tables et gardez les poubelles fermées d'ici là. Le guide [nid de guêpes](guide/wasp-nest) dit quand on peut simplement attendre le gel.",
        },
        {
          question: 'Puis-je ramasser un meuble sur le trottoir le 1er juillet?',
          answer: "Laissez les matelas et les divans : la santé publique de Montréal déconseille les meubles rembourrés trouvés dans la rue. Une table ou une étagère se vérifie mieux. Passez une lampe dans les joints et les trous de vis avant de la monter chez vous. Voyez aussi [déménager sans punaises de lit](guide/moving-day).",
        },
      ],
    },
    en: {
      title: 'Exterminator in Plateau-Mont-Royal: triplexes, balconies',
      description: 'Mice in a row of triplexes, carpenter ants in a wooden balcony, wasps near a terrace: what to do on the Plateau and who to call. 514 582-4400.',
      heading: 'Exterminator in Plateau-Mont-Royal',
      summary: 'The mouse you hear may have come in two doors down. In a row of triplexes, we inspect the basement, kitchens and shared walls before setting any traps. The inspection is free, and we come from LaSalle, about 14 km from Mont-Royal metro.',
      facts: [
        { label: 'Distance', value: 'About 14 km from LaSalle to Mont-Royal metro' },
        { label: 'Typical buildings', value: 'Row triplexes and buildings under five storeys' },
        { label: 'Notice to landlord', value: 'By registered mail, giving 10 working days' },
        { label: 'Before rebuilding a balcony', value: 'Check the borough rules' },
      ],
      sections: [
        {
          heading: 'Balcony floors and carpenter ants',
          blocks: [
            'Original balconies on the Plateau often have tongue-and-groove plank floors. When the paint lifts, water sits in the joints and the wood rots. [Carpenter ants](pest/carpenter-ants) can nest there, a few centimetres from your bedroom wall.',
            'Push a screwdriver into the darkest plank. If it sinks in, take a photo before you touch anything and call us. We look for the nest and treat it. The repair comes after.',
            'For the repair, the borough\'s heritage sheet asks owners to fix the original part, or copy it exactly if it is past saving. It does allow a floor in fibreglass or tongue-and-groove plastic, and neither one rots. Confirm with the permit counter before you buy anything.',
          ],
        },
        {
          heading: 'Mice in a row of triplexes',
          blocks: [
            'More than half the homes on the Plateau (57% in 2016) were built before 1961, and the triplex attached to its neighbours is the main type in several areas. That leaves only two outside walls, front and back. [Mice](pest/mice) come in there, or they come from the building next door.',
            'Ask the neighbours on both sides if they have found droppings. Their answer tells us which wall to start with. It works better to seal the gaps on every floor at the same time. If we close up only your kitchen, the mice move to the next one.',
          ],
        },
        {
          heading: 'Exterminator in Mile End',
          blocks: [
            'We come out to Mile End, which is part of the Plateau. Between Jeanne-Mance and Clark, from Fairmount to Van Horne, the city\'s 2005 heritage study describes mostly three-storey brick duplexes built in the early 1900s. East of Saint-Laurent Boulevard, around the old village, apartment buildings from the 1960s and 1970s stand among the plexes.',
            'In a plex, ask the neighbours on both sides if they have seen the same thing you have. In an apartment building, ask the people above and below you too. Tell us what they said and which floor you are on when you call, or send a photo [on WhatsApp](whatsapp).',
          ],
        },
        {
          heading: 'The divided houses of Milton-Parc',
          blocks: [
            'On Hutchison, Jeanne-Mance and Sainte-Famille, the city has recorded houses from 1875 to 1900 that were later split into two or more units. New kitchens meant new pipes. Cockroaches travel around those pipes, so we put gel bait on both sides of the wall.',
            'Everyone has to agree to that. If a tenant refuses to open the door, the rental board (TAL) can order access. Notify your landlord first, by registered letter, which is what the [city page](https://montreal.ca/en/request-dwelling-inspection) asks for on the Plateau. As for the bill, read [who pays the exterminator](guide/who-pays-exterminator).',
          ],
        },
        {
          heading: 'Getting your basement ready before the Laurier East dig',
          blocks: [
            'The city will replace the water main and sewer under Laurier East starting in spring 2027, from Saint-Hubert to De Brébeuf. The rest, as far as Papineau, is due to begin in 2029, according to the November 2026 schedule. Before the excavators arrive, check:',
            {
              list: [
                'plumbing outlets nobody uses, which need a screw-on cap',
                'cracks wider than 15 mm in the wall on the street side',
                'the grate on the floor drain',
              ],
            },
            'There is more to check in [how to keep rats away](guide/keep-rats-away).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Will the city know my building had bed bugs?',
          answer: 'Yes. In Montreal, the exterminator must report every bed bug treatment to the city within 5 days. A landlord cannot ask us to skip that step.',
        },
        {
          question: 'There is a wasp nest near my terrace. Who do I call?',
          answer: 'For a nest in a street tree, park or lane, call 311. If it is on your building or in your yard, hiring a company is up to you, or to your landlord if you rent. Until then, move the tables away and keep garbage bins closed. The [wasp nest](guide/wasp-nest) guide says when you can simply wait for the frost.',
        },
        {
          question: 'Can I pick up furniture from the sidewalk on July 1?',
          answer: 'Leave the mattresses and sofas. Montreal public health advises against taking padded furniture from the street. A table or a shelf is easier to check. Shine a flashlight into the joints and screw holes before you carry it upstairs. See also [moving without bed bugs](guide/moving-day).',
        },
      ],
    },
  },
};

export default plateau;
