export type ArticalUpdate = { update_time: string, content: string, name?: string }

// 名稱空白時不寫入，避免誤清空列表與文章頁用到的分類名稱
export const buildArticalUpdate = (
    content: string | null | undefined,
    name: string | null | undefined,
    updateTime: string,
): ArticalUpdate => {
    const payload: ArticalUpdate = { update_time: updateTime, content: typeof content === 'string' ? content : '' }
    const trimmedName = typeof name === 'string' ? name.trim() : ''
    if (trimmedName) payload.name = trimmedName
    return payload
}
