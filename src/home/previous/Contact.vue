<template>
  <section id="contact" class="contact"><div class="wrap sec">
    <div class="head"><p>No forms, no name, no email address. Tick what fits and your message writes itself.</p><button v-if="kind" type="button" @click="reset">Start again</button></div>

    <!-- the message, built from the ticks -->
    <h2 ref="msg" class="msg" aria-live="polite">Hi Kelvin,<template v-if="kind">{{ ` ${k.open}` }}</template>{{ ' ' }}<a v-if="what.length" href="#contact" @click.prevent="go(1)">{{ list(what) }}</a><i v-else class="blank" :class="{ now: step < 2 }"></i>.<template v-if="kind">{{ ` ${k.then} ` }}<a v-if="when" href="#contact" @click.prevent="go(2)">{{ when }}</a><i v-else class="blank short" :class="{ now: step === 2 }"></i>.</template></h2>

    <Transition name="ask" mode="out-in">
      <div v-if="step < 3" :key="step + kind" class="ask">
        <h3 ref="q" tabindex="-1">{{ ask.title }}<span v-if="step === 1">Tick as many as you like</span></h3>
        <div class="ticks"><button v-for="o in ask.options" :key="o.label" type="button" :aria-pressed="isOn(o)" @click="tick(o)"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 5 5L19.500 7" pathLength="1" /></svg></i>{{ o.label }}</button></div>
        <div class="foot"><button v-if="step" class="btn line" type="button" @click="go(step - 1)">Back</button><button v-if="step === 1" class="btn fill" type="button" :disabled="!what.length" @click="go(2)">Next</button><span>{{ step + 1 }} of 3</span></div>
      </div>
      <div v-else key="end" class="ask">
        <h3 ref="q" tabindex="-1">That’s your message. Where shall I answer?</h3>
        <div class="ways"><a v-for="n in contact.phones" :key="n.wa" class="way wa" :href="`https://wa.me/${n.wa}?text=${encodeURIComponent(text)}`" target="_blank" rel="noopener" @click="sent = 'WhatsApp'"><b>WhatsApp</b><span>Send it to {{ n.show }}</span></a><a class="way" :href="`mailto:${contact.email}?subject=${encodeURIComponent('Hello from your website')}&body=${encodeURIComponent(text)}`" @click="sent = 'your email app'"><b>Email</b><span>Opens your email with this written in</span></a><button class="way" type="button" @click="copy"><b>{{ copied ? 'Copied' : 'Copy it' }}</b><span>Paste it anywhere you like</span></button></div>
        <div class="foot"><button class="btn line" type="button" @click="go(2)">Back</button><p role="status">{{ sent ? `It’s waiting in ${sent}. Press send there, and I’ll reply within 24 hours.` : '' }}</p></div>
      </div>
    </Transition>

    <div class="direct"><p>Rather talk? Both numbers take calls and WhatsApp.</p><ul><li v-for="n in contact.phones" :key="n.tel"><b>{{ n.show }}</b><a :href="`tel:${n.tel}`" :aria-label="`Call ${n.show}`">Call</a><a :href="`https://wa.me/${n.wa}`" target="_blank" rel="noopener" :aria-label="`WhatsApp ${n.show}`">WhatsApp</a></li><li><b>{{ contact.email }}</b><a :href="`mailto:${contact.email}`" aria-label="Send an email">Email</a></li></ul></div>
  </div></section>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import { contact } from '../data.js'
