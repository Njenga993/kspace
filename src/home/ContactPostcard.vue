<template>
  <section id="contact" class="contact"><div class="wrap sec">
    <div class="intro">
      <h2>Send me a postcard</h2>
      <fieldset><legend>Pick a stamp</legend><div><label v-for="s in stamps" :key="s.id"><input v-model="stamp" type="radio" name="stamp" :value="s.id" /><Stamp :kind="s.id" /><span>{{ s.label }}</span></label></div></fieldset>
    </div>

    <div class="table">
      <form ref="card" class="card" novalidate :inert="!!sent" @submit.prevent="send('mail')">
        <svg class="air" aria-hidden="true"><defs><pattern id="air" width="72" height="72" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="22" height="72" fill="#ff5500" /><rect x="36" width="22" height="72" fill="#255c94" /></pattern></defs><rect width="100%" height="100%" fill="url(#air)" /></svg>
        <div class="paper">
          <div class="write"><label for="c-msg">Dear Kelvin,</label><textarea id="c-msg" v-model="f.msg" rows="7" maxlength="700" :placeholder="current.hint" :aria-invalid="bad('msg')" aria-describedby="c-help"></textarea></div>
          <div class="address">
            <div class="top"><p>To<b>Kelvin Kamau</b><b>Nairobi, Kenya</b></p><div class="spot"><Transition name="stick" mode="out-in"><Stamp :key="stamp" :kind="stamp" /></Transition><svg v-if="marked" class="mark" viewBox="0 0 200 110" aria-hidden="true"><circle cx="55" cy="55" r="48" /><circle cx="55" cy="55" r="33" /><text x="55" y="52" text-anchor="middle">{{ day }}</text><text x="55" y="68" text-anchor="middle">{{ clock }}</text><path d="M104 34q12-9 24 0t24 0 24 0M106 50q12-9 24 0t24 0 24 0M106 66q12-9 24 0t24 0 24 0M104 82q12-9 24 0t24 0 24 0" /></svg></div></div>
            <label for="c-name">From<input id="c-name" v-model="f.name" autocomplete="name" maxlength="80" :aria-invalid="bad('name')" aria-describedby="c-help" /></label>
            <label for="c-mail">Reply to<input id="c-mail" v-model="f.email" type="email" autocomplete="email" maxlength="120" :aria-invalid="bad('email')" aria-describedby="c-help" /></label>
            <p id="c-help" class="help" role="status">{{ help }}</p>
            <div class="acts"><button class="btn post" type="submit">Post it by email</button><button class="btn wa" type="button" @click="send('wa')">Post it on WhatsApp</button></div>
          </div>
        </div>
      </form>
      <div v-if="sent" ref="done" class="done" tabindex="-1"><h3>Almost there</h3><p>Your postcard is waiting in {{ sent }}. Press send there and it’s on its way to me. I reply within 24 hours.</p><div class="acts"><button class="btn fill" type="button" @click="back">Bring the card back</button><button class="btn line" type="button" @click="copy(text, 'msg')">{{ copied === 'msg' ? 'Copied' : 'Copy the message' }}</button></div></div>
    </div>

    <div class="direct"><p>Or skip the post</p><p><a :href="`mailto:${contact.email}`">{{ contact.email }}</a><button type="button" @click="copy(contact.email, 'mail')">{{ copied === 'mail' ? 'Copied' : 'Copy' }}</button></p><p><a :href="`tel:${contact.tel}`">{{ contact.phone }}</a></p></div>
  </div></section>
</template>

<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import Stamp from './Stamp.vue'
import { contact } from './data.js'
const stamps = [
  { id: 'project', label: 'A project', hint: 'I run a small shop in Nakuru and I need...' },
  { id: 'job', label: 'A job', hint: 'We’re hiring a developer and your work caught my eye...' },
  { id: 'team', label: 'Team up', hint: 'I’m working on something you might like...' },
  { id: 'hello', label: 'Just hello', hint: 'I came across your site and wanted to say...' },
]
const stamp = ref('project'), f = reactive({ name: '', email: '', msg: '' })
const tried = ref(false), sent = ref(''), marked = ref(false), copied = ref(''), card = ref(null), done = ref(null), day = ref(''), clock = ref('')
const current = computed(() => stamps.find(s => s.id === stamp.value))
const wrong = computed(() => ({ msg: f.msg.trim().length < 10, name: !f.name.trim(), email: !/^\S+@\S+\.\S+$/.test(f.email.trim()) }))
const bad = k => tried.value && wrong.value[k]
const help = computed(() => !tried.value ? '' : wrong.value.msg ? 'Write a sentence or two on the left first.' : wrong.value.name ? 'Add your name so I know who’s writing.' : wrong.value.email ? 'Check the email address, so I can reply.' : '')
const text = computed(() => `Dear Kelvin,\n\n${f.msg.trim()}\n\n${f.name.trim()}\n${f.email.trim()}\nAbout: ${current.value.label.toLowerCase()}`)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
let flight

