// Restores the language the visitor chose last time, before the page is shown.
export default defineNuxtPlugin(() => {
  const { lang } = useLang()
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'ar') lang.value = saved
  } catch {
    // Storage unavailable: start in English.
  }
})
