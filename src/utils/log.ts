/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/utils/log.ts
 * @Date: 2021-09-03 18:44:10
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-03 18:44:26
 * @Description:
 */
const projectName = import.meta.env.VITE_GLOB_APP_TITLE

export function warn(message: string) {
  console.warn(`[${projectName} warn]:${message}`)
}

export function error(message: string) {
  throw new Error(`[${projectName} error]:${message}`)
}
