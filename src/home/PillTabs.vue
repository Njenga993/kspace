<template>
  <div class="tabs" role="group" :aria-label="label" @mouseleave="over = ''">
    <i :style="pill" aria-hidden="true"></i>
    <button v-for="[id, t] in items" :key="id" :ref="el => { if (el) els[id] = el }" type="button" :aria-pressed="modelValue === id" :class="{ lit: (over || modelValue) === id }" @mouseenter="over = id" @click="$emit('update:modelValue', id)">{{ t }}</button>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
// The sliding grey pill from the navbar, for choosing between a few options
const props = defineProps({ items: { type: Array, required: true }, modelValue: { type: [String, Number], required: true }, label: String })
defineEmits(['update:modelValue'])
const els = {}, over = ref(''), ready = ref(0)
const pill = computed(() => { ready.value; const el = els[over.value === '' ? props.modelValue : over.value]; return el ? { width: `${el.offsetWidth}px`, height: `${el.offsetHeight}px`, transform: `translate(${el.offsetLeft}px, ${el.offsetTop}px)` } : { opacity: 0 } })
const fresh = () => { ready.value++ }
onMounted(() => { fresh(); addEventListener('resize', fresh); document.fonts?.ready.then(fresh) })
onUnmounted(() => removeEventListener('resize', fresh))
</script>

<style scoped>
.tabs { position: relative; display: flex; flex-wrap: wrap; justify-content: center; width: max-content; max-width: 100%; padding: 6px; border: 1px solid var(--line); border-radius: 29px; background: var(--panel); } i { position: absolute; left: 0; top: 0; border-radius: 999px; background: var(--hover); transition: transform 0.32s cubic-bezier(0.3, 0.9, 0.3, 1), width 0.32s cubic-bezier(0.3, 0.9, 0.3, 1); }
button { position: relative; min-height: 44px; padding: 0 19px; border: 0; border-radius: 999px; background: none; color: var(--soft); font-size: 16px; font-weight: 550; white-space: nowrap; cursor: pointer; transition: color 0.2s; } .lit, [aria-pressed='true'] { color: var(--text); } [aria-pressed='true'] { font-weight: 650; }
</style>
