import { formatPercent, formatPrice } from '@/lib/format';
import { FREQUENCY_DISCOUNTS, SECOND_BED_BUG_TREATMENT } from '@/lib/quote';
import type { Frequency, PackageId, PropertyType, ProtectionPlan, ServiceId, Severity } from '@/lib/quote';
import type { Localized, PageMeta } from '../types';

export interface QuoteText extends PageMeta {
  heading: string;
  summary: string;
  propertyTitle: string;
  properties: Record<PropertyType, string>;
  pestsTitle: string;
  pestsHint: string;
  severityLabel: string;
  severities: Record<Severity, string>;
  tips: Partial<Record<ServiceId, string>>;
  optionsTitle: string;
  from: string;
  notListed: string;
  packageLabel: string;
  packages: Record<PackageId, string>;
  frequencyTitle: string;
  frequencies: Record<Frequency, string>;
  protectionTitle: string;
  protectionHint: string;
  protections: Record<ProtectionPlan, string>;
  promoLabel: string;
  promoApply: string;
  promoValid: string;
  promoInvalid: string;
  detailsTitle: string;
  place: string;
  availability: string;
  estimateTitle: string;
  emptyEstimate: string;
  severeDiscount: string;
  promoDiscount: string;
  total: string;
  totalPerVisit: string;
  totalFirstVisit: string;
  notice: string;
  disclaimer: string;
  messageNote: string;
  sendWhatsapp: string;
  sendEmail: string;
  copy: string;
  print: string;
  copied: string;
  copyFailed: string;
  messageIntro: string;
}

