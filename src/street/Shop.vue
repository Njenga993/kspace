<template>
  <button class="shop" :class="{ open }" type="button" :aria-label="`${shop.name}: ${shop.line}. Go inside.`">
    <svg viewBox="0 0 640 640" aria-hidden="true">
      <defs>
        <clipPath :id="`win-${shop.id}`"><rect x="44" y="296" width="440" height="214" /></clipPath>
      </defs>

      <!-- building -->
      <g class="ext">
        <g v-if="l.roof === 'gable'">
          <path :d="'M6 176 L320 62 L634 176 Z'" :fill="l.dado" />
          <path d="M60 176 L320 82 L580 176 Z" :fill="l.wall" />
          <circle cx="320" cy="138" r="17" :fill="l.dado" />
        </g>
        <path v-else-if="l.roof === 'step'" d="M20 176 V128 H130 V96 H230 V64 H410 V96 H510 V128 H620 V176 Z" :fill="l.wall" />
        <path v-else-if="l.roof === 'curve'" d="M20 176 V140 H120 C180 140 190 70 320 70 C450 70 460 140 520 140 H620 V176 Z" :fill="l.wall" />
        <path v-else-if="l.roof === 'shed'" d="M4 128 L636 82 V104 L620 106 V176 H20 V149 L4 150 Z" :fill="l.dado" />
        <g v-else-if="l.roof === 'tent'">
          <path v-for="i in 3" :key="i" :d="`M${(i - 1) * 206 + 11} 190 C${(i - 1) * 206 + 85} 160 ${(i - 1) * 206 + 104} 110 ${(i - 1) * 206 + 114} 44 C${(i - 1) * 206 + 124} 110 ${(i - 1) * 206 + 143} 160 ${(i - 1) * 206 + 217} 190 Z`" :fill="i === 2 ? '#dfe5e2' : '#f3f6f4'" stroke="#b9c5c1" stroke-width="2" />
        </g>
        <path v-else d="M20 176 V112 H620 V176 Z" :fill="l.wall" />
        <path v-if="l.roof === 'flat'" d="M10 98 H630 V118 H10 Z" :fill="l.dado" />

        <rect x="20" y="174" width="600" height="466" :fill="l.wall" />
        <rect x="20" y="540" width="600" height="100" :fill="l.dado" />
        <rect x="20" y="534" width="600" height="7" :fill="l.trim" />
        <rect x="44" y="616" width="440" height="24" :fill="l.dado" />
      </g>

      <!-- props that stand behind the sign line -->
      <g v-if="l.prop === 'scaffold'" class="ext" stroke="#6d3a20" stroke-width="7" fill="none">
        <path d="M-4 640 V40 M150 98 V20 M-4 60 H160 M-4 170 H20 M-4 330 H20" />
        <path d="M-10 40 H166" stroke="#b98b4f" stroke-width="11" />
      </g>
      <g v-if="l.prop === 'flags'">
        <path d="M20 200 Q320 232 620 200" fill="none" stroke="#10241f" stroke-width="2" />
        <path v-for="i in 13" :key="i" :d="`M${i * 44 - 2} ${203 + 14 * Math.sin((i / 14) * 3.14)} l28 1 l-14 22 z`" :fill="['#f2b92b', '#2b6b36', '#143a5e'][i % 3]" />
      </g>

      <!-- signboard -->
      <rect x="34" :y="l.prop === 'flags' ? 226 : 180" width="572" :height="l.prop === 'flags' ? 62 : 82" :fill="l.sign" />
      <rect x="40" :y="l.prop === 'flags' ? 231 : 186" width="560" :height="l.prop === 'flags' ? 52 : 70" fill="none" :stroke="l.ink" stroke-width="2.5" />
      <text x="320" :y="l.prop === 'flags' ? 266 : 226" text-anchor="middle" :font-family="l.font" :font-size="l.prop === 'flags' ? 38 : l.size" :fill="l.ink" :textLength="fit" lengthAdjust="spacingAndGlyphs">{{ shop.name }}</text>
      <text x="320" :y="l.prop === 'flags' ? 280 : 248" text-anchor="middle" font-family="Schibsted Grotesk Variable" font-weight="600" :font-size="l.prop === 'flags' ? 13 : 17" :fill="l.ink">{{ shop.line }}</text>

      <!-- window: the real website, behind a shutter -->
      <rect x="34" y="286" width="460" height="234" :fill="l.trim" />
      <rect x="44" y="296" width="440" height="214" fill="#10241f" />
      <g :clip-path="`url(#win-${shop.id})`">
        <image v-if="near" :href="shop.image" x="44" y="296" width="440" height="214" preserveAspectRatio="xMidYMin slice" />
        <g class="shutter">
          <rect x="44" y="296" width="440" height="214" fill="#9aa9a6" />
          <path :d="slats" stroke="#7c8c89" stroke-width="3" />
          <rect x="44" y="498" width="440" height="12" fill="#5d6b69" />
          <rect x="250" y="500" width="28" height="7" fill="#10241f" />
        </g>
      </g>
      <rect x="28" y="518" width="472" height="12" :fill="l.dado" />

      <!-- door -->
      <rect x="514" y="306" width="92" height="334" :fill="l.trim" class="ext" />
      <rect x="521" y="313" width="78" height="327" :fill="l.door" class="ext" />
      <rect x="531" y="325" width="58" height="92" class="pane" />
      <rect x="531" y="520" width="58" height="104" fill="#10241f" opacity=".18" />
      <circle cx="588" cy="478" r="5" fill="#f3f6f4" />
      <g class="tag">
        <path d="M560 420 L538 440 M560 420 L582 440" stroke="#10241f" stroke-width="2" />
        <rect x="529" y="438" width="62" height="27" fill="#f3f6f4" />
        <text x="560" y="456" text-anchor="middle" font-family="Schibsted Grotesk Variable" font-weight="700" font-size="14" fill="#10241f">{{ open ? 'Come in' : 'Closed' }}</text>
      </g>

      <!-- awning -->
      <g v-if="l.awning">
        <path v-for="i in 12" :key="i" :d="`M${40 + (i - 1) * 37.4} 266 h37.4 l${(i - 6) * 1.2} 34 a18.7 11 0 0 1 -37.4 0 z`" :fill="l.awning[i % 2]" />
      </g>

      <!-- things on the pavement -->
      <g v-if="l.prop === 'crates' || l.prop === 'greens'">
        <g v-for="i in 3" :key="i" :transform="`translate(${34 + i * 104} 570)`">
          <circle v-for="k in 5" :key="k" :cx="k * 15 - 1" :cy="k % 2 ? 6 : 0" r="13" :fill="produce[l.prop][(i + (l.prop === 'greens' ? k : 0)) % 3]" />
          <path d="M-4 8 H92 L86 70 H2 Z" fill="#b98b4f" />
          <path d="M-1 28 H89 M1 49 H87" stroke="#7a4a2b" stroke-width="4" />
        </g>
      </g>
      <g v-else-if="l.prop === 'jars'">
        <g v-for="i in 7" :key="i" :transform="`translate(${28 + i * 56} 572)`">
          <rect x="4" y="-8" width="32" height="12" fill="#6d3a20" />
          <rect x="0" y="2" width="40" height="66" rx="6" fill="#e6efec" />
          <rect x="4" :y="20 + (i % 3) * 7" width="32" :height="44 - (i % 3) * 7" rx="3" :fill="['#3b2417', '#c8452d', '#f2b92b', '#8a5a34'][i % 4]" />
        </g>
      </g>
      <g v-else-if="l.prop === 'drums'">
        <g v-for="i in 3" :key="i" :transform="`translate(${20 + i * 78} 546)`">
          <rect width="62" height="94" rx="6" :fill="i === 2 ? '#a4c639' : '#24598a'" />
          <path d="M0 30 H62 M0 62 H62" stroke="#10241f" stroke-opacity=".35" stroke-width="5" />
        </g>
      </g>
      <g v-else-if="l.prop === 'scaffold'">
        <g v-for="r in 4" :key="r"><rect v-for="b in 7 - r" :key="b" :x="190 + r * 19 + b * 38" :y="640 - r * 19" width="35" height="16" fill="#b5533a" /></g>
      </g>
      <g v-else-if="l.prop === 'maize'">
        <g v-for="i in 5" :key="i" :transform="`translate(${i * 82} 640)`">
          <path d="M0 0 C-4 -50 4 -90 0 -128" stroke="#4a6b2a" stroke-width="7" fill="none" />
          <path d="M0 -30 Q-34 -62 -44 -34 Q-24 -40 0 -18 M0 -58 Q32 -94 46 -62 Q24 -70 0 -46 M0 -86 Q-26 -112 -36 -88 Q-18 -94 0 -76" fill="#6d9440" />
          <rect x="1" y="-88" width="13" height="34" rx="6" fill="#f2b92b" />
        </g>
      </g>
      <g v-else-if="l.prop === 'bench'">
        <path d="M80 640 V596 M340 640 V596" stroke="#6d3a20" stroke-width="12" />
        <rect x="58" y="584" width="306" height="14" fill="#b98b4f" /><rect x="58" y="556" width="306" height="12" fill="#b98b4f" />
      </g>
      <g v-else-if="l.prop === 'flags'">
        <g v-for="i in 4" :key="i" :transform="`translate(${i * 98 - 20} 566)`" fill="#143a5e">
          <rect width="50" height="38" rx="5" /><rect x="0" y="42" width="50" height="8" /><rect x="3" y="48" width="6" height="26" /><rect x="41" y="48" width="6" height="26" />
        </g>
      </g>
    </svg>
  </button>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ shop: Object, open: Boolean, near: Boolean })
