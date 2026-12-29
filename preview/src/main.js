import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import 'wave-ui-kit'

createApp(App).use(router).mount('#app')
