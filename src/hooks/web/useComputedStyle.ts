/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/hooks/web/useComputedStyle.ts
 * @Date: 2021-11-17 20:50:20
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-03-23 11:04:19
 * @Description:
 */
import { useViewWidth } from './useViewWidth'

const viewWidth = useViewWidth()

const cellWidth = viewWidth / 100

export function useComputedStyle(w: number, h: number) {
  const width = cellWidth * w
  const height = width * h
  return { width: `${width}px`, height: `${height}px` }
}

export function useAdaptPx(n: number) {
  return `${(n * viewWidth) / 400}px`
}

export function useAdaptSpacing(t: number, r: number, b: number, l: number) {
  return `${(t * viewWidth) / 400}px ${(r * viewWidth) / 400}px ${(b * viewWidth) / 400}px ${
    (l * viewWidth) / 400
  }px`
}

export function useComputedPaddingStyle(w: number, h: number) {
  const width = cellWidth * w
  const height = width * h
  return { paddingTop: `${height}px` }
}
