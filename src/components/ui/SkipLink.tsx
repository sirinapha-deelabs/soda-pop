'use client'

export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="
        sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4
        z-[9999] bg-brand-orange text-white font-semibold
        px-4 py-2 rounded-lg shadow-lg
        focus:outline-none focus:ring-2 focus:ring-white
      "
    >
      Skip to main content
    </a>
  )
}
