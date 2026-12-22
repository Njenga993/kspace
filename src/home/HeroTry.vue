<template>
  <section ref="hero" class="hero" @pointermove="move" @pointerleave="active = false">
    <div class="stage">
      <div class="disc" aria-hidden="true"></div>
      <div class="wrap grid">
        <div class="say">
          <h1><span class="sr">I build software people actually use.</span><span class="big" aria-hidden="true"><span>I build</span><span class="slot"><Transition name="roll" mode="out-in"><b :key="word">{{ word }}</b></Transition></span><span>people</span><span>actually use.</span></span></h1>
          <p class="go">Don’t take my word for it. Use one.</p>
          <div class="tabs" role="group" aria-label="Choose something to try"><button v-for="a in apps" :key="a.id" type="button" :aria-pressed="app === a.id" @click="pick(a.id)">{{ a.tab }}</button></div>
        </div>

        <div class="rig">
          <div ref="device" class="device" @pointerdown="hush" @keydown="hush">
            <!-- what the app produces slides out of the top -->
            <Transition name="slip" mode="out-in">
              <div v-if="app === 'till'" key="t" class="slip paper" :class="{ gone: paid }"><b>KSPACE DUKA</b><TransitionGroup name="line" tag="div"><p v-for="r in receipt" :key="r.name"><span>{{ r.n }} x {{ r.name }}</span><span>{{ r.n * r.price }}</span></p></TransitionGroup><p v-if="!receipt.length">Tap something to sell it</p></div>
              <div v-else-if="app === 'shop'" key="s" class="slip chat"><p>{{ order }}<svg v-if="count" :class="{ read: ordered }" viewBox="0 0 26 14"><path d="m2 7 5 5L17 2M12 11l1 1L23 2" /></svg></p></div>
              <div v-else key="l" class="slip flag"><p>{{ news }}</p></div>
            </Transition>
            <div class="body"><Transition name="app" mode="out-in">
              <div v-if="app === 'till'" key="t" class="screen">
                <div class="keys"><button v-for="(g, i) in goods" :key="g.name" type="button" :data-k="i" @click="sell(i)"><svg viewBox="0 0 48 48" aria-hidden="true" v-html="g.art"></svg><b>{{ g.name }}</b><span>Ksh {{ g.price }}</span><i v-if="basket[i]" :key="basket[i]">{{ basket[i] }}</i></button></div>
                <div class="bar"><p>Total<b>Ksh {{ total }}</b></p><button type="button" data-k="pay" :disabled="!total || paid" @click="pay">{{ paid ? 'Paid' : 'Charge' }}</button></div>
              </div>
              <div v-else-if="app === 'shop'" key="s" class="screen">
                <div class="list"><div v-for="(v, i) in veg" :key="v.name"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 6h28l3 36H7z" fill="#1f6b52" /><path d="M10 6h28l.700 8H9.300z" fill="#174f3d" /><path d="M24 36c-9-4-9-13 0-19 9 6 9 15 0 19z" :fill="v.colour" /><path d="M24 36V22" stroke="#174f3d" stroke-width="2" /></svg><p><b>{{ v.name }}</b><span>Ksh 250</span></p><div class="step"><button type="button" :disabled="!bag[i]" :aria-label="`Remove one ${v.name}`" @click="add(i, -1)">-</button><output>{{ bag[i] }}</output><button type="button" :data-k="i" :aria-label="`Add one ${v.name}`" @click="add(i, 1)">+</button></div></div></div>
                <div class="bar"><p>Basket<b>Ksh {{ count * 250 }}</b></p><button type="button" data-k="pay" :disabled="!count || ordered" @click="ordered = true">{{ ordered ? 'Ordered' : 'Order' }}</button></div>
              </div>
              <div v-else key="l" class="screen">
                <div class="match"><div v-for="side in [0, 1]" :key="side"><b>{{ side ? 'Rovers' : 'Town' }}</b><output>{{ score[side] }}</output><div class="step"><button type="button" :disabled="!score[side]" :aria-label="`Take a goal from ${side ? 'Rovers' : 'Town'}`" @click="goal(side, -1)">-</button><button type="button" :data-k="side" :aria-label="`Goal for ${side ? 'Rovers' : 'Town'}`" @click="goal(side, 1)">+</button></div></div></div>
                <div class="table"><p><span>Team</span><span>GD</span><span>Pts</span></p><TransitionGroup name="row" tag="div"><p v-for="(t, i) in table" :key="t.name" :class="{ first: !i }"><b>{{ i + 1 }}&ensp;{{ t.name }}</b><span>{{ t.gd > 0 ? '+' : '' }}{{ t.gd }}</span><b>{{ t.pts }}</b></p></TransitionGroup></div>
              </div>
            </Transition></div>
            <i v-if="finger.on" class="finger" :class="{ tap: finger.tap }" :style="{ left: `${finger.x}px`, top: `${finger.y}px` }" aria-hidden="true"></i>
          </div>
          <button class="real" type="button" @click="$emit('open', now.real)">See the real one: {{ now.name }}</button>
        </div>
      </div>
    </div>
    <div class="dock"><div class="wrap"><p>I’m Kelvin Kamau, a full-stack developer in Nairobi. I design, build and launch the systems shops, NGOs and growing companies run on.</p><div class="acts"><a class="btn fill" href="#contact">Start a project</a><a class="btn line" href="#projects">See all my work</a></div></div></div>
  </section>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, reactive, ref } from 'vue'
