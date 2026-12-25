import type { PhotoKey } from './slugs';
import type { Photo } from './types';

export const PEST_PHOTOS: Record<PhotoKey, Photo> = {
  'bed-bugs': {
    alt: { fr: 'Punaise de lit brune et ovale, vue de côté sur la peau', en: 'Brown, oval bed bug seen from the side on skin' },
    credit: { author: 'Piotr Naskrecki, CDC/Harvard University', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Adult_bed_bug,_Cimex_lectularius.jpg' },
  },
  rats: {
    alt: { fr: 'Rat surmulot brun qui marche dans une cour, entre des feuilles mortes et des herbes', en: 'Brown Norway rat walking through a yard among dead leaves and tall grass' },
    credit: { author: 'Лариса Артемьева', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Rattus_norvegicus_-_%D0%9B%D0%B0%D1%80%D0%B8%D1%81%D0%B0_%D0%90%D1%80%D1%82%D0%B5%D0%BC%D1%8C%D0%B5%D0%B2%D0%B0_-_601255327.jpeg' },
  },
  mice: {
    alt: { fr: 'Souris grise aux grandes oreilles rondes qui mange des graines', en: 'Grey house mouse with large round ears eating seeds' },
    credit: { author: '4028mdk09', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Junge_Hausmaus.JPG' },
  },
  cockroaches: {
    alt: { fr: 'Coquerelle germanique brune aux longues antennes, vue du dessus sur un plancher', en: 'Brown German cockroach with long antennae, seen from above on a floor' },
    credit: { author: 'Diego González Dopico', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Blattella_germanica_736882227.jpg' },
  },
  ants: {
    alt: { fr: 'Fourmi de pavé brun foncé sur une fleur de pissenlit', en: 'Dark brown pavement ant on a dandelion flower' },
    credit: { author: 'Joseph Berger', license: 'CC BY 3.0 US', url: 'https://commons.wikimedia.org/wiki/File:Tetramorium_immigrans_on_dandelion.jpg' },
  },
  'carpenter-ants': {
    alt: { fr: 'Fourmi charpentière noire sur une planche de bois usée', en: 'Black carpenter ant on a weathered wooden board' },
    credit: { author: 'Judy Gallagher', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Eastern_Black_Carpenter_Ant_-_Camponotus_pennsylvanicus,_Leesylvania_State_Park,_Woodbridge,_Virginia_-_25127646135.jpg' },
  },
  wasps: {
    alt: { fr: 'Guêpe germanique rayée jaune et noir, vue de côté', en: 'Yellow and black striped German yellowjacket seen from the side' },
    credit: { author: 'Thomas Bresson', license: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:2015-07-12_13-41-29_vespula.jpg' },
  },
  hornets: {
    alt: { fr: "Guêpe à taches blanches, noire avec la face et le bout de l'abdomen blancs", en: 'Bald-faced hornet, black with a white face and white tail end' },
    credit: { author: 'Judy Gallagher', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Bald-faced_Hornet_-_Dolichovespula_maculata,_Herndon,_Virginia_-_20779113131.jpg' },
  },
  spiders: {
    alt: { fr: "Araignée domestique brune à l'abdomen rond et tacheté, sur un mur beige", en: 'Brown house spider with a round, mottled abdomen on a beige wall' },
    credit: { author: 'Holger Krisp', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Gew%C3%A4chshausspinne_Parasteatoda_tepidariorum.jpg' },
  },
  fleas: {
    alt: { fr: 'Puce brun foncé au corps aplati, vue de côté au microscope', en: 'Dark brown flea with a flattened body, seen from the side under a microscope' },
    credit: { author: 'Erturac', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Flea.JPG' },
  },
  ticks: {
    alt: { fr: 'Tique à pattes noires au corps rouge orangé, sur une feuille verte', en: 'Blacklegged tick with an orange-red body on a green leaf' },
    credit: { author: 'Scott Bauer, USDA', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Bug_insect_ixodes_scapularis.jpg' },
  },
  mosquitoes: {
    alt: { fr: 'Moustique brun aux longues pattes minces, posé sur un mur blanc', en: 'Brown mosquito with long thin legs resting on a white wall' },
    credit: { author: 'Donald Hobern', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Culex_pipiens_complex_sp._(29905326767).jpg' },
  },
  silverfish: {
    alt: { fr: "Poisson d'argent gris en forme de carotte, avec de longues antennes", en: 'Grey, carrot-shaped silverfish with long antennae' },
    credit: { author: 'Francisco Welter-Schultes', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Lepisma-saccharina-01-fws.jpg' },
  },
  centipedes: {
    alt: { fr: 'Scutigère véloce aux nombreuses pattes longues et rayées', en: 'House centipede with many long, banded legs' },
    credit: { author: 'David Levine', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Hermie,_a_Scutigera_coleoptrata_(house_centipede)_(9516262951).jpg' },
  },
  earwigs: {
    alt: { fr: "Perce-oreille brun foncé avec ses deux pinces au bout de l'abdomen", en: 'Dark brown earwig with two pincers at the end of its abdomen' },
    credit: { author: 'Francisco Welter-Schultes', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Forficula-auricularia-01-fws.jpg' },
  },
  woodlice: {
    alt: { fr: 'Cloporte gris au dos en plaques, posé sur du bois', en: 'Grey woodlouse with an armoured back on a piece of wood' },
    credit: { author: 'Holger Krisp', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Kellerassel_Porcellio_scaber.jpg' },
  },
  booklice: {
    alt: { fr: 'Psoque beige à la grosse tête, vu de très près dans de la farine', en: 'Tan booklouse with a large head, seen very close in flour' },
    credit: { author: 'Andreas Eichler', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:2017.11.05.-01-Mannheim_Vogelstang--Buecherlaus_im_Mehl.jpg' },
  },
  'carpet-beetles': {
    alt: { fr: 'Anthrène rond, tacheté de brun, de noir et de blanc, vu de côté', en: 'Round carpet beetle speckled brown, black and white, seen from the side' },
    credit: { author: 'Jean-Raphaël Guillaumin', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Anthr%C3%A8ne_du_bouillon_blanc_(4507865940).jpg' },
  },
  'pantry-moths': {
    alt: { fr: 'Mite alimentaire aux ailes beiges et brun cuivré, posée sur du bois', en: 'Pantry moth with beige and coppery brown wings resting on wood' },
    credit: { author: 'Ben Sale', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:-1479-_Plodia_interpunctella_(48280738762).jpg' },
  },
  'clothes-moths': {
    alt: { fr: 'Mite de vêtements beige doré à la tête rousse, posée sur du bois', en: 'Pale gold clothes moth with a reddish head resting on wood' },
    credit: { author: 'Ben Sale', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:-0236-_Tinea_bisselliella_(51113962273).jpg' },
  },
  'fruit-flies': {
    alt: { fr: "Mouche à fruits brun clair aux yeux rouges, sur le bord d'une feuille", en: 'Light brown fruit fly with red eyes on the edge of a leaf' },
    credit: { author: 'Alexis', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Drosophila_melanogaster_53362116.jpg' },
  },
  'drain-flies': {
    alt: { fr: 'Mouche de drain grise et poilue aux larges ailes ouvertes, sur une feuille', en: 'Fuzzy grey drain fly with wide open wings on a leaf' },
    credit: { author: 'Katja Schulz', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Mothfly_(23937516792).jpg' },
  },
  'house-flies': {
    alt: { fr: 'Mouche domestique noire et orangée aux yeux rouges, vue de près', en: 'Close-up of a black and orange house fly with red eyes' },
    credit: { author: 'USDA', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Common_house_fly,_Musca_domestica.jpg' },
  },
  'boxelder-bugs': {
    alt: { fr: "Punaise de l'érable noire aux lignes rouges, sur du bois peint en blanc", en: 'Black boxelder bug with red lines on white painted wood' },
    credit: { author: 'Judy Gallagher', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:011_366_-_Eastern_Boxelder_Bug_-_Boisea_trivittata,_Rippon_Lodge,_Woodbridge,_Virginia,_January_11,_2024_(53458490898).jpg' },
  },
  termites: {
    alt: { fr: 'Cinq termites pâles dans un morceau de bois rongé', en: 'Five pale termites in a piece of damaged wood' },
    credit: { author: 'Judy Gallagher', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Eastern_Subterranean_Termite_-_Reticulitermes_flavipes,_Meadowood_SRMA,_Mason_Neck,_Virginia_-_Flickr_-_Judy_Gallagher.jpg' },
  },
  weevils: {
    alt: { fr: 'Charançons des grains brun foncé sur des grains de blé', en: 'Dark brown granary weevils on wheat kernels' },
    credit: { author: 'Tobias 67', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Sitophilus_granarius_TP03.jpg' },
  },
  'flour-beetles': {
    alt: { fr: 'Tribolium rouge de la farine, petit coléoptère brun-roux, parmi des grains concassés', en: 'Red flour beetle, a small reddish-brown beetle, among bits of crushed grain' },
    credit: { author: 'CSIRO', license: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_208_A_Grain_Pest_Triboleum_crstanium.jpg' },
  },
  'larder-beetles': {
    alt: { fr: 'Dermeste du lard noir avec une large bande beige à points noirs, sur du bois', en: 'Black larder beetle with a wide tan band and black spots, on wood' },
    credit: { author: 'AfroBrazilian', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Dermestes_lardarius_01.JPG' },
  },
  'powderpost-beetles': {
    alt: { fr: "Lycte brun et allongé à côté d'un petit trou dans le bois", en: 'Long, narrow brown powderpost beetle next to a small hole in wood' },
    credit: { author: 'Clemson University, USDA Cooperative Extension Slide Series', license: 'CC BY 3.0 US', url: 'https://commons.wikimedia.org/wiki/File:Lyctus_linearis.jpg' },
  },
  'cluster-flies': {
    alt: { fr: 'Mouche de grenier grise aux poils dorés sur le thorax, posée sur du bois', en: 'Grey cluster fly with golden hairs on its thorax, resting on wood' },
    credit: { author: 'Alvesgaspar', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Pollenia_June_2011-1.jpg' },
  },
  'fungus-gnats': {
    alt: { fr: 'Mouche de terreau noire aux longues pattes et aux ailes transparentes', en: 'Black fungus gnat with long legs and clear wings' },
    credit: { author: 'AfroBrazilian', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Bradysia_sp._02.JPG' },
  },
  'phorid-flies': {
    alt: { fr: 'Petite mouche brune de la famille des phorides, vue du dessus', en: 'Small brown phorid fly seen from above' },
    credit: { author: 'Katja Schulz', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Scuttle_Fly_(48453821081).jpg' },
  },
  millipedes: {
    alt: { fr: 'Mille-pattes brun foncé au long corps cylindrique, sur du bois', en: 'Dark brown millipede with a long, cylindrical body, on wood' },
    credit: { author: 'Whitney Cranshaw, Colorado State University, Bugwood.org', license: 'CC BY 3.0 US', url: 'https://commons.wikimedia.org/wiki/File:Cylindroiulus_caeruleocinctus.jpg' },
  },
  springtails: {
    alt: { fr: 'Collembole brun foncé à bande pâle, grossi', en: 'Magnified dark brown springtail with a pale band' },
    credit: { author: 'Alexis', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Orchesella_cincta_146773000.jpg' },
  },
  crickets: {
    alt: { fr: 'Grillon noir aux longues antennes sur une planche de bois grise', en: 'Black field cricket with long antennae on a grey wooden board' },
    credit: { author: 'Dominique Bérubé', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Gryllus_pennsylvanicus_-_Dominique_B%C3%A9rub%C3%A9_-_721491428.jpeg' },
  },
  'ground-beetles': {
    alt: { fr: 'Carabe noir et luisant aux élytres striés, sur du béton', en: 'Shiny black ground beetle with grooved wing covers, on concrete' },
    credit: { author: 'Francisco Welter-Schultes', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Pterostichus-melanarius-01-fws.jpg' },
  },
  'field-mice': {
    alt: { fr: 'Souris sylvestre au dos gris-brun et au ventre blanc, avec de grandes oreilles et une longue queue', en: 'Deer mouse with a grey-brown back, a white belly, large ears and a long tail' },
    credit: { author: 'Famartin', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:2026-04-16_22_42_28_Disoriented,_lethargic_deer_mouse_(likely_due_to_ingesting_rodenticide)_on_a_driveway_at_night_along_Aquetong_Lane_in_the_Mountainview_section_of_Ewing_Township,_Mercer_County,_New_Jersey.jpg' },
  },
  'pharaoh-ants': {
    alt: { fr: "Fourmis pharaon jaune orangé au bout de l'abdomen foncé, vues du dessus", en: 'Yellow-orange pharaoh ants with dark-tipped abdomens, seen from above' },
    credit: { author: 'Землеройкин', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:M.pharaonis.jpg' },
  },
  'pavement-ants': {
    alt: { fr: 'Attroupement de fourmis de pavé sur le joint entre deux pavés', en: 'Crowd of pavement ants on the joint between two paving stones' },
    credit: { author: 'ImagePerson', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Pavement_ant_swarm_Tetramorium_immigrans_2255.jpg' },
  },
  ladybugs: {
    alt: { fr: 'Coccinelle asiatique orange à points noirs, avec un motif noir en forme de M derrière la tête', en: 'Orange Asian lady beetle with black spots and a black M-shaped marking behind its head' },
    credit: { author: 'Judy Gallagher', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Asian_Lady_Beetle_-_Harmonia_axyridis,_Hidden_Pond_Nature_Center,_Springfield,_Virginia,_April_27,_2023_(53587663775).jpg' },
  },
  'stink-bugs': {
    alt: { fr: 'Punaise marbrée brune en forme de bouclier, avec des bandes pâles sur les antennes', en: 'Brown marmorated stink bug, shield-shaped, with pale bands on its antennae' },
    credit: { author: 'Σ64', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Halyomorpha_halys_01.jpg' },
  },
  'clover-mites': {
    alt: { fr: 'Acarien du trèfle brun-rouge grossi au microscope, avec ses deux longues pattes avant', en: 'Reddish-brown clover mite under a microscope, with its two long front legs' },
    credit: { author: 'PerAsperaAdInferos', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Clover_mite_(Bryobia_praetiosa)_viewed_with_digital_microscope.jpg' },
  },
  'bird-mites': {
    alt: { fr: "Acarien d'oiseau très grossi, au corps pâle et brun et aux huit pattes courtes", en: 'Highly magnified bird mite with a pale and brown body and eight short legs' },
    credit: { author: 'Gilles San Martin', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Dermanyssus_cfr_gallinae_(5021757436).jpg' },
  },
  'red-ants': {
    alt: { fr: 'Fourmi rouge européenne sur une feuille verte', en: 'European fire ant on a green leaf' },
    credit: { author: 'Kjetil Fjellheim', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Hage-eitermaur_(Myrmica_rubra)_(4728934718).jpg' },
  },
  raccoons: {
    alt: { fr: 'Raton laveur à la queue rayée qui marche sur des pavés, à Montréal', en: 'Raccoon with a ringed tail walking on paving stones in Montreal' },
    credit: { author: 'Autharite', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Montreal_DSC04578_(22222071749).jpg' },
  },
  squirrels: {
    alt: { fr: "Écureuil gris dans l'herbe au parc Jarry, à Montréal", en: 'Grey squirrel in the grass at Jarry Park in Montreal' },
    credit: { author: 'Guilhem Vellut', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Squirrel_@_Parc_Jarry_@_Montr%C3%A9al_(30446158881).jpg' },
  },
  skunks: {
    alt: { fr: "Mouffette rayée noire et blanche qui marche dans l'herbe courte", en: 'Black and white striped skunk walking through short grass' },
    credit: { author: 'USFWS Mountain-Prairie', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Striped_skunk,_close_(21303507080).jpg' },
  },
  bats: {
    alt: { fr: 'Grande chauve-souris brune sur une roche, les ailes repliées', en: 'Big brown bat on a rock with its wings folded' },
    credit: { author: 'John MacGregor', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Big_brown_bat_crawl.png' },
  },
  pigeons: {
    alt: { fr: "Pigeon gris foncé posé sur le rebord d'un immeuble", en: 'Dark grey pigeon sitting on a building ledge' },
    credit: { author: 'Jacob Spinks', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Feral_Pigeon_(11240920163).jpg' },
  },
  'japanese-beetles': {
    alt: { fr: 'Scarabée japonais au thorax vert métallique et aux élytres cuivrés, sur une feuille', en: 'Japanese beetle with a metallic green thorax and copper wing covers, on a leaf' },
    credit: { author: 'Judy Gallagher', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Japanese_Beetle_-_Popillia_japonica,_Julie_Metz_Wetlands,_Woodbridge,_Virginia.jpg' },
  },
  'odorous-house-ants': {
    alt: { fr: 'Petite fourmi odorante noire aux pattes brunes sur du béton', en: 'Small black odorous house ant with brown legs on concrete' },
    credit: { author: 'Jake N.', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Tapinoma_sessile_248007299.jpg' },
  },
  'biting-midges': {
    alt: { fr: 'Brûlot aux ailes tachetées posé sur la peau, en très gros plan', en: 'Close-up of a biting midge with spotted wings on skin' },
    credit: { author: 'CSIRO', license: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_11052_Biting_midge_on_human_skin.jpg' },
  },
  'pantry-beetles': {
    alt: { fr: 'Stégobie des pharmacies brun rougeâtre au dos rayé, sur du bois usé', en: 'Reddish-brown drugstore beetle with a lined back on weathered wood' },
    credit: { author: 'AfroBrazilian', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Stegobium_paniceum_01.JPG' },
  },
  mealworms: {
    alt: { fr: 'Ténébrion meunier adulte, noir et luisant, sur une pierre grise', en: 'Shiny black adult mealworm beetle on grey stone' },
    credit: { author: 'Donald Hobern', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Tenebrio_molitor_(28239146917).jpg' },
  },
  'longhorn-beetles': {
    alt: { fr: 'Longicorne noir à longues antennes, avec une tache blanche derrière le cou, sur du bois à la peinture écaillée', en: 'Whitespotted sawyer beetle with long antennae and a white spot behind its neck, on wood with peeling paint' },
    credit: { author: 'D. Gordon E. Robertson', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:White-spotted_Sawyer_or_Spruce_Sawyer_(Monochamus_scutellatus),_Lac_Rapide.jpg' },
  },
  'conifer-seed-bugs': {
    alt: { fr: 'Punaise des cônes brune aux pattes arrière aplaties sur une planche rouge', en: 'Brown western conifer seed bug with flattened back legs on a red board' },
    credit: { author: 'ImagePerson', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Western_conifer_seed_bug_Leptoglossus_occidentalis_4862.jpg' },
  },
};
