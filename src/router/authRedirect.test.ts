import { describe, expect, it, vi } from 'vitest'
import { authRedirect } from './authRedirect'

const loggedIn = () => vi.fn().mockResolvedValue(true)
const loggedOut = () => vi.fn().mockResolvedValue(false)

describe('authRedirect', () => {
    it.each(['edit', 'editArtical'])('未登入進後台頁 %s 時，轉到登入頁', async (name) => {
        expect(await authRedirect(name, loggedOut())).toEqual({ name: 'logIn' })
    })

    it.each(['edit', 'editArtical'])('已登入進後台頁 %s 時，直接放行', async (name) => {
        expect(await authRedirect(name, loggedIn())).toBe(true)
    })

    it('已登入又進登入頁時，轉到文章列表', async () => {
        expect(await authRedirect('logIn', loggedIn())).toEqual({ name: 'edit' })
    })

    it('未登入進登入頁時，直接放行', async () => {
        expect(await authRedirect('logIn', loggedOut())).toBe(true)
    })

    it.each(['home', 'article', 'NotFound', '不存在的名稱', '', undefined, null])('前台頁（%s）直接放行，而且不查登入狀態，才不會載入 Firebase', async (name) => {
        const isLoggedIn = loggedOut()
        expect(await authRedirect(name, isLoggedIn)).toBe(true)
        expect(isLoggedIn).not.toHaveBeenCalled()
    })

    it('查登入狀態失敗時往外拋錯，不會放行後台頁', async () => {
        const isLoggedIn = vi.fn().mockRejectedValue(new Error('載入失敗'))
        await expect(authRedirect('edit', isLoggedIn)).rejects.toThrow('載入失敗')
    })
})
