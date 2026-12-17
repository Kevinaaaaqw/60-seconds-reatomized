import type { ObjectDirective } from 'vue'

export const REVEAL_PENDING_CLASS = 'reveal-pending'

type RevealElement = HTMLElement & { _revealObserver?: IntersectionObserver }

const prefersReducedMotion = () =>
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 隱藏狀態只由 JS 加上：沒有 IntersectionObserver 或使用者要求減少動態時，內容維持直接可見
export const vReveal: ObjectDirective<RevealElement> = {
    mounted(el) {
        if (typeof window.IntersectionObserver !== 'function' || prefersReducedMotion()) return
        el.classList.add(REVEAL_PENDING_CLASS)
        const observer = new IntersectionObserver((entries) => {
            if (!entries?.some(e => e?.isIntersecting)) return
            el.classList.remove(REVEAL_PENDING_CLASS)
            observer.disconnect()
        }, { threshold: 0.2 })
        observer.observe(el)
        el._revealObserver = observer
    },
    unmounted(el) {
        el._revealObserver?.disconnect()
    },
}
