import type { Guide } from '../types';

const raccoons: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'raccoons',
  related: ['guide/keep-rats-away', 'guide/skunk-under-shed', 'guide/squirrels-in-attic', 'guide/mice-in-walls', 'pest/rats'],
  sources: [
    { label: 'Ville de Montréal, oiseaux et autres animaux sauvages', url: 'https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages' },
    { label: 'Gouvernement du Québec, raton laveur', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/raton-laveur' },
    { label: 'Gouvernement du Québec, surveillance de la rage du raton laveur', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/liste-maladies-animales/rage-chez-les-animaux/operations-de-surveillance-de-la-rage-du-raton-laveur' },
    { label: 'Gouvernement du Québec, communiqué du 2 décembre 2026', url: 'https://www.quebec.ca/nouvelles/actualites/details/lutte-contre-la-rage-du-raton-laveur-linterdiction-de-transporter-certains-animaux-et-les-restrictions-liees-a-leur-rehabilitation-sont-prolongees-et-etendues-73292' },
    { label: 'SOS Miss Dolittle, ratons laveurs', url: 'https://sosmissdolittle.com/animal-blesse-quoi-faire/raton-laveur-blesse/' },
    { label: 'CDC, raccoon roundworm prevention', url: 'https://www.cdc.gov/baylisascaris/prevention/index.html' },
  ],
  text: {
    fr: {
      title: 'Raton laveur à Montréal : poubelles, toit et rage',
      description: 'Raton laveur dans les poubelles, sur le toit ou dans le grenier : quoi faire, ce que la Ville interdit et où en est la rage en décembre 2026.',
      cardText: "Quoi faire selon l'endroit où il est, ce que la Ville interdit et où en est la rage.",
      heading: 'Un raton laveur chez vous',
      summary: "Gardez vos distances, rentrez toute nourriture et attachez le couvercle des poubelles. S'il niche dans le toit au printemps ou en été, laissez le passage ouvert, parce qu'il y a peut-être des petits. Un raton malade ou qui agit bizarrement se signale au 1 877 346-6763.",
      sections: [
        {
          heading: "Quoi faire selon l'endroit",
          blocks: [
            {
              table: {
                caption: 'Où est le raton laveur?',
                head: ['Situation', 'Quoi faire'],
                rows: [
                  ['Il traverse la cour', 'Rentrez le chien et le chat, puis laissez-le passer'],
                  ['Il est pris au fond du bac', '[Mettez une planche en pente](https://www.spca.com/services/animaux-de-la-faune/) et éloignez-vous'],
                  ['Il est dans la cheminée', "[N'allumez pas de feu](https://www.ontario.ca/fr/page/prevention-et-gestion-des-conflits-entre-les-humains-et-les-petits-animaux) et ne jetez rien dedans. Les petits ne peuvent pas remonter"],
                  ['Il niche dans le grenier au printemps ou en été', 'Attendez le départ des petits avant de boucher'],
                  ["Il s'acharne sur un trou que vous venez de fermer", 'Rouvrez, ses petits sont peut-être en dedans'],
                  ["Il bave, il traîne les pattes arrière ou il n'a peur de rien", 'Restez loin et appelez le 1 877 346-6763'],
                ],
              },
            },
            "Des pas lourds au plafond la nuit peuvent être les siens. Des pas légers viennent plutôt de [souris dans les murs](guide/mice-in-walls) ou de [rats](pest/rats). On s'occupe des rongeurs, mais pas des ratons laveurs.",
          ],
        },
        {
          heading: 'Protéger les poubelles',
          blocks: [
            {
              list: [
                'Sortez le bac le matin de la collecte, et non la veille au soir.',
                "Prenez un bac solide à couvercle étanche. Tenez le couvercle fermé avec de gros élastiques.",
                "Attachez le bac pour qu'il ne bascule pas, ou rangez-le dans un coffre qui se verrouille.",
                "Éloignez-le de la galerie. Un raton qui peut grimper dessus revient sans arrêt, selon [SOS Miss Dolittle](https://sosmissdolittle.com/animal-blesse-quoi-faire/raton-laveur-blesse/), un refuge québécois pour la faune.",
                "Lavez-le pour enlever l'odeur.",
              ],
            },
            "Le même ménage aide à [éloigner les rats](guide/keep-rats-away).",
          ],
        },
        {
          heading: 'Le nourrir coûte au moins 300 $',
          blocks: [
            "À Montréal, il est interdit de nourrir un animal sauvage. La Ville parle d'une [amende minimale de 300 $](https://montreal.ca/articles/nourrir-un-animal-sauvage-pourrait-vous-couter-cher-16211). Elle demande aussi de ramasser les fruits tombés au sol. Le soir, rentrez les gamelles du chat.",
          ],
        },
        {
          heading: 'Dans le toit ou le grenier',
          blocks: [
            "Les petits naissent en [avril ou en mai](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/raton-laveur). Ils restent cachés environ 10 semaines, puis sortent manger avec leur mère. SOS Miss Dolittle conseille de ne pas intervenir au printemps et en été, parce que la famille finit par partir. Si c'est invivable, une radio et une lumière forte peuvent pousser la mère à déménager.",
            {
              steps: [
                "Une fois les petits partis avec leur mère, bouchez le trou pendant la journée avec du papier journal, sans tasser. S'il n'a pas bougé après deux ou trois nuits, [il n'y a plus d'animal en dedans](https://wildlifeillinois.org/identify-wildlife/raccoon/).",
                "Fermez les ouvertures du toit avec un grillage solide à mailles de 5 cm ou moins. Un raton passe par un trou d'un peu plus de 10 cm sur 10 cm.",
                "Couvrez la cheminée d'un capuchon ou d'un grillage à mailles de 6 mm, sans laisser les feuilles s'y accumuler.",
                "Coupez les branches qui mènent au toit. Une feuille de métal de 1 m sur 1 m aux coins du bâtiment l'empêche de grimper.",
              ],
            },
          ],
        },
        {
          heading: 'La rage du raton laveur en décembre 2026',
          blocks: [
            "Le Québec a trouvé en décembre 2024 son premier cas depuis 2015. Au 13 novembre 2026, il en comptait [502](https://www.quebec.ca/nouvelles/actualites/details/lutte-contre-la-rage-du-raton-laveur-linterdiction-de-transporter-certains-animaux-et-les-restrictions-liees-a-leur-rehabilitation-sont-prolongees-et-etendues-73292), en Estrie, en Montérégie et au Centre-du-Québec. La [page du gouvernement](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/liste-maladies-animales/rage-chez-les-animaux/operations-de-surveillance-de-la-rage-du-raton-laveur), mise à jour le 15 décembre, dit que la maladie progresse fortement en Montérégie depuis mars 2026 et menace la Rive-Sud et l'île de Montréal.",
            "Le [tableau des cas](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/sante-animale/maladies-animales/liste-maladies-animales/rage-chez-les-animaux), qui va jusqu'au 1er décembre, n'en montre aucun à Montréal. Le gouvernement précise que le virus peut être présent là où rien n'a été détecté.",
            "Faites vacciner votre chien et votre chat. Des appâts vaccinaux ont été déposés dans des parcs de la région de Montréal en août et en septembre 2026. Ils ressemblent à un sachet de ketchup verdâtre. Si vous en voyez un intact, laissez-le là. S'il est percé et que vous l'avez touché, lavez-vous les mains et appelez le 811.",
          ],
        },
        {
          heading: 'Ce qui est interdit, et qui appeler',
          blocks: [
            "« Il est interdit de capturer, de relocaliser ou de tuer les animaux sauvages », écrit la [Ville de Montréal](https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages). Québec interdit aussi de transporter un raton vivant autour des secteurs touchés par la rage, y compris à Longueuil et à Brossard. Un particulier risque une amende [de 1 000 $ à 25 000 $](https://www.quebec.ca/nouvelles/actualites/details/deplacer-raton-laveur-mauvaise-idee-71128). Cette interdiction dure jusqu'au 5 février 2027 et pourrait être prolongée.",
            {
              list: [
                "Morsure, griffure ou salive sur une plaie : lavez de 10 à 15 minutes à l'eau et au savon, puis appelez tout de suite Info-Santé au 811.",
                "Salive dans les yeux, le nez ou la bouche : rincez plusieurs minutes à l'eau courante, sans savon, puis appelez le 811.",
                'Chien ou chat mordu : mettez des gants pour le toucher et appelez le vétérinaire.',
                "Raton blessé à Montréal : Proanima, au 514 379-2525, selon la [Ville](https://montreal.ca/signaler-un-animal-blesse-ou-en-danger).",
                "Raton malade, mort ou bizarre : gouvernement du Québec, au 1 877 346-6763, en semaine de 8 h 30 à 12 h et de 13 h à 16 h 30. Le mercredi, la ligne ouvre à 10 h.",
                "Conseils sur une famille dans le toit : [SOS Miss Dolittle](https://sosmissdolittle.com/faq/), au 418 561-2484.",
              ],
            },
            "Pour les travaux au toit, une entreprise spécialisée en faune peut vous aider. Demandez-lui quel permis elle détient et comment elle respecte la règle de la Ville.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Est-ce normal de voir un raton laveur en plein jour?',
          answer: "Oui, ça arrive en ville, même s'il sort surtout la nuit. Regardez plutôt comment il agit. S'il est agressif ou s'il marche mal, signalez-le.",
        },
        {
          question: 'Comment ramasser ses crottes sur la galerie?',
          answer: "Faites-le vite. Elles peuvent contenir les œufs d'un ver qui deviennent infectieux après au moins 2 à 4 semaines, selon les [CDC](https://www.cdc.gov/baylisascaris/prevention/index.html) américains. Mettez des gants jetables, vaporisez un peu d'eau pour éviter la poussière et jetez le tout aux ordures. Versez ensuite de l'eau bouillante sur la surface.",
        },
        {
          question: 'Pourquoi a-t-il soulevé mon gazon neuf?',
          answer: "Au début de l'été, les jeunes apprennent à fouiller le sol pour trouver des insectes. Fixez les plaques avec des piquets jusqu'à ce qu'elles prennent racine. S'il y a des larves dessous, voyez le guide sur les [vers blancs](guide/japanese-beetles).",
        },
        {
          question: 'Est-ce que les répulsifs marchent?',
          answer: "Rarement. La fiche du Québec les dit généralement inefficaces, sauf pour faire sortir un raton d'un endroit fermé juste avant de poser un grillage.",
        },
      ],
    },
    en: {
      title: 'Raccoons in Montreal: bins, attics and rabies',
      description: 'A raccoon in the bins, on the roof or in the attic: what to do, what the City prohibits, and where raccoon rabies stands in December 2026.',
      cardText: 'What to do depending on where it is, what the City prohibits and where rabies stands.',
      heading: 'A raccoon at your place',
      summary: 'Keep your distance, bring in anything edible and strap down the bin lids. If it is nesting in the roof in spring or summer, leave the way out open, because there may be young. Report a raccoon that is sick or acting strangely at 1 877 346-6763.',
      sections: [
        {
          heading: 'What to do, depending on where it is',
          blocks: [
            {
              table: {
                caption: 'Where is the raccoon?',
                head: ['Situation', 'What to do'],
                rows: [
                  ['Crossing the yard', 'Bring the dog and cat in, then let it pass'],
                  ['Stuck at the bottom of the bin', '[Put in a sloping plank](https://www.spca.com/services/animaux-de-la-faune/) and walk away'],
                  ['In the chimney', '[Do not light a fire](https://www.ontario.ca/page/preventing-and-managing-conflicts-small-animals) or drop anything in. The young cannot climb out'],
                  ['Nesting in the attic in spring or summer', 'Wait until the young have left before you close anything'],
                  ['Frantic at a hole you just closed', 'Open it again, its young may be inside'],
                  ['Drooling, dragging its hind legs or afraid of nothing', 'Stay back and call 1 877 346-6763'],
                ],
              },
            },
            'Heavy steps overhead at night may be a raccoon. Light ones are more likely [mice in the walls](guide/mice-in-walls) or [rats](pest/rats). We treat rodents, but we do not handle raccoons.',
          ],
        },
        {
          heading: 'Keeping it out of the bins',
          blocks: [
            {
              list: [
                'Put the bin out on the morning of collection, never the night before.',
                'Use a sturdy bin with a tight lid. Hold the lid down with heavy elastic straps.',
                'Tie the bin so it cannot tip, or keep it in a box that locks.',
                'Move it away from the porch. A raccoon that can climb onto it keeps coming back, says [SOS Miss Dolittle](https://sosmissdolittle.com/animal-blesse-quoi-faire/raton-laveur-blesse/), a Quebec wildlife refuge.',
                'Wash it to get rid of the smell.',
              ],
            },
            'The same housekeeping helps [keep rats away](guide/keep-rats-away).',
          ],
        },
        {
          heading: 'Feeding one costs at least $300',
          blocks: [
            'Feeding a wild animal is prohibited in Montreal. The City gives a [minimum fine of $300](https://montreal.ca/en/articles/feeding-wild-animal-could-cost-you-lot-16211). It also asks residents to pick up fallen fruit. Bring the cat dishes in for the night.',
          ],
        },
        {
          heading: 'In the roof or the attic',
          blocks: [
            'The young are born in [April or May](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/raton-laveur) (page in French). They stay hidden for about 10 weeks, then go out to feed with their mother. SOS Miss Dolittle advises leaving them alone in spring and summer, because the family moves out by itself. If you cannot stand it, a radio and a bright light may push the mother to move.',
            {
              steps: [
                'Once the young have left with their mother, stuff the hole loosely with newspaper during the day. If it has not moved after two or three nights, [there is no animal left inside](https://wildlifeillinois.org/identify-wildlife/raccoon/).',
                'Close the openings in the roof with sturdy mesh, 5 cm or finer. A raccoon fits through a hole slightly larger than 10 cm by 10 cm.',
                'Cover the chimney with a cap or with 6 mm mesh, and do not let leaves build up on it.',
                'Cut the branches that lead to the roof. A sheet of metal, 1 m by 1 m, on the corners of the building stops it from climbing.',
              ],
            },
          ],
        },
        {
          heading: 'Raccoon rabies in December 2026',
          blocks: [
            'In December 2024, Quebec found its first case since 2015. By November 13, 2026, the count was [502](https://www.quebec.ca/nouvelles/actualites/details/lutte-contre-la-rage-du-raton-laveur-linterdiction-de-transporter-certains-animaux-et-les-restrictions-liees-a-leur-rehabilitation-sont-prolongees-et-etendues-73292) (notice in French), in Estrie, Montérégie and Centre-du-Québec. The [government page](https://www.quebec.ca/en/agriculture-environment-and-natural-resources/animal-health/animal-diseases/list-animal-diseases/rabies-in-animals/rabies-surveillance-operation), updated on December 15, says cases have increased a lot across Montérégie since March 2026 and threaten the South Shore and the island of Montreal.',
            'The [table of cases](https://www.quebec.ca/en/agriculture-environment-and-natural-resources/animal-health/animal-diseases/list-animal-diseases/rabies-in-animals), which runs to December 1, shows none in Montreal. The government adds that the virus can be present where nothing has been detected.',
            'Have your dog and cat vaccinated. Vaccine baits were left in parks in the Montreal area in August and September 2026. They look like a greenish ketchup packet. If you see one that is intact, leave it where it is. If it is pierced and you touched it, wash your hands and call 811.',
          ],
        },
        {
          heading: 'What is illegal, and who to call',
          blocks: [
            'It is "prohibited to capture, relocate or kill wild animals", says the [City of Montreal](https://montreal.ca/en/topics/birds-and-other-wild-animals). Quebec also bans transporting a live raccoon around the areas affected by rabies, including in Longueuil and Brossard. A person risks a fine of [$1,000 to $25,000](https://www.quebec.ca/en/news/actualites/detail/moving-raccoon-bad-idea). The ban runs until February 5, 2027 and could be extended.',
            {
              list: [
                'Bite, scratch or saliva on a wound: wash with soap and water for 10 to 15 minutes, then call Info-Santé at 811 right away.',
                'Saliva in the eyes, nose or mouth: rinse for several minutes under running water, without soap, then call 811.',
                'Bitten dog or cat: wear gloves to touch it and call the vet.',
                'Injured raccoon in Montreal: Proanima, 514 379-2525, according to the [City](https://montreal.ca/en/report-animal-injured-or-danger).',
                'Sick, dead or strange raccoon: Quebec government, 1 877 346-6763, weekdays from 8:30 a.m. to noon and 1 p.m. to 4:30 p.m. On Wednesdays the line opens at 10 a.m.',
                'Advice about a family in the roof: [SOS Miss Dolittle](https://sosmissdolittle.com/faq/), 418 561-2484.',
              ],
            },
            'For roof repairs, a wildlife control company can help. Ask what permit it holds and how it follows the City rule.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Is it normal to see a raccoon in the daytime?',
          answer: 'Yes, it happens in cities, even though raccoons are mostly out at night. Watch how it behaves. If it is aggressive or walks badly, report it.',
        },
        {
          question: 'How do I clean up its droppings on the deck?',
          answer: 'Do it soon. They can hold the eggs of a worm, and those eggs become infective after at least 2 to 4 weeks, according to the [CDC](https://www.cdc.gov/baylisascaris/prevention/index.html) in the United States. Wear disposable gloves, mist the droppings with water to keep the dust down and put everything in the garbage. Then pour boiling water on the surface.',
        },
        {
          question: 'Why did it roll up my new sod?',
          answer: 'In early summer, young raccoons learn to dig for insects. Hold the sod down with stakes until it roots. If there are grubs under it, see our guide to [Japanese beetles and grubs](guide/japanese-beetles).',
        },
        {
          question: 'Do repellents work?',
          answer: 'Rarely. The Quebec fact sheet calls them generally ineffective, except to get a raccoon out of a closed space right before you put up mesh.',
        },
      ],
    },
  },
};

export default raccoons;
