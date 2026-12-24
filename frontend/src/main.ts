import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

createApp(App).mount('#app')

// A restored tab may still hold the previous role's actions and counts.
window.addEventListener('pageshow', event => {
  if (event.persisted) location.reload()
})
