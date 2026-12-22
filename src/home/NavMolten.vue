<template>
  <header class="bar" :class="{ away: away && !sheet, small: away && !peek }" @focusin="peek = true" @focusout="peek = false" @mouseenter="peek = true" @mouseleave="peek = false; over = ''">
    <div class="pill">
      <NavShader />
      <a class="logo" href="#top" aria-label="Kspace, back to top"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" class="track" /><circle cx="22" cy="22" r="20" class="done" pathLength="100" :style="{ strokeDashoffset: 100 - progress }" /><path d="M15 13h5.500v7.500L27 13h6.500l-8 9 8.500 9H27l-6.500-7.300V31H15z" /></svg><b>Kspace</b></a>
      <div class="fold links"><nav aria-label="Main" @mouseleave="over = ''">
        <i class="blob" :style="blob" aria-hidden="true"></i>
        <a v-for="[id, t] in nav" :key="id" :ref="el => { if (el) els[id] = el }" :href="`#${id}`" :aria-current="here === id ? 'true' : null" :class="{ lit: (over || here) === id }" @mouseenter="over = id">{{ t }}</a>
      </nav></div>
      <div class="fold now" aria-hidden="true"><span>{{ label }}</span></div>
      <button class="icon" type="button" :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'" :title="theme === 'dark' ? 'Light mode' : 'Dark mode'" @click="switchTheme">
        <svg viewBox="0 0 24 24" :class="theme" aria-hidden="true"><g class="sun"><circle cx="12" cy="12" r="4.500" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900 7 7M17 17l2.100 2.100M4.900 19.100 7 17M17 7l2.100-2.100" /></g><path class="moon" d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z" /></svg>
      </button>
      <button ref="burger" class="icon burger" type="button" :aria-expanded="sheet" aria-controls="sheet" aria-label="Open menu" @click="show"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg></button>
    </div>
  </header>

  <dialog id="sheet" ref="dlg" aria-label="Menu" @close="sheet = false">
    <div class="head"><b>Kspace</b><button class="icon" type="button" aria-label="Close menu" @click="dlg.close()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg></button></div>
    <nav aria-label="Menu"><a v-for="([id, t], i) in nav" :key="id" :href="`#${id}`" :style="{ '--i': i }" @click="dlg.close()">{{ t }}</a></nav>
    <p><a :href="`mailto:${contact.email}`">{{ contact.email }}</a><a :href="contact.resume" target="_blank" rel="noopener">Résumé</a></p>
  </dialog>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { contact, nav } from './data.js'
