import { PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import { UI } from '@/content/ui';
import type { PageRef } from '@/content/slugs';
import type { Language } from '@/content/types';
import { serviceFor } from '@/lib/quote';
import { whatsappFrom } from '@/lib/whatsapp';
import { ChatIcon, PhoneIcon } from './icons';
import LocalLink from './LocalLink';

export default function ContactActions({ language, page }: { language: Language; page: PageRef }) {
  const ui = UI[language];
  return (
    <div className="actions">
      <a href={PHONE_LINK} className="btn btn-primary"><PhoneIcon size={18} />{PHONE_NUMBER}</a>
      <LocalLink language={language} to="quote" hash={serviceFor(page.replace('pest/', ''))} className="btn btn-secondary">{ui.quote}</LocalLink>
      <a href={whatsappFrom(language, page)} className="btn btn-secondary"><ChatIcon size={18} />{ui.whatsapp}</a>
    </div>
  );
}
