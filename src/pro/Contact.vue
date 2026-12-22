<template>
  <section id="contact" class="contact"><div class="wrap">
    <h2>Let’s talk</h2>
    <div class="who" role="group" aria-label="What brings you here"><button type="button" :aria-pressed="mode === 'job'" @click="mode = 'job'">I’m hiring</button><button type="button" :aria-pressed="mode === 'project'" @click="mode = 'project'">I have a project</button></div>
    <div class="grid">
      <form @submit.prevent="send('mail')">
        <div class="two">
          <label>Your name<input id="name" v-model="name" autocomplete="name" maxlength="80" /></label>
          <label>{{ mode === 'job' ? 'Company' : 'Business or organisation' }}<input id="org" v-model="org" autocomplete="organization" maxlength="80" /></label>
        </div>
        <fieldset><legend>{{ mode === 'job' ? 'Type of role' : 'What you need' }}</legend><label v-for="o in options" :key="o" class="chip"><input v-model="kind" type="radio" :name="mode" :value="o" /><span>{{ o }}</span></label></fieldset>
        <label>{{ mode === 'job' ? 'About the role' : 'What should it do for you?' }}<textarea id="msg" v-model="msg" rows="5" maxlength="1200" :aria-invalid="tried && !msg.trim()" aria-describedby="help"></textarea></label>
        <p id="help" class="help" role="status">{{ help }}</p>
        <div class="acts"><button class="btn gold" type="submit">Write as email</button><button class="btn light" type="button" @click="send('wa')">Write on WhatsApp</button></div>
      </form>
      <address>
        <p v-if="mode === 'job'">My résumé, code and work history are one click away. I’m happy to walk you through UwanjaOS on a call.</p>
        <p v-else>Tell me about the problem in your own words, with no technical brief needed. I reply within 24 hours.</p>
        <p><a :href="`mailto:${contact.email}`">{{ contact.email }}</a><br /><a :href="`tel:${contact.tel}`">{{ contact.phone }}</a><br />Nairobi, Kenya</p>
        <p class="links"><a :href="contact.resume" target="_blank" rel="noopener">Résumé</a><a :href="contact.linkedin" target="_blank" rel="noopener">LinkedIn</a><a :href="contact.github" target="_blank" rel="noopener">GitHub</a><a :href="contact.x" target="_blank" rel="noopener">X</a></p>
      </address>
    </div>
    <footer><span>© {{ new Date().getFullYear() }} Kelvin Kamau, Kspace</span><a href="#top">Back to top</a></footer>
  </div></section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { contact } from './data.js'
const mode = ref('job'), kind = ref(''), name = ref(''), org = ref(''), msg = ref('')
const tried = ref(false), opened = ref('')
const options = computed(() => mode.value === 'job' ? ['Full-time', 'Contract', 'Remote', 'Internship'] : ['Website', 'Online shop', 'POS or stock system', 'Custom system'])
watch(mode, () => { kind.value = ''; tried.value = false })
const help = computed(() => tried.value && !msg.value.trim() ? 'Write a line or two first, so I know how to help.' : opened.value ? `Your message is ready in ${opened.value}. Press send there.` : '')
function send(to) {
  tried.value = true
  if (!msg.value.trim()) { document.getElementById('msg').focus(); return }
  const from = [name.value.trim(), org.value.trim()].filter(Boolean).join(', ')
  const text = ['Hi Kelvin,', msg.value.trim(), kind.value && `${mode.value === 'job' ? 'Role' : 'Looking for'}: ${kind.value}`, from].filter(Boolean).join('\n\n')
  const url = to === 'wa' ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}` : `mailto:${contact.email}?subject=${encodeURIComponent(mode.value === 'job' ? 'A role for you' : 'A project for you')}&body=${encodeURIComponent(text)}`
  const a = Object.assign(document.createElement('a'), { href: url, rel: 'noopener' }); if (to === 'wa') a.target = '_blank'
  a.click(); opened.value = to === 'wa' ? 'WhatsApp' : 'your email app'
}
</script>

<style scoped>
.contact { padding: clamp(64px, 10vh, 120px) 0 0; background: #17211c; color: #fff; --focus: #e2b04a; }
.who { display: inline-flex; margin: 30px 0 34px; border: 1px solid #7d8a83; } .who button { min-height: 52px; padding: 0 24px; border: 0; background: none; color: #fff; font: 600 18px var(--font); cursor: pointer; } .who button:hover { background: #2a3831; } .who [aria-pressed='true'], .who [aria-pressed='true']:hover { background: #fff; color: #17211c; }
.grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 44px clamp(34px, 7vw, 110px); } .two { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; } label, legend { display: block; padding: 0; font-weight: 550; }
.two input, textarea { display: block; width: 100%; margin-top: 7px; padding: 12px 14px; border: 1px solid #7d8a83; background: #223029; color: #fff; font: 17px/1.45 var(--font); } textarea { resize: vertical; } [aria-invalid='true'] { border-color: var(--gold); }
fieldset { margin: 22px 0; padding: 0; border: 0; } legend { margin-bottom: 9px; } .chip { display: inline-block; margin: 0 8px 8px 0; position: relative; } .chip input { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; } .chip span { display: block; padding: 10px 16px; border: 1px solid #7d8a83; } .chip:hover span { background: #2a3831; } .chip input:checked + span { background: #fff; color: #17211c; border-color: #fff; } .chip input:focus-visible + span { outline: 3px solid var(--focus); outline-offset: 2px; }
.help { min-height: 26px; margin: 8px 0; color: #f0cc80; } .acts { display: flex; flex-wrap: wrap; gap: 12px; } .light { border-color: #fff; background: none; color: #fff; } .light:hover { background: #fff; color: #17211c; }
address { font-style: normal; font-size: 18px; } address p { margin: 0 0 24px; line-height: 1.75; overflow-wrap: anywhere; } address p:first-child { line-height: 1.5; } a { color: #fff; } a:hover { color: #f0cc80; } .links { display: flex; flex-wrap: wrap; gap: 4px 22px; }
footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; margin-top: 70px; padding: 24px 0 30px; border-top: 1px solid #46544c; }
@media (max-width: 900px) { .grid { grid-template-columns: minmax(0, 1fr); } } @media (max-width: 560px) { .two { grid-template-columns: 1fr; } .who { display: flex; } .who button { flex: 1; padding: 0 10px; } }
</style>
