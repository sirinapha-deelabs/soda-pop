'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function Promotions() {
  const { t } = useLanguage()

  return (
    <section id="promotions" aria-labelledby="promotions-heading" className="py-20 bg-white">
      <div className="container-custom">
        <ScrollReveal>
          <h2 id="promotions-heading" className="section-title text-center mb-10">
            {t({ en: 'Special Offers', th: 'โปรโมชั่นพิเศษ' })}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Promo 1 */}
          <ScrollReveal delay={0}>
            <div className="relative overflow-hidden rounded-3xl p-8 text-white bg-gradient-to-br from-brand-orange via-orange-400 to-yellow-400 shadow-xl">
              <div aria-hidden="true" className="absolute -right-8 -top-8 text-9xl opacity-30 select-none">🍉</div>
              <div aria-hidden="true" className="absolute -right-4 bottom-4 text-6xl opacity-20 select-none">🍋</div>
              <span className="inline-block bg-white/20 text-white font-bold text-xs px-3 py-1 rounded-full mb-4">
                {t({ en: 'LIMITED TIME', th: 'เวลาจำกัด' })}
              </span>
              <h3 className="text-2xl font-bold mb-2">
                {t({ en: 'Buy 6, Get 1 Free!', th: 'ซื้อ 6 แถม 1!' })}
              </h3>
              <p className="text-white/90 text-sm mb-6 leading-relaxed">
                {t({
                  en: 'Order any 6-pack bundle and we\'ll add a bonus can of your choice absolutely free. Mix any flavours!',
                  th: 'สั่งแพ็ค 6 กระป๋องใดก็ได้และเราจะเพิ่มกระป๋องสุดท้ายที่คุณเลือกฟรีทั้งหมด ผสมรสชาติใดก็ได้!',
                })}
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 bg-white text-brand-orange font-bold px-6 py-3 rounded-full hover:shadow-lg transition-shadow min-h-[44px]">
                <span aria-hidden="true">🛒</span>
                {t({ en: 'Claim Offer', th: 'รับข้อเสนอ' })}
              </a>
            </div>
          </ScrollReveal>

          {/* Promo 2 */}
          <ScrollReveal delay={100}>
            <div className="relative overflow-hidden rounded-3xl p-8 text-white bg-gradient-to-br from-indigo-600 via-purple-500 to-pink-500 shadow-xl">
              <div aria-hidden="true" className="absolute -right-8 -top-8 text-9xl opacity-30 select-none">🫐</div>
              <div aria-hidden="true" className="absolute -right-4 bottom-4 text-6xl opacity-20 select-none">🍓</div>
              <span className="inline-block bg-white/20 text-white font-bold text-xs px-3 py-1 rounded-full mb-4">
                {t({ en: 'WHOLESALE', th: 'ขายส่ง' })}
              </span>
              <h3 className="text-2xl font-bold mb-2">
                {t({ en: '20% Off for Cafés & Restaurants', th: 'ลด 20% สำหรับร้านกาแฟและร้านอาหาร' })}
              </h3>
              <p className="text-white/90 text-sm mb-6 leading-relaxed">
                {t({
                  en: 'Running a food business? Join our wholesale programme and enjoy 20% off on all orders of 24+ cans. Invoice and receipt provided.',
                  th: 'มีธุรกิจอาหาร? เข้าร่วมโปรแกรมขายส่งของเราและรับส่วนลด 20% สำหรับคำสั่งซื้อ 24+ กระป๋อง พร้อมใบแจ้งหนี้และใบเสร็จ',
                })}
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 bg-white text-indigo-600 font-bold px-6 py-3 rounded-full hover:shadow-lg transition-shadow min-h-[44px]">
                <span aria-hidden="true">📋</span>
                {t({ en: 'Apply Now', th: 'สมัครเลย' })}
              </a>
            </div>
          </ScrollReveal>

          {/* Promo 3 — full width */}
          <ScrollReveal delay={200} className="md:col-span-2">
            <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-brand-green/10 to-lime-100 border-2 border-brand-green/30">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="text-6xl flex-shrink-0" aria-hidden="true">📦</div>
                <div className="flex-1">
                  <span className="inline-block bg-brand-green/20 text-brand-green font-bold text-xs px-3 py-1 rounded-full mb-2">
                    {t({ en: 'FREE DELIVERY', th: 'จัดส่งฟรี' })}
                  </span>
                  <h3 className="text-xl font-bold text-brand-dark mb-1">
                    {t({ en: 'Free Delivery on All Orders ฿240+', th: 'จัดส่งฟรีสำหรับคำสั่งซื้อทุกรายการ ฿240+' })}
                  </h3>
                  <p className="text-slate-600 text-sm">
                    {t({
                      en: 'Order 6 cans or more and your delivery is completely free anywhere in Thailand. No coupon needed.',
                      th: 'สั่ง 6 กระป๋องขึ้นไปและจัดส่งของคุณฟรีทั่วประเทศไทย ไม่ต้องใช้คูปอง',
                    })}
                  </p>
                </div>
                <a href="#pricing" className="flex-shrink-0 btn-primary bg-brand-green hover:bg-green-600 min-h-[44px]">
                  {t({ en: 'See Pricing', th: 'ดูราคา' })}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
