/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/hooks/web/useViewWidth.ts
 * @Date: 2021-11-11 12:38:10
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-11-17 20:50:08
 * @Description:
 */
import { useMobileCheck } from './useMobileCheck'

export function useViewWidth() {
  const isMobile = useMobileCheck()
  return isMobile ? window.screen.width : 400
}
