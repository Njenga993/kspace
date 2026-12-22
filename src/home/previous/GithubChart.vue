<template>
  <div ref="box" class="gh" :class="paint">
    <div class="head">
      <div><h3>And the daily ones</h3><p><a :href="contact.github" target="_blank" rel="noopener">{{ user }}</a> on GitHub</p></div>
      <div class="switch" role="group" aria-label="Chart colour"><i aria-hidden="true"></i><button v-for="c in ['orange', 'green']" :key="c" type="button" :aria-pressed="paint === c" @click="paint = c">{{ c === 'orange' ? 'Orange' : 'Green' }}</button></div>
    </div>
    <div ref="roll" class="roll" @scroll.passive="at = -1">
      <div class="chart" :style="{ '--weeks': weeks }">
        <span v-for="m in months" :key="m.col" class="month" :style="{ gridColumn: `${m.col + 2} / span 3` }">{{ m.name }}</span>
        <span v-for="[d, r] in [['Mon', 3], ['Wed', 5], ['Fri', 7]]" :key="d" class="day" :style="{ gridRow: r }">{{ d }}</span>
        <div class="days" role="img" tabindex="0" :aria-label="`${total} contributions ${span}. Use the arrow keys to read each day.`" @pointermove="point" @pointerdown="point" @pointerleave="leave" @keydown="keys" @blur="at = -1">
          <b v-for="(d, i) in days" :key="d.date" :data-i="i" :class="[`l${d.level}`, { on: i === at }]" :style="i ? { '--c': d.col } : { '--c': 0, gridRowStart: d.row + 1 }"></b>
        </div>
      </div>
    </div>
    <div class="foot"><p><strong>{{ total.toLocaleString('en-GB') }} contributions</strong> {{ span }}</p><div class="key" aria-hidden="true">Less<b v-for="n in 5" :key="n" :class="`l${n - 1}`"></b>More</div></div>
    <p v-if="at >= 0" class="tip" :style="tip" aria-hidden="true">{{ say }}</p><p class="hear" aria-live="polite">{{ byKey ? say : '' }}</p>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { contact } from '../data.js'
import saved from '../github.json'
// The real GitHub calendar. `github.json` is a copy saved on 22 December 2026, shown first and whenever the live numbers can't be reached.
const user = contact.github.split('/').pop(), DAY = 864e5
const iso = t => new Date(t).toISOString().slice(0, 10)
const list = ref(saved.counts.map((count, i) => ({ date: iso(Date.parse(saved.start) + i * DAY), count, level: +saved.levels[i] })))
const live = ref(false), paint = ref('orange'), at = ref(-1), byKey = ref(false), tip = ref({}), box = ref(null), roll = ref(null)
const fmt = o => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o })
const long = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), short = fmt({ month: 'short' }), plain = fmt({ day: 'numeric', month: 'long', year: 'numeric' })
const days = computed(() => { const pad = new Date(list.value[0].date).getUTCDay(); return list.value.map((d, i) => ({ ...d, col: Math.floor((i + pad) / 7), row: (i + pad) % 7 })) })
const weeks = computed(() => days.value.at(-1).col + 1)
const total = computed(() => days.value.reduce((s, d) => s + d.count, 0))
const span = computed(() => live.value ? 'in the last year' : `in the year to ${plain.format(new Date(list.value.at(-1).date))}`)
const months = computed(() => days.value.filter(d => d.date.endsWith('-01') && d.col < weeks.value - 2).map(d => ({ col: d.col, name: short.format(new Date(d.date)) })))
const say = computed(() => { const d = days.value[at.value]; return d ? `${d.count || 'No'} contribution${d.count === 1 ? '' : 's'} on ${long.format(new Date(d.date))}` : '' })
async function show(i) {
  at.value = i; await nextTick()
  const el = box.value?.querySelector(`[data-i="${i}"]`), t = box.value?.querySelector('.tip')
  if (!el || !t) return
  const a = el.getBoundingClientRect(), b = box.value.getBoundingClientRect()
  tip.value = { left: `${Math.max(8, Math.min(b.width - t.offsetWidth - 8, a.left - b.left + a.width / 2 - t.offsetWidth / 2))}px`, top: `${a.top - b.top - t.offsetHeight - 9}px` }
}
function point(e) { byKey.value = false; const i = e.target.dataset.i; i === undefined ? at.value = -1 : +i !== at.value && show(+i) }
const leave = e => { if (e.pointerType === 'mouse') at.value = -1 }
function keys(e) {
  const end = days.value.length - 1, i = at.value < 0 ? end + (e.key === 'ArrowLeft' ? 0 : 1) : at.value
  const to = at.value < 0 && e.key.startsWith('Arrow') ? end : { ArrowLeft: i - 7, ArrowRight: i + 7, ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: end }[e.key]
  if (e.key === 'Escape') at.value = -1
  if (to === undefined) return
  e.preventDefault(); byKey.value = true; const n = Math.max(0, Math.min(end, to))
  const el = box.value.querySelector(`[data-i="${n}"]`), r = roll.value.getBoundingClientRect(), c = el.getBoundingClientRect()
  if (c.left < r.left + 40) roll.value.scrollLeft -= r.left + 40 - c.left; else if (c.right > r.right) roll.value.scrollLeft += c.right - r.right
  requestAnimationFrame(() => requestAnimationFrame(() => show(n)))
}
async function refresh() {
  try {
    const r = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, { signal: AbortSignal.timeout(8000), referrerPolicy: 'no-referrer' })
    const got = r.ok && (await r.json()).contributions
    if (!Array.isArray(got) || got.length < 300 || got.length > 380 || !got.every(d => /^\d{4}-\d\d-\d\d$/.test(d.date) && d.count >= 0 && d.level >= 0 && d.level <= 4)) return
    list.value = got; live.value = true; nextTick(latest)
  } catch { /* offline or blocked: the saved copy stays */ }
}
const latest = () => { if (roll.value) roll.value.scrollLeft = 1e5 }
let watcher
onMounted(() => { latest(); watcher = new IntersectionObserver(([e]) => { if (e.isIntersecting) { watcher.disconnect(); refresh() } }, { rootMargin: '600px' }); watcher.observe(box.value) })
onUnmounted(() => watcher?.disconnect())
</script>