import NavShader from './NavShader.vue'
import { switchTheme, theme } from './useTheme.js'
const away = ref(false), peek = ref(false), here = ref(''), over = ref(''), progress = ref(0), sheet = ref(false), dlg = ref(null), burger = ref(null), ready = ref(0)
const els = {}
let last = 0
const label = computed(() => nav.find(([id]) => id === here.value)?.[1] ?? 'Home')
// The marker slides to the link under the mouse, and rests on the section in view
const blob = computed(() => { ready.value; const el = els[over.value || here.value]; return el ? { width: `${el.offsetWidth}px`, transform: `translateX(${el.offsetLeft}px)`, opacity: 1 } : { opacity: 0 } })
function onScroll() {
  const y = scrollY, end = document.documentElement.scrollHeight - innerHeight
  if (Math.abs(y - last) > 6) { away.value = y > last && y > 300; last = y }
  progress.value = end > 0 ? Math.min(100, y / end * 100) : 0
  here.value = nav.map(([id]) => id).filter(id => document.getElementById(id)?.getBoundingClientRect().top < innerHeight * 0.4).at(-1) ?? ''
}
function show() { sheet.value = true; nextTick(() => dlg.value.showModal()) }
const fresh = () => { ready.value++; if (innerWidth > 760 && sheet.value) dlg.value.close() }
onMounted(() => { addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', fresh); onScroll(); document.fonts?.ready.then(fresh) })
onUnmounted(() => { removeEventListener('scroll', onScroll); removeEventListener('resize', fresh) })
</script>

<style scoped>
.bar { position: fixed; top: 14px; left: 50%; z-index: 20; width: max-content; translate: -50% 0; } .pill { position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; height: 60px; padding: 0 8px; border: 1px solid var(--line); border-radius: 999px; background: var(--bg); }
.logo { display: flex; align-items: center; gap: 10px; text-decoration: none; } .logo svg { width: 44px; height: 44px; } .logo path { fill: var(--text); } .track, .done { fill: none; stroke-width: 3; } .track { stroke: var(--line); } .done { stroke: var(--orange); stroke-dasharray: 100; transform: rotate(-90deg); transform-origin: center; } .logo b { font-size: 21px; font-weight: 900; letter-spacing: -0.045em; }
.fold { display: grid; grid-template-columns: 1fr; transition: grid-template-columns 0.42s cubic-bezier(0.3, 0, 0.1, 1), opacity 0.25s; } .fold > * { overflow: hidden; min-width: 0; }
nav { position: relative; display: flex; margin: 0 22px 0 30px; } .links a { position: relative; padding: 9px 17px; border-radius: 999px; font-size: 16px; font-weight: 600; text-decoration: none; white-space: nowrap; transition: color 0.2s; } .links .lit { color: var(--on-orange); }
.blob { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; background: var(--orange); transition: transform 0.35s cubic-bezier(0.3, 1.25, 0.5, 1), width 0.35s cubic-bezier(0.3, 1.25, 0.5, 1), opacity 0.2s; }
.now { grid-template-columns: 0fr; opacity: 0; } .now span { font-weight: 650; white-space: nowrap; color: var(--soft); } .now span::before { content: ''; display: inline-block; width: 15px; } .now span::after { content: ''; display: inline-block; width: 18px; }
.icon { flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: var(--panel); cursor: pointer; transition: background 0.2s, color 0.2s; } .icon:hover { background: var(--orange); color: var(--on-orange); } .icon svg { width: 21px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.sun, .moon { transform-origin: 50% 50%; transition: transform 0.5s cubic-bezier(0.3, 1.3, 0.5, 1), opacity 0.25s; } .dark .moon, .light .sun { transform: rotate(-90deg) scale(0.3); opacity: 0; } .burger { display: none; }
dialog { width: 100vw; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 14px 5vw 30px; border: 0; background: var(--orange); color: #1a1a1a; --accent: #1a1a1a; } dialog[open] { display: flex; flex-direction: column; animation: drop 0.42s cubic-bezier(0.2, 0.8, 0.2, 1); } @keyframes drop { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } } dialog::backdrop { background: none; }
.head { display: flex; justify-content: space-between; align-items: center; height: 60px; padding: 0 8px 0 14px; } .head b { font-size: 21px; font-weight: 900; letter-spacing: -0.045em; } dialog .icon { background: #1a1a1a; color: #fff; }
dialog nav { flex-direction: column; justify-content: center; flex: 1; margin: 0 8px; } dialog nav a { padding: 0.06em 0; font-size: min(16.500vw, 11.500dvh); font-weight: 900; line-height: 1.06; letter-spacing: -0.055em; text-decoration: none; animation: rise 0.45s calc(0.08s + var(--i) * 45ms) both cubic-bezier(0.2, 0.8, 0.2, 1); } dialog nav a:active { color: #fff; } @keyframes rise { from { transform: translateY(40px); opacity: 0; } }
dialog p { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 24px; margin: 0 8px; padding-top: 18px; border-top: 2px solid #1a1a1a; font-weight: 600; }
@media (min-width: 761px) { .small .links { grid-template-columns: 0fr; opacity: 0; } .small .links nav { margin: 0; } .small .now { grid-template-columns: 1fr; opacity: 1; } .small .logo b { display: none; } }
@media (min-width: 761px) and (max-width: 900px) { .links a { padding: 9px 12px; } .links nav { margin: 0 12px 0 16px; } }
@media (max-width: 760px) { .bar { width: 90vw; transition: transform 0.35s cubic-bezier(0.3, 0, 0.1, 1); } .away { transform: translateY(-90px); } .links, .now { display: none; } .logo { margin-right: auto; } .burger { display: grid; margin-left: 6px; } }
.pill > :not(canvas) { position: relative; z-index: 1; } .pill :focus-visible { outline-color: var(--text); outline-offset: -4px; }
.pill .blob { background: var(--text); } .links .lit { color: var(--bg); } .pill .now span { color: var(--text); } .pill .icon { background: rgb(0 0 0 / 0.42); } .pill .icon:hover { background: var(--text); color: var(--bg); } :global([data-theme='light'] .pill .icon) { background: rgb(255 255 255 / 0.62); } :global([data-theme='light'] .pill .icon:hover) { background: #1a1a1a; }
.pill .track { stroke: rgb(255 255 255 / 0.28); fill: rgb(0 0 0 / 0.42); } :global([data-theme='light'] .pill .track) { stroke: rgb(0 0 0 / 0.18); fill: rgb(255 255 255 / 0.62); } .pill .done { stroke: var(--text); }
</style>
