/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/hooks/core/useDebounce.ts
 * @Date: 2021-09-03 18:22:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 12:49:37
 * @Description:
 */
export interface DebounceAndThrottleOptions {
  // 立即执行
  immediate?: boolean
  // 是否为debounce
  debounce?: boolean
  // 只执行一次
  once?: boolean
}
export type CancelFn = () => void

export type DebounceAndThrottleProcedure<T extends unknown[]> = (...args: T) => unknown

export type DebounceAndThrottleProcedureResult<T extends unknown[]> = [
  DebounceAndThrottleProcedure<T>,
  CancelFn
]

import {
  // throttle,
  useThrottle,
} from './useThrottle'

/**
 * @description: Applicable in components
 */
export function useDebounce<T extends unknown[]>(
  handle: DebounceAndThrottleProcedure<T>,
  wait: number,
  options: DebounceAndThrottleOptions = {}
): DebounceAndThrottleProcedureResult<T> {
  return useThrottle(
    handle,
    wait,
    Object.assign(options, {
      debounce: true,
    })
  )
}
