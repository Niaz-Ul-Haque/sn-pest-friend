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
  updated: '2027-01-02',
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
            "Le serveur de [Cloudflare](https://www.cloudflare.com/fr-fr/privacypolicy/), qui héberge le site, peut enregistrer votre adresse IP, la ville et le pays qui y correspondent, votre type de navigateur, votre système d'exploitation, les pages vues et le moment de la visite.",
            "Le calculateur de prix fonctionne dans votre navigateur. Il garde vos choix et ce que vous y écrivez jusqu'à ce que vous fermiez l'onglet. Ils ne nous sont pas envoyés, sauf si vous nous transmettez l'estimation par WhatsApp ou par courriel.",
            "Certains guides ont une liste à cocher. Votre navigateur garde les cases cochées sur votre appareil jusqu'à ce que vous les décochiez ou que vous effaciez les données du site. Elles ne nous sont pas envoyées.",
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
                "Cloudflare, l'hébergeur du site, pour les données techniques de votre visite;",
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
            "Google, WhatsApp et Cloudflare peuvent traiter ou garder vos courriels, vos messages et les données techniques de votre visite dans d'autres pays, comme les États-Unis. D'autres lois s'y appliquent.",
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
            'The server of [Cloudflare](https://www.cloudflare.com/privacypolicy/), which hosts the site, may record your IP address, the city and country it points to, your browser type, operating system, the pages you view and the time of your visit.',
            'The price calculator runs in your browser. It keeps your choices and what you type until you close the tab. They are not sent to us unless you send us the estimate by WhatsApp or email.',
            'Some guides have a tick list. Your browser keeps the ticked boxes on your device until you untick them or clear the site data. They are not sent to us.',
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
                'Cloudflare, which hosts the site, for the technical data about your visit;',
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
            'Google, WhatsApp and Cloudflare may process or keep your emails, your messages and the technical data about your visit in other countries, such as the United States. Other laws apply there.',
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
  updated: '2026-12-25',
  text: {
    fr: {
      title: 'Conditions de service et garantie | SN Pest Control',
      description: 'Garantie de 30 à 90 jours, annulation, prix et paiement, préparation, avis écrit et responsabilité : les conditions de SN Pest Control à Montréal.',
      heading: 'Conditions de service et garantie',
      summary: "Ces conditions s'appliquent aux services d'extermination de SN Pest Control (« nous ») offerts au client (« vous »). Lisez-les avant de retenir nos services, car vous les acceptez en nous confiant un traitement. Elles ne vous retirent aucun droit prévu par la loi.",
      sections: [
        {
          heading: 'Garantie',
          blocks: [
            'Si les parasites reviennent pendant la période de garantie, nous traitons de nouveau sans frais. La période varie selon le service, en général de 30 à 90 jours. Faites écrire la durée exacte dans votre contrat.',
            "Pour vous servir de la garantie, écrivez-nous ou appelez le [514 582-4400](tel:+15145824400). Dites-nous quand et où vous avez revu le parasite.",
            "La garantie ne s'applique pas si les consignes de préparation ou les consignes après le traitement n'ont pas été suivies.",
            "Contre les [punaises de lit](pest/bed-bugs), un deuxième traitement peut être nécessaire. Avant d'accepter le prix, demandez-nous s'il comprend ce deuxième traitement, combien il coûterait sinon et quand la garantie s'applique, puis faites écrire la réponse dans votre contrat.",
            "Nous ne pouvons pas promettre qu'aucun parasite ne reviendra. Le résultat dépend du parasite, de l'étendue du problème, de la préparation et, dans un immeuble, des logements voisins.",
            'Nous garantissons aussi que :',
            {
              list: [
                'le service est exécuté selon les normes du métier;',
                'nous respectons les lois et règlements applicables;',
                'les traitements sont faits par des techniciens certifiés;',
                'les produits utilisés sont homologués par Santé Canada et permis au Québec.',
              ],
            },
            "Notre garantie s'ajoute aux droits que la loi vous donne. Même quand elle est finie ou ne s'applique pas, un fournisseur doit [respecter le contrat de service](https://educaloi.qc.ca/capsules/le-fournisseur-de-services/) qu'il a conclu avec vous.",
          ],
        },
        {
          heading: 'Annuler un rendez-vous ou un contrat',
          blocks: [
            "Pour annuler ou déplacer un rendez-vous, avisez-nous au moins 24 heures à l'avance.",
            "Vous pouvez aussi [mettre fin à un contrat de service](https://educaloi.qc.ca/capsules/mettre-fin-contrat-service/) en tout temps et sans donner de raison, même si le travail est commencé. Vous devez en général payer le travail déjà fait, les dépenses engagées, les produits qui ne peuvent être ni repris ni réutilisés et la perte que l'annulation nous cause. Si vous avez versé une avance plus élevée que le travail accompli, nous devons rembourser la différence.",
            "La Loi sur la protection du consommateur peut vous donner d'autres droits, selon la façon dont le contrat est conclu :",
            {
              list: [
                "Vous invitez un commerçant chez vous pour une estimation et il vous convainc d'accepter sur place, ou il vous sollicite à votre porte : selon l'Office de la protection du consommateur, c'est du [commerce itinérant](https://www.opc.gouv.qc.ca/commercant/permis-certificat/commercant-itinerant/description). Vous pouvez [annuler sans frais ni explication](https://www.opc.gouv.qc.ca/consommateur/sujet/vente-itinerante/annulation) dans les 10 jours qui suivent la remise de votre exemplaire signé, et jusqu'à un an dans certains cas. Sauf exception, le commerçant ne peut ni [commencer le service](https://www.opc.gouv.qc.ca/consommateur/sujet/vente-itinerante/delai-service) ni prendre un paiement pendant ces 10 jours.",
                "Vous appelez vous-même un commerçant et lui demandez de venir parce que vous êtes prêt à conclure : selon l'Office, [ce n'est pas du commerce itinérant](https://www.opc.gouv.qc.ca/commercant/permis-certificat/commercant-itinerant/description). Le contrat doit porter [exactement sur la raison de votre appel](https://www.opc.gouv.qc.ca/consommateur/sujet/vente-itinerante/conseils).",
                "Le contrat est conclu à distance, comme par téléphone : le commerçant doit vous en envoyer un exemplaire dans les 15 jours. Avant de recevoir le service, vous pouvez [annuler dans certains cas](https://www.opc.gouv.qc.ca/consommateur/sujet/achat/telephone-poste/annulation), par exemple si cet exemplaire n'arrive pas ou s'il est incomplet.",
              ],
            },
            "L'avis de 24 heures que nous demandons pour un rendez-vous ne change rien à ces droits.",
          ],
        },
        {
          heading: 'Prix et paiement',
          blocks: [
            {
              list: [
                'Les prix sont en dollars canadiens. Les estimations du [calculateur](quote) comprennent la TPS et la TVQ.',
                'Le paiement est dû à la fin du service, sauf entente contraire.',
                "Nous acceptons l'argent comptant, les cartes de crédit et de débit et les virements.",
                "Un paiement en retard porte intérêt à 2 % par mois (24 % par an) si votre contrat indique ce taux. Sinon, la loi prévoit [5 % par an](https://www.quebec.ca/justice-et-etat-civil/petites-creances/poursuivre/somme-maximale), et une indemnité peut s'y ajouter.",
              ],
            },
            'La loi [interdit à un commerçant](https://www.opc.gouv.qc.ca/consommateur/sujet/prix-rabais/publicite/carte-debit-credit) de demander des frais à un consommateur parce qu\'il paie par carte.',
          ],
        },
        {
          heading: 'Soumission, rendez-vous et contrat',
          blocks: [
            {
              list: [
                "L'inspection et la soumission sont gratuites. Vous n'êtes pas obligé d'accepter le prix.",
                "Une soumission est une estimation basée sur les renseignements que vous donnez. Elle est valide pendant 30 jours.",
                "Le prix peut changer après l'inspection. Nous le confirmons alors, et le traitement commence seulement si vous l'acceptez.",
                'Les rendez-vous dépendent des disponibilités. Nous essayons de venir le jour même ou le lendemain.',
              ],
            },
            "Si votre contrat donne une estimation au lieu d'un prix fixe, le montant peut monter [dans deux cas seulement](https://educaloi.qc.ca/capsules/lestimation-et-soumissions/) : vous demandez plus de travail, ou il faut un travail ou une dépense impossible à prévoir au départ. Nous devons alors vous aviser rapidement et justifier la hausse.",
            "Demandez un contrat écrit. Selon le [gouvernement du Québec](https://www.quebec.ca/habitation-territoire/milieu-de-vie-sain/recourir-services-entreprise-gestion-parasitaire), il doit préciser le travail et sa raison, les endroits à traiter, ainsi que le nom et le numéro d'homologation des produits. Vous pouvez aussi nous demander notre numéro de permis et une preuve d'assurance.",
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
            "Si vous n'avez pas pu finir la préparation, appelez-nous avant le rendez-vous. Le traitement peut moins bien fonctionner dans un logement mal préparé. Si vous ne pouvez pas nous ouvrir, convenez d'avance avec nous de l'accès et du retour des clés.",
            'Pendant et après le traitement, vous devez :',
            {
              list: [
                "quitter les lieux pendant la durée indiquée, en général au moins 6 heures pour un traitement intérieur, et [plus longtemps](guide/after-treatment) pour les bébés, les enfants, les femmes enceintes et les personnes qui ont des problèmes respiratoires ou des allergies;",
                'garder les enfants et les animaux loin des zones traitées, selon les consignes;',
                'aérer à votre retour, selon les consignes.',
              ],
            },
          ],
        },
        {
          heading: 'Pesticides et avis écrit',
          blocks: [
            "Avant le traitement, demandez-nous quels produits seront utilisés, quelles précautions prendre et s'il existe une solution sans pesticide.",
            "Après l'application d'un pesticide dans une maison ou un immeuble d'habitation, la loi exige un [avis écrit aux occupants](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf). Il indique l'endroit traité, le produit utilisé et l'heure jusqu'à laquelle éviter tout contact. Si cette heure est plus tardive que le délai général, suivez l'avis.",
            "Cet avis n'est pas exigé pour un appât solide placé dans une station fermée, ni pour un traitement aérosol ou une fumigation, qui ont d'autres règles.",
            "Si quelqu'un se sent mal après un traitement, amenez-le dans un endroit bien aéré et appelez le [Centre antipoison du Québec](https://www.ciusss-capitalenationale.gouv.qc.ca/antipoison/premiers-soins) au [1 800 463-5060](tel:+18004635060). Gardez l'avis écrit avec vous. Pour une urgence, faites le 911.",
          ],
        },
        {
          heading: 'Locataires et propriétaires',
          blocks: [
            'Avant de nous confier un traitement, assurez-vous que vous avez le droit de le faire faire dans ce logement ou cet immeuble.',
            {
              list: [
                'Locataire : avisez le propriétaire le plus vite possible quand vous voyez des insectes ou des rongeurs.',
                "Propriétaire : sauf en cas d'urgence, donnez au locataire un [avis de 24 heures](https://www.tal.gouv.qc.ca/fr/le-logement/acces-au-logement-et-visite), verbal ou écrit, avant des travaux dans son logement. Faites-les entre 7 h et 19 h.",
              ],
            },
            "Notre guide explique [qui paie l'exterminateur](guide/who-pays-exterminator).",
          ],
        },
        {
          heading: 'Responsabilité',
          blocks: [
            "Si vous êtes un consommateur, la loi [interdit à un commerçant de limiter ou d'exclure sa responsabilité](https://educaloi.qc.ca/capsules/les-clauses-de-limitation-et-dexclusion-de-responsabilite/). Nous répondons donc des dommages que nous causons par notre faute ou celle de nos représentants. Vous êtes un consommateur si vous retenez nos services pour vos besoins personnels, et non pour une entreprise.",
            "Nous ne sommes pas responsables des dommages que nous n'avons pas causés, comme ceux que les parasites ont faits avant le traitement ou ceux qui sont dus au non-respect des consignes.",
            "Pour une entreprise cliente, notre responsabilité totale pour une réclamation liée à un service ne dépasse pas le montant payé pour ce service. Elle ne couvre pas les dommages indirects, accessoires, consécutifs ou punitifs, ni la perte d'activités, de profits ou de revenus.",
            "Cette limite pour les entreprises ne s'applique pas à une blessure physique ou psychologique, ni à une faute grave ou intentionnelle, parce que la loi l'interdit.",
          ],
        },
        {
          heading: 'Services et territoire',
          blocks: [
            "Nous traitons les punaises de lit, les souris, les rats, les coquerelles, les fourmis, les araignées, les guêpes et d'autres insectes. Nous faisons aussi l'inspection et l'évaluation du bâtiment, la prévention, les suivis et la surveillance.",
            'Nous desservons Montréal, Laval, Longueuil et les environs, dans un rayon de 50 km du centre-ville de Montréal.',
          ],
        },
        {
          heading: 'Site, guides et photos',
          blocks: [
            "Nos guides donnent des renseignements généraux. Ils ne remplacent pas une inspection, l'étiquette d'un produit ou l'avis d'un médecin, et cette page n'est pas un avis juridique. Le [calculateur](quote) donne une estimation, et non un prix final.",
            "Les photos que vous nous envoyez nous aident à reconnaître le parasite et à préparer un prix. Évitez d'y montrer un visage, un document ou une carte de paiement. Notre [politique de confidentialité](privacy) explique ce qui arrive à ces renseignements.",
            "Des liens mènent à des sites que nous ne contrôlons pas. Plusieurs photos du site viennent d'autres auteurs, nommés avec leur licence dans les guides et les pages sur les parasites.",
          ],
        },
        {
          heading: 'Langue, lois et différends',
          blocks: [
            "Nous offrons le service en français et en anglais. Quand la Loi sur la protection du consommateur exige un contrat écrit, le commerçant doit [remettre d'abord la version française](https://www.opc.gouv.qc.ca/consommateur/sujet/contrat/regles). Vous pouvez ensuite convenir d'une autre langue.",
            "Les lois du Québec s'appliquent à ces conditions. En cas de désaccord, parlez-nous-en d'abord. Un consommateur peut aussi [porter plainte à l'Office de la protection du consommateur ou s'adresser à la Cour des petites créances](https://www.opc.gouv.qc.ca/consommateur/probleme-commercant).",
          ],
        },
        {
          heading: 'Changements et coordonnées',
          blocks: [
            'Nous pouvons mettre cette page à jour. Un changement fait ici ne modifie pas un contrat déjà conclu avec vous.',
            'Pour une question sur ces conditions :',
            CONTACT_FR,
          ],
        },
      ],
    },
    en: {
      title: 'Terms of service and warranty | SN Pest Control',
      description: 'The 30 to 90 day warranty, cancelling, prices and payment, preparation, written notice and liability: the terms for SN Pest Control in Montreal.',
      heading: 'Terms of service and warranty',
      summary: 'These terms apply to the pest control services SN Pest Control ("we") provides to the customer ("you"). Read them before you hire us, because you accept them when you do. They do not take away any right the law gives you.',
      sections: [
        {
          heading: 'Warranty',
          blocks: [
            'If the pests return during the warranty period, we treat again at no extra charge. The period varies by service, usually 30 to 90 days. Have the exact length written in your contract.',
            'To use the warranty, write to us or call [514 582-4400](tel:+15145824400). Tell us when and where you saw the pest again.',
            'The warranty does not apply if the preparation instructions or the instructions after treatment were not followed.',
            'For [bed bugs](pest/bed-bugs), a second treatment may be needed. Before you accept the price, ask us whether it includes that second treatment, what it would cost otherwise and when the warranty applies, then have the answer written in your contract.',
            'We cannot promise that no pest will ever come back. The result depends on the pest, the size of the problem, the preparation and, in a building, the units next door.',
            'We also warrant that:',
            {
              list: [
                'the service is carried out to industry standards;',
                'we comply with the laws and regulations that apply;',
                'certified technicians perform the treatments;',
                'the products we use are registered by Health Canada and allowed in Quebec.',
              ],
            },
            'Our warranty is added to the rights the law gives you. Even when it has ended or does not apply, a service provider must [respect the service contract](https://educaloi.qc.ca/en/capsules/rights-and-responsibilities-of-service-providers-in-contracts-for-services/) it made with you.',
          ],
        },
        {
          heading: 'Cancelling an appointment or a contract',
          blocks: [
            'To cancel or move an appointment, give us at least 24 hours\' notice.',
            'You can also [end a service contract](https://educaloi.qc.ca/en/capsules/ending-a-contract-for-services/) at any time and without giving a reason, even if the work has started. You generally have to pay for the work already done, the expenses incurred, the materials that cannot be taken back or reused, and the loss the cancellation causes us. If you paid an advance that is higher than the work completed, we must refund the difference.',
            'The Consumer Protection Act may give you other rights, depending on how the contract is made:',
            {
              list: [
                'You invite a merchant to your home for an estimate and are persuaded to accept on the spot, or the merchant solicits you at your door: the Office de la protection du consommateur, Quebec\'s consumer protection office, calls this [itinerant selling](https://www.opc.gouv.qc.ca/commercant/permis-certificat/commercant-itinerant/description) (page in French). You can [cancel without charge or explanation](https://www.opc.gouv.qc.ca/en/consumer/topic/itinerant-sale/cancelling) within 10 days after you receive your signed copy, and up to one year in some cases. With some exceptions, the merchant cannot [start the service](https://www.opc.gouv.qc.ca/en/consumer/topic/itinerant-sale/deadline-service) or take a payment during those 10 days.',
                'You call a merchant yourself and ask them to come because you are ready to make a deal: the Office says [this is not itinerant selling](https://www.opc.gouv.qc.ca/commercant/permis-certificat/commercant-itinerant/description) (page in French). The contract must be [specifically about the reason for your call](https://www.opc.gouv.qc.ca/en/consumer/topic/itinerant-sale/tips).',
                'The contract is made remotely, such as by phone: the merchant must send you a copy within 15 days. Before you receive the service, you can [cancel in some cases](https://www.opc.gouv.qc.ca/en/consumer/topic/purchase/phone-mail/cancellation), for example if that copy does not arrive or is incomplete.',
              ],
            },
            'The 24 hours\' notice we ask for appointments does not change these rights.',
          ],
        },
        {
          heading: 'Prices and payment',
          blocks: [
            {
              list: [
                'Prices are in Canadian dollars. The estimates from the [calculator](quote) include GST and QST.',
                'Payment is due when the service is done, unless we agree otherwise.',
                'We accept cash, credit cards, debit cards and electronic transfers.',
                'Late payments bear interest at 2% per month (24% per year) if your contract states this rate. If not, the law sets [5% per year](https://www.quebec.ca/en/justice-and-civil-status/small-claims/filing-claim/maximum-amount), and an indemnity may be added.',
              ],
            },
            'The law [does not allow a merchant](https://www.opc.gouv.qc.ca/en/consumer/topic/price-discount/advertised-price/debit-credit-card) to charge a consumer a fee for paying by card.',
          ],
        },
        {
          heading: 'Quote, appointment and contract',
          blocks: [
            {
              list: [
                'The inspection and the quote are free. You do not have to accept the price.',
                'A quote is an estimate based on the information you give us. It is valid for 30 days.',
                'The price may change after the inspection. We confirm it then, and treatment starts only if you accept it.',
                'Appointments depend on availability. We try to come the same day or the next day.',
              ],
            },
            'If your contract gives an estimate instead of a fixed price, the amount can go up [in two cases only](https://educaloi.qc.ca/en/capsules/estimates-and-quotes/): you ask for more work, or there is extra work or an expense that nobody could foresee at the start. We must then tell you promptly and justify the increase.',
            'Ask for a written contract. The [Quebec government](https://www.quebec.ca/en/housing-territory/healthy-living-environment/hire-pest-management-company) says it must state the work and the reason for it, the areas to be treated, and the name and registration number of the products. You can also ask us for our permit number and proof of insurance.',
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
            'If you could not finish the preparation, call us before the appointment. The treatment may not work as well in a home that is not ready. If you cannot let us in yourself, arrange access and the return of any keys with us ahead of time.',
            'During and after treatment, you must:',
            {
              list: [
                'leave the premises for the time we give you, usually at least 6 hours for an indoor treatment, and [longer](guide/after-treatment) for babies, children, pregnant women and people with respiratory problems or allergies;',
                'keep children and pets away from treated areas as instructed;',
                'air out the premises when you return, as instructed.',
              ],
            },
          ],
        },
        {
          heading: 'Pesticides and written notice',
          blocks: [
            'Before treatment, ask us which products will be used, what precautions to take and whether there is an option without pesticides.',
            'After a pesticide is applied inside a house or an apartment building, the law requires a [written notice to the occupants](https://cdn-contenu.quebec.ca/cdn-contenu/environnement/pesticides/gestion-parasitaire-avis-ecrit.pdf) (form in French). It gives the area treated, the product used and the time until which you must avoid contact. If that time is later than the general one, follow the notice.',
            'This notice is not required for solid bait in a closed station, or for an aerosol treatment or a fumigation, which have other rules.',
            'If someone feels ill after a treatment, take them to a well-aired place and call the [Quebec Poison Control Centre](https://www.ciusss-capitalenationale.gouv.qc.ca/antipoison/premiers-soins) (site in French) at [1 800 463-5060](tel:+18004635060). Keep the written notice with you. In an emergency, call 911.',
          ],
        },
        {
          heading: 'Tenants and landlords',
          blocks: [
            'Before you hire us, make sure you have the right to have this home or building treated.',
            {
              list: [
                'Tenants: tell the landlord as soon as possible when you see insects or rodents.',
                'Landlords: except in an emergency, give the tenant [24 hours\' notice](https://www.tal.gouv.qc.ca/en/the-dwelling/access-to-the-dwelling-and-visiting-rights), spoken or written, before work in their home. Have it done between 7 a.m. and 7 p.m.',
              ],
            },
            'Our guide explains [who pays the exterminator](guide/who-pays-exterminator).',
          ],
        },
        {
          heading: 'Liability',
          blocks: [
            'If you are a consumer, the law [does not allow a merchant to limit or exclude its liability](https://educaloi.qc.ca/en/capsules/statement-limiting-or-releasing-responsibility/). We are therefore liable for damage caused by our fault or that of our representatives. You are a consumer if you hire us for your personal needs and not for a business.',
            'We are not liable for damage we did not cause, such as damage the pests did before treatment or damage that comes from not following instructions.',
            'For a business customer, our total liability for a claim related to a service does not exceed the amount paid for that service. It does not cover indirect, incidental, consequential or punitive damages, or loss of business, profits or revenue.',
            'This limit for businesses does not apply to a physical or psychological injury, or to gross negligence or intentional harm, because the law forbids it.',
          ],
        },
        {
          heading: 'Services and area',
          blocks: [
            'We treat bed bugs, mice, rats, cockroaches, ants, spiders, wasps and other insects. We also do property inspections and assessments, prevention, follow-up visits and monitoring.',
            'We serve Montreal, Laval, Longueuil and nearby areas within 50 km of downtown Montreal.',
          ],
        },
        {
          heading: 'Site, guides and photos',
          blocks: [
            'Our guides give general information. They do not replace an inspection, a product label or a doctor\'s advice, and this page is not legal advice. The [calculator](quote) gives an estimate and not a final price.',
            'The photos you send us help us identify the pest and prepare a price. Avoid showing a face, a document or a payment card. Our [privacy policy](privacy) explains what happens to this information.',
            'Some links lead to sites we do not control. Several photos on this site come from other authors, who are named with their licence in the guides and on the pest pages.',
          ],
        },
        {
          heading: 'Language, laws and disputes',
          blocks: [
            'We offer the service in French and English. When the Consumer Protection Act requires a written contract, the merchant must [give you the French version first](https://www.opc.gouv.qc.ca/en/consumer/topic/contract/rules). You can then agree on another language.',
            'Quebec law applies to these terms. If you disagree with us, talk to us first. A consumer can also [file a complaint with the Office de la protection du consommateur or go to small claims court](https://www.opc.gouv.qc.ca/en/consumer/resolve-problem).',
          ],
        },
        {
          heading: 'Changes and contact details',
          blocks: [
            'We may update this page. A change made here does not alter a contract you already have with us.',
            'For a question about these terms:',
            CONTACT_EN,
          ],
        },
      ],
    },
  },
};

export const ACCESSIBILITY: LegalPage = {
  updated: '2026-12-25',
  text: {
    fr: {
      title: 'Accessibilité du site | SN Pest Control',
      description: "Ce que nous faisons pour que ce site fonctionne au clavier, avec un lecteur d'écran et sur petit écran, et comment nous signaler un problème d'accès.",
      heading: 'Accessibilité',
      summary: "Nous voulons que tout le monde puisse obtenir une estimation et nous joindre. Ce site vise le niveau AA des règles WCAG 2.2, plus récentes que celles exigées par la loi ontarienne sur l'accessibilité (LAPHO).",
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
      summary: 'We want everyone to be able to get an estimate and reach us. This site aims for WCAG 2.2 level AA, a newer version than the one required by Ontario\'s accessibility law (AODA).',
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
