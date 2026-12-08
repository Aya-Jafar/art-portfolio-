// All the words on the site, in English and Arabic.
// To change any wording, edit it here; the page picks it up automatically.

export type Lang = 'en' | 'ar'

const en = {
  name: 'Aya Jaffar',
  nav: { about: 'About', works: 'Works', contact: 'Contact' },
  switchTo: 'AR',
  switchLabel: 'Switch to Arabic',
  themeToLight: 'Switch to light theme',
  themeToDark: 'Switch to dark theme',
  years: '2020 – present',
  hero: {
    eyebrow: 'Portfolio',
    line1: 'A personal',
    line2: 'art gallery',
    cta: 'See the works',
  },
  about: {
    eyebrow: 'About',
    lead1:
      'My work is inspired by Post-Impressionist painting. I like to capture moments when people lean on each other, moments full of love and coziness.',
    lead2:
      'I work in oil pastels, with bright, vivid colors, so people feel cozy and comforted when they look at my art.',
  },
  works: {
    title: 'Works',
    allTitle: 'All works',
    medium: 'Oil pastel',
    seeAll: 'See all works',
    back: 'Back to home',
    view: 'View',
  },
  contact: {
    heading: 'Commissions, exhibitions & residencies',
    instagram: 'Instagram',
  },
  lightbox: { close: 'Close', prev: 'Previous painting', next: 'Next painting' },
}

const ar: typeof en = {
  name: 'آية جعفر',
  nav: { about: 'نبذة', works: 'الأعمال', contact: 'تواصل' },
  switchTo: 'EN',
  switchLabel: 'التبديل إلى الإنجليزية',
  themeToLight: 'التبديل إلى الوضع الفاتح',
  themeToDark: 'التبديل إلى الوضع الداكن',
  years: '٢٠٢٠ – حتى الآن',
  hero: {
    eyebrow: 'معرض أعمال',
    line1: 'معرض فني',
    line2: 'شخصي',
    cta: 'شاهد الأعمال',
  },
  about: {
    eyebrow: 'نبذة',
    lead1:
      'أعمالي مستوحاة من فن ما بعد الانطباعية. أحب أن ألتقط اللحظات التي يستند فيها الناس بعضهم إلى بعض، لحظات مليئة بالحب والدفء.',
    lead2:
      'أرسم بألوان الباستيل الزيتي، بألوان زاهية ومشرقة، ليشعر الناس بالدفء والطمأنينة حين ينظرون إلى أعمالي.',
  },
  works: {
    title: 'الأعمال',
    allTitle: 'جميع الأعمال',
    medium: 'باستيل زيتي',
    seeAll: 'عرض جميع الأعمال',
    back: 'العودة إلى الرئيسية',
    view: 'عرض',
  },
  contact: {
    heading: 'الأعمال حسب الطلب، والمعارض، والإقامات الفنية',
    instagram: 'إنستغرام',
  },
  lightbox: { close: 'إغلاق', prev: 'اللوحة السابقة', next: 'اللوحة التالية' },
}

export const messages = { en, ar }

// Numbers in each language's own digits (٤٠ in Arabic).
export const formatNumber = (n: number, lang: Lang) => (lang === 'ar' ? n.toLocaleString('ar-EG') : String(n))

// "40 paintings" / "٤٠ لوحة", following Arabic counting rules.
export const paintingsLabel = (n: number, lang: Lang) => {
  if (lang === 'en') return `${n} ${n === 1 ? 'painting' : 'paintings'}`
  if (n === 1) return 'لوحة واحدة'
  if (n === 2) return 'لوحتان'
  return `${formatNumber(n, lang)} ${n <= 10 ? 'لوحات' : 'لوحة'}`
}

// "28 more paintings" / "٢٨ لوحة أخرى".
export const moreLabel = (n: number, lang: Lang) => {
  if (lang === 'en') return `${n} more ${n === 1 ? 'painting' : 'paintings'}`
  if (n === 1) return 'لوحة أخرى'
  if (n === 2) return 'لوحتان أخريان'
  return `${formatNumber(n, lang)} ${n <= 10 ? 'لوحات أخرى' : 'لوحة أخرى'}`
}
