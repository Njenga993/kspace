<template>
  <a class="skip" href="#tools">Skip to the list of projects</a>
  <header id="top" class="bar">
    <a href="#top" class="logo" @click.prevent="street.goTo(-1)">Kspace</a>
    <nav aria-label="Main"><a href="#top" @click.prevent="street.goTo(0)">Shops</a><a href="#route">Route</a><a href="#tools">Tools</a><a href="#order">Order</a></nav>
  </header>
  <main>
    <Street ref="street" :night="night" @enter="inside = $event" @toggle-time="night = !night" />
    <Route />
    <Tools @enter="inside = $event" />
    <Counter />
  </main>
  <Inside :index="inside" @close="inside = -1" @go="inside = $event" />
</template>

<script setup>
import { ref, watchEffect } from 'vue'
import Street from './Street.vue'
import Route from './Route.vue'
import Tools from './Tools.vue'
import Counter from './Counter.vue'
import Inside from './Inside.vue'

const street = ref(null)
const inside = ref(-1)
// The street opens at whatever time it is in Nairobi
const hour = +new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Africa/Nairobi' }).format(new Date())
const night = ref(hour < 6 || hour >= 19)
watchEffect(() => { document.documentElement.dataset.time = night.value ? 'night' : 'day' })
</script>
