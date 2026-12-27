<template>
  <section ref="hero" class="hero">
    <!-- the wall: five columns of my own work, leaning back, drifting in opposite directions -->
    <div class="wall" aria-hidden="true"><div class="plane">
      <div v-for="(col, c) in columns" :key="c" class="col" :style="{ '--t': `${col.time}s` }" :class="{ down: c % 2 }">
        <div v-for="half in 2" :key="half" class="run">
          <button v-for="t in col.tiles" :key="t.pic" type="button" tabindex="-1" :class="{ warm: t.warm }" @click="$emit('open', t.id)"><img :src="pics[`./img/wall/${t.pic}.webp`]" alt="" width="800" height="600" /><span>{{ name(t.id) }}</span></button>
        </div>
      </div>
    </div></div>
    <div class="fade" aria-hidden="true"></div>
    <div class="say">
      <h1>I build software <br />businesses actually use</h1>
      <p>I’m Kelvin Kamau, a full-stack developer in Nairobi. Online shops, point of sale and football leagues, built for the people who run them.</p>
      <a class="go" href="#projects">See the work <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 4.500 16.500 10 11 15.500" /></svg></a>
    </div>
  </section>
</template>

<script setup>
import { projects } from './data.js'
defineEmits(['open'])
const pics = import.meta.glob('./img/wall/*.webp', { eager: true, import: 'default' })
const name = id => projects.find(p => p.id === id).name
// warm tiles are tinted orange, the rest are black and white. Pointing at one shows its real colours.
const t = (pic, id, warm = false) => ({ pic, id, warm })
const columns = [
  { time: 95, tiles: [t('seeds', 'seedsavers', true), t('utable', 'uwanjaos'), t('elix', 'elixir'), t('nyak', 'nyakazi', true)] },
  { time: 80, tiles: [t('umatch', 'uwanjaos', true), t('agro', 'agrodakk'), t('conf', 'conference')] },
  { time: 105, tiles: [t('lamp', 'uwanjaos', true), t('sell', 'sellsync'), t('uteam', 'uwanjaos', true), t('grea', 'greania')] },
  { time: 88, tiles: [t('bounty', 'bounty', true), t('uhome', 'uwanjaos'), t('inof', 'inofo', true)] },
  { time: 98, tiles: [t('mary', 'mary'), t('village', 'village', true), t('uscore', 'uwanjaos'), t('agro', 'agrodakk', true)] },
]
</script>

<style scoped>
.hero { position: relative; height: 100svh; min-height: 620px; overflow: hidden; background: var(--ground); --ground: #0f0f0f; --dim: 0.54; } :global([data-theme='light'] .hero) { --ground: #f3f3f1; --dim: 0.9; }
.wall { position: absolute; inset: 0; perspective: 1150px; perspective-origin: 42% 30%; }
.plane { position: absolute; left: 50%; top: -34%; display: flex; gap: 15px; width: max(118vw, 1180px); height: 175%; transform: translateX(-50%) rotateX(27deg) rotateZ(-1deg); transform-origin: 50% 40%; }
.col { flex: 1; animation: drift var(--t) linear infinite; will-change: transform; height: max-content; } .down { animation-direction: reverse; } @keyframes drift { to { transform: translateY(-50%); } } .wall:hover .col { animation-play-state: paused; }
.run { display: flex; flex-direction: column; gap: 15px; padding-bottom: 15px; }
button { position: relative; display: block; width: 100%; padding: 0; border: 0; border-radius: 14px; background: #1a1a1a; overflow: hidden; cursor: pointer; isolation: isolate; } img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; filter: grayscale(1) contrast(1.08) brightness(var(--dim)); transition: filter 0.45s; }
.warm::after { content: ''; position: absolute; inset: 0; background: #ff5500; mix-blend-mode: multiply; transition: opacity 0.45s; } .warm img { filter: grayscale(1) contrast(1.25) brightness(calc(var(--dim) + 0.22)); }
button span { position: absolute; z-index: 1; left: 14px; bottom: 14px; padding: 7px 14px; border-radius: 999px; background: #1a1a1a; color: #fff; font-size: 16px; font-weight: 700; opacity: 0; transform: translateY(8px); transition: opacity 0.25s, transform 0.25s; }
button:hover img { filter: none; } button:hover::after { opacity: 0; } button:hover span { opacity: 1; transform: none; }
/* the one dark fade on the page: it keeps the headline readable over moving pictures */
.fade { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse 60% 56% at 50% 76%, var(--ground) 30%, transparent 100%), linear-gradient(to top, var(--ground) 4%, transparent 62%), linear-gradient(to bottom, var(--ground), transparent 16%); }
.say { position: absolute; inset: auto 0 0; display: flex; flex-direction: column; align-items: center; padding: 0 6vw clamp(40px, 8.500svh, 92px); text-align: center; pointer-events: none; } .say a { pointer-events: auto; }
h1 { margin: 0; font-size: min(5.500vw, 10.500svh, 96px); font-weight: 680; line-height: 1.04; letter-spacing: -0.046em; } p { max-width: 47ch; margin: 22px 0 28px; color: var(--soft); font-size: clamp(17px, 1.300vw, 20px); line-height: 1.5; text-wrap: balance; }
.go { display: inline-flex; align-items: center; gap: 11px; min-height: 54px; padding: 0 26px; border-radius: 999px; background: var(--text); color: var(--bg); font-weight: 650; text-decoration: none; transition: background 0.18s, color 0.18s; } .go:hover { background: var(--orange); color: var(--on-orange); } .go svg { width: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform 0.2s; } .go:hover svg { transform: translateX(4px); }
@media (max-width: 760px) { .plane { width: 215vw; top: -14%; gap: 10px; } .run { gap: 10px; padding-bottom: 10px; } button { border-radius: 10px; } h1 { font-size: min(9.800vw, 60px); text-wrap: balance; } h1 br { display: none; } .say { padding-bottom: 44px; } .fade { background: linear-gradient(to top, var(--ground) 34%, transparent 82%), linear-gradient(to bottom, var(--ground), transparent 14%); } }
@media (prefers-reduced-motion: reduce) { .col { transform: translateY(-12%); } }
</style>
