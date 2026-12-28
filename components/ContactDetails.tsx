import { ADDRESS, EMAIL, EMAIL_LINK, GOOGLE_PROFILE, PHONE_LINK, PHONE_NUMBER, SOCIAL_PROFILES } from '@/constants/contact';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';

export default function ContactDetails({ language }: { language: Language }) {
  const ui = UI[language];
  return (
    <dl className="facts contact-details">
      <div><dt>{ui.phone}</dt><dd><a href={PHONE_LINK}>{PHONE_NUMBER}</a></dd></div>
      <div><dt>{ui.email}</dt><dd><a href={EMAIL_LINK}>{EMAIL}</a></dd></div>
      <div>
        <dt>{ui.address}</dt>
        <dd>{ADDRESS.street}, LaSalle<br />{ADDRESS.city}, {ADDRESS.province} {ADDRESS.postalCode}<br /><a href={GOOGLE_PROFILE.url}>{ui.seeMap}</a></dd>
      </div>
      <div>
        <dt>{ui.hours}</dt>
        <dd>{ui.weekdays}<br />{ui.weekdayHours}<br />{ui.weekend}<br />{ui.weekendHours}<br />{ui.emergencyHours}</dd>
      </div>
      <div>
        <dt>{ui.social}</dt>
        {Object.values(SOCIAL_PROFILES).map(({ name, url }) => <dd key={name}><a href={url}>{name}</a></dd>)}
      </div>
    </dl>
  );
}
