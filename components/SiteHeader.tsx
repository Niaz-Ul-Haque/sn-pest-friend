import Image from 'next/image';
import { BUSINESS_NAME, PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import { PEST_GROUPS, PEST_NAMES } from '@/content/names';
import type { PageRef } from '@/content/slugs';
import { COMMON_UI, TRANSLATIONS } from '@/content/translations';
import type { AddedLanguage, SiteLanguage, WithLanguage } from '@/content/types';
import { UI } from '@/content/ui';
import { quoteLink } from '@/lib/commercial';
import { LOCALES, isAdded } from '@/lib/locales';
import { TRANSLATED_KEYS, otherLanguage, pathTo } from '@/lib/routes';
import Disclosure from './Disclosure';
import { ChevronDownIcon, PhoneIcon } from './icons';
import LanguageLinks from './LanguageLinks';
import LocalLink from './LocalLink';

const NAV_PAGES = ['prices', 'areas', 'guides', 'commercial', 'contact'] as const;
const PHONE_NAV_PAGES = ['cleaning', 'about', 'quote'] as const;

function MainMenu({ language, page }: WithLanguage & { page: PageRef }) {
  const ui = UI[language];
  const alternate = otherLanguage(language);
  return (
    <>
      <Disclosure
        className="dropdown"
        triggerClassName="nav-link"
        panelClassName="dropdown-panel"
        trigger={<>{ui.pests}<ChevronDownIcon size={14} /></>}
      >
        <div className="dropdown-grid">
          {PEST_GROUPS.map((group) => (
            <div key={group.title.en}>
              <p className="dropdown-title">{group.title[language]}</p>
              <ul>
                {group.pests.map((pest) => (
                  <li key={pest}>
                    <LocalLink language={language} to={`pest/${pest}`}>{PEST_NAMES[pest][language]}</LocalLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <LocalLink language={language} to="pests" className="dropdown-all">{ui.allPests}</LocalLink>
      </Disclosure>
      {NAV_PAGES.map((navPage) => (
        <LocalLink key={navPage} language={language} to={navPage} className="nav-link">{navPage === 'commercial' ? ui.commercialShort : ui[navPage]}</LocalLink>
      ))}
      {PHONE_NAV_PAGES.map((navPage) => (
        <LocalLink key={navPage} language={language} {...(navPage === 'quote' ? quoteLink(page) : { to: navPage })} className="nav-link phone-only">{ui[navPage]}</LocalLink>
      ))}
      <a href={pathTo(alternate, page)} className="nav-link" lang={LOCALES[alternate]} hrefLang={LOCALES[alternate]}>
        {ui.switchLanguage}
      </a>
    </>
  );
}

function TranslatedMenu({ language }: WithLanguage<AddedLanguage>) {
  return TRANSLATED_KEYS.filter((page) => page !== 'home').map((page) => (
    <LocalLink key={page} language={language} to={page} className="nav-link">{TRANSLATIONS[language].pages[page].name}</LocalLink>
  ));
}

export default function SiteHeader({ language, page }: WithLanguage<SiteLanguage> & { page: PageRef }) {
  const ui = COMMON_UI[language];

  return (
    <>
      <aside className="topbar" aria-label={ui.emergencyLabel}>
        <p>{ui.emergency} <a href={PHONE_LINK}>{PHONE_NUMBER}</a></p>
        <LanguageLinks language={language} page={page} />
      </aside>
      <header className="header">
        <nav className="container nav" aria-label={ui.mainNavigation}>
          <LocalLink language={language} to="home" className="logo-link">
            <Image src="/images/logo.webp" alt={`${BUSINESS_NAME}, ${ui.home}`} width={150} height={48} className="logo" priority />
          </LocalLink>
          <Disclosure
            className="menu"
            triggerClassName="menu-button"
            panelClassName="nav-links"
            trigger={<><span className="menu-bars" aria-hidden="true" />{ui.menu}</>}
          >
            {isAdded(language) ? <TranslatedMenu language={language} /> : <MainMenu language={language} page={page} />}
            <LanguageLinks language={language} page={page} className="phone-only" />
          </Disclosure>
          <div className="nav-actions">
            <a href={PHONE_LINK} className="btn btn-secondary btn-small"><PhoneIcon size={16} />{PHONE_NUMBER}</a>
            <LocalLink language={language} {...quoteLink(page)} className="btn btn-primary btn-small">{ui.quote}</LocalLink>
          </div>
        </nav>
      </header>
    </>
  );
}
