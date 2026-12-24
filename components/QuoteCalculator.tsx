'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { BUSINESS_NAME, EMAIL_LINK, PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import type { QuoteText } from '@/content/pages/quote';
import type { Language } from '@/content/types';
import { formatPrice, typeset } from '@/lib/format';
import { whatsappLink } from '@/lib/links';
import { FREQUENCY_DISCOUNTS, PACKAGES, PRICES, PROMO_DISCOUNTS, PROTECTION_PRICES, SEVERITY_MULTIPLIERS, calculateQuote, togglePackage, toggleService } from '@/lib/quote';
import type { Frequency, PackageId, PropertyType, ProtectionPlan, QuoteLine, QuoteRequest, ServiceId, Severity } from '@/lib/quote';
import { ChevronDownIcon } from './icons';

const keysOf = <Key extends string>(record: Record<Key, unknown>) => Object.keys(record) as Key[];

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

const EMPTY_REQUEST: QuoteRequest = { property: 'apartment', frequency: 'one-time', protection: 'none', packages: [], services: {} };

export default function QuoteCalculator({ language, text, serviceNames }: QuoteCalculatorProps) {
  const [request, setRequest] = useState(EMPTY_REQUEST);
  const [promoStatus, setPromoStatus] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const quote = calculateQuote(request);
  const change = (changes: Partial<QuoteRequest>) => {
    setRequest({ ...request, ...changes });
    setCopyStatus('');
  };
  const price = (amount: number) => formatPrice(language, amount);

  function lineLabel(line: QuoteLine): string {
    switch (line.kind) {
      case 'package': return text.packages[line.id];
      case 'service': return `${serviceNames[line.id]} (${text.severities[line.severity].toLowerCase()})`;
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
    setPromoStatus(PROMO_DISCOUNTS[promoCode] ? text.promoValid : text.promoInvalid);
  }

  const message = quote && [
    text.messageIntro,
    text.properties[request.property],
    ...quote.lines.map((line) => `- ${lineLabel(line)} ${price(line.amount)}`),
    `${text.total} ${price(quote.total)}`,
  ].join('\n');

  async function copyEstimate() {
    try {
      await navigator.clipboard.writeText(message!);
      setCopyStatus(text.copied);
    } catch {
      setCopyStatus(text.copyFailed);
    }
  }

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
                <input type="checkbox" checked={Boolean(request.services[service])} onChange={() => change(toggleService(request, service))} />
                <span>{serviceNames[service]} <small>{price(PRICES[request.property][service])}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
        {keysOf(request.services as Record<ServiceId, Severity>).map((service) => (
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
          <fieldset>
            <legend>{text.packagesTitle}</legend>
            <p className="hint">{text.packagesHint}</p>
            <div className="choices">
              {keysOf<PackageId>(PACKAGES).map((packageId) => (
                <label key={packageId} className="choice">
                  <input type="checkbox" checked={request.packages.includes(packageId)} onChange={() => change(togglePackage(request, packageId))} />
                  <span>{text.packages[packageId]} <small>{price(PRICES[request.property][packageId])}</small></span>
                </label>
              ))}
            </div>
          </fieldset>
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
            <input id="promo" name="promo" autoComplete="off" autoCapitalize="characters" required aria-describedby="promo-status" />
            <button type="submit" className="btn btn-secondary btn-small">{text.promoApply}</button>
            <p id="promo-status" role="status">{promoStatus}</p>
          </form>
        </details>
      </div>
      <section className="estimate" aria-labelledby="estimate-title">
        <h2 id="estimate-title">{text.estimateTitle}</h2>
        <ul className="estimate-lines">
          {quote?.lines.map((line) => <li key={lineLabel(line)}><span>{lineLabel(line)}</span><span>{price(line.amount)}</span></li>)}
        </ul>
        <p className="estimate-total" role="status">
          {quote ? <><span>{text.total}</span> <strong>{price(quote.total)}</strong></> : text.emptyEstimate}
        </p>
        {message && (
          <div className="estimate-actions">
            <a className="btn btn-primary" href={whatsappLink(message)}>{text.sendWhatsapp}</a>
            <a className="btn btn-secondary" href={`${EMAIL_LINK}?subject=${encodeURIComponent(`${BUSINESS_NAME}: ${text.estimateTitle}`)}&body=${encodeURIComponent(message)}`}>{text.sendEmail}</a>
            <button type="button" className="btn btn-secondary" onClick={copyEstimate}>{text.copy}</button>
            <a className="btn btn-secondary" href={PHONE_LINK}>{PHONE_NUMBER}</a>
          </div>
        )}
        <p role="status">{copyStatus}</p>
        <p className="hint">{text.disclaimer}</p>
      </section>
    </div>
  );
}
