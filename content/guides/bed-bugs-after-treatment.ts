import type { Guide } from '../types';

const bedBugsAfterTreatment: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'bed-bugs',
  related: ['pest/bed-bugs', 'guide/bed-bug-eggs', 'guide/bed-bug-bites', 'guide/after-treatment', 'guide/pests-from-neighbours'],
  sources: [
    { label: 'Virginia Tech, Bed Bug Action Plan for Apartments', url: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/cb6b60e9-2ad8-4a75-b2b6-da57ce6e8a08/content' },
    { label: 'National Pesticide Information Center, Bed Bugs', url: 'https://npic.orst.edu/pest/bedbug/index.html' },
    { label: "Santé Canada, punaises de lit : comment s'assurer qu'elles ne reviendront pas", url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-assurer-qu-elles-reviendront-pas.html' },
    { label: "Gouvernement du Québec, procéder à l'extermination de punaises de lit", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit' },
    { label: 'EPA, Do-it-yourself Bed Bug Control', url: 'https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control' },
    { label: 'Santé publique de Montréal, guide sur les punaises de lit (2025)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
  ],
  text: {
    fr: {
      title: 'Encore des punaises de lit après le traitement : que faire?',
      description: "Punaises plus visibles le premier jour, œufs qui éclosent jusqu'à 17 jours plus tard : ce qui est normal, quand nous rappeler et quoi éviter entre-temps.",
      cardText: "Ce qui est normal dans les jours et les semaines qui suivent, et quand nous rappeler.",
      heading: "J'ai encore des punaises de lit après le traitement",
      summary: "En voir les premiers jours est normal après un insecticide. Des jeunes peuvent aussi sortir des œufs jusqu'à 17 jours après la ponte. Notez la date et l'endroit, gardez l'insecte et continuez de dormir dans votre lit. Si vous voyez une punaise vivante après la première semaine, appelez-nous.",
      sections: [
        {
          heading: 'Ce qui est normal, jour par jour',
          blocks: [
            "Ce calendrier vaut pour un traitement à l'insecticide. Il s'appuie sur le [plan de Virginia Tech pour les immeubles](https://vtechworks.lib.vt.edu/server/api/core/bitstreams/cb6b60e9-2ad8-4a75-b2b6-da57ce6e8a08/content) et sur Santé Canada.",
            {
              table: {
                caption: 'Après un traitement contre les punaises de lit',
                head: ['Quand', 'Ce que vous pouvez voir', 'Quoi faire'],
                rows: [
                  ['Premières 24 heures', "Plus de punaises qu'avant, lentes et à découvert. Le produit les rend malades.", "Rien à vaporiser. Laissez le produit agir."],
                  ['Jours 2 et 3', 'Beaucoup de punaises mortes', "Ramassez-les. Gardez-en une ou deux dans un sac."],
                  ["Jusqu'à 17 jours", "De petites punaises pâles, sorties des œufs", "Notez la date et l'endroit, puis avisez-nous."],
                  ['Vers la deuxième semaine', 'Quelques survivantes, ou plus rien', "C'est le moment d'une visite de contrôle."],
                  ['Les semaines suivantes', 'Plus rien dans les intercepteurs', 'Continuez de regarder une fois par semaine.'],
                ],
              },
            },
            "Certains produits agissent beaucoup plus lentement. L'[EPA](https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control), l'agence américaine de l'environnement, dit que les poudres qui dessèchent l'insecte peuvent prendre plusieurs mois. Demandez au technicien quel produit il a appliqué. Le nom figure aussi sur l'avis écrit qu'on doit vous remettre.",
            "Après un [traitement à la chaleur](guide/bed-bug-heat-treatment), aucun produit ne reste sur place pour finir le travail. Si une punaise bouge encore le lendemain, appelez tout de suite.",
          ],
        },
        {
          heading: 'Pourquoi un deuxième traitement',
          blocks: [
            "Beaucoup d'insecticides tuent mal les œufs. Le [centre américain d'information sur les pesticides](https://npic.orst.edu/pest/bedbug/index.html), le NPIC, écrit qu'un deuxième traitement est souvent nécessaire pour tuer les jeunes une fois sortis. Virginia Tech recommande deux visites de suivi, espacées de deux semaines, même si tout semble calme après sept jours.",
            "Le deuxième passage doit arriver avant que ces jeunes pondent à leur tour. Notre guide sur les [œufs de punaises](guide/bed-bug-eggs) donne les délais. Une entreprise qui jure que tous les œufs sont morts après une seule visite ne peut pas le savoir.",
            "Avant le premier traitement, demandez si une deuxième visite est prévue, ce qu'elle coûte et ce que la garantie couvre.",
          ],
        },
        {
          heading: 'Des piqûres après le traitement',
          blocks: [
            "Une marque peut mettre jusqu'à 14 jours à paraître, selon Santé Canada. Un bouton qui sort cinq jours après le traitement peut donc venir d'une piqûre reçue avant. Cherchez plutôt des preuves : une punaise vivante, ou un point noir frais sur un drap propre.",
            "Si vous avez encore de nouveaux boutons après deux semaines, refaites l'inspection du lit et dites-le-nous. Des maux de tête, des nausées ou une peau irritée peu après votre retour peuvent venir du pesticide. Dans ce cas, appelez le Centre antipoison du Québec au [1 800 463-5060](tel:+18004635060). Si quelqu'un a du mal à respirer, faites le 911.",
          ],
        },
        {
          heading: 'Quand nous rappeler',
          blocks: [
            {
              list: [
                'Vous voyez une punaise vivante une semaine ou plus après le traitement.',
                "Un intercepteur en contient une à la vérification de la semaine.",
                'Des points noirs apparaissent sur des draps fraîchement lavés.',
                "On en trouve dans une pièce qui n'a pas été traitée, ou chez un voisin.",
              ],
            },
            "Donnez la date, la pièce et la taille de l'insecte, avec une photo si possible. Avisez aussi votre propriétaire par écrit. Notre garantie dure en général de 30 à 90 jours. Si les punaises reviennent pendant cette période et que les consignes ont été suivies, on traite de nouveau sans frais ([conditions](terms)).",
          ],
        },
        {
          heading: 'Quoi faire et quoi éviter entre-temps',
          blocks: [
            {
              list: [
                "Dormez dans votre lit. Si vous passez au salon, les survivantes peuvent vous y suivre.",
                "Éloignez le lit du mur, rentrez les draps et gardez un intercepteur sous chaque patte.",
                "Passez l'aspirateur tous les jours et jetez le sac aussitôt, comme le conseille [Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/punaises-lit-comment-assurer-qu-elles-reviendront-pas.html). Évitez les fentes et les plinthes traitées, sauf si le technicien vous dit le contraire.",
                "N'ajoutez ni aérosol ni bombe insecticide. Le NPIC prévient qu'une application de pesticide peut disperser les punaises vers une autre pièce ou chez le voisin.",
                "Laissez le linge propre dans ses sacs fermés. Le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit) dit de le ranger seulement quand toutes les punaises sont éliminées.",
                "Attendez avant d'acheter un lit ou un divan.",
              ],
            },
          ],
        },
        {
          heading: 'Comment savoir que les punaises sont parties',
          blocks: [
            "Virginia Tech considère l'infestation maîtrisée quand, après le traitement et deux suivis, personne n'a vu de punaise ni reçu de piqûre. La santé publique de Montréal demande trois contrôles sans punaise, à 14 jours d'intervalle, intercepteurs compris. Dans les deux cas, comptez plus d'un mois.",
            "Personne ne peut garantir qu'il n'en reste aucune. L'EPA conseille de vérifier de temps en temps pendant au moins un an. Si elles reviennent après une longue pause, cherchez une nouvelle source : une [valise](guide/hotel-bed-bugs), un meuble usagé ou un [logement voisin](guide/pests-from-neighbours).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Il reste des taches noires sur le matelas. Est-ce mauvais signe?',
          answer: "Pas forcément. L'Université Cornell rappelle que des taches de sang, des peaux vides et des œufs éclos peuvent dater d'avant le traitement. Prenez une photo aujourd'hui et comparez dans une semaine. De nouvelles taches veulent dire qu'une punaise se nourrit encore.",
        },
        {
          question: "Un chien renifleur peut-il confirmer que c'est fini?",
          answer: "Les sources ne s'entendent pas. Virginia Tech écrit qu'un chien dressé distingue une infestation active d'une infestation morte. L'[Université Cornell](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/bed-bugs/bed-bug-faqs) prévient qu'après un traitement, il peut réagir à de vieilles traces. Si un chien signale un endroit, demandez qu'on y cherche une punaise vivante, et gardez vos intercepteurs en place.",
        },
        {
          question: "Qu'est-ce qui fait échouer un traitement?",
          answer: "La santé publique de Montréal cite une préparation incomplète, des cachettes oubliées, des logements voisins traités à un autre moment et des punaises rapportées de l'extérieur. Relisez la liste de [préparation](guide/prepare-bed-bug-treatment) avant la prochaine visite, et dites-nous si une pièce était encombrée ou fermée le jour du traitement.",
        },
      ],
    },
    en: {
      title: 'Still seeing bed bugs after treatment? What is normal',
      description: 'More bugs in the open on day one, eggs that hatch up to 17 days later: what is normal after a treatment, when to call us back and what to avoid meanwhile.',
      cardText: 'What is normal in the days and weeks after a treatment, and when to call us back.',
      heading: 'I still have bed bugs after the treatment',
      summary: 'Seeing some in the first few days is normal after an insecticide. Young ones can also hatch from eggs up to 17 days after they were laid. Write down the date and place, keep the insect and go on sleeping in your bed. If you see a live bed bug after the first week, call us.',
      sections: [
        {
          heading: 'What is normal, day by day',
          blocks: [
            "This timeline is for an insecticide treatment. It is based on [Virginia Tech's plan for apartment buildings](https://vtechworks.lib.vt.edu/server/api/core/bitstreams/cb6b60e9-2ad8-4a75-b2b6-da57ce6e8a08/content) and on Health Canada.",
            {
              table: {
                caption: 'After a bed bug treatment',
                head: ['When', 'What you may see', 'What to do'],
                rows: [
                  ['First 24 hours', 'More bugs than before, slow and out in the open. The product is making them sick.', "Don't spray anything. Let the product work."],
                  ['Days 2 and 3', 'A lot of dead bugs', 'Pick them up. Keep one or two in a bag.'],
                  ['Up to 17 days', 'Small, pale bugs that hatched from eggs', 'Write down the date and place, then let us know.'],
                  ['Around the second week', 'A few survivors, or nothing at all', 'This is the time for a follow-up inspection.'],
                  ['The following weeks', 'Nothing in the interceptors', 'Keep looking once a week.'],
                ],
              },
            },
            'Some products are much slower. The U.S. [EPA](https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control) says the powders that dry out the insect can take several months. Ask the technician what was applied. The name is also on the written notice you are supposed to get.',
            'After a [heat treatment](guide/bed-bug-heat-treatment), no product stays behind to finish the job. If a bug is still moving the next day, call right away.',
          ],
        },
        {
          heading: 'Why there is a second treatment',
          blocks: [
            "Many insecticides do a poor job on eggs. The U.S. [National Pesticide Information Center](https://npic.orst.edu/pest/bedbug/index.html) (NPIC) says a second treatment is often needed to kill the young ones once they hatch. Virginia Tech recommends two follow-up visits, two weeks apart, even if things look quiet after seven days.",
            'The second visit has to happen before those young bugs lay eggs of their own. Our guide to [bed bug eggs](guide/bed-bug-eggs) has the timing. A company that swears every egg is dead after one visit has no way of knowing that.',
            'Before the first treatment, ask whether a second visit is planned, what it costs and what the warranty covers.',
          ],
        },
        {
          heading: 'Bites after the treatment',
          blocks: [
            'A mark can take up to 14 days to show, according to Health Canada. A bump that appears five days after the treatment may come from a bite you got before it. Look for evidence instead, such as a live bug or a fresh black dot on a clean sheet.',
            'If you are still getting new bumps after two weeks, inspect the bed again and tell us. Headaches, nausea or irritated skin soon after you return may be caused by the pesticide. In that case, call the Quebec Poison Control Centre at [1 800 463-5060](tel:+18004635060). If someone has trouble breathing, call 911.',
          ],
        },
        {
          heading: 'When to call us back',
          blocks: [
            {
              list: [
                'You see a live bed bug a week or more after the treatment.',
                'There is one in an interceptor when you do your weekly check.',
                'Black dots show up on freshly washed sheets.',
                'Someone finds them in a room that was not treated, or in a neighbouring unit.',
              ],
            },
            'Give us the date, the room and the size of the insect, with a photo if you can. Tell your landlord in writing as well. Our warranty usually runs 30 to 90 days. If the bugs come back during that time and the instructions were followed, we treat again at no charge ([terms](terms)).',
          ],
        },
        {
          heading: 'What to do and what to avoid meanwhile',
          blocks: [
            {
              list: [
                'Sleep in your own bed. If you move to the living room, survivors may follow you there.',
                'Pull the bed away from the wall, tuck in the sheets and keep an interceptor under each leg.',
                "Vacuum every day and throw the bag out immediately, as [Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-how-do-i-make-sure-they-don-t-come-back.html) advises. Stay off treated cracks and baseboards unless the technician tells you otherwise.",
                "Don't add a spray or a bug bomb. NPIC warns that applying a pesticide can scatter bed bugs into another room or a neighbour's apartment.",
                'Leave clean laundry in its sealed bags. The [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/exterminating-bed-bugs) says to put it away only once all the bed bugs are gone.',
                'Hold off on buying a bed or a couch.',
              ],
            },
          ],
        },
        {
          heading: 'How to tell they are gone',
          blocks: [
            'Virginia Tech considers an infestation controlled when, after the treatment and two follow-ups, nobody has seen a bug or been bitten. Montreal public health asks for three inspections with no bed bugs, 14 days apart, interceptors included. Either way, allow more than a month.',
            'Nobody can guarantee that none are left. The EPA advises checking now and then for at least a year. If they come back after a long quiet spell, look for a new source, such as a [suitcase](guide/hotel-bed-bugs), used furniture or a [neighbouring apartment](guide/pests-from-neighbours).',
          ],
        },
      ],
      faqs: [
        {
          question: 'There are still black stains on the mattress. Is that a bad sign?',
          answer: 'Not necessarily. Cornell University points out that blood spots, empty skins and hatched eggs can date from before the treatment. Take a photo today and compare in a week. New stains mean a bed bug is still feeding.',
        },
        {
          question: 'Can a bed bug dog confirm that they are gone?',
          answer: 'The sources disagree. Virginia Tech says a trained dog can tell a live infestation from a dead one. [Cornell University](https://cals.cornell.edu/integrated-pest-management/outreach-education/whats-bugging-you/bed-bugs/bed-bug-faqs) warns that after a treatment, it may react to old traces. If a dog flags a spot, ask someone to look for a live bug there, and keep your interceptors in place.',
        },
        {
          question: 'What makes a treatment fail?',
          answer: 'Montreal public health lists incomplete preparation, missed hiding places, neighbouring units treated at a different time and bugs brought back from outside. Go over the [preparation list](guide/prepare-bed-bug-treatment) again before the next visit, and tell us if a room was cluttered or locked on the day of the treatment.',
        },
      ],
    },
  },
};

export default bedBugsAfterTreatment;
