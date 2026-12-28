import type { Business } from '../types';

const propertyManagers: Business = {
  updated: '2026-12-27',
  photo: 'mice',
  related: ['guide/whole-building', 'guide/landlord-pests', 'pest/bed-bugs', 'pest/cockroaches', 'business/monthly-contract'],
  sources: [
    { label: 'Santé publique de Montréal, punaises de lit dans les résidences pour aînés (PDF)', url: 'https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf' },
    { label: 'Gouvernement du Québec, recourir à une entreprise de gestion parasitaire', url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire' },
    { label: 'Gouvernement du Québec, avis aux occupants après un pesticide (PDF)', url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf' },
    { label: 'Santé Canada, blattes', url: 'https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html' },
    { label: 'Ville de Montréal, règlement 03-096 sur la salubrité des logements, codifié au 1er septembre 2026', url: 'https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96' },
  ],
  text: {
    fr: {
      name: 'Gestionnaires immobiliers',
      cardText: 'Logement signalé et ses voisins, aires communes, chutes à déchets, plusieurs logements traités le même jour.',
      title: 'Exterminateur pour immeuble à logements à Montréal',
      description: "Gestion parasitaire d'immeuble à logements : inspection autour du logement touché, préparation, aires communes et plusieurs logements traités le même jour.",
      heading: "Gestion parasitaire pour gestionnaires d'immeubles à logements",
      summary: "On inspecte autour du logement signalé, on explique la préparation et on peut traiter beaucoup de logements le même jour. On a déjà traité de 60 à 100 logements en une seule journée.",
      sections: [
        {
          heading: "Autour d'un logement infesté",
          blocks: [
            "Traiter seulement le logement qui a appelé ne suffit pas toujours. Les [punaises de lit](pest/bed-bugs) et les coquerelles passent d'un logement à l'autre. On part du logement signalé et on élargit la recherche.",
            {
              table: {
                caption: 'Ordre d\'inspection à partir du logement signalé',
                head: ['Où', 'Quoi vérifier', 'Suite'],
                rows: [
                  ['Logement signalé', 'Lits et divans pour les punaises, cuisine et salle de bain pour les coquerelles', 'Traitement et date de contrôle'],
                  ['Voisins de chaque côté', 'Murs communs et passages de tuyaux', 'Traitement si on trouve des signes'],
                  ['Au-dessus et en dessous', 'Colonnes de plomberie et conduits', 'Traitement si on trouve des signes'],
                  ['Aires communes du même étage', 'Buanderie, rangements, corridor', 'Pièges et ouvertures à boucher'],
                ],
              },
            },
            "Pour les punaises, cette inspection « en boîte » vient d'un guide de la [santé publique de Montréal](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) écrit pour les résidences d'aînés. Le guide demande de la répéter autour de chaque nouveau cas.",
          ],
        },
        {
          heading: 'Avis, accès et préparation',
          blocks: [
            "Vous envoyez les avis d'accès et vous ouvrez les portes. Joignez à l'avis les consignes de préparation, pour les [punaises](guide/prepare-bed-bug-treatment) ou les [coquerelles](guide/prepare-cockroach-treatment). À Montréal, l'exterminateur doit en plus aviser les résidents par écrit au moins 3 jours avant un traitement contre les punaises, puis revenir vérifier entre le 15e et le 30e jour ([règlement 03-096](https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96), articles 25.0.1 et 25.0.2). Le [guide du propriétaire](guide/landlord-pests) explique vos obligations et contient un avis d'accès bilingue à copier.",
            "Un logement mal préparé nuit aussi aux voisins. Demandez aux locataires de vous avertir à l'avance s'ils ne peuvent pas se préparer, pour qu'on prévoie une autre date.",
            "Personne ne reste dans le logement pendant l'application d'un pesticide, ni les animaux, selon le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire). Après la plupart des applications dans un immeuble d'habitation, l'exterminateur doit donner aux occupants concernés un [avis écrit](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf) avec l'endroit traité, le produit, le numéro de permis, et la date et l'heure où l'interdiction prend fin.",
          ],
        },
        {
          heading: 'Beaucoup de logements le même jour',
          blocks: [
            "Traiter les logements touchés le même jour réduit le risque qu'un logement traité soit réinfesté par le voisin. Pour préparer la journée, il nous faut :",
            {
              checklist: [
                "L'adresse, le nombre de logements et d'étages",
                'La liste des logements signalés, avec le parasite',
                'Des photos, et les traitements déjà faits dans les derniers mois',
                'Une personne sur place avec les clés',
                'Les consignes remises à chaque logement, dans la langue du locataire',
                "La date limite s'il y a un avis de la Ville ou une audience",
              ],
            },
            "Le jour venu, notez chaque logement : fait, porte fermée ou non préparé. Au moment de la soumission, demandez quel suivi vous recevrez. Pour les pièges, le regroupement par colonne et le tableau de suivi, lisez le guide [traiter tout un immeuble](guide/whole-building).",
          ],
        },
        {
          heading: 'Aires communes et chutes à déchets',
          blocks: [
            {
              list: [
                "Chute à déchets : trappes qui ferment mal, résidus collés et local du bas",
                'Conteneurs et compacteur : couvercles et sol autour',
                'Buanderie et rangements : objets abandonnés, carton, textiles',
                'Sous-sol et vide sanitaire : entrées de souris au bas des murs et autour des tuyaux',
                'Garage et porte arrière : jour sous les portes',
              ],
            },
            "[Santé Canada](https://www.canada.ca/fr/sante-canada/services/conseils-pour-controle-parasites/blattes.html) recommande de sceller les fissures et les ouvertures autour des tuyaux contre les coquerelles. On vous dit quelles ouvertures faire réparer.",
            "Le prix est à déterminer selon le nombre de logements, le parasite et le suivi. Commencez par une [estimation](commercialQuote). Pour les immeubles où le problème revient, voyez le [service mensuel](business/monthly-contract).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Pouvez-vous ne traiter qu\'un seul logement?',
          answer: "Oui, après avoir vérifié les logements voisins. Si on ne voit rien ailleurs, on traite celui-là et on fixe un contrôle.",
        },
        {
          question: 'Est-ce que notre concierge doit être présent?',
          answer: "C'est préférable. Cette personne connaît les locataires, les clés, les fuites et les logements où la préparation risque de manquer.",
        },
        {
          question: 'Parlez-vous aux locataires en anglais et en français?',
          answer: "Oui, au téléphone et sur place. Si des locataires parlent une autre langue, indiquez-le dans votre demande et prévoyez quelqu'un pour traduire.",
        },
        {
          question: 'Des locataires se plaignent de souris dans un seul coin de l\'immeuble. Par où commencer?',
          answer: "Par les logements de ce coin et ce qu'il y a en dessous : sous-sol, local à déchets, entrée des tuyaux. On pose des pièges et on relève les ouvertures. La page sur les [souris](pest/mice) montre quoi chercher.",
        },
      ],
    },
    en: {
      name: 'Property managers',
      cardText: 'The reported unit and its neighbours, common areas, garbage chutes, and many units treated on the same day.',
      title: 'Pest control for property managers in Montreal',
      description: 'Pest control for apartment buildings: inspection around the infested unit, preparation, common areas and many units treated on the same day.',
      heading: 'Apartment building pest control for managers and owners',
      summary: 'We inspect around the reported unit, explain how to prepare and can treat many units on the same day. We have treated 60 to 100 units in a single day.',
      sections: [
        {
          heading: 'Around an infested unit',
          blocks: [
            'Treating only the unit that called is not always enough. [Bed bugs](pest/bed-bugs) and cockroaches move from one unit to the next. We start at the reported unit and widen the search.',
            {
              table: {
                caption: 'Inspection order, starting from the reported unit',
                head: ['Where', 'What to check', 'Next step'],
                rows: [
                  ['Reported unit', 'Beds and sofas for bed bugs, kitchen and bathroom for cockroaches', 'Treatment and a follow-up date'],
                  ['Neighbours on each side', 'Shared walls and pipe openings', 'Treatment if we find signs'],
                  ['Above and below', 'Plumbing stacks and ducts', 'Treatment if we find signs'],
                  ['Common areas on that floor', 'Laundry, storage, hallway', 'Traps and openings to seal'],
                ],
              },
            },
            'For bed bugs, this "box" inspection comes from a [Montreal public health](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_Pub_2025_03_27_GuidePGIPunaisesLitPersonnesAineesMtl.pdf) guide (in French) written for seniors\' residences. The guide says to repeat it around every new case.',
          ],
        },
        {
          heading: 'Notices, access and preparation',
          blocks: [
            'You send the access notices and open the doors. Attach the preparation instructions for [bed bugs](guide/prepare-bed-bug-treatment) or [cockroaches](guide/prepare-cockroach-treatment) to the notice. In Montreal, the exterminator must also notify residents in writing at least 3 days before a bed bug treatment, then come back to check between the 15th and 30th day ([By-law 03-096](https://montreal.ca/reglements-municipaux/recherche/60d7656afd6531443f578d96), in French, sections 25.0.1 and 25.0.2). The [landlord guide](guide/landlord-pests) explains your obligations and has a bilingual access notice to copy.',
            'One badly prepared unit affects the neighbours too. Ask tenants to tell you ahead of time if they cannot get ready, so we can plan another date.',
            'Nobody stays in the unit while a pesticide is applied, pets included, according to the [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company). After most applications in a residential building, the exterminator must give the occupants concerned a [written notice](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf) (in French) with the area treated, the product, the permit number, and the date and time the restriction ends.',
          ],
        },
        {
          heading: 'Many units on the same day',
          blocks: [
            'Treating the affected units on the same day lowers the risk that a treated unit is reinfested from next door. To plan the day, we need:',
            {
              checklist: [
                'The address and the number of units and floors',
                'The list of reported units, with the pest',
                'Photos, and any treatments done in recent months',
                'Someone on site with the keys',
                'Preparation instructions delivered to each unit, in the tenant\'s language',
                'The deadline if there is a City notice or a hearing',
              ],
            },
            'On the day, mark each unit: done, door locked or not prepared. When you ask for the quote, ask what follow-up you will receive. For traps, grouping units by stack and a tracking table, read the guide on [treating a whole building](guide/whole-building).',
          ],
        },
        {
          heading: 'Common areas and garbage chutes',
          blocks: [
            {
              list: [
                'Garbage chute: doors that do not close, stuck residue and the room at the bottom',
                'Dumpsters and compactor: lids and the ground around them',
                'Laundry and lockers: abandoned items, cardboard, fabrics',
                'Basement and crawl space: mouse entry points at the foot of walls and around pipes',
                'Garage and back door: gaps under doors',
              ],
            },
            '[Health Canada](https://www.canada.ca/en/health-canada/services/pest-control-tips/cockroaches.html) recommends sealing cracks and pipe openings against cockroaches. We tell you which openings to have repaired.',
            'The price is to be determined by the number of units, the pest and the follow-up. Start with an [estimate](commercialQuote). For buildings where the problem keeps coming back, see [monthly service](business/monthly-contract).',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can you treat just one unit?',
          answer: 'Yes, after checking the units around it. If we see nothing elsewhere, we treat that one and set a follow-up.',
        },
        {
          question: 'Does our janitor need to be there?',
          answer: 'Ideally, yes. That person knows the tenants, the keys, the leaks and the units likely to be unprepared.',
        },
        {
          question: 'Do you speak to tenants in English and French?',
          answer: 'Yes, on the phone and on site. If some tenants speak another language, say so in your request and plan for someone to translate.',
        },
        {
          question: 'Tenants in one corner of the building report mice. Where do we start?',
          answer: 'With the units in that corner and what is under them: basement, garbage room, pipe entries. We set traps and list the openings. The [mice](pest/mice) page shows what to look for.',
        },
      ],
    },
  },
};

export default propertyManagers;
