import type { Localized, PageMeta, Section } from '../types';

export interface LegalText extends PageMeta {
  heading: string;
  summary: string;
  sections: Section[];
}

export interface LegalPage {
  updated: string;
  text: Localized<LegalText>;
}

const CONTACT_FR = 'Écrivez à [snpest20@gmail.com](mailto:snpest20@gmail.com) ou appelez le [514 582-4400](tel:+15145824400). Notre adresse est le 2311, rue Lise, Montréal (Québec) H8N 1M7.';
const CONTACT_EN = 'Write to [snpest20@gmail.com](mailto:snpest20@gmail.com) or call [514 582-4400](tel:+15145824400). Our address is 2311 rue Lise, Montréal, Quebec H8N 1M7.';

export const PRIVACY: LegalPage = {
  updated: '2026-12-25',
  text: {
    fr: {
      title: 'Politique de confidentialité | SN Pest Control',
      description: 'Quels renseignements personnels SN Pest Control recueille, pourquoi, qui les reçoit, et comment en demander une copie, la correction ou la suppression.',
      heading: 'Politique de confidentialité',
      summary: "SN Pest Control (« nous ») protège vos renseignements personnels selon la Loi 25 du Québec et, quand ils sortent de la province, selon la loi fédérale (LPRPDE). Cette page explique ce que nous recueillons, pourquoi, et quels sont vos droits.",
      sections: [
        {
          heading: 'Personne responsable et coordonnées',
          blocks: [
            "La personne qui dirige SN Pest Control est responsable de la protection de vos renseignements personnels. La Loi 25 confie ce rôle à [la personne qui a la plus haute autorité dans l'entreprise](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/responsable-protection-renseignements-personnels-entreprise).",
            'Pour une question, une plainte ou une demande au sujet de cette politique :',
            CONTACT_FR,
          ],
        },
        {
          heading: 'Renseignements que vous nous donnez',
          blocks: [
            'Quand vous demandez un service, nous recueillons :',
            {
              list: [
                'vos coordonnées : nom, adresse, courriel et téléphone;',
                'des détails sur le bâtiment : type, taille et emplacement;',
                'des détails sur le service : demandes, historique des traitements et préférences;',
                "ce que vous nous dites des occupants : allergie, problème de santé, présence d'enfants, d'animaux ou de personnes vulnérables;",
                'les messages et les photos que vous nous envoyez;',
                'les renseignements de paiement : adresse de facturation et mode de paiement. Un fournisseur de paiement externe traite les paiements par carte.',
              ],
            },
            'Un renseignement sur la santé est sensible. Donnez-nous seulement ce qui sert à préparer le traitement et à fixer le délai de retour.',
            "Vous pouvez refuser de nous donner un renseignement. Sans coordonnées ni adresse, par contre, nous ne pouvons pas fixer de rendez-vous.",
          ],
        },
        {
          heading: 'Renseignements recueillis par le site',
          blocks: [
            "Le site n'a pas de formulaire de contact, de compte client ni de paiement en ligne.",
            "Le serveur de [Vercel](https://vercel.com/legal/privacy-notice), qui héberge le site, peut enregistrer votre adresse IP, la ville et le pays qui y correspondent, votre type de navigateur, votre système d'exploitation, les pages vues et le moment de la visite.",
            "Le calculateur de prix fonctionne dans votre navigateur. Il garde vos choix jusqu'à ce que vous fermiez l'onglet. Ils ne nous sont pas envoyés, sauf si vous nous transmettez l'estimation par WhatsApp ou par courriel.",
            "Le site ne dépose pas de témoins (cookies). Il n'a ni outil de statistiques ni publicité.",
            "Si vous nous écrivez sur WhatsApp ou si vous ouvrez notre fiche Google, les politiques de [WhatsApp](https://www.whatsapp.com/legal/privacy-policy?lang=fr) et de [Google](https://policies.google.com/privacy?hl=fr-CA) s'appliquent aussi.",
          ],
        },
        {
          heading: 'Pourquoi nous les utilisons',
          blocks: [
            {
              list: [
                'Fournir le service : fixer les rendez-vous et faire les traitements.',
                'Communiquer avec vous : répondre à vos questions, préparer une soumission et envoyer des rappels.',
                'Facturer et tenir les registres de paiement.',
                'Respecter les lois, les règlements et les exigences de nos permis.',
              ],
            },
            'Pour une autre utilisation, comme publier une photo de votre logement, la loi exige en général votre consentement. Elle exige aussi [votre consentement](https://ised-isde.canada.ca/site/loi-canadienne-anti-pourriel/fr/obtenir-consentement-pour-envoyer-courriels) pour un courriel ou un texto publicitaire. Vous pouvez nous dire en tout temps de ne pas utiliser vos renseignements pour de la publicité.',
          ],
        },
        {
          heading: 'Qui reçoit ces renseignements',
          blocks: [
            "Dans l'entreprise, la loi réserve l'accès à vos renseignements aux personnes qui en ont besoin pour leur travail. À l'extérieur, certains renseignements passent par :",
            {
              list: [
                "Vercel, l'hébergeur du site, pour les données techniques de votre visite;",
                'Google, pour les courriels envoyés à notre adresse Gmail;',
                'WhatsApp, si vous choisissez de nous y écrire;',
                'le fournisseur externe qui traite les paiements par carte;',
                "les autorités, quand la loi l'exige.",
              ],
            },
            "Par exemple, à Montréal, un exterminateur doit [déclarer à la Ville](https://montreal.ca/demarches/declarer-une-intervention-dextermination-de-punaises-de-lit) chaque intervention contre les punaises de lit dans un délai de 5 jours.",
          ],
        },
        {
          heading: "Renseignements à l'extérieur du Québec",
          blocks: [
            "Google, WhatsApp et Vercel peuvent traiter ou garder vos courriels, vos messages et les données techniques de votre visite dans d'autres pays, comme les États-Unis. D'autres lois s'y appliquent.",
            'Pour nous joindre sans courriel ni WhatsApp, appelez le [514 582-4400](tel:+15145824400).',
          ],
        },
        {
          heading: 'Combien de temps nous les gardons',
          blocks: [
            "Une entreprise doit [détruire ou anonymiser un renseignement personnel](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/conservation-destruction-renseignements-personnels) quand il ne sert plus aux fins prévues, sauf si une loi fixe une durée de conservation. Deux durées s'appliquent à nous :",
            {
              list: [
                "les factures et les pièces comptables, en général [six ans](https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/tenue-registres-comptables/conserver-vos-registres-pendant-combien-temps-comment-obtenir-permission-detruire-avant-fin-delai-conservation.html) après la fin de l'année d'imposition visée;",
                "les registres d'achat et d'utilisation des pesticides, [cinq ans](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf).",
              ],
            },
            'Vous pouvez nous demander combien de temps nous gardons le reste, comme vos messages et vos photos.',
          ],
        },
        {
          heading: 'Vos droits',
          blocks: [
            'Vous pouvez :',
            {
              list: [
                'demander une copie des renseignements que nous avons sur vous;',
                'faire corriger un renseignement inexact ou incomplet;',
                'demander la suppression de vos renseignements, sauf de ceux que la loi nous oblige à garder;',
                "retirer votre consentement quand l'utilisation de vos renseignements en dépend;",
                "recevoir dans un format informatique courant les renseignements informatisés que vous nous avez donnés, ou les faire envoyer à une autre organisation autorisée à les recueillir;",
                "demander qu'un renseignement ne soit plus diffusé, ou qu'un lien qui y mène soit retiré, si sa diffusion est illégale ou vous cause un préjudice grave.",
              ],
            },
          ],
        },
        {
          heading: 'Comment faire une demande',
          blocks: [
            "Écrivez à la personne responsable aux coordonnées données au début de cette page et dites ce que vous voulez obtenir ou corriger. Nous devrons vérifier votre identité. Vous pouvez aussi nous appeler, mais il faut une demande écrite pour avoir un recours devant la Commission d'accès à l'information.",
            "La loi nous donne [30 jours pour répondre](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/citoyens-protection-renseignements-personnels/acces-et-protection-renseignements-personnels). Une absence de réponse équivaut à un refus, et un refus doit être expliqué.",
            "L'accès est gratuit en principe. S'il y a des frais de transcription, de reproduction ou d'envoi, nous devons vous en donner le montant approximatif avant.",
          ],
        },
        {
          heading: 'Sécurité et incidents',
          blocks: [
            'Nous prenons des mesures techniques et administratives pour protéger vos renseignements :',
            {
              list: [
                'chiffrement des données pendant leur transmission et leur stockage;',
                'paiements traités par des fournisseurs conformes à la norme PCI-DSS;',
                'contrôle des accès et authentification;',
                'vérifications et mises à jour régulières.',
              ],
            },
            "Aucune mesure n'élimine tous les risques. Si un incident touche vos renseignements et risque de vous causer un préjudice sérieux, la loi nous oblige à [vous aviser et à aviser la Commission](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/incidents-confidentialite-mesures-securite-entreprises).",
          ],
        },
        {
          heading: 'Porter plainte',
          blocks: [
            "Vous pouvez nous écrire d'abord. Vous pouvez aussi porter plainte par écrit à la [Commission d'accès à l'information du Québec](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/citoyens-protection-renseignements-personnels/recours-devant-commission).",
            'Si nous refusons votre demande ou si nous ne répondons pas à temps, vous avez 30 jours pour demander à la Commission d\'examiner le désaccord.',
            "Quand des renseignements ont traversé une frontière, [la loi fédérale](https://www.priv.gc.ca/fr/sujets-lies-a-la-protection-de-la-vie-privee/lois-sur-la-protection-des-renseignements-personnels-au-canada/la-loi-sur-la-protection-des-renseignements-personnels-et-les-documents-electroniques-lprpde/r_o_p/prov-lprpde/) peut s'appliquer. C'est le Commissariat à la protection de la vie privée du Canada qui s'en occupe.",
          ],
        },
        {
          heading: 'Changements à cette politique',
          blocks: ['La loi nous oblige à vous aviser quand cette politique change. La date de la dernière mise à jour est indiquée au bas de la page.'],
        },
      ],
    },
    en: {
      title: 'Privacy policy | SN Pest Control Montreal',
      description: 'What personal information SN Pest Control collects, why, who receives it, and how to ask for a copy, a correction or its deletion.',
      heading: 'Privacy policy',
      summary: 'SN Pest Control ("we") protects your personal information under Quebec\'s Law 25 and, when it leaves the province, under the federal privacy law (PIPEDA). This page explains what we collect, why we collect it and what rights you have.',
      sections: [
        {
          heading: 'Person in charge and contact details',
          blocks: [
            'The person who runs SN Pest Control is responsible for protecting your personal information. Law 25 gives this role to [the person with the highest authority in the business](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/responsable-protection-renseignements-personnels-entreprise) (page in French).',
            'For a question, a complaint or a request about this policy:',
            CONTACT_EN,
          ],
        },
        {
          heading: 'Information you give us',
          blocks: [
            'When you ask for a service, we collect:',
            {
              list: [
                'your contact details: name, address, email and phone number;',
                'details about the property: type, size and location;',
                'details about the service: requests, treatment history and preferences;',
                'what you tell us about the people in the home: allergies, health conditions, and whether there are children, pets or vulnerable people;',
                'the messages and photos you send us;',
                'payment information: billing address and payment method. An outside payment provider processes card payments.',
              ],
            },
            'Health information is sensitive. Give us only what we need to prepare the treatment and set the return time.',
            'You can refuse to give us information. Without contact details and an address, though, we cannot book an appointment.',
          ],
        },
        {
          heading: 'Information the site collects',
          blocks: [
            'The site has no contact form, customer account or online payment.',
            'The server of [Vercel](https://vercel.com/legal/privacy-notice), which hosts the site, may record your IP address, the city and country it points to, your browser type, operating system, the pages you view and the time of your visit.',
            'The price calculator runs in your browser. It keeps your choices until you close the tab. They are not sent to us unless you send us the estimate by WhatsApp or email.',
            'The site does not set cookies. It has no analytics tools and no advertising.',
            'If you write to us on WhatsApp or open our Google listing, the policies of [WhatsApp](https://www.whatsapp.com/legal/privacy-policy?lang=en) and [Google](https://policies.google.com/privacy?hl=en-CA) also apply.',
          ],
        },
        {
          heading: 'Why we use it',
          blocks: [
            {
              list: [
                'To provide the service: book appointments and carry out treatments.',
                'To communicate with you: answer questions, prepare quotes and send reminders.',
                'To bill you and keep payment records.',
                'To comply with laws, regulations and the requirements of our permits.',
              ],
            },
            'For any other use, such as publishing a photo of your home, the law generally requires your consent. It also requires [your consent](https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en/getting-consent-send-email) for advertising sent by email or text. You can tell us at any time not to use your information for advertising.',
          ],
        },
        {
          heading: 'Who receives this information',
          blocks: [
            'Inside the business, the law limits access to your information to the people who need it for their work. Outside, some information goes through:',
            {
              list: [
                'Vercel, which hosts the site, for the technical data about your visit;',
                'Google, for emails sent to our Gmail address;',
                'WhatsApp, if you choose to write to us there;',
                'the outside provider that processes card payments;',
                'the authorities, when the law requires it.',
              ],
            },
            'For example, an exterminator in Montreal must [declare every bed bug treatment to the city](https://montreal.ca/en/declare-bedbug-extermination-work) within 5 days.',
          ],
        },
        {
          heading: 'Information outside Quebec',
          blocks: [
            'Google, WhatsApp and Vercel may process or keep your emails, your messages and the technical data about your visit in other countries, such as the United States. Other laws apply there.',
            'To reach us without email or WhatsApp, call [514 582-4400](tel:+15145824400).',
          ],
        },
        {
          heading: 'How long we keep it',
          blocks: [
            'A business must [destroy or anonymize personal information](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/conservation-destruction-renseignements-personnels) (page in French) once it is no longer needed for its purpose, unless a law sets a retention period. Two periods apply to us:',
            {
              list: [
                'invoices and accounting records, generally [six years](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records/where-keep-your-records-long-request-permission-destroy-them-early.html) after the end of the tax year they relate to;',
                'records of pesticide purchases and use, [five years](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/obligations-gestion-parasitaire.pdf) (document in French).',
              ],
            },
            'You can ask us how long we keep the rest, such as your messages and photos.',
          ],
        },
        {
          heading: 'Your rights',
          blocks: [
            'You can:',
            {
              list: [
                'ask for a copy of the information we hold about you;',
                'have inaccurate or incomplete information corrected;',
                'ask us to delete it, except what the law requires us to keep;',
                'withdraw your consent where we rely on it;',
                'receive the computerized information you gave us in a commonly used digital format, or have it sent to another organization that is allowed to collect it;',
                'ask that information no longer be published, or that a link to it be removed, if publishing it is illegal or causes you serious harm.',
              ],
            },
          ],
        },
        {
          heading: 'How to make a request',
          blocks: [
            'Write to the person in charge at the contact details at the top of this page and say what you want to receive or correct. We will need to verify your identity. You can also call us, but only a written request can be taken to the Commission d\'accès à l\'information, Quebec\'s privacy regulator.',
            'The law gives us [30 days to answer](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/citoyens-protection-renseignements-personnels/acces-et-protection-renseignements-personnels) (page in French). No answer counts as a refusal, and a refusal must be explained.',
            'Access is free in principle. If there are transcription, copying or sending costs, we must tell you the approximate amount first.',
          ],
        },
        {
          heading: 'Security and incidents',
          blocks: [
            'We use technical and administrative measures to protect your information:',
            {
              list: [
                'encryption of data in transit and in storage;',
                'payments processed by PCI-DSS compliant providers;',
                'access controls and authentication;',
                'regular checks and updates.',
              ],
            },
            'No measure removes every risk. If an incident affects your information and could cause you serious harm, the law requires us to [notify you and the Commission](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/incidents-confidentialite-mesures-securite-entreprises) (page in French).',
          ],
        },
        {
          heading: 'Making a complaint',
          blocks: [
            'You can write to us first. You can also file a written complaint with the [Commission d\'accès à l\'information du Québec](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/citoyens-protection-renseignements-personnels/recours-devant-commission) (page in French).',
            'If we refuse your request or do not answer in time, you have 30 days to ask the Commission to examine the disagreement. It has a [form in English](https://www.cai.gouv.qc.ca/english) for this.',
            'When information has crossed a border, [the federal law](https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/r_o_p/prov-pipeda/) may apply. The Office of the Privacy Commissioner of Canada oversees it.',
          ],
        },
        {
          heading: 'Changes to this policy',
          blocks: ['The law requires us to notify you when this policy changes. The date of the last update is at the bottom of the page.'],
        },
      ],
    },
  },
};

