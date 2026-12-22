<template>
  <section id="about" class="sec wrap about">
    <div class="hang"><figure ref="card" @pointermove="tilt" @pointerleave="rest">
      <i class="slot" aria-hidden="true"></i>
      <img :src="portrait" alt="Kelvin Kamau in a cap, looking to the side" width="900" height="822" loading="lazy" />
      <figcaption><div><b>Kelvin Kamau</b><span>Developer and digital manager</span></div><time>{{ clock }}<small>Nairobi</small></time></figcaption>
    </figure></div>
    <div>
      <h2>I work where the software gets used</h2>
      <p class="big">At Nyakazi Organics I run the online shop, the branding and the point-of-sale system. The team sells with what I build, so I hear quickly what works and what doesn’t.</p>
      <p>Outside that role I take on freelance projects for NGOs, shops and growing companies in East Africa, from the first sketch to the live site.</p>
      <dl><dt>Studied</dt><dd>BSc Information Science, Meru University of Science and Technology, 2020 to 2024</dd><dt>Speaks</dt><dd>English and Kiswahili</dd><dt>Off the clock</dt><dd>Football, gaming, music and a good book</dd><dt>Open to</dt><dd>Full-time roles, contracts and freelance projects</dd></dl>
      <div class="acts"><a class="btn fill" :href="contact.resume" target="_blank" rel="noopener">Open my résumé</a><a class="btn line" href="#contact">Get in touch</a></div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import portrait from '../img/portrait.webp'
import { contact } from '../data.js'
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Nairobi', hour: '2-digit', minute: '2-digit' })
const clock = ref(fmt.format(new Date())), card = ref(null)
let timer
onMounted(() => { timer = setInterval(() => { clock.value = fmt.format(new Date()) }, 10000) })
onUnmounted(() => clearInterval(timer))
/* The ID card swings from its lanyard slot as the mouse passes */
function tilt(e) {
  if (e.pointerType === 'touch') return
  const r = card.value.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
  card.value.style.transform = `rotateY(${x * 13}deg) rotateX(${-y * 9}deg) rotateZ(${x * 1.6}deg)`
}
const rest = () => { card.value.style.transform = '' }
</script>

<style scoped>
.about { display: grid; grid-template-columns: minmax(0, 420px) minmax(0, 1fr); gap: 50px clamp(40px, 8vw, 130px); align-items: center; }
.hang { perspective: 900px; } figure { margin: 0; padding: 16px; border: 1px solid var(--line); border-radius: 22px; background: var(--panel); transform-origin: 50% 0; transition: transform 0.3s ease-out; }
.slot { display: block; width: 74px; height: 12px; margin: 2px auto 16px; border: 1px solid var(--line); border-radius: 6px; background: var(--bg); } img { display: block; width: 100%; height: auto; aspect-ratio: 0.92; object-fit: cover; object-position: 60% 0; border-radius: 10px; filter: grayscale(1); }
figcaption { display: flex; justify-content: space-between; gap: 14px; padding: 16px 4px 4px; line-height: 1.35; } b { display: block; font-size: 21px; font-weight: 800; letter-spacing: -0.02em; } figcaption span, small { color: var(--soft); font-size: 16px; } time { font-size: 21px; font-weight: 700; text-align: right; color: var(--accent); } small { display: block; font-weight: 400; }
.big { margin: 28px 0 16px; font-size: clamp(19px, 1.6vw, 23px); line-height: 1.5; } p { max-width: 60ch; }
dl { display: grid; grid-template-columns: 130px 1fr; margin: 30px 0; border-top: 1px solid var(--line); } dt, dd { margin: 0; padding: 12px 0; border-bottom: 1px solid var(--line); } dt { color: var(--soft); } .acts { display: flex; flex-wrap: wrap; gap: 12px; }
@media (max-width: 860px) { .about { grid-template-columns: minmax(0, 1fr); } .hang { max-width: 420px; } } @media (max-width: 480px) { dl { grid-template-columns: 118px 1fr; } }
</style>