const l = props.shop.look
const produce = { crates: ['#c8452d', '#f2b92b', '#d9692b'], greens: ['#2b6b36', '#5d9440', '#3f7f3a'] }
const slats = Array.from({ length: 13 }, (_, i) => `M44 ${312 + i * 15} h440`).join('')
// long names are squeezed to fit the board, the way a sign painter would
const widths = { Bungee: 0.72, 'Bowlby One': 0.78, 'Alfa Slab One': 0.68, Shrikhand: 0.58, 'Passion One': 0.5 }
const fit = computed(() => {
  const size = l.prop === 'flags' ? 38 : l.size
  return props.shop.name.length * size * widths[l.font] > 520 ? 524 : null
})
</script>

<style scoped>
.shop { display: block; width: 100%; height: 100%; padding: 0; border: 0; background: none; cursor: pointer; }
.shop svg { display: block; width: 100%; height: 100%; overflow: visible; }
.shop:focus-visible { outline: 4px solid var(--focus); outline-offset: 6px; }
.shutter { transition: transform 0.75s cubic-bezier(0.6, 0, 0.25, 1); }
.open .shutter { transform: translateY(-204px); }
.tag { transform-origin: 560px 420px; transition: transform 0.5s; }
.open .tag { animation: swing 1.1s ease-out; }
.pane { fill: #b8d3d8; }
@keyframes swing { 0% { transform: rotate(0) } 25% { transform: rotate(13deg) } 55% { transform: rotate(-8deg) } 80% { transform: rotate(4deg) } }
@media (hover: hover) { .shop:hover .tag { transform: rotate(-7deg); } }
</style>
