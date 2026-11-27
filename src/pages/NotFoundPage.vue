<script setup>
import { usePage } from '../usePage.js'

usePage({
  title: 'Page not found',
  description: 'This page does not exist.',
  path: '/404',
  noindex: true,
})
</script>

<template>
  <section class="section">
    <div class="container narrow">
      <h1>That page isn't here</h1>
      <p>It may have moved when the site was rebuilt.</p>
      <ul>
        <li><RouterLink to="/">Home</RouterLink></li>
        <li><RouterLink to="/focus-areas">Focus areas</RouterLink></li>
        <li><RouterLink to="/services-fees">Services and fees</RouterLink></li>
        <li><RouterLink to="/contact">Contact</RouterLink></li>
      </ul>
    </div>
  </section>
</template>
