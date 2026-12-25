import type { Area } from '../types';

const saintLeonard: Area = {
  updated: '2026-12-25',
  pests: ['cockroaches', 'bed-bugs', 'mice', 'carpenter-ants', 'rats'],
  nearby: ['anjou', 'rosemont', 'montreal-nord'],
  sources: [
    { label: 'Ville de Montréal, Saint-Léonard', url: 'https://montreal.ca/apropos/saint-leonard' },
    { label: 'Ville de Montréal, profil sociodémographique 2016 de Saint-Léonard', url: 'https://ville.montreal.qc.ca/pls/portal/url/item/53840C8BBD130062E0530A9301320062' },
    { label: 'Ville de Montréal, évaluation du patrimoine urbain de Saint-Léonard', url: 'https://web.ocpm.qc.ca/sites/default/files/pdf/41/5v.pdf' },
    { label: 'Ville de Montréal, inondations et refoulements à Saint-Léonard', url: 'https://montreal.ca/articles/proteger-son-batiment-contre-les-inondations-et-les-refoulements-saint-leonard-112043' },
    { label: 'Projet ligne bleue, nouvelles stations en détails', url: 'https://www.projetlignebleue.info/nouvelles-stations/en-details' },
    { label: 'Ville de Montréal, clapet antiretour', url: 'https://montreal.ca/articles/clapet-antiretour-la-cle-pour-prevenir-refoulement-degout-et-inondation-27249' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Saint-Léonard : duplex et petits immeubles',
      description: 'Coquerelles dans un duplex, rat dans un sous-sol fini, souris dans une maison de la Coop : on se déplace à Saint-Léonard 7 jours sur 7. 514 582-4400.',
      heading: 'Exterminateur à Saint-Léonard',
      summary: "Dites-nous au 514 582-4400 à quel étage vous avez vu la bestiole et qui habite au-dessus et en dessous. Dans un duplex, ces réponses nous aident à choisir la première pièce à inspecter. On part de LaSalle, à environ 24 km de la mairie d'arrondissement.",
      facts: [
        { label: 'Distance', value: "Environ 24 km de LaSalle à la mairie d'arrondissement" },
        { label: 'Bâtiments typiques', value: 'Duplex et petits immeubles, surtout de 1961 à 1980' },
        { label: 'Avis au propriétaire', value: 'Écrit (texto ou courriel acceptés), 10 jours ouvrables' },
        { label: 'Bac brun', value: 'Tous les immeubles, même ceux de 9 logements et plus' },
      ],
      sections: [
        {
          heading: 'Duplex : un piège sous chaque évier',
          blocks: [
            "Dans les années 1960, on a bâti tellement de duplex à Saint-Léonard qu'une étude de la Ville les décrit comme « monnaie courante ». Au recensement de 2016, 64 % des logements de l'arrondissement dataient de 1961 à 1980. Si votre cuisine est juste au-dessus de celle du voisin, les tuyaux des deux éviers passent probablement dans le même mur.",
            "Une [coquerelle](pest/cockroaches) vue dans un seul logement ne dit donc pas d'où elle vient. Posez des pièges collants sous les deux éviers le même soir et écrivez la date dessus. Après quelques nuits, comparez-les et gardez-les pour notre visite. Le plus plein indique par où commencer.",
            "En 2016, 72 % des logements se trouvaient dans un immeuble de moins de cinq étages. Si vous trouvez des [punaises de lit](pest/bed-bugs) dans l'un d'eux, prévenez le propriétaire le jour même. Il faut inspecter les logements autour du vôtre, et leurs occupants auront peut-être du linge et des meubles à préparer.",
          ],
        },
        {
          heading: 'Avant de refermer un mur dans une maison de la Coop',
          blocks: [
            "De 1956 à 1962, une coopérative d'habitation a construit 655 maisons unifamiliales dans le secteur des rues Aimé-Renaud, des Artisans et Alphonse-Desjardins. En 2004, l'étude de la Ville notait déjà que de jeunes ménages voulaient les mettre au goût du jour.",
            "Une rénovation montre ce que le mur cachait. Avant de poser le nouveau gypse, cherchez de la sciure mêlée de pattes d'insectes et du bois creusé de galeries lisses : ce sont des signes de [fourmis charpentières](pest/carpenter-ants), qui nichent dans le bois humide ou pourri. Des crottes noires dans l'isolant viennent plutôt d'une [souris](pest/mice).",
            "Prenez des photos et laissez le mur ouvert jusqu'à notre passage. On atteint le nid sans percer, et le trou autour d'un nouveau tuyau se bouche en quelques minutes tant qu'on le voit.",
          ],
        },
        {
          heading: 'Le clapet antiretour sous le plancher fini',
          blocks: [
            "L'arrondissement a publié en 2026 un [magazine hors série](https://montreal.ca/articles/proteger-son-batiment-contre-les-inondations-et-les-refoulements-saint-leonard-112043) sur les inondations et les refoulements d'égout. Si vous avez pensé à votre clapet à cause de l'eau, pensez aussi aux [rats](pest/rats). La [Ville écrit](https://montreal.ca/articles/clapet-antiretour-la-cle-pour-prevenir-refoulement-degout-et-inondation-27249) qu'ils peuvent gruger un clapet, et que des propriétaires ne savent plus où est le leur parce qu'un plancher a été posé dessus.",
            "Cherchez la trappe d'accès ce soir. La Ville suggère de vérifier deux fois par année que le clapet fonctionne et que rien ne le bloque. Pour une maison ou un immeuble de 5 logements et moins, le programme [RénoPlex](https://montreal.ca/programmes/renoplex-subventions-la-renovation-des-immeubles-de-1-5-logements) peut payer une partie des travaux, selon la valeur du bâtiment.",
            "Si vous voyez des crottes ou un trou rongé près d'un drain, il vous faut deux métiers. Le plombier répare le tuyau. De notre côté, on installe des trappes et des stations d'appât verrouillées, puis on bouche les ouvertures du bâtiment.",
          ],
        },
        {
          heading: 'Jean-Talon Est pendant les travaux du métro',
          blocks: [
            "La rue Jean-Talon Est compte plus de 240 commerces et entreprises. Sur la [page du projet](https://www.projetlignebleue.info/nouvelles-stations/en-details) de la ligne bleue du 23 décembre 2026, elle était fermée à la circulation à la hauteur de Viau, de Lacordaire et de Langelier. L'excavation verticale est terminée aux trois stations, et le métro doit ouvrir en 2031.",
            "La Ville indique que des rats peuvent remonter à la surface pendant une excavation, sans dire que c'est arrivé ici. Si vous tenez un commerce et que la fermeture de la rue a déplacé vos livraisons ou vos bacs, refaites le tour du bâtiment. Regardez la fente sous la porte arrière et le carton empilé dehors. Les tarifs sont sur la page [pour les commerces](commercial).",
          ],
        },
      ],
      faqs: [
        {
          question: "Mon locataire n'a rien préparé pour le traitement des punaises. Que puis-je faire?",
          answer: "Envoyez-lui un avis écrit qui lui donne 10 jours ouvrables pour préparer le logement, et joignez la [liste de préparation](guide/prepare-bed-bug-treatment). S'il ne fait rien, vous pouvez communiquer avec la Ville avec une copie de l'avis. C'est expliqué sur sa [page des inspections](https://montreal.ca/demander-une-inspection-dans-un-logement), une fois Saint-Léonard choisi dans la liste. Avertissez-nous aussi, pour qu'on déplace le rendez-vous.",
        },
        {
          question: 'Combien ça coûte si les deux logements du duplex sont touchés?',
          answer: "Un traitement contre les coquerelles, les souris ou les rats se fait à partir de 120 $, taxes incluses. Pour deux logements, on vous donne le prix après l'inspection, qui est gratuite. Si vous êtes locataire, lisez d'abord [qui doit payer l'exterminateur](guide/who-pays-exterminator).",
        },
        {
          question: 'Notre immeuble a 12 logements. Avons-nous droit au bac brun?',
          answer: "Oui. À Saint-Léonard, la collecte des résidus alimentaires passe pour tous les immeubles. La Ville préfère les sacs de papier et accepte les sacs compostables certifiés BNQ. Refermez le couvercle chaque fois. Si vous voyez des vers blancs dans le bac l'été, suivez le guide sur les [asticots du bac brun](guide/compost-bin-maggots).",
        },
      ],
    },
    en: {
      title: 'Exterminator in Saint-Léonard: duplexes and low-rises',
      description: 'Cockroaches in a duplex, a rat in a finished basement, mice in a co-op house: we come to Saint-Léonard seven days a week. Call SN Pest at 514 582-4400.',
      heading: 'Exterminator in Saint-Léonard',
      summary: 'Call 514 582-4400 and tell us which floor you saw the pest on and who lives above and below you. In a duplex, that helps us pick the first room to inspect. We drive in from LaSalle, about 24 km from the borough hall.',
      facts: [
        { label: 'Distance', value: 'About 24 km from LaSalle to the borough hall' },
        { label: 'Typical buildings', value: 'Duplexes and low-rises, mostly from 1961 to 1980' },
        { label: 'Notice to landlord', value: 'In writing (text or email is fine), 10 working days' },
        { label: 'Brown bin', value: 'Every building, including those with 9 units or more' },
      ],
      sections: [
        {
          heading: 'Duplexes: one trap under each sink',
          blocks: [
            "So many duplexes went up in Saint-Léonard in the 1960s that a city study calls them commonplace here. In the 2016 census, 64% of homes in the borough dated from 1961 to 1980. If your kitchen sits right above the neighbour's, the pipes from both sinks probably run through the same wall.",
            'So a [cockroach](pest/cockroaches) seen in one unit does not tell you where it came from. Put sticky traps under both sinks on the same night and write the date on them. Compare them after a few nights, and keep them for our visit. We start on the side with the fuller trap.',
            'In 2016, 72% of homes were in a building under five storeys. If you find [bed bugs](pest/bed-bugs) in one of them, tell the landlord that day. The units around yours need an inspection, and the people in them may have laundry and furniture to get ready.',
          ],
        },
        {
          heading: 'Before you close up a wall in a co-op house',
          blocks: [
            'Between 1956 and 1962, a housing co-operative built 655 single-family homes around the streets now called Aimé-Renaud, des Artisans and Alphonse-Desjardins. By 2004, the city study was already reporting that young households wanted to update them.',
            'Renovating lets you see inside the walls. Before the new drywall goes up, look for sawdust with bits of insect legs in it and for wood carved into smooth tunnels. Those are signs of [carpenter ants](pest/carpenter-ants), which nest in damp or rotten wood. Black droppings in the insulation are more likely from a [mouse](pest/mice).',
            'Take photos and leave the wall open until we get there. We can reach a nest without drilling, and a gap around a new pipe takes minutes to seal while it is still in view.',
          ],
        },
        {
          heading: 'The backwater valve under a finished floor',
          blocks: [
            'In 2026 the borough put out a [special magazine issue](https://montreal.ca/articles/proteger-son-batiment-contre-les-inondations-et-les-refoulements-saint-leonard-112043) (in French) on flooding and sewer backups. If that made you think about your backwater valve, think about [rats](pest/rats) too. The [city says](https://montreal.ca/en/articles/check-valves-are-key-to-preventing-sewer-backups-and-flooding-27249) they can gnaw on a valve, and that some owners no longer know where theirs is because a floor was laid over it.',
            'Look for the access hatch tonight. The city suggests checking twice a year that the valve works and that nothing is blocking it. For a house or a building of up to 5 units, the [RénoPlex](https://montreal.ca/en/programs/renoplex-renovation-subsidies-buildings-1-to-5-dwellings) program may cover part of the work, depending on what the property is worth.',
            'Droppings or a gnawed hole near a drain call for two trades. A plumber repairs the pipe. We set traps and locked bait stations, then seal the openings in the building.',
          ],
        },
        {
          heading: 'Jean-Talon East during the metro work',
          blocks: [
            'Rue Jean-Talon Est has more than 240 shops and companies. The blue line [project page](https://www.projetlignebleue.info/nouvelles-stations/en-details) (in French) of December 23, 2026 showed it closed to traffic at Viau, Lacordaire and Langelier. Vertical digging is finished at all three stations, and the metro is due to open in 2031.',
            'The city says rats can come to the surface during excavation, but does not say it happened here. If you run a shop and the street closure moved your deliveries or your bins, walk around the building again. Look at the gap under the back door and any cardboard piled outside. Rates are on the [commercial](commercial) page.',
          ],
        },
      ],
      faqs: [
        {
          question: 'My tenant did nothing to prepare for the bed bug treatment. What can I do?',
          answer: 'Send a written notice giving them 10 working days to get the unit ready, and attach the [preparation checklist](guide/prepare-bed-bug-treatment). If nothing happens, you can contact the city with a copy of that notice. Its [inspection page](https://montreal.ca/en/request-dwelling-inspection) explains how once you pick Saint-Léonard from the list. Let us know as well, so we can move the appointment.',
        },
        {
          question: 'What does it cost if both units of the duplex have pests?',
          answer: 'Treatment for cockroaches, mice or rats starts at $120, taxes included. For two units, we give you a price after the inspection, which is free. If you rent, read [who pays the exterminator](guide/who-pays-exterminator) first.',
        },
        {
          question: 'Our building has 12 units. Do we get a brown bin?',
          answer: 'Yes. In Saint-Léonard, food waste is collected from every building. The city prefers paper bags and accepts BNQ-certified compostable ones. Close the lid every time. If you see white worms in the bin in summer, follow our guide to [maggots in the compost bin](guide/compost-bin-maggots).',
        },
      ],
    },
  },
};

export default saintLeonard;
