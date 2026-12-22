<template>
  <svg class="stamp" viewBox="0 0 90 108" aria-hidden="true">
    <rect width="90" height="108" :fill="art.bg" /><rect x="9" y="9" width="72" height="90" fill="none" stroke="#fff" stroke-width="2" />
    <g v-if="kind === 'project'"><rect x="18" y="30" width="54" height="40" fill="#fff" /><path d="M18 30h54v9H18z" fill="#1a1a1a" /><path d="m36 48-7 7 7 7M54 48l7 7-7 7M48 46l-6 18" fill="none" stroke="#1a1a1a" stroke-width="3.500" /></g>
    <g v-else-if="kind === 'job'"><path d="M35 38v-8h20v8" fill="none" stroke="#1a1a1a" stroke-width="5" /><path d="M17 38h56v34H17z" fill="#fff" /><path d="M17 52h56" stroke="#1a1a1a" stroke-width="3" /><path d="M40 48h10v9H40z" fill="#1a1a1a" /></g>
    <g v-else-if="kind === 'team'"><circle cx="35" cy="50" r="18" fill="#fff" /><circle cx="55" cy="50" r="18" fill="#1a1a1a" /><path d="M45 35.030a18 18 0 0 1 0 29.940a18 18 0 0 1 0-29.940z" fill="#ffc53d" /></g>
    <g v-else><circle cx="58" cy="38" r="12" fill="#ffc53d" /><path d="M46 74c-1-14 0-22-8-31M46.500 60c3-7 7-10 11-13" stroke="#1a1a1a" stroke-width="4" fill="none" /><path d="M14 45c5-9 18-11 26-11s22 3 27 11c-10 5-20 2-27 4-9 1-18 1-26-4z" fill="#fff" /><path d="M10 74h70v3H10z" fill="#1a1a1a" /></g>
    <text x="45" y="92" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">KENYA</text>
    <rect width="90" height="108" fill="none" stroke="var(--under)" stroke-width="8" stroke-linecap="round" stroke-dasharray="0 11" />
  </svg>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ kind: String })
const art = computed(() => ({ project: { bg: '#e04800' }, job: { bg: '#1f6b52' }, team: { bg: '#255c94' }, hello: { bg: '#8a3f2a' } })[props.kind])
</script>

<style scoped>.stamp { display: block; width: 100%; height: auto; }</style>
