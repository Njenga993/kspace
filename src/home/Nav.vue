<template>
  <header ref="root" class="top" :class="{ away: away && !menu && !sheet }" @pointerleave="later" @pointerenter="stay" @focusout="left" @keydown.esc="escape">
    <div class="bar">
      <a class="logo" href="#top" aria-label="Kspace, back to top" @click="menu = ''"><Logo />Kspace</a>
      <nav aria-label="Main">
        <i class="pill" :style="pill" aria-hidden="true"></i>
        <button v-for="m in menus" :key="m.id" :ref="el => { if (el) els[m.id] = el }" type="button" :class="{ lit: lit === m.id }" :aria-expanded="menu === m.id" aria-controls="menu-panel" @pointerenter="hover($event, m.id)" @click="press($event, m.id)">{{ m.name }}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.500 3 3 3-3" /></svg></button>
        <a v-for="[id, t] in plain" :key="id" :ref="el => { if (el) els[id] = el }" :href="`#${id}`" :class="{ lit: lit === id }" :aria-current="here === id ? 'true' : null" @pointerenter="hover($event, '')" @click="menu = ''">{{ t }}</a>
      </nav>
      <div class="end" @pointerenter="hover($event, '')">
        <button class="icon" type="button" :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'" :title="theme === 'dark' ? 'Light mode' : 'Dark mode'" @click="switchTheme"><svg viewBox="0 0 24 24" :class="theme" aria-hidden="true"><g class="sun"><circle cx="12" cy="12" r="4.500" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900 7 7M17 17l2.100 2.100M4.900 19.100 7 17M17 7l2.100-2.100" /></g><path class="moon" d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z" /></svg></button>
        <a class="cv" :href="contact.resume" target="_blank" rel="noopener">Résumé</a>
        <a class="cta" href="#contact">Get in touch</a>
        <button class="icon burger" type="button" :aria-expanded="sheet" aria-controls="sheet" aria-label="Open menu" @click="show"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg></button>
      </div>
    </div>

    <div id="menu-panel" class="panel" :class="{ open: menu }" :inert="!menu">
      <div class="side"><Transition :name="slide"><div :key="cur.id" class="list">
        <div class="grid">
          <div v-for="it in cur.items" :key="it.name" class="item">
            <i class="tile" aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="glyph[it.icon]" /></svg></i>
            <p v-if="it.phone"><b>{{ it.name }}</b><span class="two"><a :href="`https://wa.me/${it.phone.wa}`" target="_blank" rel="noopener" :aria-label="`WhatsApp ${it.name}`">WhatsApp</a><a :href="`tel:${it.phone.tel}`" :aria-label="`Call ${it.name}`">Call</a></span></p>
            <component :is="it.open ? 'button' : 'a'" v-else class="hit" :type="it.open ? 'button' : null" :href="it.href" :target="it.out ? '_blank' : null" :rel="it.out ? 'noopener' : null" @click="pick(it)"><b>{{ it.name }}</b><span>{{ it.text }}</span></component>
          </div>
        </div>
        <a class="more" :href="cur.more[1]" @click="menu = ''">{{ cur.more[0] }}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg></a>
      </div></Transition></div>
      <component :is="cur.card.open ? 'button' : 'a'" class="card" :type="cur.card.open ? 'button' : null" :href="cur.card.href" :style="{ background: `rgb(${cur.tint.map(v => v * 140).join(' ')})` }" @click="pick(cur.card)">
        <InkCard :tint="cur.tint" :on="!!menu" />
        <Transition :name="slide"><span :key="cur.id" class="words"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path :d="glyph[cur.card.icon]" /></svg></i><b>{{ cur.card.name }}</b><span>{{ cur.card.text }}</span></span></Transition>
      </component>
    </div>
  </header>

  <dialog id="sheet" ref="dlg" aria-label="Menu" @close="sheet = false">
    <div class="head"><b><Logo />Kspace</b><button class="icon" type="button" aria-label="Close menu" @click="dlg.close()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg></button></div>
    <nav aria-label="Menu"><a v-for="[id, t] in nav" :key="id" :href="`#${id}`" @click="dlg.close()">{{ t }}</a><a :href="contact.resume" target="_blank" rel="noopener">Résumé</a></nav>
    <div class="card talk" :style="{ background: 'rgb(18 88 60)' }"><InkCard v-if="sheet" :tint="menus[2].tint" :dim="0.62" on /><div class="words"><b>Call or WhatsApp</b><p v-for="n in contact.phones" :key="n.tel">{{ n.show }}<span><a :href="`https://wa.me/${n.wa}`" target="_blank" rel="noopener" :aria-label="`WhatsApp ${n.show}`">WhatsApp</a><a :href="`tel:${n.tel}`" :aria-label="`Call ${n.show}`">Call</a></span></p></div></div>
  </dialog>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { contact, menus, nav } from './data.js'
