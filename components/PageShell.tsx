import type { ReactNode } from 'react';
import { PHONE_LINK } from '@/constants/contact';
import type { PageRef } from '@/content/slugs';
import { COMMON_UI } from '@/content/translations';
import type { SiteLanguage } from '@/content/types';
import { quoteLink } from '@/lib/commercial';
import { breadcrumbSchema, businessSchema } from '@/lib/schema';
import type { Crumb, SchemaNode } from '@/lib/schema';
import { whatsappFrom } from '@/lib/whatsapp';
import { ChatIcon, PhoneIcon } from './icons';
import LocalLink from './LocalLink';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

interface PageShellProps {
  language: SiteLanguage;
  page: PageRef;
  crumbs?: Crumb[];
  schema?: SchemaNode[];
  children: ReactNode;
}

export default function PageShell({ language, page, crumbs = [], schema = [], children }: PageShellProps) {
  const ui = COMMON_UI[language];
  const trail: Crumb[] = [{ label: ui.home, page: 'home' }, ...crumbs];
  const graph = [businessSchema(language), ...(crumbs.length ? [breadcrumbSchema(language, trail)] : []), ...schema];

  return (
    <>
      <a href="#main" className="skip-link">{ui.skipToContent}</a>
      <SiteHeader language={language} page={page} />
      {crumbs.length > 0 && (
        <nav className="breadcrumbs" aria-label={ui.breadcrumbs}>
          <ol className="container">
            {trail.map((crumb, index) => (
              <li key={crumb.page}>
                {index < trail.length - 1
                  ? <LocalLink language={language} to={crumb.page}>{crumb.label}</LocalLink>
                  : <span aria-current="page">{crumb.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <main id="main" tabIndex={-1}>{children}</main>
      <SiteFooter language={language} page={page} />
      <nav className="call-bar" aria-label={ui.quickContact}>
        <a href={PHONE_LINK}><PhoneIcon size={18} />{ui.call}</a>
        <a href={whatsappFrom(language, page)}><ChatIcon size={18} />{ui.whatsapp}</a>
        <LocalLink language={language} {...quoteLink(page)}>{ui.quote}</LocalLink>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
