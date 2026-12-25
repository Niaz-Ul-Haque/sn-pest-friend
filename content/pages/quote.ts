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
  disclaimer: string;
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
    title: 'Soumission exterminateur Montréal : prix en ligne',
    description: "Choisissez votre logement et le parasite pour voir tout de suite une estimation, taxes incluses, sans donner votre adresse. Envoyez-la ensuite par WhatsApp.",
    heading: 'Estimez votre prix en ligne',
    summary: "Choisissez votre logement et ce que vous avez vu. Le prix s'affiche tout de suite, taxes incluses. On le confirme après l'inspection.",
    propertyTitle: 'Votre logement ou commerce',
    properties: {
      apartment: 'Appartement ou condo',
      townhouse: 'Maison de ville',
      'detached-small': 'Petite maison',
      'detached-large': 'Grande maison',
      commercial: 'Commerce',
    },
    pestsTitle: "Ce que vous avez vu",
    pestsHint: "Vous pouvez choisir plus d'un parasite. Si vos choix forment un forfait, son prix reste le même, peu importe combien vous en voyez.",
    severityLabel: 'Combien en voyez-vous?',
    severities: { low: 'Un ou deux', medium: 'Plusieurs', high: 'Tous les jours, partout', 'no-idea': 'Je ne sais pas' },
    tips: {
      mice: "Mettez la nourriture dans des contenants rigides en attendant notre visite.",
      rats: "Notez l'endroit où vous l'avez vu. Un rat au sous-sol peut venir de l'égout.",
      ants: "Ne touchez pas à la piste avant notre visite. On la suit jusqu'au nid.",
      cockroaches: "N'utilisez pas d'aérosol. Il les disperse et nuit au gel-appât.",
      wasps: "Laissez le trou d'entrée ouvert et tenez les enfants loin du nid.",
      'bed-bugs': `Ne déplacez pas le matelas dans une autre pièce. Si un deuxième traitement est nécessaire, il coûte ${formatPrice('fr', SECOND_BED_BUG_TREATMENT)}.`,
      fleas: "Faites traiter votre animal par le vétérinaire le même jour que le logement.",
      silverfish: "Ils aiment l'humidité. Un déshumidificateur au sous-sol aide beaucoup.",
      'carpenter-ants': 'Cherchez de la fine sciure près des fenêtres et des poutres.',
    },
    optionsTitle: 'Service régulier et code promo',
    from: 'dès',
    notListed: "Votre parasite n'est pas dans la liste? Appelez-nous pour un prix :",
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
    emptyEstimate: 'Choisissez au moins un parasite pour voir un prix.',
    severeDiscount: 'Rabais pour plusieurs infestations graves',
    promoDiscount: 'Code promo',
    total: 'Total, taxes incluses',
    totalPerVisit: 'Total par visite, taxes incluses',
    totalFirstVisit: 'Total de la première visite, taxes incluses',
    disclaimer: "Estimation en dollars canadiens. La TPS et la TVQ sont comprises. Le prix final est confirmé après l'inspection.",
    sendWhatsapp: 'Envoyer par WhatsApp',
    sendEmail: 'Envoyer par courriel',
    copy: "Copier l'estimation",
    print: "Imprimer l'estimation",
    copied: 'Estimation copiée.',
    copyFailed: "La copie n'a pas fonctionné. Sélectionnez le texte à la main.",
    messageIntro: "Bonjour, j'aimerais confirmer cette estimation :",
  },
  en: {
    title: 'Pest control quote in Montreal: see your price online',
    description: 'Pick your type of home and the pest to see an estimate right away, taxes included. No address needed. Then send it to us on WhatsApp or by email.',
    heading: 'Estimate your price online',
    summary: 'Pick your type of home and what you saw. The price shows up right away, taxes included. We confirm it after the inspection.',
    propertyTitle: 'Your home',
    properties: {
      apartment: 'Apartment or condo',
      townhouse: 'Townhouse',
      'detached-small': 'Small house',
      'detached-large': 'Large house',
      commercial: 'Business',
    },
    pestsTitle: 'What you saw',
    pestsHint: 'You can pick more than one pest. If your picks make up a package, its price stays the same however many you see.',
    severityLabel: 'How many do you see?',
    severities: { low: 'One or two', medium: 'Several', high: 'Every day, everywhere', 'no-idea': 'Not sure' },
    tips: {
      mice: 'Move food into hard containers until we get there.',
      rats: 'Note where you saw it. A rat in the basement may be coming from the sewer.',
      ants: 'Leave the trail alone until we visit. We follow it back to the nest.',
      cockroaches: 'Do not use a spray. It scatters them and works against the gel bait.',
      wasps: 'Leave the entry hole open and keep children away from the nest.',
      'bed-bugs': `Do not move the mattress to another room. If a second treatment is needed, it costs ${formatPrice('en', SECOND_BED_BUG_TREATMENT)}.`,
      fleas: 'Have your vet treat your pet on the same day we treat the home.',
      silverfish: 'They like damp rooms. A dehumidifier in the basement helps a lot.',
      'carpenter-ants': 'Look for fine sawdust near windows and beams.',
    },
    optionsTitle: 'Regular service and promo code',
    from: 'from',
    notListed: 'Is your pest not listed? Call us for a price:',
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
    emptyEstimate: 'Pick at least one pest to see a price.',
    severeDiscount: 'Discount for several heavy infestations',
    promoDiscount: 'Promo code',
    total: 'Total, taxes included',
    totalPerVisit: 'Total per visit, taxes included',
    totalFirstVisit: 'Total for the first visit, taxes included',
    disclaimer: 'Estimate in Canadian dollars. GST and QST are included. The final price is confirmed after the inspection.',
    sendWhatsapp: 'Send on WhatsApp',
    sendEmail: 'Send by email',
    copy: 'Copy the estimate',
    print: 'Print the estimate',
    copied: 'Estimate copied.',
    copyFailed: 'Could not copy. Select the text and copy it yourself.',
    messageIntro: 'Hi, I would like to confirm this estimate:',
  },
};
