<script setup>
import { ref, onMounted } from 'vue'

const isDark = ref(false)

onMounted(() => {
  const set = document.documentElement.getAttribute('data-theme')
  isDark.value = set ? set === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
})

function toggle() {
  isDark.value = !isDark.value
  const theme = isDark.value ? 'dark' : 'light'
  document.documentElement.setAttribute('data-theme', theme)
  try {
    localStorage.setItem('theme', theme)
  } catch (e) {
    /* storage blocked; the choice lasts for this visit only */
  }
}
</script>

<template>
  <button type="button" class="theme-toggle" :aria-pressed="isDark ? 'true' : 'false'" @click="toggle">
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="20" height="20">
      <path
        fill="currentColor"
        d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z"
      />
    </svg>
    <span>Dark mode</span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0.4rem 0.8rem;
  font: inherit;
  font-size: 0.95rem;
  color: var(--color-text);
  background: transparent;
  border: 1px solid var(--color-control-border);
  border-radius: 999px;
  cursor: pointer;
}

.theme-toggle[aria-pressed='true'] {
  background: var(--color-surface);
}
</style>
