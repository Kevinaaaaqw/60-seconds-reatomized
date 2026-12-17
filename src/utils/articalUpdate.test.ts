import { describe, expect, it } from 'vitest'
import { buildArticalUpdate } from './articalUpdate'

const T = '2026/12/17 下午3:30:00'

describe('buildArticalUpdate', () => {
    it('有內容與名稱時三個欄位都寫入', () => {
        expect(buildArticalUpdate('<p>hi</p>', '全成就攻略', T))
            .toEqual({ update_time: T, content: '<p>hi</p>', name: '全成就攻略' })
    })

    it('名稱前後空白會被去掉', () => {
        expect(buildArticalUpdate('x', '  物品介紹 ', T).name).toBe('物品介紹')
    })

    it('名稱為空字串或只有空白時不寫入 name', () => {
        expect(buildArticalUpdate('x', '', T)).not.toHaveProperty('name')
        expect(buildArticalUpdate('x', '   ', T)).not.toHaveProperty('name')
    })

    it('名稱為 null 或 undefined 時不寫入 name', () => {
        expect(buildArticalUpdate('x', null, T)).not.toHaveProperty('name')
        expect(buildArticalUpdate('x', undefined, T)).not.toHaveProperty('name')
    })

    it('內容為 null 或 undefined 時寫入空字串', () => {
        expect(buildArticalUpdate(null, 'a', T).content).toBe('')
        expect(buildArticalUpdate(undefined, 'a', T).content).toBe('')
    })

    it('非字串的名稱與內容（預期外輸入）視為空值', () => {
        const payload = buildArticalUpdate(123 as unknown as string, {} as unknown as string, T)
        expect(payload).toEqual({ update_time: T, content: '' })
    })
})
