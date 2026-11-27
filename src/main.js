import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import VueCookies from 'vue-cookies'

// Register router and cookies
createApp(App)
  .use(router)
  .use(VueCookies)
  .mount('#app')