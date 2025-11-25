// src/i18n/request.ts
import {cookies} from 'next/headers';
import {getRequestConfig} from 'next-intl/server';

export default getRequestConfig(async () => {
  const cookieStore = cookies();
  const cookieLocale = cookieStore.get('locale')?.value;

  const allowed = ['pl', 'en'];
  const fallback = 'en';

  const locale = allowed.includes(cookieLocale ?? '')
    ? cookieLocale!
    : fallback;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});
