import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
    state: () => ({
        modalLoading: false,
        showSplash: false
    }),
    actions: {
        setLoading(status) {
            this.modalLoading = status
        },
        setSplash(status) {
            this.showSplash = status
        }
    }
})