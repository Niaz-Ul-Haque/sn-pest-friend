import type { AddedLanguage, SiteLanguage } from '../types';
import { UI } from '../ui';
import ar from './ar';
import es from './es';
import type { CommonUi, Translation } from './types';
import zh from './zh';

export const TRANSLATIONS: Record<AddedLanguage, Translation> = { es, ar, zh };
export const COMMON_UI: Record<SiteLanguage, CommonUi> = { ...UI, es: es.ui, ar: ar.ui, zh: zh.ui };
