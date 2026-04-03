import { createApp } from 'vue'
import vuetify from './vuetify.js'
import router from './router.js'
import store from './store/index.js'
import App from './App.vue'
import './style.css'

const app = createApp(App)
app.use(vuetify)
app.use(router)
app.use(store)
app.mount('#app')