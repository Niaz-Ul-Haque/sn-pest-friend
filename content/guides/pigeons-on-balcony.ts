import type { Guide } from '../types';

const pigeonsOnBalcony: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'pigeons',
  related: ['pest/bird-mites', 'guide/who-pays-exterminator', 'guide/condo-pests', 'guide/mouse-or-rat-droppings', 'pest/rats'],
  sources: [
    { label: 'Santé Canada, pigeons', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/pigeons.html' },
    { label: 'Ville de Montréal, oiseaux et autres animaux sauvages', url: 'https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages' },
    { label: 'BC SPCA, Pigeons, wildlife control best practices (PDF)', url: 'https://spca.bc.ca/wp-content/uploads/best-practices-pigeons.pdf' },
    { label: 'Ville de Toronto, Pigeons', url: 'https://www.toronto.ca/community-people/animals-pets/pets-in-the-city/pigeons/' },
    { label: 'Environnement et Changement climatique Canada, oiseaux protégés au Canada', url: 'https://www.canada.ca/fr/environnement-changement-climatique/services/protection-legale-oiseaux-migrateurs/liste.html' },
    { label: "Centre canadien d'hygiène et de sécurité au travail, histoplasmose", url: 'https://www.cchst.ca/oshanswers/diseases/histopla.html' },
  ],
  text: {
    fr: {
      title: 'Pigeons sur le balcon : comment les éloigner',
      description: "Filet, pics ou tôle en pente : ce qu'un locataire peut poser à Montréal, ce qui est interdit, quoi faire d'un nid et comment nettoyer les fientes.",
      cardText: "Ce qui les tient loin du balcon, ce que la Ville interdit et quoi faire d'un nid.",
      heading: 'Des pigeons ont adopté votre balcon',
      summary: "Enlevez la nourriture, l'eau et les brindilles, puis fermez le devant du balcon avec un filet à mailles fines. S'il y a déjà des œufs ou des petits, ne touchez pas au nid et attendez pour le filet. À Montréal, il est interdit de tuer ou d'attraper un pigeon.",
      sections: [
        {
          heading: 'Enlevez ce qui les attire',
          blocks: [
            {
              list: [
                "Ne laissez ni pain, ni graines, ni nourriture d'animal sur le balcon, et fermez bien les poubelles.",
                "Videz les soucoupes et tout ce qui garde de l'eau.",
                "Jetez les brindilles dès qu'elles apparaissent. Un pigeon abandonne l'endroit après plusieurs tentatives de nid ratées, selon l'[Ontario](https://www.ontario.ca/fr/page/eviter-et-gerer-les-conflits-avec-les-oiseaux).",
                "Rangez les boîtes et les vieux pots. Ça fait un coin de moins où nicher.",
              ],
            },
            "Nourrir les pigeons est interdit à Montréal. L'amende est d'[au moins 300 $](https://montreal.ca/articles/nourrir-un-animal-sauvage-pourrait-vous-couter-cher-16211). Les graines tombées nourrissent aussi les [rats](pest/rats).",
          ],
        },
        {
          heading: 'Ce que vous pouvez poser',
          blocks: [
            {
              table: {
                caption: 'Les moyens vendus contre les pigeons',
                head: ['Moyen', "Ce qu'il vaut"],
                rows: [
                  ['Filet à mailles fines devant le balcon', "Ferme l'accès au complet. [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/pigeons.html) le conseille"],
                  ['Tôle inclinée à 45° sur la rampe ou le rebord', 'Le pigeon ne peut plus se percher. La [Ville de Toronto](https://www.toronto.ca/community-people/animals-pets/pets-in-the-city/pigeons/) la suggère'],
                  ['Pics sur un rebord', "Santé Canada les suggère sur un rebord ou un toit plat. Mal posés, ils ne servent à rien, prévient la [SPCA de la Colombie-Britannique](https://spca.bc.ca/wp-content/uploads/best-practices-pigeons.pdf)"],
                  ['Rubans brillants, moulinets, faux hibou', "Aident un temps. Déplacez-les souvent, sinon les pigeons s'y habituent"],
                  ['Bruit et cris enregistrés', 'Peu pratiques en ville, dit Santé Canada'],
                  ['Gel ou pâte collante', "Santé Canada le mentionne et demande de vérifier le numéro d'homologation sur l'étiquette. La SPCA de la Colombie-Britannique ne le recommande pas"],
                ],
              },
            },
            "Avant de fixer un filet, regardez qu'aucun oiseau n'est derrière. Si vous louez, demandez l'accord écrit du propriétaire avant de percer quoi que ce soit. En condo, vérifiez d'abord la déclaration de copropriété. Le guide sur les [parasites en condo](guide/condo-pests) dit quoi y chercher.",
          ],
        },
        {
          heading: 'Ce qui est interdit ici',
          blocks: [
            "La [Ville de Montréal](https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages) nomme les pigeons parmi ses animaux sauvages, et sa règle est courte : « Il est interdit de capturer, de relocaliser ou de tuer les animaux sauvages. » Oubliez donc le poison, la cage et la carabine à plomb.",
          ],
        },
        {
          heading: 'Un nid, des œufs ou des petits',
          blocks: [
            "Regardez d'abord de quel oiseau il s'agit. Le pigeon biset mesure de 32 à 37 cm et porte deux barres noires sur ses ailes gris pâle. Il n'est pas dans la [liste fédérale des oiseaux migrateurs protégés](https://www.canada.ca/fr/environnement-changement-climatique/services/protection-legale-oiseaux-migrateurs/liste.html). La tourterelle triste y est, et déranger son nid occupé est illégal.",
            "Le Québec a sa propre loi sur la faune. Elle interdit de déranger ou de détruire les œufs et le nid d'un animal, selon ce [résumé des Nations unies](https://leap.unep.org/en/countries/ca/national-legislation/act-respecting-conservation-and-development-wildlife-rsq-cc-611) (en anglais). La Ville de Montréal écrit que les animaux sauvages, pigeons compris, sont protégés par cette loi. Il y a une exception quand vous ne pouvez pas empêcher l'animal d'endommager votre propriété. Avant d'enlever un nid, même vide, demandez au [ministère responsable de la faune](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/quoi-faire-presence-animaux-sauvages-propriete) si vous pouvez le faire, au 1 877 346-6763.",
            "S'il y a des petits, le plus simple est d'attendre qu'ils s'envolent. Si le ministère vous permet d'enlever le nid vide, posez le filet le jour même, avant une autre ponte.",
          ],
        },
        {
          heading: 'Nettoyer les fientes sans soulever de poussière',
          blocks: [
            "Les fientes peuvent contenir des champignons qui causent l'histoplasmose et la cryptococcose. Selon Santé Canada, la plupart des infections d'histoplasmose passent inaperçues ou restent légères, et une personne en bonne santé a très peu de chances d'attraper la cryptococcose. Le risque est plus grand pour une personne dont le système immunitaire est affaibli, alors laissez quelqu'un d'autre nettoyer si c'est votre cas.",
            {
              steps: [
                'Fermez la porte et les fenêtres qui donnent sur le balcon.',
                "Mettez des gants et mouillez bien les fientes. L'eau [garde la poussière au sol](https://www.cchst.ca/oshanswers/diseases/histopla.html).",
                'Ramassez-les humides avec du papier ou une raclette. Ne balayez pas à sec.',
                'Fermez le sac, jetez-le et lavez-vous les mains.',
              ],
            },
            "Devant une épaisse couche, ne le faites pas vous-même. Le Centre canadien d'hygiène et de sécurité au travail recommande aux travailleurs un appareil respiratoire à filtre HEPA, et c'est un travail pour une entreprise équipée.",
          ],
        },
        {
          heading: 'Qui appeler, et qui paie',
          blocks: [
            {
              list: [
                "Pigeon blessé : Proanima, au 514 379-2525, selon la [Ville](https://montreal.ca/signaler-un-animal-blesse-ou-en-danger).",
                "Filet ou gros nettoyage : une entreprise spécialisée en faune. Demandez-lui quel permis elle détient et comment elle respecte la règle de la Ville.",
                "Logement loué : avisez le propriétaire par écrit, avec des photos. Le guide sur [qui paie l'exterminateur](guide/who-pays-exterminator) explique la suite.",
              ],
            },
            "On s'occupe des insectes et des rongeurs, pas des pigeons. Si des bestioles minuscules entrent chez vous après le départ d'un nid, lisez la page sur les [acariens d'oiseaux](pest/bird-mites). Si les crottes sont en forme de grain, comparez-les à celles de [souris et de rats](guide/mouse-or-rat-droppings).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Un pigeon est entré dans mon appartement. Que faire?',
          answer: "Éteignez les lumières et ouvrez toutes les fenêtres. Il sortira de lui-même, dit le gouvernement de l'Ontario. Au besoin, guidez-le doucement avec un balai.",
        },
        {
          question: 'Est-ce que les fientes abîment le balcon?',
          answer: "Oui. Elles sont acides et rongent le métal et la pierre, selon Santé Canada. Nettoyez-les régulièrement, avant qu'elles s'accumulent.",
        },
        {
          question: 'Les pigeons nichent-ils seulement au printemps?',
          answer: "Non. Selon la SPCA de la Colombie-Britannique, ils peuvent se reproduire toute l'année, avec un sommet au printemps et en été. Regardez derrière le filet et sous les meubles même en hiver.",
        },
      ],
    },
    en: {
      title: 'Pigeons on the balcony: how to keep them away',
      description: 'Netting, spikes or sloped metal: what a tenant can put up in Montreal, what is illegal, what to do about a nest and how to clean the droppings.',
      cardText: 'What keeps them off the balcony, what the City prohibits and what to do about a nest.',
      heading: 'Pigeons have picked your balcony',
      summary: 'Take away the food, water and twigs, then close the front of the balcony with fine netting. If there are already eggs or chicks, leave the nest alone and hold off on the net. In Montreal it is illegal to kill or catch a pigeon.',
      sections: [
        {
          heading: 'Take away what draws them',
          blocks: [
            {
              list: [
                'Leave no bread, seed or pet food on the balcony, and keep the garbage shut.',
                'Empty plant saucers and anything else that holds water.',
                'Throw out twigs as soon as they show up. Pigeons give up on a spot after several failed nests, according to [Ontario](https://www.ontario.ca/page/preventing-and-managing-conflicts-birds).',
                'Put away boxes and old pots. That is one less corner to nest in.',
              ],
            },
            'Feeding pigeons is prohibited in Montreal. The fine is [at least $300](https://montreal.ca/en/articles/feeding-wild-animal-could-cost-you-lot-16211). Spilled seed feeds [rats](pest/rats) too.',
          ],
        },
        {
          heading: 'What you can put up',
          blocks: [
            {
              table: {
                caption: 'Products sold to deter pigeons',
                head: ['Method', 'What it is worth'],
                rows: [
                  ['Fine netting across the front', 'Closes the balcony off completely. [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/pigeons.html) suggests it'],
                  ['Metal flashing at 45 degrees on the rail or ledge', 'Pigeons can no longer perch. The [City of Toronto](https://www.toronto.ca/community-people/animals-pets/pets-in-the-city/pigeons/) suggests it'],
                  ['Spikes on a ledge', 'Health Canada suggests them on a ledge or a flat roof. Badly placed, they do nothing, warns the [BC SPCA](https://spca.bc.ca/wp-content/uploads/best-practices-pigeons.pdf)'],
                  ['Shiny tape, pinwheels, a fake owl', 'Help for a while. Move them often, or the pigeons get used to them'],
                  ['Noise and recorded calls', 'Not very practical in a city, says Health Canada'],
                  ['Sticky gel or paste', 'Health Canada mentions it and says to check for the registration number on the label. The BC SPCA does not recommend it'],
                ],
              },
            },
            'Before you fasten a net, look behind it for birds. If you rent, get your landlord\'s written permission before you drill into anything. In a condo, read the declaration of co-ownership first. Our guide to [pests in a condo](guide/condo-pests) says what to look for.',
          ],
        },
        {
          heading: 'What is illegal here',
          blocks: [
            'The [City of Montreal](https://montreal.ca/en/topics/birds-and-other-wild-animals) lists pigeons among its wild animals, and its rule is short: it is "prohibited to capture, relocate or kill wild animals". So forget poison, cages and pellet guns.',
          ],
        },
        {
          heading: 'A nest, eggs or chicks',
          blocks: [
            'First, check which bird it is. A rock pigeon is 32 to 37 cm long, with two black bars on its pale grey wings. It is not on the [federal list of protected migratory birds](https://www.canada.ca/en/environment-climate-change/services/migratory-birds-legal-protection/list.html). The mourning dove is, and disturbing its nest while it is in use is illegal.',
            'Quebec has its own wildlife law. It prohibits disturbing or destroying the eggs and nest of an animal, according to this [United Nations summary](https://leap.unep.org/en/countries/ca/national-legislation/act-respecting-conservation-and-development-wildlife-rsq-cc-611). The City of Montreal writes that wild animals, pigeons included, are protected under this law. There is an exception when you cannot keep the animal from damaging your property. Before you take down a nest, even an empty one, ask the [Quebec wildlife ministry](https://www.quebec.ca/en/agriculture-environnement-et-ressources-naturelles/biodiversite/wildlife/living-with-wildlife/wild-animals-on-your-property) whether you can, at 1 877 346-6763.',
            'If there are chicks, the simplest thing is to wait until they fly off. If the ministry lets you take down the empty nest, put the net up the same day, before more eggs are laid.',
          ],
        },
        {
          heading: 'Cleaning droppings without raising dust',
          blocks: [
            'Droppings can hold fungi that cause histoplasmosis and cryptococcosis. Health Canada says most histoplasmosis infections have no symptoms or stay mild, and that a healthy person is very unlikely to get cryptococcosis. The risk is higher for someone with a weakened immune system, so have another person do the cleaning if that is you.',
            {
              steps: [
                'Close the door and windows that open onto the balcony.',
                'Put on gloves and soak the droppings. Water [keeps the dust down](https://www.ccohs.ca/oshanswers/diseases/histopla.html).',
                'Pick them up damp, with paper or a scraper. Do not sweep them dry.',
                'Close the bag, throw it out and wash your hands.',
              ],
            },
            'If the layer is thick, do not do it yourself. The Canadian Centre for Occupational Health and Safety tells workers to use a respirator with a HEPA filter, and that is a job for a company with the equipment.',
          ],
        },
        {
          heading: 'Who to call, and who pays',
          blocks: [
            {
              list: [
                'Injured pigeon: Proanima, 514 379-2525, according to the [City](https://montreal.ca/en/report-animal-injured-or-danger).',
                'Netting or a big cleanup: a wildlife control company. Ask what permit it holds and how it follows the City rule.',
                'Rented home: tell your landlord in writing, with photos. Our guide on [who pays the exterminator](guide/who-pays-exterminator) covers what comes next.',
              ],
            },
            'We treat insects and rodents, not pigeons. If tiny bugs come inside after a nest empties, read our page on [bird mites](pest/bird-mites). If the droppings are shaped like grains, compare them with [mouse and rat droppings](guide/mouse-or-rat-droppings).',
          ],
        },
      ],
      faqs: [
        {
          question: 'A pigeon got into my apartment. What do I do?',
          answer: 'Turn off the lights and open all the windows. It should leave on its own, says the Ontario government. If it needs help, guide it gently with a broom.',
        },
        {
          question: 'Do droppings damage the balcony?',
          answer: 'Yes. They are acidic and eat away at metal and stone, according to Health Canada. Clean them off regularly, before they pile up.',
        },
        {
          question: 'Do pigeons only nest in spring?',
          answer: 'No. The BC SPCA says they can breed all year, mostly in spring and summer. Look behind the net and under the furniture even in winter.',
        },
      ],
    },
  },
};

export default pigeonsOnBalcony;
