import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import router from './router'
import { useAppStore } from '@/stores/appStore'

// Vuetify
import 'vuetify/styles'
import { createVuetify, useDisplay } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { es } from 'vuetify/locale' // Idiomas de Vuetify

// Styles & Tailwind
import './assets/main.scss'

// Importaciones para Iconify offline
import { Icon, addCollection } from '@iconify/vue'
import mdiIcons from '@iconify-json/mdi/icons.json'

// importaciones custom plugins
import mobile from './plugins/mobile'
import platform from './plugins/platform'

// Registramos toda la colección de MDI localmente para el componente <icon>
addCollection(mdiIcons)

// 1. Inicializamos la aplicación y Pinia primero para recuperar el estado persistido
const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(pinia)

const vuetify = createVuetify({
    components,
    directives,
    locale: {
        locale: 'es',
        fallback: 'es',
        messages: { es }
    }
})

// Registramos el router y vuetify
app.use(router)
app.use(vuetify)

// Registramos el componente global <icon>
app.component('icon', Icon)

// Registramos plugins custom de plataforma y móvil
app.use(mobile)
app.use(platform)

app.mount('#app')