import messages from './messages.json';
export type Locale = 'en' | 'fr' | 'ar';
export const locales: Locale[] = ['en', 'fr', 'ar'];
export const getLocale = (value?: string): Locale => value === 'fr' || value === 'ar' ? value : 'en';
export const translator = (locale: Locale) => (text: string): string => {
  const key = text.trim().replace(/\s+/g, ' ');
  if (locale === 'en') return key;
  return (messages as Record<string, {fr: string; ar: string}>)[key]?.[locale] || key;
};
export const localizedPath = (locale: Locale, path = '/') => {
  const clean = path.replace(/^\/(fr|ar)(?=\/|$)/, '') || '/';
  return locale === 'en' ? clean : `/${locale}${clean === '/' ? '/' : clean}`;
};
