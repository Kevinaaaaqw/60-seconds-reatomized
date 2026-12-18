type Draft = { content: string | null | undefined, name: string | null | undefined }

// saved 為 null 代表文章還沒載入完，此時沒有可比對的內容
export const hasUnsavedChanges = (saved: Draft | null | undefined, current: Draft): boolean => {
    if (!saved) return false
    return (saved.content ?? '') !== (current.content ?? '') || (saved.name ?? '') !== (current.name ?? '')
}
