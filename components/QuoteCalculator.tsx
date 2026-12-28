'use client';

import { useEffect, useState } from 'react';
import type { FormEvent, InputHTMLAttributes } from 'react';
import { BUSINESS_NAME, EMAIL_LINK, PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import type { QuoteText } from '@/content/pages/quote';
import type { Language } from '@/content/types';
import { formatPrice, typeset } from '@/lib/format';
import { whatsappLink } from '@/lib/links';
import { DETAILS, FREQUENCY_DISCOUNTS, PACKAGES, PRICES, PROMO_DISCOUNTS, PROTECTION_PRICES, SEVERITY_MULTIPLIERS, calculateQuote, isQuoteRequest, keysOf, serviceFor, toggleService } from '@/lib/quote';
import type { Detail, Frequency, PropertyType, ProtectionPlan, QuoteLine, QuoteRequest, ServiceId, Severity } from '@/lib/quote';
import Choices from './Choices';
import CopyButton from './CopyButton';
import { ChevronDownIcon } from './icons';
import PrintButton from './PrintButton';

interface QuoteCalculatorProps {
  language: Language;
  page: 'quote' | 'commercialQuote';
  text: QuoteText;
  serviceNames: Record<ServiceId, string>;
}

const DETAIL_INPUTS: Partial<Record<Detail, InputHTMLAttributes<HTMLInputElement>>> = {
  name: { autoComplete: 'name' },
  company: { autoComplete: 'organization' },
  phone: { type: 'tel', autoComplete: 'tel' },
  address: { autoComplete: 'address-line1' },
};

function savedRequest(storageKey: string): QuoteRequest | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null');
    return isQuoteRequest(saved) ? saved : null;
  } catch {
    return null;
  }
}

function saveRequest(storageKey: string, request: QuoteRequest) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(request));
  } catch {
    // Browsers that block storage only lose the saved choices.
  }
}

function linkedRequest(request: QuoteRequest, properties: PropertyType[]): QuoteRequest {
  const choice = window.location.hash.slice(1);
  const property = properties.find((id) => id === choice);
  const service = serviceFor(choice);
  if (property || service) window.history.replaceState(null, '', window.location.pathname);
  if (property) return { ...request, property };
  return !service || request.services[service] ? request : { ...request, services: toggleService(request.services, service) };
}

