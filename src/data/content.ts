import type { Product, Review, FAQ, PricingPlan } from '@/types'

export const BRAND_NAME = { en: 'SodaPop', th: 'โซดาป็อป' }

export const FLAVORS: Product[] = [
  {
    id: 'lime',
    name: { en: 'Lime Burst', th: 'ไลม์เบิร์สต์' },
    flavor: { en: 'Lime', th: 'มะนาว' },
    description: {
      en: 'Crisp, zesty lime soda water that tingles every taste bud. Fresh-squeezed lime essence blended with perfectly carbonated mineral water.',
      th: 'โซดาน้ำมะนาวสดชื่น กรุบกริบ กระตุ้นทุกต่อมรับรส ผสมผสานน้ำมะนาวสดกับน้ำแร่อัดก๊าซที่สมบูรณ์แบบ',
    },
    price: 35,
    image: '/images/Business Suite_creation_1149470260639302.jpeg',
    color: '#84cc16',
    bgColor: '#f7fee7',
    badge: { en: 'Best Seller', th: 'ขายดีที่สุด' },
    emoji: '🍋',
  },
  {
    id: 'orange',
    name: { en: 'Orange Fizz', th: 'ออเรนจ์ฟิซ' },
    flavor: { en: 'Orange', th: 'ส้ม' },
    description: {
      en: 'Sunshine in a bottle — sweet, tangy orange soda water with natural citrus notes and lively effervescence.',
      th: 'แสงอาทิตย์ในขวด — โซดาส้มหวานอมเปรี้ยวพร้อมกลิ่นส้มธรรมชาติและความฟู่ฟ่าที่มีชีวิตชีวา',
    },
    price: 35,
    image: '/images/Business Suite_creation_1227778959427604.jpeg',
    color: '#f97316',
    bgColor: '#fff7ed',
    emoji: '🍊',
  },
  {
    id: 'watermelon',
    name: { en: 'Watermelon Wave', th: 'วอเตอร์เมลอนเวฟ' },
    flavor: { en: 'Watermelon', th: 'แตงโม' },
    description: {
      en: 'Cool, refreshing watermelon soda water — like a summer breeze in every sip. Sweet, juicy and irresistibly refreshing.',
      th: 'โซดาแตงโมเย็น สดชื่น เหมือนสายลมฤดูร้อนในทุกจิบ หวานฉ่ำและสดชื่นอย่างต้านทานไม่ได้',
    },
    price: 40,
    image: '/images/Business Suite_creation_1318070056832455.jpeg',
    color: '#f43f5e',
    bgColor: '#fff1f2',
    badge: { en: 'New!', th: 'ใหม่!' },
    emoji: '🍉',
  },
  {
    id: 'yogurt',
    name: { en: 'Yogurt Splash', th: 'โยเกิร์ตสแปลช' },
    flavor: { en: 'Yogurt', th: 'โยเกิร์ต' },
    description: {
      en: 'A unique, creamy yogurt-flavoured soda water — smooth, mildly tangy and surprisingly light. The flavour you never knew you needed.',
      th: 'โซดาโยเกิร์ตรสชาติเฉพาะตัว เนียนนุ่ม เปรี้ยวอ่อนๆ และเบาสบายอย่างน่าประหลาดใจ รสชาติที่คุณไม่เคยรู้ว่าต้องการ',
    },
    price: 40,
    image: '/images/Business Suite_creation_1998462837706119.jpeg',
    color: '#fde68a',
    bgColor: '#fefce8',
    emoji: '🥛',
  },
  {
    id: 'blueberry',
    name: { en: 'Blueberry Blast', th: 'บลูเบอร์รี่บลาสต์' },
    flavor: { en: 'Blueberry', th: 'บลูเบอร์รี่' },
    description: {
      en: 'Deep, rich blueberry soda water packed with antioxidants and natural berry goodness. Bold flavour, light refreshment.',
      th: 'โซดาบลูเบอร์รี่เข้มข้นอุดมด้วยสารต้านอนุมูลอิสระและความดีของเบอร์รี่ธรรมชาติ รสชาติจัดจ้าน ความสดชื่นเบาสบาย',
    },
    price: 45,
    image: '/images/Business Suite_creation_2364619270726901.jpeg',
    color: '#6366f1',
    bgColor: '#eef2ff',
    badge: { en: 'Premium', th: 'พรีเมียม' },
    emoji: '🫐',
  },
  {
    id: 'strawberry',
    name: { en: 'Strawberry Sparkle', th: 'สตรอว์เบอร์รี่สปาร์เคิล' },
    flavor: { en: 'Strawberry', th: 'สตรอว์เบอร์รี่' },
    description: {
      en: 'Bright, vibrant strawberry soda water bursting with real fruit flavour. A fan favourite for good reason — sweet, pink and perfect.',
      th: 'โซดาสตรอว์เบอร์รี่สดใสสว่างที่เต็มไปด้วยรสชาติผลไม้แท้ ที่รักของแฟนๆ ด้วยเหตุผลที่ดี — หวาน ชมพู และสมบูรณ์แบบ',
    },
    price: 40,
    image: '/images/Business Suite_creation_1507717917600431.jpeg',
    color: '#ec4899',
    bgColor: '#fdf2f8',
    emoji: '🍓',
  },
]

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Nattapong S.',
    rating: 5,
    comment: {
      en: 'The Lime Burst is absolutely incredible! I drink it every day now. The carbonation level is perfect — not too much, not too little.',
      th: 'ไลม์เบิร์สต์นั้นยอดเยี่ยมมาก! ฉันดื่มทุกวันแล้ว ระดับความฟู่ฟ่าสมบูรณ์แบบมาก ไม่มากไม่น้อยเกินไป',
    },
    avatar: '🧑‍💼',
    date: '2026-03-15',
    verified: true,
  },
  {
    id: '2',
    name: 'Siriporn T.',
    rating: 5,
    comment: {
      en: 'Watermelon Wave is my absolute summer drink! Love how refreshing it is without being too sweet. The packaging is gorgeous too.',
      th: 'วอเตอร์เมลอนเวฟคือเครื่องดื่มฤดูร้อนของฉัน! ชอบที่มันสดชื่นโดยไม่หวานเกินไป บรรจุภัณฑ์ก็สวยงามมาก',
    },
    avatar: '👩‍🍳',
    date: '2026-03-22',
    verified: true,
  },
  {
    id: '3',
    name: 'James W.',
    rating: 5,
    comment: {
      en: 'Ordered a mixed case and tried all 6 flavours — every single one is fantastic. Blueberry Blast is my top pick. Will definitely reorder!',
      th: 'สั่งกล่องผสมและลองทั้ง 6 รส — ทุกรสยอดเยี่ยมมาก บลูเบอร์รี่บลาสต์เป็นตัวเลือกอันดับหนึ่งของฉัน จะสั่งซ้ำแน่นอน!',
    },
    avatar: '👨‍💻',
    date: '2026-04-01',
    verified: true,
  },
  {
    id: '4',
    name: 'Malee R.',
    rating: 5,
    comment: {
      en: 'Yogurt Splash is unlike anything I\'ve tried before. Creamy yet fizzy and light. Perfect for those who want something different.',
      th: 'โยเกิร์ตสแปลชนั้นแตกต่างจากอะไรที่ฉันเคยลองมา ครีมมี่แต่ฟู่ฟ่าและเบาสบาย เหมาะสำหรับคนที่อยากลองอะไรใหม่',
    },
    avatar: '👩‍🎨',
    date: '2026-04-08',
    verified: true,
  },
  {
    id: '5',
    name: 'Kevin L.',
    rating: 4,
    comment: {
      en: 'Great quality soda water, fast delivery, and the Strawberry Sparkle is divine. Packaging kept everything cold during transit.',
      th: 'โซดาคุณภาพดี จัดส่งรวดเร็ว และสตรอว์เบอร์รี่สปาร์เคิลนั้นวิเศษมาก บรรจุภัณฑ์ช่วยรักษาความเย็นระหว่างการขนส่ง',
    },
    avatar: '🧑‍🚀',
    date: '2026-04-10',
    verified: true,
  },
  {
    id: '6',
    name: 'Pranee C.',
    rating: 5,
    comment: {
      en: 'I run a café and my customers absolutely love these! The Orange Fizz pairs perfectly with our brunch menu. Will be ordering wholesale.',
      th: 'ฉันมีร้านกาแฟและลูกค้าชอบมาก! ออเรนจ์ฟิซเข้ากันได้ดีกับเมนูบรันช์ของเรา จะสั่งแบบขายส่ง',
    },
    avatar: '👩‍🍳',
    date: '2026-04-14',
    verified: true,
  },
]

