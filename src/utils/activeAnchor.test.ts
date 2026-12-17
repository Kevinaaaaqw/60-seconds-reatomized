import { describe, it, expect } from 'vitest'
import { getActiveAnchorId, AnchorPosition } from './activeAnchor'

describe('getActiveAnchorId', () => {
  const positions: AnchorPosition[] = [
    { id: 'anchor1', top: -500 },
    { id: 'anchor2', top: -20 },
    { id: 'anchor3', top: 300 },
  ]

  it('多個標題已捲過 offset 線時，回傳最靠近該線的那一個', () => {
    expect(getActiveAnchorId(positions, 80)).toBe('anchor2')
  })

  it('標題剛好落在 offset 線上（點目錄跳轉後的位置）時，算作目前段落', () => {
    expect(getActiveAnchorId([{ id: 'anchor1', top: 80 }], 80)).toBe('anchor1')
  })

  it('還沒捲到第一個標題時回傳 null', () => {
    expect(getActiveAnchorId([{ id: 'anchor1', top: 200 }], 80)).toBeNull()
  })

  it('輸入順序打亂時，仍依位置而非陣列順序判斷', () => {
    const shuffled = [positions[2], positions[1], positions[0]]
    expect(getActiveAnchorId(shuffled, 80)).toBe('anchor2')
  })

  it('positions 為空陣列時回傳 null', () => {
    expect(getActiveAnchorId([], 80)).toBeNull()
  })

  it('positions 為 null 或 undefined 時回傳 null', () => {
    expect(getActiveAnchorId(null, 80)).toBeNull()
    expect(getActiveAnchorId(undefined, 80)).toBeNull()
  })

  it('top 為 NaN（找不到對應元素）的項目會被略過', () => {
    expect(getActiveAnchorId([{ id: 'missing', top: NaN }, { id: 'anchor2', top: 0 }], 80)).toBe('anchor2')
  })

  it('陣列內含 null 項目時略過該項，不會丟錯', () => {
    const withNull = [null, { id: 'anchor1', top: 10 }] as unknown as AnchorPosition[]
    expect(getActiveAnchorId(withNull, 80)).toBe('anchor1')
  })

  it('offset 不是有限數字時回傳 null', () => {
    expect(getActiveAnchorId(positions, NaN)).toBeNull()
    expect(getActiveAnchorId(positions, Infinity)).toBeNull()
  })
})
