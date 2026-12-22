<template><canvas ref="cv" :width="w" :height="h" aria-hidden="true"></canvas></template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
// Moving ink for the menu's feature card, drawn on the graphics card.
// It only runs while `on` is true, and its colour glides when `tint` changes.
const props = defineProps({ tint: { type: Array, required: true }, on: Boolean, dim: { type: Number, default: 1 }, w: { type: Number, default: 620 }, h: { type: Number, default: 420 } })
const cv = ref(null)
const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 size, mouse; uniform vec3 tint; uniform float t, dim;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= 0.5; } return v; }
void main() {
  vec2 uv = gl_FragCoord.xy / size, p = gl_FragCoord.xy / size.y * 2.1;
  vec2 m = mouse / size.y * 2.1, away = p - m; p += away * 0.22 * exp(-dot(away, away) * 2.2);
  vec2 q = vec2(fbm(p + t * 0.10), fbm(p + vec2(5.2, 1.3) - t * 0.08));
  vec2 r = vec2(fbm(p + 3.4 * q + vec2(1.7, 9.2) + t * 0.13), fbm(p + 3.4 * q + vec2(8.3, 2.8) - t * 0.11));
  float f = fbm(p + 3.2 * r);
  float light = smoothstep(0.28, 0.78, f), pool = smoothstep(0.60, 0.67, r.x);
  float vein = 1.0 - smoothstep(0.0, 0.022, abs(r.x - 0.60)), hair = 1.0 - smoothstep(0.0, 0.012, abs(q.y - 0.52));
  vec3 c = mix(tint * 0.42, tint * 1.08, light);
  c = mix(c, vec3(1.0), pow(light, 3.0) * 0.52);
  c = mix(c, tint * 0.30, pool * 0.72);
  c *= 1.0 - vein * 0.78; c *= 1.0 - hair * 0.30;
  c *= mix(0.30, 1.0, smoothstep(0.0, 0.62, uv.y)); // darker at the foot, so the words read
  gl_FragColor = vec4(c * dim, 1.0);
}`
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
let gl, u, raf = 0, last = 0, clock = 8, now = [...props.tint], mx = 900, my = 900, tx = 900, ty = 900

function draw() { gl.uniform3f(u.tint, ...now); gl.uniform2f(u.mouse, mx, my); gl.uniform1f(u.t, clock); gl.drawArrays(gl.TRIANGLES, 0, 3) }
function frame(ms) {
  raf = requestAnimationFrame(frame)
  if (ms - last < 30) return
  const dt = Math.min(0.06, (ms - last) / 1000); last = ms; clock += dt * 1.5
  now = now.map((v, i) => v + (props.tint[i] - v) * 0.13); mx += (tx - mx) * 0.12; my += (ty - my) * 0.12
  draw()
}
function run() { cancelAnimationFrame(raf); if (!gl) return; if (calm) { now = [...props.tint]; draw() } else if (props.on && !document.hidden) raf = requestAnimationFrame(frame) }
function move(e) { const r = cv.value.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * props.w; ty = (1 - (e.clientY - r.top) / r.height) * props.h }
const off = () => { cancelAnimationFrame(raf); gl = null; if (cv.value) cv.value.style.display = 'none' } // the plain colour behind shows instead

onMounted(() => {
  gl = cv.value.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
  if (!gl) return off()
  const prog = gl.createProgram()
  for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }'], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s) }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return off()
  gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
  u = Object.fromEntries(['size', 'mouse', 'tint', 't', 'dim'].map(n => [n, gl.getUniformLocation(prog, n)])); gl.uniform2f(u.size, props.w, props.h); gl.uniform1f(u.dim, props.dim)
  cv.value.addEventListener('webglcontextlost', off); cv.value.parentElement.addEventListener('pointermove', move); document.addEventListener('visibilitychange', run)
  draw(); run()
})
watch(() => [props.on, props.tint], run)
onUnmounted(() => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', run) })
</script>

<style scoped>canvas { position: absolute; inset: 0; width: 100%; height: 100%; }</style>
