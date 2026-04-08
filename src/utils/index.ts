/*
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/utils/index.ts
 * @Date: 2021-09-04 16:20:43
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-24 20:54:37
 * @Description:
 */
import type { RouteLocationNormalized, RouteRecordNormalized } from 'vue-router'
import { unref } from 'vue'
import { isArray, isNumber, isObject, isPath, isString } from '/@/utils/is'

export const noop = () => {}

/**
 * @description:  Set ui mount node
 */
export function getPopupContainer(node?: HTMLElement): HTMLElement {
  return (node?.parentNode as HTMLElement) ?? document.body
}

/**
 * Add the object as a parameter to the URL
 * @param baseUrl url
 * @param obj
 * @returns {string}
 * eg:
 *  let obj = {a: '3', b: '4'}
 *  setObjToUrlParams('www.baidu.com', obj)
 *  ==>www.baidu.com?a=3&b=4
 */
export function setObjToUrlParams(baseUrl: string, obj: any): string {
  let parameters = ''
  for (const key in obj) {
    parameters += key + '=' + encodeURIComponent(obj[key]) + '&'
  }
  parameters = parameters.replace(/&$/, '')
  return /\?$/.test(baseUrl) ? baseUrl + parameters : baseUrl.replace(/\/?$/, '?') + parameters
}

export function deepMerge<T = any>(src: any = {}, target: any = {}): T {
  let key: string
  for (key in target) {
    src[key] = isObject(src[key]) ? deepMerge(src[key], target[key]) : (src[key] = target[key])
  }
  return src
}

export function openWindow(
  url: string,
  opt?: { target?: TargetContext | string; noopener?: boolean; noreferrer?: boolean }
) {
  const { target = '__blank', noopener = true, noreferrer = true } = opt || {}
  const feature: string[] = []

  noopener && feature.push('noopener=yes')
  noreferrer && feature.push('noreferrer=yes')

  window.open(url, target, feature.join(','))
}

// dynamic use hook props
export function getDynamicProps<T, U>(props: T): Partial<U> {
  const ret: Recordable = {}
  // @ts-ignore
  Object.keys(props).map((key) => {
    // @ts-ignore
    ret[key] = unref((props as Recordable)[key])
  })

  return ret as Partial<U>
}

export function getRawRoute(route: RouteLocationNormalized): RouteLocationNormalized {
  if (!route) return route
  const { matched, ...opt } = route
  return {
    ...opt,
    matched: (matched
      ? matched.map(({ meta, name, path }) => ({
          meta,
          name,
          path,
        }))
      : undefined) as RouteRecordNormalized[],
  }
}

const keys_ = [
  'backImg',
  'coverImg',
  'logo',
  'verticalCoverImg',
  'userLogo',
  'selfImg',
  'headImg',
  'background',
  'stationImg',
  'anchorLogo',
  'coverPicture',
  'verticalImg',
  'backgroundImg',
  'publicityList',
  'collectionCoverImg',
  'newFans',
  'studioLogo',
  'imgUrl',
  'bgImg',
  'altPicture',
]

export function splicingDomainByArray<T>(domain: string, data: T[], keys = keys_): T[] {
  if (data && isArray(data)) {
    return data.map((item) => splicingDomainByObject(domain, item, keys))
  }
  return data
}

export function splicingDomainByObject<T>(domain: string, data: T, keys = keys_): T {
  // @ts-ignore
  const dataKeys = Object.keys(data)
  if (dataKeys.length) {
    dataKeys.forEach((key) => {
      // @ts-ignore
      const value = data[key]
      if (!value || !Number.isNaN(Number(value))) return
      if (isString(value) && (value.startsWith('cm://cm/') || value.startsWith('http'))) return

      if (keys.includes(key)) {
        // 如果是字符串
        if (isPath(value)) {
          // @ts-ignore
          data[key] = `${domain}${value}`
          return
        }

        // 如果不是字符串,必定是字符串数组(传keys 的时候,必定只能传这两种类型的value的key)
        // @ts-ignore
        data[key] = value.map((path) => `${domain}${path}`)
        return
      }

      // 如果是个对象
      if (isObject(value)) {
        // @ts-ignore
        data[key] = splicingDomainByObject(domain, value, keys)
        return
      }

      // 如果是对象数组
      if (isArray(value) && isObject(value[0])) {
        // @ts-ignore
        data[key] = splicingDomainByArray(domain, value, keys)
      }
    })
    return data
  }

  return data
}

export const getTime = (time: number): string => {
  if (time < 3600) {
    const m = Math.floor(time / 60)
    const mm = m < 10 ? `0${m}` : `${m}`
    const s = time % 60
    const ss = s < 10 ? `0${s}` : `${s}`
    return `${mm}: ${ss}`
  }
  const h = Math.floor(time / 3600)
  return `${h}: ${getTime(time % 3600)}`
}

export const getFileMD5Path = (origin: string) => {
  if (!origin) return ''
  const strList = origin.split('/')
  const lastStr = strList[strList.length - 1]
  return `sr${lastStr.split('.')[0]}`
}
