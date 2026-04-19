'use client'

import { useState, useEffect, useCallback } from 'react'

const POP_ELEMENTS = [
  { emoji: '🍊', size: 28 },
  { emoji: '🍊', size: 22 },
  { emoji: '🍋', size: 20 },
  { emoji: '✨', size: 18 },
  { emoji: '🍊', size: 26 },
  { emoji: '💧', size: 16 },
  { emoji: '🍊', size: 24 },
  { emoji: '✨', size: 14 },
  { emoji: '🫧', size: 18 },
  { emoji: '🍊', size: 20 },
]

const FLY_CLASSES = [
  'animate-fruit-fly-1',
  'animate-fruit-fly-2',
  'animate-fruit-fly-3',
  'animate-fruit-fly-4',
  'animate-fruit-fly-1',
  'animate-fruit-fly-3',
  'animate-fruit-fly-2',
  'animate-fruit-fly-4',
  'animate-fruit-fly-1',
  'animate-fruit-fly-3',
]

export default function BottleAnimation() {
  const [popped, setPopped] = useState(false)
  const [autoPlay, setAutoPlay] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const timer = setTimeout(() => {
      setPopped(true)
      setAutoPlay(true)
    }, 900)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!autoPlay) return
    const interval = setInterval(() => {
      setPopped(false)
      setTimeout(() => setPopped(true), 120)
    }, 4500)
    return () => clearInterval(interval)
  }, [autoPlay])

  const handleClick = useCallback(() => {
    setPopped(false)
    setTimeout(() => setPopped(true), 60)
    setAutoPlay(false)
  }, [])

  return (
    <div
      className="relative flex items-end justify-center select-none"
      style={{ width: 340, height: 540 }}
    >
      {/* ── Ambient glow beneath bottle ── */}
      <div
        aria-hidden="true"
        className={`
          absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full blur-3xl
          transition-all duration-700
          ${popped
            ? 'w-64 h-28 bg-orange-300/50 opacity-100'
            : 'w-44 h-16 bg-orange-200/30 opacity-70'}
        `}
      />

      {/* ── Orange soda burst from neck ── */}
      <div
        aria-hidden="true"
        className={`absolute pointer-events-none ${popped ? 'animate-soda-burst' : 'opacity-0 scale-y-0'}`}
        style={{
          width: 38,
          height: 120,
          bottom: '62%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'linear-gradient(to top, rgba(251,146,60,0.9) 0%, rgba(253,186,116,0.6) 55%, rgba(255,255,255,0.15) 100%)',
          borderRadius: '50% 50% 20% 20%',
          filter: 'blur(3px)',
        }}
      />

      {/* ── Rising bubbles ── */}
      {popped && [...Array(8)].map((_, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute rounded-full animate-bubble-rise pointer-events-none"
          style={{
            width: `${3 + (i % 4) * 3}px`,
            height: `${3 + (i % 4) * 3}px`,
            left: `${43 + (i % 6) * 2.5}%`,
            bottom: '60%',
            background: 'rgba(255,255,255,0.75)',
            animationDelay: `${i * 0.18}s`,
            animationDuration: `${1.0 + i * 0.25}s`,
          }}
        />
      ))}

      {/* ── Flying fruits & sparkles ── */}
      {POP_ELEMENTS.map((el, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`absolute pointer-events-none ${popped ? FLY_CLASSES[i] : 'opacity-0'}`}
          style={{
            bottom: '58%',
            left: `${38 + (i % 5) * 5}%`,
            fontSize: el.size,
            animationDelay: `${0.45 + i * 0.055}s`,
          }}
        >
          {el.emoji}
        </span>
      ))}

      {/* ── Ice cubes at the base ── */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-end gap-3"
        style={{ width: 280 }}
      >
        <svg width="44" height="38" viewBox="0 0 44 38" fill="none" className="opacity-80">
          <rect x="2" y="4" width="40" height="32" rx="5" fill="rgba(186,230,253,0.55)" stroke="rgba(147,197,253,0.7)" strokeWidth="1.2"/>
          <rect x="6" y="9" width="12" height="8" rx="2.5" fill="rgba(255,255,255,0.35)"/>
          <line x1="2" y1="20" x2="42" y2="20" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8"/>
        </svg>
        <div className="flex-1" />
        <svg width="38" height="34" viewBox="0 0 38 34" fill="none" className="opacity-80">
          <rect x="2" y="2" width="34" height="30" rx="4" fill="rgba(186,230,253,0.55)" stroke="rgba(147,197,253,0.7)" strokeWidth="1.2"/>
          <rect x="5" y="6" width="10" height="7" rx="2" fill="rgba(255,255,255,0.3)"/>
          <line x1="2" y1="16" x2="36" y2="16" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8"/>
        </svg>
      </div>

      {/* ══════════════════════════════════════
          THE BOTTLE
      ══════════════════════════════════════ */}
      <button
        onClick={handleClick}
        aria-label="Click to pop the bottle cap!"
        title="Click to pop the cap!"
        className="relative z-10 cursor-pointer focus-visible:outline-none group"
        style={{ width: 160, height: 430, marginBottom: 24 }}
      >
        <svg
          viewBox="0 0 160 430"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
          style={{ filter: 'drop-shadow(0 16px 40px rgba(234,88,12,0.3)) drop-shadow(0 4px 12px rgba(0,0,0,0.12))' }}
        >
          <defs>
            {/* Orange liquid */}
            <linearGradient id="liqG" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#9a3412"/>
              <stop offset="20%"  stopColor="#ea580c"/>
              <stop offset="50%"  stopColor="#f97316"/>
              <stop offset="75%"  stopColor="#fb923c"/>
              <stop offset="90%"  stopColor="#fdba74"/>
              <stop offset="100%" stopColor="#9a3412"/>
            </linearGradient>

            {/* Plastic sheen (left stripe) */}
            <linearGradient id="sheenL" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"  stopColor="rgba(255,255,255,0.55)"/>
              <stop offset="100%" stopColor="rgba(255,255,255,0.0)"/>
            </linearGradient>

            {/* Plastic sheen (right) */}
            <linearGradient id="sheenR" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"  stopColor="rgba(255,255,255,0.0)"/>
              <stop offset="100%" stopColor="rgba(255,255,255,0.4)"/>
            </linearGradient>

            {/* Orange label */}
            <linearGradient id="lblG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#fdba74"/>
              <stop offset="35%"  stopColor="#f97316"/>
              <stop offset="70%"  stopColor="#ea580c"/>
              <stop offset="100%" stopColor="#fb923c"/>
            </linearGradient>

            {/* White cap */}
            <linearGradient id="capG" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#d1d5db"/>
              <stop offset="30%"  stopColor="#ffffff"/>
              <stop offset="70%"  stopColor="#f9fafb"/>
              <stop offset="100%" stopColor="#cbd5e1"/>
            </linearGradient>
            <linearGradient id="capTopG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"  stopColor="#ffffff"/>
              <stop offset="100%" stopColor="#e5e7eb"/>
            </linearGradient>

            {/* Glow */}
            <filter id="glowF" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>

            {/* Drop blur for condensation */}
            <filter id="dBlur">
              <feGaussianBlur stdDeviation="0.5"/>
            </filter>

            {/*
              ══ SINGLE UNIFIED CLIP PATH ══
              One shape: neck (narrow at top) → shoulder (flares out) → body → base
              This is the SAME path used for both the liquid fill and the clip.
            */}
            <clipPath id="bClip">
              <path d="
                M67,62
                L67,68
                C67,74 65,80 62,87
                L52,108
                C44,120 36,132 36,148
                L36,346
                C36,362 48,374 67,374
                L93,374
                C112,374 124,362 124,346
                L124,148
                C124,132 116,120 108,108
                L98,87
                C95,80 93,74 93,68
                L93,62
                Z
              "/>
            </clipPath>
          </defs>

          {/*
            ══════════════════════════════════
            1. LIQUID FILL — covers full bottle
               shape including neck
            ══════════════════════════════════
          */}
          <rect x="0" y="0" width="160" height="430"
            fill="url(#liqG)" clipPath="url(#bClip)"/>

          {/*
            ══════════════════════════════════
            2. BOTTLE OUTLINE — drawn explicitly
               so it's always visible
            ══════════════════════════════════
          */}
          <path
            d="
              M67,62
              L67,68
              C67,74 65,80 62,87
              L52,108
              C44,120 36,132 36,148
              L36,346
              C36,362 48,374 67,374
              L93,374
              C112,374 124,362 124,346
              L124,148
              C124,132 116,120 108,108
              L98,87
              C95,80 93,74 93,68
              L93,62
              Z
            "
            fill="none"
            stroke="rgba(234,88,12,0.5)"
            strokeWidth="1.5"
          />

          {/*
            ══════════════════════════════════
            3. PLASTIC SHEEN OVERLAYS
               Left bright stripe + right dim
            ══════════════════════════════════
          */}
          {/* Left sheen — full height of bottle */}
          <path
            d="
              M67,62 L67,68
              C67,74 65,80 62,87
              L52,108 C44,120 36,132 36,148
              L36,346 C36,362 48,374 67,374
              L67,374 L58,372
              C42,368 38,358 38,346
              L38,148 C38,134 44,122 52,111
              L62,90 C65,83 67,76 67,70
              Z
            "
            fill="url(#sheenL)"
            clipPath="url(#bClip)"
          />
          {/* Right sheen */}
          <path
            d="
              M93,62 L93,68
              C93,74 95,80 98,87
              L108,108 C116,120 124,132 124,148
              L124,346 C124,362 112,374 93,374
              L93,374 L102,372
              C118,368 122,358 122,346
              L122,148 C122,134 116,122 108,111
              L98,90 C95,83 93,76 93,70
              Z
            "
            fill="url(#sheenR)"
            clipPath="url(#bClip)"
          />

          {/*
            ══════════════════════════════════
            4. LABEL — orange background
            ══════════════════════════════════
          */}
          <rect x="39" y="168" width="82" height="148" rx="5"
            fill="url(#lblG)" clipPath="url(#bClip)"/>
          {/* Label left sheen */}
          <rect x="39" y="168" width="26" height="148" rx="5"
            fill="rgba(255,255,255,0.18)" clipPath="url(#bClip)"/>

          {/* Brand name — top right of label */}
          <text x="117" y="184"
            textAnchor="end"
            fontFamily="Sarabun, sans-serif" fontWeight="700" fontSize="9"
            fill="#7c2d12" clipPath="url(#bClip)">
            จินยี่
          </text>

          {/* Big Thai text */}
          <text x="80" y="212"
            textAnchor="middle"
            fontFamily="Sarabun, sans-serif" fontWeight="800" fontSize="20"
            fill="#14532d" clipPath="url(#bClip)" letterSpacing="-0.3">
            น้ำส้มโซดา
          </text>

          {/* Orange graphic on label */}
          <circle cx="80" cy="248" r="19" fill="#f97316" clipPath="url(#bClip)" opacity="0.95"/>
          <circle cx="80" cy="248" r="19" fill="none" stroke="#c2410c" strokeWidth="0.8" clipPath="url(#bClip)"/>
          <line x1="80" y1="229" x2="80" y2="267" stroke="#c2410c" strokeWidth="0.7" clipPath="url(#bClip)" opacity="0.55"/>
          <line x1="61" y1="248" x2="99" y2="248" stroke="#c2410c" strokeWidth="0.7" clipPath="url(#bClip)" opacity="0.55"/>
          <ellipse cx="80" cy="248" rx="19" ry="9" fill="none" stroke="#c2410c" strokeWidth="0.5" clipPath="url(#bClip)" opacity="0.4"/>
          <ellipse cx="74" cy="240" rx="4" ry="3" fill="rgba(255,255,255,0.5)" clipPath="url(#bClip)"/>

          {/* Volume */}
          <text x="80" y="285"
            textAnchor="middle"
            fontFamily="Sarabun, sans-serif" fontWeight="400" fontSize="7"
            fill="rgba(255,255,255,0.9)" clipPath="url(#bClip)">
            ปริมาณสุทธิ
          </text>
          <text x="80" y="296"
            textAnchor="middle"
            fontFamily="Inter, sans-serif" fontWeight="700" fontSize="11.5"
            fill="#ffffff" clipPath="url(#bClip)">
            500 mL
          </text>
          <text x="80" y="306"
            textAnchor="middle"
            fontFamily="Inter, sans-serif" fontWeight="400" fontSize="6.5"
            fill="rgba(255,255,255,0.7)" clipPath="url(#bClip)">
            Net Content
          </text>

          {/*
            ══════════════════════════════════
            5. BUBBLES INSIDE BOTTLE
            ══════════════════════════════════
          */}
          <circle cx="48"  cy="160" r="2.5" fill="rgba(255,255,255,0.45)" clipPath="url(#bClip)"/>
          <circle cx="118" cy="175" r="2"   fill="rgba(255,255,255,0.35)" clipPath="url(#bClip)"/>
          <circle cx="42"  cy="320" r="3"   fill="rgba(255,255,255,0.35)" clipPath="url(#bClip)"/>
          <circle cx="120" cy="290" r="2"   fill="rgba(255,255,255,0.35)" clipPath="url(#bClip)"/>
          <circle cx="44"  cy="350" r="2.5" fill="rgba(255,255,255,0.28)" clipPath="url(#bClip)"/>
          <circle cx="118" cy="340" r="3"   fill="rgba(255,255,255,0.28)" clipPath="url(#bClip)"/>
          {/* Neck bubbles */}
          <circle cx="72"  cy="90"  r="2"   fill="rgba(255,255,255,0.4)"  clipPath="url(#bClip)"/>
          <circle cx="83"  cy="105" r="1.5" fill="rgba(255,255,255,0.35)" clipPath="url(#bClip)"/>
          <circle cx="75"  cy="120" r="2.5" fill="rgba(255,255,255,0.3)"  clipPath="url(#bClip)"/>

          {/*
            ══════════════════════════════════
            6. CONDENSATION WATER DROPS
            ══════════════════════════════════
          */}
          <ellipse cx="40"  cy="190" rx="2"   ry="3.5" fill="rgba(255,255,255,0.55)" filter="url(#dBlur)"/>
          <ellipse cx="38"  cy="235" rx="1.5" ry="2.5" fill="rgba(255,255,255,0.45)" filter="url(#dBlur)"/>
          <ellipse cx="41"  cy="270" rx="2"   ry="3"   fill="rgba(255,255,255,0.50)" filter="url(#dBlur)"/>
          <ellipse cx="37"  cy="310" rx="1.5" ry="2.5" fill="rgba(255,255,255,0.40)" filter="url(#dBlur)"/>
          <ellipse cx="120" cy="170" rx="1.8" ry="3"   fill="rgba(255,255,255,0.50)" filter="url(#dBlur)"/>
          <ellipse cx="122" cy="220" rx="2"   ry="3.5" fill="rgba(255,255,255,0.45)" filter="url(#dBlur)"/>
          <ellipse cx="119" cy="275" rx="1.5" ry="2.5" fill="rgba(255,255,255,0.45)" filter="url(#dBlur)"/>
          <ellipse cx="121" cy="325" rx="2"   ry="3"   fill="rgba(255,255,255,0.40)" filter="url(#dBlur)"/>
          {/* Neck drops */}
          <ellipse cx="63"  cy="80"  rx="1.5" ry="2.5" fill="rgba(255,255,255,0.45)" filter="url(#dBlur)"/>
          <ellipse cx="91"  cy="95"  rx="1.5" ry="2.5" fill="rgba(255,255,255,0.40)" filter="url(#dBlur)"/>

          {/*
            ══════════════════════════════════
            7. BOTTLE THREADING RIDGES on neck
            ══════════════════════════════════
          */}
          <line x1="68" y1="70" x2="92" y2="70" stroke="rgba(234,88,12,0.45)" strokeWidth="1.2" clipPath="url(#bClip)"/>
          <line x1="67" y1="76" x2="93" y2="76" stroke="rgba(234,88,12,0.35)" strokeWidth="0.9" clipPath="url(#bClip)"/>
          <line x1="66" y1="82" x2="94" y2="82" stroke="rgba(234,88,12,0.28)" strokeWidth="0.8" clipPath="url(#bClip)"/>
          <line x1="65" y1="88" x2="95" y2="88" stroke="rgba(234,88,12,0.22)" strokeWidth="0.7" clipPath="url(#bClip)"/>

          {/*
            ══════════════════════════════════
            8. CAP — white, animates away
            ══════════════════════════════════
          */}
          <g
            className={popped ? 'animate-cap-pop' : ''}
            style={{ transformOrigin: '80px 30px' }}
          >
            {/* Cap body */}
            <rect x="63" y="32" width="34" height="34" rx="5" fill="url(#capG)"/>

            {/* Grip ridges */}
            {[36, 41, 46, 51, 56, 61].map((y) => (
              <rect key={y} x="64" y={y} width="32" height="2.2" rx="1"
                fill="rgba(255,255,255,0.55)" opacity="0.75"/>
            ))}
            {[37, 42, 47, 52, 57, 62].map((y) => (
              <rect key={y} x="64" y={y} width="32" height="1" rx="0.5"
                fill="rgba(148,163,184,0.35)"/>
            ))}

            {/* Cap dome top */}
            <path d="M62,32 C62,25 67,20 80,20 C93,20 98,25 98,32 Z"
              fill="url(#capTopG)"/>

            {/* Dome highlight */}
            <ellipse cx="74" cy="24" rx="5" ry="2.5" fill="rgba(255,255,255,0.75)"/>

            {/* Cap outline */}
            <rect x="63" y="32" width="34" height="34" rx="5"
              fill="none" stroke="rgba(148,163,184,0.5)" strokeWidth="0.8"/>

            {/* Tamper ring */}
            <rect x="62" y="63" width="36" height="5" rx="2.5"
              fill="rgba(148,163,184,0.4)"/>
            <rect x="63" y="64" width="34" height="3" rx="1.5"
              fill="rgba(255,255,255,0.3)"/>
          </g>

          {/* Glow burst at neck when popped */}
          {popped && (
            <ellipse cx="80" cy="66" rx="22" ry="12"
              fill="rgba(251,146,60,0.6)"
              filter="url(#glowF)"
            />
          )}

          {/* Base reflection */}
          <ellipse cx="80" cy="368" rx="44" ry="7"
            fill="rgba(251,146,60,0.22)"/>
        </svg>

        {/* Click hint */}
        {!popped && (
          <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs text-slate-400 whitespace-nowrap animate-pulse flex items-center gap-1">
            <span>👆</span><span>Click to pop!</span>
          </div>
        )}
      </button>

      {/* Sparkle dots */}
      {popped && ['#f97316','#fbbf24','#fb923c','#f59e0b','#fdba74'].map((color, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute animate-sparkle pointer-events-none"
          style={{
            width: 7 + (i % 3) * 3,
            height: 7 + (i % 3) * 3,
            borderRadius: '50%',
            background: color,
            top: `${15 + Math.sin(i * 1.3) * 35}%`,
            left: `${8 + i * 18}%`,
            animationDelay: `${i * 0.12}s`,
          }}
        />
      ))}
    </div>
  )
}