// label is what they tick, say is how it reads in the message
const kinds = {
  build: { label: 'I need something built', open: 'I need', then: 'I’d like to start', title: 'What do you need?', options: [['A website', 'a website'], ['An online shop', 'an online shop'], ['A till and stock system', 'a till and stock system'], ['Bookings or registration', 'a way to take bookings'], ['Reports and dashboards', 'a dashboard'], ['Not sure yet', 'some advice']] },
  fix: { label: 'My website needs help', open: 'my website', then: 'I’d like it sorted', title: 'What’s wrong with it?', options: [['It’s slow', 'is slow'], ['It looks old', 'looks old'], ['Something is broken', 'has something broken'], ['It’s hard on phones', 'is hard to use on phones'], ['I can’t update it myself', 'is hard to update'], ['Nobody finds it', 'doesn’t show up on Google']] },
  hire: { label: 'I’m hiring', open: 'I’m hiring for', then: 'We want someone', title: 'What kind of role?', options: [['Full-time', 'a full-time role'], ['Contract', 'contract work'], ['Part-time', 'a part-time role'], ['Internship', 'an internship']] },
  hello: { label: 'Just saying hello', open: 'I wanted to', then: 'Let’s talk', title: 'What brings you by?', options: [['I like your work', 'say I like your work'], ['Let’s build together', 'build something together'], ['I have a question', 'ask you a question'], ['I’d like you to speak', 'invite you to speak']] },
}
const times = [['As soon as possible', 'as soon as possible'], ['This month', 'this month'], ['In a few months', 'in a few months'], ['No rush', 'when the time is right']]
const step = ref(0), kind = ref(''), what = ref([]), when = ref(''), sent = ref(''), copied = ref(false), q = ref(null), msg = ref(null)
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
.head { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; margin-bottom: 34px; font-size: 20px; color: var(--soft); } .head p { max-width: 44ch; } .head button { flex: none; padding: 0; border: 0; background: none; color: var(--accent); font-weight: 700; cursor: pointer; }
.msg { min-height: 2.200em; font-size: clamp(36px, 6.1vw, 92px); line-height: 1.08; text-wrap: wrap; } .msg a { color: var(--accent); text-decoration: underline 0.06em; text-underline-offset: 0.13em; text-decoration-skip-ink: none; } .msg a:hover { color: var(--text); } .msg .blank { display: inline-block; width: 3.4em; max-width: 60%; height: 0.9em; border: 0; border-bottom: 0.07em solid var(--line); border-radius: 0; vertical-align: -0.1em; } .msg .short { width: 2.6em; } .msg .now { border-color: var(--accent); animation: wink 1.1s steps(2, jump-none) infinite; } @keyframes wink { to { border-color: var(--line); } }
.ask { margin-top: 48px; padding-top: 34px; border-top: 1px solid var(--line); min-height: 366px; } h3 { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 18px; margin-bottom: 24px; font-size: 26px; font-weight: 800; letter-spacing: -0.025em; outline: none; } h3 span { font-size: 17px; font-weight: 400; letter-spacing: 0; color: var(--soft); }
.ticks { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px; } .ticks button { display: flex; align-items: center; gap: 16px; min-height: 76px; padding: 12px 22px; border: 0; border-radius: 16px; background: var(--panel); font-size: 19px; font-weight: 650; line-height: 1.25; text-align: left; cursor: pointer; transition: background 0.18s, color 0.18s, transform 0.1s; } .ticks button:hover { background: var(--tint); } .ticks button:active { transform: scale(0.975); } .ticks [aria-pressed='true'], .ticks [aria-pressed='true']:hover { background: var(--orange); color: var(--on-orange); }
.ticks i { flex: none; width: 32px; height: 32px; border: 2.500px solid var(--soft); border-radius: 9px; transition: background 0.15s, border-color 0.15s; } .ticks i svg { display: block; width: 100%; fill: none; stroke: #fff; stroke-width: 3.600; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; transition: stroke-dashoffset 0.25s 0.05s; } .ticks [aria-pressed='true'] i { background: #1a1a1a; border-color: #1a1a1a; } .ticks [aria-pressed='true'] svg { stroke-dashoffset: 0; opacity: 1; }
.foot { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 26px; min-height: 52px; } .foot span { margin-left: auto; color: var(--soft); } .foot p { font-weight: 600; } .btn:disabled { background: var(--panel); color: var(--soft); cursor: default; }
.ways { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; } .way { display: flex; flex-direction: column; justify-content: flex-start; padding: 26px 26px 28px; border: 0; border-radius: 16px; background: var(--panel); text-align: left; text-decoration: none; cursor: pointer; transition: background 0.18s, color 0.18s; } .way b { display: block; font-size: 30px; font-weight: 850; letter-spacing: -0.035em; line-height: 1.2; } .way span { color: var(--soft); } .way.wa, .way:hover { background: var(--orange); color: var(--on-orange); } .way.wa span, .way:hover span { color: var(--on-orange); } .way.wa:hover { background: var(--text); color: var(--bg); } .way.wa:hover span { color: var(--bg); }
.ask-enter-active, .ask-leave-active { transition: opacity 0.16s, transform 0.2s; } .ask-enter-from { opacity: 0; transform: translateX(28px); } .ask-leave-to { opacity: 0; transform: translateX(-28px); }
.direct { margin-top: 52px; font-size: 18px; } .direct p { color: var(--soft); } .direct ul { display: flex; flex-wrap: wrap; gap: 14px 52px; margin: 14px 0 0; padding: 0; list-style: none; } .direct li { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 16px; } .direct b { font-size: 22px; font-weight: 750; letter-spacing: -0.02em; } .direct a { padding: 9px 0; color: var(--accent); font-weight: 650; } .direct a:hover { color: var(--text); }
@media (min-width: 761px) and (max-width: 1100px) { .ways { grid-template-columns: 1fr 1fr; } }
@media (max-width: 760px) { .direct b { min-width: 7.2em; } .ways { grid-template-columns: 1fr; } .way { padding: 18px 22px 20px; } .ticks button { min-height: 64px; } .ask { margin-top: 34px; padding-top: 26px; min-height: 0; } .head { font-size: 18px; } }
</style>
