import PageShell from '@/components/PageShell';
import QuoteCalculator from '@/components/QuoteCalculator';
import { PEST_NAMES } from '@/content/names';
import { QUOTE } from '@/content/pages/quote';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { typeset } from '@/lib/format';
import { buildMetadata } from '@/lib/metadata';
import { SERVICE_IDS } from '@/lib/quote';
import type { ServiceId } from '@/lib/quote';

export function quotePage(language: Language) {
  const text = QUOTE[language];
  const serviceNames = Object.fromEntries(SERVICE_IDS.map((id) => [id, PEST_NAMES[id][language]])) as Record<ServiceId, string>;
  return {
    metadata: buildMetadata(language, 'quote', text),
    Page: () => (
      <PageShell language={language} page="quote" crumbs={[{ label: UI[language].quote, page: 'quote' }]}>
        <div className="container quote-page">
          <h1>{text.heading}</h1>
          <p className="lead">{text.summary}</p>
          <p className="estimate-notice"><strong>{typeset(language, text.notice)}</strong></p>
          <QuoteCalculator language={language} text={text} serviceNames={serviceNames} />
        </div>
      </PageShell>
    ),
  };
}
