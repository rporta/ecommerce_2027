import { createRouter, createWebHistory } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import HomePage from '@/pages/homePage.vue'

function  delay (ms) {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

async function showSplash () {
    const appStore = useAppStore()

    // Activar Splash Screen
    appStore.setSplash(true)

    // Retardo para mostrar el Splash Modal
    await delay(1800)

    // Desactivar Splash Screen antes de redirigir
    appStore.setSplash(false)
}


const routes = [
    {
        path: '/',
        name: 'Root',
        beforeEnter: async (to, from) => {
            const appStore = useAppStore()

            // Activar Splash Screen
            await showSplash()

            return { name: 'HomePage' }
        }
    },
    {
        path: '/home',
        name: 'HomePage',
        component: HomePage
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router