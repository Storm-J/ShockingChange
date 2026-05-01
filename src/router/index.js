import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/efficiency'
  },
  // {
  //   path: '/efficiency',
  //   name: 'Efficiency',
  //   component: EfficiencyView
  // },
  // {
  //   path: '/quality',
  //   name: 'Quality',
  //   component: QualityView
  // }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router