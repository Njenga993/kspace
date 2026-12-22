<template>
  <dialog ref="dlg" class="inside" :aria-label="shop?.name" @close="$emit('close')" @cancel.prevent="shut" @click.self="shut">
    <article v-if="shop" ref="room" :key="shop.id" :style="{ '--wall': shop.look.dado }">
      <header :style="{ background: shop.look.sign, color: shop.look.ink }">
        <h2 :style="{ fontFamily: `'${shop.look.font}', sans-serif` }">{{ shop.name }}</h2>
        <button type="button" class="x" aria-label="Leave the shop" @click="shut"><svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19" /></svg></button>
      </header>
      <img :src="shop.image" :alt="`Screenshot of the ${shop.name} website`" width="1400" height="690" />
      <div class="info">
        <div>
          <p class="lead">{{ shop.summary }}</p>
          <h3>The problem</h3><p>{{ shop.problem }}</p>
          <blockquote v-if="shop.quote"><p>{{ shop.quote.text }}</p><footer>{{ shop.quote.by }}</footer></blockquote>
        </div>
        <div>
          <h3>What I built</h3>
          <ul><li v-for="b in shop.built" :key="b">{{ b }}</li></ul>
          <h3>Built with</h3><p>{{ shop.tools.join(', ') }}<template v-if="shop.year">. {{ shop.year }}.</template></p>
          <div class="acts">
            <a v-if="shop.live" class="btn sun" :href="shop.live" target="_blank" rel="noopener">Visit the live site</a>
            <a v-if="shop.code" class="btn line" :href="shop.code" target="_blank" rel="noopener">See the code</a>
          </div>
        </div>
      </div>
      <nav aria-label="Other shops">
        <button type="button" @click="$emit('go', (index + n - 1) % n)">Previous: {{ shops[(index + n - 1) % n].short }}</button>
        <button type="button" @click="$emit('go', (index + 1) % n)">Next door: {{ shops[(index + 1) % n].short }}</button>
      </nav>
    </article>
  </dialog>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { shops } from './data.js'
const props = defineProps({ index: { type: Number, default: -1 } })
defineEmits(['close', 'go'])
const n = shops.length
const dlg = ref(null)
const shop = computed(() => shops[props.index])
const shut = () => dlg.value.close()
watch(() => props.index, async (i) => {
  await nextTick()
  if (i >= 0) { if (!dlg.value.open) dlg.value.showModal(); dlg.value.scrollTop = 0 }
})
</script>

<style scoped>
.inside { width: min(1080px, 100vw); max-width: none; max-height: 92dvh; margin: auto; padding: 0; border: 0; background: var(--wall, #143a5e); color: #f3f6f4; overflow: auto; overscroll-behavior: contain; }
.inside::backdrop { background: rgb(11 26 22 / 0.78); }
.inside[open] { animation: roll 0.5s cubic-bezier(0.3, 0, 0.1, 1); }
@keyframes roll { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }
article { background: var(--wall); }
header { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 14px 12px clamp(18px, 4vw, 44px); }
h2 { margin: 0; font-size: clamp(24px, 4.4vw, 46px); font-weight: 400; line-height: 1.1; }
.x { flex: none; width: 46px; height: 46px; padding: 10px; border: 0; background: #10241f; cursor: pointer; } .x svg { display: block; stroke: #f3f6f4; stroke-width: 3; }
img { display: block; width: 100%; height: auto; }
.info { display: grid; grid-template-columns: 1fr 1fr; gap: 20px clamp(24px, 5vw, 64px); padding: clamp(22px, 4vw, 44px); }
.lead { margin: 0; font-size: clamp(19px, 2vw, 23px); line-height: 1.4; }
h3 { margin: 26px 0 6px; font-size: 17px; } .info > div:last-child h3:first-child { margin-top: 0; }
p { margin: 0; line-height: 1.55; } ul { margin: 0; padding: 0; list-style: none; } li { padding: 9px 0; line-height: 1.4; border-bottom: 1px solid rgb(243 246 244 / 0.28); }
blockquote { margin: 26px 0 0; padding: 18px 20px; background: #f3f6f4; color: #10241f; } blockquote footer { margin-top: 8px; font-weight: 700; }
.acts { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 26px; }
nav { display: grid; grid-template-columns: 1fr 1fr; } nav button { padding: 18px clamp(18px, 4vw, 44px); border: 0; background: #10241f; color: #f3f6f4; font: 600 16px var(--body); text-align: left; cursor: pointer; } nav button:last-child { text-align: right; } nav button:hover { background: #f2b92b; color: #10241f; }
@media (max-width: 720px) { .info { grid-template-columns: 1fr; } .inside { max-height: 100dvh; } }
</style>
