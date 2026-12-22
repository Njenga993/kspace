<template>
  <section id="contact" class="sec wrap contact">
    <p class="intro">No forms, no name, no email address. Tick what fits and your message writes itself.</p>
    <!-- the message, built from the ticks -->
    <h2 ref="msg" class="msg" aria-live="polite">Hi Kelvin,<template v-if="kind">{{ ` ${k.open}` }}</template>{{ ' ' }}<a v-if="what.length" href="#contact" @click.prevent="go(1)">{{ list(what) }}</a><i v-else class="blank" :class="{ now: step < 2 }"></i>.<template v-if="kind">{{ ` ${k.then} ` }}<a v-if="when" href="#contact" @click.prevent="go(2)">{{ when }}</a><i v-else class="blank short" :class="{ now: step === 2 }"></i>.</template></h2>

    <div ref="box" class="k-box desk">
      <div class="side"><Transition name="ask" mode="out-in">
        <div v-if="step < 3" :key="step + kind" class="ask">
          <h3 ref="q" tabindex="-1">{{ ask.title }}<span v-if="step === 1">Tick as many as you like</span></h3>
          <div class="ticks"><button v-for="o in ask.options" :key="o.label" class="k-item" :class="{ on: isOn(o) }" type="button" :aria-pressed="isOn(o)" @click="tick(o)"><i class="k-tile" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12.500 5 5L19.500 7" pathLength="1" /></svg></i><b>{{ o.label }}</b></button></div>
          <div class="k-more foot"><button v-if="step" class="btn line" type="button" @click="go(step - 1)">Back</button><button v-if="step === 1" class="btn fill" type="button" :disabled="!what.length" @click="go(2)">Next</button><button v-if="kind" class="again" type="button" @click="reset">Start again</button><span>{{ step + 1 }} of 3</span></div>
        </div>
        <div v-else key="end" class="ask">
          <h3 ref="q" tabindex="-1">That’s your message. Where shall I answer?</h3>
          <div class="ticks">
            <a v-for="n in contact.phones" :key="n.wa" class="k-item wa" :href="`https://wa.me/${n.wa}?text=${encodeURIComponent(text)}`" target="_blank" rel="noopener" @click="sent = 'WhatsApp'"><i class="k-tile" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="glyph.chat" /></svg></i><p><b>WhatsApp</b><span>Send it to {{ n.show }}</span></p></a>
            <a class="k-item" :href="`mailto:${contact.email}?subject=${encodeURIComponent('Hello from your website')}&body=${encodeURIComponent(text)}`" @click="sent = 'your email app'"><i class="k-tile" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="glyph.mail" /></svg></i><p><b>Email</b><span>Opens with this written in</span></p></a>
            <button class="k-item" type="button" @click="copy"><i class="k-tile" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="glyph[copied ? 'tick' : 'copy']" /></svg></i><p><b>{{ copied ? 'Copied' : 'Copy it' }}</b><span>Paste it anywhere you like</span></p></button>
          </div>
          <div class="k-more foot"><button class="btn line" type="button" @click="go(2)">Back</button><button class="again" type="button" @click="reset">Start again</button><p role="status">{{ sent ? `It’s waiting in ${sent}. Press send there, and I’ll reply within 24 hours.` : '' }}</p></div>
        </div>
      </Transition></div>

      <div class="k-in talk"><InkCard :tint="menus[2].tint" :on="seen" :w="520" :h="560" :dim="0.78" /><div class="words"><i class="k-white" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="glyph.phone" /></svg></i><h3>Rather talk?</h3><p>Both numbers take calls and WhatsApp.</p><ul><li v-for="n in contact.phones" :key="n.tel"><b>{{ n.show }}</b><a :href="`https://wa.me/${n.wa}`" target="_blank" rel="noopener" :aria-label="`WhatsApp ${n.show}`">WhatsApp</a><a :href="`tel:${n.tel}`" :aria-label="`Call ${n.show}`">Call</a></li></ul><a class="post" :href="`mailto:${contact.email}`">{{ contact.email }}</a></div></div>
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import { contact, menus } from './data.js'
import { glyph } from './glyph.js'
import InkCard from './InkCard.vue'
import { useSeen } from './useSeen.js'
// label is what they tick, say is how it reads in the message
const kinds = {
  build: { label: 'I need something built', open: 'I need', then: 'I’d like to start', title: 'What do you need?', options: [['A website', 'a website'], ['An online shop', 'an online shop'], ['A till and stock system', 'a till and stock system'], ['Bookings or registration', 'a way to take bookings'], ['Reports and dashboards', 'a dashboard'], ['Not sure yet', 'some advice']] },
  fix: { label: 'My website needs help', open: 'my website', then: 'I’d like it sorted', title: 'What’s wrong with it?', options: [['It’s slow', 'is slow'], ['It looks old', 'looks old'], ['Something is broken', 'has something broken'], ['It’s hard on phones', 'is hard to use on phones'], ['I can’t update it myself', 'is hard to update'], ['Nobody finds it', 'doesn’t show up on Google']] },
  hire: { label: 'I’m hiring', open: 'I’m hiring for', then: 'We want someone', title: 'What kind of role?', options: [['Full-time', 'a full-time role'], ['Contract', 'contract work'], ['Part-time', 'a part-time role'], ['Internship', 'an internship']] },
  hello: { label: 'Just saying hello', open: 'I wanted to', then: 'Let’s talk', title: 'What brings you by?', options: [['I like your work', 'say I like your work'], ['Let’s build together', 'build something together'], ['I have a question', 'ask you a question'], ['I’d like you to speak', 'invite you to speak']] },
}
const times = [['As soon as possible', 'as soon as possible'], ['This month', 'this month'], ['In a few months', 'in a few months'], ['No rush', 'when the time is right']]
const step = ref(0), kind = ref(''), what = ref([]), when = ref(''), sent = ref(''), copied = ref(false), q = ref(null), msg = ref(null), box = ref(null), seen = useSeen(box)
const k = computed(() => kinds[kind.value])
const ask = computed(() => step.value === 0 ? { title: 'What’s on your mind?', options: Object.entries(kinds).map(([say, o]) => ({ label: o.label, say })) } : step.value === 1 ? { title: k.value.title, options: k.value.options.map(([label, say]) => ({ label, say })) } : { title: 'When?', options: times.map(([label, say]) => ({ label, say })) })
const isOn = o => step.value === 0 ? kind.value === o.say : step.value === 1 ? what.value.includes(o.say) : when.value === o.say
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0]
const text = computed(() => k.value ? `Hi Kelvin, ${k.value.open} ${list(what.value)}. ${k.value.then} ${when.value}.` : '')
async function go(n) { step.value = n; sent.value = ''; await nextTick(); setTimeout(() => {
    q.value?.focus({ preventScroll: true })
    // Keep the message they are writing on screen as the questions change
    const top = msg.value.getBoundingClientRect().top
    if (top < 80 || top > innerHeight * 0.6) scrollBy({ top: top - 110, behavior: 'smooth' })
  }, 200)
}
function tick(o) {
  if (step.value === 0) { if (kind.value !== o.say) { kind.value = o.say; what.value = [] } setTimeout(go, 260, 1); return }
  if (step.value === 1) { const i = what.value.indexOf(o.say); i < 0 ? what.value.push(o.say) : what.value.splice(i, 1); return }
  when.value = o.say; setTimeout(go, 320, what.value.length ? 3 : 1)
}
function reset() { kind.value = ''; what.value = []; when.value = ''; go(0) }
async function copy() { try { await navigator.clipboard.writeText(text.value); copied.value = true; setTimeout(() => { copied.value = false }, 1800) } catch { /* clipboard blocked */ } }
</script>

