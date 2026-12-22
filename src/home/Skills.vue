<template>
  <section id="skills" class="sec wrap">
    <div class="k-head"><h2>What I build with</h2><p>The tools I reach for most come first.</p></div>
    <PillTabs v-model="at" class="pick" :items="skills.map((s, i) => [i, s.name])" label="Kinds of tools" />
    <div ref="box" class="k-box skills">
      <div class="side"><Transition :name="way"><ul :key="at"><li v-for="[n] in skills[at].items" :key="n" class="k-item"><i class="k-tile logo" aria-hidden="true" v-html="icons[n]"></i><p><b>{{ n }}</b><span v-if="uses(n)">{{ uses(n) }}</span></p></li></ul></Transition></div>
      <div class="k-in ink" :style="{ background: `rgb(${tint.map(v => v * 140).join(' ')})` }"><InkCard :tint="tint" :on="seen" :w="560" :h="560" /><Transition :name="way"><div :key="at" class="words"><i class="k-white" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="glyph[marks[at]]" /></svg></i><h3>{{ skills[at].name }}</h3><p>{{ skills[at].text }}</p></div></Transition></div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { icons } from './icons.js'
import { menus, projects, skills } from './data.js'
import { glyph } from './glyph.js'
import InkCard from './InkCard.vue'
import PillTabs from './PillTabs.vue'
import { useSeen } from './useSeen.js'
const at = ref(0), way = ref('next'), box = ref(null), seen = useSeen(box)
const marks = ['page', 'code', 'till', 'leaf', 'ticket']
const tint = computed(() => menus[at.value % menus.length].tint) // the navbar's three ink colours, in turn
const uses = n => { const c = projects.filter(p => p.tools.includes(n)).length; return c ? `In ${c} project${c > 1 ? 's' : ''} here` : '' }
watch(at, (a, b) => { way.value = a > b ? 'next' : 'prev' }, { flush: 'sync' })
</script>

<style scoped>
.pick { margin: 0 auto 14px; } .skills { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 14px; } .side { position: relative; overflow: hidden; }
ul { display: grid; grid-template-columns: 1fr 1fr; align-content: center; gap: 4px; min-height: 400px; height: 100%; margin: 0; padding: 0; list-style: none; } .logo { width: 56px; height: 56px; border-radius: 15px; background: #fff; box-shadow: inset 0 0 0 1px var(--line); } .logo :deep(svg) { width: 30px; height: 30px; fill: revert-layer; stroke: none; }
.logo :deep(svg[viewBox='0 0 512 149']) { width: 44px; } .ink { min-height: 400px; color: #fff; } .words { position: absolute; left: 26px; right: 26px; bottom: 24px; } h3 { font-size: clamp(28px, 3vw, 40px); font-weight: 680; line-height: 1.1; letter-spacing: -0.04em; } .words p { max-width: 30ch; margin-top: 8px; font-size: 18px; line-height: 1.45; }
.next-enter-active, .next-leave-active, .prev-enter-active, .prev-leave-active { transition: opacity 0.24s, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.24s; } ul.next-leave-active, ul.prev-leave-active { position: absolute; inset: 0; } .next-enter-from, .prev-leave-to { opacity: 0; transform: translateY(14px); filter: blur(5px); } .next-leave-to, .prev-enter-from { opacity: 0; transform: translateY(-14px); filter: blur(5px); }
@media (max-width: 860px) { .skills { grid-template-columns: minmax(0, 1fr); } ul { min-height: 0; } .ink { order: -1; min-height: 250px; } } @media (max-width: 480px) { .k-item { flex-direction: column; align-items: flex-start; gap: 9px; } }
</style>
