import { computed } from 'vue'

export type Theme = 'dark' | 'light'

// The site's colour theme: the original black look, or a light warm-paper look.
export const useTheme = () => {
  const theme = useState<Theme>('theme', () => 'dark')
  const isLight = computed(() => theme.value === 'light')

  const setTheme = (next: Theme) => {
    theme.value = next
    // Remember the visitor's choice for their next visit.
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Private browsing can block storage; the switch still works for this visit.
    }
  }

  const toggleTheme = () => setTheme(theme.value === 'dark' ? 'light' : 'dark')

  return { theme, isLight, setTheme, toggleTheme }
}
