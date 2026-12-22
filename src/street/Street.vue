<template>
  <section ref="ride" class="ride" :style="{ height: `${travel + vh}px` }" aria-label="The street: my projects">
    <div class="stage" :class="{ moving }" :style="{ '--s': s, '--road': `${road}px` }"
      @pointerdown="dragStart" @pointermove="dragMove" @pointerup="dragEnd" @pointercancel="dragEnd" @wheel="sideWheel" @click.capture="blockClick">
      <button class="orb" type="button" :aria-label="night ? 'Switch to daytime' : 'Switch to night'" @click="$emit('toggle-time')">
        <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" class="disc" /><g class="craters"><circle cx="36" cy="40" r="9" /><circle cx="61" cy="62" r="12" /><circle cx="62" cy="30" r="5" /></g></svg>
        <span>{{ night ? 'Make it day' : 'Make it night' }}</span>
      </button>
      <svg class="stars" aria-hidden="true"><circle v-for="i in 46" :key="i" :cx="`${(i * 37.7) % 100}%`" :cy="`${(i * 23.3) % 46}%`" :r="i % 5 ? 1.2 : 2.1" /></svg>

      <div class="layer far" :style="shift(0.12)">
        <svg :width="farW" :height="260 * k" :viewBox="`0 0 ${farW / k} 260`" aria-hidden="true">
          <g v-for="i in Math.ceil(farW / k / 1500)" :key="i" :transform="`translate(${(i - 1) * 1500} 0)`">
            <path class="hill1" d="M0 260 V190 L210 120 L300 58 L330 66 L352 52 L380 70 L410 60 L520 132 L760 196 L980 150 L1130 122 L1300 170 L1500 190 V260 Z" />
            <path class="hill2" d="M0 260 V222 Q190 170 420 206 T860 196 T1230 212 T1500 222 V260 Z" />
          </g>
        </svg>
      </div>
      <div class="layer clouds" :style="shift(0.06)">
        <svg v-for="i in 9" :key="i" :style="{ left: `${i * 390 - 260}px`, bottom: `${room * (0.7 + (i * 7 % 5) * 0.055)}px`, width: `${130 + (i * 5 % 4) * 34}px` }" viewBox="0 0 200 60" aria-hidden="true"><path d="M10 60 a22 22 0 0 1 18-34 a34 34 0 0 1 62-8 a28 28 0 0 1 48 12 a24 24 0 0 1 48 30 z" /></svg>
      </div>
      <div class="layer mid" :style="shift(0.55)">
        <svg v-for="t in trees" :key="t.x" class="tree" :style="{ left: `${t.x}px`, width: `${t.w}px` }" viewBox="0 0 300 330" aria-hidden="true">
          <template v-if="t.kind">
            <path d="M144 330 C150 260 146 220 118 178 M147 250 C160 210 186 190 204 170" class="trunk" /><path class="jaca" d="M36 150 C10 120 34 78 70 82 C70 36 130 20 158 48 C200 24 250 54 240 98 C286 108 286 164 246 176 C220 204 170 196 156 180 C120 210 60 198 36 150 Z" />
          </template>
          <template v-else>
            <path d="M150 330 C148 260 154 210 110 150 M151 240 C160 200 190 170 216 146" class="trunk" /><path class="acacia" d="M8 142 C20 106 90 92 150 94 C220 92 286 110 294 142 C250 158 200 150 160 156 C110 164 50 160 8 142 Z M66 106 C90 76 190 74 226 104 Z" />
          </template>
        </svg>
      </div>

      <div class="world" :style="shift(1)">
        <!-- the first building: Kelvin's own kiosk -->
        <div class="kiosk" :style="{ left: `${kiosk.x}px`, width: `${kiosk.w}px`, height: `${kiosk.h}px` }">
          <div class="mabati" aria-hidden="true"></div>
          <div class="mural">
            <h1>I build software businesses actually use.</h1>
            <p>I’m Kelvin Kamau, a full-stack developer in Nairobi. Every shop on this street is a real project of mine. Hop in.</p>
            <div class="acts">
              <button type="button" class="btn sun" @click="goTo(0)">Drive down the street</button>
              <a class="btn line second" href="#order">Order something</a>
            </div>
          </div>
          <div class="hatch" aria-hidden="true">
            <div class="flap"></div>
            <div class="inside"><img :src="kelvin" alt="" /></div>
            <div class="shelf"></div>
          </div>
        </div>

        <div v-for="(shop, i) in shops" :key="shop.id" class="plot" :style="{ left: `${stops[i].x}px`, width: `${640 * s}px`, height: `${640 * s}px` }">
          <Shop :shop="shop" :open="i === current" :near="Math.abs(i - current) < 3 || loadAll" @click="$emit('enter', i)" @focus="onFocus($event, i)" />
        </div>
        <svg v-for="p in poles" :key="p" class="pole" :style="{ left: `${p}px`, height: `${560 * s}px` }" viewBox="0 0 60 560" aria-hidden="true">
          <path d="M30 560 V40 Q30 16 50 16" fill="none" stroke="#33443f" stroke-width="7" /><path d="M38 10 h24 v10 h-24 z" fill="#33443f" /><path class="bulb" d="M42 20 h16 v7 h-16 z" />
        </svg>
      </div>

      <div class="road" aria-hidden="true"><i :style="{ backgroundPositionX: `${-pos}px` }"></i></div>
      <button class="bus" type="button" aria-label="Hoot the horn" :style="{ width: `${bus.w}px`, transform: `translateX(${bus.x}px)` }" @click="hoot">
        <Matatu :turn="pos * 1.9 / s" :driver="kelvin" />
        <span v-if="beep" class="beep">Peep peep!</span>
      </button>

      <div class="hud">
        <p aria-live="polite"><template v-if="current >= 0"><b>{{ shops[current].name }}</b><span>{{ shops[current].line }}</span></template><template v-else><b>Next stop: {{ shops[0].short }}</b><span>{{ phone ? 'Swipe to drive' : 'Scroll, drag or use the arrow keys' }}</span></template></p>
        <button v-if="current >= 0" type="button" class="btn sun" @click="$emit('enter', current)">Go inside</button>
        <nav class="dots" aria-label="Shops">
          <button v-for="(shop, i) in shops" :key="shop.id" type="button" :aria-label="shop.name" :title="shop.name" :aria-current="i === current ? 'true' : null" @click="goTo(i)"></button>
        </nav>
        <div class="step">
          <button type="button" aria-label="Previous stop" @click="stepBy(-1)"><svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" /></svg></button>
          <button type="button" aria-label="Next stop" @click="stepBy(1)"><svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8" /></svg></button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import Shop from './Shop.vue'
