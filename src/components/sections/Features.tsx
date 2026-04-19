'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Image from 'next/image'

const USP_ITEMS = [
  {
    icon: '🌿',
    title: { en: '100% Natural Ingredients', th: 'ส่วนผสมธรรมชาติ 100%' },
    desc: {
      en: 'Every drop is made from real fruit essences and natural mineral water — no artificial flavours, no synthetic colours, no compromise.',
      th: 'ทุกหยดทำจากน้ำหอมผลไม้แท้และน้ำแร่ธรรมชาติ ไม่มีรสชาติสังเคราะห์ ไม่มีสีสังเคราะห์ ไม่มีการประนีประนอม',
    },
  },
  {
    icon: '🫧',
    title: { en: 'Perfect Carbonation', th: 'ฟองคาร์บอนสมบูรณ์แบบ' },
    desc: {
      en: 'We calibrate the carbonation level on every batch to deliver that satisfying fizz that tingles your tongue without overwhelming it.',
      th: 'เราปรับระดับการอัดก๊าซในทุกชุดผลิตเพื่อให้ได้ความฟู่ฟ่าที่น่าพอใจซึ่งสัมผัสลิ้นของคุณโดยไม่ล้นเกิน',
    },
  },
  {
    icon: '📦',
    title: { en: 'Eco-Friendly Packaging', th: 'บรรจุภัณฑ์รักษ์โลก' },
    desc: {
      en: 'Our cans are made from 70% recycled aluminium and are 100% recyclable. Enjoy guilt-free refreshment that cares for the planet.',
      th: 'กระป๋องของเราทำจากอลูมิเนียมรีไซเคิล 70% และรีไซเคิลได้ 100% สนุกกับความสดชื่นอย่างไม่รู้สึกผิดที่ดูแลโลก',
    },
  },
  {
    icon: '🏭',
    title: { en: 'Made in Thailand', th: 'ผลิตในประเทศไทย' },
    desc: {
      en: 'Proudly manufactured in our Thai facility, supporting local communities and using locally sourced fruit ingredients wherever possible.',
      th: 'ผลิตในโรงงานไทยของเราอย่างภาคภูมิใจ สนับสนุนชุมชนท้องถิ่นและใช้ส่วนผสมผลไม้จากท้องถิ่นให้มากที่สุด',
    },
  },
]

const COMPARISON_ROWS = [
  { feature: { en: 'Sugar', th: 'น้ำตาล' }, sodapop: '0g', regular: '39g', sports: '21g' },
  { feature: { en: 'Calories', th: 'แคลอรี่' }, sodapop: '0 kcal', regular: '150 kcal', sports: '80 kcal' },
  { feature: { en: 'Artificial colours', th: 'สีสังเคราะห์' }, sodapop: '✅ None', regular: '❌ Yes', sports: '❌ Yes' },
  { feature: { en: 'Natural fruit flavour', th: 'รสชาติผลไม้ธรรมชาติ' }, sodapop: '✅ Yes', regular: '❌ No', sports: '⚠️ Partial' },
  { feature: { en: 'Recycled packaging', th: 'บรรจุภัณฑ์รีไซเคิล' }, sodapop: '✅ 70%', regular: '❌ No', sports: '❌ No' },
]

export default function Features() {
  const { t } = useLanguage()

  return (
    <section id="features" aria-labelledby="features-heading" className="py-20 bg-brand-gray">
      <div className="container-custom">

        {/* USP grid */}
        <ScrollReveal>
          <div className="text-center mb-14">
            <h2 id="features-heading" className="section-title">
              {t({ en: 'Why Choose SodaPop?', th: 'ทำไมต้องเลือก SodaPop?' })}
            </h2>
            <p className="section-subtitle mx-auto">
              {t({
                en: 'We obsess over quality so you can simply enjoy every sip.',
                th: 'เราใส่ใจคุณภาพเพื่อให้คุณเพลิดเพลินกับทุกจิบ',
              })}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-20">
          {USP_ITEMS.map((item, i) => (
            <ScrollReveal key={item.title.en} delay={i * 80}>
              <div className="bg-white rounded-2xl p-6 flex gap-4 shadow-sm hover:shadow-md transition-shadow duration-300 border border-slate-100">
                <span className="text-4xl flex-shrink-0" aria-hidden="true">{item.icon}</span>
                <div>
                  <h3 className="font-bold text-brand-dark mb-2">{t(item.title)}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{t(item.desc)}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Comparison table */}
        <ScrollReveal>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="font-bold text-xl text-brand-dark">
                {t({ en: 'SodaPop vs. the Competition', th: 'SodaPop เทียบกับคู่แข่ง' })}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm" role="table" aria-label={t({ en: 'Product comparison table', th: 'ตารางเปรียบเทียบสินค้า' })}>
                <thead>
                  <tr className="bg-brand-gray">
                    <th scope="col" className="text-left p-4 font-semibold text-brand-dark">{t({ en: 'Feature', th: 'คุณสมบัติ' })}</th>
                    <th scope="col" className="p-4 font-semibold text-brand-orange text-center">SodaPop 🫧</th>
                    <th scope="col" className="p-4 font-semibold text-slate-500 text-center">{t({ en: 'Regular Soda', th: 'โซดาทั่วไป' })}</th>
                    <th scope="col" className="p-4 font-semibold text-slate-500 text-center">{t({ en: 'Sports Drink', th: 'เครื่องดื่มกีฬา' })}</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, i) => (
                    <tr key={row.feature.en} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                      <td className="p-4 font-medium text-brand-dark">{t(row.feature)}</td>
                      <td className="p-4 text-center font-semibold text-brand-green">{row.sodapop}</td>
                      <td className="p-4 text-center text-slate-500">{row.regular}</td>
                      <td className="p-4 text-center text-slate-500">{row.sports}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        {/* Gallery strip — brand assets */}
        <div className="mt-16">
          <ScrollReveal>
            <h3 className="text-center font-bold text-xl text-brand-dark mb-8">
              {t({ en: 'Real Refreshment, Real Flavour', th: 'ความสดชื่นจริง รสชาติจริง' })}
            </h3>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              '/images/Business Suite_creation_2364619270726901.jpeg',
              '/images/Business Suite_creation_2364794924030986.jpeg',
              '/images/Business Suite_creation_1998462837706119.jpeg',
              '/images/Business Suite_creation_1507717917600431.jpeg',
            ].map((src, i) => (
              <ScrollReveal key={src} delay={i * 60}>
                <div className="relative h-48 rounded-xl overflow-hidden shadow-md group">
                  <Image
                    src={src}
                    alt={`SodaPop product showcase image ${i + 1} — vibrant fruit soda water`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    loading="lazy"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