defineEmits(['open'])
const apps = [
  { id: 'till', tab: 'A till', word: 'tills', real: 'sellsync', name: 'SellSync POS', demo: [0, 3, 0] },
  { id: 'shop', tab: 'A shop', word: 'shops', real: 'nyakazi', name: 'Nyakazi Organics', demo: [0, 0, 2] },
  { id: 'league', tab: 'A league', word: 'leagues', real: 'uwanjaos', name: 'UwanjaOS', demo: [1, 1] },
]
const app = ref('till'), word = ref('software'), now = computed(() => apps.find(a => a.id === app.value))

/* The till */
const goods = [
  { name: 'Bread', price: 65, art: '<path d="M6 20c0-8 8-10 18-10s18 2 18 10c0 3-2 5-4 5v14H10V25c-2 0-4-2-4-5z" fill="#c98a45"/><path d="M17 17v7M24 16v8M31 17v7" stroke="#8a5522" stroke-width="3"/>' },
  { name: 'Milk', price: 70, art: '<path d="M14 18 19 8h10l5 10v24H14z" fill="#fff"/><path d="M14 18 19 8h10l5 10z" fill="#255c94"/><path d="M14 27h20v8H14z" fill="#255c94"/>' },
  { name: 'Tea', price: 45, art: '<path d="M8 18h26v12c0 7-5 11-13 11S8 37 8 30z" fill="#1f6b52"/><path d="M34 21h3a5 5 0 0 1 0 11h-4" fill="none" stroke="#1f6b52" stroke-width="4"/><path d="M16 12c-3-3 2-4 0-8M25 12c-3-3 2-4 0-8" stroke="#8a857c" stroke-width="3" fill="none"/>' },
  { name: 'Mango', price: 30, art: '<path d="M12 32c-5-10 4-20 14-19 10 0 15 8 11 16-4 9-19 13-25 3z" fill="#ffb020"/><path d="M26 13c0-5 5-8 11-7-1 5-5 8-11 7z" fill="#1f6b52"/>' },
  { name: 'Soap', price: 90, art: '<rect x="7" y="20" width="34" height="19" rx="7" fill="#e86a8a"/><path d="M14 29h20" stroke="#fff" stroke-width="4"/><circle cx="32" cy="12" r="5" fill="#b9d8ea"/><circle cx="21" cy="9" r="3" fill="#b9d8ea"/>' },
  { name: 'Eggs', price: 20, art: '<path d="M24 7c8 0 13 13 13 21a13 13 0 0 1-26 0c0-8 5-21 13-21z" fill="#e3b58c"/>' },
]
const basket = reactive([0, 0, 0, 0, 0, 0]), paid = ref(false)
const receipt = computed(() => goods.map((g, i) => ({ ...g, n: basket[i] })).filter(g => g.n)), total = computed(() => receipt.value.reduce((s, g) => s + g.n * g.price, 0))
let timers = []
const later = (f, ms) => timers.push(setTimeout(f, ms))
const sell = i => { if (!paid.value && basket[i] < 9) basket[i]++ }
function pay() { paid.value = true; later(() => { basket.fill(0); paid.value = false }, 1100) }

