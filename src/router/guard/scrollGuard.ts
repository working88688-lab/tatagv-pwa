/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/router/guard/scrollGuard.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 21:04:46
 * @Description:
 */
import type { RouteLocationNormalized, Router } from 'vue-router'

const isHash = (href: string) => {
  return /^#/.test(href)
}

export function createScrollGuard(router: Router) {
  const body = document.body

  router.afterEach(async (to) => {
    console.error('scroll after')
    // scroll top
    isHash((to as RouteLocationNormalized & { href: string })?.href) && body.scrollTo(0, 0)
    return true
  })
}
