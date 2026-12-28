import BusinessCards from '@/components/BusinessCards';
import ContactActions from '@/components/ContactActions';
import ContactDetails from '@/components/ContactDetails';
import Exterminator from '@/components/Exterminator';
import GuideCards from '@/components/GuideCards';
import { CheckIcon } from '@/components/icons';
import LocalLink from '@/components/LocalLink';
import { AreaLinks, FaqList, GoogleRating, PestPhoto, Stats } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import { ReviewCards } from '@/components/Reviews';
import { PEST_NAMES } from '@/content/names';
import { FEATURED_GUIDES, HOME, PICKER_PESTS } from '@/content/pages/home';
import { AREA_SLUGS } from '@/content/slugs';
import type { AreaKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { buildMetadata } from '@/lib/metadata';
import { websiteSchema } from '@/lib/schema';

function SectionIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="section-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

export function homePage(language: Language) {
  const text = HOME[language];
  const ui = UI[language];
  const [before, accent, after] = text.heading;

  const Page = () => (
    <PageShell language={language} page="home" schema={[websiteSchema()]}>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <GoogleRating language={language} />
            <h1>{before} <em>{accent}</em> {after}</h1>
            <p className="lead">{text.lead}</p>
            <ContactActions language={language} page="home" />
            <ul className="badges">{text.badges.map((badge) => <li key={badge}><CheckIcon size={18} />{badge}</li>)}</ul>
          </div>
          <nav className="picker" aria-labelledby="picker-title">
            <h2 id="picker-title">{text.pickerTitle}</h2>
            <ul>
              {PICKER_PESTS.map((pest) => (
                <li key={pest}>
                  <LocalLink language={language} to={`pest/${pest}`}>
                    <PestPhoto photo={pest} alt="" size="thumbnail" />
                    <strong>{PEST_NAMES[pest][language]}</strong>
                  </LocalLink>
                </li>
              ))}
            </ul>
            <p>{text.pickerNote} <LocalLink language={language} to="pests">{ui.allPests}</LocalLink></p>
          </nav>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <SectionIntro {...text.services} />
          <ul className="card-grid">
            {text.services.items.map(({ title, text: details, pests }) => (
              <li key={title} className="card">
                <h3>{title}</h3>
                <p>{details}</p>
                <ul className="pill-links">
                  {pests.map((pest) => <li key={pest}><LocalLink language={language} to={`pest/${pest}`}>{PEST_NAMES[pest][language]}</LocalLink></li>)}
                </ul>
              </li>
            ))}
          </ul>
          <p className="centered">{text.alsoOffered} <LocalLink language={language} to="cleaning">{ui.cleaning}</LocalLink></p>
        </div>
      </section>

      <section className="band tinted">
        <div className="container">
          <div className="hero-grid">
            <div>
              <SectionIntro {...text.commercial} />
              <Stats stats={[ui.unitsInADay]} />
              <div className="actions">
                <LocalLink language={language} to="commercialQuote" className="btn btn-primary">{ui.commercialQuote}</LocalLink>
                <LocalLink language={language} to="commercial" className="btn btn-secondary">{ui.allCommercial}</LocalLink>
              </div>
            </div>
            <Exterminator language={language} />
          </div>
          <BusinessCards language={language} />
        </div>
      </section>

      <section className="band dark">
        <div className="container">
          <SectionIntro {...text.process} />
          <ol className="process">
            {text.process.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div className="section-intro"><h2>{text.proof.title}</h2></div>
          <Stats stats={text.proof.stats} />
          <ReviewCards language={language} page="home" />
        </div>
      </section>

      <section className="band tinted">
        <div className="container">
          <SectionIntro {...text.areas} />
          <AreaLinks language={language} areas={Object.keys(AREA_SLUGS) as AreaKey[]} />
        </div>
      </section>

      <section className="band">
        <div className="container">
          <SectionIntro {...text.guides} />
          <GuideCards language={language} guides={FEATURED_GUIDES} />
          <p className="centered"><LocalLink language={language} to="guides">{ui.allGuides}</LocalLink></p>
        </div>
      </section>

      <div className="container narrow"><FaqList language={language} faqs={text.faqs} /></div>

      <section className="band tinted" id="contact">
        <div className="container contact-grid">
          <div>
            <SectionIntro {...text.contact} />
            <ContactActions language={language} page="home" />
          </div>
          <ContactDetails language={language} />
        </div>
      </section>
    </PageShell>
  );
  return { metadata: buildMetadata(language, 'home', text), Page };
}