export const TERMS: LegalPage = {
  updated: '2026-12-24',
  text: {
    fr: {
      title: 'Conditions de service et garantie | SN Pest Control',
      description: 'Soumissions, annulations, préparation, paiement, garantie de 30 à 90 jours et responsabilité : les conditions des services de SN Pest Control à Montréal.',
      heading: 'Conditions de service',
      summary: "Ces conditions s'appliquent aux services d'extermination de SN Pest Control (« nous ») offerts au client (« vous »). En retenant nos services, vous acceptez ces conditions.",
      sections: [
        {
          heading: 'Services offerts',
          blocks: [
            {
              list: [
                'Traitement contre les punaises de lit',
                'Traitement contre les souris et les rats',
                'Traitement contre les coquerelles, les fourmis, les araignées, les guêpes et les autres insectes',
                'Inspection et évaluation du bâtiment',
                'Prévention',
                'Suivis et surveillance',
              ],
            },
            'Nous desservons Montréal, Laval, Longueuil et les environs, dans un rayon de 50 km du centre-ville de Montréal.',
          ],
        },
        {
          heading: 'Soumissions et rendez-vous',
          blocks: [
            {
              list: [
                "Une soumission est une estimation basée sur les renseignements que vous donnez. Elle peut changer après l'inspection.",
                'Une soumission est valide pendant 30 jours.',
                'Les rendez-vous dépendent des disponibilités. Nous essayons de venir le jour même ou le lendemain.',
                'Pour annuler ou déplacer un rendez-vous, avisez-nous au moins 24 heures à l\'avance.',
              ],
            },
          ],
        },
        {
          heading: 'Vos responsabilités',
          blocks: [
            'Avant le traitement, vous devez :',
            {
              list: [
                'suivre nos consignes de préparation;',
                'donner un accès sécuritaire aux zones à traiter;',
                'retirer ou protéger vos effets personnels selon les consignes;',
                'nous aviser de tout problème de santé, allergie ou sensibilité;',
                "nous aviser de la présence d'animaux, d'enfants ou de personnes vulnérables.",
              ],
            },
            'Pendant et après le traitement, vous devez :',
            {
              list: [
                "quitter les lieux pendant la durée indiquée, en général au moins 6 heures pour un traitement intérieur, et plus longtemps pour les bébés, les enfants, les femmes enceintes et les personnes qui ont des problèmes respiratoires ou des allergies;",
                'garder les enfants et les animaux loin des zones traitées, selon les consignes;',
                'aérer à votre retour, selon les consignes.',
              ],
            },
          ],
        },
        {
          heading: 'Prix et paiement',
          blocks: [
            {
              list: [
                'Les prix sont en dollars canadiens.',
                'Les prix affichés sur ce site comprennent la TPS et la TVQ.',
                "Le paiement est dû à la fin du service, sauf entente contraire.",
                'Nous acceptons l\'argent comptant, les cartes de crédit et de débit et les virements.',
                'Un paiement en retard porte intérêt à 2 % par mois (24 % par an).',
              ],
            },
          ],
        },
        {
          heading: 'Garantie',
          blocks: [
            'Nous garantissons que :',
            {
              list: [
                'le service est exécuté selon les normes du métier;',
                'nous respectons les lois et règlements applicables;',
                'les traitements sont faits par des techniciens certifiés;',
                'les produits utilisés sont homologués par Santé Canada et permis au Québec.',
              ],
            },
            'Si les parasites reviennent pendant la période de garantie, nous traitons de nouveau sans frais. La période varie selon le service, en général de 30 à 90 jours.',
            'La garantie ne s\'applique pas si les consignes de préparation ou les consignes après le traitement n\'ont pas été suivies.',
          ],
        },
        {
          heading: 'Limite de responsabilité',
          blocks: [
            'Notre responsabilité totale pour une réclamation liée à un service ne dépasse pas le montant payé pour ce service.',
            'Nous ne sommes pas responsables :',
            {
              list: [
                'des dommages causés par les parasites avant le traitement;',
                'des dommages dus au non-respect des consignes;',
                'des dommages indirects, accessoires, consécutifs ou punitifs;',
                "de la perte d'activités, de profits ou de revenus.",
              ],
            },
            'Rien dans ces conditions ne limite les droits que la Loi sur la protection du consommateur du Québec vous donne.',
          ],
        },
        { heading: 'Nous joindre', blocks: ['Pour une question sur ces conditions :', CONTACT_FR] },
      ],
    },
    en: {
      title: 'Terms of service and warranty | SN Pest Control',
      description: 'Quotes, cancellations, preparation, payment, the 30 to 90 day warranty and liability: the terms for SN Pest Control services in Montreal.',
      heading: 'Terms of service',
      summary: 'These terms apply to the pest control services SN Pest Control ("we") provides to the customer ("you"). By hiring us, you accept them.',
      sections: [
        {
          heading: 'Services',
          blocks: [
            {
              list: [
                'Bed bug treatment',
                'Mouse and rat treatment',
                'Treatment for cockroaches, ants, spiders, wasps and other insects',
                'Property inspection and assessment',
                'Prevention',
                'Follow-up visits and monitoring',
              ],
            },
            'We serve Montreal, Laval, Longueuil and nearby areas within 50 km of downtown Montreal.',
          ],
        },
        {
          heading: 'Quotes and appointments',
          blocks: [
            {
              list: [
                'A quote is an estimate based on the information you give us. It may change after the inspection.',
                'A quote is valid for 30 days.',
                'Appointments depend on availability. We try to come the same day or the next day.',
                'To cancel or move an appointment, give us at least 24 hours\' notice.',
              ],
            },
          ],
        },
        {
          heading: 'Your responsibilities',
          blocks: [
            'Before treatment, you must:',
            {
              list: [
                'follow our preparation instructions;',
                'give us safe access to the areas to be treated;',
                'remove or protect your belongings as instructed;',
                'tell us about any health condition, allergy or sensitivity;',
                'tell us about pets, children or vulnerable people in the home.',
              ],
            },
            'During and after treatment, you must:',
            {
              list: [
                'leave the premises for the time we give you, usually at least 6 hours for an indoor treatment, and longer for babies, children, pregnant women and people with respiratory problems or allergies;',
                'keep children and pets away from treated areas as instructed;',
                'air out the premises when you return, as instructed.',
              ],
            },
          ],
        },
        {
          heading: 'Prices and payment',
          blocks: [
            {
              list: [
                'Prices are in Canadian dollars.',
                'Prices shown on this site include GST and QST.',
                'Payment is due when the service is done, unless we agree otherwise.',
                'We accept cash, credit cards, debit cards and electronic transfers.',
                'Late payments bear interest at 2% per month (24% per year).',
              ],
            },
          ],
        },
        {
          heading: 'Warranty',
          blocks: [
            'We warrant that:',
            {
              list: [
                'the service is carried out to industry standards;',
                'we comply with the laws and regulations that apply;',
                'certified technicians perform the treatments;',
                'the products we use are registered by Health Canada and allowed in Quebec.',
              ],
            },
            'If the pests return during the warranty period, we treat again at no extra charge. The period varies by service, usually 30 to 90 days.',
            'The warranty does not apply if the preparation instructions or the instructions after treatment were not followed.',
          ],
        },
        {
          heading: 'Limit of liability',
          blocks: [
            'Our total liability for a claim related to a service does not exceed the amount paid for that service.',
            'We are not liable for:',
            {
              list: [
                'damage caused by pests before treatment;',
                'damage caused by not following instructions;',
                'indirect, incidental, consequential or punitive damages;',
                'loss of business, profits or revenue.',
              ],
            },
            'Nothing in these terms limits the rights you have under Quebec\'s Consumer Protection Act.',
          ],
        },
        { heading: 'Contact us', blocks: ['For a question about these terms:', CONTACT_EN] },
      ],
    },
  },
};

