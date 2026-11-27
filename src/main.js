import { ViteSSG } from 'vite-ssg'
import '@fontsource/lato/400.css'
import '@fontsource/lato/700.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import './styles/base.css'
import App from './App.vue'
import { routes } from './routes.js'

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash }
      return { top: 0 }
    },
  },
  ({ router, isClient }) => {
    if (!isClient) return
    // After client-side navigation, move keyboard and screen reader focus to
    // the new page's main content instead of leaving it on the clicked link.
    router.afterEach((to, from) => {
      if (to.path === from.path || from.matched.length === 0) return
      requestAnimationFrame(() => {
        if (to.hash) return
        const main = document.getElementById('main')
        if (main) main.focus({ preventScroll: true })
      })
    })
  },
)
