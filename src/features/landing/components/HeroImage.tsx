"use client"

import React, { FC } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import clsx from 'clsx'

const HeroImage: FC = () => {
  const t = useTranslations('hero')

  return (
    <section
      data-testid="hero-image"
      className={clsx(
        'relative w-full h-[480px] flex flex-col items-center justify-center text-white bg-cover bg-center mt-20',
        'bg-[url(/images/hero.webp)]'
      )}
    >
      <div className="absolute inset-0 bg-[rgba(27,33,36,0.9)]" />

      <div className="relative z-10 flex flex-col items-center gap-4">
        <h1 className="text-6xl font-extrabold leading-tight tracking-tight text-center">
          {t('title')}
        </h1>

        <div className="flex flex-col items-center gap-3">
          <span className="text-lg font-light">{t('by')}</span>

          <Image
            src="/logo.svg"
            alt={t('logoAlt')}
            width={180}
            height={48}
            className="object-contain"
          />

          <p className="text-xl font-light text-center max-w-3xl leading-snug">
            {t('description')}
          </p>
        </div>

        <div className="flex gap-8 mt-4">
          <button className="btn-red">
            {t('start')}
          </button>

          <button className="btn-white">
            {t('learnmore')}
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroImage
