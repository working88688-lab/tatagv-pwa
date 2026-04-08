/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/hooks/event/useElResize.ts
 * @Date: 2021-09-03 18:22:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 16:44:14
 * @Description:
 */
import { useDebounce } from '/@/hooks/core/useDebounce'
import { addResizeListener, removeResizeListener } from '/@/utils/event'

interface WindowSizeOptions {
  once?: boolean
  immediate?: boolean
}

export function useElResize<T>(
  el: Element | typeof window,
  fn: Fn<T>,
  wait = 100,
  options?: WindowSizeOptions
) {
  let handler = () => {
    fn()
  }
  const [handleSize, cancel] = useDebounce(handler, wait, options)
  handler = wait ? handleSize : handler

  function start() {
    addResizeListener(el, handler)
  }
  function stop() {
    removeResizeListener(el, handler)
    cancel()
  }

  return [start, stop]
}
