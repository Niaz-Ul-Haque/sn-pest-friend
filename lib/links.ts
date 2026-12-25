import { WHATSAPP_LINK } from '@/constants/contact';

export function whatsappLink(message: string): string {
  return `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
}

export function licenseLink(license: string): string | undefined {
  if (license === 'CC0') return 'https://creativecommons.org/publicdomain/zero/1.0/';
  const [, terms, version, country] = /^CC (BY(?:-SA)?) ([\d.]+)(?: (\w+))?$/.exec(license) ?? [];
  return terms && `https://creativecommons.org/licenses/${[terms, version, country].filter(Boolean).join('/').toLowerCase()}/`;
}
