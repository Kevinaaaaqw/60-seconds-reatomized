import { TimeoutError } from './withTimeout'

export type LoadState = 'loading' | 'ready' | 'missing' | 'failed'

export const submitLabel = (loadState: LoadState, saving: boolean): string => {
    if (loadState === 'loading') return '載入中…'
    return saving ? '儲存中…' : '送出'
}

export const listEmptyText = (loadState: LoadState): string => {
    if (loadState === 'loading') return '讀取中…'
    if (loadState === 'failed') return '讀取失敗，請重新整理'
    return '查無資料'
}

// 逾時只代表還沒收到回應，Firebase 恢復連線後仍可能寫入，所以不能說成「儲存失敗」
export const saveErrorText = (error: unknown): string => {
    if (error instanceof TimeoutError) return '還沒收到儲存結果，之後仍可能存入，請到列表確認更新時間'
    return '儲存失敗：' + error
}
