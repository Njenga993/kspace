<template>
  <a class="skip" href="#projects">Skip to my projects</a>
  <Nav @open="projects.open($event)" />
  <main id="top">
    <Hero @open="projects.open($event)" />
    <About />
    <Skills />
    <Experience />
    <Projects ref="projects" />
    <Contact />
  </main>
  <Footer />
</template>

<script setup>
import { ref } from 'vue'
import Nav from './Nav.vue'
import Hero from './Hero.vue'
import About from './About.vue'
import Skills from './Skills.vue'
import Experience from './Experience.vue'
import Projects from './Projects.vue'
import Contact from './Contact.vue'
import Footer from './Footer.vue'
const projects = ref(null)
</script>