import { glyph } from './glyph.js'
import InkCard from './InkCard.vue'
import Logo from './Logo.vue'
import { switchTheme, theme } from './useTheme.js'
const emit = defineEmits(['open'])
const plain = [['skills', 'Skills'], ['experience', 'Experience']]
const root = ref(null), menu = ref(''), shown = ref(menus[0].id), slide = ref('next'), here = ref(''), over = ref(''), away = ref(false), sheet = ref(false), dlg = ref(null), ready = ref(0)
const els = {}
let timer, last = 0
const cur = computed(() => menus.find(m => m.id === shown.value))
const lit = computed(() => menu.value || over.value || here.value)
const pill = computed(() => { ready.value; const el = els[lit.value]; return el?.offsetWidth ? { width: `${el.offsetWidth}px`, transform: `translateX(${el.offsetLeft}px)`, opacity: 1 } : { opacity: 0 } })
function open(id) {
  const at = m => menus.findIndex(x => x.id === m)
  if (id) { slide.value = at(id) >= at(shown.value) ? 'next' : 'prev'; shown.value = id }
  menu.value = id
}
const stay = () => clearTimeout(timer)
function later(e) { if (e.pointerType === 'mouse') { over.value = ''; clearTimeout(timer); timer = setTimeout(open, 180, '') } }
function hover(e, id) { if (e.pointerType !== 'mouse') return; stay(); over.value = id || Object.keys(els).find(k => els[k] === e.currentTarget) || ''; if (id !== menu.value) open(id) }
// A mouse has already opened it by hovering, so its click never shuts the menu. Keyboard and touch switch it on and off.
function press(e, id) { stay(); open(e.pointerType === 'mouse' || menu.value !== id ? id : '') }
function left(e) { if (e.relatedTarget && !root.value.contains(e.relatedTarget)) open('') }
function escape() { if (menu.value) { els[menu.value]?.focus(); open('') } }
function pick(it) { open(''); if (it.open) emit('open', it.open) }
function onScroll() {
  const y = scrollY
  if (Math.abs(y - last) > 6) { away.value = y > last && y > 300; if (away.value) open(''); last = y }
  here.value = nav.map(([id]) => id).filter(id => document.getElementById(id)?.getBoundingClientRect().top < innerHeight * 0.4).at(-1) ?? ''
}
const outside = e => { if (menu.value && !root.value.contains(e.target)) open('') }
function show() { sheet.value = true; nextTick(() => dlg.value.showModal()) }
const fresh = () => { ready.value++; if (innerWidth > 900 && sheet.value) dlg.value.close() }
onMounted(() => { addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', fresh); addEventListener('pointerdown', outside); onScroll(); document.fonts?.ready.then(fresh) })
onUnmounted(() => { clearTimeout(timer); removeEventListener('scroll', onScroll); removeEventListener('resize', fresh); removeEventListener('pointerdown', outside) })
</script>

<style scoped>
.top { --nav: #1c1d1f; --edge: #333437; --hover: #2f3033; --mute: #b4b5b9; --ink: #fff; position: fixed; z-index: 20; top: 14px; left: 50%; width: min(1040px, 94vw); translate: -50% 0; color: var(--ink); font-size: 15.500px; transition: transform 0.35s cubic-bezier(0.3, 0, 0.1, 1); } .away { transform: translateY(-96px); } .away:focus-within { transform: none; }
:global([data-theme='light'] .top) { --nav: #fff; --edge: #d3d3cf; --hover: #ebebe8; --mute: #595752; --ink: #1a1a1a; }
.bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; height: 58px; padding: 0 8px 0 20px; border: 1px solid var(--edge); border-radius: 29px; background: var(--nav); }
.logo { display: flex; align-items: center; gap: 11px; justify-self: start; font-size: 18px; font-weight: 750; letter-spacing: -0.02em; text-decoration: none; }
.bar nav { position: relative; display: flex; } .bar nav > :not(i) { position: relative; display: flex; align-items: center; gap: 5px; height: 40px; padding: 0 14px; border: 0; border-radius: 999px; background: none; color: var(--mute); font-weight: 550; text-decoration: none; white-space: nowrap; cursor: pointer; transition: color 0.2s; } .bar nav > .lit { color: var(--ink); }
.bar nav svg { width: 12px; fill: none; stroke: currentColor; stroke-width: 1.500; stroke-linecap: round; stroke-linejoin: round; transition: transform 0.25s; } [aria-expanded='true'] > svg { transform: rotate(180deg); }
.pill { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; background: var(--hover); transition: transform 0.32s cubic-bezier(0.3, 0.9, 0.3, 1), width 0.32s cubic-bezier(0.3, 0.9, 0.3, 1), opacity 0.2s; }
.end { display: flex; align-items: center; justify-self: end; gap: 6px; } .cv { padding: 9px 10px; color: var(--mute); font-weight: 550; text-decoration: none; } .cv:hover { color: var(--ink); } .cta { display: flex; align-items: center; height: 42px; padding: 0 19px; border-radius: 999px; background: var(--ink); color: var(--nav); font-weight: 650; white-space: nowrap; text-decoration: none; transition: background 0.18s, color 0.18s; } .cta:hover { background: var(--orange); color: var(--on-orange); }
.icon { flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: none; cursor: pointer; } .icon:hover { background: var(--hover); } .icon svg { width: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; } .sun, .moon { transform-origin: 50% 50%; transition: transform 0.5s cubic-bezier(0.3, 1.3, 0.5, 1), opacity 0.25s; } .dark .moon, .light .sun { transform: rotate(-90deg) scale(0.3); opacity: 0; } .burger { display: none; }
.panel { position: absolute; top: 66px; left: 0; right: 0; display: grid; grid-template-columns: 1fr 312px; gap: 14px; padding: 9px; border: 1px solid var(--edge); border-radius: 27px; background: var(--nav); opacity: 0; visibility: hidden; transform: translateY(-10px) scale(0.985); transform-origin: 50% 0; transition: opacity 0.2s, transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s 0.2s; } .panel.open { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; } .panel::before { content: ''; position: absolute; left: 0; right: 0; top: -12px; height: 12px; }
.side { position: relative; overflow: hidden; } .list { display: flex; flex-direction: column; height: 100%; } .grid { flex: 1; display: grid; grid-template-columns: 1fr 1fr; align-content: start; gap: 4px; padding: 2px 0 10px; }
.item { position: relative; display: flex; align-items: center; gap: 14px; padding: 11px 12px; border-radius: 16px; transition: background 0.15s; } .item:hover, .item:focus-within { background: var(--hover); } .tile { flex: none; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 12px; background: var(--hover); transition: background 0.15s, color 0.15s; } .item:hover .tile { background: var(--ink); color: var(--nav); } .tile svg { width: 20px; } .tile svg, .words svg { fill: none; stroke: currentColor; stroke-width: 1.700; stroke-linecap: round; stroke-linejoin: round; }
.hit { padding: 0; border: 0; background: none; text-align: left; text-decoration: none; cursor: pointer; } .hit::after { content: ''; position: absolute; inset: 0; border-radius: 16px; } .item b, .item span { display: block; line-height: 1.4; } .item b { font-weight: 650; } .item span { color: var(--mute); font-size: 14.500px; } .item .two { display: flex; gap: 14px; } .two a { padding: 2px 0; } .two a:hover { color: var(--ink); }
.more { display: flex; align-items: center; gap: 8px; padding: 16px 12px 9px; border-top: 1px solid var(--edge); color: var(--mute); font-weight: 600; text-decoration: none; } .more:hover { color: var(--ink); } .more svg { width: 15px; fill: none; stroke: currentColor; stroke-width: 1.600; transition: transform 0.2s; } .more:hover svg { transform: translateX(4px); }
.card { position: relative; overflow: hidden; display: block; min-height: 214px; padding: 0; border: 0; border-radius: 19px; color: #fff; text-align: left; text-decoration: none; cursor: pointer; } .words { position: absolute; left: 20px; right: 20px; bottom: 17px; } .words i { display: grid; place-items: center; width: 38px; height: 38px; margin-bottom: 12px; border-radius: 11px; background: #fff; color: #1a1a1a; } .words svg { width: 20px; } .words b { display: block; font-size: 18px; font-weight: 700; letter-spacing: -0.015em; } .words > span { display: block; line-height: 1.4; }
.next-enter-active, .next-leave-active, .prev-enter-active, .prev-leave-active { transition: opacity 0.24s, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.24s; } .list.next-leave-active, .list.prev-leave-active { position: absolute; inset: 0; } .next-enter-from, .prev-leave-to { opacity: 0; transform: translateY(12px); filter: blur(5px); } .next-leave-to, .prev-enter-from { opacity: 0; transform: translateY(-12px); filter: blur(5px); }
.top :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; } .hit:focus-visible { outline: none !important; } .hit:focus-visible::after { outline: 2px solid var(--accent); }
dialog { width: 100vw; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 14px 3vw 3vw; border: 0; background: var(--bg); color: var(--text); --hover: var(--panel); } dialog[open] { display: flex; flex-direction: column; animation: drop 0.36s cubic-bezier(0.2, 0.8, 0.2, 1); } @keyframes drop { from { opacity: 0; transform: translateY(-22px); } } dialog::backdrop { background: var(--bg); }
.head { display: flex; justify-content: space-between; align-items: center; min-height: 58px; padding: 0 8px 0 20px; } .head b { display: flex; align-items: center; gap: 11px; font-size: 18px; font-weight: 750; letter-spacing: -0.02em; } dialog nav { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 8px 20px; } dialog nav a { padding: 0.16em 0; font-size: min(10.500vw, 6.200dvh); font-weight: 800; line-height: 1.12; letter-spacing: -0.045em; text-decoration: none; } dialog nav a:active { color: var(--accent); }
.talk { flex: none; height: 226px; cursor: default; } .talk p { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; font-size: 18px; font-weight: 600; } .talk p span { display: flex; gap: 6px; } .talk a { display: flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: 999px; background: #fff; color: #1a1a1a; font-size: 15.500px; font-weight: 650; text-decoration: none; }
@media (max-width: 900px) { .top { width: 94vw; } .bar { grid-template-columns: 1fr auto; } .bar nav, .panel, .cv { display: none; } .burger { display: grid; } }
@media (max-width: 380px) { .cta { display: none; } }
</style>
