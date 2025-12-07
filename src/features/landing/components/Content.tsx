"use client"
import React from 'react'
import clsx from 'clsx'
import LiteYouTubeEmbed from 'react-lite-youtube-embed'
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css'
import { useTranslations } from 'next-intl'

export interface ContentProps {
  variant?: 'left' | 'right'
}

const Content: React.FC<ContentProps> = ({ variant = 'left' }) => {
  const isLeft = variant === 'left'
  const t = useTranslations('content')

  return (
    <section className="mx-auto flex w-full max-w-[1366px] items-center justify-between gap-10 bg-white px-10 py-16">
      <div className={clsx('flex w-[520px] flex-col gap-8', { 'order-2': !isLeft })}>
        <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900">
          {t('title')}
        </h2>
        <p className="text-lg leading-relaxed text-gray-700">{t('firstParagraph')}</p>
        <p className="text-lg leading-relaxed text-gray-700">{t('secondParagraph')}</p>
      </div>

      <div className={clsx('relative h-[396px] w-[643px] overflow-hidden rounded-lg shadow-xl', { 'order-1': !isLeft })}>
        <LiteYouTubeEmbed
          id="dQw4w9WgXcQ"         
          title="Preview video"
          poster="hqdefault"
          webp
        />
      </div>
    </section>
  )
}

export default Content
