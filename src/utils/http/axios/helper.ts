/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/utils/http/axios/helper.ts
 * @Date: 2021-09-04 17:15:04
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 20:41:06
 * @Description:
 */
import { isObject, isString } from '/@/utils/is'

export function createNow<T extends boolean>(
  join: boolean,
  restful: T
): T extends true ? string : object

export function createNow(join: boolean, restful = false): string | object {
  if (!join) {
    return restful ? '' : {}
  }
  const now = new Date().getTime()
  if (restful) {
    return `?_t=${now}`
  }
  return { _t: now }
}

const DATE_TIME_FORMAT = 'YYYY-MM-DD HH:mm'
/**
 * @description: Format request parameter time
 */
export function formatRequestDate(params: any) {
  for (const key in params) {
    if (params[key] && params[key]._isAMomentObject) {
      params[key] = params[key].format(DATE_TIME_FORMAT)
    }
    if (isString(key)) {
      const value = params[key]
      if (value) {
        try {
          params[key] = isString(value) ? value.trim() : value
        } catch (error) {
          // @ts-ignore
          throw new Error(error)
        }
      }
    }
    if (isObject(params[key])) {
      formatRequestDate(params[key])
    }
  }
}
