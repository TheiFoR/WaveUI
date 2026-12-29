import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to) {
    if (to.hash)
      return { el: to.hash }
  },
  routes: [
    {
      path: '/',
      redirect: '/ui-pack',
    },
    {
      path: '/ui-pack',
      component: () => import('./pages/UiPackPage.vue'),
      meta: { title: 'Wave UI Kit' },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/ui-pack',
    },
  ],
})

router.afterEach((to) => {
  document.title = String(to.meta.title || 'Wave UI Kit')
  document.documentElement.lang = 'en'
})
