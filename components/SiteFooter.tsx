import Image from 'next/image';
import { ADDRESS, BUSINESS_NAME, EMAIL, EMAIL_LINK, GOOGLE_PROFILE, PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import { AREA_NAMES, PEST_NAMES } from '@/content/names';
import type { AreaKey, PageRef, PestKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import ContactActions from './ContactActions';
import { MailIcon, MapPinIcon, PhoneIcon } from './icons';
import LocalLink from './LocalLink';

const FOOTER_PESTS: PestKey[] = ['bed-bugs', 'cockroaches', 'mice', 'rats', 'ants', 'carpenter-ants', 'wasps', 'silverfish'];

export default function SiteFooter({ language, page }: { language: Language; page: PageRef }) {
  const ui = UI[language];
  const column = (title: string, links: [PageRef, string][]) => (
    <div>
      <h2>{title}</h2>
      <ul>{links.map(([to, label]) => <li key={to}><LocalLink language={language} to={to}>{label}</LocalLink></li>)}</ul>
    </div>
  );

  const cta = page === 'commercial' || page === 'cleaning' ? ui.footerCta[page] : ui.footerCta.general;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <p className="footer-cta-title">{cta.title}</p>
            <p>{cta.text}</p>
          </div>
          <ContactActions language={language} page={page} />
        </div>
        <div className="footer-grid">
          <div>
            <Image src="/images/logo.webp" alt={BUSINESS_NAME} width={150} height={48} className="logo" />
            <p>{ui.footerText}</p>
            <ul className="footer-contact">
              <li><PhoneIcon size={18} /><a href={PHONE_LINK}>{PHONE_NUMBER}</a></li>
              <li><MailIcon size={18} /><a href={EMAIL_LINK}>{EMAIL}</a></li>
              <li><MapPinIcon size={18} /><a href={GOOGLE_PROFILE.url}>{`${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.province} ${ADDRESS.postalCode}`}</a></li>
            </ul>
          </div>
          {column(ui.pests, [...FOOTER_PESTS.map((pest): [PageRef, string] => [`pest/${pest}`, PEST_NAMES[pest][language]]), ['pests', ui.allPests]])}
          {column(ui.areas, (Object.keys(AREA_NAMES) as AreaKey[]).map((area) => [`area/${area}`, AREA_NAMES[area][language]]))}
          {column(ui.company, [['about', ui.about], ['prices', ui.prices], ['quote', ui.quote], ['commercial', ui.commercial], ['cleaning', ui.cleaning], ['guides', ui.guides], ['contact', ui.contact]])}
        </div>
        <div className="footer-bottom">
          <p>{`© ${BUSINESS_NAME}. ${ui.rights}`}</p>
          <ul>
            <li><LocalLink language={language} to="privacy">{ui.privacy}</LocalLink></li>
            <li><LocalLink language={language} to="terms">{ui.terms}</LocalLink></li>
            <li><LocalLink language={language} to="accessibility">{ui.accessibility}</LocalLink></li>
            <li><a href="#top">{ui.backToTop}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
