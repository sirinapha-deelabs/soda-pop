'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import ScrollReveal from '@/components/ui/ScrollReveal'

const CATEGORIES = [
  {
    emoji: '🍋',
    color: '#84cc16',
    bg: '#f7fee7',
    title: { en: 'Citrus Collection', th: 'คอลเลกชันซิตรัส' },
    desc: { en: 'Lime & Orange — bright, zesty & refreshing', th: 'มะนาว & ส้ม — สดใส เปรี้ยวอมหวาน สดชื่น' },
    flavours: ['Lime Burst', 'Orange Fizz'],
  },
  {
    emoji: '🍉',
    color: '#f43f5e',
    bg: '#fff1f2',
    title: { en: 'Tropical Collection', th: 'คอลเลกชันทรอปิคอล' },
    desc: { en: 'Watermelon & Strawberry — sweet summer vibes', th: 'แตงโม & สตรอว์เบอร์รี่ — ความหวานของฤดูร้อน' },
    flavours: ['Watermelon Wave', 'Strawberry Sparkle'],
  },
  {
    emoji: '🫐',
    color: '#6366f1',
    bg: '#eef2ff',
    title: { en: 'Berry Collection', th: 'คอลเลกชันเบอร์รี่' },
    desc: { en: 'Blueberry & Yogurt — rich, unique & bold', th: 'บลูเบอร์รี่ & โยเกิร์ต — เข้มข้น เฉพาะตัว โดดเด่น' },
    flavours: ['Blueberry Blast', 'Yogurt Splash'],
  },
]

export default function Categories() {
  const { t } = useLanguage()

  return (
    <section id="categories" aria-labelledby="categories-heading" className="py-20 bg-brand-gray">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 id="categories-heading" className="section-title">
              {t({ en: 'Shop by Category', th: 'เลือกซื้อตามหมวดหมู่' })}
            </h2>
            <p className="section-subtitle mx-auto">
              {t({
                en: 'Find your perfect match — citrusy, tropical, or berry-bold.',
                th: 'ค้นหาตัวเลือกที่สมบูรณ์แบบของคุณ — ซิตรัส ทรอปิคอล หรือเบอร์รี่',
              })}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <ScrollReveal key={cat.title.en} delay={i * 100}>
              <a
                href="#products"
                className="group block rounded-2xl p-8 text-center card-hover cursor-pointer focus-visible:outline-brand-orange"
                style={{ backgroundColor: cat.bg, border: `2px solid ${cat.color}20` }}
                aria-label={`${t(cat.title)} — ${t(cat.desc)}`}
              >
                <span
                  className="text-5xl block mb-4 group-hover:scale-125 transition-transform duration-300"
                  aria-hidden="true"
                >
                  {cat.emoji}
                </span>
                <h3 className="font-bold text-xl text-brand-dark mb-2">{t(cat.title)}</h3>
                <p className="text-slate-500 text-sm mb-4">{t(cat.desc)}</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {cat.flavours.map((f) => (
                    <span
                      key={f}
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{ backgroundColor: cat.color + '20', color: cat.color }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <p
                  className="mt-4 text-sm font-semibold"
                  style={{ color: cat.color }}
                >
                  {t({ en: 'Explore →', th: 'สำรวจ →' })}
                </p>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
