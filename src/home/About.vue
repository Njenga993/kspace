<template>
  <section id="about" class="sec wrap">
    <div class="k-head"><h2>I work where the software gets used</h2><p>I ran the shop and the till system at Nyakazi Organics, and won Kagoo its first paying customer in Kenya. So I build with the people selling, buying and serving in mind.</p></div>
    <div class="k-box about">
      <figure class="k-in"><img :src="portrait" alt="Kelvin Kamau in a cap, looking to the side" width="900" height="822" loading="lazy" /><figcaption><span class="k-chip">Kelvin Kamau</span><time class="k-chip">{{ clock }} in Nairobi</time></figcaption></figure>
      <div class="side">
        <p class="big">Now I work independently. I’m building UwanjaOS, and I take on websites and remote support for NGOs, shops and growing companies.</p>
        <div class="facts"><div v-for="f in facts" :key="f[1]" class="k-item"><i class="k-tile" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="glyph[f[0]]" /></svg></i><p><b>{{ f[1] }}</b><span>{{ f[2] }}</span></p></div></div>
        <a class="k-more" :href="contact.resume" target="_blank" rel="noopener">Open my résumé<svg viewBox="0 0 24 24" aria-hidden="true"><path :d="glyph.arrow" /></svg></a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import portrait from './img/portrait.webp'
import { contact } from './data.js'
import { glyph } from './glyph.js'
const facts = [
  ['study', 'Studied', 'BSc Information Science, Meru University of Science and Technology, 2020 to 2024'],
  ['bag', 'Open to', 'Developer jobs, internships, fellowships and freelance work, on site or remote'],
  ['chat', 'Speaks', 'English and Kiswahili'],
  ['ball', 'Off the clock', 'Football, gaming, music and a good book'],
]
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Nairobi', hour: '2-digit', minute: '2-digit' })
const clock = ref(fmt.format(new Date()))
let timer
onMounted(() => { timer = setInterval(() => { clock.value = fmt.format(new Date()) }, 10000) })
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.about { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr); gap: 14px; } figure { margin: 0; min-height: 520px; background: #1a1a1a; } img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 60% 0; filter: grayscale(1) contrast(1.05) brightness(0.9); transition: filter 0.45s; } figure:hover img { filter: none; }
figcaption { position: absolute; inset: auto 14px 14px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
.side { display: flex; flex-direction: column; } .big { padding: clamp(18px, 2.600vw, 34px) 12px clamp(18px, 2.200vw, 28px); font-size: clamp(21px, 1.900vw, 27px); font-weight: 550; line-height: 1.38; letter-spacing: -0.02em; } .facts { flex: 1; display: grid; align-content: center; gap: 2px; padding-bottom: 12px; }
@media (max-width: 860px) { .about { grid-template-columns: minmax(0, 1fr); } figure { min-height: 0; aspect-ratio: 0.95; } }
</style>
