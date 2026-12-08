// Restores the theme the visitor chose last time, before the page is shown.
export default defineNuxtPlugin(() => {
  const { theme } = useTheme()
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark' || saved === 'light') theme.value = saved
  } catch {
    // Storage unavailable: start in the dark theme.
  }
})
