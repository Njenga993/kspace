<template>
  <section id="order" class="counter">
    <div class="wrap back">
      <h2>What can I get you?</h2>
      <p>Pick what you need and watch the receipt. When it looks right, send it to me on WhatsApp or by email. I reply within 24 hours.</p>
      <img :src="arms" alt="Kelvin behind the counter with his arms open" width="1225" height="958" loading="lazy" />
    </div>
    <div class="top" aria-hidden="true"></div>
    <div class="front">
      <div class="wrap desk">
        <form class="till" @submit.prevent>
          <fieldset><legend>I need</legend>
            <div class="keys"><button v-for="m in menu" :key="m.id" type="button" :aria-pressed="picked.includes(m.label)" @click="toggle(picked, m.label)">{{ m.label }}</button></div>
          </fieldset>
          <fieldset><legend>With</legend>
            <div class="keys small"><button v-for="x in extras" :key="x" type="button" :aria-pressed="added.includes(x)" @click="toggle(added, x)">{{ x }}</button></div>
          </fieldset>
          <fieldset><legend>When</legend>
            <div class="keys small"><button v-for="t in timing" :key="t" type="button" :aria-pressed="when === t" @click="when = when === t ? '' : t; print()">{{ t }}</button></div>
          </fieldset>
          <label for="who">Your name</label><input id="who" v-model="name" autocomplete="name" maxlength="60" />
          <label for="note">Anything I should know</label><textarea id="note" v-model="note" rows="3" maxlength="400"></textarea>
        </form>

        <div class="printer">
          <div class="slot" aria-hidden="true"></div>
          <div class="paper" :class="{ torn, jolt }">
            <p class="shopname">KSPACE</p>
            <p class="mid">Nairobi, Kenya<br />{{ stamp }}<br />Served by Kelvin</p>
            <hr />
            <TransitionGroup name="row" tag="ul">
              <li v-for="p in picked" :key="p"><span>1 x {{ p }}</span></li>
              <li v-for="x in added" :key="x"><span>&nbsp; + {{ x }}</span></li>
              <li v-if="!picked.length && !added.length" key="none"><span>Nothing on the counter yet</span></li>
            </TransitionGroup>
            <hr />
            <dl><dt>Items</dt><dd>{{ picked.length + added.length }}</dd><dt>Price</dt><dd>we agree together</dd><template v-if="when"><dt>When</dt><dd>{{ when.toLowerCase() }}</dd></template><template v-if="name.trim()"><dt>For</dt><dd>{{ name.trim() }}</dd></template></dl>
            <p v-if="note.trim()" class="note">{{ note.trim() }}</p>
            <svg class="bars" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><rect v-for="(b, i) in bars" :key="i" :x="b.x" width="2" height="40" :style="{ transform: `scaleX(${b.w})`, transformOrigin: `${b.x}px 0` }" /></svg>
            <p class="mid">Asante, karibu tena</p>
          </div>
          <div class="send">
            <a class="btn sun" :class="{ wait: !ready }" :href="ready ? whatsapp : null" :aria-disabled="!ready" target="_blank" rel="noopener" @click="send">Send on WhatsApp</a>
            <a class="btn line" :class="{ wait: !ready }" :href="ready ? mail : null" :aria-disabled="!ready" @click="send">Send by email</a>
            <button type="button" class="btn line" @click="copy">{{ copied ? 'Copied' : 'Copy receipt' }}</button>
          </div>
          <p class="hint" role="status">{{ hint }}</p>
        </div>
      </div>
      <footer class="wrap">
        <p><b>Kelvin Kamau</b><br />Full-stack developer, Nairobi</p>
        <p><a :href="`mailto:${contact.email}`">{{ contact.email }}</a><br /><a :href="`tel:${contact.tel}`">{{ contact.phone }}</a></p>
        <p><a :href="contact.github" target="_blank" rel="noopener">GitHub</a><br /><a :href="contact.linkedin" target="_blank" rel="noopener">LinkedIn</a><br /><a :href="contact.x" target="_blank" rel="noopener">X</a></p>
        <p><a href="#top">Back to the first stop</a><br />© {{ new Date().getFullYear() }}</p>
      </footer>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import arms from './img/kelvin-arms.webp'
import { contact, extras, menu, timing } from './data.js'

const picked = ref([]), added = ref([]), when = ref(''), name = ref(''), note = ref('')
const torn = ref(false), jolt = ref(false), copied = ref(false), nudge = ref(false)
const stamp = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Nairobi', dateStyle: 'medium', timeStyle: 'short' }).format(new Date())
const ready = computed(() => picked.value.length + added.value.length > 0 || note.value.trim().length > 0)

function print() { torn.value = false; nudge.value = false; jolt.value = false; requestAnimationFrame(() => { jolt.value = true }) }
function toggle(list, x) { const i = list.indexOf(x); i < 0 ? list.push(x) : list.splice(i, 1); print() }

