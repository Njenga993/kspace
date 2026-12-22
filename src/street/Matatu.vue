<template>
  <svg class="matatu" viewBox="0 0 400 196" aria-hidden="true">
    <defs><clipPath :id="uid"><path d="M290 52 H334 Q343 52 347 60 L361 96 H290 Z" /></clipPath></defs>
    <g class="body">
      <!-- roof rack and route board -->
      <path d="M62 34 H226 M78 34 V24 M210 34 V24 M62 23 H226" stroke="#10241f" stroke-width="5" fill="none" />
      <rect x="92" y="4" width="50" height="20" fill="#b98b4f" /><rect x="146" y="10" width="44" height="14" fill="#c8452d" />
      <rect x="246" y="12" width="76" height="26" fill="#10241f" />
      <text x="284" y="31" text-anchor="middle" font-family="Bungee" font-size="18" fill="#f2b92b">993</text>
      <!-- shell -->
      <path d="M26 36 H330 Q350 36 357 52 L374 98 L386 106 Q392 111 392 120 V152 Q392 160 384 160 H22 Q12 160 12 150 V52 Q12 36 26 36 Z" fill="#143a5e" />
      <path d="M12 104 H380 L386 106 Q391 110 392 118 V122 H12 Z" fill="#f2b92b" />
      <!-- windows -->
      <path d="M30 52 H98 V96 H30 Z M106 52 H174 V96 H106 Z M182 52 H250 V96 H182 Z" class="glass" />
      <path d="M290 52 H334 Q343 52 347 60 L361 96 H290 Z" class="glass" />
      <g :clip-path="`url(#${uid})`"><image v-if="driver" :href="driver" x="288" y="50" width="74" height="112" /></g>
      <path d="M30 74 H98 M106 74 H174 M182 74 H250" stroke="#143a5e" stroke-width="3" />
      <!-- door -->
      <path d="M270 46 V156 M178 46 V104 M178 46 H270" stroke="#0c2742" stroke-width="3" fill="none" />
      <rect x="282" y="126" width="12" height="4" fill="#f3f6f4" />
      <!-- lettering -->
      <text x="193" y="150" text-anchor="middle" font-family="Shrikhand" font-size="31" fill="#f3f6f4">Kspace</text>
      <!-- lights -->
      <rect x="376" y="124" width="16" height="15" rx="3" class="lamp" /><rect x="12" y="124" width="8" height="18" fill="#c8452d" />
      <rect x="6" y="152" width="392" height="11" rx="4" fill="#10241f" />
      <path class="beam" d="M392 124 L560 112 V176 L392 140 Z" />
      <path d="M46 163 A36 36 0 0 1 118 163 Z M282 163 A36 36 0 0 1 354 163 Z" fill="#0b1a16" />
    </g>
    <g v-for="x in [82, 318]" :key="x" :transform="`translate(${x} 166)`">
      <g :style="{ transform: `rotate(${turn}deg)` }">
        <circle r="28" fill="#10241f" /><circle r="15" fill="#b9c5c1" />
        <path d="M-15 0 H15 M0 -15 V15" stroke="#5d6b69" stroke-width="5" /><circle r="5" fill="#f2b92b" />
      </g>
    </g>
  </svg>
</template>

<script setup>
defineProps({ turn: { type: Number, default: 0 }, driver: String })
const uid = 'cab-' + Math.random().toString(36).slice(2, 8)
</script>

<style scoped>
.matatu { display: block; width: 100%; overflow: visible; }
.glass { fill: #b8d3d8; }
.lamp { fill: #f3f6f4; }
.beam { fill: #f6d26b; opacity: 0; transition: opacity 0.4s; }
</style>
