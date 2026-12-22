<template>
  <section id="experience" class="sec wrap">
    <div class="k-head"><h2>Four commits so far</h2><p>My career as a git log. Pick an entry to see what changed.</p></div>
    <div class="k-box log">
      <ol role="tablist" aria-label="Jobs" aria-orientation="vertical" @keydown="keys">
        <li v-for="(j, i) in jobs" :key="j.place" role="presentation"><button :id="`job-${i}`" ref="tabs" class="k-item" :class="{ on: i === at }" type="button" role="tab" :aria-selected="i === at" :tabindex="i === at ? 0 : -1" aria-controls="diff" @click="at = i"><i class="k-tile" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2v6M12 16v6M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" /></svg></i><div><b>{{ j.role }}</b><span>{{ j.place }}</span><span>{{ j.when }}</span></div><code>{{ hash(j) }}</code></button></li>
      </ol>
      <div id="diff" class="k-in diff" role="tabpanel" :aria-labelledby="`job-${at}`">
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
import { jobs } from './data.js'
import GithubChart from './GithubChart.vue'
const at = ref(0), tabs = ref([])
function hash(j) { let h = 2166136261; for (const c of j.place + j.when) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) } return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7) }
function keys(e) {
  const to = { ArrowDown: at.value + 1, ArrowUp: at.value - 1, Home: 0, End: jobs.length - 1 }[e.key]
  if (to === undefined) return
  e.preventDefault(); at.value = Math.max(0, Math.min(jobs.length - 1, to)); nextTick(() => tabs.value[at.value].focus())
}
</script>

<style scoped>
.log { display: grid; grid-template-columns: 1fr 1.3fr; gap: 14px; } ol { display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 2px 0; list-style: none; } ol li { position: relative; } ol li + li::before { content: ''; position: absolute; left: 33px; top: -8px; width: 2px; height: 12px; background: var(--line); }
ol button { padding: 15px 14px 15px 12px; } ol button > div { flex: 1; } code { align-self: flex-start; font: 14.500px/1.7 var(--mono); color: var(--soft); } .on code { color: var(--accent); }
.diff { display: flex; align-items: center; min-height: 420px; padding: clamp(22px, 3.200vw, 44px); background: var(--bg); } .diff > div { width: 100%; } h3 { margin-bottom: 12px; font-size: clamp(25px, 2.600vw, 36px); font-weight: 680; line-height: 1.1; letter-spacing: -0.035em; } .diff p { max-width: 58ch; }
ul { display: grid; gap: 6px; margin: 26px 0; padding: 0; list-style: none; } ul li { position: relative; padding: 13px 18px 13px 48px; border-radius: 13px; background: var(--panel); font-weight: 550; } ul li::before { content: '+'; position: absolute; left: 20px; font: 700 18px/1.5 var(--mono); color: var(--accent); }
.swap-enter-active, .swap-leave-active { transition: opacity 0.18s, transform 0.22s, filter 0.18s; } .swap-enter-from { opacity: 0; transform: translateY(12px); filter: blur(5px); } .swap-leave-to { opacity: 0; transform: translateY(-12px); filter: blur(5px); }
@media (max-width: 860px) { .log { grid-template-columns: minmax(0, 1fr); } .diff { min-height: 0; } }
</style>
