'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import LanguageToggle from '@/components/ui/LanguageToggle'

const NAV_LINKS = [
  { href: '#products', label: { en: 'Products', th: 'สินค้า' } },
  { href: '#best-sellers', label: { en: 'Best Sellers', th: 'ขายดี' } },
  { href: '#reviews', label: { en: 'Reviews', th: 'รีวิว' } },
  { href: '#faq', label: { en: 'FAQ', th: 'คำถาม' } },
  { href: '#contact', label: { en: 'Contact', th: 'ติดต่อ' } },
]

export default function Header() {
  const { t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header
      role="banner"
      className={`
        fixed top-0 left-0 right-0 z-40 transition-all duration-300
        ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white/80 backdrop-blur-xs'}
      `}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-2xl text-brand-dark focus-visible:outline-brand-orange"
            aria-label="SodaPop — Home"
          >
            <span className="text-3xl" aria-hidden="true">🫧</span>
            <span className="gradient-text">SodaPop</span>
          </Link>

          {/* Desktop Nav */}
          <nav role="navigation" aria-label={t({ en: 'Main navigation', th: 'เมนูหลัก' })} className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="
                  relative px-4 py-2 text-sm font-medium text-slate-600
                  hover:text-brand-orange transition-colors duration-200
                  rounded-lg hover:bg-brand-orange/5
                  group focus-visible:outline-brand-orange
                "
              >
                {t(link.label)}
                <span className="
                  absolute bottom-0 left-4 right-4 h-0.5 bg-brand-orange
                  scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left
                " aria-hidden="true" />
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <a
              href="#contact"
              className="hidden sm:inline-flex btn-primary text-sm px-5 py-2.5"
            >
              {t({ en: 'Order Now', th: 'สั่งเลย' })}
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen
                ? t({ en: 'Close menu', th: 'ปิดเมนู' })
                : t({ en: 'Open menu', th: 'เปิดเมนู' })
              }
              className="lg:hidden p-2 rounded-lg hover:bg-brand-gray transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <span className="sr-only">{menuOpen ? 'Close' : 'Menu'}</span>
              <div className="w-5 h-4 flex flex-col justify-between" aria-hidden="true">
                <span className={`block h-0.5 bg-brand-dark transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                <span className={`block h-0.5 bg-brand-dark transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
                <span className={`block h-0.5 bg-brand-dark transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t({ en: 'Mobile navigation menu', th: 'เมนูนำทางมือถือ' })}
        className={`
          lg:hidden fixed inset-0 top-16 bg-white z-30
          transition-all duration-300 ease-in-out
          ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
      >
        <nav className="p-6 flex flex-col gap-2" aria-label={t({ en: 'Mobile navigation', th: 'เมนูมือถือ' })}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="
                px-4 py-4 text-lg font-medium text-slate-700
                hover:text-brand-orange hover:bg-brand-orange/5
                rounded-xl transition-colors duration-200 border-b border-brand-gray
                min-h-[44px] flex items-center
              "
            >
              {t(link.label)}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="btn-primary mt-4 text-center justify-center"
          >
            {t({ en: 'Order Now', th: 'สั่งเลย' })}
          </a>
        </nav>
      </div>
    </header>
  )
}
