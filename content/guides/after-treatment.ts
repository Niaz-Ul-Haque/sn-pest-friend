import type { Guide } from '../types';

const afterTreatment: Guide = {
  published: '2026-12-24',
  updated: '2026-12-24',
  photo: 'cockroaches',
  related: ['guide/bed-bugs-after-treatment', 'guide/prepare-bed-bug-treatment', 'guide/choose-exterminator', 'guide/get-rid-of-fleas', 'guide/rodent-poison'],
  sources: [
    { label: 'Santé Canada, soyez patient après une application de pesticide', url: 'https://www.canada.ca/fr/sante-canada/services/publications/securite-produits/securite-tous-patience-application-pesticide.html' },
    { label: 'Santé Canada, utilisation sécuritaire des pesticides', url: 'https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html' },
    { label: 'Santé Canada, protéger votre famille lorsque vous utilisez des pesticides', url: 'https://www.canada.ca/fr/sante-canada/services/securite-produits-consommation/rapports-publications/pesticides-lutte-antiparasitaire/fiches-renseignements-autres-ressources/comment-proteger-votre-famille-lorsque-vous-utilisez-pesticides.html' },
    { label: 'Santé Canada, protéger vos animaux de compagnie lorsque vous utilisez des pesticides', url: 'https://www.canada.ca/fr/sante-canada/services/securite-produits-consommation/rapports-publications/pesticides-lutte-antiparasitaire/fiches-renseignements-autres-ressources/proteger-vos-animaux-compagnie-lorsque-vous-utilisez-pesticides.html' },
    { label: 'Gouvernement du Québec, avis écrit aux occupants (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf' },
    { label: 'Gouvernement du Québec, pesticides et santé', url: 'https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/pesticides' },
  ],
  text: {
    fr: {
      title: "Après l'extermination : quand rentrer chez soi et quoi laver",
      description: "De 6 à 24 heures dehors selon les personnes et le produit. Quand rentrer, quoi aérer, quoi laver et quoi laisser en place après l'exterminateur.",
      cardText: "Combien de temps rester dehors, quoi laver en rentrant et quoi ne pas toucher.",
      heading: "Après le passage de l'exterminateur : quand rentrer et quoi faire",
      summary: "Restez dehors au moins 6 heures, ou 12 comme le conseille Santé Canada. Prenez les 12 heures pour un enfant ou une personne asthmatique ou allergique, et 24 pour un bébé ou une femme enceinte après des punaises de lit. Si l'avis du technicien donne une heure plus tardive, suivez l'avis. En rentrant, aérez et lavez les surfaces qui touchent la nourriture.",
      sections: [
        {
          heading: 'Combien de temps rester dehors',
          blocks: [
            "Le minimum de 6 heures est celui de nos [conditions](terms). Santé Canada en demande plus dans ses [conseils sur les pesticides](https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html) : au moins 12 heures loin des lieux traités, ou davantage si l'étiquette le précise. Si vous pouvez passer la journée ailleurs, prenez les 12 heures.",
            "Le délai exact dépend du produit et de l'endroit traité. Il est écrit sur l'étiquette du pesticide, et le respecter est une [obligation légale](https://www.canada.ca/fr/sante-canada/services/publications/securite-produits/securite-tous-patience-application-pesticide.html). Demandez au technicien l'heure du retour avant qu'il commence.",
            {
              table: {
                caption: 'Le retour selon le type de traitement',
                head: ['Traitement', 'Quand rentrer', 'À savoir'],
                rows: [
                  ['Insecticide sur les plinthes et dans les fentes', 'Au moins 6 heures, ou 12 selon Santé Canada', 'Attendez aussi que tout soit sec.'],
                  ['Punaises de lit, avec un insecticide', '6, 12 ou 24 heures [selon la personne](guide/prepare-bed-bug-treatment)', 'Pas de pieds nus pendant 48 heures.'],
                  ['Punaises de lit, à la chaleur', 'Quand le technicien vous le dit', "Si un insecticide s'ajoute, son délai s'applique."],
                  ['Gel contre les coquerelles ou les fourmis', "À l'heure donnée par le technicien", 'Gardez les enfants et les animaux loin des gouttes.'],
                  ['Station verrouillée contre les souris ou les rats', "À l'heure donnée par le technicien", 'Ne la déplacez pas et ne l\'ouvrez pas.'],
                ],
              },
            },
            "Après une application de pesticide dans un logement, l'entreprise doit laisser un [avis écrit](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf) aux occupants. On y lit « NE PAS ENTRER EN CONTACT AVANT LE », puis une date et une heure. Si cette heure est plus tardive que celle qu'on vous a dite, suivez l'avis. Un appât solide dans une station fermée n'exige pas cet avis, et un traitement en aérosol est annoncé par une [affiche](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf).",
          ],
        },
        {
          heading: 'En rentrant, dans cet ordre',
          blocks: [
            {
              steps: [
                "Lisez l'avis avant de faire entrer les enfants ou le chien.",
                "Envoyez un seul adulte, ni enceinte ni asthmatique, ouvrir les portes et les fenêtres. Les autres rentrent une fois l'air changé. Laissez ouvert quelques heures.",
                "Regardez les endroits traités. S'ils sont encore mouillés, ressortez.",
                "Une fois le produit sec, lavez les comptoirs, la table et le dessus de la cuisinière à l'eau chaude savonneuse, comme le demande [Santé Canada](https://www.canada.ca/fr/sante-canada/services/sujet-pesticides/utilisation-securitaire-pesticides.html).",
                "Relavez la vaisselle et les ustensiles qui étaient restés sortis. Dans le doute, jetez un aliment resté à découvert.",
                "Notez le nom du produit et son numéro d'homologation, ou prenez l'avis en photo.",
              ],
            },
          ],
        },
        {
          heading: 'Enfants, grossesse, asthme et animaux',
          blocks: [
            {
              list: [
                "Un bébé passe ses journées près du plancher et porte ses mains à sa bouche. Santé Canada suggère de mettre une couverture entre sa peau et un tapis traité récemment, et de laver les jouets qui ont touché au produit.",
                "Après un traitement contre les punaises de lit, le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/proceder-a-l-extermination-de-punaises-de-lit) demande 12 heures aux enfants et aux personnes qui ont des allergies ou des problèmes respiratoires. Pour un autre insecte, décrivez au technicien les personnes qui vivent chez vous.",
                "Si vous êtes enceinte, laissez quelqu'un d'autre recevoir le technicien. Contre les punaises de lit, votre délai est de 24 heures. Le [NPIC](https://npic.orst.edu/health/preg.html), un centre américain d'information sur les pesticides, conseille aussi d'éviter le plus possible de toucher aux endroits traités.",
                "Pour un chien ou un chat, sortez aussi les bols, le coussin et les jouets. Au retour, empêchez-le de lécher les plinthes ou le plancher traité.",
                "Un aquarium se couvre ou se déplace avant la visite. Demandez au technicien s'il faut arrêter la pompe à air, et pour combien de temps.",
                "Un oiseau, un reptile ou un hamster part avec sa cage. Appelez votre vétérinaire pour savoir quand le ramener.",
              ],
            },
          ],
        },
        {
          heading: 'Laver, laisser ou aspirer',
          blocks: [
            "Certains insecticides continuent d'agir dans les fentes après la visite. Un grand ménage le lendemain peut donc enlever ce qui devait tuer les insectes de la semaine suivante.",
            {
              table: {
                caption: 'Le ménage après un traitement',
                head: ['Endroit', 'Quoi faire'],
                rows: [
                  ['Comptoirs, table, cuisinière', 'Lavez avant de cuisiner.'],
                  ['Milieu du plancher', 'Demandez au technicien quand passer la vadrouille.'],
                  ["Plinthes, fentes, dessous de l'évier", 'Ne lavez pas sans son accord.'],
                  ['Gouttes de gel', "Laissez-les. N'utilisez ni nettoyant ni aérosol autour."],
                  ['Tapis, après des puces', "Continuez l'aspirateur. Il fait sortir les [puces](guide/get-rid-of-fleas) des cocons."],
                  ['Chambre, après des punaises', "Aspirez tous les jours, sauf les fentes traitées. Jetez le sac aussitôt."],
                ],
              },
            },
          ],
        },
        {
          heading: 'Quand appeler le Centre antipoison',
          blocks: [
            "Le [gouvernement du Québec](https://www.quebec.ca/sante/conseils-et-prevention/sante-et-environnement/pesticides) donne comme signes d'intoxication les maux de tête, les nausées, les vomissements, les étourdissements et l'irritation des yeux ou de la peau. Si quelqu'un se sent mal après un traitement, faites-le sortir du logement et appelez le [Centre antipoison du Québec](https://www.ciusss-capitalenationale.gouv.qc.ca/antipoison/premiers-soins) au [1 800 463-5060](tel:+18004635060). Appelez aussi si un enfant a mis du gel ou un appât dans sa bouche, même s'il va bien.",
            "Pour une personne qui a du mal à respirer ou qui perd connaissance, faites le 911. Apportez l'avis à l'hôpital, puisqu'il nomme le produit. Un animal qui tremble ou qui vomit doit voir un vétérinaire tout de suite.",
          ],
        },
      ],
      faqs: [
        {
          question: 'Peut-on dormir chez soi le soir même?',
          answer: "Oui, une fois passée l'heure écrite sur l'avis. Si le traitement finit à 10 h, 6 heures vous mènent à 16 h et 12 heures à 22 h. Prévoyez une nuit ailleurs s'il y a un bébé ou une femme enceinte et qu'on traite des punaises de lit, parce que le Québec demande alors 24 heures.",
        },
        {
          question: "Il reste une odeur. Est-ce qu'on attend plus longtemps?",
          answer: "Fiez-vous à l'heure de l'avis, que vous sentiez quelque chose ou non, et continuez d'aérer. Santé Canada signale que les femmes enceintes peuvent être plus sensibles à l'odeur forte de certains pesticides. Si quelqu'un a mal à la tête ou au cœur, sortez et appelez le Centre antipoison.",
        },
        {
          question: "On est rentrés avant l'heure. Que faire?",
          answer: "Ressortez jusqu'à l'heure prévue, laissez les fenêtres ouvertes et lavez-vous les mains. Si un enfant a marché sur une surface mouillée, lavez ses pieds à l'eau tiède sous le robinet pendant au moins 15 minutes et appelez le Centre antipoison. Lavez aussi les pattes d'un animal. On vous donne le nom du produit au [514 582-4400](tel:+15145824400).",
        },
        {
          question: 'Est-ce normal de voir encore des insectes?',
          answer: "Oui, pendant un certain temps. Avec un appât, une coquerelle meurt de 48 à 96 heures après l'avoir mangé, selon Santé Canada. Les puces peuvent sortir de leurs cocons pendant quelques semaines. Pour les punaises, voyez ce qui est [normal après un traitement](guide/bed-bugs-after-treatment).",
        },
      ],
    },
    en: {
      title: 'How long after pest control can you go back in?',
      description: 'Plan on 6 to 24 hours out, depending on the product and on who lives there. When to go back in, and what to air out, wash and leave alone afterward.',
      cardText: 'How long to stay out, what to wash when you get back and what to leave alone.',
      heading: 'After the exterminator leaves: when to go back in and what to do',
      summary: "Stay out for at least 6 hours, or 12 as Health Canada advises. Take the 12 hours for a child or anyone with asthma or allergies, and 24 for a baby or a pregnant woman after a bed bug treatment. If the technician's notice gives a later time, follow the notice. Back home, air the place out and wash the surfaces that touch food.",
      sections: [
        {
          heading: 'How long to stay out',
          blocks: [
            'The 6-hour minimum is the one in our [terms](terms). Health Canada asks for more in its [advice on pesticides](https://www.canada.ca/en/health-canada/services/about-pesticides/use-pesticides-safely.html): at least 12 hours away from the treated area, or longer if the label says so. If you can spend the day somewhere else, take the 12 hours.',
            'The exact time depends on the product and where it was applied. It is written on the pesticide label, and following it is a [legal requirement](https://www.canada.ca/en/health-canada/services/publications/product-safety/everyone-safety-patient-after-pesticides-applied.html). Ask the technician what time you can return before the work starts.',
            {
              table: {
                caption: 'Going back in, by type of treatment',
                head: ['Treatment', 'When to return', 'Good to know'],
                rows: [
                  ['Insecticide on baseboards and in cracks', 'At least 6 hours, or 12 according to Health Canada', 'Wait until everything is dry too.'],
                  ['Bed bugs, with an insecticide', '6, 12 or 24 hours [depending on the person](guide/prepare-bed-bug-treatment)', 'No bare feet for 48 hours.'],
                  ['Bed bugs, with heat', 'When the technician tells you', 'If an insecticide is added, its waiting time applies.'],
                  ['Gel for cockroaches or ants', 'At the time the technician gives you', 'Keep children and pets away from the dots.'],
                  ['Locked bait station for mice or rats', 'At the time the technician gives you', "Don't move it or open it."],
                ],
              },
            },
            'After applying a pesticide in a home, the company has to leave the occupants a [written notice](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf). The heading is in French, "NE PAS ENTRER EN CONTACT AVANT LE" (do not touch before), followed by a date and time. If that time is later than the one you were told, go by the notice. Solid bait in a closed station does not require this notice, and an aerosol treatment is announced with a [poster](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf) (rules in French).',
          ],
        },
        {
          heading: 'When you get back, in this order',
          blocks: [
            {
              steps: [
                'Read the notice before you let the children or the dog in.',
                'Send in one adult, not someone who is pregnant or has asthma, to open the doors and windows. Everyone else waits until the air has cleared. Leave them open for a few hours.',
                'Look at the treated spots. If they are still wet, go back out.',
                'Once the product is dry, wash the counters, table and stovetop with hot, soapy water, as [Health Canada](https://www.canada.ca/en/health-canada/services/about-pesticides/use-pesticides-safely.html) asks.',
                'Rewash any dishes and utensils that were left out. If you are unsure about food that was uncovered, throw it away.',
                'Write down the product name and its registration number, or take a photo of the notice.',
              ],
            },
          ],
        },
        {
          heading: 'Children, pregnancy, asthma and pets',
          blocks: [
            {
              list: [
                'Babies spend their time close to the floor and put their hands in their mouths. Health Canada suggests a blanket between their skin and a recently treated carpet, and washing any toys that touched the product.',
                'After a bed bug treatment, the [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/exterminating-bed-bugs) asks children and people with allergies or breathing problems to wait 12 hours. For any other insect, let the technician know who lives in your home.',
                'If you are pregnant, have someone else meet the technician. For bed bugs, your waiting time is 24 hours. [NPIC](https://npic.orst.edu/health/preg.html), a U.S. pesticide information centre, also advises touching the treated areas as little as possible.',
                'For a dog or cat, take the bowls, bed and toys out as well. Once you are home, stop it from licking treated baseboards or floors.',
                'Cover the aquarium or move it before the visit. Ask the technician whether the air pump has to be off, and for how long.',
                'A bird, reptile or hamster leaves in its cage. Call your vet to find out when it can come back.',
              ],
            },
          ],
        },
        {
          heading: 'What to wash, leave or vacuum',
          blocks: [
            "Some insecticides keep working in the cracks after the visit. A big cleanup the next day can remove what was supposed to kill next week's insects.",
            {
              table: {
                caption: 'Cleaning after a treatment',
                head: ['Where', 'What to do'],
                rows: [
                  ['Counters, table, stove', 'Wash before you cook.'],
                  ['Middle of the floor', 'Ask the technician when you can mop.'],
                  ['Baseboards, cracks, under the sink', "Don't wash without the technician's okay."],
                  ['Dots of gel', 'Leave them. Keep cleaners and sprays away from them.'],
                  ['Carpets, after fleas', 'Keep vacuuming. It brings the [fleas](guide/get-rid-of-fleas) out of their cocoons.'],
                  ['Bedroom, after bed bugs', 'Vacuum every day, except the treated cracks. Throw the bag out right away.'],
                ],
              },
            },
          ],
        },
        {
          heading: 'When to call the Poison Control Centre',
          blocks: [
            'The [Quebec government](https://www.quebec.ca/en/health/advice-and-prevention/health-and-environment/pesticides) lists headaches, nausea, vomiting, dizziness and irritated eyes or skin as signs of poisoning. If someone feels ill after a treatment, get them out of the home and call the [Quebec Poison Control Centre](https://www.ciusss-capitalenationale.gouv.qc.ca/antipoison/premiers-soins) (site in French) at [1 800 463-5060](tel:+18004635060). Call as well if a child has put gel or bait in their mouth, even if they seem fine.',
            'For someone who has trouble breathing or passes out, call 911. Bring the notice to the hospital, since it names the product. A pet that is trembling or vomiting needs to see a vet right away.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can we sleep at home the same night?',
          answer: 'Yes, once the time written on the notice has passed. If the treatment ends at 10 a.m., 6 hours takes you to 4 p.m. and 12 hours to 10 p.m. Plan a night elsewhere if there is a baby or a pregnant woman and the treatment is for bed bugs, because Quebec asks for 24 hours in that case.',
        },
        {
          question: 'There is still a smell. Do we have to wait longer?',
          answer: 'Go by the time on the notice, whether you can smell anything or not, and keep airing the place out. Health Canada says pregnant women may be more sensitive to the strong smell of some pesticides. If anyone gets a headache or feels sick to their stomach, go outside and call the Poison Control Centre.',
        },
        {
          question: 'We went back in too early. What now?',
          answer: "Go back out until the scheduled time, leave the windows open and wash your hands. If a child walked on a wet surface, wash their feet under lukewarm tap water for at least 15 minutes and call the Poison Control Centre. Wash a pet's paws too. We can tell you which product it was at [514 582-4400](tel:+15145824400).",
        },
        {
          question: 'Is it normal to still see insects?',
          answer: 'Yes, for a while. With bait, a cockroach dies 48 to 96 hours after eating it, according to Health Canada. Fleas can keep coming out of their cocoons for a few weeks. For bed bugs, see what is [normal after a treatment](guide/bed-bugs-after-treatment).',
        },
      ],
    },
  },
};

export default afterTreatment;
