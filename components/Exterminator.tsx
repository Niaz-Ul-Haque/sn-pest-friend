import type { Language } from '@/content/types';
import { UI } from '@/content/ui';

export default function Exterminator({ language }: { language: Language }) {
  return <img className="exterminator" src="/images/exterminator.svg" width={460} height={476} alt={UI[language].exterminatorAlt} />;
}
