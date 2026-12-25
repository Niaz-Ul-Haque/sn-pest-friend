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
  updated: '2026-12-24',
  text: {
    fr: {
      title: 'Politique de confidentialité | SN Pest Control',
      description: 'Quels renseignements personnels SN Pest Control recueille, pourquoi, et comment en demander une copie, la correction ou la suppression.',
      heading: 'Politique de confidentialité',
      summary: "SN Pest Control (« nous ») protège vos renseignements personnels selon la Loi 25 du Québec et la loi fédérale (LPRPDE). Cette page explique ce que nous recueillons, pourquoi, et quels sont vos droits.",
      sections: [
        {
          heading: 'Renseignements que vous nous donnez',
          blocks: [
            'Quand vous demandez un service, nous recueillons :',
            {
              list: [
                'vos coordonnées : nom, adresse, courriel et téléphone;',
                "des détails sur le bâtiment : type, taille et emplacement;",
                'des détails sur le service : demandes, historique des traitements et préférences;',
                'les renseignements de paiement : adresse de facturation et mode de paiement. Un fournisseur de paiement externe traite les paiements par carte.',
              ],
            },
          ],
        },
        {
          heading: 'Renseignements recueillis par le site',
          blocks: [
            "Le serveur qui héberge le site peut enregistrer votre adresse IP, votre type de navigateur, votre système d'exploitation, les pages vues et le moment de la visite.",
            "Le calculateur de prix fonctionne dans votre navigateur. Il garde vos choix jusqu'à ce que vous fermiez l'onglet. Ils ne nous sont pas envoyés, sauf si vous nous transmettez l'estimation par WhatsApp ou par courriel.",
            "Si vous nous écrivez sur WhatsApp ou si vous ouvrez notre fiche Google, les politiques de ces entreprises s'appliquent aussi.",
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
          ],
        },
        {
          heading: 'Vos droits',
          blocks: [
            'Selon la Loi 25 et la LPRPDE, vous pouvez :',
            {
              list: [
                'demander une copie des renseignements que nous avons sur vous;',
                'faire corriger un renseignement inexact ou incomplet;',
                'demander la suppression de vos renseignements, sauf de ceux que la loi nous oblige à garder;',
                "retirer votre consentement quand l'utilisation de vos renseignements en dépend.",
              ],
            },
            'Pour exercer un de ces droits, écrivez-nous ou appelez-nous aux coordonnées ci-dessous.',
          ],
        },
        {
          heading: 'Sécurité',
          blocks: [
            'Nous prenons des mesures techniques et administratives pour protéger vos renseignements :',
            {
              list: [
                'chiffrement des données pendant leur transmission et leur stockage;',
                'paiements traités par des fournisseurs conformes à la norme PCI-DSS;',
                "contrôle des accès et authentification;",
                'vérifications et mises à jour régulières.',
              ],
            },
          ],
        },
        { heading: 'Nous joindre', blocks: ['Pour une question, une plainte ou une demande au sujet de cette politique :', CONTACT_FR] },
      ],
    },
    en: {
      title: 'Privacy policy | SN Pest Control Montreal',
      description: 'What personal information SN Pest Control collects, why we collect it, and how to ask for a copy, a correction or its deletion.',
      heading: 'Privacy policy',
      summary: 'SN Pest Control ("we") protects your personal information under Quebec\'s Law 25 and the federal privacy law (PIPEDA). This page explains what we collect, why we collect it and what rights you have.',
      sections: [
        {
          heading: 'Information you give us',
          blocks: [
            'When you ask for a service, we collect:',
            {
              list: [
                'your contact details: name, address, email and phone number;',
                'details about the property: type, size and location;',
                'details about the service: requests, treatment history and preferences;',
                'payment information: billing address and payment method. An outside payment provider processes card payments.',
              ],
            },
          ],
        },
        {
          heading: 'Information the site collects',
          blocks: [
            'The server that hosts the site may record your IP address, browser type, operating system, the pages you view and the time of your visit.',
            'The price calculator runs in your browser. It keeps your choices until you close the tab. They are not sent to us unless you send us the estimate by WhatsApp or email.',
            'If you write to us on WhatsApp or open our Google listing, those companies\' policies also apply.',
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
          ],
        },
        {
          heading: 'Your rights',
          blocks: [
            'Under Law 25 and PIPEDA, you can:',
            {
              list: [
                'ask for a copy of the information we hold about you;',
                'have inaccurate or incomplete information corrected;',
                'ask us to delete it, except what the law requires us to keep;',
                'withdraw your consent where we rely on it.',
              ],
            },
            'To use any of these rights, write to us or call us at the contact details below.',
          ],
        },
        {
          heading: 'Security',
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
          ],
        },
        { heading: 'Contact us', blocks: ['For a question, a complaint or a request about this policy:', CONTACT_EN] },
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
