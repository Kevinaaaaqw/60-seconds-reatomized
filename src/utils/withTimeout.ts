export class TimeoutError extends Error {
    constructor(public readonly ms: number) {
        super(`Timed out after ${ms}ms`)
        this.name = 'TimeoutError'
    }
}

// Firebase RTDB 的 get() 在資料庫連不上時可能一直不 resolve 也不 reject，畫面會卡在讀取中，所以要自己設上限
export const withTimeout = <T>(promise: Promise<T>, ms: number): Promise<T> => {
    if (!Number.isFinite(ms) || ms <= 0) return Promise.reject(new RangeError(`Invalid timeout: ${ms}`))
    let timer: ReturnType<typeof setTimeout> | undefined
    const timeout = new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new TimeoutError(ms)), ms)
    })
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}