import Matatu from './Matatu.vue'
import kelvin from './img/kelvin-thumb.webp'
import { shops } from './data.js'

defineProps({ night: Boolean })
defineEmits(['enter', 'toggle-time'])

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const ride = ref(null)
const vw = ref(innerWidth), vh = ref(innerHeight)
const pos = ref(0), moving = ref(false), loadAll = ref(false)
const NAV = 60

/* Street plan: everything is measured from the viewport, so it fits a phone or a wall screen */
const phone = computed(() => vw.value < 760)
const road = computed(() => Math.round(Math.max(phone.value ? 208 : 176, vh.value * 0.23)))
const room = computed(() => vh.value - road.value - NAV)
const s = computed(() => Math.min(room.value * 0.97 / 640, vw.value * (phone.value ? 0.94 : 0.62) / 640))
const k = computed(() => Math.max(0.8, vh.value / 900) * (phone.value ? 2 : 1.25))
const kiosk = computed(() => {
  const w = phone.value ? vw.value * 0.92 : Math.min(vw.value * 0.9, 1240)
  return { x: (vw.value - w) / 2, w, h: room.value * (phone.value ? 0.95 : 0.88) }
})
const stops = computed(() => {
  const first = kiosk.value.x + kiosk.value.w + 130 * s.value
  return shops.map((_, i) => {
    const x = first + i * 770 * s.value
    return { x, at: x + 320 * s.value - vw.value / 2 }
  })
})
const travel = computed(() => stops.value.at(-1).at + 90 * s.value)
const poles = computed(() => stops.value.map(p => p.x - 95 * s.value))
const farW = computed(() => vw.value + travel.value * 0.12 + 100)
const trees = computed(() => {
  const w = 330 * s.value, end = travel.value * 0.55 + vw.value, list = []
  for (let x = -w * 0.2, i = 0; x < end; x += w * (i % 2 ? 1.5 : 1.15), i++) list.push({ x, w: w * (i % 3 ? 1 : 1.25), kind: i % 2 })
  return list
})
const current = computed(() => {
  const i = Math.round((pos.value - stops.value[0].at) / (770 * s.value))
  return pos.value < stops.value[0].at - 300 * s.value ? -1 : Math.min(shops.length - 1, Math.max(0, i))
})
const bus = computed(() => {
  const w = Math.min(phone.value ? 218 : 340, road.value * 1.55)
  const p = Math.min(1, pos.value / Math.max(1, stops.value[0].at))
  const from = vw.value * 0.05, to = (vw.value - w) / 2
  return { w, x: from + (to - from) * p }
})
const shift = f => ({ transform: `translate3d(${-pos.value * f}px,0,0)` })

