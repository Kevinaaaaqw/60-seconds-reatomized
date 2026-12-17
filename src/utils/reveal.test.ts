import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { REVEAL_PENDING_CLASS, vReveal } from './reveal'

type Callback = (entries: unknown) => void

let lastCallback: Callback | undefined
const observe = vi.fn()
const disconnect = vi.fn()

class FakeObserver {
    constructor(cb: Callback) { lastCallback = cb }
    observe = observe
    disconnect = disconnect
}

const makeEl = () => {
    const classes = new Set<string>()
    return {
        classList: {
            add: (c: string) => classes.add(c),
            remove: (c: string) => classes.delete(c),
            contains: (c: string) => classes.has(c),
        },
    } as unknown as HTMLElement
}

const mount = (el: HTMLElement) => vReveal.mounted!(el, {} as never, {} as never, null)
const unmount = (el: HTMLElement) => vReveal.unmounted!(el, {} as never, {} as never, null)

const stubEnv = (reducedMotion: boolean, withObserver = true) => {
    vi.stubGlobal('window', {
        matchMedia: () => ({ matches: reducedMotion }),
        IntersectionObserver: withObserver ? FakeObserver : undefined,
    })
    vi.stubGlobal('IntersectionObserver', withObserver ? FakeObserver : undefined)
}

describe('vReveal', () => {
    beforeEach(() => { lastCallback = undefined; observe.mockClear(); disconnect.mockClear() })
    afterEach(() => vi.unstubAllGlobals())

    it('掛載時加上隱藏 class 並開始觀察元素', () => {
        stubEnv(false)
        const el = makeEl()
        mount(el)
        expect(el.classList.contains(REVEAL_PENDING_CLASS)).toBe(true)
        expect(observe).toHaveBeenCalledWith(el)
    })

    it('元素進入畫面後移除隱藏 class 並停止觀察', () => {
        stubEnv(false)
        const el = makeEl()
        mount(el)
        lastCallback!([{ isIntersecting: true }])
        expect(el.classList.contains(REVEAL_PENDING_CLASS)).toBe(false)
        expect(disconnect).toHaveBeenCalledTimes(1)
    })

    it('尚未進入畫面時維持隱藏', () => {
        stubEnv(false)
        const el = makeEl()
        mount(el)
        lastCallback!([{ isIntersecting: false }])
        expect(el.classList.contains(REVEAL_PENDING_CLASS)).toBe(true)
        expect(disconnect).not.toHaveBeenCalled()
    })

    it('entries 為空陣列、null、undefined 或含 null 項目時不出錯且維持隱藏', () => {
        stubEnv(false)
        const el = makeEl()
        mount(el)
        for (const entries of [[], null, undefined, [null]]) lastCallback!(entries)
        expect(el.classList.contains(REVEAL_PENDING_CLASS)).toBe(true)
    })

    it('使用者要求減少動態時不隱藏也不觀察', () => {
        stubEnv(true)
        const el = makeEl()
        mount(el)
        expect(el.classList.contains(REVEAL_PENDING_CLASS)).toBe(false)
        expect(observe).not.toHaveBeenCalled()
    })

    it('瀏覽器沒有 IntersectionObserver 時內容直接可見', () => {
        stubEnv(false, false)
        const el = makeEl()
        mount(el)
        expect(el.classList.contains(REVEAL_PENDING_CLASS)).toBe(false)
    })

    it('卸載時中止觀察；從未掛上 observer 的元素卸載也不出錯', () => {
        stubEnv(false)
        const el = makeEl()
        mount(el)
        unmount(el)
        expect(disconnect).toHaveBeenCalledTimes(1)
        expect(() => unmount(makeEl())).not.toThrow()
    })
})
