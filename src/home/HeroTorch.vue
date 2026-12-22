<template>
  <section ref="hero" class="hero" :class="{ in: ready }" @pointermove="move" @pointerleave="active = false">
    <div class="photo" aria-hidden="true"><img class="grey" :src="grey" alt="" /><div class="wash"></div><img class="colour" :src="photo" alt="" /><i class="ring"></i></div>
    <div class="wrap body">
      <div class="say">
        <h1 aria-label="I build software businesses actually use."><span v-for="(w, i) in words" :key="i" class="word" aria-hidden="true"><span v-for="l in w" :key="l.i" :style="{ '--i': l.i }">{{ l.c }}</span></span></h1>
        <p>I’m Kelvin Kamau, a full-stack developer in Nairobi. I design, build and launch the systems shops, NGOs and growing companies run on.</p>
        <div class="acts"><a class="btn dark" href="#projects">See my work</a><a class="btn clear" href="#contact">Start a project</a></div>
      </div>
      <div class="deck" role="group" aria-label="Featured projects">
        <div class="cards">
          <button v-for="(p, i) in deck" :key="p.id" type="button" class="card" :class="`at${place(i)}`" :aria-label="place(i) ? `Bring ${p.name} to the front` : `${p.name}: open in projects`" @click="place(i) ? front = i : $emit('open', p.id)">
            <img :src="p.image" alt="" width="1400" height="686" />
            <span class="cap"><b>{{ p.name }}</b><span>{{ p.line }}</span></span>
          </button>
        </div>
      </div>
    </div>
    <div class="strip"><p class="wrap"><span>Built for</span><b v-for="c in clients" :key="c">{{ c }}</b></p></div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import photo from './img/hero.webp'
import grey from './img/hero-grey.webp'
import { projects } from './data.js'
defineEmits(['open'])

let n = 0
const words = 'I build software businesses actually use.'.split(' ').map(w => [...w].map(c => ({ c, i: n++ })))
const deck = ['uwanjaos', 'sellsync', 'agrodakk'].map(id => projects.find(p => p.id === id))
const clients = ['Nyakazi Organics', 'Seed Savers Network', 'Agrodakk Foods', 'Greania Build', 'INOFO Africa']
const front = ref(0), ready = ref(false), hero = ref(null)
const place = i => (i - front.value + deck.length) % deck.length

/* The torch: shows the real photo under the orange. It drifts by itself until the mouse arrives. */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
let active = false, tx = 0.5, ty = 0.4, x = 0.5, y = 0.4, raf = 0, io
function move(e) {
  if (e.pointerType === 'touch') return
  const r = hero.value.querySelector('.photo').getBoundingClientRect()
  active = true; tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height
}
function loop(t) {
  const gx = active ? tx : 0.5 + Math.sin(t / 2300) * 0.09, gy = active ? ty : 0.36 + Math.cos(t / 2900) * 0.09
  x += (gx - x) * 0.09; y += (gy - y) * 0.09
  hero.value.style.setProperty('--x', `${x * 100}%`); hero.value.style.setProperty('--y', `${y * 100}%`)
  hero.value.style.setProperty('--tx', (x - 0.5).toFixed(3)); hero.value.style.setProperty('--ty', (y - 0.5).toFixed(3))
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
.hero { --x: 50%; --y: 36%; --tx: 0; --ty: 0; --r: clamp(95px, 11vw, 190px); position: relative; display: flex; flex-direction: column; min-height: 100svh; background: var(--wash); color: #fff; overflow: hidden; --accent: #fff; }
.photo { position: absolute; inset: 0; isolation: isolate; } .photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 14%; }
.wash { position: absolute; inset: 0; background: var(--wash); mix-blend-mode: multiply; } .colour { clip-path: circle(var(--r) at var(--x) var(--y)); }
.ring { position: absolute; left: var(--x); top: var(--y); width: calc(var(--r) * 2); height: calc(var(--r) * 2); border: 2px solid #fff; border-radius: 50%; transform: translate(-50%, -50%); }
.body { position: relative; flex: 1; display: grid; grid-template-columns: 1.02fr 1fr; gap: clamp(30px, 5vw, 80px); align-items: center; padding-block: 110px 60px; }
h1 { display: flex; flex-wrap: wrap; column-gap: 0.25em; margin: 0; max-width: 8.4em; font-size: clamp(46px, 6.5vw, 108px); font-weight: 900; line-height: 0.95; letter-spacing: -0.05em; }
.word { display: inline-block; overflow: hidden; padding: 0.02em 0.05em 0.16em; margin: -0.02em -0.05em -0.14em; white-space: nowrap; } .word span { display: inline-block; transform: translateY(118%) rotate(6deg); transform-origin: 0 100%; transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: calc(var(--i) * 20ms); } .in .word span { transform: none; }
.say p { max-width: 40ch; margin-top: 30px; font-size: clamp(18px, 1.4vw, 21px); font-weight: 500; line-height: 1.5; } .acts { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
.dark { background: #1a1a1a; color: #fff; } .dark:hover { background: #fff; color: #1a1a1a; } .clear { border-color: #fff; } .clear:hover { background: #fff; color: #1a1a1a; }
.deck { perspective: 1400px; } .cards { position: relative; aspect-ratio: 1.62; margin: 6% 12% 0 0; transform-style: preserve-3d; transform: rotateY(calc(-9deg + var(--tx) * 9deg)) rotateX(calc(2deg - var(--ty) * 7deg)); }
.card { position: absolute; inset: 0; display: flex; flex-direction: column; padding: 0; border: 0; border-radius: 14px; background: #1a1a1a; color: #fff; text-align: left; overflow: hidden; cursor: pointer; transition: transform 0.55s cubic-bezier(0.3, 0, 0.1, 1); }
.card img { flex: 1; min-height: 0; width: 100%; object-fit: cover; object-position: top; } .cap { padding: 15px 20px 17px; line-height: 1.3; } .cap b { display: block; font-size: 20px; font-weight: 800; letter-spacing: -0.02em; } .cap > span { color: #cfcbc5; }
.at0 { z-index: 3; } .at1 { z-index: 2; transform: translate3d(8.5%, -8.5%, -50px); } .at2 { z-index: 1; transform: translate3d(17%, -17%, -100px); } .at1:hover { transform: translate3d(11%, -11%, -50px); } .at2:hover { transform: translate3d(20%, -20%, -100px); } .at1::after, .at2::after { content: ''; position: absolute; inset: 0; background: rgb(18 18 18 / 0.45); } .at1:hover::after, .at2:hover::after { opacity: 0; } .card { outline: 1px solid rgb(255 255 255 / 0.28); }
.strip { position: relative; background: var(--bg); color: var(--text); } .strip p { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 30px; padding: 22px 0; } .strip span { color: var(--soft); } .strip b { font-weight: 700; letter-spacing: -0.01em; }
@media (max-width: 860px) {
  .photo { inset: 0 0 auto; height: 54svh; } .photo img { object-position: 50% 0; } .hero { --r: 74px; } .body { grid-template-columns: minmax(0, 1fr); padding-block: calc(54svh + 26px) 46px; gap: 54px; } .cards { margin-top: 14%; margin-right: 16%; aspect-ratio: 1.35; } .strip p { justify-content: flex-start; }
}
</style>
