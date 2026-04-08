/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/router/index.ts
 * @Date: 2021-09-02 15:44:25
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-06-02 16:46:33
 * @Description:
 */
import type { App } from 'vue'
import type { RouteRecordRaw } from 'vue-router'

import { createRouter, createWebHistory } from 'vue-router'
import { basicRoutes } from './routes'
import { routerBeforeEach } from '/@/modules/dataReport/utils'
import PAGE_NOT_FOUND_ROUTE from '/@/router/routes/basic'

const WHITE_NAME_LIST: string[] = []
// app router
const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_PUBLIC_PATH),
  routes: basicRoutes as unknown as RouteRecordRaw[],
  strict: true,
  scrollBehavior: (to, from, savedPosition) => {
    if (savedPosition) {
      return savedPosition
    }
    const top = (to.meta.savedPosition as number) ?? 0
    return { left: 0, top }
  },
})

router.beforeEach(routerBeforeEach)

// reset router
export function resetRouter() {
  router.getRoutes().forEach((route) => {
    const { name } = route
    if (name && !WHITE_NAME_LIST.includes(name as string)) {
      router.hasRoute(name) && router.removeRoute(name)
    }
  })
}

// config router
export function setupRouter(app: App<Element>) {
  // @ts-ignore
  router.addRoute(PAGE_NOT_FOUND_ROUTE)
  app.use(router)
}

export default router
