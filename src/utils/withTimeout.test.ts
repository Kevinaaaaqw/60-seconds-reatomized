import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TimeoutError, withTimeout } from './withTimeout'

describe('withTimeout', () => {
    beforeEach(() => vi.useFakeTimers())
    afterEach(() => vi.useRealTimers())

    it('在時限內完成時回傳原本的結果', async () => {
        await expect(withTimeout(Promise.resolve('ok'), 1000)).resolves.toBe('ok')
    })

    it('超過時限仍未完成時以 TimeoutError 失敗，並帶有時限毫秒數', async () => {
        const result = withTimeout(new Promise(() => { }), 1000)
        vi.advanceTimersByTime(1000)
        await expect(result).rejects.toBeInstanceOf(TimeoutError)
        await expect(result).rejects.toMatchObject({ ms: 1000 })
    })

    it('時限前一刻仍在等待，不會提早失敗', async () => {
        let settled = false
        withTimeout(new Promise(() => { }), 1000).catch(() => { settled = true })
        vi.advanceTimersByTime(999)
        await Promise.resolve()
        expect(settled).toBe(false)
    })

    it('原本的 promise 失敗時傳出原本的錯誤，而不是 TimeoutError', async () => {
        const err = new Error('permission denied')
        await expect(withTimeout(Promise.reject(err), 1000)).rejects.toBe(err)
    })

    it('完成後清掉計時器，不留下待執行的 timer', async () => {
        await withTimeout(Promise.resolve(1), 1000)
        expect(vi.getTimerCount()).toBe(0)
    })

    it.each([0, -1, NaN, Infinity, undefined as unknown as number, null as unknown as number])(
        '時限為 %s（不合法）時直接以 RangeError 失敗',
        async (ms) => {
            await expect(withTimeout(Promise.resolve(1), ms)).rejects.toBeInstanceOf(RangeError)
        },
    )
})
