import { createApp } from 'vue'
import { createRouter, createWebHistory, RouterView } from 'vue-router'
import CompletedTasksView from './CompletedTasksView.vue'
import App from './App.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: App },
    { path: '/terminees', component: CompletedTasksView },
  ],
})

createApp(RouterView).use(router).mount('#app')
