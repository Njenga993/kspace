import { ref } from 'vue'

const KEY = 'kspace-theme'
const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }
export const theme = ref(read() === 'light' ? 'light' : 'dark')
const apply = () => { document.documentElement.dataset.theme = theme.value }
apply()

/* The new theme opens as a circle from the button, where the browser supports it */
export function switchTheme(e) {
  const change = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    apply()
    try { localStorage.setItem(KEY, theme.value) } catch { /* private window: works until reload */ }
  }
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  const r = e.currentTarget.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(change).ready.then(() => {
    document.documentElement.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 520, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' })
  }).catch(() => {})
}
