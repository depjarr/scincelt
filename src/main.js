import { createApp } from 'vue'
import App from './App.vue'

import PrimeVue from 'primevue/config'
import 'primevue/resources/themes/lara-light-indigo/theme.css'
import 'primevue/resources/primevue.min.css'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'
import TabView from 'primevue/tabview'
import TabPanel from 'primevue/tabpanel'

import router from './router'

const app = createApp(App)
app.use(PrimeVue)
app.component('TabView', TabView)
app.component('TabPanel', TabPanel)
app.use(router)
app.mount('#app')