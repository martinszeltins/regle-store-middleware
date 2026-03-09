export default defineNuxtRouteMiddleware(() => {
    const { r$ } = storeToRefs(useAppStore())
})
