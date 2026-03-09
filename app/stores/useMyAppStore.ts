import { defineStore } from 'pinia'

export const useAppStore = defineStore('appStore', () => {
    const { r$ } = useRegle({
        name: '',
    }, {})

    const msg = ref('Hello World from pinia store!')

    return {
        r$,
        msg,
    }
})
