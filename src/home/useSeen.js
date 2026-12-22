import { onMounted, onUnmounted, ref } from 'vue'
// True while the element is on screen, so moving ink rests when nobody can see it
export function useSeen(el) {
  const seen = ref(false)
  let o
  onMounted(() => { o = new IntersectionObserver(([e]) => { seen.value = e.isIntersecting }); o.observe(el.value) })
  onUnmounted(() => o?.disconnect())
  return seen
}