/* The bus eases toward wherever the page is scrolled to */
let raf = 0
const target = () => Math.min(travel.value, Math.max(0, -ride.value.getBoundingClientRect().top))
function tick() {
  const t = target(), d = t - pos.value
  if (calm || Math.abs(d) < 0.4) { pos.value = t; moving.value = false; raf = 0; return }
  pos.value += d * 0.16
  moving.value = Math.abs(d) > 3
  raf = requestAnimationFrame(tick)
}
const wake = () => { if (!raf && ride.value) raf = requestAnimationFrame(tick) }
function measure() {
  // phones resize the viewport when the address bar hides; ignore that so the street does not jump
  if (innerWidth === vw.value && Math.abs(innerHeight - vh.value) < 130) return
  vw.value = innerWidth; vh.value = innerHeight; wake()
}
function goTo(i) {
  if (dragging) return
  const top = ride.value.getBoundingClientRect().top + scrollY
  const y = i < 0 ? top : i >= shops.length ? top + travel.value + vh.value - NAV : top + stops.value[i].at
  scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' })
}
// fast presses add up: each one moves on from the stop we are already heading to
let aim = null, aimTimer
function stepBy(d) {
  aim = Math.min(shops.length, Math.max(-1, (aim ?? current.value) + d))
  clearTimeout(aimTimer); aimTimer = setTimeout(() => { aim = null }, 900)
  goTo(aim)
}
const onFocus = (e, i) => { if (e.target.matches(':focus-visible') && i !== current.value) goTo(i) }
defineExpose({ goTo })

function onKey(e) {
  if (e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]') || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return
  const r = ride.value.getBoundingClientRect()
  if (r.bottom < vh.value * 0.6) return
  if (e.key === 'ArrowRight') { e.preventDefault(); stepBy(1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); stepBy(-1) }
}

/* Drag the street sideways with a mouse or a thumb */
let dragging = false, down = false, lastX = 0, startX = 0
const dragStart = e => { down = true; dragging = false; startX = lastX = e.clientX }
function dragMove(e) {
  if (!down) return
  if (e.pointerType === 'mouse' && !e.buttons) return dragEnd()
  if (!dragging && Math.abs(e.clientX - startX) > 8) { dragging = true; e.currentTarget.setPointerCapture(e.pointerId) }
  if (dragging) { scrollBy({ top: (lastX - e.clientX) * 1.6, behavior: 'instant' }); lastX = e.clientX }
}
function dragEnd() { down = false; if (dragging) setTimeout(() => { dragging = false }, 30) }
const blockClick = e => { if (dragging) { e.stopPropagation(); e.preventDefault() } }
const sideWheel = e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); scrollBy({ top: e.deltaX, behavior: 'instant' }) } }

