import { PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import { UI } from '@/content/ui';
import type { Language } from '@/content/types';
import { whatsappLink } from '@/lib/links';
import { ChatIcon, PhoneIcon } from './icons';
import LocalLink from './LocalLink';

export default function ContactActions({ language, className = 'actions' }: { language: Language; className?: string }) {
  const ui = UI[language];
  return (
    <div className={className}>
      <a href={PHONE_LINK} className="btn btn-primary"><PhoneIcon size={18} />{PHONE_NUMBER}</a>
      <LocalLink language={language} to="quote" className="btn btn-secondary">{ui.quote}</LocalLink>
      <a href={whatsappLink(ui.whatsappMessage)} className="btn btn-secondary"><ChatIcon size={18} />{ui.whatsapp}</a>
    </div>
  );
}
