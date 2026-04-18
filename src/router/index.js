import { createRouter, createWebHistory } from 'vue-router'
import MainPages from '../pages/MainPages.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: MainPages
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router