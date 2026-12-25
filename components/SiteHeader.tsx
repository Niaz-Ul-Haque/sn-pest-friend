import Image from 'next/image';
import { BUSINESS_NAME, PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import { PEST_GROUPS, PEST_NAMES } from '@/content/names';
import type { PageRef } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { LOCALES } from '@/lib/locales';
import { otherLanguage, pathTo } from '@/lib/routes';
import Disclosure from './Disclosure';
import { ChevronDownIcon, PhoneIcon } from './icons';
import LocalLink from './LocalLink';

const NAV_PAGES = ['prices', 'areas', 'guides', 'commercial', 'contact'] as const;
const PHONE_NAV_PAGES = ['cleaning', 'about', 'quote'] as const;

export default function SiteHeader({ language, page }: { language: Language; page: PageRef }) {
  const ui = UI[language];
  const alternate = otherLanguage(language);

  return (
    <>
      <aside className="topbar" aria-label={ui.emergencyLabel}>
        <p>{ui.emergency} <a href={PHONE_LINK}>{PHONE_NUMBER}</a></p>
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
              <LocalLink key={navPage} language={language} to={navPage} className="nav-link phone-only">{ui[navPage]}</LocalLink>
            ))}
            <a href={pathTo(alternate, page)} className="nav-link" lang={LOCALES[alternate]} hrefLang={LOCALES[alternate]}>
              {ui.switchLanguage}
            </a>
          </Disclosure>
          <div className="nav-actions">
            <a href={PHONE_LINK} className="btn btn-secondary btn-small"><PhoneIcon size={16} />{PHONE_NUMBER}</a>
            <LocalLink language={language} to="quote" className="btn btn-primary btn-small">{ui.quote}</LocalLink>
          </div>
        </nav>
      </header>
    </>
  );
}