/* The shop: the order writes its own WhatsApp message */
const veg = [{ name: 'Managu', colour: '#8fb84a' }, { name: 'Saaga', colour: '#ffc53d' }, { name: 'Terere', colour: '#e86a8a' }]
const bag = reactive([0, 0, 0]), ordered = ref(false), count = computed(() => bag[0] + bag[1] + bag[2])
const order = computed(() => { const p = veg.map((v, i) => bag[i] && `${bag[i]} ${v.name.toLowerCase()}`).filter(Boolean); return p.length ? `Hi, I’d like ${p.length > 1 ? `${p.slice(0, -1).join(', ')} and ${p.at(-1)}` : p[0]}, please.` : 'Your order writes itself here' })
function add(i, d) { ordered.value = false; bag[i] = Math.max(0, Math.min(9, bag[i] + d)) }

/* The league: points, then goal difference */
const score = reactive([0, 0])
const goal = (s, d) => { score[s] = Math.max(0, Math.min(9, score[s] + d)) }
const table = computed(() => {
  const [a, b] = score, pt = (x, y) => x > y ? 3 : x === y ? 1 : 0
  return [{ name: 'Town', pts: 17 + pt(a, b), gd: 9 + a - b }, { name: 'Rangers', pts: 17, gd: 6 }, { name: 'Rovers', pts: 16 + pt(b, a), gd: 8 + b - a }, { name: 'United', pts: 11, gd: -2 }].sort((x, y) => y.pts - x.pts || y.gd - x.gd)
})
const news = computed(() => score[0] === score[1] ? 'All square. Give someone a goal.' : `${table.value[0].name} go top of the league!`)

/* A finger shows how each one works, until the visitor takes over */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const device = ref(null), finger = reactive({ on: false, tap: false, x: 0, y: 0 })
let run = 0
const wait = ms => new Promise(r => later(r, ms))
function hush() { run++; finger.on = false }
async function show() {
  const me = ++run
  if (calm) return
  await wait(900)
  for (const k of now.value.demo) {
    const el = device.value?.querySelector(`[data-k="${k}"]`)
    if (me !== run || !el) return
    const a = el.getBoundingClientRect(), b = device.value.getBoundingClientRect()
    Object.assign(finger, { on: true, x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 })
    await wait(560); if (me !== run) return
    finger.tap = true; el.click(); await wait(170); finger.tap = false; await wait(260)
  }
  if (me === run) finger.on = false
}
async function pick(id) { hush(); app.value = id; word.value = now.value.word; if (![basket, bag, score].some((x, i) => x.some(Boolean) && id === ['till', 'shop', 'league'][i])) { await nextTick(); show() } }

/* The white disc rests behind the device and follows the mouse */
const hero = ref(null)
let active = false, tx = 0, ty = 0, x = 0.74, y = 0.56, raf = 0, io
const rest = () => innerWidth <= 900 ? [0.5, 0.72] : [0.74, 0.56]
function move(e) { if (e.pointerType === 'touch') return; const r = hero.value.firstElementChild.getBoundingClientRect(); active = true; tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height }
function loop() { const [rx, ry] = rest(); x += ((active ? tx : rx) - x) * 0.08; y += ((active ? ty : ry) - y) * 0.08; hero.value.style.setProperty('--x', `${(x * 100).toFixed(2)}%`); hero.value.style.setProperty('--y', `${(y * 100).toFixed(2)}%`); raf = requestAnimationFrame(loop) }
onMounted(() => {
  if (calm) { word.value = now.value.word; return }
  ;[x, y] = rest()
  later(() => { if (word.value === 'software') { word.value = now.value.word; show() } }, 1300)
  io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); else hush() }); io.observe(hero.value)
})
onUnmounted(() => { io?.disconnect(); cancelAnimationFrame(raf); timers.forEach(clearTimeout) })
</script>

