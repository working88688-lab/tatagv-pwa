/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/hooks/core/onMountedOrActivated.ts
 * @Date: 2021-09-03 18:22:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 12:39:14
 * @Description:
 */
import { nextTick, onMounted, onActivated } from 'vue'

export function onMountedOrActivated(hook: Fn) {
  let mounted: boolean

  onMounted(() => {
    hook()
    nextTick(() => {
      mounted = true
    })
  })

  onActivated(() => {
    if (mounted) {
      hook()
    }
  })
}
