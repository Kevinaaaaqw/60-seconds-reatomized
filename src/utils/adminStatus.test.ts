import { describe, expect, it } from 'vitest'
import { listEmptyText, saveErrorText, submitLabel, type LoadState } from './adminStatus'
import { TimeoutError } from './withTimeout'

describe('submitLabel', () => {
    it('文章載入中時顯示「載入中…」', () => {
        expect(submitLabel('loading', false)).toBe('載入中…')
    })
    it('載入完成且正在儲存時顯示「儲存中…」', () => {
        expect(submitLabel('ready', true)).toBe('儲存中…')
    })
    it.each<LoadState>(['ready', 'missing', 'failed'])('狀態為 %s 且沒有在儲存時顯示「送出」', (state) => {
        expect(submitLabel(state, false)).toBe('送出')
    })
})

describe('listEmptyText', () => {
    it('讀取中、讀取失敗、沒有資料各自顯示不同文字', () => {
        expect(listEmptyText('loading')).toBe('讀取中…')
        expect(listEmptyText('failed')).toBe('讀取失敗，請重新整理')
        expect(listEmptyText('ready')).toBe('查無資料')
    })
    it('收到預期外的狀態時顯示「查無資料」', () => {
        expect(listEmptyText(undefined as unknown as LoadState)).toBe('查無資料')
    })
})

describe('saveErrorText', () => {
    it('逾時時說明之後仍可能存入，不說成儲存失敗', () => {
        const text = saveErrorText(new TimeoutError(10000))
        expect(text).toContain('之後仍可能存入')
        expect(text).not.toContain('儲存失敗')
    })
    it('其他錯誤顯示儲存失敗與原因', () => {
        expect(saveErrorText(new Error('denied'))).toBe('儲存失敗：Error: denied')
    })
    it.each([null, undefined])('錯誤為 %s 時仍顯示儲存失敗', (error) => {
        expect(saveErrorText(error)).toContain('儲存失敗')
    })
})
