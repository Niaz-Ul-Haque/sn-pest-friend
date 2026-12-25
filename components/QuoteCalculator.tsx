'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { BUSINESS_NAME, EMAIL_LINK, PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import type { QuoteText } from '@/content/pages/quote';
import type { Language } from '@/content/types';
import { formatPrice, typeset } from '@/lib/format';
import { whatsappLink } from '@/lib/links';
import { FREQUENCY_DISCOUNTS, PACKAGES, PRICES, PROMO_DISCOUNTS, PROTECTION_PRICES, SEVERITY_MULTIPLIERS, calculateQuote, isQuoteRequest, keysOf, serviceFor, toggleService } from '@/lib/quote';
import type { Frequency, PropertyType, ProtectionPlan, QuoteLine, QuoteRequest, ServiceId, Severity } from '@/lib/quote';
import CopyButton from './CopyButton';
import { ChevronDownIcon } from './icons';
import PrintButton from './PrintButton';

interface ChoicesProps<Value extends string> {
  name: string;
  legend: string;
  hint?: string;
  labels: Record<Value, string>;
  values: Value[];
  selected: Value;
  onSelect: (value: Value) => void;
}

function Choices<Value extends string>({ name, legend, hint, labels, values, selected, onSelect }: ChoicesProps<Value>) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      {hint && <p className="hint">{hint}</p>}
      <div className="choices">
        {values.map((value) => (
          <label key={value} className="choice">
            <input type="radio" name={name} value={value} checked={selected === value} onChange={() => onSelect(value)} />
            {labels[value]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

interface QuoteCalculatorProps {
  language: Language;
  text: QuoteText;
  serviceNames: Record<ServiceId, string>;
}

const EMPTY_REQUEST: QuoteRequest = { property: 'apartment', frequency: 'one-time', protection: 'none', services: {} };

const DETAILS = ['place', 'availability'] as const;

const STORAGE_KEY = 'quote-request';

function savedRequest(): QuoteRequest | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null');
    return isQuoteRequest(saved) ? saved : null;
  } catch {
    return null;
  }
}

function saveRequest(request: QuoteRequest) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(request));
  } catch {
    // Browsers that block storage only lose the saved choices.
  }
}

function withServiceFromAddress(request: QuoteRequest): QuoteRequest {
  const service = serviceFor(window.location.hash.slice(1));
  return service && !request.services[service] ? { ...request, services: toggleService(request.services, service) } : request;
}

export default function QuoteCalculator({ language, text, serviceNames }: QuoteCalculatorProps) {
  const [request, setRequest] = useState(EMPTY_REQUEST);
  const [promoStatus, setPromoStatus] = useState('');
  useEffect(() => setRequest((initial) => withServiceFromAddress(savedRequest() ?? initial)), []);
  const quote = calculateQuote(request);
  const regularTotalLabel = request.protection === 'none' ? text.totalPerVisit : text.totalFirstVisit;
  const totalLabel = request.frequency === 'one-time' ? text.total : regularTotalLabel;
  const change = (changes: Partial<QuoteRequest>) => {
    const changed = { ...request, ...changes };
    setRequest(changed);
    saveRequest(changed);
  };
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
    setPromoStatus(promoCode && (PROMO_DISCOUNTS.has(promoCode) ? text.promoValid : text.promoInvalid));
  }

  const message = quote && [
    text.messageIntro,
    text.properties[request.property],
    ...quote.lines.map((line) => `- ${lineLabel(line)} ${price(line.amount)}`),
    `${totalLabel} ${price(quote.total)}`,
    ...DETAILS.filter((detail) => request[detail]).map((detail) => `${text[detail]}${language === 'fr' ? ' :' : ':'} ${request[detail]}`),
  ].join('\n');

  return (
    <div className="quote">
      <div className="quote-form">
        <Choices<PropertyType>
          name="property" legend={text.propertyTitle} labels={text.properties} values={keysOf(PRICES)}
          selected={request.property} onSelect={(property) => change({ property })}
        />
        <fieldset>
          <legend>{text.pestsTitle}</legend>
          <p className="hint">{text.pestsHint}</p>
          <div className="choices">
            {keysOf(serviceNames).map((service) => (
              <label key={service} className="choice">
                <input type="checkbox" checked={Boolean(request.services[service])} onChange={() => change({ services: toggleService(request.services, service) })} />
                <span>{serviceNames[service]} <small>{text.from} {price(PRICES[request.property][service])}</small></span>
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
        <details className="options">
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
          <form className="promo" onSubmit={applyPromo}>
            <label htmlFor="promo">{text.promoLabel}</label>
            <input id="promo" name="promo" defaultValue={request.promoCode} autoComplete="off" autoCapitalize="characters" aria-describedby="promo-status" />
            <button type="submit" className="btn btn-secondary btn-small">{text.promoApply}</button>
            <p id="promo-status" role="status">{promoStatus}</p>
          </form>
        </details>
        <fieldset className="details">
          <legend>{text.detailsTitle}</legend>
          {DETAILS.map((detail) => (
            <label key={detail}>
              {text[detail]}
              <input value={request[detail] ?? ''} maxLength={120} onChange={(event) => change({ [detail]: event.target.value })} />
            </label>
          ))}
        </fieldset>
        {quote && <a className="estimate-jump" href="#estimate-title">{text.estimateTitle} <strong>{price(quote.total)}</strong></a>}
      </div>
      <section className="estimate" aria-labelledby="estimate-title">
        <h2 id="estimate-title">{text.estimateTitle}</h2>
        <ul className="estimate-lines">
          {quote?.lines.map((line) => <li key={lineLabel(line)}><span>{lineLabel(line)}</span><span>{price(line.amount)}</span></li>)}
        </ul>
        <p className="estimate-total" role="status">
          {quote ? <><span>{totalLabel}</span> <strong>{price(quote.total)}</strong></> : text.emptyEstimate}
        </p>
        {message && (
          <div className="estimate-actions">
            <a className="btn btn-primary" href={whatsappLink(message)}>{text.sendWhatsapp}</a>
            <a className="btn btn-secondary" href={`${EMAIL_LINK}?subject=${encodeURIComponent(`${BUSINESS_NAME}: ${text.estimateTitle}`)}&body=${encodeURIComponent(message)}`}>{text.sendEmail}</a>
            <CopyButton text={message} label={text.copy} copied={text.copied} copyFailed={text.copyFailed} />
            <PrintButton label={text.print} />
            <a className="btn btn-secondary" href={PHONE_LINK}>{PHONE_NUMBER}</a>
          </div>
        )}
        <p className="hint">{text.disclaimer}</p>
      </section>
    </div>
  );
}
