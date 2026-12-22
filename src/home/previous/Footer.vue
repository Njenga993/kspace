<template>
  <footer>
    <div class="wrap top">
      <div><p class="bye">Thanks for scrolling all the way down.</p><p class="nums">Call or WhatsApp <a v-for="n in contact.phones" :key="n.tel" :href="`tel:${n.tel}`">{{ n.show }}</a></p></div>
      <nav aria-label="Footer"><a v-for="[id, t] in nav" :key="id" :href="`#${id}`">{{ t }}</a></nav>
      <nav aria-label="Elsewhere"><a :href="contact.github" target="_blank" rel="noopener">GitHub</a><a :href="contact.linkedin" target="_blank" rel="noopener">LinkedIn</a><a :href="contact.x" target="_blank" rel="noopener">X</a><a :href="contact.resume" target="_blank" rel="noopener">Résumé</a></nav>
      <a class="up" href="#top"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 11.500 12 4.500l7 7" /></svg>Back to the top</a>
    </div>
    <p class="wrap small">© {{ new Date().getFullYear() }} Kelvin Kamau. Designed and built in Nairobi.</p>
    <div class="word" aria-hidden="true" @pointermove="wave" @pointerleave="still">
      <span v-for="(l, i) in 'Kspace'" :key="i" ref="letters" :style="{ '--i': i }">{{ l }}</span>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { contact, nav } from '../data.js'
const letters = ref([])
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
/* Letters lift as the mouse runs along them, like keys on a piano */
function wave(e) {
  if (calm || e.pointerType === 'touch') return
  const w = e.currentTarget.clientWidth
  for (const el of letters.value) {
    const near = Math.max(0, 1 - Math.abs(e.clientX - (el.offsetLeft + el.offsetWidth / 2)) / (w * 0.22))
    el.style.transform = `translateY(${-near * 11}%)`
  }
}
const still = () => letters.value.forEach(el => { el.style.transform = '' })
</script>

<style scoped>
footer { background: var(--orange); color: #1a1a1a; overflow: hidden; --accent: #1a1a1a; } .top { display: grid; grid-template-columns: 1.7fr 1fr 1fr auto; gap: 34px clamp(24px, 5vw, 80px); align-items: start; padding-top: clamp(56px, 9vh, 100px); }
.bye { max-width: 9em; font-size: clamp(30px, 3.5vw, 52px); font-weight: 900; line-height: 1.02; letter-spacing: -0.045em; } nav { display: flex; flex-direction: column; align-items: flex-start; } nav a { padding: 5px 0; font-size: 19px; font-weight: 650; text-decoration: none; } nav a:hover { text-decoration: underline 3px; }
.up { display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 24px 0 20px; border-radius: 999px; background: #1a1a1a; color: #fff; font-weight: 700; text-decoration: none; transition: background 0.18s, color 0.18s; } .up svg { width: 20px; fill: none; stroke: currentColor; stroke-width: 2.600; transition: transform 0.25s cubic-bezier(0.3, 1.6, 0.5, 1); } .up:hover { background: #fff; color: #1a1a1a; } .up:hover svg { transform: translateY(-5px); }
div > .nums { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 20px; font-weight: 500; } .nums a { font-weight: 700; }
.small { padding-top: 40px; font-weight: 500; }
.word { position: relative; display: flex; justify-content: center; height: 26vw; margin-top: 3vw; padding-right: 2vw; font-size: 29vw; font-weight: 900; line-height: 0.88; letter-spacing: -0.065em; user-select: none; } .word span { position: relative; transition: transform 0.35s cubic-bezier(0.3, 1.3, 0.5, 1); }
@media (max-width: 900px) { .top { grid-template-columns: 1fr 1fr; } .top > div { grid-column: 1 / -1; } .bye { max-width: none; } .up { grid-column: 1 / -1; justify-self: start; } .word { margin-top: 10vw; } }
</style>
