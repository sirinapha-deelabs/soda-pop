export type Language = 'en' | 'th'

export interface BilingualText {
  en: string
  th: string
}

export interface Product {
  id: string
  name: BilingualText
  flavor: BilingualText
  description: BilingualText
  price: number
  image: string
  color: string
  bgColor: string
  badge?: BilingualText
  emoji: string
}

export interface Review {
  id: string
  name: string
  rating: number
  comment: BilingualText
  avatar: string
  date: string
  verified: boolean
}

export interface FAQ {
  id: string
  question: BilingualText
  answer: BilingualText
}

export interface PricingPlan {
  id: string
  name: BilingualText
  price: number
  unit: BilingualText
  description: BilingualText
  features: BilingualText[]
  highlighted: boolean
  badge?: BilingualText
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
  consent: boolean
  honeypot?: string
}
