/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/logics/mitt/routeChange.ts
 * @Date: 2021-09-06 20:57:15
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 20:57:21
 * @Description:
 */
/**
 * Used to monitor routing changes to change the status of menus and tabs. There is no need to monitor the route, because the route status change is affected by the page rendering time, which will be slow
 */

import Mitt from '/@/utils/mitt'
import type { RouteLocationNormalized } from 'vue-router'
import { getRawRoute } from '/@/utils'

const mitt = new Mitt()

const key = Symbol()

let lastChangeTab: RouteLocationNormalized

export function setRouteChange(lastChangeRoute: RouteLocationNormalized) {
  const r = getRawRoute(lastChangeRoute)
  mitt.emit(key, r)
  lastChangeTab = r
}

export function listenerRouteChange(
  callback: (route: RouteLocationNormalized) => void,
  immediate = true
) {
  mitt.on(key, callback)
  immediate && lastChangeTab && callback(lastChangeTab)
}

export function removeTabChangeListener() {
  mitt.clear()
}
