import type { Guide } from '../types';

const getRidOfFleas: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'fleas',
  related: ['pest/fleas', 'guide/identify-bug-bites', 'guide/who-pays-exterminator', 'guide/moving-day', 'prices'],
  sources: [
    { label: 'Santé Canada, puces', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/puces.html' },
    { label: 'University of California, Fleas', url: 'https://ipm.ucanr.edu/home-and-landscape/fleas/' },
    { label: 'University of Kentucky, Flea Control and Prevention', url: 'https://entomology.mgcafe.uky.edu/ef602' },
    { label: 'Mississippi State University, Cat Flea', url: 'https://extension.msstate.edu/newsletters/bugs-eye-view/2019/cat-flea-vol-5-no-19' },
  ],
  text: {
    fr: {
      title: 'Comment se débarrasser des puces dans la maison',
      description: "Le vétérinaire d'abord, puis le lavage et l'aspirateur en une fin de semaine. Et pourquoi des puces de chat sortent encore des tapis pendant des semaines.",
      cardText: "L'ordre des gestes pour une fin de semaine, et ce qui est normal ensuite.",
      heading: 'Se débarrasser des puces : le plan pour une fin de semaine',
      summary: "Faites traiter vos animaux par un vétérinaire, lavez la literie et passez l'aspirateur partout, tout ça la même fin de semaine. Continuez l'aspirateur pendant deux semaines. Vous verrez encore quelques puces sortir de leurs cocons, même si vous avez tout bien fait.",
      sections: [
        {
          heading: "Avant samedi, l'animal",
          blocks: [
            "Appelez le vétérinaire en premier. Un animal qui a des puces sème des œufs partout où il se couche, et le ménage est à recommencer. Quand tous les chats et les chiens de la maison restent traités, les puces qui sortent des cocons sautent sur eux et meurent, selon l'[Université du Kentucky](https://entomology.mgcafe.uky.edu/ef602).",
            "[Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/puces.html) donne une liste de ce que le vétérinaire doit savoir :",
            {
              list: [
                'si vous avez à la fois des chats et des chiens;',
                "si l'un d'eux est malade, âgé, en gestation ou en période d'allaitement;",
                "les médicaments et les antiparasitaires qu'il reçoit déjà;",
                'si des enfants sont souvent en contact avec lui.',
              ],
            },
            "Notez aussi l'âge et le poids de chaque animal. La quantité de produit dépend du poids, et l'étiquette fixe un âge minimum.",
          ],
        },
        {
          heading: "Samedi et dimanche, dans l'ordre",
          blocks: [
            {
              steps: [
                'Ramassez tout ce qui traîne sur les planchers, sous les lits et au fond des garde-robes.',
                "Lavez à l'eau chaude savonneuse les petits tapis, la literie de l'animal et la vôtre. Un vieux coussin plein de puces va aux ordures, dans un sac fermé.",
                "Enlevez les coussins des divans et des fauteuils, puis passez l'aspirateur dans les plis et en dessous.",
                "Aspirez ensuite les tapis et les planchers. Déplacez les meubles, parce que c'est dessous que les larves se tiennent.",
                "Finissez par les plinthes et les fentes avec l'embout étroit.",
                "Videz l'aspirateur dehors ou sortez le sac fermé.",
                "Dimanche, repassez aux mêmes endroits. Si vous avez accès à une machine à vapeur, c'est le moment de faire les tapis.",
              ],
            },
            "Si le temps vous manque, laissez faire le milieu du salon. L'[Université de Californie](https://ipm.ucanr.edu/home-and-landscape/fleas/) explique que les larves vivent rarement là où on marche beaucoup ou là où le soleil frappe. Le dessous du divan et le coin où le chat dort passent en premier.",
          ],
        },
        {
          heading: 'Pourquoi vous verrez encore des puces',
          blocks: [
            "Avant de devenir adulte, la puce s'enferme dans un cocon, au fond du tapis. Aucun insecticide ne le traverse. Elle en sort habituellement après une à quatre semaines, selon l'Université du Kentucky, ou plus tard si le logement est vide. La chaleur et la pression de vos pas la réveillent, et l'aspirateur aussi. Une puce sur votre bas le mercredi suivant était probablement déjà dans son cocon le samedi.",
            {
              table: {
                caption: 'Après la fin de semaine',
                head: ['Moment', "Ce qu'on voit d'habitude", 'Quoi faire'],
                rows: [
                  ['Semaines 1 et 2', 'Des puces sortent encore du tapis', "Aspirateur tous les jours ou aux deux jours. Lavez le coussin de l'animal une fois par semaine"],
                  ['Semaines 3 et 4', "Quelques puces isolées, moins nombreuses qu'au début", "Continuez. Si vous vous faites encore piquer, il est temps de faire traiter le logement"],
                  ['Après 4 semaines', 'Presque plus de puces, ou aucune', "S'il en reste dans un logement déjà traité, rappelez l'exterminateur"],
                ],
              },
            },
          ],
        },
        {
          heading: "Quand l'aspirateur ne suffit pas",
          blocks: [
            "Si vous achetez un produit, cherchez le numéro d'homologation de Santé Canada sur l'étiquette et vérifiez qu'il est fait pour les tapis. Suivez cette étiquette à la lettre. Un produit pour les tapis ne va jamais sur l'animal. Ceux qui contiennent du méthoprène ou du pyriproxyfène empêchent les larves de grandir, mais ils ne tuent pas les adultes. Passez l'aspirateur avant, sortez tout le monde pendant l'application, et attendez plusieurs semaines avant d'en remettre.",
            "Notre traitement commence à 120 $ pour un logement, taxes incluses. La page sur les [puces](pest/fleas) décrit comment on procède et comment se préparer. Si vous êtes locataire, lisez d'abord [qui paie l'exterminateur](guide/who-pays-exterminator), parce que ce n'est peut-être pas à vous de payer.",
          ],
        },
        {
          heading: 'Des puces dans un logement où vous venez d\'emménager',
          blocks: [
            "L'[Université d'État du Mississippi](https://extension.msstate.edu/newsletters/bugs-eye-view/2019/cat-flea-vol-5-no-19) raconte le cas d'une maison restée vide pendant cinq mois. Les nouveaux occupants, qui n'avaient pas d'animal, se sont fait piquer en arrivant. Les puces attendaient dans leurs cocons, et elles peuvent y rester jusqu'à un an.",
            "Si vous avez les clés quelques jours d'avance, passez l'aspirateur chaque jour dans les pièces vides, surtout sur les tapis et le long des plinthes. Vous ferez sortir des puces pendant qu'il n'y a ni divan ni boîtes pour les cacher. Avisez le propriétaire par écrit dès la première piqûre. Notre guide du [déménagement](guide/moving-day) dit quoi d'autre inspecter avant d'entrer les meubles.",
            "Si vous êtes là depuis longtemps et que vous n'avez pas d'animal, la cause est peut-être un animal sauvage qui a niché dans le bâtiment. La page sur les [puces](pest/fleas) explique quoi faire dans ce cas.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Puis-je mettre le produit du chien sur le chat?',
          answer: "Non, sauf si le vétérinaire vous le dit. L'Université de Californie rappelle que la perméthrine et l'amitraze ne doivent jamais aller sur un chat, et on trouve ces ingrédients dans des produits pour chiens. Respectez aussi le poids et l'âge minimum sur l'étiquette.",
        },
        {
          question: 'Faut-il jeter le tapis ou le divan?',
          answer: "Non. Santé Canada conseille l'aspirateur tous les jours et un nettoyage des tapis à la vapeur. Seule la vieille literie de l'animal est à remplacer quand l'infestation est grave.",
        },
        {
          question: "Est-ce que les puces ressortent du sac de l'aspirateur?",
          answer: "Par prudence, fermez le sac et mettez-le dans la poubelle dehors, comme le conseillent les universités du Kentucky et de Californie. La seconde ajoute que, d'après des études récentes, il n'est pas nécessaire de le détruire.",
        },
        {
          question: 'La terre de diatomées marche-t-elle contre les puces?',
          answer: "Santé Canada dit qu'une mince couche dessèche les puces adultes, à condition de ne pas respirer la poussière. Prenez un produit homologué dont l'étiquette nomme les puces, et n'en mettez pas dans le pelage. Notre guide sur la [terre de diatomées](guide/diatomaceous-earth) explique où l'appliquer.",
        },
      ],
    },
    en: {
      title: 'How to get rid of fleas in the house',
      description: 'Vet first, then washing and vacuuming, all in one weekend. What order to do it in, and why cat fleas keep coming out of the carpet for weeks afterward.',
      cardText: 'What to do over one weekend, in order, and what is normal afterward.',
      heading: 'Getting rid of fleas: a plan for one weekend',
      summary: 'Get your pets treated by a vet, wash the bedding and vacuum the whole home, all on the same weekend. Keep vacuuming for two weeks. You will still see a few fleas come out of their cocoons, even if you did everything right.',
      sections: [
        {
          heading: 'Before Saturday, the pet',
          blocks: [
            'Call the vet first. A pet with fleas drops eggs wherever it lies down, and you would be cleaning the same rug again next week. When every cat and dog in the home stays treated, fleas coming out of cocoons jump on them and die, according to the [University of Kentucky](https://entomology.mgcafe.uky.edu/ef602).',
            '[Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/fleas.html) lists what the vet needs to know:',
            {
              list: [
                'whether you have both cats and dogs',
                'whether any of them is sick, elderly, pregnant or nursing',
                'what medication or parasite treatment it already gets',
                'whether children are often in contact with it',
              ],
            },
            'Write down the age and weight of each animal too. The amount of product depends on the weight, and the label sets a minimum age.',
          ],
        },
        {
          heading: 'Saturday and Sunday, in order',
          blocks: [
            {
              steps: [
                'Pick up everything lying on the floors, under the beds and at the bottom of closets.',
                "Wash the small rugs, the pet's bedding and your own in hot, soapy water. An old pet bed full of fleas goes in the garbage, in a closed bag.",
                'Take the cushions off sofas and armchairs, then vacuum the folds and underneath.',
                'Vacuum carpets and floors next. Move the furniture, because the larvae live under it.',
                'Finish with the baseboards and cracks, using the narrow nozzle.',
                'Empty the vacuum outside or take the closed bag out.',
                'On Sunday, go over the same spots again. If you can get a steam cleaner, this is the time to do the carpets.',
              ],
            },
            'If you run short of time, skip the middle of the living room. The [University of California](https://ipm.ucanr.edu/home-and-landscape/fleas/) says larvae are seldom found where people walk a lot or where the sun hits. Do the floor under the sofa and the corner where the cat sleeps first.',
          ],
        },
        {
          heading: 'Why you will still see fleas',
          blocks: [
            'Before it becomes an adult, a flea seals itself in a cocoon deep in the carpet. No insecticide gets through it. The flea usually comes out after one to four weeks, says the University of Kentucky, or later if the home is empty. The warmth and pressure of your steps wake it up, and so does the vacuum. A flea on your sock the following Wednesday was probably already in its cocoon on Saturday.',
            {
              table: {
                caption: 'After the weekend',
                head: ['When', 'What people usually see', 'What to do'],
                rows: [
                  ['Weeks 1 and 2', 'Fleas still coming out of the carpet', "Vacuum every day or every second day. Wash the pet's bed once a week"],
                  ['Weeks 3 and 4', 'The odd flea, fewer than at the start', 'Keep going. If you are still being bitten, it is time to have the home treated'],
                  ['After 4 weeks', 'Few fleas or none', 'If some are left in a home that was already treated, call the exterminator back'],
                ],
              },
            },
          ],
        },
        {
          heading: 'When vacuuming is not enough',
          blocks: [
            'If you buy a product, look for the Health Canada registration number on the label and check that it is meant for carpets. Follow that label to the letter. A carpet product never goes on the animal. Products with methoprene or pyriproxyfen stop larvae from growing up, but they do not kill adults. Vacuum beforehand, keep people and pets out during the application, and wait several weeks before you apply it again.',
            "Our treatment starts at $120 for a home, taxes included. The [flea](pest/fleas) page describes how we work and how to prepare. If you rent, first read [who pays the exterminator](guide/who-pays-exterminator), because the bill may not be yours.",
          ],
        },
        {
          heading: 'Fleas in a home you just moved into',
          blocks: [
            '[Mississippi State University](https://extension.msstate.edu/newsletters/bugs-eye-view/2019/cat-flea-vol-5-no-19) tells the story of a house that sat empty for five months. The new occupants, who had no pet, were bitten when they moved in. The fleas had been waiting in their cocoons, where they can stay for up to a year.',
            'If you have the keys a few days early, vacuum the empty rooms every day, mainly the carpets and along the baseboards. You will bring fleas out while there is no sofa or box for them to hide behind. Tell the landlord in writing at the first bite. Our [moving day](guide/moving-day) guide covers what else to inspect before the furniture goes in.',
            'If you have lived there for a long time and have no pet, the cause may be a wild animal that nested in the building. Our page on [fleas](pest/fleas) explains what to do in that case.',
          ],
        },
      ],
      faqs: [
        {
          question: "Can I use my dog's flea product on my cat?",
          answer: 'No, unless your vet tells you to. The University of California warns that permethrin and amitraz must never go on a cat, and some dog products contain them. Follow the weight and minimum age on the label too.',
        },
        {
          question: 'Do I have to throw out the carpet or the sofa?',
          answer: "No. Health Canada recommends daily vacuuming and steam cleaning for carpets. Only the pet's old bedding needs replacing when the infestation is severe.",
        },
        {
          question: 'Can fleas get back out of the vacuum bag?',
          answer: 'To be safe, seal the bag and put it in an outdoor garbage bin, as the universities of Kentucky and California advise. California adds that, according to recent studies, you do not need to destroy it.',
        },
        {
          question: 'Does diatomaceous earth work on fleas?',
          answer: 'Health Canada says a thin layer dries out adult fleas, as long as you avoid breathing the dust. Choose a registered product whose label names fleas, and keep it out of the fur. Our [diatomaceous earth](guide/diatomaceous-earth) guide explains where to put it.',
        },
      ],
    },
  },
};

export default getRidOfFleas;
