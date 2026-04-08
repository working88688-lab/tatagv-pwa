/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/store/index.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-11-04 20:39:33
 * @Description:
 */
import type { App } from 'vue'
import { createStore, createLogger } from 'vuex'
import { config } from 'vuex-module-decorators'
import { isDevMode } from '/@/utils/env'

config.rawError = true

const store = createStore({
  strict: isDevMode(),
  // plugins: isDevMode() ? [createLogger()] : [],
})

export function setupStore(app: App<Element>) {
  app.use(store)
}

export default store
