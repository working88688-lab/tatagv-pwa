/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/build/vite/proxy.ts
 * @Date: 2021-09-01 21:16:23
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-21 17:56:09
 * @Description:
 */
/**
 * Used to parse the .env.development proxy configuration
 */
import type { ProxyOptions } from 'vite'

type ProxyItem = [string, string]

type ProxyList = ProxyItem[]

type ProxyTargetList = Record<string, ProxyOptions & { rewrite: (path: string) => string }>

const httpsRE = /^https:\/\//

/**
 * Generate proxy
 * @param list
 */
export function createProxy(list: ProxyList = []) {
  const ret: ProxyTargetList = {}
  for (const [prefix, target] of list) {
    const isHttps = httpsRE.test(target)

    // https://github.com/http-party/node-http-proxy#options
    ret[prefix] = {
      target: target,
      changeOrigin: true,
      ws: true,
      rewrite: (path) => `${target}${path.replace(new RegExp(`^${prefix}`), `${prefix}`)}`,
      // https is require secure=false
      ...(isHttps ? { secure: false } : {}),
    }
  }
  return ret
}
