import type { Area } from '../types';

const ahuntsic: Area = {
  updated: '2026-12-25',
  pests: ['house-flies', 'carpenter-ants', 'silverfish', 'mice', 'cockroaches', 'ticks'],
  nearby: ['villeray', 'montreal-nord', 'saint-laurent'],
  sources: [
    { label: 'Ville de Montréal, fréquence de la collecte des ordures ménagères', url: 'https://montreal.ca/articles/evolution-de-la-frequence-des-collectes-dordures-menageres-en-arrondissement-115235' },
    { label: "Ville de Montréal, évaluation du patrimoine urbain d'Ahuntsic-Cartierville", url: 'https://ville.montreal.qc.ca/pls/portal/docs/page/patrimoine_urbain_fr/media/documents/01_evaluation_patrimoine_ahu.pdf' },
    { label: 'Ville de Montréal, crue des eaux à Ahuntsic-Cartierville', url: 'https://montreal.ca/articles/crue-des-eaux-ahuntsic-cartierville-la-reference-65614' },
    { label: "Ville de Montréal, ménages et logements d'Ahuntsic-Cartierville en 2021", url: 'https://donnees.montreal.ca/dataset/8e35e633-cec1-44c2-9a88-8aca9f41e3fd/resource/1f46fb15-6a73-45eb-add1-3b2fcad40bf5/download/ahuntsic-cartierville.html' },
    { label: 'Ville de Montréal, demander une inspection dans un logement (Ahuntsic-Cartierville)', url: 'https://montreal.ca/demander-une-inspection-dans-un-logement?arrondissement=AC' },
    { label: 'Ville de Montréal, travaux du boulevard Henri-Bourassa', url: 'https://montreal.ca/articles/le-boulevard-henri-bourassa-un-corridor-de-mobilite-durable-69003' },
  ],
  text: {
    fr: {
      title: 'Exterminateur Ahuntsic et Cartierville : maisons et plex',
      description: 'Ordures aux deux semaines à Ahuntsic, vieilles galeries du boulevard Gouin, sous-sols après la crue à Cartierville : quoi surveiller. 514 582-4400.',
      heading: 'Exterminateur à Ahuntsic, à Cartierville et au Sault-au-Récollet',
      summary: "Depuis octobre 2026, bien des maisons et des petits immeubles d'Ahuntsic gardent leurs ordures deux semaines. Fermez le bac et sortez les restes de table chaque semaine dans le bac brun. Si des souris ou des mouches sont déjà entrées, appelez-nous au 514 582-4400.",
      facts: [
        { label: 'Distance', value: "Environ 20 km de LaSalle au métro Henri-Bourassa ou à l'Hôpital du Sacré-Cœur" },
        { label: 'Ordures', value: "Aux 2 semaines à Ahuntsic et au Sault-au-Récollet, jusqu'à 8 logements" },
        { label: 'Bac brun', value: 'Chaque semaine' },
        { label: 'Avis au propriétaire', value: 'Par écrit, le plus vite possible' },
      ],
      sections: [
        {
          heading: 'Deux semaines entre les collectes',
          blocks: [
            "Le nouvel horaire touche les maisons et les immeubles de 8 logements et moins des districts d'Ahuntsic et du Sault-au-Récollet. Saint-Sulpice et Bordeaux-Cartierville suivront en octobre 2027. S'il y a un commerce dans l'immeuble, ou 9 logements et plus, la collecte reste hebdomadaire.",
            "La Ville a livré des bacs gratuits, mais elle ramasse encore les sacs. Un sac qui passe douze jours au pied d'un mur est facile à percer. Quelques habitudes aident :",
            {
              list: [
                "Gardez les sacs dans le bac, couvercle fermé, et placez-le loin de la porte et de l'escalier.",
                "Mettez la viande, les os et les restes cuits au bac brun, que la Ville vide chaque semaine. En été, les œufs de [mouches](pest/house-flies) éclosent en moins d'une journée.",
                "Rincez le fond du bac après la collecte. S'il y a des vers blancs, suivez le guide sur les [asticots](guide/compost-bin-maggots).",
              ],
            },
            "Un bac renversé la nuit fait plutôt penser à un [raton laveur](guide/raccoons). On ne s'occupe pas de la faune, mais le guide explique comment attacher le couvercle.",
          ],
        },
        {
          heading: 'Vieilles galeries sur Gouin, sous-sols près de la rivière',
          blocks: [
            "Le long du boulevard Gouin, il reste des maisons de village, d'anciennes résidences d'été et de petits chalets, parfois avec de grandes galeries. Regardez les endroits où le bois touche la terre : première marche, poteaux, treillis. De la sciure fine au même endroit deux jours de suite peut venir de [fourmis charpentières](pest/carpenter-ants).",
            "L'arrondissement surveille la crue de la rivière chaque printemps. En 2026, du côté de Cartierville, des digues de sacs de sable longeaient des rues comme Crevier, Cousineau et Du Ruisseau, et le retour à la normale a été annoncé le 21 mai. Si l'eau est entrée chez vous, laissez sécher les murs avant de reposer le gypse. Un sous-sol qui reste humide convient aussi aux [poissons d'argent](pest/silverfish), qu'on aperçoit la nuit près du drain ou des boîtes de papier.",
          ],
        },
        {
          heading: 'Un mur mitoyen à Ahuntsic Ouest, un tuyau qui coule à Cartierville',
          blocks: [
            "Dans [Ahuntsic Ouest](https://montreal.ca/apropos/ahuntsic-cartierville), la Ligue ouvrière catholique a construit des maisons jumelées en brique rouge dans les années 1950 et 1960. Les deux moitiés partagent un mur. Si vous entendez gratter le soir, demandez à la personne d'à côté si elle l'entend aussi, puis comparez où sont les crottes. Si les deux ménages sont d'accord, demandez une inspection des deux côtés, car des [souris](pest/mice) passent peut-être par les mêmes trous de tuyaux.",
            "En 2021, 9,5 % des logements de Cartierville avaient besoin de réparations majeures, une catégorie qui comprend la plomberie défectueuse. Un tuyau qui coule sous l'évier donne à boire aux [coquerelles](pest/cockroaches). Signalez la fuite et les insectes dans le même message au propriétaire.",
          ],
        },
        {
          heading: 'Les travaux du boulevard Henri-Bourassa',
          blocks: [
            "Entre la rue Lajeunesse et l'avenue des Récollets, les travaux sur les conduites d'eau et d'égout ont été faits en 2025. Le reste du projet doit finir au printemps 2027, selon la page de la Ville du 29 octobre 2026.",
            "Si votre immeuble donne sur ce tronçon, jetez un œil au sous-sol : un vieux tuyau coupé et laissé ouvert, une grille de drain qui manque, de la terre fraîche au pied du mur. Prenez des photos. Le guide [un rat dans la toilette](guide/rat-in-toilet) dit quoi faire si un rat arrive par la plomberie.",
          ],
        },
      ],
      faqs: [
        {
          question: "Mon propriétaire à Cartierville dit qu'il va s'en occuper le mois prochain. Je fais quoi?",
          answer: "Pour votre arrondissement, la Ville ne fixe pas de nombre de jours. Elle parle d'agir dans les meilleurs délais, et vous pouvez l'appeler au 311 si rien ne bouge rapidement. Répondez par écrit avec la date, les pièces touchées et des photos. Si vous pensez aller au Tribunal administratif du logement, envoyez la même lettre par courrier recommandé. Pour faire la demande à la Ville en personne, joignez d'abord le comptoir des permis.",
        },
        {
          question: 'Mon chien se promène au Bois-de-Saraguay. Faut-il le vérifier au retour?',
          answer: "Oui, dès qu'il fait 4 °C et que la neige ne couvre pas le sol, car les [tiques](pest/ticks) peuvent alors s'accrocher. Le [parc](https://montreal.ca/lieux/parc-nature-du-bois-de-saraguay) a 96 hectares de forêt et de marécages, et la laisse y est obligatoire. Passez la main dans le cou, les oreilles et les aisselles du chien, puis examinez-vous aussi. Le guide [enlever une tique](guide/remove-tick) montre le geste. Le risque de maladie de Lyme est très faible si elle est retirée en moins de 24 heures.",
        },
        {
          question: "J'ai un atelier rue Chabanel. Que faire si des papillons sortent des rouleaux de tissu?",
          answer: "Isolez le rouleau dans un grand sac et lisez la composition. Les larves de la [mite de vêtements](pest/clothes-moths) mangent la laine, la soie et le feutre. Si vous n'avez que du polyester, il s'agit probablement d'un autre insecte, alors gardez-en un pour nous le montrer. On inspecte aussi les [locaux commerciaux](commercial).",
        },
      ],
    },
    en: {
      title: 'Exterminator in Ahuntsic and Cartierville: houses, plexes',
      description: 'Garbage every two weeks in Ahuntsic, old porches on Gouin, basements after the spring flood in Cartierville: what to watch for. Call 514 582-4400.',
      heading: 'Exterminator in Ahuntsic, Cartierville and Sault-au-Récollet',
      summary: 'Since October 2026, many houses and small buildings in Ahuntsic keep their garbage for two weeks. Close the bin, and put food scraps out every week in the brown one. If mice or flies are already inside, call us at 514 582-4400.',
      facts: [
        { label: 'Distance', value: 'About 20 km from LaSalle to Henri-Bourassa metro or Sacré-Cœur hospital' },
        { label: 'Garbage', value: 'Every 2 weeks in Ahuntsic and Sault-au-Récollet, up to 8 units' },
        { label: 'Brown bin', value: 'Every week' },
        { label: 'Notice to landlord', value: 'In writing, as soon as you can' },
      ],
      sections: [
        {
          heading: 'Two weeks between pickups',
          blocks: [
            'The new schedule covers houses and buildings of 8 units or fewer in the Ahuntsic and Sault-au-Récollet districts. Saint-Sulpice and Bordeaux-Cartierville follow in October 2027. Buildings that include a business, or that have 9 units or more, keep weekly pickup.',
            'The city delivered free bins, but it still takes bags. A bag that sits against a wall for twelve days is easy to tear open. A few habits help:',
            {
              list: [
                'Keep bags inside the bin with the lid closed, away from the door and the stairs.',
                'Put meat, bones and cooked leftovers in the brown bin, which the city empties every week. In summer, [house fly](pest/house-flies) eggs hatch in less than a day.',
                'Rinse the bottom of the bin after pickup. If you find white worms, follow our guide to [maggots](guide/compost-bin-maggots).',
              ],
            },
            'If the bin gets knocked over at night, suspect a [raccoon](guide/raccoons). We do not handle wildlife, but the guide explains how to strap the lid down.',
          ],
        },
        {
          heading: 'Old porches on Gouin, basements near the river',
          blocks: [
            'Boulevard Gouin still has village houses, former summer homes and small cottages, some with wide porches. Look wherever wood touches soil: the bottom step, the posts, the lattice. Fine sawdust in the same spot two days in a row may come from [carpenter ants](pest/carpenter-ants).',
            'The borough watches the river for flooding every spring. In 2026, on the Cartierville side, sandbag dikes ran along streets such as Crevier, Cousineau and Du Ruisseau, and the return to normal was announced on May 21. If water got into your house, let the walls dry before you put drywall back. A basement that stays damp also suits [silverfish](pest/silverfish), which you may see at night near the drain or boxes of paper.',
          ],
        },
        {
          heading: 'A shared wall in Ahuntsic Ouest, a leaky pipe in Cartierville',
          blocks: [
            "In [Ahuntsic Ouest](https://montreal.ca/apropos/ahuntsic-cartierville) (in French), a Catholic workers' league built red brick semi-detached houses in the 1950s and 1960s. The two halves share a wall. If you hear scratching in the evening, ask next door whether they hear it too, then compare where the droppings are. If both households agree, ask for an inspection of both sides, because [mice](pest/mice) may be using the same pipe holes.",
            'In 2021, 9.5% of homes in Cartierville needed major repairs, a category that includes faulty plumbing. A leak under the sink gives [cockroaches](pest/cockroaches) water to drink. Report the leak and the insects to your landlord in the same message.',
          ],
        },
        {
          heading: 'The work on boulevard Henri-Bourassa',
          blocks: [
            'Between rue Lajeunesse and avenue des Récollets, the work on the water and sewer pipes was done in 2025. The rest of the project should finish in spring 2027, according to the city page dated October 29, 2026.',
            'If your building faces that stretch, take a look at the basement for an old pipe that was cut and left open, a missing drain grate or fresh dirt along the wall. Take pictures. Our guide on [a rat in the toilet](guide/rat-in-toilet) says what to do if a rat comes up through the plumbing.',
          ],
        },
      ],
      faqs: [
        {
          question: 'My landlord in Cartierville says it will be dealt with next month. What do I do?',
          answer: 'The city sets no number of days for your borough. It asks landlords to act as soon as possible, and you can call 311 if nothing happens quickly. Answer in writing with the date, the rooms affected and photos. If you may end up at the rental board (TAL), send the same letter by registered mail. To file with the city in person, contact the permit counter first.',
        },
        {
          question: 'My dog walks in Bois-de-Saraguay. Should I check for ticks afterward?',
          answer: "Yes, any time it is 4 °C or warmer and the ground is not covered in snow, because [ticks](pest/ticks) can latch on then. The [park](https://montreal.ca/en/places/parc-nature-du-bois-de-saraguay) has 96 hectares of forest and marsh, and dogs must be on a leash. Run your hand over the dog's neck, ears and armpits, then check yourself too. Our guide shows [how to remove a tick](guide/remove-tick). The risk of Lyme disease is very low if it comes off within 24 hours.",
        },
        {
          question: 'I have a workshop on Chabanel. What if moths come out of the fabric rolls?',
          answer: 'Seal the roll in a large bag and read what it is made of. [Clothes moth](pest/clothes-moths) larvae eat wool, silk and felt. If you only stock polyester, it is probably another insect, so keep one to show us. We inspect [commercial spaces](commercial) too.',
        },
      ],
    },
  },
};

export default ahuntsic;
