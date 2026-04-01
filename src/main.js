import { createApp } from 'vue'
import vuetify from './vuetify.js'
import App from './App.vue'
import './style.css'

const app = createApp(App)
app.use(vuetify)
app.mount('#app')