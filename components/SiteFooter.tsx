import Image from 'next/image';
import { ADDRESS, BUSINESS_NAME, EMAIL, EMAIL_LINK, GOOGLE_PROFILE, PHONE_LINK, PHONE_NUMBER, SOCIAL_PROFILES } from '@/constants/contact';
import { BUSINESSES } from '@/content/business';
import { AREA_NAMES, PEST_NAMES } from '@/content/names';
import type { AreaKey, PageRef, PestKey } from '@/content/slugs';
import { COMMON_UI, TRANSLATIONS } from '@/content/translations';
import type { SiteLanguage, WithLanguage } from '@/content/types';
import { UI } from '@/content/ui';
import { isCommercial } from '@/lib/commercial';
import { isAdded } from '@/lib/locales';
import { keysOf } from '@/lib/quote';
import { TRANSLATED_KEYS } from '@/lib/routes';
import ContactActions from './ContactActions';
import { FacebookIcon, InstagramIcon, MailIcon, MapPinIcon, PhoneIcon } from './icons';
import LanguageLinks from './LanguageLinks';
import LocalLink from './LocalLink';

const FOOTER_PESTS: PestKey[] = ['bed-bugs', 'cockroaches', 'mice', 'rats', 'ants', 'carpenter-ants', 'wasps', 'silverfish'];

type FooterColumn = [title: string, links: [PageRef, string][]];

function columnsIn(language: SiteLanguage): FooterColumn[] {
  if (isAdded(language)) {
    const { topics, pages } = TRANSLATIONS[language];
    return [[topics, TRANSLATED_KEYS.map((page) => [page, pages[page].name])]];
  }
  const ui = UI[language];
  return [
    [ui.pests, [...FOOTER_PESTS.map((pest): [PageRef, string] => [`pest/${pest}`, PEST_NAMES[pest][language]]), ['pests', ui.allPests]]],
    [ui.areas, (Object.keys(AREA_NAMES) as AreaKey[]).map((area) => [`area/${area}`, AREA_NAMES[area][language]])],
    [ui.commercial, [
      ...keysOf(BUSINESSES).map((business): [PageRef, string] => [`business/${business}`, BUSINESSES[business].text[language].name]),
      ['commercialQuote', ui.commercialQuote], ['commercial', ui.allCommercial],
    ]],
    [ui.company, [['about', ui.about], ['prices', ui.prices], ['quote', ui.quote], ['cleaning', ui.cleaning], ['guides', ui.guides], ['identify', ui.identify], ['contact', ui.contact]]],
  ];
}

export default function SiteFooter({ language, page }: WithLanguage<SiteLanguage> & { page: PageRef }) {
  const ui = COMMON_UI[language];
  const subject = isCommercial(page) ? 'commercial' : 'general';
  const cta = isAdded(language) ? ui.footerCta.general : UI[language].footerCta[page === 'cleaning' ? page : subject];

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
              <li><MapPinIcon size={18} /><a href={GOOGLE_PROFILE.url}><bdi>{`${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.province} ${ADDRESS.postalCode}`}</bdi></a></li>
              <li><FacebookIcon size={18} /><a href={SOCIAL_PROFILES.facebook.url}>{SOCIAL_PROFILES.facebook.name}</a></li>
              <li><InstagramIcon size={18} /><a href={SOCIAL_PROFILES.instagram.url}>{SOCIAL_PROFILES.instagram.name}</a></li>
            </ul>
          </div>
          {columnsIn(language).map(([title, links]) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>{links.map(([to, label]) => <li key={to}><LocalLink language={language} to={to}>{label}</LocalLink></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>{`© ${BUSINESS_NAME}. ${ui.rights}`}</p>
          <ul>
            <li><LocalLink language={language} to="privacy">{ui.privacy}</LocalLink></li>
            <li><LocalLink language={language} to="terms">{ui.terms}</LocalLink></li>
            <li><LocalLink language={language} to="accessibility">{ui.accessibility}</LocalLink></li>
            <li><a href="#top">{ui.backToTop}</a></li>
          </ul>
          <LanguageLinks language={language} page={page} />
        </div>
      </div>
    </footer>
  );
}
