<template><canvas ref="cv" width="760" height="60" aria-hidden="true"></canvas></template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { theme } from './useTheme.js'
// Molten silk behind the menu, drawn on the graphics card. Colours stay dark (or pale, in light mode) so the words are always readable.
const cv = ref(null)
const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 size, mouse; uniform float t, light, heat;
void main() {
  vec2 p = gl_FragCoord.xy / size.y; vec2 m = mouse / size.y;
  float d = distance(p, m), pull = heat * exp(-d * d * 0.55);
  vec2 q = p * vec2(0.62, 1.25) + pull * 0.35 * (p - m);
  for (float i = 1.0; i < 5.0; i++) {
    q.x += 0.62 / i * sin(i * 1.55 * q.y + t * 0.42 + i * 1.7);
    q.y += 0.48 / i * cos(i * 1.35 * q.x - t * 0.34 + i * 2.3);
  }
  float silk = 0.5 + 0.5 * sin(q.x * 2.1 + q.y * 1.6);
  float body = pow(silk, 2.1), edge = smoothstep(0.93, 1.0, silk);
  float glow = clamp(body * 0.82 + pull * 0.42, 0.0, 1.0);
  vec3 dark = mix(vec3(0.050, 0.045, 0.043), vec3(0.640, 0.190, 0.010), glow) + edge * vec3(0.120, 0.050, 0.010);
  vec3 pale = mix(vec3(1.0, 0.985, 0.970), vec3(1.0, 0.640, 0.420), glow) - edge * vec3(0.0, 0.060, 0.080);
  gl_FragColor = vec4(mix(dark, pale, light), 1.0);
}`
let gl, u, raf = 0, last = 0, clock = 3, mx = 380, my = 30, tx = 380, ty = 30, heat = 0, want = 0, shade = theme.value === 'light' ? 1 : 0, scrollWas = 0
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const pill = () => cv.value?.parentElement

function draw() {
  gl.uniform2f(u.mouse, mx, my); gl.uniform1f(u.t, clock); gl.uniform1f(u.light, shade); gl.uniform1f(u.heat, heat)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
}
function frame(now) {
  raf = requestAnimationFrame(frame)
  if (now - last < 30) return // about 30 frames a second is plenty at this size
  const dt = Math.min(0.06, (now - last) / 1000), rush = Math.min(1, Math.abs(scrollY - scrollWas) / 60)
  last = now; scrollWas = scrollY
  clock += dt * (1 + rush * 5 + heat * 1.2) // it flows faster while the page is scrolling
  mx += (tx - mx) * 0.14; my += (ty - my) * 0.14; heat += (want - heat) * 0.09; shade += ((theme.value === 'light' ? 1 : 0) - shade) * 0.14
  draw()
}
function move(e) { const r = cv.value.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 760; ty = (1 - (e.clientY - r.top) / r.height) * 60; if (heat < 0.05) { mx = tx; my = ty } want = 1 }
const leave = () => { want = 0 }
const wake = () => { cancelAnimationFrame(raf); if (!document.hidden && gl && !calm) raf = requestAnimationFrame(frame) }
const lost = e => { e.preventDefault(); cancelAnimationFrame(raf); gl = null; cv.value.style.display = 'none' }

onMounted(() => {
  gl = cv.value.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
  if (!gl) { cv.value.style.display = 'none'; return } // the plain pill shows instead
  const prog = gl.createProgram()
  for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }'], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s) }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl = null; cv.value.style.display = 'none'; return }
  gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
  u = Object.fromEntries(['size', 'mouse', 't', 'light', 'heat'].map(n => [n, gl.getUniformLocation(prog, n)])); gl.uniform2f(u.size, 760, 60)
  cv.value.addEventListener('webglcontextlost', lost)
  pill().addEventListener('pointermove', move); pill().addEventListener('pointerleave', leave); document.addEventListener('visibilitychange', wake)
  draw(); wake()
})
if (calm) watch(theme, v => { shade = v === 'light' ? 1 : 0; if (gl) draw() })
onUnmounted(() => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', wake) })
</script>

<style scoped>canvas { position: absolute; left: 50%; top: 0; width: 760px; height: 100%; max-width: none; transform: translateX(-50%); pointer-events: none; }</style>
