<template>
  <section ref="hero" class="hero" :class="{ in: ready }" @pointermove="move" @pointerleave="active = false">
    <div class="stage">
      <h1 aria-label="I build software businesses actually use."><span v-for="(line, i) in lines" :key="i" class="line" aria-hidden="true"><span v-for="(w, j) in line" :key="j" class="word"><span v-for="l in w" :key="l.i" :style="{ '--i': l.i }">{{ l.c }}</span></span></span></h1>
      <!-- the torch: a white disc that turns the headline orange wherever it passes -->
      <div class="disc" aria-hidden="true"><div class="h1"><span v-for="(line, i) in lines" :key="i" class="line"><span v-for="(w, j) in line" :key="j" class="word"><span v-for="l in w" :key="l.i" :style="{ '--i': l.i }">{{ l.c }}</span></span></span></div></div>

      <div class="man">
        <img ref="body" class="me" :src="kelvin" alt="Kelvin Kamau smiling with his arms open" width="1225" height="958" />
        <button v-for="(id, side) in hands" :key="id" :ref="el => { if (el) tiles[id] = el }" type="button" class="tile" :class="side ? 'right' : 'left'" :aria-label="`${by[id].name}: look inside`" @click="$emit('open', id)">
          <span class="float"><img :src="by[id].image" alt="" width="1400" height="686" /><b>{{ by[id].name }}</b></span>
        </button>
      </div>
      <button class="throw" type="button" :aria-disabled="busy" @click="toss">Throw me another project</button>
      <p class="sr" role="status">{{ said }}</p>
    </div>
    <div class="dock"><div class="wrap"><p>I’m Kelvin Kamau, a full-stack developer in Nairobi. I design, build and launch the systems shops, NGOs and growing companies run on.</p><div class="acts"><a class="btn fill" href="#contact">Start a project</a><a class="btn line" href="#projects">See all my work</a></div></div></div>
  </section>
</template>

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import kelvin from './img/kelvin-arms.webp'
import { projects } from './data.js'
defineEmits(['open'])

let n = 0
const lines = ['I build software', 'businesses actually use.'].map(t => t.split(' ').map(w => [...w].map(c => ({ c, i: n++ }))))
const by = Object.fromEntries(projects.map(p => [p.id, p]))
const ids = projects.map(p => p.id)
const hands = ref(['sellsync', 'uwanjaos']) // left palm, right palm
const tiles = {}, body = ref(null), hero = ref(null), ready = ref(false), busy = ref(false), said = ref('')
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

/* One throw: left palm to right palm in an arc, the right one leaves, a new one comes up on the left */
let upNext = ids.indexOf('nyakazi')
async function toss() {
  if (busy.value) return
  busy.value = true
  const [l, r] = hands.value
  while (hands.value.includes(ids[upNext])) upNext = (upNext + 1) % ids.length
  const fresh = ids[upNext]; upNext = (upNext + 1) % ids.length
  if (!calm) {
    const a = tiles[l].getBoundingClientRect(), b = tiles[r].getBoundingClientRect(), dx = b.left - a.left, up = a.height * 1.35
    const arc = Array.from({ length: 17 }, (_, i) => { const t = i / 16, h = 4 * t * (1 - t); return { transform: `translate(${dx * t}px, ${-up * h}px) rotate(${360 * t}deg) scale(${1 - 0.5 * h})` } })
    body.value.animate([{ transform: 'none' }, { transform: 'translateY(3%)', offset: 0.25 }, { transform: 'translateY(-1%)', offset: 0.6 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' })
    tiles[r].animate([{ transform: 'none' }, { transform: 'translate(35%, -30%) rotate(8deg)', offset: 0.3 }, { transform: 'translate(120%, 330%) rotate(50deg)' }], { duration: 640, easing: 'ease-in', fill: 'forwards' })
    await tiles[l].animate(arc, { duration: 820, easing: 'cubic-bezier(0.35, 0.1, 0.65, 0.9)', fill: 'forwards' }).finished
    tiles[l].getAnimations().forEach(x => x.cancel())
  }
  hands.value = [fresh, l]
  said.value = `${by[fresh].name} and ${by[l].name}`
  await nextTick()
  if (!calm) await tiles[fresh].animate([{ transform: 'translateY(260%) rotate(-24deg)' }, { transform: 'translateY(-14%) rotate(4deg)', offset: 0.7 }, { transform: 'none' }], { duration: 480, easing: 'ease-out' }).finished
  busy.value = false
}

const REST = innerWidth <= 860 ? 0.72 : 0.67
/* The disc rests behind Kelvin and follows the mouse when there is one */
let active = false, tx = 0.5, ty = 0, x = 0.5, y = REST, raf = 0, io
function move(e) {
  if (e.pointerType === 'touch') return
  const r = hero.value.firstElementChild.getBoundingClientRect()
  active = true; tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height
}
function loop() {
  x += ((active ? tx : 0.5) - x) * 0.08; y += ((active ? ty : REST) - y) * 0.08
  const s = hero.value.style
  s.setProperty('--x', `${(x * 100).toFixed(2)}%`); s.setProperty('--y', `${(y * 100).toFixed(2)}%`); s.setProperty('--lean', (x - 0.5).toFixed(3))
  raf = requestAnimationFrame(loop)
}
onMounted(() => {
  requestAnimationFrame(() => { ready.value = true })
  if (calm) return
  io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop) })
  io.observe(hero.value)
})
onUnmounted(() => { io?.disconnect(); cancelAnimationFrame(raf) })
</script>

