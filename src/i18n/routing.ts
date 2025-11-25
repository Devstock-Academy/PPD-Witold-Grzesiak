import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['pl', 'en'],
  defaultLocale: 'pl',
  pathnames: {
    '/': '/',
    '/landing': {
      en: '/landing',
      pl: '/landing'
    },
    '/login': {
      en: '/login',
      pl: '/login'
    },
    '/register': {
      en: '/register',
      pl: '/register'
    }
  }
});
