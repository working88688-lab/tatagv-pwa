/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/hooks/core/useExpose.ts
 * @Date: 2021-09-03 18:22:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 12:42:52
 * @Description:
 */
import { getCurrentInstance } from 'vue'

// expose public api
export function useExpose<T>(apis: T) {
  const instance = getCurrentInstance()
  if (instance) {
    Object.assign(instance.proxy, apis)
  }
}
