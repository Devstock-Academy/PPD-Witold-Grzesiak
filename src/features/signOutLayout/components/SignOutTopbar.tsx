'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

const SignOutTopbar = () => {
  const t = useTranslations('topbar')
  return (
    <div
      className='absolute left-0 top-[40px] flex h-[80px] w-full items-center justify-between bg-[#222426] px-10 shadow-md'>
      {/* LOGO */}
      <Link href='/pl/landing' className='flex items-center gap-2'>
        <Image
          src='/logoNavbar.svg'
          alt='Devstock logo'
          width={120}
          height={44}
          className='object-contain'
        />
      </Link>

      {/* RIGHT SIDE */}
      <div className='flex items-center gap-8 text-[16px] font-medium text-white'>
        <Link href='#' className='transition hover:opacity-80'>
          Devstock.pl
        </Link>

        <div className='h-[24px] w-[2px] bg-white opacity-50' />

        <Link href='#' className='transition hover:opacity-80'>
          {t('login')}
        </Link>

        {/* BUTTON */}
        <button
          className='h-[40px] rounded-lg bg-[#0074F0] px-5 font-medium text-white transition hover:opacity-90'>
          {t('signup')}
        </button>
      </div>
    </div>
  )
}

export default SignOutTopbar
