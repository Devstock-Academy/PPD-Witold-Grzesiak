import { redirect } from 'next/navigation';

interface Props { params: { locale: string } }

export default function LocaleIndex({ params: { locale } }: Props) {

  redirect(`/${locale}/landing`);
}
