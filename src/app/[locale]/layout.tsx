import {NextIntlClientProvider} from 'next-intl';
import {notFound} from 'next/navigation';
import '@/app/globals.css';
import SignOutLayout from '@/features/signOutLayout/layout';

export const metadata = {
  title: 'Codebusters'
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  let messages;
  try {
    messages = (await import(`../../../messages/${locale}.json`)).default;
  } catch {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SignOutLayout>{children}</SignOutLayout>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
