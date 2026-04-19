'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { PRICING_PLANS } from '@/data/content'

export default function Pricing() {
  const { t } = useLanguage()

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="py-20 bg-brand-gray">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-orange/10 text-brand-orange font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
              {t({ en: 'Simple Pricing', th: 'ราคาโปร่งใส' })}
            </span>
            <h2 id="pricing-heading" className="section-title">
              {t({ en: 'Pick Your Plan', th: 'เลือกแผนของคุณ' })}
            </h2>
            <p className="section-subtitle mx-auto">
              {t({
                en: 'No subscriptions. No hidden fees. Just great soda water at transparent prices.',
                th: 'ไม่มีการสมัครสมาชิก ไม่มีค่าธรรมเนียมซ่อนเร้น เพียงแค่โซดาน้ำที่ยอดเยี่ยมในราคาโปร่งใส',
              })}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan, i) => (
            <ScrollReveal key={plan.id} delay={i * 100}>
              <div
                className={`
                  relative flex flex-col rounded-3xl p-8 h-full
                  transition-all duration-300 hover:-translate-y-1
                  ${plan.highlighted
                    ? 'bg-brand-dark text-white shadow-2xl ring-2 ring-brand-orange'
                    : 'bg-white text-brand-dark shadow-md hover:shadow-xl border border-slate-100'
                  }
                `}
              >
                {/* Popular badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-brand-orange text-white font-bold text-xs px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                      {t(plan.badge)}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className={`font-bold text-xl mb-1 ${plan.highlighted ? 'text-white' : 'text-brand-dark'}`}>
                    {t(plan.name)}
                  </h3>
                  <p className={`text-sm ${plan.highlighted ? 'text-slate-400' : 'text-slate-500'}`}>
                    {t(plan.description)}
                  </p>
                </div>

                <div className="mb-8">
                  <div className="flex items-end gap-2">
                    <span className={`text-5xl font-bold ${plan.highlighted ? 'text-brand-orange' : 'text-brand-dark'}`}>
                      ฿{plan.price}
                    </span>
                    <span className={`text-sm pb-2 ${plan.highlighted ? 'text-slate-400' : 'text-slate-500'}`}>
                      {t(plan.unit)}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1" aria-label={`${t(plan.name)} features`}>
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className="flex items-start gap-3 text-sm">
                      <span
                        className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs mt-0.5 ${
                          plan.highlighted ? 'bg-brand-orange text-white' : 'bg-brand-green/20 text-brand-green'
                        }`}
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span className={plan.highlighted ? 'text-slate-300' : 'text-slate-600'}>
                        {t(feature)}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`
                    flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm
                    transition-all duration-200 hover:shadow-md active:scale-95 min-h-[44px]
                    ${plan.highlighted
                      ? 'bg-brand-orange text-white hover:bg-brand-orange-dark'
                      : 'border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white'
                    }
                  `}
                >
                  {t({ en: 'Order Now', th: 'สั่งเลย' })}
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
