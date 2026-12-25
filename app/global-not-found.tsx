import type { Metadata } from 'next';
import Image from 'next/image';
import { ChatIcon, PhoneIcon } from '@/components/icons';
import LocalLink from '@/components/LocalLink';
import NotFoundSections from '@/components/NotFoundSections';
import RootDocument from '@/components/RootDocument';
import { BUSINESS_NAME, PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import { PEST_NAMES } from '@/content/names';
import { PICKER_PESTS } from '@/content/pages/home';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { whatsappFrom } from '@/lib/whatsapp';

export const metadata: Metadata = { title: 'Page introuvable / Page not found | SN Pest Control', robots: { index: false } };

const TEXT: Record<Language, { heading: string; text: string }> = {
  fr: { heading: 'Page introuvable', text: "Cette page a changé d'adresse ou n'existe plus. Choisissez un parasite, ou écrivez-nous ce que vous cherchez." },
  en: { heading: 'Page not found', text: 'This page has moved or no longer exists. Pick a pest, or tell us what you were looking for.' },
};

function NotFoundText({ language }: { language: Language }) {
  const ui = UI[language];
  const { heading, text } = TEXT[language];
  return (
    <>
      <h1>{heading}</h1>
      <p>{text}</p>
      <ul className="pill-links">
        {PICKER_PESTS.map((pest) => <li key={pest}><LocalLink language={language} to={`pest/${pest}`}>{PEST_NAMES[pest][language]}</LocalLink></li>)}
        <li><LocalLink language={language} to="pests">{ui.allPests}</LocalLink></li>
        <li><LocalLink language={language} to="guides">{ui.allGuides}</LocalLink></li>
      </ul>
      <div className="actions">
        <a href={PHONE_LINK} className="btn btn-primary"><PhoneIcon size={18} />{PHONE_NUMBER}</a>
        <a href={whatsappFrom(language, 'home')} className="btn btn-secondary"><ChatIcon size={18} />{ui.whatsapp}</a>
        <LocalLink language={language} to="home" className="btn btn-secondary">{ui.home}</LocalLink>
      </div>
    </>
  );
}

export default function NotFound() {
  return (
    <RootDocument language="fr">
      <header className="header">
        <div className="container nav">
          <Image src="/images/logo.webp" alt={BUSINESS_NAME} width={150} height={48} className="logo" priority />
        </div>
      </header>
      <main className="container narrow not-found">
        <NotFoundSections sections={{ fr: <NotFoundText language="fr" />, en: <NotFoundText language="en" /> }} />
      </main>
    </RootDocument>
  );
}
