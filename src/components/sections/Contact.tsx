'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLanguage } from '@/contexts/LanguageContext'
import ScrollReveal from '@/components/ui/ScrollReveal'
import type { ContactFormData } from '@/types'

const schema = z.object({
  name: z.string().min(2, { message: 'min2' }).max(100),
  email: z.string().email({ message: 'email' }),
  phone: z
    .string()
    .regex(/^[0-9+\-\s()]{8,20}$/, { message: 'phone' })
    .optional()
    .or(z.literal('')),
  message: z.string().min(10, { message: 'min10' }).max(2000),
  consent: z.literal(true, { errorMap: () => ({ message: 'consent' }) }),
  honeypot: z.string().max(0).optional(),
})

type FormData = z.infer<typeof schema>

const ERROR_MESSAGES: Record<string, { en: string; th: string }> = {
  min2: { en: 'Name must be at least 2 characters', th: 'ชื่อต้องมีอย่างน้อย 2 ตัวอักษร' },
  email: { en: 'Please enter a valid email address', th: 'กรุณากรอกอีเมลที่ถูกต้อง' },
  phone: { en: 'Please enter a valid phone number', th: 'กรุณากรอกหมายเลขโทรศัพท์ที่ถูกต้อง' },
  min10: { en: 'Message must be at least 10 characters', th: 'ข้อความต้องมีอย่างน้อย 10 ตัวอักษร' },
  consent: { en: 'Please accept the privacy policy to continue', th: 'กรุณายอมรับนโยบายความเป็นส่วนตัวเพื่อดำเนินการต่อ' },
}

function FieldError({ message }: { message?: string }) {
  const { t } = useLanguage()
  if (!message) return null
  const msg = ERROR_MESSAGES[message] ?? { en: message, th: message }
  return (
    <p role="alert" className="text-red-500 text-xs mt-1">
      {t(msg)}
    </p>
  )
}