<style scoped>
.hero { --x: 50%; --y: 67%; --lean: 0; --size: min(7vw, 11.6svh); display: flex; flex-direction: column; min-height: 100svh; background: var(--orange); color: #1a1a1a; }
.stage { position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; overflow: hidden; --accent: #1a1a1a; }
h1, .h1 { width: 100%; margin: 0; padding-top: 92px; text-align: center; font-size: var(--size); font-weight: 900; line-height: 0.98; letter-spacing: -0.055em; } .line { display: flex; justify-content: center; flex-wrap: wrap; column-gap: 0.24em; }
.word { display: inline-block; overflow: hidden; padding: 0.02em 0.06em 0.16em; margin: -0.02em -0.06em -0.16em; white-space: nowrap; } .word span { display: inline-block; transform: translateY(118%); transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: calc(var(--i) * 16ms); } .in .word span { transform: none; }
.disc { position: absolute; inset: 0; background: #fff6f0; color: #d94300; clip-path: circle(min(17vw, 31svh) at var(--x) var(--y)); }
.man { position: relative; flex: 1 0 auto; width: min(56vw, max(400px, (100svh - 92px - var(--size) * 2 - 140px) * 1.38)); aspect-ratio: 1225 / 880; margin-top: auto; transform: translateX(calc(var(--lean) * -22px)); max-height: 100%; }
.me { position: absolute; left: 0; bottom: -9%; width: 100%; height: auto; translate: 0 104%; transition: translate 0.9s 0.25s cubic-bezier(0.16, 1, 0.3, 1); pointer-events: none; } .in .me { translate: 0 0; }
.tile { position: absolute; bottom: 22.5%; width: 47%; padding: 0; border: 0; background: none; text-align: left; cursor: pointer; opacity: 0; transition: opacity 0.3s 0.9s; } .in .tile { opacity: 1; } .left { right: 80%; } .right { left: 80%; }
.float { display: block; border-radius: 12px; background: #1a1a1a; color: #fff; overflow: hidden; animation: float 2.6s ease-in-out infinite alternate; transition: scale 0.25s; } .right .float { animation-delay: -1.3s; } .tile:hover .float { scale: 1.05; } .float img { display: block; width: 100%; height: auto; aspect-ratio: 1.9; object-fit: cover; object-position: 50% 0; } .float b { display: block; padding: 10px 15px 12px; font-size: 18px; font-weight: 750; letter-spacing: -0.015em; line-height: 1.2; } @keyframes float { from { transform: translateY(3px); } to { transform: translateY(-9px); } }
.tile:focus-visible { outline-offset: 12px; border-radius: 12px; }
.throw { position: absolute; bottom: 22px; left: 50%; translate: -50% 0; min-height: 52px; padding: 0 26px; border: 0; border-radius: 999px; background: #fff; color: #1a1a1a; font-weight: 750; white-space: nowrap; cursor: pointer; transition: background 0.18s, color 0.18s, scale 0.12s; } .throw:hover { background: #1a1a1a; color: #fff; } .throw:active { scale: 0.95; }
.dock { background: var(--bg); color: var(--text); } .dock .wrap { display: flex; justify-content: space-between; align-items: center; gap: 24px 60px; padding: 24px 0; } .dock p { max-width: 62ch; font-size: 18px; line-height: 1.5; } .acts { display: flex; flex: none; gap: 12px; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 860px) {
  .hero { --y: 72%; --size: min(12.4vw, 8.4svh); } h1, .h1 { padding-top: 96px; } .man { width: min(82vw, 62svh); margin-top: 118px; } .disc { clip-path: circle(38vw at var(--x) var(--y)); } .tile { width: 46%; bottom: 29%; } .left { right: 63%; } .right { left: 63%; } .tile { bottom: 74%; } .left { bottom: 70%; } .right { bottom: 70%; } .float b { padding: 7px 10px 9px; font-size: 15px; }
  .dock .wrap { flex-direction: column; align-items: flex-start; padding: 28px 0 34px; } .acts { flex-wrap: wrap; }
}
</style>
