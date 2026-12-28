import type { Guide } from '../types';

const commercialContract: Guide = {
  published: '2026-12-27',
  updated: '2026-12-27',
  photo: 'rats',
  related: ['business/monthly-contract', 'commercialQuote', 'guide/choose-exterminator', 'guide/pest-log'],
  sources: [
    { label: "Gouvernement du Québec, recourir aux services d'une entreprise de gestion parasitaire", url: 'https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire' },
    { label: 'Office de la protection du consommateur, transaction entre 2 commerçants', url: 'https://www.opc.gouv.qc.ca/commercant/pratique-commerce/transaction/deux-commercants/' },
    { label: 'Office de la protection du consommateur, consommateur ou commerçant?', url: 'https://www.opc.gouv.qc.ca/commercant/secteur/vehicule/garage/reparation/consommateur-commercant/' },
    { label: "Agence canadienne d'inspection des aliments, lutte antiparasitaire", url: 'https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire' },
    { label: "Gouvernement du Québec, gestion parasitaire à l'intérieur des habitations (PDF)", url: 'https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf' },
    { label: "Langlois avocats, la résiliation d'un contrat d'entreprise ou de service", url: 'https://langlois.ca/ressources/le-regime-de-la-resiliation-dun-contrat-dentreprise-ou-de-service-avantageux/' },
  ],
  text: {
    fr: {
      title: 'Contrat de gestion parasitaire : quoi lire avant de signer',
      description: "Commerce ou immeuble : ce que le contrat doit préciser, les questions à poser, un tableau pour comparer deux soumissions et une liste à cocher.",
      cardText: 'Les clauses à lire, deux soumissions côte à côte et une liste à cocher avant de signer.',
      heading: "Lire un contrat de gestion parasitaire avant de signer, pour un commerce ou un immeuble",
      summary: "Avant de signer un contrat de gestion parasitaire, vérifiez le permis C5 de l'entreprise. Le texte doit donner la raison des interventions, le nom et le numéro d'homologation des produits et les endroits à traiter. Faites écrire tout ce qu'on vous promet, car la Loi sur la protection du consommateur ne s'applique généralement pas entre deux entreprises.",
      sections: [
        {
          heading: "Une entreprise n'est pas un consommateur",
          blocks: [
            "L'Office de la protection du consommateur écrit qu'une [entreprise n'est jamais considérée comme un consommateur](https://www.opc.gouv.qc.ca/commercant/secteur/vehicule/garage/reparation/consommateur-commercant/) et que la Loi sur la protection du consommateur n'encadre généralement pas les [transactions entre 2 commerçants](https://www.opc.gouv.qc.ca/commercant/pratique-commerce/transaction/deux-commercants/). Ne comptez pas sur les protections offertes aux particuliers. Avant de signer, lisez ce que le contrat dit de sa durée, de son renouvellement et de la façon d'y mettre fin.",
            "La Loi sur les pesticides permet de [demander à un tribunal d'annuler le contrat](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire) si l'entreprise n'a pas de permis, si la personne qui applique les produits n'est ni certifiée ni surveillée par une personne certifiée, ou si les travaux ne respectent pas le Code de gestion des pesticides. Si le contrat est annulé, vous pouvez être dédommagé pour ce que vous avez fourni, comme vos paiements. La personne qui s'adresse au tribunal doit en informer sans délai la direction régionale du ministère de l'Environnement.",
          ],
        },
        {
          heading: 'Ce qui doit être écrit',
          blocks: [
            "Selon le gouvernement du Québec, le contrat doit être détaillé. L'Agence canadienne d'inspection des aliments (ACIA) recommande d'autres points aux entreprises alimentaires qui confient ce travail à une firme. On vous conseille la même liste pour un entrepôt ou un immeuble.",
            {
              table: {
                caption: 'Ce que le contrat devrait dire, et la source de chaque point',
                head: ['Point', 'Ce que vous devriez y lire', 'Source'],
                rows: [
                  ['Raison', 'La nature et la raison des interventions', 'Québec'],
                  ['Produits', "Les noms exacts et les numéros d'homologation", 'Québec'],
                  ['Endroits', 'Les endroits à traiter, dedans et dehors', 'Québec et ACIA'],
                  ['Personnes', 'Qui fait quoi : la firme, et vos employés pour le ménage et les réparations', 'ACIA'],
                  ['Dispositifs', 'Un numéro pour chaque piège et chaque station, et leur place sur un plan', 'ACIA'],
                  ['Fréquence', 'Quand on inspecte et quand on remplace les appâts et les pièges', 'ACIA'],
                  ['Méthode', 'Les étapes qui évitent de contaminer les aliments et le matériel', 'ACIA'],
                  ['Comptes rendus', "Qui a fait la tâche, laquelle, son résultat, l'endroit, la date et l'heure", 'ACIA'],
                ],
              },
            },
            "L'ACIA précise que l'exploitant [reste responsable des dossiers](https://inspection.canada.ca/fr/controles-preventifs/lutte-antiparasitaire) même quand une firme fait le travail. Faites écrire au contrat ce qu'on vous remettra après chaque visite, et dans quel délai. Notre [modèle de registre](guide/pest-log) montre les renseignements à demander.",
          ],
        },
        {
          heading: 'Vérifier le permis et le certificat',
          blocks: [
            {
              list: [
                "Un permis C5 pour l'entreprise qui applique des pesticides chez ses clients.",
                "Un certificat CD5 pour la personne qui applique les produits, ou la surveillance d'une personne certifiée.",
                "Un permis de la municipalité, si elle en exige un. À Montréal, il en faut un pour les [pesticides utilisés à l'extérieur](https://montreal.ca/obtenir-un-permis-commercial-pour-lutilisation-de-pesticides) d'un bâtiment.",
              ],
            },
            "Demandez le numéro du permis et cherchez-le dans le registre public. Le guide pour [choisir un exterminateur](guide/choose-exterminator) montre comment, étape par étape.",
          ],
        },
        {
          heading: "Questions à poser à l'entreprise",
          blocks: [
            {
              list: [
                'Quel parasite avez-vous trouvé, et où?',
                "Qu'est-ce qui le fait entrer ou rester, et qui répare?",
                'Que proposez-vous sans pesticide?',
                'Quels endroits dois-je libérer ou fermer, et pendant combien de temps?',
                'Que faut-il faire avec les aliments, les ustensiles et la marchandise?',
                'Pouvez-vous venir en dehors de nos heures?',
                'Si un parasite revient entre deux visites, qui appelle-t-on et que se passe-t-il?',
                "Que devient l'équipement posé chez nous à la fin du contrat?",
              ],
            },
          ],
        },
        {
          heading: 'Comparer deux soumissions ligne par ligne',
          blocks: [
            "Imprimez la page et remplissez les deux colonnes avec ce qui est écrit dans chaque soumission. Si une case reste vide, posez la question à l'entreprise.",
            {
              table: {
                caption: 'Grille de comparaison à remplir',
                head: ['À comparer', 'Soumission A', 'Soumission B'],
                rows: [
                  ['Numéro du permis C5', '', ''],
                  ['Parasites couverts', '', ''],
                  ['Parasites exclus', '', ''],
                  ['Endroits couverts, dedans et dehors', '', ''],
                  ['Nombre de visites prévues', '', ''],
                  ['Visite de plus entre deux passages : incluse ou en sus', '', ''],
                  ['Pièges et stations : combien, à qui ils appartiennent', '', ''],
                  ['Colmatage des entrées : qui le fait', '', ''],
                  ['Compte rendu remis après la visite', '', ''],
                  ['Garantie : durée, parasite et conditions', '', ''],
                  ['Durée du contrat et renouvellement', '', ''],
                  ['Préavis et frais pour mettre fin au contrat', '', ''],
                  ['Prix, taxes incluses ou non', '', ''],
                ],
              },
            },
            "Le prix dépend du travail à faire. Comparez les montants une fois les autres lignes remplies. Pour notre service, demandez une [estimation](commercialQuote).",
          ],
        },
        {
          heading: 'Les signes qui devraient vous faire hésiter',
          blocks: [
            {
              list: [
                "L'entreprise ne donne pas de numéro de permis, ou le registre montre un permis expiré.",
                "Le prix final est donné sans que personne ait vu les lieux. L'entreprise doit inspecter avant d'intervenir.",
                "Le produit est décrit comme puissant, sans nom ni numéro d'homologation.",
                "Le représentant promet que tout sera réglé en une visite. Le gouvernement du Québec rappelle que plus d'une intervention peut être nécessaire.",
                "Le contrat prévoit des pulvérisations partout à date fixe, sans inspection et sans recherche de la cause.",
                "La garantie promise de vive voix n'est pas au contrat.",
              ],
            },
          ],
        },
        {
          heading: 'À cocher avant de signer',
          blocks: [
            {
              checklist: [
                "J'ai trouvé le permis C5 au registre public.",
                "Je sais qui applique les produits et avec quel certificat.",
                "Une inspection a eu lieu avant la soumission.",
                "Le contrat nomme les produits et leur numéro d'homologation.",
                'Les endroits couverts et les endroits exclus sont écrits.',
                'Je sais combien de visites sont prévues et ce que coûte une visite de plus.',
                'Je sais ce qui sera remis après chaque visite.',
                "J'ai lu les clauses de renouvellement et de résiliation, et je sais si le contrat me fait renoncer à l'article 2125 du Code civil.",
                'Une personne chez nous est chargée du registre et des réparations.',
              ],
            },
            "Pour voir ce que comprend notre service régulier, lisez la page du [contrat mensuel](business/monthly-contract).",
          ],
        },
      ],
      faqs: [
        {
          question: 'Peut-on résilier un contrat mensuel avant son échéance?',
          answer: "En général, oui, sauf si vous avez renoncé à ce droit dans le contrat. L'article 2125 du Code civil permet au client de [résilier un contrat de service](https://langlois.ca/ressources/le-regime-de-la-resiliation-dun-contrat-dentreprise-ou-de-service-avantageux/) sans prouver de faute, même quand le service est commencé. Vous payez alors le travail déjà fait et les dépenses engagées, en proportion du prix convenu, et l'entreprise vous rend les avances en trop. Elle peut aussi réclamer une perte réelle, mais pas ses profits futurs (article 2129). Entre entreprises, une clause claire peut vous enlever ce droit. Lisez donc ce que le contrat dit de la résiliation, du préavis, des frais et des stations. L'entreprise, elle, ne peut résilier que pour un motif sérieux, et jamais à contretemps (article 2126). Avant de cesser de payer, montrez le contrat à un avocat.",
        },
        {
          question: 'Faut-il un contrat pour une seule visite?',
          answer: "Demandez au moins une soumission écrite avec la raison de la visite, le nom et le numéro d'homologation des produits, les endroits à traiter, le prix et les conditions de la garantie. Une entente verbale est difficile à prouver à un inspecteur ou à votre propriétaire.",
        },
        {
          question: "Notre immeuble a des logements. Qu'est-ce qui change?",
          answer: "Après avoir appliqué un pesticide dans un bâtiment d'habitation, l'entreprise doit remettre un [avis écrit](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf) aux occupants concernés. Un appât solide dans une station fermée n'en demande pas. Les brumisateurs sont interdits dans ces bâtiments, et le poison à rongeurs doit être solide et placé dans un dispositif qui empêche les gens et les autres animaux d'y toucher. Écrivez au contrat qui prévient les locataires avant la visite.",
        },
        {
          question: "L'exterminateur garde-t-il des registres de son côté?",
          answer: "Oui. Le titulaire d'un permis C5 ou D5 tient un registre de ses achats et de ses utilisations de pesticides et [le conserve cinq ans](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf). Vos signalements et vos réparations n'y sont pas, alors tenez aussi [votre propre registre](guide/pest-log).",
        },
      ],
    },
    en: {
      title: 'Commercial pest control contract: what to read first',
      description: 'For a business or a building: what the contract should spell out, the questions to ask, a table to compare two quotes and a checklist to use before you sign.',
      cardText: 'The clauses to read, two quotes side by side and a checklist before you sign.',
      heading: 'Reading a commercial pest control contract before you sign, for a business or a building',
      summary: "Before you sign a commercial pest control contract, check the company's C5 permit. The text should give the reason for the work, the name and registration number of every product and the areas to be treated. Get every promise in writing, because Quebec's Consumer Protection Act generally does not apply between two businesses.",
      sections: [
        {
          heading: 'A business is not a consumer',
          blocks: [
            'The Office de la protection du consommateur says [a business is never treated as a consumer](https://www.opc.gouv.qc.ca/commercant/secteur/vehicule/garage/reparation/consommateur-commercant/) and that the Consumer Protection Act generally does not govern [deals between two merchants](https://www.opc.gouv.qc.ca/commercant/pratique-commerce/transaction/deux-commercants/) (both pages in French). Do not count on the protections individuals get. Before you sign, read what the contract says about its length, its renewal and how to end it.',
            'The Pesticides Act lets you [ask a court to cancel the contract](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company) if the company has no permit, if the person applying the products is neither certified nor supervised by someone who is, or if the work breaks the Pesticides Management Code. If the contract is cancelled, you may be compensated for what you provided, such as your payments. Anyone who goes to court must inform the regional branch of the environment ministry without delay.',
          ],
        },
        {
          heading: 'What has to be in writing',
          blocks: [
            'The Quebec government says the contract must be detailed. The Canadian Food Inspection Agency (CFIA) recommends more points to food businesses that hand this work to a company. We suggest the same list for a warehouse or an apartment building.',
            {
              table: {
                caption: 'What the contract should say, and where each point comes from',
                head: ['Point', 'What you should find', 'Source'],
                rows: [
                  ['Reason', 'The nature of the work and the reason for it', 'Quebec'],
                  ['Products', 'Exact names and registration numbers', 'Quebec'],
                  ['Areas', 'The places to be treated, inside and outside', 'Quebec and CFIA'],
                  ['People', 'Who does what: the company, and your staff for cleaning and repairs', 'CFIA'],
                  ['Devices', 'A number for every trap and station, and their place on a plan', 'CFIA'],
                  ['Frequency', 'When inspections happen and when bait and traps are replaced', 'CFIA'],
                  ['Method', 'The steps that keep food and equipment from being contaminated', 'CFIA'],
                  ['Records', 'Who did the task, which task, the result, the place, the date and time', 'CFIA'],
                ],
              },
            },
            'The CFIA states that the operator [stays responsible for the records](https://inspection.canada.ca/en/preventive-controls/pest-control) even when a company does the work. Have the contract say what you will receive after each visit, and how soon. Our [pest log template](guide/pest-log) shows the information to ask for.',
          ],
        },
        {
          heading: 'Check the permit and the certificate',
          blocks: [
            {
              list: [
                "A C5 permit for the company that applies pesticides at its customers' premises.",
                'A CD5 certificate for the person applying the products, or supervision by someone certified.',
                'A municipal permit, if the city asks for one. Montreal requires one for [pesticides used outside](https://montreal.ca/en/get-commercial-permit-pesticide-use) a building.',
              ],
            },
            'Ask for the permit number and look it up in the public register. The guide on [choosing an exterminator](guide/choose-exterminator) shows how, step by step.',
          ],
        },
        {
          heading: 'Questions to ask the company',
          blocks: [
            {
              list: [
                'Which pest did you find, and where?',
                'What lets it in or keeps it here, and who fixes that?',
                'What can you do without pesticide?',
                'Which areas do I have to clear or close, and for how long?',
                'What do we do with food, utensils and stock?',
                'Can you come outside our opening hours?',
                'If a pest turns up between visits, who do we call and what happens?',
                'What happens to the equipment left on site when the contract ends?',
              ],
            },
          ],
        },
        {
          heading: 'Compare two quotes line by line',
          blocks: [
            'Print the page and fill in both columns with what each quote says in writing. If a box stays empty, ask the company.',
            {
              table: {
                caption: 'Comparison grid to fill in',
                head: ['What to compare', 'Quote A', 'Quote B'],
                rows: [
                  ['C5 permit number', '', ''],
                  ['Pests covered', '', ''],
                  ['Pests excluded', '', ''],
                  ['Areas covered, inside and outside', '', ''],
                  ['Number of visits planned', '', ''],
                  ['Extra visit between scheduled ones: included or billed', '', ''],
                  ['Traps and stations: how many, who owns them', '', ''],
                  ['Sealing entry points: who does it', '', ''],
                  ['Report left after a visit', '', ''],
                  ['Warranty: length, pest and conditions', '', ''],
                  ['Contract term and renewal', '', ''],
                  ['Notice and fee to end the contract', '', ''],
                  ['Price, with or without taxes', '', ''],
                ],
              },
            },
            'The price depends on the work to be done. Compare the amounts once the other lines are filled in. For our service, ask for an [estimate](commercialQuote).',
          ],
        },
        {
          heading: 'Signs that should make you hesitate',
          blocks: [
            {
              list: [
                'The company gives no permit number, or the register shows an expired permit.',
                'The final price comes from someone who has not seen the premises. The company has to inspect before it treats.',
                'The product is described as strong, without a name or registration number.',
                'The salesperson promises that one visit will settle everything. The Quebec government says more than one may be needed.',
                'The contract calls for spraying everywhere on fixed dates, without an inspection or a search for the cause.',
                'The warranty you were promised in person is not in the contract.',
              ],
            },
          ],
        },
        {
          heading: 'Checklist before you sign',
          blocks: [
            {
              checklist: [
                'I found the C5 permit in the public register.',
                'I know who applies the products and under which certificate.',
                'Someone inspected the site before quoting.',
                'The contract names the products and their registration numbers.',
                'Covered and excluded areas are written down.',
                'I know how many visits are planned and what an extra one costs.',
                'I know what we receive after each visit.',
                'I have read the renewal and termination clauses, and I know whether the contract waives article 2125 of the Civil Code.',
                'One person on our side looks after the log and the repairs.',
              ],
            },
            'To see what our regular service covers, read the [monthly contract](business/monthly-contract) page.',
          ],
        },
      ],
      faqs: [
        {
          question: 'Can we end a monthly contract early?',
          answer: 'Usually yes, unless you gave up that right in the contract. Article 2125 of the Civil Code of Québec lets a client [end a contract for services](https://langlois.ca/en/insights/specific-regime-termination-contract-enterprise-contract-services-pros-cons/) without proving fault, even once the service has started. You then pay for the work already done and the expenses incurred, in proportion to the agreed price, and the company returns any excess advance. It can also claim an actual loss, but not its future profits (article 2129). Between businesses, a clear clause can take this right away. So read what the contract says about termination, notice, fees and the stations. The company can only end the contract for a serious reason, and never at an inopportune time (article 2126). Before you stop paying, show the contract to a lawyer.',
        },
        {
          question: 'Do we need a contract for a single visit?',
          answer: 'Ask for at least a written quote with the reason for the visit, the name and registration number of the products, the areas to be treated, the price and the warranty conditions. A verbal agreement is hard to prove to an inspector or to your landlord.',
        },
        {
          question: 'Our building has apartments. What changes?',
          answer: 'After applying a pesticide in a residential building, the company must give the occupants concerned a [written notice](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf) (in French). Solid bait in a closed station does not require one. Foggers are banned in these buildings, and rodent poison must be solid and placed in a device that keeps people and other animals from touching it. Put in the contract who warns tenants before the visit.',
        },
        {
          question: 'Does the exterminator keep records too?',
          answer: 'Yes. The holder of a C5 or D5 permit keeps a register of pesticide purchases and uses and [holds on to it for five years](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf) (in French). Your sightings and repairs are not in it, so keep [your own log](guide/pest-log) too.',
        },
      ],
    },
  },
};

export default commercialContract;
