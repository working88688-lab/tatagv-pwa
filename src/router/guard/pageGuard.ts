/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/router/guard/pageGuard.ts
 * @Date: 2021-04-02 17:59:19
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 20:53:14
 * @Description:
 */
import type { Router } from 'vue-router'
import { setRouteChange } from '/@/logics/mitt/routeChange'

export function createPageGuard(router: Router) {
  const loadedPageMap = new Map<string, boolean>()

  router.beforeEach(async (to) => {
    console.error('page before')

    to.meta.loaded = !!loadedPageMap.get(to.path)
    // Notify routing changes
    setRouteChange(to)

    return true
  })

  router.afterEach((to) => {
    console.error('page after')

    loadedPageMap.set(to.path, true)
  })
}
