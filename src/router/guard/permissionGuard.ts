/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/router/guard/permissionGuard.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-23 23:30:30
 * @Description:
 */
import type { Router, RouteRecordRaw } from 'vue-router'

import { PageEnum } from '/@/enums/pageEnum'
import { appStore } from '/@/store/modules/app'
import { PAGE_NOT_FOUND_ROUTE } from '/@/router/routes/basic'

const LOGIN_PATH = PageEnum.BASE_LOGIN

const whitePathList: PageEnum[] = [LOGIN_PATH]

export function createPermissionGuard(router: Router) {
  router.beforeEach(async (to, from, next) => {
    console.error('permission before')
    // Jump to the 404 page after processing the login
    // 处理登录后跳转到404页面
    if (from.path === LOGIN_PATH && to.name === PAGE_NOT_FOUND_ROUTE.name) {
      next(PageEnum.BASE_HOME)
      return
    }

    // Whitelist can be directly entered
    // 可以直接进入的白名单
    if (whitePathList.includes(to.path as PageEnum)) {
      next()
      return
    }

    const token = appStore.getTokenState
    // token does not exist
    // 令牌不存在
    if (!token) {
      // You can access without permission. You need to set the routing meta.ignoreAuth to true
      // 您可以未经许可访问。 您需要将路由 meta.ignoreAuth 设置为 true
      if (to.meta.ignoreAuth) {
        next()
        return
      }
      // redirect login page
      // 重定向登录页面
      const redirectData: { path: string; replace: boolean; query?: Recordable<string> } = {
        path: LOGIN_PATH,
        replace: true,
      }
      if (to.path) {
        redirectData.query = {
          // @ts-ignore
          ...redirectData.query,
          redirect: to.path,
        }
      }
      // @ts-ignore
      next(redirectData)
      return
    }
    next()
  })
}
