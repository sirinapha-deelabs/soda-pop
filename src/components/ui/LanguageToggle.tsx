'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage()

  return (
    <div
      role="group"
      aria-label="Language selection / เลือกภาษา"
      className="flex items-center gap-1 bg-brand-gray rounded-full p-1"
    >
      <button
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        aria-label="Switch to English"
        className={`
          px-3 py-1 rounded-full text-sm font-semibold transition-all duration-200
          min-h-[32px] min-w-[40px]
          ${lang === 'en'
            ? 'bg-brand-orange text-white shadow-sm'
            : 'text-slate-500 hover:text-brand-dark'
          }
        `}
      >
        EN
      </button>
      <button
        onClick={() => setLang('th')}
        aria-pressed={lang === 'th'}
        aria-label="เปลี่ยนเป็นภาษาไทย"
        className={`
          px-3 py-1 rounded-full text-sm font-semibold transition-all duration-200
          min-h-[32px] font-thai
          ${lang === 'th'
            ? 'bg-brand-orange text-white shadow-sm'
            : 'text-slate-500 hover:text-brand-dark'
          }
        `}
      >
        ไทย
      </button>
    </div>
  )
}