<style scoped>
.hero { --x: 74%; --y: 56%; display: flex; flex-direction: column; min-height: 100svh; background: var(--orange); color: #1a1a1a; } .stage { position: relative; flex: 1; display: grid; overflow: hidden; --accent: #1a1a1a; }
.disc { position: absolute; inset: 0; background: #ff7d3d; clip-path: circle(min(25vw, 45svh) at var(--x) var(--y)); }
.grid { position: relative; display: grid; grid-template-columns: 1.35fr 1fr; gap: 30px clamp(30px, 5vw, 90px); align-items: center; padding-block: 96px 34px; }
h1 { margin: 0; font-size: min(8.4vw, 11.9svh, 146px); font-weight: 900; line-height: 0.96; letter-spacing: -0.058em; word-spacing: 0.04em; } .big { display: flex; flex-direction: column; align-items: flex-start; } .slot { padding: 0 0.14em 0.15em 0.1em; margin: 0.05em 0 0.03em -0.05em; border-radius: 0.13em; background: #1a1a1a; color: #fff; overflow: hidden; vertical-align: bottom; } .slot b { display: inline-block; font-weight: 900; }
.roll-enter-active, .roll-leave-active { transition: transform 0.24s cubic-bezier(0.4, 0, 0.2, 1); } .roll-enter-from { transform: translateY(110%); } .roll-leave-to { transform: translateY(-110%); }
.go { margin: 28px 0 14px; font-size: clamp(18px, 1.5vw, 22px); font-weight: 650; } .tabs { display: flex; flex-wrap: wrap; gap: 10px; } .tabs button { min-height: 54px; padding: 0 26px; border: 2px solid #1a1a1a; border-radius: 999px; background: none; font-size: 18px; font-weight: 750; cursor: pointer; transition: background 0.15s, color 0.15s; } .tabs button:hover { background: #ffb48c; } .tabs [aria-pressed='true'], .tabs [aria-pressed='true']:hover { background: #1a1a1a; color: #fff; }
.rig { justify-self: center; text-align: center; } .rig { --w: min(82vw, max(290px, min(400px, (100svh - 300px) / 1.5))); } .device { position: relative; width: var(--w); margin-top: calc(var(--w) * 0.31); container-type: inline-size; text-align: left; rotate: 2deg; }
.body { position: relative; z-index: 1; padding: 3.4cqw; border-radius: 8cqw; background: #1a1a1a; } .screen { height: 107cqw; display: flex; flex-direction: column; border-radius: 5cqw; background: #fffaf4; overflow: hidden; font-size: 4.3cqw; line-height: 1.25; }
.app-enter-active, .app-leave-active { transition: opacity 0.14s; } .app-enter-from, .app-leave-to { opacity: 0; }
.keys { flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.4cqw; padding: 3.4cqw; } .keys button { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 0; border: 0; border-radius: 3.4cqw; background: #ffe6d6; color: #1a1a1a; cursor: pointer; transition: transform 0.08s, background 0.15s; } .keys button:hover { background: #ffd2b8; } .keys button:active { transform: scale(0.94); } .keys svg { width: 15cqw; margin-bottom: 1.4cqw; } .keys b { font-weight: 750; } .keys span { font-size: 3.9cqw; color: #5b534a; }
.keys i { position: absolute; top: 1.6cqw; right: 1.6cqw; min-width: 7cqw; border-radius: 9cqw; background: #1a1a1a; color: #fff; font: 750 4cqw/7cqw var(--font); text-align: center; animation: pop 0.22s cubic-bezier(0.3, 1.8, 0.5, 1); } @keyframes pop { from { transform: scale(0.3); } }
.bar { display: flex; justify-content: space-between; align-items: center; padding: 3.6cqw 4cqw; background: #1a1a1a; color: #fff; } .bar p { color: #cfc8bf; } .bar b { display: block; color: #fff; font-size: 7.6cqw; font-weight: 850; line-height: 1.1; letter-spacing: -0.03em; } .bar button { min-height: 13cqw; padding: 0 6.4cqw; border: 0; border-radius: 99cqw; background: var(--orange); color: #1a1a1a; font-weight: 800; cursor: pointer; } .bar button:hover:enabled { background: #fff; } .bar button:disabled { background: #4a4743; color: #d9d3ca; cursor: default; }
.list { flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; padding: 1cqw 4.4cqw; } .list > div { display: flex; align-items: center; gap: 3cqw; } .list svg { width: 17cqw; } .list p { flex: 1; } .list b { display: block; font-size: 5.6cqw; font-weight: 800; letter-spacing: -0.02em; } .list span { font-size: 3.9cqw; color: #5b534a; }
.step { display: flex; align-items: center; } .step output { min-width: 7cqw; text-align: center; font-weight: 800; font-size: 5.2cqw; } .step button { width: 11.5cqw; height: 11.5cqw; padding: 0 0 0.6cqw; border: 0; border-radius: 50%; background: #ffe6d6; color: #1a1a1a; font-size: 6.4cqw; font-weight: 700; line-height: 1; cursor: pointer; } .step button:hover:enabled { background: var(--orange); } .step button:disabled { opacity: 0.4; cursor: default; }
.match { display: grid; grid-template-columns: 1fr 1fr; background: #1f6b52; color: #fff; text-align: center; padding: 4cqw 0 4.4cqw; } .match > div + div { border-left: 2px solid #4d8d77; } .match output { display: block; font-size: 17cqw; font-weight: 900; line-height: 1.1; } .match .step { justify-content: center; gap: 3cqw; }
.table { flex: 1; padding: 2.6cqw 4.6cqw; } .table p { display: grid; grid-template-columns: 1fr 12cqw 11cqw; align-items: center; } .table > p { color: #5b534a; font-size: 3.9cqw; padding-bottom: 1.2cqw; } .table div p { height: 10.2cqw; border-top: 1px solid #ddd3c7; background: #fffaf4; } .table p > :nth-child(n + 2) { text-align: right; } .table .first b:first-child { color: #c23f00; } .row-move { transition: transform 0.45s cubic-bezier(0.3, 1.2, 0.5, 1); }
.slip { position: absolute; left: 9%; right: 9%; bottom: calc(100% - 5cqw); max-height: 33cqw; font-size: 4.2cqw; line-height: 1.35; } .slip-enter-active, .slip-leave-active { transition: transform 0.24s cubic-bezier(0.3, 0, 0.1, 1); } .slip-enter-from, .slip-leave-to { transform: translateY(105%); }
.paper { display: flex; flex-direction: column; justify-content: flex-end; padding: 3.4cqw 5cqw 7cqw; background: #fff; font-family: var(--mono); transition: transform 0.5s 0.35s cubic-bezier(0.5, 0, 0.8, 0.4); overflow: hidden; } .paper b { text-align: center; } .paper p { display: flex; justify-content: space-between; } .gone { transform: translate(20%, -190%) rotate(14deg); } .line-enter-active { transition: transform 0.2s, opacity 0.2s; } .line-enter-from { transform: translateY(100%); opacity: 0; }
.chat { left: 4%; right: 12%; bottom: calc(100% + 4cqw); } .chat p { padding: 3.6cqw 4.6cqw; border-radius: 5cqw 5cqw 5cqw 0; background: #d8f5c8; color: #1a1a1a; font-size: 4.7cqw; } .chat svg { width: 6cqw; margin-left: 2cqw; fill: none; stroke: #7d8a77; stroke-width: 2.400; vertical-align: -0.6cqw; } .chat .read { stroke: #1579c4; }
.flag p { padding: 4.4cqw 5cqw 9cqw; border-radius: 4cqw 4cqw 0 0; background: #1f6b52; color: #fff; font-size: 5cqw; font-weight: 750; text-align: center; }
.finger { position: absolute; z-index: 3; width: 13cqw; height: 13cqw; margin: -6.5cqw; border: 1cqw solid #fff; border-radius: 50%; background: rgb(26 26 26 / 0.55); transition: left 0.42s cubic-bezier(0.4, 0, 0.2, 1), top 0.42s cubic-bezier(0.4, 0, 0.2, 1), scale 0.13s; pointer-events: none; } .tap { scale: 0.68; }
.real { margin-top: 20px; padding: 8px; border: 0; background: none; font-weight: 700; text-decoration: underline 2px; text-underline-offset: 5px; cursor: pointer; } .real:hover { color: #fff; }
.dock { background: var(--bg); color: var(--text); } .dock .wrap { display: flex; justify-content: space-between; align-items: center; gap: 24px 60px; padding: 24px 0; } .dock p { max-width: 62ch; font-size: 18px; line-height: 1.5; } .acts { display: flex; flex: none; gap: 12px; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 900px) { .grid { grid-template-columns: minmax(0, 1fr); padding-block: 112px 40px; } h1 { font-size: min(15.4vw, 110px); } .disc { clip-path: circle(56vw at var(--x) var(--y)); } .rig { width: 100%; } .rig { --w: min(400px, 82vw); } .device { margin: 130px auto 0; } .dock .wrap { flex-direction: column; align-items: flex-start; padding: 28px 0 34px; } .acts { flex-wrap: wrap; } }
@media (max-width: 420px) { .tabs button { padding: 0 19px; font-size: 17px; } }
</style>
