"use client"
import React from 'react'
import Link from 'next/link'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'

const TrustedBox: React.FC = () => {
  const t = useTranslations('trusted')

  return (
    <div
      className={clsx(
        'w-3/4 bg-white border border-gray-200 shadow-md rounded-lg flex flex-col p-8',
        'items-start'
      )}
    >
      {/* Heading + Text */}
      <div className="flex flex-col gap-2 w-full">
        <h3 className="text-2xl leading-10 font-light text-gray-900">
          {t('title')}
        </h3>

        <p className="text-base leading-7 text-gray-500 font-light">
          {t('desc')}
        </p>
      </div>

      {/* Link */}
      <div className="flex items-center gap-1 mt-4">
        <Link href="#" className="text-base font-medium text-blue-600 hover:underline">
          {t('cta')}
        </Link>

        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-blue-600">
          <path
            d="M7 5L12 10L7 15"
            stroke="#1C64F2"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  )
}

export { TrustedBox }
