<template>
  <footer><div ref="box" class="end">
    <InkCard :tint="tint" :on="seen" :w="900" :h="440" :dim="0.6" />
    <div class="top">
      <div><p class="bye">Thanks for scrolling all the way down.</p><a class="up" href="#top">Back to the top<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 11.500 12 4.500l7 7" /></svg></a></div>
      <nav aria-label="Footer"><a v-for="[id, t] in nav" :key="id" :href="`#${id}`">{{ t }}</a></nav>
      <nav aria-label="Elsewhere"><a :href="contact.github" target="_blank" rel="noopener">GitHub</a><a :href="contact.linkedin" target="_blank" rel="noopener">LinkedIn</a><a :href="contact.x" target="_blank" rel="noopener">X</a><a :href="contact.resume" target="_blank" rel="noopener">Résumé</a></nav>
      <nav aria-label="Call"><a v-for="n in contact.phones" :key="n.tel" :href="`tel:${n.tel}`" :aria-label="`Call ${n.show}`">{{ n.show }}</a><a :href="`mailto:${contact.email}`">Email me</a></nav>
    </div>
    <div class="word" aria-hidden="true" @pointermove="wave" @pointerleave="still"><span v-for="(l, i) in 'Kspace'" :key="i" ref="letters" :class="{ k: !i }"><Logo v-if="!i" :key="seen" /><template v-else>{{ l }}</template></span></div>
  </div><p class="small">© {{ new Date().getFullYear() }} Kelvin Kamau. Designed and built in Nairobi.</p></footer>
</template>

<script setup>
import { ref } from 'vue'
import { contact, menus, nav } from './data.js'
import InkCard from './InkCard.vue'
import Logo from './Logo.vue'
import { useSeen } from './useSeen.js'
const letters = ref([]), box = ref(null), seen = useSeen(box), tint = menus[0].tint
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
/* Letters lift as the mouse runs along them, like keys on a piano */
function wave(e) {
  if (calm || e.pointerType === 'touch') return
  const r = e.currentTarget.getBoundingClientRect()
  for (const el of letters.value) {
    const near = Math.max(0, 1 - Math.abs(e.clientX - r.left - (el.offsetLeft + el.offsetWidth / 2)) / (r.width * 0.22))
    el.style.transform = `translateY(${-near * 11}%)`
  }
}
const still = () => letters.value.forEach(el => { el.style.transform = '' })
</script>

<style scoped>
footer { padding: 0 3vw 22px; } .end { position: relative; isolation: isolate; overflow: hidden; border-radius: 27px; background: #7a2f08; color: #fff; --accent: #fff; } .end > :not(canvas) { position: relative; z-index: 1; }
.top { display: grid; grid-template-columns: 1.8fr repeat(3, auto); gap: 34px clamp(30px, 5.500vw, 90px); padding: clamp(30px, 4vw, 60px) clamp(24px, 4vw, 60px) 0; } .bye { max-width: 11em; margin-bottom: 26px; font-size: clamp(30px, 3.400vw, 50px); font-weight: 680; line-height: 1.06; letter-spacing: -0.046em; }
nav { display: flex; flex-direction: column; align-items: flex-start; } nav a { padding: 6px 0; font-size: 18px; font-weight: 600; text-decoration: none; white-space: nowrap; } nav a:hover { text-decoration: underline 2px; }
.up { display: inline-flex; align-items: center; gap: 11px; min-height: 54px; padding: 0 26px; border-radius: 999px; background: #fff; color: #1a1a1a; font-weight: 650; text-decoration: none; transition: background 0.18s, color 0.18s; } .up:hover { background: #1a1a1a; color: #fff; } .up svg { width: 18px; fill: none; stroke: currentColor; stroke-width: 2.200; stroke-linecap: round; stroke-linejoin: round; transition: transform 0.2s; } .up:hover svg { transform: translateY(-4px); }
.word { display: flex; justify-content: center; height: 23.500vw; margin-top: 2vw; font-size: 26vw; font-weight: 680; line-height: 0.95; letter-spacing: -0.06em; user-select: none; } .word span { position: relative; transition: transform 0.35s cubic-bezier(0.3, 1.3, 0.5, 1); }
.k { align-self: flex-start; margin-right: 0.045em; } .k :deep(svg) { height: 0.728em; margin-top: 0.112em; } /* the logo stands in for the K, exactly as tall as a capital letter */
.small { padding: 22px 12px 0; color: var(--soft); text-align: center; }
@media (max-width: 900px) { .top { grid-template-columns: repeat(3, auto); justify-content: space-between; gap: 30px 14px; } .top > div { grid-column: 1 / -1; } nav a { font-size: 16.500px; } .word { margin-top: 9vw; } }
</style>
