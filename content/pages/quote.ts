import { BUSINESS_NAME, EMAIL } from '@/constants/contact';
import { formatPercent, formatPrice } from '@/lib/format';
import { FREQUENCY_DISCOUNTS, SECOND_BED_BUG_TREATMENT } from '@/lib/quote';
import type { Detail, Frequency, PropertyType, ProtectionPlan, ServiceId, Severity } from '@/lib/quote';
import type { Faq, Localized, PageMeta, RichString } from '../types';

export interface QuoteText extends PageMeta {
  heading: string;
  summary: string;
  otherCalculator: RichString;
  propertyTitle: string;
  propertyHint: string;
  properties: Partial<Record<PropertyType, string>>;
  pestsTitle: string;
  pestsHint: string;
  severityLabel: string;
  severities: Record<Severity, string>;
  tips: Partial<Record<ServiceId, string>>;
  optionsTitle: string;
  from: string;
  notListed: string;
  packageLabel: string;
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
  detailsHint: string;
  details: Partial<Record<Detail, string>>;
  estimateTitle: string;
  emptyEstimate: string;
  severeDiscount: string;
  promoDiscount: string;
  total: string;
  totalPerVisit: string;
  totalFirstVisit: string;
  notice: string;
  disclaimer: string;
  sendEmail: string;
  copy: string;
  showMessage: string;
  print: string;
  copied: string;
  copyFailed: string;
  messageIntro: string;
  messageEnd: string;
  faqs?: Faq[];
}

