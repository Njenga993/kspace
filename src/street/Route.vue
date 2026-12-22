<template>
  <section id="route" class="route">
    <div class="wrap top">
      <h2>The route so far</h2>
      <p>I studied Information Science at Meru University of Science and Technology from 2020 to 2024, and worked alongside it from 2021. Four stops have brought me here. Tap one to see what I did there.</p>
    </div>
    <div class="wrap line" :style="{ '--at': at }">
      <div class="van" aria-hidden="true"><Matatu :turn="at * 720" :driver="kelvin" /></div>
      <div class="tar" aria-hidden="true"></div>
      <ol>
        <li v-for="(r, i) in route" :key="r.place">
          <button type="button" :aria-pressed="i === at" @click="at = i"><i></i><b>{{ r.place }}</b><span>{{ r.when }}</span></button>
        </li>
      </ol>
    </div>
    <div class="wrap stop" aria-live="polite">
      <div :key="at" class="card">
        <h3>{{ route[at].role }}</h3>
        <p>{{ route[at].text }}</p>
        <p class="with">Worked with {{ route[at].tools.join(', ') }}</p>
      </div>
      <a class="btn dark" :href="contact.resume" target="_blank" rel="noopener">Open my résumé (PDF)</a>
    </div>
    <div class="said wrap">
      <h2>What shop owners say</h2>
      <div><blockquote v-for="s in quoted" :key="s.id"><p>{{ s.quote.text }}</p><footer><b>{{ s.quote.by }}</b> at {{ s.name }}</footer></blockquote></div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import Matatu from './Matatu.vue'
import kelvin from './img/kelvin-thumb.webp'
import { contact, route, shops } from './data.js'
const at = ref(route.length - 1)
const quoted = shops.filter(s => s.quote)
</script>

<style scoped>
.route { padding: clamp(64px, 10vh, 120px) 0 0; background: var(--plaster); color: var(--ink); transition: background 0.8s, color 0.8s; }
.top { display: grid; grid-template-columns: 1.1fr 1fr; gap: 20px 60px; align-items: end; } .top p { margin: 0; max-width: 58ch; font-size: 18px; }
.line { position: relative; margin-top: 60px; padding-top: 118px; }
.van { position: absolute; top: 0; left: 0; width: 25%; transform: translateX(calc(var(--at) * 100%)); transition: transform 0.9s cubic-bezier(0.5, 0, 0.2, 1); } .van :deep(svg) { width: 218px; } .van :deep(g) { transition: transform 0.9s cubic-bezier(0.5, 0, 0.2, 1); }
.van { padding: 0 max(0px, calc((100vw - 1240px) / 99)); }
.tar { height: 24px; background: var(--line); }
ol { display: grid; grid-template-columns: repeat(4, 1fr); margin: 0; padding: 0; list-style: none; }
li button { width: 100%; padding: 0 16px 14px 0; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
li i { display: block; width: 20px; height: 20px; margin: -22px 0 16px 4px; background: var(--plaster); position: relative; } li [aria-pressed='true'] i { background: #f2b92b; }
li b { display: block; font-size: 18px; line-height: 1.25; text-decoration: underline transparent 3px; text-underline-offset: 5px; } li button:hover b, li [aria-pressed='true'] b { text-decoration-color: #f2b92b; } li span { display: block; margin-top: 4px; }
.stop { display: flex; justify-content: space-between; align-items: end; gap: 30px; margin-top: 30px; }
.card { max-width: 720px; min-height: 172px; animation: in 0.4s; } .card h3 { margin: 0 0 8px; font: 400 clamp(24px, 2.6vw, 34px)/1.15 'Bowlby One', sans-serif; } .card p { margin: 0; font-size: 18px; } .card .with { margin-top: 10px; font-size: 16px; font-weight: 600; }
.stop .btn { flex: none; }
@keyframes in { from { opacity: 0; transform: translateX(-24px); } }
.said { margin-top: clamp(60px, 10vh, 110px); padding-bottom: clamp(64px, 10vh, 120px); }
.said > div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; margin-top: 30px; }
blockquote { margin: 0; padding: 28px; display: flex; flex-direction: column; justify-content: space-between; gap: 22px; font-size: 18px; line-height: 1.5; color: #fff; background: #2b6b36; } blockquote:nth-child(2) { background: #6d3a20; } blockquote:nth-child(3) { background: #f2b92b; color: #10241f; }
blockquote p { margin: 0; } blockquote footer { font-size: 16px; }
@media (max-width: 860px) {
  .top, .said > div { grid-template-columns: 1fr; }
  .line { padding: 0; margin-top: 40px; } .van, .tar { display: none; }
  ol { grid-template-columns: 1fr; border-left: 18px solid var(--line); } li button { padding: 12px 0 12px 20px; position: relative; } li i { position: absolute; left: -15px; top: 17px; margin: 0; width: 12px; height: 12px; }
  .stop { flex-direction: column; align-items: flex-start; } .card { min-height: 0; }
}
</style>
