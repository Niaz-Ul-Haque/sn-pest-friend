import { FaqList } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import QuoteCalculator from '@/components/QuoteCalculator';
import { RichText } from '@/components/RichText';
import { PEST_NAMES } from '@/content/names';
import { BUSINESS_QUOTE, QUOTE } from '@/content/pages/quote';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { typeset } from '@/lib/format';
import { buildMetadata } from '@/lib/metadata';
import type { Crumb } from '@/lib/schema';
import { SERVICE_IDS } from '@/lib/quote';
import type { ServiceId } from '@/lib/quote';

const CALCULATORS = { quote: QUOTE, commercialQuote: BUSINESS_QUOTE };

export function quotePage(page: keyof typeof CALCULATORS, language: Language) {
  const text = CALCULATORS[page][language];
  const ui = UI[language];
  const parents: Crumb[] = page === 'commercialQuote' ? [{ label: ui.commercial, page: 'commercial' }] : [];
  const serviceNames = Object.fromEntries(SERVICE_IDS.map((id) => [id, PEST_NAMES[id][language]])) as Record<ServiceId, string>;
  return {
    metadata: buildMetadata(language, page, text),
    Page: () => (
      <PageShell language={language} page={page} crumbs={[...parents, { label: ui[page], page }]}>
        <div className="container quote-page">
          <h1>{text.heading}</h1>
          <p className="lead">{text.summary}</p>
          <p><RichText language={language} text={text.otherCalculator} /></p>
          <p className="estimate-notice"><strong>{typeset(language, text.notice)}</strong></p>
          <QuoteCalculator language={language} page={page} text={text} serviceNames={serviceNames} />
          {text.faqs && <FaqList language={language} faqs={text.faqs} />}
        </div>
      </PageShell>
    ),
  };
}
