<template>
  <section id="tools" class="tools">
    <div class="wrap grid">
      <div class="left">
        <h2>Pick a tool, see where I used it</h2>
        <ul>
          <li v-for="t in used" :key="t.name"><button type="button" :aria-pressed="pick === t.name" @click="pick = pick === t.name ? '' : t.name">{{ t.name }}<span>{{ t.n }}</span></button></li>
        </ul>
        <p>Also in the toolbox: {{ alsoUse.join(', ') }}.</p>
      </div>
      <div class="wall">
        <p class="note" aria-live="polite">{{ pick ? `${pick} is in ${count} of the ${shops.length} shops` : `All ${shops.length} shops. Tap a sign to go in.` }}</p>
        <button v-for="(s, i) in shops" :key="s.id" type="button" class="board" :class="{ off: pick && !s.tools.includes(pick) }" :style="{ background: s.look.sign, color: s.look.ink, fontFamily: `'${s.look.font}', sans-serif` }" @click="$emit('enter', i)">{{ s.name }}</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { alsoUse, shops } from './data.js'
defineEmits(['enter'])
const pick = ref('')
const used = [...new Set(shops.flatMap(s => s.tools))].map(name => ({ name, n: shops.filter(s => s.tools.includes(name)).length })).sort((a, b) => b.n - a.n)
const count = computed(() => shops.filter(s => s.tools.includes(pick.value)).length)
</script>

<style scoped>
.tools { padding: clamp(64px, 10vh, 120px) 0; background: #24598a; color: #fff; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px clamp(30px, 6vw, 90px); }
ul { display: flex; flex-wrap: wrap; gap: 10px; margin: 30px 0 26px; padding: 0; list-style: none; }
li button { min-height: 46px; padding: 0 16px; border: 2px solid #fff; background: none; color: #fff; font: 600 17px var(--body); cursor: pointer; transition: background 0.15s; } li span { margin-left: 9px; font-weight: 400; }
li button:hover { background: #143a5e; } li [aria-pressed='true'] { background: #f2b92b !important; border-color: #f2b92b; color: #10241f; }
.left p { max-width: 52ch; margin: 0; font-size: 17px; }
.wall { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-content: start; }
.note { grid-column: 1 / -1; margin: 0 0 6px; font-size: 18px; font-weight: 600; }
.board { min-height: 82px; padding: 10px 14px; border: 0; font-size: clamp(17px, 1.7vw, 24px); line-height: 1.1; cursor: pointer; transform-origin: 50% -20px; transition: opacity 0.35s, transform 0.35s; }
.board:first-of-type { grid-column: 1 / -1; min-height: 100px; font-size: clamp(26px, 3vw, 42px); }
.board:hover { transform: rotate(-1.6deg); } .off { opacity: 0.16; transform: scale(0.94); }
@media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
</style>
