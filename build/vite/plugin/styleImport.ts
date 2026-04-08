/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/build/vite/plugin/styleImport.ts
 * @Date: 2021-09-01 21:16:23
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-02 12:26:15
 * @Description:
 */
/**
 *  Introduces component library styles on demand.
 * https://github.com/anncwb/vite-plugin-style-import
 */

import styleImport from 'vite-plugin-style-import'

export function configStyleImportPlugin(isBuild: boolean) {
  return styleImport({
    libs: [
      {
        libraryName: 'vant',
        esModule: true,
        resolveStyle: (name) => `vant/es/${name}/style`,
      },
    ],
  })
}
