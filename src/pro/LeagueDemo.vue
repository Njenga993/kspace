<template>
  <div class="demo">
    <div class="results">
      <h3>Enter the round 9 results</h3>
      <div v-for="(m, i) in scores" :key="i" class="match">
        <div v-for="side in [0, 1]" :key="side" class="side">
          <span>{{ league.teams[league.next[i][side]] }}</span>
          <button type="button" :aria-label="`Take a goal from ${league.teams[league.next[i][side]]}`" :disabled="!m || m[side] === 0" @click="change(i, side, -1)"><svg viewBox="0 0 20 20"><path d="M4 10h12" /></svg></button>
          <output>{{ m ? m[side] : '-' }}</output>
          <button type="button" :aria-label="`Add a goal for ${league.teams[league.next[i][side]]}`" :disabled="m?.[side] === 9" @click="change(i, side, 1)"><svg viewBox="0 0 20 20"><path d="M4 10h12M10 4v12" /></svg></button>
        </div>
      </div>
      <div class="acts"><button type="button" class="btn gold" @click="playRound">Play the round</button><button type="button" class="btn ghost" :disabled="!touched" @click="reset">Clear results</button></div>
    </div>

    <div class="tablebox">
      <table>
        <caption>Division One, live from your results. Made-up clubs.</caption>
        <thead><tr><th scope="col"><span class="sr">Position</span></th><th scope="col" class="team">Team</th><th scope="col">P</th><th scope="col" class="wide">W</th><th scope="col" class="wide">D</th><th scope="col" class="wide">L</th><th scope="col">GD</th><th scope="col">Pts</th><th scope="col" class="wide form">Form</th></tr></thead>
        <TransitionGroup tag="tbody" name="row">
          <tr v-for="(r, i) in rows" :key="r.id" :class="{ lead: i === 0 }">
            <td class="pos">{{ i + 1 }}<svg v-if="r.move" :class="r.move > 0 ? 'up' : 'down'" viewBox="0 0 10 10" role="img" :aria-label="r.move > 0 ? `up ${r.move}` : `down ${-r.move}`"><path :d="r.move > 0 ? 'M5 1 9.5 9h-9z' : 'M5 9 .5 1h9z'" /></svg></td>
            <th scope="row" class="team">{{ r.name }}</th><td>{{ r.p }}</td><td class="wide">{{ r.w }}</td><td class="wide">{{ r.d }}</td><td class="wide">{{ r.l }}</td><td>{{ r.gd > 0 ? '+' : '' }}{{ r.gd }}</td><td class="pts">{{ r.pts }}</td>
            <td class="wide form"><i v-for="(f, n) in r.form.slice(-5)" :key="n" :class="f">{{ f }}</i></td>
          </tr>
        </TransitionGroup>
      </table>
      <p class="sr" role="status">{{ touched ? `${rows[0].name} lead with ${rows[0].pts} points` : '' }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { league } from './data.js'

const scores = ref(league.next.map(() => null))
const touched = computed(() => scores.value.some(Boolean))

/* Same rules as UwanjaOS itself: points, goal difference, goals scored, then name */
function standings(matches) {
  const t = Object.fromEntries(Object.entries(league.teams).map(([id, name]) => [id, { id, name, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, form: [] }]))
  const add = (r, f, a) => {
    r.p++; r.gf += f; r.ga += a; r.gd = r.gf - r.ga
    if (f > a) { r.w++; r.pts += 3; r.form.push('W') } else if (f === a) { r.d++; r.pts++; r.form.push('D') } else { r.l++; r.form.push('L') }
  }
  for (const [h, a, hg, ag] of matches) { add(t[h], hg, ag); add(t[a], ag, hg) }
  return Object.values(t).sort((x, y) => y.pts - x.pts || y.gd - x.gd || y.gf - x.gf || x.name.localeCompare(y.name))
}
const before = standings(league.played).map(r => r.id)
const rows = computed(() => {
  const now = league.next.flatMap(([h, a], i) => scores.value[i] ? [[h, a, ...scores.value[i]]] : [])
  return standings([...league.played, ...now]).map((r, i) => ({ ...r, move: before.indexOf(r.id) - i }))
})

function change(i, side, d) {
  stop()
  const m = scores.value[i] ? [...scores.value[i]] : [0, 0]
  m[side] = Math.min(9, Math.max(0, m[side] + d))
  scores.value[i] = m
}
let timer
const stop = () => clearTimeout(timer)
function reset() { stop(); scores.value = league.next.map(() => null) }
const goals = () => [0, 0, 1, 1, 1, 2, 2, 3][Math.floor(Math.random() * 8)]
function playRound() {
  reset()
  const next = i => { if (i < league.next.length) { scores.value[i] = [goals(), goals()]; timer = setTimeout(next, 650, i + 1) } }
  timer = setTimeout(next, 200, 0)
}
onUnmounted(stop)
</script>

<style scoped>
.demo { display: grid; grid-template-columns: minmax(300px, 0.72fr) 1.28fr; background: #fff; color: var(--ink); }
.results { padding: 28px clamp(18px, 2.4vw, 34px) 30px; background: #e4e9e4; }
h3 { margin: 0 0 6px; font-size: 19px; }
.match { padding: 12px 0; border-bottom: 1px solid #c3ccc5; }
.side { display: grid; grid-template-columns: 1fr 44px 30px 44px; align-items: center; } .side span { font-weight: 550; line-height: 1.2; }
.side button { width: 44px; height: 40px; padding: 12px; border: 0; background: none; color: var(--green); cursor: pointer; } .side button:hover:enabled { background: var(--green); color: #fff; } .side button:disabled { opacity: 0.3; cursor: default; }
.side svg { display: block; width: 16px; margin: auto; stroke: currentColor; stroke-width: 2.4; } output { text-align: center; font-size: 20px; font-weight: 700; }
.acts { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; } .ghost { background: none; border-color: var(--green); color: var(--green); } .ghost:hover:enabled { background: var(--green); color: #fff; } .ghost:disabled { opacity: 0.4; cursor: default; }
.tablebox { padding: 28px clamp(14px, 2.4vw, 34px) 26px; }
table { width: 100%; border-collapse: collapse; } caption { padding-bottom: 12px; text-align: left; color: var(--soft); }
thead th { padding: 6px 4px; font-size: 15px; font-weight: 550; color: var(--soft); } th, td { text-align: center; } .team { text-align: left; }
tbody tr { background: #fff; } tbody th, tbody td { height: 49px; padding: 0 4px; border-top: 1px solid #dde2de; } tbody th { font-weight: 600; line-height: 1.15; } .lead th, .lead td { background: #e9f0ec; }
.pos { width: 52px; white-space: nowrap; font-weight: 600; } .pos svg { width: 10px; margin-left: 6px; } .up { fill: #1f7a52; } .down { fill: #a8402f; } .pts { font-size: 18px; font-weight: 750; }
.form { white-space: nowrap; } td.form i { display: inline-block; width: 22px; height: 22px; margin-left: 3px; font: 700 13px/22px var(--font); color: #fff; } .W { background: #1f7a52; } .D { background: #6d7671; } .L { background: #a8402f; }
.row-move { transition: transform 0.55s cubic-bezier(0.3, 0, 0.1, 1); }
@media (max-width: 900px) { .demo { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 560px) { .wide { display: none; } }
</style>
