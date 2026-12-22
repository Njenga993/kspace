<template>
  <section id="skills" class="skills"><div class="wrap sec grid">
    <div class="left">
      <h2>What I build with</h2>
      <p class="lead">The closer a tool sits to the centre, the more I reach for it.</p>
      <div class="tabs" role="group" aria-label="Kinds of tools"><button v-for="(s, i) in skills" :key="s.name" type="button" :aria-pressed="i === at" @click="at = i; hot = ''">{{ s.name }}</button></div>
      <p class="text">{{ skills[at].text }}</p>
      <ul><li v-for="[n] in skills[at].items" :key="n"><button type="button" :class="{ on: hot === n }" @mouseenter="hot = n" @mouseleave="hot = ''" @focus="hot = n" @blur="hot = ''" @click="hot = n">{{ n }}<span v-if="uses(n)">{{ uses(n) }}</span></button></li></ul>
    </div>
    <div class="orbit" :class="{ hold: hot }" aria-hidden="true">
      <i v-for="r in rings" :key="r.level" class="ring" :style="{ '--d': r.size }"></i>
      <div v-for="r in rings" :key="`${at}${r.level}`" class="spin" :style="{ '--d': r.size, '--t': r.time, '--way': r.way }">
        <div v-for="t in r.items" :key="t.name" class="tool" :class="{ hot: hot === t.name, dim: hot && hot !== t.name }" :style="{ left: `${t.x}%`, top: `${t.y}%` }" @mouseenter="hot = t.name" @mouseleave="hot = ''"><div v-html="icons[t.name]"></div></div>
      </div>
      <div class="hub"><b>{{ hot || skills[at].name }}</b></div>
    </div>
  </div></section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { icons } from '../icons.js'
import { projects, skills } from '../data.js'
const at = ref(0), hot = ref('')
const uses = n => { const c = projects.filter(p => p.tools.includes(n)).length; return c ? `in ${c} project${c > 1 ? 's' : ''}` : '' }
const rings = computed(() => [[3, '46%', '70s', 'normal'], [2, '71%', '95s', 'reverse'], [1, '96%', '120s', 'normal']].map(([level, size, time, way]) => {
  const list = skills[at.value].items.filter(i => i[1] === level)
  return { level, size, time, way, items: list.map(([name], i) => { const a = (i / list.length + level * 0.31) * Math.PI * 2; return { name, x: 50 + 50 * Math.cos(a), y: 50 + 50 * Math.sin(a) } }) }
}))
</script>

<style scoped>
.skills { background: var(--deep); overflow: clip; } .grid { display: grid; grid-template-columns: 1fr minmax(0, 560px); gap: 50px clamp(30px, 6vw, 100px); align-items: center; }
.lead { margin: 22px 0 34px; font-size: 20px; color: var(--soft); max-width: 40ch; }
.tabs { display: flex; flex-wrap: wrap; gap: 8px; } .tabs button { min-height: 46px; padding: 0 20px; border: 1.5px solid var(--line); border-radius: 999px; background: none; font-weight: 650; cursor: pointer; } .tabs button:hover { border-color: var(--text); } .tabs [aria-pressed='true'] { background: var(--orange); border-color: var(--orange); color: var(--on-orange); }
.text { margin: 28px 0 10px; font-size: 19px; } ul { display: grid; grid-template-columns: 1fr 1fr; gap: 0 30px; margin: 0; padding: 0; list-style: none; min-height: 204px; align-content: start; } li button { display: flex; justify-content: space-between; align-items: baseline; width: 100%; padding: 11px 0; border: 0; border-bottom: 1px solid var(--line); background: none; font-weight: 600; text-align: left; cursor: default; } li span { font-size: 15px; font-weight: 400; color: var(--soft); } li .on { color: var(--accent); }
.orbit { position: relative; width: 100%; aspect-ratio: 1; margin: auto; } .ring, .spin, .hub { position: absolute; left: 50%; top: 50%; border-radius: 50%; } .ring, .spin { width: var(--d); height: var(--d); translate: -50% -50%; } .ring { border: 1.5px solid var(--line); }
.spin { animation: go var(--t) linear infinite var(--way); pointer-events: none; } .tool { position: absolute; width: clamp(46px, 11vw, 66px); height: clamp(46px, 11vw, 66px); translate: -50% -50%; pointer-events: auto; animation: back var(--t) linear infinite var(--way); } .hold .spin, .hold .tool { animation-play-state: paused; }
.tool div { display: grid; place-items: center; width: 100%; height: 100%; border-radius: 50%; background: #fff; border: 1.5px solid var(--line); transition: transform 0.25s, opacity 0.25s; } .tool :deep(svg) { width: 52%; height: 52%; } .hot div { transform: scale(1.28); } .dim div { opacity: 0.35; }
.hub { display: grid; place-items: center; width: 25%; aspect-ratio: 1; translate: -50% -50%; padding: 6px; background: var(--orange); color: var(--on-orange); text-align: center; font-size: clamp(15px, 1.7vw, 21px); line-height: 1.1; letter-spacing: -0.02em; } .hub b { font-weight: 800; }
@keyframes go { to { rotate: 360deg; } } @keyframes back { to { rotate: -360deg; } }
@media (max-width: 960px) { .grid { grid-template-columns: minmax(0, 1fr); } .orbit { max-width: 460px; order: 0; } } @media (max-width: 520px) { ul { grid-template-columns: 1fr; min-height: 0; } }
</style>
