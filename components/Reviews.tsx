import { GOOGLE_PROFILE } from '@/constants/contact';
import { reviewsFor } from '@/content/reviews';
import type { PageRef } from '@/content/slugs';
import type { WithLanguage } from '@/content/types';
import { UI } from '@/content/ui';
import { LOCALES } from '@/lib/locales';

interface ReviewsProps extends WithLanguage {
  page: PageRef;
}

export function ReviewCards({ language, page }: ReviewsProps) {
  const ui = UI[language];
  return (
    <>
      <ul className="card-grid">
        {reviewsFor(language, page).map(({ author, quote, language: writtenIn }) => (
          <li key={author} className="card">
            <figure>
              <blockquote lang={writtenIn === language ? undefined : LOCALES[writtenIn]}><p>{quote}</p></blockquote>
              <figcaption>{author}{writtenIn !== language && `, ${ui.reviewInOtherLanguage}`}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="centered"><a href={GOOGLE_PROFILE.url}>{ui.readOnGoogle}</a></p>
    </>
  );
}

export default function Reviews({ language, page }: ReviewsProps) {
  if (!reviewsFor(language, page).length) return null;
  return (
    <section>
      <h2>{UI[language].reviews}</h2>
      <ReviewCards language={language} page={page} />
    </section>
  );
}