<style scoped>
.contact { text-align: center; } .intro { max-width: 44ch; margin: 0 auto 22px; color: var(--soft); font-size: clamp(17px, 1.300vw, 20px); line-height: 1.5; text-wrap: balance; }
.msg { min-height: 2.200em; max-width: 1060px; margin: 0 auto clamp(26px, 3.500vw, 46px); } .msg a { color: var(--accent); text-decoration: underline 0.05em; text-underline-offset: 0.13em; text-decoration-skip-ink: none; } .msg a:hover { color: var(--text); } .msg .blank { display: inline-block; width: 3.4em; max-width: 60%; height: 0.9em; border-bottom: 0.055em solid var(--line); vertical-align: -0.1em; } .msg .short { width: 2.6em; } .msg .now { border-color: var(--accent); animation: wink 1.1s steps(2, jump-none) infinite; } @keyframes wink { to { border-color: var(--line); } }
.desk { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 14px; text-align: left; } .side { display: flex; } .ask { flex: 1; display: flex; flex-direction: column; min-height: 420px; } h3 { font-size: clamp(24px, 2.200vw, 30px); font-weight: 680; line-height: 1.15; letter-spacing: -0.035em; outline: none; } .ask h3 { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 16px; padding: 22px 12px 18px; } h3 span { font-size: 16.500px; font-weight: 400; letter-spacing: 0; color: var(--soft); }
.ticks { flex: 1; display: grid; grid-template-columns: 1fr 1fr; align-content: start; gap: 4px; padding-bottom: 12px; } .ticks button.k-item:active, .ticks a:active { transform: scale(0.985); }
button.k-item[aria-pressed] .k-tile { background: none; box-shadow: inset 0 0 0 2px var(--soft); } button.k-item[aria-pressed]:hover .k-tile { box-shadow: inset 0 0 0 2px var(--text); } button.k-item.on[aria-pressed] .k-tile { background: var(--orange); box-shadow: none; }
button .k-tile svg path[pathLength] { stroke-width: 3; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 0.25s 0.05s; } button .k-tile svg:has(path[pathLength]) { opacity: 0; } .on .k-tile svg:has(path[pathLength]) { opacity: 1; } .on .k-tile svg path[pathLength] { stroke-dashoffset: 0; } .ticks .on .k-tile { background: var(--orange); color: var(--on-orange); } .wa .k-tile { background: var(--text); color: var(--bg); }
.foot { flex-wrap: wrap; gap: 10px 12px; padding: 12px 12px 7px; min-height: 70px; } .foot .btn { min-height: 46px; padding: 0 22px; color: var(--text); } .foot .btn.fill, .foot .btn:hover { color: var(--bg); } .foot .btn.fill:hover { color: var(--on-orange); } .foot .btn:disabled, .foot .btn:disabled:hover { background: var(--hover); color: var(--soft); cursor: default; } .foot > span { margin-left: auto; } .foot p { color: var(--text); } .again { min-height: 44px; padding: 0 8px; border: 0; background: none; color: var(--soft); font-weight: 600; cursor: pointer; } .again:hover { color: var(--text); }
.talk { min-height: 380px; background: rgb(17 106 64); color: #fff; --accent: #fff; } .words { position: absolute; inset: auto 24px 22px; } .words > p { margin-top: 5px; } ul { margin: 16px 0 0; padding: 0; list-style: none; } li { display: flex; align-items: center; gap: 7px; margin-top: 8px; } li b { flex: 1; font-size: 19px; font-weight: 650; white-space: nowrap; } li a { display: flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 999px; background: #fff; color: #1a1a1a; font-size: 16px; font-weight: 650; text-decoration: none; transition: background 0.18s, color 0.18s; } li a:hover { background: #1a1a1a; color: #fff; } .post { display: inline-block; margin-top: 14px; padding: 6px 0; font-weight: 600; overflow-wrap: anywhere; }
.ask-enter-active, .ask-leave-active { transition: opacity 0.18s, transform 0.22s, filter 0.18s; } .ask-enter-from { opacity: 0; transform: translateY(12px); filter: blur(5px); } .ask-leave-to { opacity: 0; transform: translateY(-12px); filter: blur(5px); }
@media (max-width: 960px) { .desk { grid-template-columns: minmax(0, 1fr); } .ask { min-height: 0; } } @media (max-width: 560px) { .ticks { grid-template-columns: minmax(0, 1fr); } .words { inset: auto 18px 18px; } li b { font-size: 17.500px; } li a { padding: 0 13px; } }
</style>
