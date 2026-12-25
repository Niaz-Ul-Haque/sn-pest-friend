import type { Metadata } from 'next';
import LocalLink from '@/components/LocalLink';
import RootDocument from '@/components/RootDocument';
import { PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import type { Language } from '@/content/types';
import { LOCALES } from '@/lib/locales';
import { LANGUAGES } from '@/lib/routes';

export const metadata: Metadata = { title: 'Page introuvable / Page not found | SN Pest Control', robots: { index: false } };

const TEXT: Record<Language, { heading: string; text: string; pests: string; home: string }> = {
  fr: {
    heading: 'Page introuvable',
    text: "Cette page a changé d'adresse ou n'existe plus. Pour une urgence, appelez-nous au",
    pests: 'Trouver mon parasite',
    home: "Retour à l'accueil",
  },
  en: {
    heading: 'Page not found',
    text: 'This page has moved or no longer exists. For an emergency, call us at',
    pests: 'Find my pest',
    home: 'Back to the home page',
  },
};

export default function NotFound() {
  return (
    <RootDocument language="fr">
      <main className="container narrow not-found">
        {LANGUAGES.map((language, index) => {
          const { heading, text, pests, home } = TEXT[language];
          const Heading = index ? 'h2' : 'h1';
          return (
            <section key={language} lang={LOCALES[language]}>
              <Heading>{heading}</Heading>
              <p>{text} <a href={PHONE_LINK}>{PHONE_NUMBER}</a>.</p>
              <div className="actions">
                <LocalLink language={language} to="pests" className="btn btn-primary">{pests}</LocalLink>
                <LocalLink language={language} to="home" className="btn btn-secondary">{home}</LocalLink>
              </div>
            </section>
          );
        })}
      </main>
    </RootDocument>
  );
}
