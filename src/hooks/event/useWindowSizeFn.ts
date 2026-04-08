/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/hooks/event/useWindowSizeFn.ts
 * @Date: 2021-09-03 18:22:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 16:46:27
 * @Description:
 */
import { tryOnMounted, tryOnUnmounted } from '@vueuse/core'
import { useDebounce } from '/@/hooks/core/useDebounce'

interface WindowSizeOptions {
  once?: boolean
  immediate?: boolean
  listenerOptions?: AddEventListenerOptions | boolean
}

export function useWindowSizeFn<T>(fn: Fn<T>, wait = 150, options?: WindowSizeOptions) {
  let handler = () => {
    fn()
  }
  const [handleSize, cancel] = useDebounce(handler, wait, options)
  handler = handleSize

  const start = () => {
    if (options && options.immediate) {
      handler()
    }
    window.addEventListener('resize', handler)
  }

  const stop = () => {
    window.removeEventListener('resize', handler)
    cancel()
  }

  tryOnMounted(() => {
    start()
  })

  tryOnUnmounted(() => {
    stop()
  })
  return [start, stop]
}