export const ACCESSIBILITY: LegalPage = {
  updated: '2026-12-24',
  text: {
    fr: {
      title: 'Accessibilité du site | SN Pest Control',
      description: "Ce que nous faisons pour que ce site fonctionne au clavier, avec un lecteur d'écran et sur petit écran, et comment nous signaler un problème d'accès.",
      heading: 'Accessibilité',
      summary: "Nous voulons que tout le monde puisse trouver un prix et nous joindre. Ce site vise le niveau AA des règles WCAG 2.2, plus récentes que celles exigées par la loi ontarienne sur l'accessibilité (LAPHO).",
      sections: [
        {
          heading: 'Ce que le site permet',
          blocks: [
            {
              list: [
                'Tout le site, menu et calculateur de prix compris, fonctionne au clavier.',
                'Un lien au début de chaque page mène directement au contenu.',
                'Le texte peut être agrandi à 200 % sans perdre de contenu.',
                "Les textes et les boutons ont un contraste d'au moins 4,5 pour 1.",
                'Les photos utiles ont une description pour les lecteurs d\'écran.',
                "Les animations s'arrêtent si votre appareil est réglé pour les réduire.",
              ],
            },
          ],
        },
        {
          heading: 'Autres façons de nous joindre',
          blocks: ["Si une partie du site ne fonctionne pas pour vous, on peut vous donner les mêmes renseignements au téléphone, par courriel ou par WhatsApp, y compris le prix et la liste de préparation.", CONTACT_FR],
        },
        {
          heading: 'Signaler un problème',
          blocks: ["Dites-nous quelle page vous consultiez, ce que vous essayiez de faire et l'appareil ou l'aide technique que vous utilisez. On vous répondra dans le format qui vous convient."],
        },
      ],
    },
    en: {
      title: 'Website accessibility | SN Pest Control',
      description: 'What we do so this site works with a keyboard, a screen reader and a small screen, and how to tell us about a problem using it.',
      heading: 'Accessibility',
      summary: 'We want everyone to be able to find a price and reach us. This site aims for WCAG 2.2 level AA, a newer version than the one required by Ontario\'s accessibility law (AODA).',
      sections: [
        {
          heading: 'What the site supports',
          blocks: [
            {
              list: [
                'The whole site works with a keyboard, including the menu and the price calculator.',
                'A link at the start of each page goes straight to the content.',
                'Text can be enlarged to 200% without losing content.',
                'Text and buttons have a contrast of at least 4.5 to 1.',
                'Photos that carry information have a description for screen readers.',
                'Animations stop if your device asks for less motion.',
              ],
            },
          ],
        },
        {
          heading: 'Other ways to reach us',
          blocks: ['If part of the site does not work for you, we can give you the same information by phone, email or WhatsApp, including the price and the preparation list.', CONTACT_EN],
        },
        {
          heading: 'Report a problem',
          blocks: ['Tell us which page you were on, what you were trying to do, and the device or assistive technology you use. We will answer in the format that suits you.'],
        },
      ],
    },
  },
};