/* Horn: two short notes, only when asked */
const beep = ref(false)
let audio, beepTimer
function hoot() {
  beep.value = true; clearTimeout(beepTimer); beepTimer = setTimeout(() => { beep.value = false }, 1100)
  try {
    audio ||= new AudioContext(); audio.resume()
    for (const [at, len] of [[0, 0.12], [0.18, 0.3]]) for (const f of [392, 494]) {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at
      o.type = 'sawtooth'; o.frequency.value = f
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.045, t + 0.02); g.gain.setValueAtTime(0.045, t + len - 0.04); g.gain.linearRampToValueAtTime(0, t + len)
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len)
    }
  } catch { /* no sound available */ }
}

onMounted(() => {
  addEventListener('scroll', wake, { passive: true }); addEventListener('resize', measure); addEventListener('keydown', onKey)
  setTimeout(() => { loadAll.value = true }, 2500)
  wake()
})
onUnmounted(() => {
  removeEventListener('scroll', wake); removeEventListener('resize', measure); removeEventListener('keydown', onKey); cancelAnimationFrame(raf)
})
</script>

<style scoped>
.ride { position: relative; }
.stage { position: sticky; top: 0; height: 100vh; height: 100lvh; overflow: hidden; overflow: clip; background: var(--sky); touch-action: pan-y; user-select: none; transition: background 0.8s; cursor: grab; }
.stage:active { cursor: grabbing; }
.layer, .world { position: absolute; left: 0; bottom: var(--road); height: 0; will-change: transform; }
.layer svg { position: absolute; bottom: 0; display: block; }
.far svg { left: 0; }
.hill1 { fill: var(--hill1); } .hill2 { fill: var(--hill2); }
.clouds { fill: var(--cloud); } .clouds path { transition: fill 0.8s; }
.trunk { stroke: var(--trunk); stroke-width: 13; fill: none; } .jaca { fill: var(--jaca); } .acacia { fill: var(--acacia); }
.hill1, .hill2, .jaca, .acacia { transition: fill 0.8s; }
.stars { position: absolute; inset: 0; width: 100%; height: 100%; fill: #f3f6f4; opacity: var(--night); transition: opacity 0.8s; pointer-events: none; }

.orb { position: absolute; top: 72px; right: 4vw; width: 84px; padding: 0; border: 0; background: none; color: var(--on-sky); cursor: pointer; font: 600 13px/1.2 var(--body); }
.orb svg { display: block; width: 100%; transition: transform 0.4s; } .orb:hover svg { transform: scale(1.07); }
.disc { fill: var(--orb); } .craters { fill: #b9c5c1; opacity: var(--night); }
.orb span { opacity: 0; transition: opacity 0.2s; } .orb:hover span, .orb:focus-visible span { opacity: 1; }

.plot, .kiosk { position: absolute; bottom: 0; }
.pole { position: absolute; bottom: 0; } .bulb { fill: var(--bulb); }
.world :deep(.ext) { filter: var(--dusk); transition: filter 0.8s; } .world :deep(.pane) { fill: var(--pane); }

.kiosk { display: grid; grid-template-columns: 1fr 36%; background: linear-gradient(var(--kiosk) 0 76%, var(--kiosk-dado) 76%); color: #fff; }
.mabati { position: absolute; inset: -26px -18px auto; height: 34px; background: repeating-linear-gradient(90deg, var(--tin1) 0 9px, var(--tin2) 9px 18px); }
.mural { padding: clamp(18px, 4.2vh, 48px) 0 0 clamp(18px, 4vw, 56px); }
h1 { margin: 0; font: 400 clamp(30px, min(5.2vw, 8.2vh), 88px)/1.02 'Bowlby One', sans-serif; letter-spacing: -0.01em; text-wrap: balance; }
.mural p { max-width: 60ch; margin: 2.2vh 0 0; font-size: clamp(16px, 1.35vw, 19px); line-height: 1.5; }
.acts { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 3.4vh; }
.hatch { position: relative; align-self: end; height: 79%; margin: 0 9% 0 7%; display: flex; flex-direction: column; }
.flap { height: 13%; margin: 0 -7%; background: repeating-linear-gradient(90deg, #f2b92b 0 34px, #f3f6f4 34px 68px); clip-path: polygon(5% 0, 95% 0, 100% 100%, 0 100%); }
.inside { flex: 1; min-height: 0; position: relative; overflow: hidden; background: var(--indoors); border: 10px solid #f3f6f4; border-top: 0; border-bottom: 0; }
.inside img { position: absolute; left: 50%; bottom: -34%; height: 124%; transform: translateX(-50%); }
.shelf { height: 20px; margin: 0 -6%; background: #b98b4f; border-bottom: 5px solid #7a4a2b; }

.road { position: absolute; inset: auto 0 0; height: var(--road); background: var(--tar); border-top: 13px solid var(--kerb); transition: background 0.8s; }
.road i { position: absolute; inset: 47% 0 auto; height: 6px; background: repeating-linear-gradient(90deg, var(--mark) 0 60px, transparent 60px 120px); background-size: 120px 6px; }
.bus { position: absolute; left: 0; bottom: calc(var(--road) * 0.42); padding: 0; border: 0; background: none; cursor: pointer; }
.beep { position: absolute; left: 92%; top: -6px; padding: 5px 11px; background: #f3f6f4; color: #10241f; font: 700 15px var(--body); white-space: nowrap; }
.moving .bus :deep(.body) { animation: bob 0.34s infinite alternate ease-in-out; }
.bus :deep(.beam) { opacity: calc(var(--night) * 0.4); } .bus :deep(.glass) { fill: var(--pane); } .bus :deep(.lamp) { fill: var(--bulb); }
@keyframes bob { to { transform: translateY(-2.5px); } }

.hud { position: absolute; inset: auto 0 0; height: calc(var(--road) * 0.36); min-height: 62px; padding: 0 4vw; display: flex; align-items: center; gap: 22px; color: #f3f6f4; }
.hud p { margin: 0; line-height: 1.25; } .hud b { display: block; font-size: 18px; } .hud span { font-size: 15px; color: #d5dedb; }
.dots { display: flex; margin-left: auto; }
.dots button { width: 30px; height: 44px; padding: 0; border: 0; background: none; cursor: pointer; }
.dots button::before { content: ''; display: block; width: 14px; height: 14px; margin: auto; border: 3px solid #d5dedb; transition: background 0.2s; }
.dots button:hover::before, .dots [aria-current]::before { background: #f2b92b; border-color: #f2b92b; }
.step { display: flex; gap: 8px; } .step button { width: 46px; height: 46px; padding: 11px; border: 0; background: #f3f6f4; cursor: pointer; } .step button:hover { background: #f2b92b; }
.step svg { display: block; fill: none; stroke: #10241f; stroke-width: 3; }

@media (max-width: 759px) {
  .kiosk { display: flex; flex-direction: column; }
  .mural { padding-right: 16px; }
  h1 { font-size: clamp(30px, min(9.6vw, 5.4vh), 46px); }
  .hatch { width: 58%; height: auto; flex: 1; min-height: 0; margin: 2vh 7% 0 auto; align-self: flex-end; margin-bottom: 8%; }
  .inside img { height: 175%; bottom: -80%; }
  .second { display: none; }
  .orb { width: 78px; top: 74px; right: 22px; } .orb span { display: none; }
  .dots { display: none; } .hud { gap: 10px; padding: 0 14px 10px; min-height: 84px; } .hud p { flex: 1; min-width: 0; } .hud b { font-size: 16px; } .hud span { font-size: 14px; display: block; }
  .hud .btn { padding: 0 14px; }
  .bus { bottom: calc(var(--road) * 0.47); }
}
@media (max-width: 759px) and (max-height: 720px) { .hatch { display: none; } }
@media (max-width: 1000px) and (min-width: 760px) { .dots { display: none; } .step { margin-left: auto; } }
@media (max-height: 560px) { .mural p { display: none; } }
</style>