export const QUOTE: Localized<QuoteText> = {
  fr: {
    title: 'Soumission exterminateur Montréal : estimation en ligne',
    description: "Choisissez votre logement et le parasite pour voir une estimation, sans donner d'adresse. Le prix dépend du travail à faire et se fixe après l'inspection.",
    heading: 'Obtenez une estimation en ligne',
    summary: "Choisissez votre logement et ce que vous avez vu. L'estimation s'affiche tout de suite, taxes incluses.",
    propertyTitle: 'Votre logement ou commerce',
    properties: {
      apartment: 'Appartement ou condo',
      townhouse: 'Maison de ville',
      'detached-small': 'Petite maison',
      'detached-large': 'Grande maison',
      commercial: 'Commerce',
    },
    pestsTitle: "Ce que vous avez vu",
    pestsHint: "Vous pouvez choisir plus d'un parasite. Si vos choix forment un forfait, l'estimation reste la même, peu importe combien vous en voyez.",
    severityLabel: 'Combien en voyez-vous?',
    severities: { low: 'Un ou deux', medium: 'Plusieurs', high: 'Tous les jours, partout', 'no-idea': 'Je ne sais pas' },
    tips: {
      mice: "Mettez la nourriture dans des contenants rigides en attendant notre visite.",
      rats: "Notez l'endroit où vous l'avez vu. Un rat au sous-sol peut venir de l'égout.",
      ants: "Ne touchez pas à la piste avant notre visite. On la suit jusqu'au nid.",
      cockroaches: "N'utilisez pas d'aérosol. Il les disperse et nuit au gel-appât.",
      wasps: "Laissez le trou d'entrée ouvert et tenez les enfants loin du nid.",
      'bed-bugs': `Ne déplacez pas le matelas dans une autre pièce. Si un deuxième traitement est nécessaire, prévoyez environ ${formatPrice('fr', SECOND_BED_BUG_TREATMENT)}.`,
      fleas: "Faites traiter votre animal par le vétérinaire le même jour que le logement.",
      silverfish: "Ils aiment l'humidité. Un déshumidificateur au sous-sol aide beaucoup.",
      'carpenter-ants': 'Cherchez de la fine sciure près des fenêtres et des poutres.',
    },
    optionsTitle: 'Service régulier et code promo',
    from: 'environ',
    notListed: "Votre parasite n'est pas dans la liste? Appelez-nous :",
    packageLabel: 'Forfait :',
    packages: {
      'rodent-family': 'Souris et rats',
      'crawling-defense': 'Fourmis, araignées et coquerelles',
      'general-guard': 'Fourmis, araignées et souris',
    },
    frequencyTitle: 'Fréquence',
    frequencies: { 'one-time': 'Une seule fois', seasonal: `Chaque saison (${formatPercent('fr', FREQUENCY_DISCOUNTS.seasonal)} de rabais)`, monthly: `Chaque mois (${formatPercent('fr', FREQUENCY_DISCOUNTS.monthly)} de rabais)` },
    protectionTitle: 'Plan de protection',
    protectionHint: 'Disponible seulement avec un service régulier.',
    protections: { none: 'Aucun', '4-month': '4 mois', '6-month': '6 mois', '1-year': '1 an' },
    promoLabel: 'Code promo',
    promoApply: 'Appliquer',
    promoValid: 'Code appliqué.',
    promoInvalid: "Ce code n'est pas valide.",
    detailsTitle: 'Pour votre message (facultatif)',
    place: 'Quartier ou ville',
    availability: 'Vos disponibilités',
    estimateTitle: 'Votre estimation',
    emptyEstimate: 'Choisissez au moins un parasite pour voir une estimation.',
    severeDiscount: 'Rabais pour plusieurs infestations graves',
    promoDiscount: 'Code promo',
    total: 'Total estimé, taxes incluses',
    totalPerVisit: 'Total estimé par visite, taxes incluses',
    totalFirstVisit: 'Total estimé de la première visite, taxes incluses',
    notice: "Les montants de cette page sont seulement des estimations. Le prix dépend entièrement du travail à faire : le nombre de parasites, la taille du logement, l'accès et les visites. Il peut être plus bas ou plus haut. On vous le confirme après l'inspection gratuite, avant de commencer.",
    disclaimer: "Ceci est une estimation. Le vrai prix dépend entièrement du travail à faire, et on le fixe après l'inspection. Montants en dollars canadiens, TPS et TVQ comprises.",
    messageNote: "C'est seulement une estimation. Le prix dépend du travail à faire et sera confirmé après l'inspection.",
    sendWhatsapp: 'Envoyer par WhatsApp',
    sendEmail: 'Envoyer par courriel',
    copy: "Copier l'estimation",
    print: "Imprimer l'estimation",
    copied: 'Estimation copiée.',
    copyFailed: "La copie n'a pas fonctionné. Sélectionnez le texte à la main.",
    messageIntro: "Bonjour, j'aimerais une soumission. Voici mon estimation en ligne :",
  },
  en: {
    title: 'Pest control quote in Montreal: online estimate',
    description: 'Pick your type of home and the pest to see an estimate without giving your address. The real price depends on the work needed and is set after an inspection.',
    heading: 'Get an online estimate',
    summary: 'Pick your type of home and what you saw. The estimate shows up right away, taxes included.',
    propertyTitle: 'Your home or business',
    properties: {
      apartment: 'Apartment or condo',
      townhouse: 'Townhouse',
      'detached-small': 'Small house',
      'detached-large': 'Large house',
      commercial: 'Business',
    },
    pestsTitle: 'What you saw',
    pestsHint: 'You can pick more than one pest. If your picks make up a package, the estimate stays the same however many you see.',
    severityLabel: 'How many do you see?',
    severities: { low: 'One or two', medium: 'Several', high: 'Every day, everywhere', 'no-idea': 'Not sure' },
    tips: {
      mice: 'Move food into hard containers until we get there.',
      rats: 'Note where you saw it. A rat in the basement may be coming from the sewer.',
      ants: 'Leave the trail alone until we visit. We follow it back to the nest.',
      cockroaches: 'Do not use a spray. It scatters them and works against the gel bait.',
      wasps: 'Leave the entry hole open and keep children away from the nest.',
      'bed-bugs': `Do not move the mattress to another room. If a second treatment is needed, plan for about ${formatPrice('en', SECOND_BED_BUG_TREATMENT)}.`,
      fleas: 'Have your vet treat your pet on the same day we treat the home.',
      silverfish: 'They like damp rooms. A dehumidifier in the basement helps a lot.',
      'carpenter-ants': 'Look for fine sawdust near windows and beams.',
    },
    optionsTitle: 'Regular service and promo code',
    from: 'about',
    notListed: 'Is your pest not listed? Call us:',
    packageLabel: 'Package:',
    packages: {
      'rodent-family': 'Mice and rats',
      'crawling-defense': 'Ants, spiders and cockroaches',
      'general-guard': 'Ants, spiders and mice',
    },
    frequencyTitle: 'How often',
    frequencies: { 'one-time': 'One time', seasonal: `Every season (${formatPercent('en', FREQUENCY_DISCOUNTS.seasonal)} off)`, monthly: `Every month (${formatPercent('en', FREQUENCY_DISCOUNTS.monthly)} off)` },
    protectionTitle: 'Protection plan',
    protectionHint: 'Available with regular service.',
    protections: { none: 'None', '4-month': '4 months', '6-month': '6 months', '1-year': '1 year' },
    promoLabel: 'Promo code',
    promoApply: 'Apply',
    promoValid: 'Code applied.',
    promoInvalid: 'This code is not valid.',
    detailsTitle: 'For your message (optional)',
    place: 'Neighbourhood or city',
    availability: 'When you are available',
    estimateTitle: 'Your estimate',
    emptyEstimate: 'Pick at least one pest to see an estimate.',
    severeDiscount: 'Discount for several heavy infestations',
    promoDiscount: 'Promo code',
    total: 'Estimated total, taxes included',
    totalPerVisit: 'Estimated total per visit, taxes included',
    totalFirstVisit: 'Estimated total for the first visit, taxes included',
    notice: 'The amounts on this page are only estimates. The price depends entirely on the work needed: how many pests there are, the size of the home, access and the number of visits. It can be lower or higher. We confirm it after the free inspection, before we start.',
    disclaimer: 'This is an estimate. The real price depends entirely on the work needed, and we set it after the inspection. Amounts in Canadian dollars, GST and QST included.',
    messageNote: 'This is only an estimate. The price depends on the work needed and will be confirmed after the inspection.',
    sendWhatsapp: 'Send on WhatsApp',
    sendEmail: 'Send by email',
    copy: 'Copy the estimate',
    print: 'Print the estimate',
    copied: 'Estimate copied.',
    copyFailed: 'Could not copy. Select the text and copy it yourself.',
    messageIntro: 'Hi, I would like a quote. Here is my online estimate:',
  },
};
