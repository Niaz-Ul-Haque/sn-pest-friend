import { PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import type { PageRef } from '@/content/slugs';
import { COMMON_UI } from '@/content/translations';
import type { SiteLanguage } from '@/content/types';
import { serviceFor } from '@/lib/quote';
import { whatsappFrom } from '@/lib/whatsapp';
import { ChatIcon, PhoneIcon } from './icons';
import LocalLink from './LocalLink';

export default function ContactActions({ language, page }: { language: SiteLanguage; page: PageRef }) {
  const ui = COMMON_UI[language];
  return (
    <div className="actions">
      <a href={PHONE_LINK} className="btn btn-primary"><PhoneIcon size={18} />{PHONE_NUMBER}</a>
      <LocalLink language={language} to="quote" hash={serviceFor(page.replace('pest/', ''))} className="btn btn-secondary">{ui.quote}</LocalLink>
      <a href={whatsappFrom(language, page)} className="btn btn-secondary"><ChatIcon size={18} />{ui.whatsapp}</a>
    </div>
  );
}
