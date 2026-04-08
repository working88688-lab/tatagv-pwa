/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/hooks/web/useCheck.ts
 * @Date: 2021-09-24 11:56:56
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-24 16:31:25
 * @Description:
 */
import { computed } from 'vue'
import { isNumber } from '/@/utils/is'

export function useCheckParamsIsNumber(val: any) {
  const result = computed(() => isNumber(Number(val)))
  return result
}