async function send(to) {
  tried.value = true
  const first = ['msg', 'name', 'email'].find(k => wrong.value[k])
  if (first) { document.getElementById(`c-${{ msg: 'msg', name: 'name', email: 'mail' }[first]}`).focus(); return }
  const a = document.createElement('a')
  a.href = to === 'wa' ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text.value)}` : `mailto:${contact.email}?subject=${encodeURIComponent(`${current.value.label}, from ${f.name.trim()}`)}&body=${encodeURIComponent(text.value)}`
  if (to === 'wa') { a.target = '_blank'; a.rel = 'noopener' }
  a.click()
  const at = o => new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Nairobi', ...o }).format(new Date())
  day.value = at({ day: 'numeric', month: 'short' }).toUpperCase(); clock.value = at({ hour: '2-digit', minute: '2-digit' })
  marked.value = true
  // Postmark lands, a beat to see it, then the card leaves
  if (!calm) {
    await new Promise(r => setTimeout(r, 850))
    flight = card.value.animate([{ transform: 'rotate(-1.2deg)' }, { transform: 'translateY(26px) rotate(-3deg)', offset: 0.25 }, { transform: 'translate(70vw, -90vh) rotate(24deg) scale(0.4)' }], { duration: 800, easing: 'cubic-bezier(0.5, 0, 0.7, 0.4)', fill: 'forwards' })
    await flight.finished
  }
  sent.value = to === 'wa' ? 'WhatsApp' : 'your email app'
  await nextTick(); done.value.focus({ preventScroll: true })
}
function back() { sent.value = ''; marked.value = false; tried.value = false; const f1 = flight; flight = null; if (f1) { f1.reverse(); f1.finished.then(() => f1.cancel()).catch(() => {}) } }
async function copy(what, key) { try { await navigator.clipboard.writeText(what); copied.value = key; setTimeout(() => { copied.value = '' }, 1800) } catch { /* clipboard blocked */ } }
</script>

<style scoped>
@font-face { font-family: Kalam; src: url('./fonts/kalam.woff2') format('woff2'); font-display: swap; }
.contact { overflow: clip; } .intro { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 30px 60px; margin-bottom: 54px; } h2 { max-width: 7em; font-size: clamp(42px, 7.6vw, 112px); }
fieldset { margin: 0; padding: 0; border: 0; } legend { padding: 0; margin-bottom: 14px; font-weight: 650; color: var(--soft); } fieldset div { display: flex; gap: 20px; } fieldset label { position: relative; width: 78px; text-align: center; font-weight: 600; font-size: 16px; line-height: 1.2; cursor: pointer; } fieldset input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; } fieldset .stamp { --under: var(--bg); margin-bottom: 10px; transition: transform 0.25s cubic-bezier(0.3, 1.6, 0.5, 1); } fieldset label:hover .stamp { transform: translateY(-5px) rotate(-3deg); } input:checked + .stamp { transform: translateY(-8px) rotate(4deg); } input:checked ~ span { color: var(--accent); } input:focus-visible + .stamp { outline: 3px solid var(--accent); outline-offset: 4px; }
.table { display: grid; } .table > * { grid-area: 1 / 1; }
.card { position: relative; padding: 15px; border-radius: 6px; overflow: hidden; background: #fffdf9; transform: rotate(-1.2deg); transition: transform 0.4s cubic-bezier(0.3, 1.3, 0.5, 1); outline: 1px solid var(--line); } .card:focus-within { transform: none; } .air { position: absolute; inset: 0; width: 100%; height: 100%; }
.paper { position: relative; display: grid; grid-template-columns: 1.15fr 1fr; background: #fffdf9; color: #1a1a1a; --accent: #c23f00; } .write, .address { padding: clamp(22px, 3.4vw, 50px); } .address { border-left: 2px solid #1a1a1a; margin-block: 34px; padding-block: 0; }
.write label { display: block; font: 30px/44px Kalam, cursive; } textarea { display: block; width: 100%; height: calc(100% - 44px); min-height: 308px; padding: 0; border: 0; border-radius: 0; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='44'%3E%3Cpath d='M0 42.500h20' stroke='%23d2cbc0' stroke-width='1.500'/%3E%3C/svg%3E") 0 0 local; color: #1a1a1a; font: 26px/44px Kalam, cursive; resize: none; } textarea:focus { outline: none; } textarea::placeholder { color: #857e74; opacity: 1; } .write:focus-within label { color: #c23f00; }
.top { display: flex; justify-content: space-between; gap: 20px; margin-bottom: 20px; } .top p { color: #655f57; } .top b { display: block; color: #1a1a1a; font-size: 23px; font-weight: 800; line-height: 1.35; letter-spacing: -0.02em; }
.spot { position: relative; flex: none; width: 104px; rotate: 3deg; } .spot .stamp { --under: #fffdf9; } .stick-enter-active { transition: transform 0.28s cubic-bezier(0.3, 1.7, 0.5, 1), opacity 0.12s; } .stick-leave-active { transition: transform 0.14s, opacity 0.14s; } .stick-enter-from { transform: scale(1.5) rotate(-12deg); opacity: 0; } .stick-leave-to { transform: translateY(-14px) rotate(10deg); opacity: 0; }
.mark { position: absolute; right: -6px; top: 18px; width: 210px; max-width: none; rotate: -9deg; fill: none; stroke: #1a1a1a; stroke-width: 3; animation: thump 0.28s cubic-bezier(0.3, 1.8, 0.6, 1); } .mark text { fill: #1a1a1a; stroke: none; font-size: 14px; font-weight: 850; } @keyframes thump { from { transform: scale(1.9); opacity: 0; } }
.address label { display: flex; align-items: baseline; gap: 12px; color: #655f57; border-bottom: 2px solid #1a1a1a; } .address label:focus-within { border-color: #c23f00; color: #c23f00; } .address input { flex: 1; width: 100%; padding: 14px 0 6px; border: 0; background: none; color: #1a1a1a; font: 24px/1.3 Kalam, cursive; } .address input:focus { outline: none; } .address label:has([aria-invalid='true']) { border-color: #d02a1e; }
.help { min-height: 54px; padding-top: 12px; color: #b3261b; font-weight: 600; line-height: 1.35; } .acts { display: flex; flex-wrap: wrap; gap: 10px; } .post { background: #ff5500; color: #1a1a1a; } .post:hover { background: #1a1a1a; color: #fff; } .wa { border-color: #1a1a1a; background: none; } .wa:hover { background: #1a1a1a; color: #fff; }
.done { align-self: center; justify-self: center; max-width: 620px; text-align: center; outline: none; animation: in 0.4s; } .done h3 { font-size: clamp(34px, 4.6vw, 62px); font-weight: 900; line-height: 1; letter-spacing: -0.045em; } .done p { margin: 20px 0 28px; font-size: 20px; } .done .acts { justify-content: center; } @keyframes in { from { opacity: 0; transform: scale(0.94); } }
.direct { display: flex; flex-wrap: wrap; gap: 8px 44px; margin-top: 56px; font-size: 19px; } .direct p:first-child { color: var(--soft); margin-right: auto; } .direct a { font-weight: 650; } .direct a:hover { color: var(--accent); } .direct button { margin-left: 14px; padding: 4px; border: 0; background: none; color: var(--accent); font-weight: 700; cursor: pointer; }
@media (max-width: 900px) { .paper { grid-template-columns: minmax(0, 1fr); } .address { margin: 0 22px; padding: 26px 0; border: 0; border-top: 2px solid #1a1a1a; } textarea { height: 264px; min-height: 0; } }
@media (max-width: 520px) { .card { padding: 11px; transform: rotate(-0.6deg); } fieldset div { gap: 14px; } fieldset label { width: 70px; } .write { padding: 20px 18px; } .address { margin: 0 18px; } .write label { font-size: 27px; } textarea { font-size: 23px; } .address .btn { flex: 1 1 100%; } .top b { font-size: 21px; } .spot { width: 88px; } .direct { flex-direction: column; } }
</style>
