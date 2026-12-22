<template>
  <section id="experience" class="sec wrap">
    <h2>Four commits so far</h2>
    <p class="lead">My career as a git log. Pick an entry to see what changed.</p>
    <div class="log">
      <ol role="tablist" aria-label="Jobs" aria-orientation="vertical" @keydown="keys">
        <li v-for="(j, i) in jobs" :key="j.place" role="presentation"><button :id="`job-${i}`" ref="tabs" type="button" role="tab" :aria-selected="i === at" :tabindex="i === at ? 0 : -1" aria-controls="diff" @click="at = i"><code>{{ hash(j) }}</code><b>{{ j.role }}</b><span>{{ j.place }}, {{ j.when }}</span></button></li>
      </ol>
      <div id="diff" class="diff" role="tabpanel" :aria-labelledby="`job-${at}`">
        <Transition name="swap" mode="out-in"><div :key="at">
          <h3>{{ jobs[at].place }}</h3><p>{{ jobs[at].text }}</p>
          <ul><li v-for="d in jobs[at].did" :key="d">{{ d }}</li></ul>
          <p class="soft">{{ jobs[at].tools }}</p>
        </div></Transition>
      </div>
    </div>
    <GithubChart />
  </section>
</template>

<script setup>
import { nextTick, ref } from 'vue'
import { jobs } from '../data.js'
import GithubChart from '../GithubChart.vue'
const at = ref(0), tabs = ref([])
function hash(j) { let h = 2166136261; for (const c of j.place + j.when) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) } return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7) }
function keys(e) {
  const to = { ArrowDown: at.value + 1, ArrowUp: at.value - 1, Home: 0, End: jobs.length - 1 }[e.key]
  if (to === undefined) return
  e.preventDefault(); at.value = Math.max(0, Math.min(jobs.length - 1, to)); nextTick(() => tabs.value[at.value].focus())
}
</script>

<style scoped>
.lead { margin: 22px 0 44px; font-size: 20px; color: var(--soft); } .log { display: grid; grid-template-columns: 1fr 1.25fr; gap: 24px clamp(24px, 5vw, 80px); align-items: start; }
ol { margin: 0; padding: 0; list-style: none; } ol li { position: relative; } ol li::before { content: ''; position: absolute; left: 10px; top: 0; bottom: 0; width: 2px; background: var(--line); } ol li:first-child::before { top: 30px; } ol li:last-child::before { bottom: calc(100% - 30px); }
ol button { position: relative; display: block; width: 100%; padding: 18px 20px 18px 46px; border: 0; border-radius: 14px; background: none; text-align: left; line-height: 1.4; cursor: pointer; } ol button::before { content: ''; position: absolute; left: 3px; top: 22px; width: 16px; height: 16px; border: 3px solid var(--soft); border-radius: 50%; background: var(--bg); } ol button:hover b { color: var(--accent); }
[aria-selected='true']::before { background: var(--orange); border-color: var(--orange); } code { float: right; font: 15px/1.7 var(--mono); color: var(--soft); } [aria-selected='true'] code { color: var(--accent); } b { display: block; font-size: 21px; font-weight: 800; letter-spacing: -0.02em; } ol span { color: var(--soft); }
.diff { min-height: 410px; padding: clamp(22px, 3vw, 40px); border-radius: 18px; background: var(--panel); border: 1px solid var(--line); } h3 { margin-bottom: 10px; font-size: clamp(24px, 2.4vw, 34px); font-weight: 850; line-height: 1.1; letter-spacing: -0.03em; } .diff p { max-width: 58ch; }
ul { margin: 24px 0; padding: 0; list-style: none; border-radius: 8px; overflow: hidden; } ul li { position: relative; padding: 12px 16px 12px 44px; background: var(--tint); font-weight: 550; } ul li + li { margin-top: 2px; } ul li::before { content: '+'; position: absolute; left: 18px; font: 700 18px/1.5 var(--mono); color: var(--accent); }
.swap-enter-active, .swap-leave-active { transition: opacity 0.15s; } .swap-enter-from, .swap-leave-to { opacity: 0; }
@media (max-width: 860px) { .log { grid-template-columns: minmax(0, 1fr); } .diff { min-height: 0; } }
</style>
