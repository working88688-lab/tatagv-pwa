/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/hooks/event/useEventListener.ts
 * @Date: 2021-09-03 18:22:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 16:45:49
 * @Description:
 */
import type { Ref } from 'vue'

import { ref, watch, unref } from 'vue'
import { useDebounce } from '/@/hooks/core/useDebounce'
import { useThrottle } from '/@/hooks/core/useThrottle'

export type RemoveEventFn = () => void

export interface UseEventParams {
  el?: Element | Ref<Element | undefined> | Window | any
  name: string
  listener: EventListener
  options?: boolean | AddEventListenerOptions
  autoRemove?: boolean
  isDebounce?: boolean
  wait?: number
}
export function useEventListener({
  el = window,
  name,
  listener,
  options,
  autoRemove = true,
  isDebounce = true,
  wait = 80,
}: UseEventParams): { removeEvent: RemoveEventFn } {
  /* eslint-disable-next-line */
  let remove: RemoveEventFn = () => {}
  const isAddRef = ref(false)

  if (el) {
    const element: Ref<Element> = ref(el as Element)

    const [handler] = isDebounce ? useDebounce(listener, wait) : useThrottle(listener, wait)
    const realHandler = wait ? handler : listener
    const removeEventListener = (e: Element) => {
      isAddRef.value = true
      e.removeEventListener(name, realHandler, options)
    }
    const addEventListener = (e: Element) => e.addEventListener(name, realHandler, options)

    const removeWatch = watch(
      element,
      (v, _ov, cleanUp) => {
        if (v) {
          !unref(isAddRef) && addEventListener(v)
          cleanUp(() => {
            autoRemove && removeEventListener(v)
          })
        }
      },
      { immediate: true }
    )

    remove = () => {
      removeEventListener(element.value)
      removeWatch()
    }
  }
  return { removeEvent: remove }
}
