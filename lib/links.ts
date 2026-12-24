import { WHATSAPP_LINK } from '@/constants/contact';

export function whatsappLink(message: string): string {
  return `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
}
