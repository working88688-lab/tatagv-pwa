/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/router/routes/index.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:50:24
 * @Description: 首页
 */
import type { AppRouteRecordRaw, AppRouteModule } from '/@/router/types'

import PAGE_NOT_FOUND_ROUTE from '/@/router/routes/basic'

import { HomePageEnum } from '/@/enums/pageEnum'

const modules = import.meta.globEager('./modules/**/*.ts')

const routeModuleList: AppRouteModule[] = []

Object.keys(modules).forEach((key) => {
  const mod = modules[key].default || {}
  const modList = Array.isArray(mod) ? [...mod] : [mod]
  routeModuleList.push(...modList)
})

export const asyncRoutes = [PAGE_NOT_FOUND_ROUTE, ...routeModuleList]
import component from '/@/views/home/index.vue'

export const RootRoute: AppRouteRecordRaw = {
  path: HomePageEnum.path,
  name: HomePageEnum.name,
  component,
  meta: {
    keepAlive: true,
  },
}

// Basic routing without permission
export const basicRoutes = [RootRoute, ...asyncRoutes]
