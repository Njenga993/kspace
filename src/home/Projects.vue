<template>
  <section id="projects" class="projects"><div class="sec wrap">
    <div class="k-head"><h2>Work that’s out in the world</h2><p>Ten projects for shops, farms, builders and football. Open one to look inside.</p></div>
    <div class="k-box row" @keydown="keys">
      <article v-for="(p, i) in projects" :key="p.id" class="k-in" :class="{ on: i === at, warm: i % 2 }">
        <img :src="p.image" :alt="i === at ? `Screenshot of ${p.name}` : ''" loading="lazy" width="1400" height="686" />
        <button class="tab" type="button" :aria-expanded="i === at" :aria-label="p.name" @click="at = i" @mouseenter="hover(i)" @mouseleave="stop"><span>{{ p.short || p.name }}</span></button>
        <div class="info" :inert="i !== at"><div>
          <h3>{{ p.name }}<em v-if="p.status">{{ p.status }}</em></h3><p>{{ p.summary }}</p>
          <div class="acts"><button class="btn fill" type="button" @click="show(i)">Look inside</button><a v-if="p.live" class="btn line" :href="p.live" target="_blank" rel="noopener">Visit the site</a></div>
        </div></div>
      </article>
    </div>
  </div>
  <dialog ref="dlg" :aria-label="projects[inside].name" @click.self="dlg.close()">
    <div class="case">
      <header><h3>{{ projects[inside].name }}</h3><button type="button" class="x" aria-label="Close" @click="dlg.close()"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19" /></svg></button></header>
      <img :src="projects[inside].image" :alt="`Screenshot of ${projects[inside].name}`" width="1400" height="686" />
      <div class="cols">
        <div><h4>The problem</h4><p>{{ projects[inside].problem }}</p><blockquote v-if="projects[inside].quote"><p>{{ projects[inside].quote.text }}</p><footer>{{ projects[inside].quote.by }}</footer></blockquote></div>
        <div><h4>What I built</h4><ul><li v-for="b in projects[inside].built" :key="b">{{ b }}</li></ul><h4>Built with</h4><p>{{ projects[inside].tools.join(', ') }}</p><p v-if="projects[inside].note" class="soft">{{ projects[inside].note }}</p>
          <div v-if="projects[inside].live || projects[inside].code" class="acts"><a v-if="projects[inside].live" class="btn fill" :href="projects[inside].live" target="_blank" rel="noopener">Visit the site</a><a v-if="projects[inside].code" class="btn line" :href="projects[inside].code" target="_blank" rel="noopener">See the code</a></div></div>
      </div>
      <nav aria-label="More projects"><button type="button" @click="step(-1)">Previous project</button><button type="button" @click="step(1)">Next project</button></nav>
    </div>
  </dialog></section>
</template>

<script setup>
import { nextTick, ref } from 'vue'
import { projects } from './data.js'
const at = ref(0), inside = ref(0), dlg = ref(null)
let timer
// A short pause, so sweeping the mouse across does not set every strip off
const hover = i => { if (matchMedia('(hover: hover) and (min-width: 861px)').matches) timer = setTimeout(() => { at.value = i }, 130) }
const stop = () => clearTimeout(timer)
function keys(e) {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
  if (!d || !e.target.matches('.tab')) return
  e.preventDefault(); at.value = (at.value + d + projects.length) % projects.length
  const row = e.currentTarget; nextTick(() => row.querySelectorAll('.tab')[at.value].focus())
}
function show(i) { inside.value = i; nextTick(() => { dlg.value.showModal(); dlg.value.scrollTop = 0 }) }
function step(d) { inside.value = at.value = (inside.value + d + projects.length) % projects.length; dlg.value.scrollTop = 0 }
defineExpose({ open(id) { const i = projects.findIndex(p => p.id === id); at.value = i; show(i) } })
</script>

