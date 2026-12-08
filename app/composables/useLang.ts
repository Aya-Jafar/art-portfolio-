import { computed } from 'vue'
import { messages, type Lang } from '~/data/i18n'

// The site's current language and its words. `t` holds the text for that language.
export const useLang = () => {
  const lang = useState<Lang>('lang', () => 'en')
  const t = computed(() => messages[lang.value])
  const isArabic = computed(() => lang.value === 'ar')

  const setLang = (next: Lang) => {
    lang.value = next
    // Remember the visitor's choice for their next visit.
    try {
      localStorage.setItem('lang', next)
    } catch {
      // Private browsing can block storage; the switch still works for this visit.
    }
  }

  const toggleLang = () => setLang(lang.value === 'en' ? 'ar' : 'en')

  return { lang, t, isArabic, setLang, toggleLang }
}
