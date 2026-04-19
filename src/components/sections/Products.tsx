'use client'

import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { FLAVORS } from '@/data/content'

export default function Products() {
  const { t } = useLanguage()

  return (
    <section id="products" aria-labelledby="products-heading" className="py-20 bg-white">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-orange/10 text-brand-orange font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
              {t({ en: 'Our Collection', th: 'คอลเลกชันของเรา' })}
            </span>
            <h2 id="products-heading" className="section-title">
              {t({ en: '6 Amazing Flavours', th: '6 รสชาติที่น่าทึ่ง' })}
            </h2>
            <p className="section-subtitle mx-auto">
              {t({
                en: 'Every flavour is zero sugar, naturally sourced, and perfectly carbonated. Pick your favourite or mix them all.',
                th: 'ทุกรสชาติไม่มีน้ำตาล จากธรรมชาติ และอัดก๊าซสมบูรณ์แบบ เลือกรสชาติที่คุณชอบหรือผสมทั้งหมด',
              })}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FLAVORS.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 80}>
              <article
                className="group rounded-2xl overflow-hidden shadow-md hover:shadow-2xl card-hover border border-slate-100"
                style={{ backgroundColor: product.bgColor }}
                aria-label={t(product.name)}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={`${t(product.name)} — ${t(product.flavor)} flavoured soda water by SodaPop`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading={i < 3 ? 'eager' : 'lazy'}
                  />
                  {/* Badge */}
                  {product.badge && (
                    <span
                      className="absolute top-3 right-3 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full shadow"
                      aria-label={t(product.badge)}
                    >
                      {t(product.badge)}
                    </span>
                  )}
                  {/* Emoji overlay */}
                  <div
                    className="absolute bottom-3 left-3 w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg"
                    style={{ backgroundColor: product.color + '30', border: `2px solid ${product.color}50` }}
                    aria-hidden="true"
                  >
                    {product.emoji}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-lg text-brand-dark">{t(product.name)}</h3>
                      <p className="text-sm font-medium" style={{ color: product.color }}>
                        {t(product.flavor)} {t({ en: 'flavour', th: 'รสชาติ' })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-brand-dark">฿{product.price}</p>
                      <p className="text-xs text-slate-500">{t({ en: 'per can', th: 'ต่อกระป๋อง' })}</p>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-5">
                    {t(product.description)}
                  </p>

                  <a
                    href="#contact"
                    className="
                      flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm
                      transition-all duration-200 hover:shadow-md active:scale-95 min-h-[44px]
                    "
                    style={{
                      backgroundColor: product.color,
                      color: product.color === '#fde68a' ? '#0f172a' : '#ffffff',
                    }}
                    aria-label={`${t({ en: 'Order', th: 'สั่ง' })} ${t(product.name)}`}
                  >
                    <span aria-hidden="true">🛒</span>
                    {t({ en: 'Order Now', th: 'สั่งเลย' })}
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