<style scoped>
.row { display: flex; gap: 8px; height: 610px; } article { flex: 1 1 0; background: #1a1a1a; transition: flex-grow 0.55s cubic-bezier(0.3, 0, 0.1, 1); } .on { flex-grow: 14; }
article > img { position: absolute; inset: 0 0 auto; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; filter: grayscale(1) contrast(1.08) brightness(0.5); transition: filter 0.45s; } .warm > img { filter: grayscale(1) contrast(1.25) brightness(0.62); } article.on > img { filter: none; } .on > img { height: 360px; object-position: 0 0; }
/* the same orange tiles as the wall in the hero */
.warm::before { content: ''; position: absolute; inset: 0; z-index: 1; background: #ff5500; mix-blend-mode: multiply; pointer-events: none; transition: opacity 0.3s; } .warm.on::before, .warm:hover::before { opacity: 0; } article:hover > img { filter: none; }
.tab { position: absolute; inset: 0; z-index: 2; padding: 0; border: 0; background: none; color: #fff; cursor: pointer; } .tab span { position: absolute; left: 50%; bottom: 14px; writing-mode: vertical-rl; rotate: 180deg; translate: -50% 0; padding: 14px 7px; border-radius: 999px; background: #1a1a1a; font-size: 16px; font-weight: 650; line-height: 1.2; white-space: nowrap; } .tab:focus-visible { outline-offset: -4px; } .on .tab { visibility: hidden; }
.info { position: absolute; inset: 360px 0 0; display: flex; align-items: center; background: var(--bg); opacity: 0; transition: opacity 0.2s; } .on .info { opacity: 1; transition-delay: 0.28s; } .info > div { width: 760px; flex: none; max-width: 100%; padding: 0 30px; } h3 { font-size: 34px; font-weight: 680; line-height: 1.1; letter-spacing: -0.035em; } em { margin-left: 12px; font-size: 16px; font-style: normal; font-weight: 650; letter-spacing: 0; color: var(--accent); vertical-align: middle; } .info p { margin: 9px 0 18px; max-width: 62ch; line-height: 1.5; } .acts { display: flex; flex-wrap: wrap; gap: 10px; }
dialog { width: min(1040px, 100vw); max-width: none; max-height: 92dvh; margin: auto; padding: 9px; border: 1px solid var(--line); border-radius: 27px; background: var(--panel); color: var(--text); overscroll-behavior: contain; } dialog::backdrop { background: rgb(0 0 0 / 0.72); } dialog[open] { animation: up 0.35s cubic-bezier(0.2, 0.8, 0.2, 1); } @keyframes up { from { transform: translateY(40px); opacity: 0; } }
header { position: sticky; top: 0; z-index: 1; display: flex; justify-content: space-between; align-items: center; gap: 14px; padding: 14px 14px 14px clamp(14px, 3vw, 30px); background: var(--panel); } .x { flex: none; width: 46px; height: 46px; padding: 12px; border: 0; border-radius: 50%; background: var(--hover); cursor: pointer; } .x:hover { background: var(--text); color: var(--bg); } .x svg { display: block; stroke: currentColor; stroke-width: 2.5; }
.case > img { display: block; width: 100%; height: auto; border-radius: 19px; } .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 26px clamp(26px, 5vw, 60px); padding: clamp(22px, 4vw, 40px); } h4 { margin: 0 0 6px; font-size: 18px; font-weight: 650; } .cols ul { margin: 0 0 24px; padding-left: 20px; } .cols li { margin-bottom: 6px; } .cols li::marker { color: var(--accent); } .cols .acts { margin-top: 24px; } blockquote { margin: 26px 0 0; padding: 20px 22px; border-radius: 16px; background: var(--hover); } blockquote footer { margin-top: 8px; font-weight: 700; }
nav { display: flex; justify-content: space-between; border-top: 1px solid var(--line); } nav button { padding: 20px clamp(20px, 4vw, 40px); border: 0; background: none; font-weight: 600; color: var(--soft); cursor: pointer; } nav button:hover { color: var(--text); }
@media (max-width: 1100px) and (min-width: 861px) { .tab span { font-size: 16px; } }
@media (max-width: 860px) {
  .cols { grid-template-columns: minmax(0, 1fr); } .row { flex-direction: column; height: auto; } article { flex: none; height: 72px; } article.on { height: auto; } .tab span { writing-mode: horizontal-tb; rotate: none; translate: 0 50%; left: 14px; bottom: 50%; padding: 7px 14px; }
  .on > img { position: static; height: auto; border-radius: 0; } .info { position: static; display: none; } .on .info { display: block; } .info > div { width: auto; padding: 22px 20px 26px; } h3 { font-size: 27px; } em { display: block; margin: 6px 0 0; } dialog { max-height: 100dvh; border-radius: 0; border: 0; }
}
</style>
