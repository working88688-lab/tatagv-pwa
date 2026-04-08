/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/hooks/core/useRefs.ts
 * @Date: 2021-09-03 18:22:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 12:43:25
 * @Description:
 */
import { ref, onBeforeUpdate, Ref } from 'vue'

export function useRefs(): [Ref<HTMLElement[]>, (index: number) => (el: HTMLElement) => void] {
  const refs = ref<HTMLElement[]>([])

  onBeforeUpdate(() => {
    refs.value = []
  })

  const setRefs = (index: number) => (el: HTMLElement) => {
    refs.value[index] = el
  }

  return [refs, setRefs]
}