export default function Contact() {
  const { t } = useLanguage()
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [apiError, setApiError] = useState<{ en: string; th: string } | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  async function onSubmit(data: FormData) {
    setStatus('loading')
    setApiError(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (res.ok && json.success) {
        setStatus('success')
        reset()
      } else {
        setStatus('error')
        setApiError(json.error ?? { en: 'Unknown error', th: 'เกิดข้อผิดพลาด' })
      }
    } catch {
      setStatus('error')
      setApiError({
        en: 'Network error. Please try again or contact us via Line / WhatsApp.',
        th: 'เกิดข้อผิดพลาดเครือข่าย กรุณาลองใหม่หรือติดต่อเราผ่าน Line / WhatsApp',
      })
    }
  }

  const inputClass = (hasError: boolean) => `
    w-full px-4 py-3 rounded-xl border-2 text-sm transition-colors duration-200 min-h-[44px]
    focus:outline-none focus:border-brand-orange
    ${hasError ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white hover:border-slate-300'}
  `

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Info side */}
          <ScrollReveal>
            <div>
              <span className="inline-block bg-brand-orange/10 text-brand-orange font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
                {t({ en: "Let's Talk", th: 'มาคุยกัน' })}
              </span>
              <h2 id="contact-heading" className="section-title mb-4">
                {t({ en: 'Order or Get in Touch', th: 'สั่งซื้อหรือติดต่อเรา' })}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                {t({
                  en: 'Ready to order, have a question, or interested in wholesale? We respond within 2 hours during business hours.',
                  th: 'พร้อมสั่ง มีคำถาม หรือสนใจขายส่ง? เราตอบกลับภายใน 2 ชั่วโมงในเวลาทำการ',
                })}
              </p>

              <div className="space-y-5">
                {/* Line OA */}
                <a
                  href="https://line.me/R/ti/p/@hjkshj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-[#06c755]/10 rounded-2xl border border-[#06c755]/20 hover:bg-[#06c755]/20 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#06c755] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                      <path d="M19.365 9.863c.349 0 .63.285.63.63v4.783c0 .345-.281.63-.63.63H17.61a.63.63 0 0 1-.63-.63v-1.535H15.39v1.535a.63.63 0 0 1-.63.63h-1.754a.63.63 0 0 1-.63-.63V10.49c0-.345.281-.63.63-.63h1.754c.348 0 .63.285.63.63v1.535h1.59V10.49c0-.345.281-.63.63-.63h1.755zm-8.09 0c.348 0 .63.285.63.63v4.783a.63.63 0 0 1-.63.63H9.521a.63.63 0 0 1-.63-.63V10.49c0-.345.282-.63.63-.63h1.754zM12 2C6.48 2 2 6.03 2 11c0 3.58 2.272 6.7 5.619 8.38.247.13.324.415.17.616l-.978 1.63c-.14.236-.03.544.235.636C8.57 22.748 10.267 23 12 23c5.52 0 10-4.03 10-9s-4.48-9-10-9z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-brand-dark">Line OA</p>
                    <p className="text-[#06c755] font-medium">@hjkshj</p>
                    <p className="text-slate-500 text-xs">{t({ en: 'Chat us on Line', th: 'แชทหาเราใน Line' })}</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/660989998878"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-[#25d366]/10 rounded-2xl border border-[#25d366]/20 hover:bg-[#25d366]/20 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#25d366] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-brand-dark">WhatsApp</p>
                    <p className="text-[#25d366] font-medium">098-999-8878</p>
                    <p className="text-slate-500 text-xs">{t({ en: 'Message us on WhatsApp', th: 'ส่งข้อความหาเราใน WhatsApp' })}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 bg-brand-gray rounded-2xl">
                  <div className="w-12 h-12 rounded-full bg-brand-orange/10 flex items-center justify-center flex-shrink-0 text-2xl" aria-hidden="true">
                    🕐
                  </div>
                  <div>
                    <p className="font-semibold text-brand-dark">{t({ en: 'Business Hours', th: 'เวลาทำการ' })}</p>
                    <p className="text-slate-600 text-sm">{t({ en: 'Monday – Saturday: 9:00 – 18:00', th: 'วันจันทร์ – เสาร์: 9:00 – 18:00' })}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{t({ en: 'Response within 2 hours', th: 'ตอบกลับภายใน 2 ชั่วโมง' })}</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Form side */}
          <ScrollReveal delay={100}>
            <div className="bg-brand-gray rounded-3xl p-8">
              <h3 className="font-bold text-xl text-brand-dark mb-6">
                {t({ en: 'Send us a message', th: 'ส่งข้อความถึงเรา' })}
              </h3>

              {status === 'success' ? (
                <div
                  role="alert"
                  className="bg-brand-green/10 border border-brand-green/30 rounded-2xl p-6 text-center"
                >
                  <p className="text-4xl mb-3" aria-hidden="true">🎉</p>
                  <p className="font-bold text-brand-green text-lg">
                    {t({ en: 'Message sent!', th: 'ส่งข้อความแล้ว!' })}
                  </p>
                  <p className="text-slate-600 text-sm mt-2">
                    {t({
                      en: "We'll get back to you within 2 hours. Thank you!",
                      th: 'เราจะตอบกลับภายใน 2 ชั่วโมง ขอบคุณ!',
                    })}
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 btn-outline text-sm"
                  >
                    {t({ en: 'Send another', th: 'ส่งอีกครั้ง' })}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  aria-label={t({ en: 'Contact form', th: 'แบบฟอร์มติดต่อ' })}
                >
                  {/* Honeypot — visually hidden */}
                  <div className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" type="text" tabIndex={-1} {...register('honeypot')} autoComplete="off" />
                  </div>

                  <div className="space-y-4">
                    {/* Name */}
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-brand-dark mb-1">
                        {t({ en: 'Full Name', th: 'ชื่อ-นามสกุล' })} <span aria-hidden="true" className="text-brand-orange">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        placeholder={t({ en: 'Your full name', th: 'ชื่อ-นามสกุลของคุณ' })}
                        className={inputClass(!!errors.name)}
                        {...register('name')}
                      />
                      <div id="name-error"><FieldError message={errors.name?.message} /></div>
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-brand-dark mb-1">
                        {t({ en: 'Email Address', th: 'อีเมล' })} <span aria-hidden="true" className="text-brand-orange">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        placeholder={t({ en: 'your@email.com', th: 'อีเมลของคุณ' })}
                        className={inputClass(!!errors.email)}
                        {...register('email')}
                      />
                      <div id="email-error"><FieldError message={errors.email?.message} /></div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-brand-dark mb-1">
                        {t({ en: 'Phone Number', th: 'หมายเลขโทรศัพท์' })}
                        <span className="text-slate-400 font-normal ml-1 text-xs">({t({ en: 'optional', th: 'ไม่บังคับ' })})</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        aria-invalid={!!errors.phone}
                        placeholder={t({ en: '0XX-XXX-XXXX', th: '0XX-XXX-XXXX' })}
                        className={inputClass(!!errors.phone)}
                        {...register('phone')}
                      />
                      <FieldError message={errors.phone?.message} />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-semibold text-brand-dark mb-1">
                        {t({ en: 'Message', th: 'ข้อความ' })} <span aria-hidden="true" className="text-brand-orange">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        aria-required="true"
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        placeholder={t({
                          en: 'Tell us what you\'d like to order, any questions, or wholesale enquiry...',
                          th: 'บอกเราว่าคุณต้องการสั่งอะไร มีคำถามอะไร หรือสอบถามเกี่ยวกับการขายส่ง...',
                        })}
                        className={`${inputClass(!!errors.message)} resize-none`}
                        {...register('message')}
                      />
                      <div id="message-error"><FieldError message={errors.message?.message} /></div>
                    </div>

                    {/* Consent */}
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          aria-required="true"
                          aria-invalid={!!errors.consent}
                          aria-describedby={errors.consent ? 'consent-error' : undefined}
                          className="mt-1 w-4 h-4 rounded border-slate-300 text-brand-orange focus:ring-brand-orange accent-brand-orange flex-shrink-0"
                          {...register('consent')}
                        />
                        <span className="text-xs text-slate-600 leading-relaxed">
                          {t({
                            en: 'I agree to the Privacy Policy and consent to my personal data being processed for the purpose of handling my enquiry (PDPA / GDPR compliant).',
                            th: 'ฉันยอมรับนโยบายความเป็นส่วนตัวและยินยอมให้ข้อมูลส่วนตัวของฉันถูกประมวลผลเพื่อจัดการกับคำถามของฉัน (สอดคล้องกับ PDPA / GDPR)',
                          })}
                        </span>
                      </label>
                      <div id="consent-error"><FieldError message={errors.consent?.message} /></div>
                    </div>

                    {/* API error */}
                    {status === 'error' && apiError && (
                      <div role="alert" className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600 text-sm">
                        {t(apiError)}
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                      aria-busy={status === 'loading'}
                    >
                      {status === 'loading' ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          {t({ en: 'Sending...', th: 'กำลังส่ง...' })}
                        </span>
                      ) : (
                        <>
                          <span aria-hidden="true">📨</span>
                          {t({ en: 'Send Message', th: 'ส่งข้อความ' })}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
