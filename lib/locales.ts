import type { AddedLanguage, Language, SiteLanguage } from '@/content/types';

export const LANGUAGES: Language[] = ['fr', 'en'];
export const ADDED_LANGUAGES: AddedLanguage[] = ['es', 'ar', 'zh'];
export const LOCALES: Record<SiteLanguage, string> = { fr: 'fr-CA', en: 'en-CA', es: 'es', ar: 'ar', zh: 'zh-Hans' };
export const LANGUAGE_NAMES: Record<SiteLanguage, string> = { fr: 'Français', en: 'English', es: 'Español', ar: 'العربية', zh: '中文' };

export const isAdded = (language: SiteLanguage): language is AddedLanguage => (ADDED_LANGUAGES as SiteLanguage[]).includes(language);
export const coreLanguage = (language: SiteLanguage): Language => (isAdded(language) ? 'en' : language);
