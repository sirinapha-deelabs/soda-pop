'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function CookieBanner() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('sodapop-cookie-consent')
    if (!consent) setVisible(true)
  }, [])

  function accept() {
    localStorage.setItem('sodapop-cookie-consent', 'accepted')
    setVisible(false)
  }

  function decline() {
    localStorage.setItem('sodapop-cookie-consent', 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t({ en: 'Cookie consent', th: 'ความยินยอมคุกกี้' })}
      className="
        fixed bottom-0 left-0 right-0 z-50
        bg-brand-dark text-white p-4 shadow-2xl
        border-t-2 border-brand-orange
      "
    >
      <div className="container-custom flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="text-sm leading-relaxed">
            <span className="font-semibold mr-1">🍪</span>
            {t({
              en: 'We use cookies to improve your experience and for analytics. By continuing, you consent to our use of cookies in accordance with our Privacy Policy (PDPA / GDPR compliant).',
              th: 'เราใช้คุกกี้เพื่อปรับปรุงประสบการณ์ของคุณและสำหรับการวิเคราะห์ การดำเนินการต่อถือว่าคุณยินยอมต่อการใช้คุกกี้ของเราตามนโยบายความเป็นส่วนตัว (สอดคล้องกับ PDPA / GDPR)',
            })}
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={decline}
            className="
              px-4 py-2 rounded-full text-sm font-semibold
              border border-white/30 text-white/80
              hover:border-white hover:text-white transition-colors
              min-h-[44px]
            "
          >
            {t({ en: 'Decline', th: 'ปฏิเสธ' })}
          </button>
          <button
            onClick={accept}
            className="
              px-4 py-2 rounded-full text-sm font-semibold
              bg-brand-orange text-white
              hover:bg-brand-orange-dark transition-colors
              min-h-[44px]
            "
          >
            {t({ en: 'Accept All', th: 'ยอมรับทั้งหมด' })}
          </button>
        </div>
      </div>
    </div>
  )
}
