<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'

const links = [
  { to: '/about', label: 'About' },
  { to: '/focus-areas', label: 'Focus Areas' },
  { to: '/services-fees', label: 'Services + Fees' },
  { to: '/contact', label: 'Contact' },
]

const open = ref(false)
const route = useRoute()
watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)

function onKeydown(e) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    document.getElementById('menu-button')?.focus()
  }
}
</script>

<template>
  <header class="site-header" @keydown="onKeydown">
    <div class="container bar">
      <RouterLink to="/" class="brand">
        <span class="brand-name">Alexa Wells, PsyD</span>
        <span class="brand-sub">Licensed Psychologist · NY + MT</span>
      </RouterLink>

      <button
        id="menu-button"
        type="button"
        class="menu-button"
        aria-controls="primary-nav"
        :aria-expanded="open ? 'true' : 'false'"
        @click="open = !open"
      >
        Menu
      </button>

      <nav id="primary-nav" aria-label="Main" :class="{ open }">
        <ul>
          <li v-for="link in links" :key="link.to">
            <RouterLink :to="link.to">{{ link.label }}</RouterLink>
          </li>
        </ul>
        <ThemeToggle />
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  border-bottom: 1px solid var(--color-border);
  background: var(--color-background);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 0.9rem;
  padding-bottom: 0.9rem;
}

.brand {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: var(--color-text);
  line-height: 1.2;
}

.brand-name {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 1.7rem;
  font-weight: 600;
}

.brand-sub {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  letter-spacing: 0.04em;
}

.menu-button {
  display: none;
  min-height: 44px;
  padding: 0.4rem 1rem;
  font: inherit;
  font-weight: 700;
  color: var(--color-text);
  background: transparent;
  border: 1px solid var(--color-control-border);
  border-radius: 6px;
  cursor: pointer;
}

nav {
  display: flex;
  align-items: center;
  gap: 1rem;
}

nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
  max-width: none;
}

nav li {
  margin: 0;
}

nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-text);
  text-decoration: none;
  font-weight: 700;
  font-size: 1rem;
}

nav a:hover,
nav a[aria-current='page'] {
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-decoration-thickness: 3px;
  text-underline-offset: 0.4em;
}

@media (max-width: 52rem) {
  .menu-button {
    display: inline-block;
  }

  nav {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    padding-bottom: 0.5rem;
  }

  nav.open {
    display: flex;
  }

  nav ul {
    flex-direction: column;
  }
}
</style>
