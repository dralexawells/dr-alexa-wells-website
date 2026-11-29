<script setup>
import { site } from '../site.js'
defineProps({
  heading: { type: String, default: 'Start with a phone call' },
})
</script>

<template>
  <section class="section surface" aria-labelledby="cta-heading">
    <div class="container narrow">
      <h2 id="cta-heading">{{ heading }}</h2>
      <p>
        Text or email me and we'll set up a brief consult. You can ask whatever you want to know, and
        I'll tell you honestly whether I think I'm the right person for this.
      </p>
      <div class="actions">
        <a class="btn" :href="`sms:${site.phone}`">Text {{ site.phoneDisplay }}</a>
        <a class="btn btn-outline" :href="`mailto:${site.email}`">Email me</a>
      </div>
    </div>
  </section>
</template>