export const FAQS: FAQ[] = [
  {
    id: '1',
    question: {
      en: 'What flavours does SodaPop offer?',
      th: 'SodaPop มีรสชาติอะไรบ้าง?',
    },
    answer: {
      en: 'SodaPop currently offers six exciting flavours: Lime Burst, Orange Fizz, Watermelon Wave, Yogurt Splash, Blueberry Blast, and Strawberry Sparkle. We are always developing new flavours, so stay tuned!',
      th: 'ปัจจุบัน SodaPop มี 6 รสชาติที่น่าตื่นเต้น ได้แก่ ไลม์เบิร์สต์ ออเรนจ์ฟิซ วอเตอร์เมลอนเวฟ โยเกิร์ตสแปลช บลูเบอร์รี่บลาสต์ และสตรอว์เบอร์รี่สปาร์เคิล เราพัฒนารสชาติใหม่อยู่เสมอ คอยติดตาม!',
    },
  },
  {
    id: '2',
    question: {
      en: 'Are SodaPop drinks sugar-free?',
      th: 'เครื่องดื่ม SodaPop ปราศจากน้ำตาลหรือไม่?',
    },
    answer: {
      en: 'Yes! All SodaPop flavours are zero-sugar, zero-calorie and use only natural fruit essences. They are sweetened with a trace amount of stevia — a natural, plant-derived sweetener with no glycaemic impact.',
      th: 'ใช่! ทุกรสชาติของ SodaPop ไม่มีน้ำตาล ไม่มีแคลอรี่ และใช้เฉพาะน้ำหอมผลไม้ธรรมชาติ หวานด้วยสตีเวียเล็กน้อย — สารให้ความหวานธรรมชาติจากพืชที่ไม่มีผลต่อน้ำตาลในเลือด',
    },
  },
  {
    id: '3',
    question: {
      en: 'How do I place a bulk / wholesale order?',
      th: 'ฉันจะสั่งซื้อจำนวนมาก/ขายส่งได้อย่างไร?',
    },
    answer: {
      en: 'For wholesale and bulk orders (12 bottles or more), please use our contact form or reach out directly via Line OA or WhatsApp. We offer special pricing for cafés, restaurants, offices, and event organisers.',
      th: 'สำหรับการสั่งซื้อขายส่งและจำนวนมาก (12 ขวดขึ้นไป) โปรดใช้แบบฟอร์มติดต่อของเราหรือติดต่อโดยตรงผ่าน Line OA หรือ WhatsApp เรามีราคาพิเศษสำหรับร้านกาแฟ ร้านอาหาร สำนักงาน และผู้จัดงาน',
    },
  },
  {
    id: '4',
    question: {
      en: 'How long does delivery take?',
      th: 'การจัดส่งใช้เวลานานแค่ไหน?',
    },
    answer: {
      en: 'Standard delivery within Bangkok takes 1–2 business days. Nationwide delivery takes 2–4 business days. Same-day delivery is available in select Bangkok areas for orders placed before 12:00 noon.',
      th: 'การจัดส่งมาตรฐานภายในกรุงเทพฯ ใช้เวลา 1–2 วันทำการ การจัดส่งทั่วประเทศใช้เวลา 2–4 วันทำการ มีบริการจัดส่งภายในวันเดียวกันในพื้นที่กรุงเทพฯ บางส่วนสำหรับคำสั่งซื้อก่อน 12.00 น.',
    },
  },
  {
    id: '5',
    question: {
      en: 'What is your return policy?',
      th: 'นโยบายการคืนสินค้าของคุณคืออะไร?',
    },
    answer: {
      en: 'If your order arrives damaged or incorrect, we will replace it at no cost. Please contact us within 48 hours of delivery with a photo of the issue. We cannot accept returns on opened beverages for hygiene reasons.',
      th: 'หากสินค้าของคุณมาถึงพร้อมความเสียหายหรือไม่ถูกต้อง เราจะเปลี่ยนให้โดยไม่มีค่าใช้จ่าย โปรดติดต่อเราภายใน 48 ชั่วโมงหลังจัดส่งพร้อมรูปถ่ายของปัญหา เราไม่สามารถรับคืนเครื่องดื่มที่เปิดแล้วได้เพื่อเหตุผลด้านสุขอนามัย',
    },
  },
  {
    id: '6',
    question: {
      en: 'Are SodaPop drinks suitable for children?',
      th: 'เครื่องดื่ม SodaPop เหมาะสำหรับเด็กหรือไม่?',
    },
    answer: {
      en: 'SodaPop is made with natural ingredients and no artificial colours, making it a great alternative to sugary soft drinks for children. The carbonation level is gentle and suitable for all ages. However, we recommend parental guidance for children under 3.',
      th: 'SodaPop ทำจากส่วนผสมธรรมชาติและไม่มีสีสังเคราะห์ ทำให้เป็นทางเลือกที่ดีแทนเครื่องดื่มอัดลมที่มีน้ำตาลสำหรับเด็ก ระดับความฟู่ฟ่าอ่อนโยนและเหมาะสำหรับทุกวัย อย่างไรก็ตามเราแนะนำให้ผู้ปกครองดูแลเด็กอายุต่ำกว่า 3 ปี',
    },
  },
]

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'single',
    name: { en: 'Single Can', th: 'ซื้อทีละกระป๋อง' },
    price: 45,
    unit: { en: '/ can', th: '/ กระป๋อง' },
    description: {
      en: 'Try any flavour, no commitment. Perfect for first-timers.',
      th: 'ลองรสชาติใดก็ได้ ไม่ผูกมัด เหมาะสำหรับผู้ที่ลองครั้งแรก',
    },
    features: [
      { en: 'Choose any 1 flavour', th: 'เลือกรสชาติใดก็ได้ 1 รส' },
      { en: '330 ml per can', th: '330 มล. ต่อกระป๋อง' },
      { en: 'Standard delivery', th: 'จัดส่งมาตรฐาน' },
      { en: 'No minimum order', th: 'ไม่มีขั้นต่ำ' },
    ],
    highlighted: false,
  },
  {
    id: 'bundle',
    name: { en: '6-Pack Bundle', th: 'แพ็ค 6 กระป๋อง' },
    price: 240,
    unit: { en: '/ 6 cans', th: '/ 6 กระป๋อง' },
    description: {
      en: 'Mix your favourite flavours. Best value for regular drinkers.',
      th: 'ผสมรสชาติที่คุณชอบ ราคาคุ้มค่าที่สุดสำหรับผู้ดื่มประจำ',
    },
    features: [
      { en: 'Mix any 6 flavours', th: 'ผสมได้ 6 รสชาติ' },
      { en: '330 ml per can', th: '330 มล. ต่อกระป๋อง' },
      { en: 'Save ฿30 vs singles', th: 'ประหยัด ฿30 เทียบกับซื้อเดี่ยว' },
      { en: 'Free standard delivery', th: 'จัดส่งฟรี' },
      { en: 'Priority packing', th: 'จัดแพ็คอย่างดี' },
    ],
    highlighted: true,
    badge: { en: 'Most Popular', th: 'ยอดนิยม' },
  },
  {
    id: 'wholesale',
    name: { en: 'Wholesale Case', th: 'ซื้อส่งยกลัง' },
    price: 420,
    unit: { en: '/ 12 cans', th: '/ 12 กระป๋อง' },
    description: {
      en: 'For cafés, offices, and event planners. Biggest savings.',
      th: 'สำหรับร้านกาแฟ สำนักงาน และผู้จัดงาน ประหยัดสูงสุด',
    },
    features: [
      { en: 'Mix any 12 flavours', th: 'ผสมได้ 12 รสชาติ' },
      { en: '330 ml per can', th: '330 มล. ต่อกระป๋อง' },
      { en: 'Save ฿120 vs singles', th: 'ประหยัด ฿120 เทียบกับซื้อเดี่ยว' },
      { en: 'Free express delivery', th: 'จัดส่งด่วนฟรี' },
      { en: 'Invoice & receipt', th: 'ใบแจ้งหนี้และใบเสร็จ' },
      { en: 'Dedicated support line', th: 'สายสนับสนุนเฉพาะ' },
    ],
    highlighted: false,
    badge: { en: 'Best Value', th: 'คุ้มค่าที่สุด' },
  },
]