export default function QuoteCalculator({ language, page, text, serviceNames }: QuoteCalculatorProps) {
  const storageKey = `${page}-request`;
  const properties = keysOf(text.properties);
  const [request, setRequest] = useState<QuoteRequest>({ property: properties[0], frequency: 'one-time', protection: 'none', services: {} });
  const [promoStatus, setPromoStatus] = useState('');
  const update = (changed: QuoteRequest) => {
    setRequest(changed);
    saveRequest(storageKey, changed);
  };
  useEffect(() => update(linkedRequest(savedRequest(storageKey) ?? request, properties)), []);
  const quote = calculateQuote(request);
  const regularTotalLabel = request.protection === 'none' ? text.totalPerVisit : text.totalFirstVisit;
  const totalLabel = request.frequency === 'one-time' ? text.total : regularTotalLabel;
  const change = (changes: Partial<QuoteRequest>) => update({ ...request, ...changes });
  const price = (amount: number) => formatPrice(language, amount);

  const serviceLabel = (service: ServiceId, severity: Severity) => `${serviceNames[service]} (${text.severities[severity].toLowerCase()})`;

  function lineLabel(line: QuoteLine): string {
    switch (line.kind) {
      case 'package': return `${text.packageLabel} ${PACKAGES[line.id].map((service) => serviceLabel(service, request.services[service]!)).join(', ')}`;
      case 'service': return serviceLabel(line.id, line.severity);
      case 'protection': return `${text.protectionTitle} (${text.protections[line.id]})`;
      case 'severe': return text.severeDiscount;
      case 'promo': return `${text.promoDiscount} ${line.code}`;
      case 'frequency': return text.frequencies[line.id];
    }
  }

  function applyPromo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const promoCode = String(new FormData(event.currentTarget).get('promo')).trim().toUpperCase();
    change({ promoCode });
    const rejected = event.type === 'submit' && promoCode ? text.promoInvalid : '';
    setPromoStatus(PROMO_DISCOUNTS.has(promoCode) ? text.promoValid : rejected);
  }

  const property = text.properties[request.property]!;
  const labelled = (label: string, value: string) => `${label}${language === 'fr' ? ' :' : ':'} ${value}`;
  const details = DETAILS.filter((detail) => request[detail]?.trim()).map((detail) => labelled(text.details[detail]!, request[detail]!.trim()));
  const message = quote && [
    text.messageIntro,
    [property, ...quote.lines.map((line) => `- ${labelled(lineLabel(line), price(line.amount))}`), labelled(totalLabel, price(quote.total))].join('\n'),
    ...(details.length ? [details.join('\n')] : []),
    text.messageEnd,
  ].join('\n\n');

  return (
    <div className="quote">
      <div className="quote-form">
        <Choices<PropertyType>
          name="property" legend={text.propertyTitle} hint={text.propertyHint} labels={text.properties} values={properties}
          selected={request.property} onSelect={(property) => change({ property })}
        />
        <fieldset aria-describedby="pests-hint">
          <legend>{text.pestsTitle}</legend>
          <p id="pests-hint" className="hint">{text.pestsHint}</p>
          <div className="choices">
            {keysOf(serviceNames).map((service) => (
              <label key={service} className="choice">
                <input type="checkbox" checked={Boolean(request.services[service])} onChange={() => change({ services: toggleService(request.services, service) })} />
                <span>{serviceNames[service]} <small>{`${text.from} ${price(PRICES[request.property][service])}`}</small></span>
              </label>
            ))}
          </div>
          <p className="hint">{typeset(language, text.notListed)} <a href={PHONE_LINK}>{PHONE_NUMBER}</a></p>
        </fieldset>
        {keysOf(request.services).map((service) => (
          <div key={service} className="severity">
            <Choices<Severity>
              name={`severity-${service}`} legend={`${serviceNames[service]}. ${text.severityLabel}`}
              labels={text.severities} values={keysOf(SEVERITY_MULTIPLIERS)} selected={request.services[service]!}
              onSelect={(severity) => change({ services: { ...request.services, [service]: severity } })}
            />
            {text.tips[service] && <p className="hint">{typeset(language, text.tips[service])}</p>}
          </div>
        ))}
        <details className="options" open={page === 'commercialQuote'}>
          <summary>{text.optionsTitle}<ChevronDownIcon /></summary>
          <Choices<Frequency>
            name="frequency" legend={text.frequencyTitle} labels={text.frequencies} values={keysOf(FREQUENCY_DISCOUNTS)}
            selected={request.frequency} onSelect={(frequency) => change({ frequency })}
          />
          {request.frequency !== 'one-time' && (
            <Choices<ProtectionPlan>
              name="protection" legend={text.protectionTitle} hint={text.protectionHint} labels={text.protections} values={keysOf(PROTECTION_PRICES)}
              selected={request.protection} onSelect={(protection) => change({ protection })}
            />
          )}
          <form className="promo" onSubmit={applyPromo} onChange={applyPromo}>
            <label htmlFor="promo">{text.promoLabel}</label>
            <input id="promo" name="promo" defaultValue={request.promoCode} autoComplete="off" autoCapitalize="characters" aria-describedby="promo-status" />
            <button type="submit" className="btn btn-secondary btn-small">{text.promoApply}</button>
            <p id="promo-status" role="status">{promoStatus}</p>
          </form>
        </details>
        <fieldset className="details" aria-describedby="details-hint">
          <legend>{text.detailsTitle}</legend>
          <p id="details-hint" className="hint">{text.detailsHint}</p>
          {DETAILS.filter((detail) => text.details[detail]).map((detail) => (
            <label key={detail}>
              {text.details[detail]}
              <input {...DETAIL_INPUTS[detail]} value={request[detail] ?? ''} maxLength={120} onChange={(event) => change({ [detail]: event.target.value })} />
            </label>
          ))}
        </fieldset>
        {quote && <a className="estimate-jump" href="#estimate-title">{text.estimateTitle} <strong>{price(quote.total)}</strong></a>}
      </div>
      <section className="estimate" aria-labelledby="estimate-title">
        <h2 id="estimate-title">{text.estimateTitle}</h2>
        {[property, ...details].map((line) => <p key={line} className="print-only">{line}</p>)}
        <ul className="estimate-lines">
          {quote?.lines.map((line) => <li key={lineLabel(line)}><span>{lineLabel(line)}</span><span>{price(line.amount)}</span></li>)}
        </ul>
        <p className="estimate-total" role="status">
          {quote ? <><span>{totalLabel}</span> <strong>{price(quote.total)}</strong></> : text.emptyEstimate}
        </p>
        <p className="estimate-notice">{typeset(language, text.disclaimer)}</p>
        {message && (
          <div className="estimate-actions">
            <CopyButton className="btn-primary" text={message} label={text.copy} copied={text.copied} copyFailed={text.copyFailed} />
            <a className="btn btn-secondary btn-small" href={whatsappLink(message)}>WhatsApp</a>
            <a className="btn btn-secondary btn-small" href={`${EMAIL_LINK}?subject=${encodeURIComponent(`${BUSINESS_NAME}: ${text.estimateTitle}`)}&body=${encodeURIComponent(message)}`}>{text.sendEmail}</a>
            <PrintButton label={text.print} />
            <a className="btn btn-secondary btn-small" href={PHONE_LINK}>{PHONE_NUMBER}</a>
            <details>
              <summary>{text.showMessage}</summary>
              <p className="estimate-message">{message}</p>
            </details>
          </div>
        )}
      </section>
    </div>
  );
}
