'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { REVIEWS } from '@/data/content'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= rating ? 'star-filled' : 'star-empty'}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default function Reviews() {
  const { t } = useLanguage()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: REVIEWS.map((r, i) => ({
      '@type': 'Review',
      position: i + 1,
      author: { '@type': 'Person', name: r.name },
      reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 },
      reviewBody: r.comment.en,
      datePublished: r.date,
    })),
  }

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="py-20 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-block bg-yellow-50 text-yellow-600 font-semibold text-sm px-4 py-1.5 rounded-full mb-4 border border-yellow-200">
              ⭐ {t({ en: '4.9/5 Average Rating', th: 'คะแนนเฉลี่ย 4.9/5' })}
            </span>
            <h2 id="reviews-heading" className="section-title">
              {t({ en: 'What Our Customers Say', th: 'ลูกค้าพูดอะไร' })}
            </h2>
            <p className="section-subtitle mx-auto">
              {t({
                en: 'Over 5,000 happy customers and counting. Real reviews from real people.',
                th: 'ลูกค้าที่มีความสุขมากกว่า 5,000 คนและยังคงเพิ่มขึ้น รีวิวจริงจากคนจริง',
              })}
            </p>
          </div>
        </ScrollReveal>

        {/* Summary bar */}
        <ScrollReveal>
          <div className="bg-brand-gray rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-center gap-6">
            <div className="text-center flex-shrink-0">
              <p className="text-6xl font-bold text-brand-dark">4.9</p>
              <StarRating rating={5} />
              <p className="text-slate-500 text-sm mt-1">{t({ en: '5,000+ reviews', th: '5,000+ รีวิว' })}</p>
            </div>
            <div className="flex-1 w-full space-y-2">
              {[
                { stars: 5, pct: 92 },
                { stars: 4, pct: 6 },
                { stars: 3, pct: 1 },
                { stars: 2, pct: 0.5 },
                { stars: 1, pct: 0.5 },
              ].map(({ stars, pct }) => (
                <div key={stars} className="flex items-center gap-3">
                  <span className="text-xs text-slate-500 w-8 text-right">{stars}★</span>
                  <div className="flex-1 h-2 bg-white rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full"
                      style={{ width: `${pct}%` }}
                      role="progressbar"
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${stars} star: ${pct}%`}
                    />
                  </div>
                  <span className="text-xs text-slate-500 w-8">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Review cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <ScrollReveal key={review.id} delay={i * 60}>
              <article
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 flex flex-col h-full"
                aria-label={`Review by ${review.name}`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-full bg-brand-orange/10 flex items-center justify-center text-2xl flex-shrink-0"
                    aria-hidden="true"
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-brand-dark">{review.name}</p>
                    <div className="flex items-center gap-2">
                      <StarRating rating={review.rating} />
                      {review.verified && (
                        <span className="text-xs text-brand-green font-medium">
                          ✓ {t({ en: 'Verified', th: 'ยืนยันแล้ว' })}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <blockquote className="text-slate-600 text-sm leading-relaxed flex-1 italic">
                  &ldquo;{t(review.comment)}&rdquo;
                </blockquote>
                <time
                  dateTime={review.date}
                  className="text-xs text-slate-400 mt-4 block"
                >
                  {new Date(review.date).toLocaleDateString(
                    t({ en: 'en-US', th: 'th-TH' }),
                    { year: 'numeric', month: 'long', day: 'numeric' }
                  )}
                </time>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
