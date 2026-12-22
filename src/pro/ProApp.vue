<template>
  <a class="skip" href="#work">Skip to my work</a>
  <header class="bar"><div class="wrap">
    <a class="name" href="#top">Kelvin<span> Kamau</span></a>
    <nav aria-label="Main"><a href="#uwanjaos" class="opt">UwanjaOS</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
  </div></header>

  <main id="top">
    <section class="hero">
      <div class="say">
        <h1>I build software businesses actually use.</h1>
        <p>I’m Kelvin, a full-stack developer in Nairobi. I design, build and launch web systems for shops, NGOs and growing companies in East Africa.</p>
        <div class="acts"><a class="btn green" href="#work">See my work</a><a class="btn plain" href="#contact">Get in touch</a></div>
        <p class="open">Open to full-time roles and freelance projects.</p>
      </div>
      <div class="face"><img :src="kelvin" alt="Kelvin Kamau, smiling" width="1000" height="1239" /></div>
    </section>

    <section id="uwanjaos" class="uw">
      <div class="wrap">
        <div class="head">
          <div><img :src="icon" alt="" width="160" height="160" /><h2>UwanjaOS runs a football league from first fixture to final table</h2></div>
          <p>This is my main project: one platform where Kenyan leagues, clubs, referees and fans share the same record of every match. It’s in active development, and you can try a small piece of it here. Enter a score and watch the table.</p>
        </div>
        <LeagueDemo />
        <dl><div v-for="[t, d] in uwanja.does" :key="t"><dt>{{ t }}</dt><dd>{{ d }}</dd></div></dl>
        <div class="screens">
          <div class="pick" role="tablist" aria-label="UwanjaOS screens" @keydown="arrow"><button v-for="s in uwanja.screens" :id="`tab-${s.id}`" :key="s.id" type="button" role="tab" aria-controls="screen" :aria-selected="shot === s.id" :tabindex="shot === s.id ? 0 : -1" @click="shot = s.id">{{ s.label }}</button></div>
          <div id="screen" class="shot" role="tabpanel" :aria-labelledby="`tab-${screen.id}`"><Transition name="fade"><img :key="screen.id" :src="screen.image" :alt="screen.alt" width="1620" height="1080" /></Transition></div>
          <p class="note">Real screens from the app, filled with test data. Built with Django, React and PostgreSQL. <a :href="uwanja.code" target="_blank" rel="noopener">Read the code on GitHub</a></p>
        </div>
      </div>
    </section>

    <section id="work" class="work wrap">
      <h2>Client and product work</h2>
      <div class="list">
        <ul>
          <li v-for="(w, i) in work" :key="w.id" :class="{ on: open === i }">
            <h3><button type="button" :aria-expanded="open === i" :aria-controls="`w-${w.id}`" @click="open = open === i ? -1 : i" @mouseenter="peek = i" @mouseleave="peek = -1" @focus="peek = i" @blur="peek = -1"><span>{{ w.name }}</span><small>{{ w.line }}</small><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14" /><path class="v" d="M10 3v14" /></svg></button></h3>
            <div :id="`w-${w.id}`" class="fold" :inert="open !== i"><div>
              <img class="inline" :src="w.image" :alt="`${w.name} website`" loading="lazy" width="1400" height="686" />
              <p class="sum">{{ w.summary }}</p>
              <div class="cols"><div><h4>The problem</h4><p>{{ w.problem }}</p></div><div><h4>What I built</h4><ul class="built"><li v-for="b in w.built" :key="b">{{ b }}</li></ul></div></div>
              <p class="tools">{{ w.tools.join(', ') }}</p>
              <p v-if="w.live || w.code" class="links"><a v-if="w.live" :href="w.live" target="_blank" rel="noopener">Visit the site</a><a v-if="w.code" :href="w.code" target="_blank" rel="noopener">See the code</a></p>
            </div></div>
          </li>
        </ul>
        <div class="stage" aria-hidden="true"><div><Transition name="fade"><img :key="shown" :src="work[shown].image" alt="" width="1400" height="686" /></Transition></div><p>{{ work[shown].name }}</p></div>
      </div>
    </section>

    <section class="quotes"><div class="wrap">
      <h2>What clients say</h2>
      <div><figure v-for="q in quotes" :key="q.at"><blockquote>{{ q.text }}</blockquote><figcaption><b>{{ q.by }}</b><br />{{ q.at }}</figcaption></figure></div>
    </div></section>

    <section id="experience" class="exp wrap">
      <div class="title"><h2>Experience</h2><a class="btn plain" :href="contact.resume" target="_blank" rel="noopener">Open my résumé (PDF)</a></div>
      <ol>
        <li v-for="j in jobs" :key="j.place"><p class="when">{{ j.when }}</p><div><h3>{{ j.role }}</h3><p class="at">{{ j.place }}</p></div><p>{{ j.text }}</p></li>
        <li><p class="when">2020 to 2024</p><div><h3>BSc Information Science</h3><p class="at">Meru University of Science and Technology</p></div><p>Degree in information science and ICT, finished while working.</p></li>
      </ol>
      <dl><div v-for="[g, list] in skills" :key="g"><dt>{{ g }}</dt><dd>{{ list.join(', ') }}</dd></div></dl>
    </section>

    <Contact />
  </main>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import LeagueDemo from './LeagueDemo.vue'
