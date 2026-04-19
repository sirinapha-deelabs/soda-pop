'use client'

import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer role="contentinfo" className="bg-brand-dark text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl" aria-hidden="true">🫧</span>
              <span className="text-2xl font-bold gradient-text">SodaPop</span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm text-sm">
              {t({
                en: 'Premium sparkling soda water in 6 vibrant fruit flavours. Zero sugar, 100% refreshing. Made in Thailand 🇹🇭',
                th: 'น้ำโซดาสปาร์กลิ้งพรีเมียม 6 รสชาติผลไม้สดชื่น ไม่มีน้ำตาล สดชื่น 100% ผลิตในประเทศไทย 🇹🇭',
              })}
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://line.me/R/ti/p/@hjkshj"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Line OA"
                className="w-10 h-10 rounded-full bg-[#06c755] flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.365 9.863c.349 0 .63.285.63.63v4.783c0 .345-.281.63-.63.63H17.61a.63.63 0 0 1-.63-.63v-1.535H15.39v1.535a.63.63 0 0 1-.63.63h-1.754a.63.63 0 0 1-.63-.63V10.49c0-.345.281-.63.63-.63h1.754c.348 0 .63.285.63.63v1.535h1.59V10.49c0-.345.281-.63.63-.63h1.755zm-8.09 0c.348 0 .63.285.63.63v4.783a.63.63 0 0 1-.63.63H9.521a.63.63 0 0 1-.63-.63V10.49c0-.345.282-.63.63-.63h1.754zm-3.375 0c.348 0 .63.285.63.63v3.15H6.18v-3.15c0-.345.281-.63.63-.63h1.09zm-3.375 0c.348 0 .63.285.63.63v4.783a.63.63 0 0 1-.63.63H2.77a.63.63 0 0 1-.63-.63V10.49c0-.345.282-.63.63-.63H4.525zM12 2C6.48 2 2 6.03 2 11c0 3.58 2.272 6.7 5.619 8.38.247.13.324.415.17.616l-.978 1.63c-.14.236-.03.544.235.636C8.57 22.748 10.267 23 12 23c5.52 0 10-4.03 10-9s-4.48-9-10-9z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/660989998878"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-[#25d366] flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">
              {t({ en: 'Quick Links', th: 'ลิงก์ด่วน' })}
            </h3>
            <ul className="space-y-3">
              {[
                { href: '#products', en: 'All Products', th: 'สินค้าทั้งหมด' },
                { href: '#best-sellers', en: 'Best Sellers', th: 'ขายดีที่สุด' },
                { href: '#reviews', en: 'Reviews', th: 'รีวิว' },
                { href: '#faq', en: 'FAQ', th: 'คำถามที่พบบ่อย' },
                { href: '#contact', en: 'Contact Us', th: 'ติดต่อเรา' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 hover:text-brand-orange transition-colors text-sm"
                  >
                    {t({ en: item.en, th: item.th })}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">
              {t({ en: 'Contact', th: 'ติดต่อ' })}
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span aria-hidden="true">📱</span>
                <div>
                  <p className="text-white font-medium">Line OA</p>
                  <a href="https://line.me/R/ti/p/@hjkshj" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition-colors">@hjkshj</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true">💬</span>
                <div>
                  <p className="text-white font-medium">WhatsApp</p>
                  <a href="https://wa.me/660989998878" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition-colors">098-999-8878</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true">🕐</span>
                <div>
                  <p className="text-white font-medium">{t({ en: 'Hours', th: 'เวลาทำการ' })}</p>
                  <p>{t({ en: 'Mon–Sat 9:00–18:00', th: 'จันทร์–เสาร์ 9:00–18:00' })}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {year} SodaPop. {t({ en: 'All rights reserved.', th: 'สงวนสิทธิ์ทั้งหมด' })}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-orange transition-colors">
              {t({ en: 'Privacy Policy', th: 'นโยบายความเป็นส่วนตัว' })}
            </a>
            <a href="#" className="hover:text-brand-orange transition-colors">
              {t({ en: 'Terms of Service', th: 'ข้อกำหนดการใช้งาน' })}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