export const QUOTE: Localized<QuoteText> = {
  fr: {
    title: 'Soumission exterminateur Montréal : estimation en ligne',
    description: "Choisissez la taille du logement et le parasite pour voir une estimation, sans donner d'adresse. Le prix se fixe après l'inspection, selon le travail à faire.",
    heading: 'Obtenez une estimation en ligne',
    summary: "Choisissez la taille de votre logement et ce que vous avez vu. L'estimation s'affiche tout de suite, taxes incluses.",
    otherCalculator: "C'est pour un commerce ou un immeuble? Utilisez le [calculateur commercial](commercialQuote).",
    propertyTitle: 'Taille de votre logement ou de votre maison',
    propertyHint: 'La taille change seulement le prix pour les punaises de lit.',
    properties: {
      'one-bedroom': '3½ ou moins (1 chambre)',
      'two-bedrooms': '4½ (2 chambres)',
      'three-bedrooms': '5½ (3 chambres)',
      'four-bedrooms': '6½ ou plus (4 chambres ou plus)',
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
    frequencyTitle: 'Fréquence',
    frequencies: { 'one-time': 'Une seule fois', seasonal: `Chaque saison (${formatPercent('fr', FREQUENCY_DISCOUNTS.seasonal)} de rabais)`, monthly: `Chaque mois (${formatPercent('fr', FREQUENCY_DISCOUNTS.monthly)} de rabais)` },
    protectionTitle: 'Plan de protection',
    protectionHint: 'Disponible seulement avec un service régulier.',
    protections: { none: 'Aucun', '4-month': '4 mois', '6-month': '6 mois', '1-year': '1 an' },
    promoLabel: 'Code promo',
    promoApply: 'Appliquer',
    promoValid: 'Code appliqué.',
    promoInvalid: "Ce code n'est pas valide.",
    detailsTitle: 'Vos coordonnées pour le message (facultatif)',
    detailsHint: 'On les reçoit seulement si vous nous envoyez le message.',
    details: { name: 'Nom', phone: 'Téléphone', address: 'Adresse et ville', availability: 'Disponibilités' },
    estimateTitle: 'Votre estimation',
    emptyEstimate: 'Choisissez au moins un parasite pour voir une estimation et un message prêt à envoyer.',
    severeDiscount: 'Rabais pour plusieurs infestations graves',
    promoDiscount: 'Code promo',
    total: 'Total estimé, taxes incluses',
    totalPerVisit: 'Total estimé par visite, taxes incluses',
    totalFirstVisit: 'Total estimé de la première visite, taxes incluses',
    notice: "Les montants de cette page sont seulement des estimations. Le prix dépend entièrement du travail à faire : le nombre de parasites, la taille du logement, l'accès et les visites. Il peut être plus bas ou plus haut. On vous le confirme après l'inspection gratuite, avant de commencer. Montants en dollars canadiens, TPS et TVQ comprises.",
    disclaimer: "C'est seulement une estimation. Le vrai prix dépend du travail à faire, et on le fixe après l'inspection.",
    sendEmail: 'Courriel',
    copy: 'Copier le message complet',
    showMessage: 'Voir le message',
    print: 'Imprimer',
    copied: `Message copié. Collez-le dans WhatsApp ou dans un courriel à ${EMAIL}.`,
    copyFailed: "La copie n'a pas fonctionné. Ouvrez « Voir le message » et copiez le texte à la main.",
    messageIntro: `Bonjour ${BUSINESS_NAME},\n\nJ'aimerais une soumission pour mon logement. Voici ce que j'ai rempli sur votre site :`,
    messageEnd: "Je sais que c'est une estimation et que vous confirmez le prix après l'inspection.\n\nMerci!",
  },
  en: {
    title: 'Pest control quote in Montreal: online estimate',
    description: 'Pick the size of your home and the pest to see an estimate without giving your address. We set the real price after an inspection, based on the work needed.',
    heading: 'Get an online estimate',
    summary: 'Pick the size of your home and what you saw. The estimate shows up right away, taxes included.',
    otherCalculator: 'Is it for a business or a building? Use the [business calculator](commercialQuote).',
    propertyTitle: 'Size of your apartment or house',
    propertyHint: 'The size only changes the price for bed bugs.',
    properties: {
      'one-bedroom': 'Studio or 1 bedroom (3½ or smaller)',
      'two-bedrooms': '2 bedrooms (4½)',
      'three-bedrooms': '3 bedrooms (5½)',
      'four-bedrooms': '4 bedrooms or more (6½ or larger)',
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
    frequencyTitle: 'How often',
    frequencies: { 'one-time': 'One time', seasonal: `Every season (${formatPercent('en', FREQUENCY_DISCOUNTS.seasonal)} off)`, monthly: `Every month (${formatPercent('en', FREQUENCY_DISCOUNTS.monthly)} off)` },
    protectionTitle: 'Protection plan',
    protectionHint: 'Available with regular service.',
    protections: { none: 'None', '4-month': '4 months', '6-month': '6 months', '1-year': '1 year' },
    promoLabel: 'Promo code',
    promoApply: 'Apply',
    promoValid: 'Code applied.',
    promoInvalid: 'This code is not valid.',
    detailsTitle: 'Your details for the message (optional)',
    detailsHint: 'We only get them if you send us the message.',
    details: { name: 'Name', phone: 'Phone', address: 'Address and city', availability: 'Availability' },
    estimateTitle: 'Your estimate',
    emptyEstimate: 'Pick at least one pest to see an estimate and a message ready to send.',
    severeDiscount: 'Discount for several heavy infestations',
    promoDiscount: 'Promo code',
    total: 'Estimated total, taxes included',
    totalPerVisit: 'Estimated total per visit, taxes included',
    totalFirstVisit: 'Estimated total for the first visit, taxes included',
    notice: 'The amounts on this page are only estimates. The price depends entirely on the work needed: how many pests there are, the size of the home, access and the number of visits. It can be lower or higher. We confirm it after the free inspection, before we start. Amounts in Canadian dollars, GST and QST included.',
    disclaimer: 'This is only an estimate. The real price depends on the work needed, and we set it after the inspection.',
    sendEmail: 'Email',
    copy: 'Copy the full message',
    showMessage: 'See the message',
    print: 'Print',
    copied: `Message copied. Paste it in WhatsApp or in an email to ${EMAIL}.`,
    copyFailed: 'Could not copy. Open "See the message" and copy the text yourself.',
    messageIntro: `Hi ${BUSINESS_NAME},\n\nI would like a quote for my home. Here is what I filled in on your website:`,
    messageEnd: 'I know this is an estimate and that you confirm the price after the inspection.\n\nThank you!',
  },
};

export const BUSINESS_QUOTE: Localized<QuoteText> = {
  fr: {
    ...QUOTE.fr,
    title: 'Exterminateur commercial : calculateur de prix à Montréal',
    description: "Restaurant, épicerie, entrepôt, hôtel ou immeuble : choisissez les parasites et la fréquence des visites pour voir une estimation, sans donner d'adresse.",
    heading: 'Calculateur de prix pour commerces et immeubles',
    summary: "Choisissez votre type de commerce, ce que vous avez vu et la fréquence des visites. L'estimation s'affiche tout de suite, taxes incluses.",
    otherCalculator: "C'est pour votre logement? Utilisez le [calculateur résidentiel](quote).",
    propertyTitle: 'Votre commerce ou immeuble',
    propertyHint: "Le montant est pour un seul local, une seule chambre ou un seul logement.",
    properties: {
      restaurants: 'Restaurant ou bar',
      groceries: 'Épicerie ou commerce alimentaire',
      warehouses: 'Entrepôt',
      hotels: 'Hôtel ou auberge',
      'property-managers': 'Immeuble à logements',
      offices: 'Bureau ou boutique',
    },
    tips: {
      mice: 'Gardez la porte de livraison fermée entre deux livraisons et notez où vous trouvez des crottes.',
      rats: "Notez l'endroit où vous l'avez vu, même dehors près des conteneurs à déchets.",
      ants: QUOTE.fr.tips.ants,
      cockroaches: QUOTE.fr.tips.cockroaches,
      'bed-bugs': "À l'hôtel, ne louez plus la chambre. Partout, laissez les meubles et la literie sur place jusqu'à notre visite.",
      'fruit-flies': 'Regardez dans les drains, sous les équipements et près des bouteilles vides.',
    },
    optionsTitle: 'Fréquence des visites et code promo',
    details: {
      ...QUOTE.fr.details,
      company: "Nom du commerce ou de l'immeuble",
      size: 'Superficie, ou nombre de logements ou de chambres',
    },
    notice: "Les montants de cette page sont seulement des estimations pour un seul local, une seule chambre ou un seul logement. Pour un immeuble, un hôtel ou un grand entrepôt, on fixe le prix après l'inspection gratuite, selon le travail à faire : la superficie, l'accès, les parasites et le nombre de visites. Il peut être plus bas ou plus haut. Montants en dollars canadiens, TPS et TVQ comprises.",
    disclaimer: "C'est seulement une estimation pour un local, une chambre ou un logement. Le vrai prix dépend du travail à faire, et on le fixe après l'inspection.",
    messageIntro: `Bonjour ${BUSINESS_NAME},\n\nJ'aimerais une soumission pour mon commerce ou mon immeuble. Voici ce que j'ai rempli sur votre site :`,
    messageEnd: "Je sais que l'estimation est pour un seul local, une seule chambre ou un seul logement, et que vous confirmez le prix après l'inspection.\n\nMerci!",
    faqs: [
      {
        question: 'Pourquoi le montant est-il pour un seul local?',
        answer: "Un petit entrepôt et un grand centre de distribution ne demandent pas le même travail, et un immeuble de 6 logements ne se traite pas comme un immeuble de 80. Le calculateur vous donne un point de départ. On compte les logements, les chambres ou les quais pendant l'inspection gratuite, puis on fixe le prix.",
      },
      {
        question: 'Comment voir le prix du service mensuel?',
        answer: "Choisissez « Chaque mois » dans la fréquence des visites. Le total devient un montant par visite, avec le rabais du service mensuel. Notre page sur le [contrat mensuel](business/monthly-contract) explique ce qu'on vérifie à chaque passage.",
      },
      {
        question: "Quoi envoyer avec l'estimation?",
        answer: "La superficie ou le nombre de logements, vos heures d'ouverture et des photos de ce que vous avez vu. Si un inspecteur vous a remis un rapport, envoyez aussi la partie qui parle des parasites.",
      },
    ],
  },
  en: {
    ...QUOTE.en,
    title: 'Commercial pest control cost in Montreal: calculator',
    description: 'Restaurant, grocery store, warehouse, hotel or apartment building: pick the pests and how often we visit to see an estimate, without giving your address.',
    heading: 'Commercial pest control price calculator',
    summary: 'Pick your type of business, what you saw and how often you want visits. The estimate shows up right away, taxes included.',
    otherCalculator: 'Is it for your home? Use the [home calculator](quote).',
    propertyTitle: 'Your business or building',
    propertyHint: 'The amount is for one commercial space, one room or one apartment.',
    properties: {
      restaurants: 'Restaurant or bar',
      groceries: 'Grocery store or food shop',
      warehouses: 'Warehouse',
      hotels: 'Hotel or inn',
      'property-managers': 'Apartment building',
      offices: 'Office or shop',
    },
    tips: {
      mice: 'Keep the delivery door closed between deliveries and note where you find droppings.',
      rats: 'Note where you saw it, even if it was outside near the garbage containers.',
      ants: QUOTE.en.tips.ants,
      cockroaches: QUOTE.en.tips.cockroaches,
      'bed-bugs': 'In a hotel, stop renting the room. Everywhere, leave furniture and bedding where they are until we visit.',
      'fruit-flies': 'Look in the drains, under the equipment and near empty bottles.',
    },
    optionsTitle: 'How often we visit, and promo code',
    details: {
      ...QUOTE.en.details,
      company: 'Business or building name',
      size: 'Square footage, or number of apartments or rooms',
    },
    notice: 'The amounts on this page are only estimates for one commercial space, one room or one apartment. For a building, a hotel or a large warehouse, we set the price after the free inspection, based on the work needed: the area, access, the pests and the number of visits. It can be lower or higher. Amounts in Canadian dollars, GST and QST included.',
    disclaimer: 'This is only an estimate for one space, room or apartment. The real price depends on the work needed, and we set it after the inspection.',
    messageIntro: `Hi ${BUSINESS_NAME},\n\nI would like a quote for my business or building. Here is what I filled in on your website:`,
    messageEnd: 'I know the estimate is for one commercial space, one room or one apartment, and that you confirm the price after the inspection.\n\nThank you!',
    faqs: [
      {
        question: 'Why is the amount for one space only?',
        answer: 'A small warehouse and a large distribution centre do not need the same work, and a building with 6 apartments is not treated like one with 80. The calculator gives you a starting point. We count the apartments, rooms or loading docks during the free inspection, then set the price.',
      },
      {
        question: 'How do I see the price of monthly service?',
        answer: 'Pick "Every month" under how often we visit. The total becomes an amount per visit, with the monthly discount taken off. Our page on the [monthly contract](business/monthly-contract) says what we check each time.',
      },
      {
        question: 'What should I send with the estimate?',
        answer: 'The square footage or the number of apartments, your opening hours and photos of what you saw. If an inspector gave you a report, send the part about pests too.',
      },
    ],
  },
};
