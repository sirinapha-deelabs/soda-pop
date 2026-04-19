'use client'

import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { FLAVORS } from '@/data/content'

// Top 3 best sellers by ID
const BEST_SELLER_IDS = ['lime', 'watermelon', 'blueberry']

export default function BestSellers() {
  const { t } = useLanguage()
  const bestSellers = FLAVORS.filter((p) => BEST_SELLER_IDS.includes(p.id))

  return (
    <section id="best-sellers" aria-labelledby="bestsellers-heading" className="py-20 bg-white">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-green/10 text-brand-green font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
              🏆 {t({ en: 'Customer Favourites', th: 'รายการโปรดของลูกค้า' })}
            </span>
            <h2 id="bestsellers-heading" className="section-title">
              {t({ en: 'Best Sellers', th: 'สินค้าขายดี' })}
            </h2>
            <p className="section-subtitle mx-auto">
              {t({
                en: 'The flavours our customers can\'t stop ordering. Try the fan favourites first.',
                th: 'รสชาติที่ลูกค้าของเราสั่งซื้อไม่หยุด ลองรสชาติที่แฟนๆ ชื่นชอบก่อนเลย',
              })}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {bestSellers.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 100}>
              <article
                className="relative group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl card-hover"
                aria-label={`${t({ en: 'Best seller', th: 'สินค้าขายดี' })}: ${t(product.name)}`}
              >
                {/* Rank badge */}
                <div
                  className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg"
                  style={{ backgroundColor: product.color }}
                  aria-label={`Rank ${i + 1}`}
                >
                  #{i + 1}
                </div>

                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={`${t(product.name)} — SodaPop best seller ${i + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-xl">{t(product.name)}</h3>
                    <p className="text-white/80 text-sm">{t(product.flavor)} • ฿{product.price}/can</p>
                  </div>
                </div>

                {/* Bottom */}
                <div className="p-5" style={{ backgroundColor: product.bgColor }}>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {t(product.description)}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, s) => (
                        <span key={s} className="star-filled text-base" aria-hidden="true">★</span>
                      ))}
                    </div>
                    <a
                      href="#contact"
                      className="btn-primary text-sm px-5 py-2.5"
                      aria-label={`${t({ en: 'Order', th: 'สั่ง' })} ${t(product.name)}`}
                    >
                      {t({ en: 'Order', th: 'สั่งเลย' })}
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
