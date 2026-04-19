'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { FAQS } from '@/data/content'

function FAQItem({ question, answer, isOpen, onToggle, index }: {
  question: { en: string; th: string }
  answer: { en: string; th: string }
  isOpen: boolean
  onToggle: () => void
  index: number
}) {
  const { t } = useLanguage()
  const id = `faq-${index}`

  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <h3>
        <button
          id={`${id}-trigger`}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="
            w-full flex items-center justify-between gap-4 p-5
            text-left font-semibold text-brand-dark
            hover:bg-brand-gray/50 transition-colors duration-200
            min-h-[56px] focus-visible:outline-brand-orange
          "
        >
          <span>{t(question)}</span>
          <span
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 border-brand-orange flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          >
            <svg className="w-3 h-3 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        className={`
          overflow-hidden transition-all duration-300 ease-in-out
          ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <p className="px-5 pb-5 text-slate-600 text-sm leading-relaxed">
          {t(answer)}
        </p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const { t } = useLanguage()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question.en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer.en,
      },
    })),
  }

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-20 bg-brand-gray">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h2 id="faq-heading" className="section-title">
              {t({ en: 'Frequently Asked Questions', th: 'คำถามที่พบบ่อย' })}
            </h2>
            <p className="section-subtitle mx-auto">
              {t({
                en: 'Everything you need to know about SodaPop. Can\'t find the answer? Contact us directly.',
                th: 'ทุกสิ่งที่คุณต้องการรู้เกี่ยวกับ SodaPop หาคำตอบไม่พบ? ติดต่อเราโดยตรง',
              })}
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((faq, i) => (
            <ScrollReveal key={faq.id} delay={i * 60}>
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                index={i}
              />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mt-10">
            <p className="text-slate-500 mb-4">
              {t({ en: 'Still have questions?', th: 'ยังมีคำถามอยู่?' })}
            </p>
            <a href="#contact" className="btn-primary">
              {t({ en: 'Contact Us', th: 'ติดต่อเรา' })}
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
