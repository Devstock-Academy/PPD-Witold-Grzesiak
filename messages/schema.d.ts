import 'next-intl';

type MessagesPl = typeof import('./pl.json');
type MessagesEn = typeof import('./en.json');

declare module 'next-intl' {
  interface IntlMessages extends MessagesPl, MessagesEn {}
}
