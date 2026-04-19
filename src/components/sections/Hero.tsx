'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import BottleAnimation from '@/components/ui/BottleAnimation'

export default function Hero() {
  const { t } = useLanguage()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    // Tiny delay so the CSS animation classes are applied after mount
    const id = requestAnimationFrame(() => setLoaded(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section
      aria-label={t({ en: 'Hero — SodaPop sparkling soda water', th: 'ฮีโร่ — โซดาป็อปน้ำโซดาสปาร์กลิ้ง' })}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-orange-50 via-white to-pink-50 pt-16 lg:pt-20"
    >
      {/* Decorative background bubbles */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="bubble"
            style={{
              width: `${8 + (i % 5) * 6}px`,
              height: `${8 + (i % 5) * 6}px`,
              left: `${10 + (i * 7.5) % 80}%`,
              bottom: `${(i * 12) % 60}%`,
              '--duration': `${2 + (i % 4) * 0.8}s`,
              '--delay': `${(i % 5) * 0.4}s`,
              background: `hsla(${(i * 40) % 360}, 80%, 70%, 0.25)`,
            } as React.CSSProperties}
          />
        ))}
        {/* Blobs */}
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-pink-200/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-lime-200/20 blur-3xl" />
      </div>

      <div className="container-custom w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">

          {/* Text side */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Offer badge */}
            <div
              className={`
                inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange
                font-semibold text-sm px-4 py-2 rounded-full mb-6 border border-brand-orange/20
                ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
                transition-all duration-500
              `}
            >
              <span aria-hidden="true">🎉</span>
              {t({ en: 'Free delivery on orders over ฿240', th: 'จัดส่งฟรีเมื่อสั่งซื้อเกิน ฿240' })}
            </div>

            <h1
              className={`
                text-fluid-4xl font-bold text-brand-dark leading-tight text-balance mb-6
                ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
                transition-all duration-500 delay-[50ms]
              `}
            >
              {t({ en: 'en', th: 'th' }) === 'en' ? (
                <>Taste the <span className="gradient-text">Burst</span><br />of Nature</>
              ) : (
                <>สัมผัสความ <span className="gradient-text">สดชื่น</span><br />ของธรรมชาติ</>
              )}
            </h1>

            <p
              className={`
                text-fluid-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed
                ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
                transition-all duration-500 delay-[100ms]
              `}
            >
              {t({
                en: '6 vibrant fruit flavours. Zero sugar. 100% natural. Perfectly carbonated soda water made for every moment.',
                th: '6 รสชาติผลไม้สดชื่น ไม่มีน้ำตาล ธรรมชาติ 100% น้ำโซดาอัดก๊าซที่สมบูรณ์แบบสำหรับทุกช่วงเวลา',
              })}
            </p>

            {/* Flavour pills */}
            <div
              className={`
                flex flex-wrap gap-2 justify-center lg:justify-start mb-8
                ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
                transition-all duration-500 delay-[150ms]
              `}
              aria-label={t({ en: 'Available flavours', th: 'รสชาติที่มี' })}
            >
              {[
                { emoji: '🍋', en: 'Lime', th: 'มะนาว', color: '#84cc16' },
                { emoji: '🍊', en: 'Orange', th: 'ส้ม', color: '#f97316' },
                { emoji: '🍉', en: 'Watermelon', th: 'แตงโม', color: '#f43f5e' },
                { emoji: '🥛', en: 'Yogurt', th: 'โยเกิร์ต', color: '#fde68a' },
                { emoji: '🫐', en: 'Blueberry', th: 'บลูเบอร์รี่', color: '#6366f1' },
                { emoji: '🍓', en: 'Strawberry', th: 'สตรอว์เบอร์รี่', color: '#ec4899' },
              ].map((f) => (
                <span
                  key={f.en}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border"
                  style={{ borderColor: f.color + '40', backgroundColor: f.color + '15', color: f.color === '#fde68a' ? '#92400e' : f.color }}
                >
                  <span aria-hidden="true">{f.emoji}</span>
                  {t({ en: f.en, th: f.th })}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div
              className={`
                flex flex-col sm:flex-row gap-4 justify-center lg:justify-start
                ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
                transition-all duration-500 delay-[200ms]
              `}
            >
              <a href="#products" className="btn-primary text-base px-8 py-4 shadow-lg shadow-brand-orange/30 hover:shadow-brand-orange/50">
                <span aria-hidden="true">🛒</span>
                {t({ en: 'Shop Now', th: 'ซื้อเลย' })}
              </a>
              <a href="#best-sellers" className="btn-outline text-base px-8 py-4">
                {t({ en: 'See Best Sellers', th: 'ดูสินค้าขายดี' })}
              </a>
            </div>

            {/* Trust icons */}
            <div
              className={`
                flex flex-wrap gap-4 mt-8 justify-center lg:justify-start text-sm text-slate-500
                ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
                transition-all duration-500 delay-[250ms]
              `}
            >
              {[
                { icon: '🚀', en: 'Fast Delivery', th: 'จัดส่งเร็ว' },
                { icon: '🌿', en: '100% Natural', th: 'ธรรมชาติ 100%' },
                { icon: '🚫', en: 'Zero Sugar', th: 'ไม่มีน้ำตาล' },
                { icon: '❤️', en: '5,000+ Happy Customers', th: 'ลูกค้ามากกว่า 5,000 คน' },
              ].map((item) => (
                <div key={item.en} className="flex items-center gap-1.5">
                  <span aria-hidden="true">{item.icon}</span>
                  <span>{t({ en: item.en, th: item.th })}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Animation side */}
          <div
            className={`
              order-1 lg:order-2 flex items-center justify-center
              ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}
              transition-all duration-700 delay-[100ms]
            `}
          >
            <BottleAnimation />
          </div>
        </div>
      </div>
    </section>
  )
}
