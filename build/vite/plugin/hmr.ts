/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/build/vite/plugin/hmr.ts
 * @Date: 2021-09-01 21:16:23
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 21:34:06
 * @Description:
 */
import type { Plugin } from 'vite'

/**
 * TODO
 * Temporarily solve the Vite circular dependency problem, and wait for a better solution to fix it later. I don't know what problems this writing will bring.
 * @returns
 */

export function configHmrPlugin(): Plugin {
  return {
    name: 'singleHMR',
    handleHotUpdate({ modules, file }) {
      if (file.match(/xml$/)) return []
      modules.forEach((m) => {
        m.importedModules = new Set()
        m.importers = new Set()
      })
      return modules
    },
  }
}