const text = computed(() => [
  `Hi Kelvin${name.value.trim() ? `, this is ${name.value.trim()}` : ''}. I would like to order:`,
  ...picked.value.map(p => `- ${p}`), ...added.value.map(x => `  + ${x}`),
  when.value && `When: ${when.value.toLowerCase()}`, note.value.trim() && `Note: ${note.value.trim()}`,
].filter(Boolean).join('\n'))
const whatsapp = computed(() => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text.value)}`)
const mail = computed(() => `mailto:${contact.email}?subject=${encodeURIComponent('An order from your website')}&body=${encodeURIComponent(text.value)}`)
const bars = computed(() => { let h = 7; for (const c of text.value) h = (h * 31 + c.charCodeAt(0)) >>> 0; return Array.from({ length: 48 }, (_, i) => { h = (h * 1103515245 + 12345) >>> 0; return { x: i * 4.15, w: 0.4 + (h >>> 16) % 4 * 0.4 } }) })
const hint = computed(() => nudge.value ? 'Put at least one thing on the receipt first.' : torn.value ? 'Your message is ready in the app that just opened. Press send there.' : '')

function send(e) { if (!ready.value) { e.preventDefault(); nudge.value = true; return } torn.value = true }
async function copy() {
  if (!ready.value) { nudge.value = true; return }
  try { await navigator.clipboard.writeText(text.value); copied.value = true; setTimeout(() => { copied.value = false }, 1800) } catch { /* clipboard blocked */ }
}
</script>

<style scoped>
.counter { background: #f2b92b; color: #10241f; overflow: hidden; }
.back { position: relative; min-height: 430px; padding-top: clamp(60px, 9vh, 110px); } .back h2 { max-width: 9ch; } .back p { max-width: 40ch; margin: 18px 0 0; font-size: 18px; }
.back img { position: absolute; right: 0; bottom: -96px; width: min(56%, 640px); height: auto; }
.top { position: relative; height: 34px; background: #b98b4f; border-bottom: 9px solid #7a4a2b; }
.front { position: relative; background: #17503d; color: #fff; }
.desk { display: grid; grid-template-columns: 1.25fr 1fr; gap: 40px clamp(30px, 6vw, 90px); padding-top: 54px; padding-bottom: 70px; }
fieldset { margin: 0 0 26px; padding: 0; border: 0; } legend, label { display: block; margin-bottom: 10px; padding: 0; font-size: 17px; font-weight: 700; }
.keys { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .keys.small { display: flex; flex-wrap: wrap; }
.keys button { min-height: 62px; padding: 8px 16px; border: 0; border-bottom: 6px solid #a9b8b2; background: #f3f6f4; color: #10241f; font: 600 17px/1.2 var(--body); text-align: left; cursor: pointer; transition: transform 0.08s, border-width 0.08s; } .keys.small button { min-height: 48px; font-size: 16px; }
.keys button:active, .keys [aria-pressed='true'] { transform: translateY(4px); border-bottom-width: 2px; margin-bottom: 4px; } .keys button:hover { background: #dfe8e4; } .keys [aria-pressed='true'] { background: #f2b92b; border-color: #b0821a; }
input, textarea { display: block; width: 100%; margin-bottom: 20px; padding: 12px 14px; border: 0; background: #f3f6f4; color: #10241f; font: 17px/1.4 var(--body); resize: vertical; }
.printer { max-width: 400px; width: 100%; justify-self: center; }
.slot { position: relative; z-index: 1; height: 26px; margin: 0 -14px; background: #0b1a16; border-bottom: 5px solid #33443f; }
.paper { margin-top: -8px; padding: 30px 24px 34px; background: #fff; color: #1b1b1b; font: 16px/1.45 'Sometype Mono', monospace; --z: 9px; clip-path: polygon(0 0, 100% 0, 100% calc(100% - var(--z)), 95% 100%, 90% calc(100% - var(--z)), 85% 100%, 80% calc(100% - var(--z)), 75% 100%, 70% calc(100% - var(--z)), 65% 100%, 60% calc(100% - var(--z)), 55% 100%, 50% calc(100% - var(--z)), 45% 100%, 40% calc(100% - var(--z)), 35% 100%, 30% calc(100% - var(--z)), 25% 100%, 20% calc(100% - var(--z)), 15% 100%, 10% calc(100% - var(--z)), 5% 100%, 0 calc(100% - var(--z))); transform-origin: 0 0; }
.jolt { animation: feed 0.42s steps(6); } @keyframes feed { from { transform: translateY(-26px); } }
.torn { animation: none; transform: translateY(22px) rotate(2.4deg); transition: transform 0.5s cubic-bezier(0.3, 1.6, 0.6, 1); }
.paper p { margin: 0; } .shopname { font: 400 32px/1 'Bungee'; text-align: center; } .mid { margin: 10px 0 !important; text-align: center; }
hr { margin: 14px 0; border: 0; border-top: 2px dashed #1b1b1b; } .paper ul { margin: 0; padding: 0; list-style: none; } .paper li { overflow: hidden; }
.row-enter-active, .row-leave-active { transition: max-height 0.35s steps(4), opacity 0.2s; max-height: 52px; } .row-enter-from, .row-leave-to { max-height: 0; opacity: 0; }
dl { display: grid; grid-template-columns: auto 1fr; gap: 2px 14px; margin: 0; } dd { margin: 0; text-align: right; overflow-wrap: anywhere; } .note { margin-top: 12px !important; overflow-wrap: anywhere; } .bars { display: block; width: 100%; height: 46px; margin: 20px 0 14px; }
.send { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 34px; } .send .sun { flex: 1 0 100%; } .send .line { flex: 1; } .wait { opacity: 0.55; } .hint { min-height: 48px; margin: 12px 0 0; }
footer { display: grid; grid-template-columns: repeat(4, auto); justify-content: space-between; gap: 24px; padding-top: 34px; padding-bottom: 44px; border-top: 2px solid rgb(255 255 255 / 0.25); } footer p { margin: 0; line-height: 1.8; } footer a { color: inherit; text-underline-offset: 4px; } footer a:hover { color: #f2b92b; }
@media (max-width: 860px) { .desk { grid-template-columns: 1fr; } .back { padding-bottom: 78vw; } .back img { width: 96%; right: 2%; bottom: -14vw; } .back h2 { max-width: none; } footer { grid-template-columns: 1fr 1fr; } }
@media (max-width: 420px) { .keys button { padding: 8px 11px; font-size: 16px; } footer { grid-template-columns: 1fr; } }
</style>
