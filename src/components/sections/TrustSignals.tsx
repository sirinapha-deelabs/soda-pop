'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import ScrollReveal from '@/components/ui/ScrollReveal'

const TRUST_ITEMS = [
  { icon: '🚀', en: 'Fast Delivery', sub: { en: '1–2 days Bangkok', th: '1–2 วัน กรุงเทพฯ' }, th: 'จัดส่งเร็ว' },
  { icon: '🌿', en: '100% Natural', sub: { en: 'No artificial colours', th: 'ไม่มีสีสังเคราะห์' }, th: 'ธรรมชาติ 100%' },
  { icon: '🚫', en: 'Zero Sugar', sub: { en: 'Stevia sweetened', th: 'หวานด้วยสตีเวีย' }, th: 'ไม่มีน้ำตาล' },
  { icon: '🔒', en: 'Secure Payment', sub: { en: 'PromptPay & bank transfer', th: 'พร้อมเพย์และโอนเงิน' }, th: 'ชำระเงินปลอดภัย' },
  { icon: '♻️', en: 'Eco Packaging', sub: { en: '100% recyclable', th: 'รีไซเคิลได้ 100%' }, th: 'บรรจุภัณฑ์รักษ์โลก' },
  { icon: '⭐', en: '5,000+ Reviews', sub: { en: '4.9/5 avg rating', th: 'คะแนนเฉลี่ย 4.9/5' }, th: 'รีวิวกว่า 5,000 รายการ' },
]

export default function TrustSignals() {
  const { t } = useLanguage()

  return (
    <section aria-label={t({ en: 'Trust signals', th: 'สัญญาณความน่าเชื่อถือ' })} className="bg-brand-dark py-10">
      <div className="container-custom">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4">
          {TRUST_ITEMS.map((item, i) => (
            <ScrollReveal key={item.en} delay={i * 60}>
              <div className="flex flex-col items-center text-center gap-2 group">
                <span className="text-3xl group-hover:scale-110 transition-transform duration-200" aria-hidden="true">{item.icon}</span>
                <p className="text-white font-semibold text-sm">{t({ en: item.en, th: item.th })}</p>
                <p className="text-slate-400 text-xs">{t(item.sub)}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
