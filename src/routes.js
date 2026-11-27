export const routes = [
  { path: '/', name: 'home', component: () => import('./pages/HomePage.vue') },
  { path: '/about', name: 'about', component: () => import('./pages/AboutPage.vue') },
  { path: '/focus-areas', name: 'focus-areas', component: () => import('./pages/FocusAreasPage.vue') },
  {
    path: '/infertility-perinatal-therapy',
    name: 'infertility',
    component: () => import('./pages/InfertilityPage.vue'),
  },
  { path: '/services-fees', name: 'services', component: () => import('./pages/ServicesPage.vue') },
  {
    path: '/therapist-new-york-city',
    name: 'new-york',
    component: () => import('./pages/NewYorkPage.vue'),
  },
  {
    path: '/therapist-whitefish-flathead-valley',
    name: 'flathead',
    component: () => import('./pages/FlatheadPage.vue'),
  },
  { path: '/contact', name: 'contact', component: () => import('./pages/ContactPage.vue') },
  { path: '/404', name: 'not-found-page', component: () => import('./pages/NotFoundPage.vue') },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('./pages/NotFoundPage.vue') },
]
