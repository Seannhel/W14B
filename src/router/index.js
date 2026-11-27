import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../views/LoginPage.vue'
import GamePage from '../views/GamePage.vue'

// Register the two pages
const routes = [
  { path: '/', component: LoginPage },
  { path: '/game', component: GamePage }
]

// Create the router
export default createRouter({
  history: createWebHistory(),
  routes
})