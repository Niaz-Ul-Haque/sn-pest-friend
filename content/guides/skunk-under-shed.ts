import type { Guide } from '../types';

const skunkUnderShed: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'skunks',
  related: ['guide/rat-burrows', 'guide/japanese-beetles', 'guide/raccoons', 'guide/keep-rats-away', 'pest/rats'],
  sources: [
    { label: 'Gouvernement du Québec, mouffette rayée', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/mouffette-rayee' },
    { label: 'Gouvernement du Québec, animaux sauvages sur votre propriété', url: 'https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/quoi-faire-presence-animaux-sauvages-propriete' },
    { label: 'Ville de Montréal, oiseaux et autres animaux sauvages', url: 'https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages' },
    { label: 'SOS Miss Dolittle, moufettes', url: 'https://sosmissdolittle.com/animal-blesse-quoi-faire/moufette-blessee/' },
    { label: 'Cornell University College of Veterinary Medicine, skunked dogs', url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/what-do-when-your-dog-gets-skunked' },
    { label: 'Internet Center for Wildlife Damage Management, Skunks', url: 'https://icwdm.org/species/carnivores/skunks/skunk-damage-prevention-and-control-methods/' },
  ],
  text: {
    fr: {
      title: 'Mouffette sous le cabanon ou le balcon : que faire',
      description: 'Quand fermer le trou, comment vérifier que le terrier est vide, ce que Montréal interdit et comment laver un chien arrosé par une mouffette.',
      cardText: 'Attendre ou fermer le trou selon le mois, et laver un chien arrosé.',
      heading: "Une mouffette s'est installée chez vous",
      summary: "Une mouffette sous le cabanon y dort le jour et sort la nuit. De mai à la fin de l'été, laissez le trou ouvert, parce qu'il peut y avoir des petits. À l'automne, vérifiez avec de la farine que le terrier est vide, puis posez un grillage.",
      sections: [
        {
          heading: 'Fermer ou attendre, selon le mois',
          blocks: [
            {
              table: {
                caption: "L'année d'une mouffette sous un cabanon",
                head: ['Mois', 'Ce qui se passe', 'Quoi faire'],
                rows: [
                  ['Mars et avril', "L'accouplement se fait surtout en mars", 'Si le trou est vide, fermez-le avant mai'],
                  ['Mai et juin', 'Les petits naissent et restent au terrier', 'Ne bouchez rien'],
                  ['Juillet et août', 'Les petits sortent la nuit avec leur mère', 'Attendez encore'],
                  ['Septembre à novembre', "Les jeunes se dispersent vers la fin de l'été", 'Faites le test de la farine, puis posez le grillage'],
                  ['Décembre à février', "Elle passe une partie de l'hiver au terrier", 'Attendez le printemps pour fermer'],
                ],
              },
            },
            "Les dates viennent de la [fiche du Québec](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/mouffette-rayee), du refuge [SOS Miss Dolittle](https://sosmissdolittle.com/animal-blesse-quoi-faire/moufette-blessee/) et, pour l'hiver, de [CAA-Québec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-mouffette-rayee).",
            "Mesurez le trou. S'il fait moins de 10 cm de large, ce n'est probablement pas une mouffette (ou moufette, les deux s'écrivent). Comparez-le à un [terrier de rat](guide/rat-burrows). On s'occupe des [rats](pest/rats), mais pas des mouffettes.",
          ],
        },
        {
          heading: 'Vérifier que le terrier est vide, puis le fermer',
          blocks: [
            "Si une mouffette s'en sert encore, appelez d'abord le ministère responsable de la faune au 1 877 346-6763. La loi québécoise protège sa tanière, comme on l'explique plus bas.",
            {
              steps: [
                "Bloquez tous les accès sauf un, avec du grillage ou de la tôle.",
                "En fin de journée, étendez de la farine devant le dernier trou.",
                "Regardez les pistes une fois la nuit tombée. Quand elles montrent que la mouffette est sortie, fermez ce trou avant qu'elle revienne dormir.",
                "Prenez un grillage à mailles de 5 cm ou moins. Enterrez le bas à environ 15 cm et repliez-le en L vers l'extérieur, sur 40 à 50 cm.",
              ],
            },
            "Une porte à sens unique évite de guetter la nuit. L'animal la pousse pour sortir et ne peut plus rentrer. L'[ICWDM](https://icwdm.org/species/carnivores/skunks/skunk-damage-prevention-and-control-methods/), un site américain sur les dommages causés par la faune, en montre une sur un terrier de mouffette. Faites-la poser par une entreprise spécialisée en faune, et jamais quand il y a des petits.",
            "Les répulsifs ont souvent un effet limité, selon la fiche du Québec. Dépensez plutôt pour le grillage. Rentrez la nourriture du chat le soir et fermez bien les poubelles, ce qui aide aussi à [éloigner les rats](guide/keep-rats-away).",
          ],
        },
        {
          heading: 'Ce que Montréal interdit, et qui appeler',
          blocks: [
            "« Il est interdit de capturer, de relocaliser ou de tuer les animaux sauvages », écrit la [Ville de Montréal](https://montreal.ca/sujets/oiseaux-et-autres-animaux-sauvages), et la mouffette est dans sa liste. La loi québécoise sur la faune interdit aussi de déranger ou de détruire la [tanière d'un animal](https://leap.unep.org/en/countries/ca/national-legislation/act-respecting-conservation-and-development-wildlife-rsq-cc-611) (résumé en anglais), alors n'inondez pas et n'enfumez pas le trou. Elle prévoit une exception quand vous ne pouvez pas empêcher l'animal d'endommager votre propriété. Demandez donc au ministère avant de fermer un terrier qui sert encore.",
            "Sur la Rive-Sud, à Longueuil et à Brossard entre autres, il est aussi interdit de transporter une mouffette vivante [jusqu'au 5 février 2027](https://www.quebec.ca/nouvelles/actualites/details/lutte-contre-la-rage-du-raton-laveur-linterdiction-de-transporter-certains-animaux-et-les-restrictions-liees-a-leur-rehabilitation-sont-prolongees-et-etendues-73292), à cause de la rage du raton laveur. L'interdiction pourrait être prolongée.",
            {
              list: [
                "Pour un conseil, appelez [SOS Miss Dolittle](https://sosmissdolittle.com/faq/) au 418 561-2484. C'est gratuit.",
                "Pour une mouffette blessée à Montréal, appelez Proanima au 514 379-2525. C'est le numéro que [donne la Ville](https://montreal.ca/signaler-un-animal-blesse-ou-en-danger).",
                "Pour une mouffette malade, morte ou qui agit bizarrement, appelez le gouvernement du Québec au 1 877 346-6763, du lundi au vendredi. Le reste du temps, il y a un [formulaire en ligne](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/signaler-animal-blesse-malade-mort).",
              ],
            },
          ],
        },
        {
          heading: 'Des trous dans la pelouse',
          blocks: [
            "De petits trous coniques dans le gazon peuvent être ceux d'une mouffette qui cherche des vers blancs, selon CAA-Québec. Tant qu'il y a des larves, elle a une raison de revenir. Le guide sur le [scarabée japonais et les vers blancs](guide/japanese-beetles) explique quand traiter.",
            "En attendant, l'[Ontario](https://www.ontario.ca/fr/page/prevention-et-gestion-des-conflits-entre-les-humains-et-les-petits-animaux) suggère d'étendre un grillage à poules à mailles de 2,5 cm à plat sur le gazon.",
          ],
        },
        {
          heading: "Le chien s'est fait arroser",
          blocks: [
            "Gardez-le dehors. S'il en a reçu dans les yeux ou dans la gueule, rincez les yeux à l'eau fraîche et appelez un vétérinaire tout de suite. Pour le poil, la [faculté vétérinaire de Cornell](https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/what-do-when-your-dog-gets-skunked) donne cette recette, prévue pour les chiens :",
            {
              list: [
                "Environ 950 ml de peroxyde d'hydrogène à 3 %",
                '1/4 de tasse de bicarbonate de soude',
                '1 ou 2 cuillères à thé de savon à vaisselle liquide',
              ],
            },
            {
              steps: [
                "Mettez des gants et de vieux vêtements. Mélangez le tout dans un bol ouvert, dehors.",
                "Appliquez dès que ça mousse, en évitant les yeux.",
                "Laissez agir 5 minutes et rincez bien à l'eau tiède. Recommencez si l'odeur reste.",
                "Jetez ce qui reste.",
              ],
            },
            "Ne préparez pas ce mélange d'avance et ne le versez jamais dans une bouteille fermée, parce qu'elle peut éclater. Il est inflammable, alors ne fumez pas à côté. Il pâlit aussi le poil noir et les tissus.",
            "Surveillez le chien pendant trois jours. S'il devient faible, ne mange plus ou a les gencives brunes, il doit voir un vétérinaire sans attendre.",
          ],
        },
      ],
      faqs: [
        {
          question: "Comment enlever l'odeur sur un mur ou des meubles de jardin?",
          answer: "La fiche du Québec suggère de l'eau de Javel ou du vinaigre, 1 partie pour 10 parties d'eau. Choisissez l'un ou l'autre et ne les mélangez jamais. [Santé Canada](https://recalls-rappels.canada.ca/fr/avis-rappel/reduisez-votre-risque-associe-gaz-toxiques-ne-melangez-jamais-javellisant-avec-autres) avertit que l'eau de Javel mêlée à un autre nettoyant peut dégager un gaz toxique. Le jus de tomate ne donne pas grand-chose.",
        },
        {
          question: 'Une mouffette est coincée dans ma margelle. Que faire?',
          answer: "Elle grimpe mal. Descendez doucement une planche en pente, avec des traverses à tous les 15 cm si vous pouvez, puis éloignez-vous. Elle devrait être partie au matin. Couvrez ensuite la margelle d'un treillis métallique.",
        },
        {
          question: "J'en vois une en plein jour. A-t-elle la rage?",
          answer: "Pas forcément. C'est normal de voir des jeunes jouer ou chercher à manger le jour. Une mouffette agressive, qui bave ou qui traîne les pattes arrière est suspecte. Restez loin et appelez le 1 877 346-6763.",
        },
        {
          question: "Et si elle m'a mordu ou griffé?",
          answer: "Lavez la plaie à l'eau et au savon de 10 à 15 minutes et appelez tout de suite Info-Santé au 811. Si sa salive a touché vos yeux, votre nez ou votre bouche, rincez plusieurs minutes à l'eau courante, sans savon, et appelez aussi. Si c'est votre chien ou votre chat qui s'est battu avec elle, appelez le vétérinaire.",
        },
      ],
    },
    en: {
      title: 'Skunk under the shed or deck: what to do',
      description: 'When to close the hole, how to check that the den is empty, what Montreal prohibits, and how to wash a dog that has been sprayed by a skunk.',
      cardText: 'Wait or close the hole, depending on the month, and how to wash a sprayed dog.',
      heading: 'A skunk has moved in under your shed',
      summary: 'A skunk under the shed sleeps there by day and goes out at night. From May to the end of summer, leave the hole open because there may be young inside. In the fall, use flour to check that the den is empty, then put up mesh.',
      sections: [
        {
          heading: 'Close the hole or wait, month by month',
          blocks: [
            {
              table: {
                caption: "A skunk's year under a shed",
                head: ['Month', 'What is going on', 'What to do'],
                rows: [
                  ['March and April', 'Mating, mostly in March', 'If the hole is empty, close it before May'],
                  ['May and June', 'The young are born and stay in the den', 'Block nothing'],
                  ['July and August', 'The young go out at night with their mother', 'Keep waiting'],
                  ['September to November', 'The young have split up around the end of summer', 'Do the flour test, then put up mesh'],
                  ['December to February', 'It spends part of the winter in the den', 'Wait for spring to close it'],
                ],
              },
            },
            'The dates come from the [Quebec fact sheet](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/animaux-sauvages-quebec/fiches-especes-fauniques/mouffette-rayee) (in French), the [SOS Miss Dolittle](https://sosmissdolittle.com/animal-blesse-quoi-faire/moufette-blessee/) wildlife refuge and, for winter, [CAA-Quebec](https://www.caaquebec.com/fr/conseils/entretenir-une-residence/guides/guide-des-animaux-envahissants/la-mouffette-rayee).',
            'Measure the hole. If it is less than 10 cm wide, it probably does not belong to a skunk. Compare it with a [rat burrow](guide/rat-burrows). We treat [rats](pest/rats), but we do not handle skunks.',
          ],
        },
        {
          heading: 'Check that the den is empty, then close it',
          blocks: [
            'If a skunk is still using it, call the Quebec wildlife ministry first at 1 877 346-6763. Quebec law protects its den, as we explain below.',
            {
              steps: [
                'Block every way in except one, using mesh or sheet metal.',
                'Late in the day, spread flour in front of the last hole.',
                'Look for tracks after dark. Once they show the skunk has gone out, close that hole before it comes back to sleep.',
                'Use mesh with openings of 5 cm or less. Bury the bottom about 15 cm deep and bend it outward in an L, 40 to 50 cm long.',
              ],
            },
            'A one-way door saves you the night watch. The animal pushes through to get out and cannot get back in. The [ICWDM](https://icwdm.org/species/carnivores/skunks/skunk-damage-prevention-and-control-methods/), an American site on wildlife damage, shows one fitted over a skunk den. Have a wildlife control company install it, and never while there are young.',
            'Repellents often have a limited effect, according to the Quebec fact sheet. Spend the money on mesh. Bring the cat food in at night and keep the bins shut, which also helps [keep rats away](guide/keep-rats-away).',
          ],
        },
        {
          heading: 'What Montreal prohibits, and who to call',
          blocks: [
            'It is "prohibited to capture, relocate or kill wild animals", says the [City of Montreal](https://montreal.ca/en/topics/birds-and-other-wild-animals), and skunks are on its list. Quebec wildlife law also forbids disturbing or destroying the [den of an animal](https://leap.unep.org/en/countries/ca/national-legislation/act-respecting-conservation-and-development-wildlife-rsq-cc-611), so do not flood the hole or smoke it out. It makes an exception when you cannot keep the animal from damaging your property. So ask the ministry before you close a den that is still in use.',
            'On the South Shore, including Longueuil and Brossard, transporting a live skunk is also illegal [until February 5, 2027](https://www.quebec.ca/nouvelles/actualites/details/lutte-contre-la-rage-du-raton-laveur-linterdiction-de-transporter-certains-animaux-et-les-restrictions-liees-a-leur-rehabilitation-sont-prolongees-et-etendues-73292) (notice in French) because of raccoon rabies. The ban could be extended.',
            {
              list: [
                'For advice, call [SOS Miss Dolittle](https://sosmissdolittle.com/faq/) at 418 561-2484. It is free.',
                'For an injured skunk in Montreal, call Proanima at 514 379-2525. That is the number the [City gives](https://montreal.ca/en/report-animal-injured-or-danger).',
                'For a skunk that is sick, dead or acting strangely, call the Quebec government at 1 877 346-6763, Monday to Friday. The rest of the time there is an [online form](https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/biodiversite/faune/cohabiter-animaux-sauvages/signaler-animal-blesse-malade-mort) (in French).',
              ],
            },
          ],
        },
        {
          heading: 'Holes in the lawn',
          blocks: [
            'Small cone-shaped holes in the grass may be from a skunk looking for white grubs, according to CAA-Quebec. As long as the grubs are there, it has a reason to come back. Our guide to [Japanese beetles and grubs](guide/japanese-beetles) explains when to treat.',
            'In the meantime, [Ontario](https://www.ontario.ca/page/preventing-and-managing-conflicts-small-animals) suggests laying chicken wire with one-inch openings flat on the lawn.',
          ],
        },
        {
          heading: 'Your dog got sprayed',
          blocks: [
            'Keep the dog outside. If it was hit in the eyes or mouth, rinse the eyes with cool water and call a vet right away. For the coat, [Cornell University\'s vet school](https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/what-do-when-your-dog-gets-skunked) gives this recipe, meant for dogs:',
            {
              list: [
                '1 quart (about 950 mL) of 3% hydrogen peroxide',
                '1/4 cup of baking soda',
                '1 or 2 teaspoons of liquid dish soap',
              ],
            },
            {
              steps: [
                'Put on gloves and old clothes. Mix everything in an open bowl, outdoors.',
                'Apply it as soon as it bubbles, and keep it out of the eyes.',
                'Leave it on for 5 minutes and rinse well with warm water. Repeat if the smell is still there.',
                'Throw out what is left.',
              ],
            },
            'Do not mix it ahead of time, and never pour it into a closed bottle, because the bottle can burst. The mixture is flammable, so no smoking nearby. It also lightens black fur and bleaches fabric.',
            'Watch the dog for three days. If it turns weak, stops eating or has brown gums, it needs a vet without delay.',
          ],
        },
      ],
      faqs: [
        {
          question: 'How do I get the smell off a wall or patio furniture?',
          answer: 'The Quebec fact sheet suggests bleach or vinegar, 1 part to 10 parts water. Pick one, and never mix the two. [Health Canada](https://recalls-rappels.canada.ca/en/alert-recall/reduce-your-risk-toxic-gases-never-mix-bleach-other-cleaning-products) warns that bleach mixed with another cleaner can give off toxic gas. Tomato juice does not do much.',
        },
        {
          question: 'A skunk is stuck in my window well. What now?',
          answer: 'Skunks are poor climbers. Gently lower a sloping plank, with a strip of wood across it every 15 cm if you can, then walk away. The skunk should be gone by morning. Cover the window well with metal mesh afterwards.',
        },
        {
          question: 'I saw one in the daytime. Does it have rabies?',
          answer: 'Not necessarily. It is normal to see young skunks playing or looking for food by day. One that is aggressive, drooling or dragging its hind legs is suspect. Stay back and call 1 877 346-6763.',
        },
        {
          question: 'What if it bit or scratched me?',
          answer: 'Wash the wound with soap and water for 10 to 15 minutes and call Info-Santé at 811 right away. If its saliva got into your eyes, nose or mouth, rinse for several minutes under running water, without soap, and call as well. If your dog or cat fought with it, call your vet.',
        },
      ],
    },
  },
};

export default skunkUnderShed;