import Contact from './Contact.vue'
import kelvin from './img/kelvin.webp'
import icon from './img/uwanja-icon.webp'
import { contact, jobs, quotes, skills, uwanja, work } from './data.js'

const shot = ref(uwanja.screens[0].id)
const screen = computed(() => uwanja.screens.find(s => s.id === shot.value))
const open = ref(0)
const peek = ref(-1)
const shown = computed(() => peek.value >= 0 ? peek.value : Math.max(0, open.value))

function arrow(e) {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
  if (!d) return
  e.preventDefault()
  const all = uwanja.screens
  shot.value = all[(all.indexOf(screen.value) + d + all.length) % all.length].id
  nextTick(() => document.getElementById(`tab-${screen.value.id}`).focus())
}
</script>

<style scoped>
.bar { position: sticky; top: 0; z-index: 5; background: #fff; border-bottom: 1px solid #d5dbd6; } .bar .wrap { display: flex; align-items: center; justify-content: space-between; height: 64px; }
.bar a { color: inherit; text-decoration: none; } .name { font-size: 20px; font-weight: 700; font-stretch: 112%; white-space: nowrap; } .bar nav { display: flex; gap: clamp(2px, 1.6vw, 20px); } .bar nav a { padding: 12px 8px; font-weight: 500; } .bar nav a:hover { text-decoration: underline 2px var(--gold); text-underline-offset: 7px; }

.hero { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); min-height: min(720px, calc(100svh - 64px)); }
.say { align-self: center; padding: 48px clamp(24px, 5vw, 80px) 48px max(4vw, calc((100vw - 1240px) / 2)); }
h1 { margin: 0; font-size: clamp(38px, 5.5vw, 84px); font-weight: 680; font-stretch: 116%; line-height: 1; letter-spacing: -0.035em; text-wrap: balance; }
.say > p { max-width: 46ch; margin: 28px 0 0; font-size: clamp(18px, 1.5vw, 21px); line-height: 1.5; } .acts { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; } .say .open { font-size: 17px; color: var(--soft); margin-top: 22px; }
.face { position: relative; overflow: hidden; background: #c4cbc2; } .face img { position: absolute; left: 50%; top: 7%; height: 118%; width: auto; max-width: none; transform: translateX(-50%); }

.uw { padding: clamp(64px, 10vh, 120px) 0; background: var(--green); color: #fff; --focus: #e2b04a; }
.head { display: grid; grid-template-columns: 1.28fr 1fr; gap: 24px clamp(30px, 6vw, 90px); align-items: end; margin-bottom: 44px; } .head img { display: block; width: 64px; height: 64px; margin-bottom: 22px; } .head p { margin: 0; font-size: 18px; }
.uw dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 34px clamp(24px, 4vw, 60px); margin: 56px 0 72px; } dt { margin-bottom: 5px; font-size: 19px; font-weight: 650; } dd { margin: 0; } .uw dd { color: #dbe7e0; }
.pick { display: flex; flex-wrap: wrap; gap: 0 28px; margin-bottom: 18px; } .pick button { min-height: 46px; padding: 0; border: 0; border-bottom: 3px solid transparent; background: none; color: #dbe7e0; font: 550 18px var(--font); cursor: pointer; } .pick button:hover { color: #fff; } .pick [aria-selected='true'] { color: #fff; border-color: var(--gold); }
.shot { position: relative; aspect-ratio: 3 / 2; background: #f6f4ec; overflow: hidden; } .shot img { position: absolute; inset: 0; width: 100%; height: 100%; } .note { margin: 16px 0 0; color: #dbe7e0; } .note a { color: #fff; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.28s; } .fade-enter-from, .fade-leave-to { opacity: 0; }

.work { padding-block: clamp(64px, 10vh, 120px); } .list { display: grid; grid-template-columns: 1.15fr 1fr; gap: clamp(30px, 5vw, 80px); margin-top: 36px; }
.list > ul { margin: 0; padding: 0; list-style: none; border-bottom: 1px solid #b9c2bb; } .list > ul > li { border-top: 1px solid #b9c2bb; } .work h3 { margin: 0; }
h3 button { position: relative; display: block; width: 100%; padding: 17px 50px 17px 0; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; } h3 span { display: block; font-size: clamp(22px, 2.3vw, 30px); font-weight: 640; font-stretch: 108%; line-height: 1.15; letter-spacing: -0.015em; } h3 small { font-size: 17px; font-weight: 400; color: var(--soft); } h3 button:hover span { color: var(--green); }
h3 svg { position: absolute; right: 8px; top: 50%; width: 22px; margin-top: -11px; stroke: var(--green); stroke-width: 2.2; } .v { transform-origin: center; transition: transform 0.3s; } .on .v { transform: scaleY(0); }
.fold { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.4s cubic-bezier(0.3, 0, 0.1, 1); } .on .fold { grid-template-rows: 1fr; } .fold > div { overflow: hidden; } .inline { display: none; width: 100%; height: auto; margin-bottom: 18px; }
.fold p { margin: 0; } .sum { font-size: 19px; } .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; margin: 22px 0; } h4 { margin: 0 0 4px; font-size: 17px; } .built { margin: 0; list-style: disc; padding-left: 18px; } .built li { margin-bottom: 5px; } .tools { color: var(--soft); } .links { display: flex; gap: 24px; padding: 14px 0 28px; } .links a { font-weight: 600; color: var(--green); padding: 6px 0; } .tools:last-child { padding-bottom: 28px; }
.stage { position: sticky; top: 104px; align-self: start; } .stage > div { position: relative; aspect-ratio: 1400 / 686; background: #e4e9e4; outline: 1px solid #d5dbd6; } .stage img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; } .stage p { margin: 12px 0 0; color: var(--soft); }

.quotes { padding: clamp(56px, 9vh, 100px) 0; background: #e4e9e4; } .quotes .wrap > div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 34px clamp(26px, 4vw, 60px); margin-top: 34px; } figure { margin: 0; } blockquote { margin: 0 0 18px; font-size: 19px; line-height: 1.5; }

.exp { padding-block: clamp(64px, 10vh, 120px); } .title { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 18px; } ol { margin: 36px 0 0; padding: 0; list-style: none; border-bottom: 1px solid #b9c2bb; } ol li { display: grid; grid-template-columns: 150px 1fr 1.35fr; gap: 6px 34px; padding: 24px 0; border-top: 1px solid #b9c2bb; } ol p { margin: 0; } ol h3 { margin: 0; font-size: 21px; line-height: 1.25; } .at, .when { color: var(--soft); }
.exp dl { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px 34px; margin: 48px 0 0; }

@media (max-width: 900px) {
  .hero { grid-template-columns: minmax(0, 1fr); min-height: 0; } .say { padding: 44px 4vw 36px; } .face { height: 380px; } .face img { height: 132%; }
  .head, .list { grid-template-columns: minmax(0, 1fr); } .uw dl, .exp dl { grid-template-columns: 1fr 1fr; } .stage { display: none; } .inline { display: block; } .quotes .wrap > div { grid-template-columns: 1fr; } ol li { grid-template-columns: 1fr; }
}
@media (max-width: 560px) { .uw dl, .exp dl, .cols { grid-template-columns: 1fr; } .opt { display: none; } .bar nav { gap: 2px; } .bar nav a { padding: 12px 5px; font-size: 16px; } .name { font-size: 17px; } .pick { gap: 0 20px; } }
@media (max-width: 374px) { .name span { display: none; } }
</style>
