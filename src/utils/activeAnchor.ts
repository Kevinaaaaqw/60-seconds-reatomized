export type AnchorPosition = { id: string, top: number }

// 回傳「已捲過 offset 線」的標題中最靠下的一個；都還沒捲到時回傳 null
export const getActiveAnchorId = (
  positions: AnchorPosition[] | null | undefined,
  offset: number,
): string | null => {
  if (!positions?.length || !Number.isFinite(offset)) return null
  let activeId: string | null = null
  let closestTop = -Infinity
  for (const p of positions) {
    if (!p || !Number.isFinite(p.top)) continue
    if (p.top <= offset && p.top > closestTop) {
      closestTop = p.top
      activeId = p.id
    }
  }
  return activeId
}
