<script setup>
import { useHead } from '@unhead/vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { personSchema, practiceSchema, websiteSchema } from './schema.js'

useHead({
  htmlAttrs: { lang: 'en' },
  script: [personSchema, practiceSchema, websiteSchema].map((data, i) => ({
    key: `ld-site-${i}`,
    type: 'application/ld+json',
    innerHTML: JSON.stringify(data),
  })),
})
</script>

<template>
  <a class="skip-link" href="#main">Skip to main content</a>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <RouterView />
  </main>
  <SiteFooter />
</template>

<style>
.skip-link {
  position: absolute;
  left: 1rem;
  top: -100px;
  z-index: 100;
  background: var(--color-primary);
  color: var(--color-on-primary);
  padding: 0.75rem 1rem;
  border-radius: 6px;
  font-weight: 700;
}

.skip-link:focus {
  top: 1rem;
}

main:focus {
  outline: none;
}
</style>
