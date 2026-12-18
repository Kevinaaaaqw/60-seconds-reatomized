import { describe, expect, it } from 'vitest'
import { hasUnsavedChanges } from './unsavedChanges'

const saved = { content: '<p>hi</p>', name: '物品介紹' }

describe('hasUnsavedChanges', () => {
    it('內容與名稱都沒變時，沒有未儲存的修改', () => {
        expect(hasUnsavedChanges(saved, { ...saved })).toBe(false)
    })

    it('只改內容或只改名稱，都算有未儲存的修改', () => {
        expect(hasUnsavedChanges(saved, { ...saved, content: '<p>hi!</p>' })).toBe(true)
        expect(hasUnsavedChanges(saved, { ...saved, name: '物品' })).toBe(true)
    })

    it('把內容全部清空也算有修改', () => {
        expect(hasUnsavedChanges(saved, { content: '', name: '' })).toBe(true)
    })

    it.each([null, undefined])('文章還沒載入完（%s）時不算有修改', (notLoaded) => {
        expect(hasUnsavedChanges(notLoaded, { content: '<p><br></p>', name: '' })).toBe(false)
    })

    it.each([null, undefined])('編輯器清空時給的 %s 視為空字串', (empty) => {
        expect(hasUnsavedChanges({ content: '', name: '' }, { content: empty, name: empty })).toBe(false)
        expect(hasUnsavedChanges(saved, { content: empty, name: saved.name })).toBe(true)
    })
})