<style scoped>
.gh { --l0: #323232; --l1: #6b2c0c; --l2: #a83c05; --l3: #ff5500; --l4: #ffb48a; position: relative; margin-top: clamp(40px, 6vw, 72px); padding: clamp(20px, 3vw, 40px); border: 1px solid var(--line); border-radius: 18px; background: var(--panel); } .gh.green { --l1: #12512b; --l2: #1c8742; --l3: #37c564; --l4: #a4f0b8; }
:global([data-theme='light'] .gh) { --l0: #e7e7e3; --l1: #ffc9a8; --l2: #ff8f4d; --l3: #e34b00; --l4: #8a2c00; } :global([data-theme='light'] .gh.green) { --l1: #a9e5b8; --l2: #4dbd6c; --l3: #1f8a40; --l4: #0f5225; }
.head, .foot { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px 24px; } h3 { font-size: clamp(24px, 2.4vw, 34px); font-weight: 850; line-height: 1.15; letter-spacing: -0.03em; } .head p { color: var(--soft); } .head a { color: var(--text); font-weight: 650; } .head a:hover { color: var(--accent); }
.switch { position: relative; display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 999px; background: var(--bg); } .switch i { position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc(50% - 4px); border-radius: 999px; background: var(--text); transition: transform 0.28s cubic-bezier(0.3, 0.9, 0.3, 1); } .green .switch i { transform: translateX(100%); } .switch button { position: relative; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: none; font-size: 16px; font-weight: 650; cursor: pointer; transition: color 0.2s; } .switch [aria-pressed='true'] { color: var(--bg); }
.roll { margin: 26px 0 20px; overflow-x: auto; scrollbar-width: thin; scrollbar-color: var(--line) transparent; } .chart { display: grid; grid-template-columns: 40px repeat(var(--weeks), minmax(0, 1fr)); grid-template-rows: 26px repeat(7, 1fr); column-gap: 4px; min-width: 860px; padding: 3px; font-size: 14.500px; line-height: 1; color: var(--soft); }
.month { grid-row: 1; white-space: nowrap; } .day { grid-column: 1; align-self: center; } .days { grid-column: 2 / -1; grid-row: 2 / -1; display: grid; grid-template-rows: repeat(7, auto); grid-template-columns: repeat(var(--weeks), minmax(0, 1fr)); grid-auto-flow: column; gap: 4px; border-radius: 4px; }
b { display: block; aspect-ratio: 1; border-radius: 22%; } .days b { transition: background 0.3s calc(var(--c) * 9ms); } .l0 { background: var(--l0); } .l1 { background: var(--l1); } .l2 { background: var(--l2); } .l3 { background: var(--l3); } .l4 { background: var(--l4); } .on { outline: 2px solid var(--text); outline-offset: 1px; }
.foot p { color: var(--soft); } .foot strong { color: var(--text); font-weight: 750; } .key { display: flex; align-items: center; gap: 5px; color: var(--soft); font-size: 15px; } .key b { width: 14px; } .key b:first-of-type { margin-left: 5px; } .key b:last-of-type { margin-right: 5px; }
.tip { position: absolute; z-index: 2; left: 0; top: 0; padding: 7px 12px; border-radius: 9px; background: var(--text); color: var(--bg); font-size: 15px; font-weight: 600; line-height: 1.35; white-space: nowrap; pointer-events: none; } .hear { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
</style>
